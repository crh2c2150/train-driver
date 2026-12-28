(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(a){if(a.ep)return;a.ep=!0;const l=t(a);fetch(a.href,l)}})();var Zu={exports:{}},$o={},Qu={exports:{}},gt={};var gm;function Kv(){if(gm)return gt;gm=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),v=Symbol.iterator;function x(k){return k===null||typeof k!="object"?null:(k=v&&k[v]||k["@@iterator"],typeof k=="function"?k:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,E={};function y(k,re,Fe){this.props=k,this.context=re,this.refs=E,this.updater=Fe||S}y.prototype.isReactComponent={},y.prototype.setState=function(k,re){if(typeof k!="object"&&typeof k!="function"&&k!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,k,re,"setState")},y.prototype.forceUpdate=function(k){this.updater.enqueueForceUpdate(this,k,"forceUpdate")};function _(){}_.prototype=y.prototype;function P(k,re,Fe){this.props=k,this.context=re,this.refs=E,this.updater=Fe||S}var D=P.prototype=new _;D.constructor=P,w(D,y.prototype),D.isPureReactComponent=!0;var R=Array.isArray,F=Object.prototype.hasOwnProperty,U={current:null},O={key:!0,ref:!0,__self:!0,__source:!0};function G(k,re,Fe){var je,He={},ee=null,de=null;if(re!=null)for(je in re.ref!==void 0&&(de=re.ref),re.key!==void 0&&(ee=""+re.key),re)F.call(re,je)&&!O.hasOwnProperty(je)&&(He[je]=re[je]);var Me=arguments.length-2;if(Me===1)He.children=Fe;else if(1<Me){for(var Le=Array(Me),Ue=0;Ue<Me;Ue++)Le[Ue]=arguments[Ue+2];He.children=Le}if(k&&k.defaultProps)for(je in Me=k.defaultProps,Me)He[je]===void 0&&(He[je]=Me[je]);return{$$typeof:s,type:k,key:ee,ref:de,props:He,_owner:U.current}}function b(k,re){return{$$typeof:s,type:k.type,key:re,ref:k.ref,props:k.props,_owner:k._owner}}function C(k){return typeof k=="object"&&k!==null&&k.$$typeof===s}function H(k){var re={"=":"=0",":":"=2"};return"$"+k.replace(/[=:]/g,function(Fe){return re[Fe]})}var $=/\/+/g;function te(k,re){return typeof k=="object"&&k!==null&&k.key!=null?H(""+k.key):re.toString(36)}function ce(k,re,Fe,je,He){var ee=typeof k;(ee==="undefined"||ee==="boolean")&&(k=null);var de=!1;if(k===null)de=!0;else switch(ee){case"string":case"number":de=!0;break;case"object":switch(k.$$typeof){case s:case e:de=!0}}if(de)return de=k,He=He(de),k=je===""?"."+te(de,0):je,R(He)?(Fe="",k!=null&&(Fe=k.replace($,"$&/")+"/"),ce(He,re,Fe,"",function(Ue){return Ue})):He!=null&&(C(He)&&(He=b(He,Fe+(!He.key||de&&de.key===He.key?"":(""+He.key).replace($,"$&/")+"/")+k)),re.push(He)),1;if(de=0,je=je===""?".":je+":",R(k))for(var Me=0;Me<k.length;Me++){ee=k[Me];var Le=je+te(ee,Me);de+=ce(ee,re,Fe,Le,He)}else if(Le=x(k),typeof Le=="function")for(k=Le.call(k),Me=0;!(ee=k.next()).done;)ee=ee.value,Le=je+te(ee,Me++),de+=ce(ee,re,Fe,Le,He);else if(ee==="object")throw re=String(k),Error("Objects are not valid as a React child (found: "+(re==="[object Object]"?"object with keys {"+Object.keys(k).join(", ")+"}":re)+"). If you meant to render a collection of children, use an array instead.");return de}function ae(k,re,Fe){if(k==null)return k;var je=[],He=0;return ce(k,je,"","",function(ee){return re.call(Fe,ee,He++)}),je}function oe(k){if(k._status===-1){var re=k._result;re=re(),re.then(function(Fe){(k._status===0||k._status===-1)&&(k._status=1,k._result=Fe)},function(Fe){(k._status===0||k._status===-1)&&(k._status=2,k._result=Fe)}),k._status===-1&&(k._status=0,k._result=re)}if(k._status===1)return k._result.default;throw k._result}var he={current:null},W={transition:null},ue={ReactCurrentDispatcher:he,ReactCurrentBatchConfig:W,ReactCurrentOwner:U};function se(){throw Error("act(...) is not supported in production builds of React.")}return gt.Children={map:ae,forEach:function(k,re,Fe){ae(k,function(){re.apply(this,arguments)},Fe)},count:function(k){var re=0;return ae(k,function(){re++}),re},toArray:function(k){return ae(k,function(re){return re})||[]},only:function(k){if(!C(k))throw Error("React.Children.only expected to receive a single React element child.");return k}},gt.Component=y,gt.Fragment=t,gt.Profiler=a,gt.PureComponent=P,gt.StrictMode=r,gt.Suspense=p,gt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ue,gt.act=se,gt.cloneElement=function(k,re,Fe){if(k==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+k+".");var je=w({},k.props),He=k.key,ee=k.ref,de=k._owner;if(re!=null){if(re.ref!==void 0&&(ee=re.ref,de=U.current),re.key!==void 0&&(He=""+re.key),k.type&&k.type.defaultProps)var Me=k.type.defaultProps;for(Le in re)F.call(re,Le)&&!O.hasOwnProperty(Le)&&(je[Le]=re[Le]===void 0&&Me!==void 0?Me[Le]:re[Le])}var Le=arguments.length-2;if(Le===1)je.children=Fe;else if(1<Le){Me=Array(Le);for(var Ue=0;Ue<Le;Ue++)Me[Ue]=arguments[Ue+2];je.children=Me}return{$$typeof:s,type:k.type,key:He,ref:ee,props:je,_owner:de}},gt.createContext=function(k){return k={$$typeof:u,_currentValue:k,_currentValue2:k,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},k.Provider={$$typeof:l,_context:k},k.Consumer=k},gt.createElement=G,gt.createFactory=function(k){var re=G.bind(null,k);return re.type=k,re},gt.createRef=function(){return{current:null}},gt.forwardRef=function(k){return{$$typeof:d,render:k}},gt.isValidElement=C,gt.lazy=function(k){return{$$typeof:g,_payload:{_status:-1,_result:k},_init:oe}},gt.memo=function(k,re){return{$$typeof:h,type:k,compare:re===void 0?null:re}},gt.startTransition=function(k){var re=W.transition;W.transition={};try{k()}finally{W.transition=re}},gt.unstable_act=se,gt.useCallback=function(k,re){return he.current.useCallback(k,re)},gt.useContext=function(k){return he.current.useContext(k)},gt.useDebugValue=function(){},gt.useDeferredValue=function(k){return he.current.useDeferredValue(k)},gt.useEffect=function(k,re){return he.current.useEffect(k,re)},gt.useId=function(){return he.current.useId()},gt.useImperativeHandle=function(k,re,Fe){return he.current.useImperativeHandle(k,re,Fe)},gt.useInsertionEffect=function(k,re){return he.current.useInsertionEffect(k,re)},gt.useLayoutEffect=function(k,re){return he.current.useLayoutEffect(k,re)},gt.useMemo=function(k,re){return he.current.useMemo(k,re)},gt.useReducer=function(k,re,Fe){return he.current.useReducer(k,re,Fe)},gt.useRef=function(k){return he.current.useRef(k)},gt.useState=function(k){return he.current.useState(k)},gt.useSyncExternalStore=function(k,re,Fe){return he.current.useSyncExternalStore(k,re,Fe)},gt.useTransition=function(){return he.current.useTransition()},gt.version="18.3.1",gt}var vm;function Cf(){return vm||(vm=1,Qu.exports=Kv()),Qu.exports}var _m;function Zv(){if(_m)return $o;_m=1;var s=Cf(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,a=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(d,p,h){var g,v={},x=null,S=null;h!==void 0&&(x=""+h),p.key!==void 0&&(x=""+p.key),p.ref!==void 0&&(S=p.ref);for(g in p)r.call(p,g)&&!l.hasOwnProperty(g)&&(v[g]=p[g]);if(d&&d.defaultProps)for(g in p=d.defaultProps,p)v[g]===void 0&&(v[g]=p[g]);return{$$typeof:e,type:d,key:x,ref:S,props:v,_owner:a.current}}return $o.Fragment=t,$o.jsx=u,$o.jsxs=u,$o}var xm;function Qv(){return xm||(xm=1,Zu.exports=Zv()),Zu.exports}var L=Qv(),Rn=Cf(),El={},Ju={exports:{}},zn={},ed={exports:{}},td={};var ym;function Jv(){return ym||(ym=1,(function(s){function e(W,ue){var se=W.length;W.push(ue);e:for(;0<se;){var k=se-1>>>1,re=W[k];if(0<a(re,ue))W[k]=ue,W[se]=re,se=k;else break e}}function t(W){return W.length===0?null:W[0]}function r(W){if(W.length===0)return null;var ue=W[0],se=W.pop();if(se!==ue){W[0]=se;e:for(var k=0,re=W.length,Fe=re>>>1;k<Fe;){var je=2*(k+1)-1,He=W[je],ee=je+1,de=W[ee];if(0>a(He,se))ee<re&&0>a(de,He)?(W[k]=de,W[ee]=se,k=ee):(W[k]=He,W[je]=se,k=je);else if(ee<re&&0>a(de,se))W[k]=de,W[ee]=se,k=ee;else break e}}return ue}function a(W,ue){var se=W.sortIndex-ue.sortIndex;return se!==0?se:W.id-ue.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,d=u.now();s.unstable_now=function(){return u.now()-d}}var p=[],h=[],g=1,v=null,x=3,S=!1,w=!1,E=!1,y=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function D(W){for(var ue=t(h);ue!==null;){if(ue.callback===null)r(h);else if(ue.startTime<=W)r(h),ue.sortIndex=ue.expirationTime,e(p,ue);else break;ue=t(h)}}function R(W){if(E=!1,D(W),!w)if(t(p)!==null)w=!0,oe(F);else{var ue=t(h);ue!==null&&he(R,ue.startTime-W)}}function F(W,ue){w=!1,E&&(E=!1,_(G),G=-1),S=!0;var se=x;try{for(D(ue),v=t(p);v!==null&&(!(v.expirationTime>ue)||W&&!H());){var k=v.callback;if(typeof k=="function"){v.callback=null,x=v.priorityLevel;var re=k(v.expirationTime<=ue);ue=s.unstable_now(),typeof re=="function"?v.callback=re:v===t(p)&&r(p),D(ue)}else r(p);v=t(p)}if(v!==null)var Fe=!0;else{var je=t(h);je!==null&&he(R,je.startTime-ue),Fe=!1}return Fe}finally{v=null,x=se,S=!1}}var U=!1,O=null,G=-1,b=5,C=-1;function H(){return!(s.unstable_now()-C<b)}function $(){if(O!==null){var W=s.unstable_now();C=W;var ue=!0;try{ue=O(!0,W)}finally{ue?te():(U=!1,O=null)}}else U=!1}var te;if(typeof P=="function")te=function(){P($)};else if(typeof MessageChannel<"u"){var ce=new MessageChannel,ae=ce.port2;ce.port1.onmessage=$,te=function(){ae.postMessage(null)}}else te=function(){y($,0)};function oe(W){O=W,U||(U=!0,te())}function he(W,ue){G=y(function(){W(s.unstable_now())},ue)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(W){W.callback=null},s.unstable_continueExecution=function(){w||S||(w=!0,oe(F))},s.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<W?Math.floor(1e3/W):5},s.unstable_getCurrentPriorityLevel=function(){return x},s.unstable_getFirstCallbackNode=function(){return t(p)},s.unstable_next=function(W){switch(x){case 1:case 2:case 3:var ue=3;break;default:ue=x}var se=x;x=ue;try{return W()}finally{x=se}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(W,ue){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var se=x;x=W;try{return ue()}finally{x=se}},s.unstable_scheduleCallback=function(W,ue,se){var k=s.unstable_now();switch(typeof se=="object"&&se!==null?(se=se.delay,se=typeof se=="number"&&0<se?k+se:k):se=k,W){case 1:var re=-1;break;case 2:re=250;break;case 5:re=1073741823;break;case 4:re=1e4;break;default:re=5e3}return re=se+re,W={id:g++,callback:ue,priorityLevel:W,startTime:se,expirationTime:re,sortIndex:-1},se>k?(W.sortIndex=se,e(h,W),t(p)===null&&W===t(h)&&(E?(_(G),G=-1):E=!0,he(R,se-k))):(W.sortIndex=re,e(p,W),w||S||(w=!0,oe(F))),W},s.unstable_shouldYield=H,s.unstable_wrapCallback=function(W){var ue=x;return function(){var se=x;x=ue;try{return W.apply(this,arguments)}finally{x=se}}}})(td)),td}var Sm;function e_(){return Sm||(Sm=1,ed.exports=Jv()),ed.exports}var Mm;function t_(){if(Mm)return zn;Mm=1;var s=Cf(),e=e_();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,o=1;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,a={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(a[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),p=Object.prototype.hasOwnProperty,h=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},v={};function x(n){return p.call(v,n)?!0:p.call(g,n)?!1:h.test(n)?v[n]=!0:(g[n]=!0,!1)}function S(n,i,o,c){if(o!==null&&o.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:o!==null?!o.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function w(n,i,o,c){if(i===null||typeof i>"u"||S(n,i,o,c))return!0;if(c)return!1;if(o!==null)switch(o.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function E(n,i,o,c,f,m,M){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=f,this.mustUseProperty=o,this.propertyName=n,this.type=i,this.sanitizeURL=m,this.removeEmptyString=M}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){y[n]=new E(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];y[i]=new E(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){y[n]=new E(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){y[n]=new E(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){y[n]=new E(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){y[n]=new E(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){y[n]=new E(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){y[n]=new E(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){y[n]=new E(n,5,!1,n.toLowerCase(),null,!1,!1)});var _=/[\-:]([a-z])/g;function P(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(_,P);y[i]=new E(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(_,P);y[i]=new E(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(_,P);y[i]=new E(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){y[n]=new E(n,1,!1,n.toLowerCase(),null,!1,!1)}),y.xlinkHref=new E("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){y[n]=new E(n,1,!1,n.toLowerCase(),null,!0,!0)});function D(n,i,o,c){var f=y.hasOwnProperty(i)?y[i]:null;(f!==null?f.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(w(i,o,f,c)&&(o=null),c||f===null?x(i)&&(o===null?n.removeAttribute(i):n.setAttribute(i,""+o)):f.mustUseProperty?n[f.propertyName]=o===null?f.type===3?!1:"":o:(i=f.attributeName,c=f.attributeNamespace,o===null?n.removeAttribute(i):(f=f.type,o=f===3||f===4&&o===!0?"":""+o,c?n.setAttributeNS(c,i,o):n.setAttribute(i,o))))}var R=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,F=Symbol.for("react.element"),U=Symbol.for("react.portal"),O=Symbol.for("react.fragment"),G=Symbol.for("react.strict_mode"),b=Symbol.for("react.profiler"),C=Symbol.for("react.provider"),H=Symbol.for("react.context"),$=Symbol.for("react.forward_ref"),te=Symbol.for("react.suspense"),ce=Symbol.for("react.suspense_list"),ae=Symbol.for("react.memo"),oe=Symbol.for("react.lazy"),he=Symbol.for("react.offscreen"),W=Symbol.iterator;function ue(n){return n===null||typeof n!="object"?null:(n=W&&n[W]||n["@@iterator"],typeof n=="function"?n:null)}var se=Object.assign,k;function re(n){if(k===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);k=i&&i[1]||""}return`
`+k+n}var Fe=!1;function je(n,i){if(!n||Fe)return"";Fe=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(J){var c=J}Reflect.construct(n,[],i)}else{try{i.call()}catch(J){c=J}n.call(i.prototype)}else{try{throw Error()}catch(J){c=J}n()}}catch(J){if(J&&c&&typeof J.stack=="string"){for(var f=J.stack.split(`
`),m=c.stack.split(`
`),M=f.length-1,N=m.length-1;1<=M&&0<=N&&f[M]!==m[N];)N--;for(;1<=M&&0<=N;M--,N--)if(f[M]!==m[N]){if(M!==1||N!==1)do if(M--,N--,0>N||f[M]!==m[N]){var z=`
`+f[M].replace(" at new "," at ");return n.displayName&&z.includes("<anonymous>")&&(z=z.replace("<anonymous>",n.displayName)),z}while(1<=M&&0<=N);break}}}finally{Fe=!1,Error.prepareStackTrace=o}return(n=n?n.displayName||n.name:"")?re(n):""}function He(n){switch(n.tag){case 5:return re(n.type);case 16:return re("Lazy");case 13:return re("Suspense");case 19:return re("SuspenseList");case 0:case 2:case 15:return n=je(n.type,!1),n;case 11:return n=je(n.type.render,!1),n;case 1:return n=je(n.type,!0),n;default:return""}}function ee(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case O:return"Fragment";case U:return"Portal";case b:return"Profiler";case G:return"StrictMode";case te:return"Suspense";case ce:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case H:return(n.displayName||"Context")+".Consumer";case C:return(n._context.displayName||"Context")+".Provider";case $:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ae:return i=n.displayName||null,i!==null?i:ee(n.type)||"Memo";case oe:i=n._payload,n=n._init;try{return ee(n(i))}catch{}}return null}function de(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ee(i);case 8:return i===G?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Me(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Le(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Ue(n){var i=Le(n)?"checked":"value",o=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var f=o.get,m=o.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return f.call(this)},set:function(M){c=""+M,m.call(this,M)}}),Object.defineProperty(n,i,{enumerable:o.enumerable}),{getValue:function(){return c},setValue:function(M){c=""+M},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function mt(n){n._valueTracker||(n._valueTracker=Ue(n))}function nn(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var o=i.getValue(),c="";return n&&(c=Le(n)?n.checked?"true":"false":n.value),n=c,n!==o?(i.setValue(n),!0):!1}function B(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function It(n,i){var o=i.checked;return se({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??n._wrapperState.initialChecked})}function dt(n,i){var o=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;o=Me(i.value!=null?i.value:o),n._wrapperState={initialChecked:c,initialValue:o,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function nt(n,i){i=i.checked,i!=null&&D(n,"checked",i,!1)}function Ve(n,i){nt(n,i);var o=Me(i.value),c=i.type;if(o!=null)c==="number"?(o===0&&n.value===""||n.value!=o)&&(n.value=""+o):n.value!==""+o&&(n.value=""+o);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Ge(n,i.type,o):i.hasOwnProperty("defaultValue")&&Ge(n,i.type,Me(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Ot(n,i,o){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,o||i===n.value||(n.value=i),n.defaultValue=i}o=n.name,o!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,o!==""&&(n.name=o)}function Ge(n,i,o){(i!=="number"||B(n.ownerDocument)!==n)&&(o==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+o&&(n.defaultValue=""+o))}var ct=Array.isArray;function Vt(n,i,o,c){if(n=n.options,i){i={};for(var f=0;f<o.length;f++)i["$"+o[f]]=!0;for(o=0;o<n.length;o++)f=i.hasOwnProperty("$"+n[o].value),n[o].selected!==f&&(n[o].selected=f),f&&c&&(n[o].defaultSelected=!0)}else{for(o=""+Me(o),i=null,f=0;f<n.length;f++){if(n[f].value===o){n[f].selected=!0,c&&(n[f].defaultSelected=!0);return}i!==null||n[f].disabled||(i=n[f])}i!==null&&(i.selected=!0)}}function Gt(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return se({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function I(n,i){var o=i.value;if(o==null){if(o=i.children,i=i.defaultValue,o!=null){if(i!=null)throw Error(t(92));if(ct(o)){if(1<o.length)throw Error(t(93));o=o[0]}i=o}i==null&&(i=""),o=i}n._wrapperState={initialValue:Me(o)}}function T(n,i){var o=Me(i.value),c=Me(i.defaultValue);o!=null&&(o=""+o,o!==n.value&&(n.value=o),i.defaultValue==null&&n.defaultValue!==o&&(n.defaultValue=o)),c!=null&&(n.defaultValue=""+c)}function Z(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function fe(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ge(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?fe(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var le,$e=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,o,c,f){MSApp.execUnsafeLocalFunction(function(){return n(i,o,c,f)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(le=le||document.createElement("div"),le.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=le.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function Te(n,i){if(i){var o=n.firstChild;if(o&&o===n.lastChild&&o.nodeType===3){o.nodeValue=i;return}}n.textContent=i}var ke={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ke=["Webkit","ms","Moz","O"];Object.keys(ke).forEach(function(n){Ke.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),ke[i]=ke[n]})});function Ee(n,i,o){return i==null||typeof i=="boolean"||i===""?"":o||typeof i!="number"||i===0||ke.hasOwnProperty(n)&&ke[n]?(""+i).trim():i+"px"}function Pe(n,i){n=n.style;for(var o in i)if(i.hasOwnProperty(o)){var c=o.indexOf("--")===0,f=Ee(o,i[o],c);o==="float"&&(o="cssFloat"),c?n.setProperty(o,f):n[o]=f}}var it=se({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function qe(n,i){if(i){if(it[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function Re(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ft=null;function j(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var ye=null,Ae=null,De=null;function xe(n){if(n=No(n)){if(typeof ye!="function")throw Error(t(280));var i=n.stateNode;i&&(i=ka(i),ye(n.stateNode,n.type,i))}}function pe(n){Ae?De?De.push(n):De=[n]:Ae=n}function We(){if(Ae){var n=Ae,i=De;if(De=Ae=null,xe(n),i)for(n=0;n<i.length;n++)xe(i[n])}}function ut(n,i){return n(i)}function bt(){}var yt=!1;function ti(n,i,o){if(yt)return n(i,o);yt=!0;try{return ut(n,i,o)}finally{yt=!1,(Ae!==null||De!==null)&&(bt(),We())}}function _n(n,i){var o=n.stateNode;if(o===null)return null;var c=ka(o);if(c===null)return null;o=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(o&&typeof o!="function")throw Error(t(231,i,typeof o));return o}var fs=!1;if(d)try{var Gn={};Object.defineProperty(Gn,"passive",{get:function(){fs=!0}}),window.addEventListener("test",Gn,Gn),window.removeEventListener("test",Gn,Gn)}catch{fs=!1}function vo(n,i,o,c,f,m,M,N,z){var J=Array.prototype.slice.call(arguments,3);try{i.apply(o,J)}catch(ve){this.onError(ve)}}var tr=!1,Nr=null,Ni=!1,hs=null,ps={onError:function(n){tr=!0,Nr=n}};function va(n,i,o,c,f,m,M,N,z){tr=!1,Nr=null,vo.apply(ps,arguments)}function _a(n,i,o,c,f,m,M,N,z){if(va.apply(this,arguments),tr){if(tr){var J=Nr;tr=!1,Nr=null}else throw Error(t(198));Ni||(Ni=!0,hs=J)}}function Ui(n){var i=n,o=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(o=i.return),n=i.return;while(n)}return i.tag===3?o:null}function xa(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function ya(n){if(Ui(n)!==n)throw Error(t(188))}function yc(n){var i=n.alternate;if(!i){if(i=Ui(n),i===null)throw Error(t(188));return i!==n?null:n}for(var o=n,c=i;;){var f=o.return;if(f===null)break;var m=f.alternate;if(m===null){if(c=f.return,c!==null){o=c;continue}break}if(f.child===m.child){for(m=f.child;m;){if(m===o)return ya(f),n;if(m===c)return ya(f),i;m=m.sibling}throw Error(t(188))}if(o.return!==c.return)o=f,c=m;else{for(var M=!1,N=f.child;N;){if(N===o){M=!0,o=f,c=m;break}if(N===c){M=!0,c=f,o=m;break}N=N.sibling}if(!M){for(N=m.child;N;){if(N===o){M=!0,o=m,c=f;break}if(N===c){M=!0,c=m,o=f;break}N=N.sibling}if(!M)throw Error(t(189))}}if(o.alternate!==c)throw Error(t(190))}if(o.tag!==3)throw Error(t(188));return o.stateNode.current===o?n:i}function Sa(n){return n=yc(n),n!==null?Ma(n):null}function Ma(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Ma(n);if(i!==null)return i;n=n.sibling}return null}var A=e.unstable_scheduleCallback,Y=e.unstable_cancelCallback,ne=e.unstable_shouldYield,ie=e.unstable_requestPaint,q=e.unstable_now,Se=e.unstable_getCurrentPriorityLevel,Ce=e.unstable_ImmediatePriority,Be=e.unstable_UserBlockingPriority,Ie=e.unstable_NormalPriority,tt=e.unstable_LowPriority,rt=e.unstable_IdlePriority,Ze=null,st=null;function Ct(n){if(st&&typeof st.onCommitFiberRoot=="function")try{st.onCommitFiberRoot(Ze,n,void 0,(n.current.flags&128)===128)}catch{}}var St=Math.clz32?Math.clz32:Qe,kt=Math.log,Pt=Math.LN2;function Qe(n){return n>>>=0,n===0?32:31-(kt(n)/Pt|0)|0}var Nt=64,vt=4194304;function rn(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function ui(n,i){var o=n.pendingLanes;if(o===0)return 0;var c=0,f=n.suspendedLanes,m=n.pingedLanes,M=o&268435455;if(M!==0){var N=M&~f;N!==0?c=rn(N):(m&=M,m!==0&&(c=rn(m)))}else M=o&~f,M!==0?c=rn(M):m!==0&&(c=rn(m));if(c===0)return 0;if(i!==0&&i!==c&&(i&f)===0&&(f=c&-c,m=i&-i,f>=m||f===16&&(m&4194240)!==0))return i;if((c&4)!==0&&(c|=o&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)o=31-St(i),f=1<<o,c|=n[o],i&=~f;return c}function Cn(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ur(n,i){for(var o=n.suspendedLanes,c=n.pingedLanes,f=n.expirationTimes,m=n.pendingLanes;0<m;){var M=31-St(m),N=1<<M,z=f[M];z===-1?((N&o)===0||(N&c)!==0)&&(f[M]=Cn(N,i)):z<=i&&(n.expiredLanes|=N),m&=~N}}function Bt(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function bn(){var n=Nt;return Nt<<=1,(Nt&4194240)===0&&(Nt=64),n}function xn(n){for(var i=[],o=0;31>o;o++)i.push(n);return i}function Qt(n,i,o){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-St(i),n[i]=o}function yn(n,i){var o=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<o;){var f=31-St(o),m=1<<f;i[f]=0,c[f]=-1,n[f]=-1,o&=~m}}function Fr(n,i){var o=n.entangledLanes|=i;for(n=n.entanglements;o;){var c=31-St(o),f=1<<c;f&i|n[c]&i&&(n[c]|=i),o&=~f}}var _t=0;function Yf(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var $f,Sc,Kf,Zf,Qf,Mc=!1,Ea=[],nr=null,ir=null,rr=null,_o=new Map,xo=new Map,sr=[],_0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Jf(n,i){switch(n){case"focusin":case"focusout":nr=null;break;case"dragenter":case"dragleave":ir=null;break;case"mouseover":case"mouseout":rr=null;break;case"pointerover":case"pointerout":_o.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":xo.delete(i.pointerId)}}function yo(n,i,o,c,f,m){return n===null||n.nativeEvent!==m?(n={blockedOn:i,domEventName:o,eventSystemFlags:c,nativeEvent:m,targetContainers:[f]},i!==null&&(i=No(i),i!==null&&Sc(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),n)}function x0(n,i,o,c,f){switch(i){case"focusin":return nr=yo(nr,n,i,o,c,f),!0;case"dragenter":return ir=yo(ir,n,i,o,c,f),!0;case"mouseover":return rr=yo(rr,n,i,o,c,f),!0;case"pointerover":var m=f.pointerId;return _o.set(m,yo(_o.get(m)||null,n,i,o,c,f)),!0;case"gotpointercapture":return m=f.pointerId,xo.set(m,yo(xo.get(m)||null,n,i,o,c,f)),!0}return!1}function eh(n){var i=Or(n.target);if(i!==null){var o=Ui(i);if(o!==null){if(i=o.tag,i===13){if(i=xa(o),i!==null){n.blockedOn=i,Qf(n.priority,function(){Kf(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){n.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}n.blockedOn=null}function wa(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var o=wc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(o===null){o=n.nativeEvent;var c=new o.constructor(o.type,o);ft=c,o.target.dispatchEvent(c),ft=null}else return i=No(o),i!==null&&Sc(i),n.blockedOn=o,!1;i.shift()}return!0}function th(n,i,o){wa(n)&&o.delete(i)}function y0(){Mc=!1,nr!==null&&wa(nr)&&(nr=null),ir!==null&&wa(ir)&&(ir=null),rr!==null&&wa(rr)&&(rr=null),_o.forEach(th),xo.forEach(th)}function So(n,i){n.blockedOn===i&&(n.blockedOn=null,Mc||(Mc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,y0)))}function Mo(n){function i(f){return So(f,n)}if(0<Ea.length){So(Ea[0],n);for(var o=1;o<Ea.length;o++){var c=Ea[o];c.blockedOn===n&&(c.blockedOn=null)}}for(nr!==null&&So(nr,n),ir!==null&&So(ir,n),rr!==null&&So(rr,n),_o.forEach(i),xo.forEach(i),o=0;o<sr.length;o++)c=sr[o],c.blockedOn===n&&(c.blockedOn=null);for(;0<sr.length&&(o=sr[0],o.blockedOn===null);)eh(o),o.blockedOn===null&&sr.shift()}var ms=R.ReactCurrentBatchConfig,Ta=!0;function S0(n,i,o,c){var f=_t,m=ms.transition;ms.transition=null;try{_t=1,Ec(n,i,o,c)}finally{_t=f,ms.transition=m}}function M0(n,i,o,c){var f=_t,m=ms.transition;ms.transition=null;try{_t=4,Ec(n,i,o,c)}finally{_t=f,ms.transition=m}}function Ec(n,i,o,c){if(Ta){var f=wc(n,i,o,c);if(f===null)Hc(n,i,c,Aa,o),Jf(n,c);else if(x0(f,n,i,o,c))c.stopPropagation();else if(Jf(n,c),i&4&&-1<_0.indexOf(n)){for(;f!==null;){var m=No(f);if(m!==null&&$f(m),m=wc(n,i,o,c),m===null&&Hc(n,i,c,Aa,o),m===f)break;f=m}f!==null&&c.stopPropagation()}else Hc(n,i,c,null,o)}}var Aa=null;function wc(n,i,o,c){if(Aa=null,n=j(c),n=Or(n),n!==null)if(i=Ui(n),i===null)n=null;else if(o=i.tag,o===13){if(n=xa(i),n!==null)return n;n=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Aa=n,null}function nh(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Se()){case Ce:return 1;case Be:return 4;case Ie:case tt:return 16;case rt:return 536870912;default:return 16}default:return 16}}var or=null,Tc=null,Ra=null;function ih(){if(Ra)return Ra;var n,i=Tc,o=i.length,c,f="value"in or?or.value:or.textContent,m=f.length;for(n=0;n<o&&i[n]===f[n];n++);var M=o-n;for(c=1;c<=M&&i[o-c]===f[m-c];c++);return Ra=f.slice(n,1<c?1-c:void 0)}function Ca(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function ba(){return!0}function rh(){return!1}function Wn(n){function i(o,c,f,m,M){this._reactName=o,this._targetInst=f,this.type=c,this.nativeEvent=m,this.target=M,this.currentTarget=null;for(var N in n)n.hasOwnProperty(N)&&(o=n[N],this[N]=o?o(m):m[N]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?ba:rh,this.isPropagationStopped=rh,this}return se(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=ba)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=ba)},persist:function(){},isPersistent:ba}),i}var gs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ac=Wn(gs),Eo=se({},gs,{view:0,detail:0}),E0=Wn(Eo),Rc,Cc,wo,Pa=se({},Eo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Pc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==wo&&(wo&&n.type==="mousemove"?(Rc=n.screenX-wo.screenX,Cc=n.screenY-wo.screenY):Cc=Rc=0,wo=n),Rc)},movementY:function(n){return"movementY"in n?n.movementY:Cc}}),sh=Wn(Pa),w0=se({},Pa,{dataTransfer:0}),T0=Wn(w0),A0=se({},Eo,{relatedTarget:0}),bc=Wn(A0),R0=se({},gs,{animationName:0,elapsedTime:0,pseudoElement:0}),C0=Wn(R0),b0=se({},gs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),P0=Wn(b0),L0=se({},gs,{data:0}),oh=Wn(L0),D0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},I0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},N0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function U0(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=N0[n])?!!i[n]:!1}function Pc(){return U0}var F0=se({},Eo,{key:function(n){if(n.key){var i=D0[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Ca(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?I0[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Pc,charCode:function(n){return n.type==="keypress"?Ca(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Ca(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),O0=Wn(F0),k0=se({},Pa,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ah=Wn(k0),B0=se({},Eo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Pc}),z0=Wn(B0),H0=se({},gs,{propertyName:0,elapsedTime:0,pseudoElement:0}),V0=Wn(H0),G0=se({},Pa,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),W0=Wn(G0),j0=[9,13,27,32],Lc=d&&"CompositionEvent"in window,To=null;d&&"documentMode"in document&&(To=document.documentMode);var X0=d&&"TextEvent"in window&&!To,lh=d&&(!Lc||To&&8<To&&11>=To),ch=" ",uh=!1;function dh(n,i){switch(n){case"keyup":return j0.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function fh(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var vs=!1;function q0(n,i){switch(n){case"compositionend":return fh(i);case"keypress":return i.which!==32?null:(uh=!0,ch);case"textInput":return n=i.data,n===ch&&uh?null:n;default:return null}}function Y0(n,i){if(vs)return n==="compositionend"||!Lc&&dh(n,i)?(n=ih(),Ra=Tc=or=null,vs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return lh&&i.locale!=="ko"?null:i.data;default:return null}}var $0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function hh(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!$0[n.type]:i==="textarea"}function ph(n,i,o,c){pe(c),i=Ua(i,"onChange"),0<i.length&&(o=new Ac("onChange","change",null,o,c),n.push({event:o,listeners:i}))}var Ao=null,Ro=null;function K0(n){Dh(n,0)}function La(n){var i=Ms(n);if(nn(i))return n}function Z0(n,i){if(n==="change")return i}var mh=!1;if(d){var Dc;if(d){var Ic="oninput"in document;if(!Ic){var gh=document.createElement("div");gh.setAttribute("oninput","return;"),Ic=typeof gh.oninput=="function"}Dc=Ic}else Dc=!1;mh=Dc&&(!document.documentMode||9<document.documentMode)}function vh(){Ao&&(Ao.detachEvent("onpropertychange",_h),Ro=Ao=null)}function _h(n){if(n.propertyName==="value"&&La(Ro)){var i=[];ph(i,Ro,n,j(n)),ti(K0,i)}}function Q0(n,i,o){n==="focusin"?(vh(),Ao=i,Ro=o,Ao.attachEvent("onpropertychange",_h)):n==="focusout"&&vh()}function J0(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return La(Ro)}function ev(n,i){if(n==="click")return La(i)}function tv(n,i){if(n==="input"||n==="change")return La(i)}function nv(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var di=typeof Object.is=="function"?Object.is:nv;function Co(n,i){if(di(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var o=Object.keys(n),c=Object.keys(i);if(o.length!==c.length)return!1;for(c=0;c<o.length;c++){var f=o[c];if(!p.call(i,f)||!di(n[f],i[f]))return!1}return!0}function xh(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function yh(n,i){var o=xh(n);n=0;for(var c;o;){if(o.nodeType===3){if(c=n+o.textContent.length,n<=i&&c>=i)return{node:o,offset:i-n};n=c}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=xh(o)}}function Sh(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Sh(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Mh(){for(var n=window,i=B();i instanceof n.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)n=i.contentWindow;else break;i=B(n.document)}return i}function Nc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function iv(n){var i=Mh(),o=n.focusedElem,c=n.selectionRange;if(i!==o&&o&&o.ownerDocument&&Sh(o.ownerDocument.documentElement,o)){if(c!==null&&Nc(o)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in o)o.selectionStart=i,o.selectionEnd=Math.min(n,o.value.length);else if(n=(i=o.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var f=o.textContent.length,m=Math.min(c.start,f);c=c.end===void 0?m:Math.min(c.end,f),!n.extend&&m>c&&(f=c,c=m,m=f),f=yh(o,m);var M=yh(o,c);f&&M&&(n.rangeCount!==1||n.anchorNode!==f.node||n.anchorOffset!==f.offset||n.focusNode!==M.node||n.focusOffset!==M.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),n.removeAllRanges(),m>c?(n.addRange(i),n.extend(M.node,M.offset)):(i.setEnd(M.node,M.offset),n.addRange(i)))}}for(i=[],n=o;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<i.length;o++)n=i[o],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var rv=d&&"documentMode"in document&&11>=document.documentMode,_s=null,Uc=null,bo=null,Fc=!1;function Eh(n,i,o){var c=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;Fc||_s==null||_s!==B(c)||(c=_s,"selectionStart"in c&&Nc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),bo&&Co(bo,c)||(bo=c,c=Ua(Uc,"onSelect"),0<c.length&&(i=new Ac("onSelect","select",null,i,o),n.push({event:i,listeners:c}),i.target=_s)))}function Da(n,i){var o={};return o[n.toLowerCase()]=i.toLowerCase(),o["Webkit"+n]="webkit"+i,o["Moz"+n]="moz"+i,o}var xs={animationend:Da("Animation","AnimationEnd"),animationiteration:Da("Animation","AnimationIteration"),animationstart:Da("Animation","AnimationStart"),transitionend:Da("Transition","TransitionEnd")},Oc={},wh={};d&&(wh=document.createElement("div").style,"AnimationEvent"in window||(delete xs.animationend.animation,delete xs.animationiteration.animation,delete xs.animationstart.animation),"TransitionEvent"in window||delete xs.transitionend.transition);function Ia(n){if(Oc[n])return Oc[n];if(!xs[n])return n;var i=xs[n],o;for(o in i)if(i.hasOwnProperty(o)&&o in wh)return Oc[n]=i[o];return n}var Th=Ia("animationend"),Ah=Ia("animationiteration"),Rh=Ia("animationstart"),Ch=Ia("transitionend"),bh=new Map,Ph="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ar(n,i){bh.set(n,i),l(i,[n])}for(var kc=0;kc<Ph.length;kc++){var Bc=Ph[kc],sv=Bc.toLowerCase(),ov=Bc[0].toUpperCase()+Bc.slice(1);ar(sv,"on"+ov)}ar(Th,"onAnimationEnd"),ar(Ah,"onAnimationIteration"),ar(Rh,"onAnimationStart"),ar("dblclick","onDoubleClick"),ar("focusin","onFocus"),ar("focusout","onBlur"),ar(Ch,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Po="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),av=new Set("cancel close invalid load scroll toggle".split(" ").concat(Po));function Lh(n,i,o){var c=n.type||"unknown-event";n.currentTarget=o,_a(c,i,void 0,n),n.currentTarget=null}function Dh(n,i){i=(i&4)!==0;for(var o=0;o<n.length;o++){var c=n[o],f=c.event;c=c.listeners;e:{var m=void 0;if(i)for(var M=c.length-1;0<=M;M--){var N=c[M],z=N.instance,J=N.currentTarget;if(N=N.listener,z!==m&&f.isPropagationStopped())break e;Lh(f,N,J),m=z}else for(M=0;M<c.length;M++){if(N=c[M],z=N.instance,J=N.currentTarget,N=N.listener,z!==m&&f.isPropagationStopped())break e;Lh(f,N,J),m=z}}}if(Ni)throw n=hs,Ni=!1,hs=null,n}function Wt(n,i){var o=i[qc];o===void 0&&(o=i[qc]=new Set);var c=n+"__bubble";o.has(c)||(Ih(i,n,2,!1),o.add(c))}function zc(n,i,o){var c=0;i&&(c|=4),Ih(o,n,c,i)}var Na="_reactListening"+Math.random().toString(36).slice(2);function Lo(n){if(!n[Na]){n[Na]=!0,r.forEach(function(o){o!=="selectionchange"&&(av.has(o)||zc(o,!1,n),zc(o,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Na]||(i[Na]=!0,zc("selectionchange",!1,i))}}function Ih(n,i,o,c){switch(nh(i)){case 1:var f=S0;break;case 4:f=M0;break;default:f=Ec}o=f.bind(null,i,o,n),f=void 0,!fs||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),c?f!==void 0?n.addEventListener(i,o,{capture:!0,passive:f}):n.addEventListener(i,o,!0):f!==void 0?n.addEventListener(i,o,{passive:f}):n.addEventListener(i,o,!1)}function Hc(n,i,o,c,f){var m=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var M=c.tag;if(M===3||M===4){var N=c.stateNode.containerInfo;if(N===f||N.nodeType===8&&N.parentNode===f)break;if(M===4)for(M=c.return;M!==null;){var z=M.tag;if((z===3||z===4)&&(z=M.stateNode.containerInfo,z===f||z.nodeType===8&&z.parentNode===f))return;M=M.return}for(;N!==null;){if(M=Or(N),M===null)return;if(z=M.tag,z===5||z===6){c=m=M;continue e}N=N.parentNode}}c=c.return}ti(function(){var J=m,ve=j(o),_e=[];e:{var me=bh.get(n);if(me!==void 0){var Ne=Ac,ze=n;switch(n){case"keypress":if(Ca(o)===0)break e;case"keydown":case"keyup":Ne=O0;break;case"focusin":ze="focus",Ne=bc;break;case"focusout":ze="blur",Ne=bc;break;case"beforeblur":case"afterblur":Ne=bc;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ne=sh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ne=T0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ne=z0;break;case Th:case Ah:case Rh:Ne=C0;break;case Ch:Ne=V0;break;case"scroll":Ne=E0;break;case"wheel":Ne=W0;break;case"copy":case"cut":case"paste":Ne=P0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ne=ah}var Xe=(i&4)!==0,Jt=!Xe&&n==="scroll",K=Xe?me!==null?me+"Capture":null:me;Xe=[];for(var X=J,Q;X!==null;){Q=X;var we=Q.stateNode;if(Q.tag===5&&we!==null&&(Q=we,K!==null&&(we=_n(X,K),we!=null&&Xe.push(Do(X,we,Q)))),Jt)break;X=X.return}0<Xe.length&&(me=new Ne(me,ze,null,o,ve),_e.push({event:me,listeners:Xe}))}}if((i&7)===0){e:{if(me=n==="mouseover"||n==="pointerover",Ne=n==="mouseout"||n==="pointerout",me&&o!==ft&&(ze=o.relatedTarget||o.fromElement)&&(Or(ze)||ze[Fi]))break e;if((Ne||me)&&(me=ve.window===ve?ve:(me=ve.ownerDocument)?me.defaultView||me.parentWindow:window,Ne?(ze=o.relatedTarget||o.toElement,Ne=J,ze=ze?Or(ze):null,ze!==null&&(Jt=Ui(ze),ze!==Jt||ze.tag!==5&&ze.tag!==6)&&(ze=null)):(Ne=null,ze=J),Ne!==ze)){if(Xe=sh,we="onMouseLeave",K="onMouseEnter",X="mouse",(n==="pointerout"||n==="pointerover")&&(Xe=ah,we="onPointerLeave",K="onPointerEnter",X="pointer"),Jt=Ne==null?me:Ms(Ne),Q=ze==null?me:Ms(ze),me=new Xe(we,X+"leave",Ne,o,ve),me.target=Jt,me.relatedTarget=Q,we=null,Or(ve)===J&&(Xe=new Xe(K,X+"enter",ze,o,ve),Xe.target=Q,Xe.relatedTarget=Jt,we=Xe),Jt=we,Ne&&ze)t:{for(Xe=Ne,K=ze,X=0,Q=Xe;Q;Q=ys(Q))X++;for(Q=0,we=K;we;we=ys(we))Q++;for(;0<X-Q;)Xe=ys(Xe),X--;for(;0<Q-X;)K=ys(K),Q--;for(;X--;){if(Xe===K||K!==null&&Xe===K.alternate)break t;Xe=ys(Xe),K=ys(K)}Xe=null}else Xe=null;Ne!==null&&Nh(_e,me,Ne,Xe,!1),ze!==null&&Jt!==null&&Nh(_e,Jt,ze,Xe,!0)}}e:{if(me=J?Ms(J):window,Ne=me.nodeName&&me.nodeName.toLowerCase(),Ne==="select"||Ne==="input"&&me.type==="file")var Ye=Z0;else if(hh(me))if(mh)Ye=tv;else{Ye=J0;var Je=Q0}else(Ne=me.nodeName)&&Ne.toLowerCase()==="input"&&(me.type==="checkbox"||me.type==="radio")&&(Ye=ev);if(Ye&&(Ye=Ye(n,J))){ph(_e,Ye,o,ve);break e}Je&&Je(n,me,J),n==="focusout"&&(Je=me._wrapperState)&&Je.controlled&&me.type==="number"&&Ge(me,"number",me.value)}switch(Je=J?Ms(J):window,n){case"focusin":(hh(Je)||Je.contentEditable==="true")&&(_s=Je,Uc=J,bo=null);break;case"focusout":bo=Uc=_s=null;break;case"mousedown":Fc=!0;break;case"contextmenu":case"mouseup":case"dragend":Fc=!1,Eh(_e,o,ve);break;case"selectionchange":if(rv)break;case"keydown":case"keyup":Eh(_e,o,ve)}var et;if(Lc)e:{switch(n){case"compositionstart":var ot="onCompositionStart";break e;case"compositionend":ot="onCompositionEnd";break e;case"compositionupdate":ot="onCompositionUpdate";break e}ot=void 0}else vs?dh(n,o)&&(ot="onCompositionEnd"):n==="keydown"&&o.keyCode===229&&(ot="onCompositionStart");ot&&(lh&&o.locale!=="ko"&&(vs||ot!=="onCompositionStart"?ot==="onCompositionEnd"&&vs&&(et=ih()):(or=ve,Tc="value"in or?or.value:or.textContent,vs=!0)),Je=Ua(J,ot),0<Je.length&&(ot=new oh(ot,n,null,o,ve),_e.push({event:ot,listeners:Je}),et?ot.data=et:(et=fh(o),et!==null&&(ot.data=et)))),(et=X0?q0(n,o):Y0(n,o))&&(J=Ua(J,"onBeforeInput"),0<J.length&&(ve=new oh("onBeforeInput","beforeinput",null,o,ve),_e.push({event:ve,listeners:J}),ve.data=et))}Dh(_e,i)})}function Do(n,i,o){return{instance:n,listener:i,currentTarget:o}}function Ua(n,i){for(var o=i+"Capture",c=[];n!==null;){var f=n,m=f.stateNode;f.tag===5&&m!==null&&(f=m,m=_n(n,o),m!=null&&c.unshift(Do(n,m,f)),m=_n(n,i),m!=null&&c.push(Do(n,m,f))),n=n.return}return c}function ys(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Nh(n,i,o,c,f){for(var m=i._reactName,M=[];o!==null&&o!==c;){var N=o,z=N.alternate,J=N.stateNode;if(z!==null&&z===c)break;N.tag===5&&J!==null&&(N=J,f?(z=_n(o,m),z!=null&&M.unshift(Do(o,z,N))):f||(z=_n(o,m),z!=null&&M.push(Do(o,z,N)))),o=o.return}M.length!==0&&n.push({event:i,listeners:M})}var lv=/\r\n?/g,cv=/\u0000|\uFFFD/g;function Uh(n){return(typeof n=="string"?n:""+n).replace(lv,`
`).replace(cv,"")}function Fa(n,i,o){if(i=Uh(i),Uh(n)!==i&&o)throw Error(t(425))}function Oa(){}var Vc=null,Gc=null;function Wc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var jc=typeof setTimeout=="function"?setTimeout:void 0,uv=typeof clearTimeout=="function"?clearTimeout:void 0,Fh=typeof Promise=="function"?Promise:void 0,dv=typeof queueMicrotask=="function"?queueMicrotask:typeof Fh<"u"?function(n){return Fh.resolve(null).then(n).catch(fv)}:jc;function fv(n){setTimeout(function(){throw n})}function Xc(n,i){var o=i,c=0;do{var f=o.nextSibling;if(n.removeChild(o),f&&f.nodeType===8)if(o=f.data,o==="/$"){if(c===0){n.removeChild(f),Mo(i);return}c--}else o!=="$"&&o!=="$?"&&o!=="$!"||c++;o=f}while(o);Mo(i)}function lr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Oh(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="$"||o==="$!"||o==="$?"){if(i===0)return n;i--}else o==="/$"&&i++}n=n.previousSibling}return null}var Ss=Math.random().toString(36).slice(2),Ei="__reactFiber$"+Ss,Io="__reactProps$"+Ss,Fi="__reactContainer$"+Ss,qc="__reactEvents$"+Ss,hv="__reactListeners$"+Ss,pv="__reactHandles$"+Ss;function Or(n){var i=n[Ei];if(i)return i;for(var o=n.parentNode;o;){if(i=o[Fi]||o[Ei]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(n=Oh(n);n!==null;){if(o=n[Ei])return o;n=Oh(n)}return i}n=o,o=n.parentNode}return null}function No(n){return n=n[Ei]||n[Fi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Ms(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function ka(n){return n[Io]||null}var Yc=[],Es=-1;function cr(n){return{current:n}}function jt(n){0>Es||(n.current=Yc[Es],Yc[Es]=null,Es--)}function Ht(n,i){Es++,Yc[Es]=n.current,n.current=i}var ur={},Sn=cr(ur),Un=cr(!1),kr=ur;function ws(n,i){var o=n.type.contextTypes;if(!o)return ur;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var f={},m;for(m in o)f[m]=i[m];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=f),f}function Fn(n){return n=n.childContextTypes,n!=null}function Ba(){jt(Un),jt(Sn)}function kh(n,i,o){if(Sn.current!==ur)throw Error(t(168));Ht(Sn,i),Ht(Un,o)}function Bh(n,i,o){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return o;c=c.getChildContext();for(var f in c)if(!(f in i))throw Error(t(108,de(n)||"Unknown",f));return se({},o,c)}function za(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||ur,kr=Sn.current,Ht(Sn,n),Ht(Un,Un.current),!0}function zh(n,i,o){var c=n.stateNode;if(!c)throw Error(t(169));o?(n=Bh(n,i,kr),c.__reactInternalMemoizedMergedChildContext=n,jt(Un),jt(Sn),Ht(Sn,n)):jt(Un),Ht(Un,o)}var Oi=null,Ha=!1,$c=!1;function Hh(n){Oi===null?Oi=[n]:Oi.push(n)}function mv(n){Ha=!0,Hh(n)}function dr(){if(!$c&&Oi!==null){$c=!0;var n=0,i=_t;try{var o=Oi;for(_t=1;n<o.length;n++){var c=o[n];do c=c(!0);while(c!==null)}Oi=null,Ha=!1}catch(f){throw Oi!==null&&(Oi=Oi.slice(n+1)),A(Ce,dr),f}finally{_t=i,$c=!1}}return null}var Ts=[],As=0,Va=null,Ga=0,ni=[],ii=0,Br=null,ki=1,Bi="";function zr(n,i){Ts[As++]=Ga,Ts[As++]=Va,Va=n,Ga=i}function Vh(n,i,o){ni[ii++]=ki,ni[ii++]=Bi,ni[ii++]=Br,Br=n;var c=ki;n=Bi;var f=32-St(c)-1;c&=~(1<<f),o+=1;var m=32-St(i)+f;if(30<m){var M=f-f%5;m=(c&(1<<M)-1).toString(32),c>>=M,f-=M,ki=1<<32-St(i)+f|o<<f|c,Bi=m+n}else ki=1<<m|o<<f|c,Bi=n}function Kc(n){n.return!==null&&(zr(n,1),Vh(n,1,0))}function Zc(n){for(;n===Va;)Va=Ts[--As],Ts[As]=null,Ga=Ts[--As],Ts[As]=null;for(;n===Br;)Br=ni[--ii],ni[ii]=null,Bi=ni[--ii],ni[ii]=null,ki=ni[--ii],ni[ii]=null}var jn=null,Xn=null,Xt=!1,fi=null;function Gh(n,i){var o=ai(5,null,null,0);o.elementType="DELETED",o.stateNode=i,o.return=n,i=n.deletions,i===null?(n.deletions=[o],n.flags|=16):i.push(o)}function Wh(n,i){switch(n.tag){case 5:var o=n.type;return i=i.nodeType!==1||o.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,jn=n,Xn=lr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,jn=n,Xn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(o=Br!==null?{id:ki,overflow:Bi}:null,n.memoizedState={dehydrated:i,treeContext:o,retryLane:1073741824},o=ai(18,null,null,0),o.stateNode=i,o.return=n,n.child=o,jn=n,Xn=null,!0):!1;default:return!1}}function Qc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Jc(n){if(Xt){var i=Xn;if(i){var o=i;if(!Wh(n,i)){if(Qc(n))throw Error(t(418));i=lr(o.nextSibling);var c=jn;i&&Wh(n,i)?Gh(c,o):(n.flags=n.flags&-4097|2,Xt=!1,jn=n)}}else{if(Qc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Xt=!1,jn=n}}}function jh(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;jn=n}function Wa(n){if(n!==jn)return!1;if(!Xt)return jh(n),Xt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Wc(n.type,n.memoizedProps)),i&&(i=Xn)){if(Qc(n))throw Xh(),Error(t(418));for(;i;)Gh(n,i),i=lr(i.nextSibling)}if(jh(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="/$"){if(i===0){Xn=lr(n.nextSibling);break e}i--}else o!=="$"&&o!=="$!"&&o!=="$?"||i++}n=n.nextSibling}Xn=null}}else Xn=jn?lr(n.stateNode.nextSibling):null;return!0}function Xh(){for(var n=Xn;n;)n=lr(n.nextSibling)}function Rs(){Xn=jn=null,Xt=!1}function eu(n){fi===null?fi=[n]:fi.push(n)}var gv=R.ReactCurrentBatchConfig;function Uo(n,i,o){if(n=o.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(t(309));var c=o.stateNode}if(!c)throw Error(t(147,n));var f=c,m=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===m?i.ref:(i=function(M){var N=f.refs;M===null?delete N[m]:N[m]=M},i._stringRef=m,i)}if(typeof n!="string")throw Error(t(284));if(!o._owner)throw Error(t(290,n))}return n}function ja(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function qh(n){var i=n._init;return i(n._payload)}function Yh(n){function i(K,X){if(n){var Q=K.deletions;Q===null?(K.deletions=[X],K.flags|=16):Q.push(X)}}function o(K,X){if(!n)return null;for(;X!==null;)i(K,X),X=X.sibling;return null}function c(K,X){for(K=new Map;X!==null;)X.key!==null?K.set(X.key,X):K.set(X.index,X),X=X.sibling;return K}function f(K,X){return K=xr(K,X),K.index=0,K.sibling=null,K}function m(K,X,Q){return K.index=Q,n?(Q=K.alternate,Q!==null?(Q=Q.index,Q<X?(K.flags|=2,X):Q):(K.flags|=2,X)):(K.flags|=1048576,X)}function M(K){return n&&K.alternate===null&&(K.flags|=2),K}function N(K,X,Q,we){return X===null||X.tag!==6?(X=ju(Q,K.mode,we),X.return=K,X):(X=f(X,Q),X.return=K,X)}function z(K,X,Q,we){var Ye=Q.type;return Ye===O?ve(K,X,Q.props.children,we,Q.key):X!==null&&(X.elementType===Ye||typeof Ye=="object"&&Ye!==null&&Ye.$$typeof===oe&&qh(Ye)===X.type)?(we=f(X,Q.props),we.ref=Uo(K,X,Q),we.return=K,we):(we=ml(Q.type,Q.key,Q.props,null,K.mode,we),we.ref=Uo(K,X,Q),we.return=K,we)}function J(K,X,Q,we){return X===null||X.tag!==4||X.stateNode.containerInfo!==Q.containerInfo||X.stateNode.implementation!==Q.implementation?(X=Xu(Q,K.mode,we),X.return=K,X):(X=f(X,Q.children||[]),X.return=K,X)}function ve(K,X,Q,we,Ye){return X===null||X.tag!==7?(X=Yr(Q,K.mode,we,Ye),X.return=K,X):(X=f(X,Q),X.return=K,X)}function _e(K,X,Q){if(typeof X=="string"&&X!==""||typeof X=="number")return X=ju(""+X,K.mode,Q),X.return=K,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case F:return Q=ml(X.type,X.key,X.props,null,K.mode,Q),Q.ref=Uo(K,null,X),Q.return=K,Q;case U:return X=Xu(X,K.mode,Q),X.return=K,X;case oe:var we=X._init;return _e(K,we(X._payload),Q)}if(ct(X)||ue(X))return X=Yr(X,K.mode,Q,null),X.return=K,X;ja(K,X)}return null}function me(K,X,Q,we){var Ye=X!==null?X.key:null;if(typeof Q=="string"&&Q!==""||typeof Q=="number")return Ye!==null?null:N(K,X,""+Q,we);if(typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case F:return Q.key===Ye?z(K,X,Q,we):null;case U:return Q.key===Ye?J(K,X,Q,we):null;case oe:return Ye=Q._init,me(K,X,Ye(Q._payload),we)}if(ct(Q)||ue(Q))return Ye!==null?null:ve(K,X,Q,we,null);ja(K,Q)}return null}function Ne(K,X,Q,we,Ye){if(typeof we=="string"&&we!==""||typeof we=="number")return K=K.get(Q)||null,N(X,K,""+we,Ye);if(typeof we=="object"&&we!==null){switch(we.$$typeof){case F:return K=K.get(we.key===null?Q:we.key)||null,z(X,K,we,Ye);case U:return K=K.get(we.key===null?Q:we.key)||null,J(X,K,we,Ye);case oe:var Je=we._init;return Ne(K,X,Q,Je(we._payload),Ye)}if(ct(we)||ue(we))return K=K.get(Q)||null,ve(X,K,we,Ye,null);ja(X,we)}return null}function ze(K,X,Q,we){for(var Ye=null,Je=null,et=X,ot=X=0,dn=null;et!==null&&ot<Q.length;ot++){et.index>ot?(dn=et,et=null):dn=et.sibling;var wt=me(K,et,Q[ot],we);if(wt===null){et===null&&(et=dn);break}n&&et&&wt.alternate===null&&i(K,et),X=m(wt,X,ot),Je===null?Ye=wt:Je.sibling=wt,Je=wt,et=dn}if(ot===Q.length)return o(K,et),Xt&&zr(K,ot),Ye;if(et===null){for(;ot<Q.length;ot++)et=_e(K,Q[ot],we),et!==null&&(X=m(et,X,ot),Je===null?Ye=et:Je.sibling=et,Je=et);return Xt&&zr(K,ot),Ye}for(et=c(K,et);ot<Q.length;ot++)dn=Ne(et,K,ot,Q[ot],we),dn!==null&&(n&&dn.alternate!==null&&et.delete(dn.key===null?ot:dn.key),X=m(dn,X,ot),Je===null?Ye=dn:Je.sibling=dn,Je=dn);return n&&et.forEach(function(yr){return i(K,yr)}),Xt&&zr(K,ot),Ye}function Xe(K,X,Q,we){var Ye=ue(Q);if(typeof Ye!="function")throw Error(t(150));if(Q=Ye.call(Q),Q==null)throw Error(t(151));for(var Je=Ye=null,et=X,ot=X=0,dn=null,wt=Q.next();et!==null&&!wt.done;ot++,wt=Q.next()){et.index>ot?(dn=et,et=null):dn=et.sibling;var yr=me(K,et,wt.value,we);if(yr===null){et===null&&(et=dn);break}n&&et&&yr.alternate===null&&i(K,et),X=m(yr,X,ot),Je===null?Ye=yr:Je.sibling=yr,Je=yr,et=dn}if(wt.done)return o(K,et),Xt&&zr(K,ot),Ye;if(et===null){for(;!wt.done;ot++,wt=Q.next())wt=_e(K,wt.value,we),wt!==null&&(X=m(wt,X,ot),Je===null?Ye=wt:Je.sibling=wt,Je=wt);return Xt&&zr(K,ot),Ye}for(et=c(K,et);!wt.done;ot++,wt=Q.next())wt=Ne(et,K,ot,wt.value,we),wt!==null&&(n&&wt.alternate!==null&&et.delete(wt.key===null?ot:wt.key),X=m(wt,X,ot),Je===null?Ye=wt:Je.sibling=wt,Je=wt);return n&&et.forEach(function($v){return i(K,$v)}),Xt&&zr(K,ot),Ye}function Jt(K,X,Q,we){if(typeof Q=="object"&&Q!==null&&Q.type===O&&Q.key===null&&(Q=Q.props.children),typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case F:e:{for(var Ye=Q.key,Je=X;Je!==null;){if(Je.key===Ye){if(Ye=Q.type,Ye===O){if(Je.tag===7){o(K,Je.sibling),X=f(Je,Q.props.children),X.return=K,K=X;break e}}else if(Je.elementType===Ye||typeof Ye=="object"&&Ye!==null&&Ye.$$typeof===oe&&qh(Ye)===Je.type){o(K,Je.sibling),X=f(Je,Q.props),X.ref=Uo(K,Je,Q),X.return=K,K=X;break e}o(K,Je);break}else i(K,Je);Je=Je.sibling}Q.type===O?(X=Yr(Q.props.children,K.mode,we,Q.key),X.return=K,K=X):(we=ml(Q.type,Q.key,Q.props,null,K.mode,we),we.ref=Uo(K,X,Q),we.return=K,K=we)}return M(K);case U:e:{for(Je=Q.key;X!==null;){if(X.key===Je)if(X.tag===4&&X.stateNode.containerInfo===Q.containerInfo&&X.stateNode.implementation===Q.implementation){o(K,X.sibling),X=f(X,Q.children||[]),X.return=K,K=X;break e}else{o(K,X);break}else i(K,X);X=X.sibling}X=Xu(Q,K.mode,we),X.return=K,K=X}return M(K);case oe:return Je=Q._init,Jt(K,X,Je(Q._payload),we)}if(ct(Q))return ze(K,X,Q,we);if(ue(Q))return Xe(K,X,Q,we);ja(K,Q)}return typeof Q=="string"&&Q!==""||typeof Q=="number"?(Q=""+Q,X!==null&&X.tag===6?(o(K,X.sibling),X=f(X,Q),X.return=K,K=X):(o(K,X),X=ju(Q,K.mode,we),X.return=K,K=X),M(K)):o(K,X)}return Jt}var Cs=Yh(!0),$h=Yh(!1),Xa=cr(null),qa=null,bs=null,tu=null;function nu(){tu=bs=qa=null}function iu(n){var i=Xa.current;jt(Xa),n._currentValue=i}function ru(n,i,o){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===o)break;n=n.return}}function Ps(n,i){qa=n,tu=bs=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(On=!0),n.firstContext=null)}function ri(n){var i=n._currentValue;if(tu!==n)if(n={context:n,memoizedValue:i,next:null},bs===null){if(qa===null)throw Error(t(308));bs=n,qa.dependencies={lanes:0,firstContext:n}}else bs=bs.next=n;return i}var Hr=null;function su(n){Hr===null?Hr=[n]:Hr.push(n)}function Kh(n,i,o,c){var f=i.interleaved;return f===null?(o.next=o,su(i)):(o.next=f.next,f.next=o),i.interleaved=o,zi(n,c)}function zi(n,i){n.lanes|=i;var o=n.alternate;for(o!==null&&(o.lanes|=i),o=n,n=n.return;n!==null;)n.childLanes|=i,o=n.alternate,o!==null&&(o.childLanes|=i),o=n,n=n.return;return o.tag===3?o.stateNode:null}var fr=!1;function ou(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Zh(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Hi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function hr(n,i,o){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(Et&2)!==0){var f=c.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),c.pending=i,zi(n,o)}return f=c.interleaved,f===null?(i.next=i,su(c)):(i.next=f.next,f.next=i),c.interleaved=i,zi(n,o)}function Ya(n,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,Fr(n,o)}}function Qh(n,i){var o=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,o===c)){var f=null,m=null;if(o=o.firstBaseUpdate,o!==null){do{var M={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};m===null?f=m=M:m=m.next=M,o=o.next}while(o!==null);m===null?f=m=i:m=m.next=i}else f=m=i;o={baseState:c.baseState,firstBaseUpdate:f,lastBaseUpdate:m,shared:c.shared,effects:c.effects},n.updateQueue=o;return}n=o.lastBaseUpdate,n===null?o.firstBaseUpdate=i:n.next=i,o.lastBaseUpdate=i}function $a(n,i,o,c){var f=n.updateQueue;fr=!1;var m=f.firstBaseUpdate,M=f.lastBaseUpdate,N=f.shared.pending;if(N!==null){f.shared.pending=null;var z=N,J=z.next;z.next=null,M===null?m=J:M.next=J,M=z;var ve=n.alternate;ve!==null&&(ve=ve.updateQueue,N=ve.lastBaseUpdate,N!==M&&(N===null?ve.firstBaseUpdate=J:N.next=J,ve.lastBaseUpdate=z))}if(m!==null){var _e=f.baseState;M=0,ve=J=z=null,N=m;do{var me=N.lane,Ne=N.eventTime;if((c&me)===me){ve!==null&&(ve=ve.next={eventTime:Ne,lane:0,tag:N.tag,payload:N.payload,callback:N.callback,next:null});e:{var ze=n,Xe=N;switch(me=i,Ne=o,Xe.tag){case 1:if(ze=Xe.payload,typeof ze=="function"){_e=ze.call(Ne,_e,me);break e}_e=ze;break e;case 3:ze.flags=ze.flags&-65537|128;case 0:if(ze=Xe.payload,me=typeof ze=="function"?ze.call(Ne,_e,me):ze,me==null)break e;_e=se({},_e,me);break e;case 2:fr=!0}}N.callback!==null&&N.lane!==0&&(n.flags|=64,me=f.effects,me===null?f.effects=[N]:me.push(N))}else Ne={eventTime:Ne,lane:me,tag:N.tag,payload:N.payload,callback:N.callback,next:null},ve===null?(J=ve=Ne,z=_e):ve=ve.next=Ne,M|=me;if(N=N.next,N===null){if(N=f.shared.pending,N===null)break;me=N,N=me.next,me.next=null,f.lastBaseUpdate=me,f.shared.pending=null}}while(!0);if(ve===null&&(z=_e),f.baseState=z,f.firstBaseUpdate=J,f.lastBaseUpdate=ve,i=f.shared.interleaved,i!==null){f=i;do M|=f.lane,f=f.next;while(f!==i)}else m===null&&(f.shared.lanes=0);Wr|=M,n.lanes=M,n.memoizedState=_e}}function Jh(n,i,o){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],f=c.callback;if(f!==null){if(c.callback=null,c=o,typeof f!="function")throw Error(t(191,f));f.call(c)}}}var Fo={},wi=cr(Fo),Oo=cr(Fo),ko=cr(Fo);function Vr(n){if(n===Fo)throw Error(t(174));return n}function au(n,i){switch(Ht(ko,i),Ht(Oo,n),Ht(wi,Fo),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:ge(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=ge(i,n)}jt(wi),Ht(wi,i)}function Ls(){jt(wi),jt(Oo),jt(ko)}function ep(n){Vr(ko.current);var i=Vr(wi.current),o=ge(i,n.type);i!==o&&(Ht(Oo,n),Ht(wi,o))}function lu(n){Oo.current===n&&(jt(wi),jt(Oo))}var qt=cr(0);function Ka(n){for(var i=n;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var cu=[];function uu(){for(var n=0;n<cu.length;n++)cu[n]._workInProgressVersionPrimary=null;cu.length=0}var Za=R.ReactCurrentDispatcher,du=R.ReactCurrentBatchConfig,Gr=0,Yt=null,sn=null,cn=null,Qa=!1,Bo=!1,zo=0,vv=0;function Mn(){throw Error(t(321))}function fu(n,i){if(i===null)return!1;for(var o=0;o<i.length&&o<n.length;o++)if(!di(n[o],i[o]))return!1;return!0}function hu(n,i,o,c,f,m){if(Gr=m,Yt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Za.current=n===null||n.memoizedState===null?Sv:Mv,n=o(c,f),Bo){m=0;do{if(Bo=!1,zo=0,25<=m)throw Error(t(301));m+=1,cn=sn=null,i.updateQueue=null,Za.current=Ev,n=o(c,f)}while(Bo)}if(Za.current=tl,i=sn!==null&&sn.next!==null,Gr=0,cn=sn=Yt=null,Qa=!1,i)throw Error(t(300));return n}function pu(){var n=zo!==0;return zo=0,n}function Ti(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?Yt.memoizedState=cn=n:cn=cn.next=n,cn}function si(){if(sn===null){var n=Yt.alternate;n=n!==null?n.memoizedState:null}else n=sn.next;var i=cn===null?Yt.memoizedState:cn.next;if(i!==null)cn=i,sn=n;else{if(n===null)throw Error(t(310));sn=n,n={memoizedState:sn.memoizedState,baseState:sn.baseState,baseQueue:sn.baseQueue,queue:sn.queue,next:null},cn===null?Yt.memoizedState=cn=n:cn=cn.next=n}return cn}function Ho(n,i){return typeof i=="function"?i(n):i}function mu(n){var i=si(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var c=sn,f=c.baseQueue,m=o.pending;if(m!==null){if(f!==null){var M=f.next;f.next=m.next,m.next=M}c.baseQueue=f=m,o.pending=null}if(f!==null){m=f.next,c=c.baseState;var N=M=null,z=null,J=m;do{var ve=J.lane;if((Gr&ve)===ve)z!==null&&(z=z.next={lane:0,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null}),c=J.hasEagerState?J.eagerState:n(c,J.action);else{var _e={lane:ve,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null};z===null?(N=z=_e,M=c):z=z.next=_e,Yt.lanes|=ve,Wr|=ve}J=J.next}while(J!==null&&J!==m);z===null?M=c:z.next=N,di(c,i.memoizedState)||(On=!0),i.memoizedState=c,i.baseState=M,i.baseQueue=z,o.lastRenderedState=c}if(n=o.interleaved,n!==null){f=n;do m=f.lane,Yt.lanes|=m,Wr|=m,f=f.next;while(f!==n)}else f===null&&(o.lanes=0);return[i.memoizedState,o.dispatch]}function gu(n){var i=si(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var c=o.dispatch,f=o.pending,m=i.memoizedState;if(f!==null){o.pending=null;var M=f=f.next;do m=n(m,M.action),M=M.next;while(M!==f);di(m,i.memoizedState)||(On=!0),i.memoizedState=m,i.baseQueue===null&&(i.baseState=m),o.lastRenderedState=m}return[m,c]}function tp(){}function np(n,i){var o=Yt,c=si(),f=i(),m=!di(c.memoizedState,f);if(m&&(c.memoizedState=f,On=!0),c=c.queue,vu(sp.bind(null,o,c,n),[n]),c.getSnapshot!==i||m||cn!==null&&cn.memoizedState.tag&1){if(o.flags|=2048,Vo(9,rp.bind(null,o,c,f,i),void 0,null),un===null)throw Error(t(349));(Gr&30)!==0||ip(o,i,f)}return f}function ip(n,i,o){n.flags|=16384,n={getSnapshot:i,value:o},i=Yt.updateQueue,i===null?(i={lastEffect:null,stores:null},Yt.updateQueue=i,i.stores=[n]):(o=i.stores,o===null?i.stores=[n]:o.push(n))}function rp(n,i,o,c){i.value=o,i.getSnapshot=c,op(i)&&ap(n)}function sp(n,i,o){return o(function(){op(i)&&ap(n)})}function op(n){var i=n.getSnapshot;n=n.value;try{var o=i();return!di(n,o)}catch{return!0}}function ap(n){var i=zi(n,1);i!==null&&gi(i,n,1,-1)}function lp(n){var i=Ti();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ho,lastRenderedState:n},i.queue=n,n=n.dispatch=yv.bind(null,Yt,n),[i.memoizedState,n]}function Vo(n,i,o,c){return n={tag:n,create:i,destroy:o,deps:c,next:null},i=Yt.updateQueue,i===null?(i={lastEffect:null,stores:null},Yt.updateQueue=i,i.lastEffect=n.next=n):(o=i.lastEffect,o===null?i.lastEffect=n.next=n:(c=o.next,o.next=n,n.next=c,i.lastEffect=n)),n}function cp(){return si().memoizedState}function Ja(n,i,o,c){var f=Ti();Yt.flags|=n,f.memoizedState=Vo(1|i,o,void 0,c===void 0?null:c)}function el(n,i,o,c){var f=si();c=c===void 0?null:c;var m=void 0;if(sn!==null){var M=sn.memoizedState;if(m=M.destroy,c!==null&&fu(c,M.deps)){f.memoizedState=Vo(i,o,m,c);return}}Yt.flags|=n,f.memoizedState=Vo(1|i,o,m,c)}function up(n,i){return Ja(8390656,8,n,i)}function vu(n,i){return el(2048,8,n,i)}function dp(n,i){return el(4,2,n,i)}function fp(n,i){return el(4,4,n,i)}function hp(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function pp(n,i,o){return o=o!=null?o.concat([n]):null,el(4,4,hp.bind(null,i,n),o)}function _u(){}function mp(n,i){var o=si();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&fu(i,c[1])?c[0]:(o.memoizedState=[n,i],n)}function gp(n,i){var o=si();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&fu(i,c[1])?c[0]:(n=n(),o.memoizedState=[n,i],n)}function vp(n,i,o){return(Gr&21)===0?(n.baseState&&(n.baseState=!1,On=!0),n.memoizedState=o):(di(o,i)||(o=bn(),Yt.lanes|=o,Wr|=o,n.baseState=!0),i)}function _v(n,i){var o=_t;_t=o!==0&&4>o?o:4,n(!0);var c=du.transition;du.transition={};try{n(!1),i()}finally{_t=o,du.transition=c}}function _p(){return si().memoizedState}function xv(n,i,o){var c=vr(n);if(o={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null},xp(n))yp(i,o);else if(o=Kh(n,i,o,c),o!==null){var f=Ln();gi(o,n,c,f),Sp(o,i,c)}}function yv(n,i,o){var c=vr(n),f={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null};if(xp(n))yp(i,f);else{var m=n.alternate;if(n.lanes===0&&(m===null||m.lanes===0)&&(m=i.lastRenderedReducer,m!==null))try{var M=i.lastRenderedState,N=m(M,o);if(f.hasEagerState=!0,f.eagerState=N,di(N,M)){var z=i.interleaved;z===null?(f.next=f,su(i)):(f.next=z.next,z.next=f),i.interleaved=f;return}}catch{}o=Kh(n,i,f,c),o!==null&&(f=Ln(),gi(o,n,c,f),Sp(o,i,c))}}function xp(n){var i=n.alternate;return n===Yt||i!==null&&i===Yt}function yp(n,i){Bo=Qa=!0;var o=n.pending;o===null?i.next=i:(i.next=o.next,o.next=i),n.pending=i}function Sp(n,i,o){if((o&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,Fr(n,o)}}var tl={readContext:ri,useCallback:Mn,useContext:Mn,useEffect:Mn,useImperativeHandle:Mn,useInsertionEffect:Mn,useLayoutEffect:Mn,useMemo:Mn,useReducer:Mn,useRef:Mn,useState:Mn,useDebugValue:Mn,useDeferredValue:Mn,useTransition:Mn,useMutableSource:Mn,useSyncExternalStore:Mn,useId:Mn,unstable_isNewReconciler:!1},Sv={readContext:ri,useCallback:function(n,i){return Ti().memoizedState=[n,i===void 0?null:i],n},useContext:ri,useEffect:up,useImperativeHandle:function(n,i,o){return o=o!=null?o.concat([n]):null,Ja(4194308,4,hp.bind(null,i,n),o)},useLayoutEffect:function(n,i){return Ja(4194308,4,n,i)},useInsertionEffect:function(n,i){return Ja(4,2,n,i)},useMemo:function(n,i){var o=Ti();return i=i===void 0?null:i,n=n(),o.memoizedState=[n,i],n},useReducer:function(n,i,o){var c=Ti();return i=o!==void 0?o(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=xv.bind(null,Yt,n),[c.memoizedState,n]},useRef:function(n){var i=Ti();return n={current:n},i.memoizedState=n},useState:lp,useDebugValue:_u,useDeferredValue:function(n){return Ti().memoizedState=n},useTransition:function(){var n=lp(!1),i=n[0];return n=_v.bind(null,n[1]),Ti().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,o){var c=Yt,f=Ti();if(Xt){if(o===void 0)throw Error(t(407));o=o()}else{if(o=i(),un===null)throw Error(t(349));(Gr&30)!==0||ip(c,i,o)}f.memoizedState=o;var m={value:o,getSnapshot:i};return f.queue=m,up(sp.bind(null,c,m,n),[n]),c.flags|=2048,Vo(9,rp.bind(null,c,m,o,i),void 0,null),o},useId:function(){var n=Ti(),i=un.identifierPrefix;if(Xt){var o=Bi,c=ki;o=(c&~(1<<32-St(c)-1)).toString(32)+o,i=":"+i+"R"+o,o=zo++,0<o&&(i+="H"+o.toString(32)),i+=":"}else o=vv++,i=":"+i+"r"+o.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},Mv={readContext:ri,useCallback:mp,useContext:ri,useEffect:vu,useImperativeHandle:pp,useInsertionEffect:dp,useLayoutEffect:fp,useMemo:gp,useReducer:mu,useRef:cp,useState:function(){return mu(Ho)},useDebugValue:_u,useDeferredValue:function(n){var i=si();return vp(i,sn.memoizedState,n)},useTransition:function(){var n=mu(Ho)[0],i=si().memoizedState;return[n,i]},useMutableSource:tp,useSyncExternalStore:np,useId:_p,unstable_isNewReconciler:!1},Ev={readContext:ri,useCallback:mp,useContext:ri,useEffect:vu,useImperativeHandle:pp,useInsertionEffect:dp,useLayoutEffect:fp,useMemo:gp,useReducer:gu,useRef:cp,useState:function(){return gu(Ho)},useDebugValue:_u,useDeferredValue:function(n){var i=si();return sn===null?i.memoizedState=n:vp(i,sn.memoizedState,n)},useTransition:function(){var n=gu(Ho)[0],i=si().memoizedState;return[n,i]},useMutableSource:tp,useSyncExternalStore:np,useId:_p,unstable_isNewReconciler:!1};function hi(n,i){if(n&&n.defaultProps){i=se({},i),n=n.defaultProps;for(var o in n)i[o]===void 0&&(i[o]=n[o]);return i}return i}function xu(n,i,o,c){i=n.memoizedState,o=o(c,i),o=o==null?i:se({},i,o),n.memoizedState=o,n.lanes===0&&(n.updateQueue.baseState=o)}var nl={isMounted:function(n){return(n=n._reactInternals)?Ui(n)===n:!1},enqueueSetState:function(n,i,o){n=n._reactInternals;var c=Ln(),f=vr(n),m=Hi(c,f);m.payload=i,o!=null&&(m.callback=o),i=hr(n,m,f),i!==null&&(gi(i,n,f,c),Ya(i,n,f))},enqueueReplaceState:function(n,i,o){n=n._reactInternals;var c=Ln(),f=vr(n),m=Hi(c,f);m.tag=1,m.payload=i,o!=null&&(m.callback=o),i=hr(n,m,f),i!==null&&(gi(i,n,f,c),Ya(i,n,f))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var o=Ln(),c=vr(n),f=Hi(o,c);f.tag=2,i!=null&&(f.callback=i),i=hr(n,f,c),i!==null&&(gi(i,n,c,o),Ya(i,n,c))}};function Mp(n,i,o,c,f,m,M){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,m,M):i.prototype&&i.prototype.isPureReactComponent?!Co(o,c)||!Co(f,m):!0}function Ep(n,i,o){var c=!1,f=ur,m=i.contextType;return typeof m=="object"&&m!==null?m=ri(m):(f=Fn(i)?kr:Sn.current,c=i.contextTypes,m=(c=c!=null)?ws(n,f):ur),i=new i(o,m),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=nl,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=f,n.__reactInternalMemoizedMaskedChildContext=m),i}function wp(n,i,o,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,c),i.state!==n&&nl.enqueueReplaceState(i,i.state,null)}function yu(n,i,o,c){var f=n.stateNode;f.props=o,f.state=n.memoizedState,f.refs={},ou(n);var m=i.contextType;typeof m=="object"&&m!==null?f.context=ri(m):(m=Fn(i)?kr:Sn.current,f.context=ws(n,m)),f.state=n.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&(xu(n,i,m,o),f.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&nl.enqueueReplaceState(f,f.state,null),$a(n,o,f,c),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308)}function Ds(n,i){try{var o="",c=i;do o+=He(c),c=c.return;while(c);var f=o}catch(m){f=`
Error generating stack: `+m.message+`
`+m.stack}return{value:n,source:i,stack:f,digest:null}}function Su(n,i,o){return{value:n,source:null,stack:o??null,digest:i??null}}function Mu(n,i){try{console.error(i.value)}catch(o){setTimeout(function(){throw o})}}var wv=typeof WeakMap=="function"?WeakMap:Map;function Tp(n,i,o){o=Hi(-1,o),o.tag=3,o.payload={element:null};var c=i.value;return o.callback=function(){cl||(cl=!0,Ou=c),Mu(n,i)},o}function Ap(n,i,o){o=Hi(-1,o),o.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var f=i.value;o.payload=function(){return c(f)},o.callback=function(){Mu(n,i)}}var m=n.stateNode;return m!==null&&typeof m.componentDidCatch=="function"&&(o.callback=function(){Mu(n,i),typeof c!="function"&&(mr===null?mr=new Set([this]):mr.add(this));var M=i.stack;this.componentDidCatch(i.value,{componentStack:M!==null?M:""})}),o}function Rp(n,i,o){var c=n.pingCache;if(c===null){c=n.pingCache=new wv;var f=new Set;c.set(i,f)}else f=c.get(i),f===void 0&&(f=new Set,c.set(i,f));f.has(o)||(f.add(o),n=kv.bind(null,n,i,o),i.then(n,n))}function Cp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function bp(n,i,o,c,f){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(i=Hi(-1,1),i.tag=2,hr(o,i,1))),o.lanes|=1),n):(n.flags|=65536,n.lanes=f,n)}var Tv=R.ReactCurrentOwner,On=!1;function Pn(n,i,o,c){i.child=n===null?$h(i,null,o,c):Cs(i,n.child,o,c)}function Pp(n,i,o,c,f){o=o.render;var m=i.ref;return Ps(i,f),c=hu(n,i,o,c,m,f),o=pu(),n!==null&&!On?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Vi(n,i,f)):(Xt&&o&&Kc(i),i.flags|=1,Pn(n,i,c,f),i.child)}function Lp(n,i,o,c,f){if(n===null){var m=o.type;return typeof m=="function"&&!Wu(m)&&m.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(i.tag=15,i.type=m,Dp(n,i,m,c,f)):(n=ml(o.type,null,c,i,i.mode,f),n.ref=i.ref,n.return=i,i.child=n)}if(m=n.child,(n.lanes&f)===0){var M=m.memoizedProps;if(o=o.compare,o=o!==null?o:Co,o(M,c)&&n.ref===i.ref)return Vi(n,i,f)}return i.flags|=1,n=xr(m,c),n.ref=i.ref,n.return=i,i.child=n}function Dp(n,i,o,c,f){if(n!==null){var m=n.memoizedProps;if(Co(m,c)&&n.ref===i.ref)if(On=!1,i.pendingProps=c=m,(n.lanes&f)!==0)(n.flags&131072)!==0&&(On=!0);else return i.lanes=n.lanes,Vi(n,i,f)}return Eu(n,i,o,c,f)}function Ip(n,i,o){var c=i.pendingProps,f=c.children,m=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ht(Ns,qn),qn|=o;else{if((o&1073741824)===0)return n=m!==null?m.baseLanes|o:o,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Ht(Ns,qn),qn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=m!==null?m.baseLanes:o,Ht(Ns,qn),qn|=c}else m!==null?(c=m.baseLanes|o,i.memoizedState=null):c=o,Ht(Ns,qn),qn|=c;return Pn(n,i,f,o),i.child}function Np(n,i){var o=i.ref;(n===null&&o!==null||n!==null&&n.ref!==o)&&(i.flags|=512,i.flags|=2097152)}function Eu(n,i,o,c,f){var m=Fn(o)?kr:Sn.current;return m=ws(i,m),Ps(i,f),o=hu(n,i,o,c,m,f),c=pu(),n!==null&&!On?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Vi(n,i,f)):(Xt&&c&&Kc(i),i.flags|=1,Pn(n,i,o,f),i.child)}function Up(n,i,o,c,f){if(Fn(o)){var m=!0;za(i)}else m=!1;if(Ps(i,f),i.stateNode===null)rl(n,i),Ep(i,o,c),yu(i,o,c,f),c=!0;else if(n===null){var M=i.stateNode,N=i.memoizedProps;M.props=N;var z=M.context,J=o.contextType;typeof J=="object"&&J!==null?J=ri(J):(J=Fn(o)?kr:Sn.current,J=ws(i,J));var ve=o.getDerivedStateFromProps,_e=typeof ve=="function"||typeof M.getSnapshotBeforeUpdate=="function";_e||typeof M.UNSAFE_componentWillReceiveProps!="function"&&typeof M.componentWillReceiveProps!="function"||(N!==c||z!==J)&&wp(i,M,c,J),fr=!1;var me=i.memoizedState;M.state=me,$a(i,c,M,f),z=i.memoizedState,N!==c||me!==z||Un.current||fr?(typeof ve=="function"&&(xu(i,o,ve,c),z=i.memoizedState),(N=fr||Mp(i,o,N,c,me,z,J))?(_e||typeof M.UNSAFE_componentWillMount!="function"&&typeof M.componentWillMount!="function"||(typeof M.componentWillMount=="function"&&M.componentWillMount(),typeof M.UNSAFE_componentWillMount=="function"&&M.UNSAFE_componentWillMount()),typeof M.componentDidMount=="function"&&(i.flags|=4194308)):(typeof M.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=z),M.props=c,M.state=z,M.context=J,c=N):(typeof M.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{M=i.stateNode,Zh(n,i),N=i.memoizedProps,J=i.type===i.elementType?N:hi(i.type,N),M.props=J,_e=i.pendingProps,me=M.context,z=o.contextType,typeof z=="object"&&z!==null?z=ri(z):(z=Fn(o)?kr:Sn.current,z=ws(i,z));var Ne=o.getDerivedStateFromProps;(ve=typeof Ne=="function"||typeof M.getSnapshotBeforeUpdate=="function")||typeof M.UNSAFE_componentWillReceiveProps!="function"&&typeof M.componentWillReceiveProps!="function"||(N!==_e||me!==z)&&wp(i,M,c,z),fr=!1,me=i.memoizedState,M.state=me,$a(i,c,M,f);var ze=i.memoizedState;N!==_e||me!==ze||Un.current||fr?(typeof Ne=="function"&&(xu(i,o,Ne,c),ze=i.memoizedState),(J=fr||Mp(i,o,J,c,me,ze,z)||!1)?(ve||typeof M.UNSAFE_componentWillUpdate!="function"&&typeof M.componentWillUpdate!="function"||(typeof M.componentWillUpdate=="function"&&M.componentWillUpdate(c,ze,z),typeof M.UNSAFE_componentWillUpdate=="function"&&M.UNSAFE_componentWillUpdate(c,ze,z)),typeof M.componentDidUpdate=="function"&&(i.flags|=4),typeof M.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof M.componentDidUpdate!="function"||N===n.memoizedProps&&me===n.memoizedState||(i.flags|=4),typeof M.getSnapshotBeforeUpdate!="function"||N===n.memoizedProps&&me===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=ze),M.props=c,M.state=ze,M.context=z,c=J):(typeof M.componentDidUpdate!="function"||N===n.memoizedProps&&me===n.memoizedState||(i.flags|=4),typeof M.getSnapshotBeforeUpdate!="function"||N===n.memoizedProps&&me===n.memoizedState||(i.flags|=1024),c=!1)}return wu(n,i,o,c,m,f)}function wu(n,i,o,c,f,m){Np(n,i);var M=(i.flags&128)!==0;if(!c&&!M)return f&&zh(i,o,!1),Vi(n,i,m);c=i.stateNode,Tv.current=i;var N=M&&typeof o.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&M?(i.child=Cs(i,n.child,null,m),i.child=Cs(i,null,N,m)):Pn(n,i,N,m),i.memoizedState=c.state,f&&zh(i,o,!0),i.child}function Fp(n){var i=n.stateNode;i.pendingContext?kh(n,i.pendingContext,i.pendingContext!==i.context):i.context&&kh(n,i.context,!1),au(n,i.containerInfo)}function Op(n,i,o,c,f){return Rs(),eu(f),i.flags|=256,Pn(n,i,o,c),i.child}var Tu={dehydrated:null,treeContext:null,retryLane:0};function Au(n){return{baseLanes:n,cachePool:null,transitions:null}}function kp(n,i,o){var c=i.pendingProps,f=qt.current,m=!1,M=(i.flags&128)!==0,N;if((N=M)||(N=n!==null&&n.memoizedState===null?!1:(f&2)!==0),N?(m=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(f|=1),Ht(qt,f&1),n===null)return Jc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(M=c.children,n=c.fallback,m?(c=i.mode,m=i.child,M={mode:"hidden",children:M},(c&1)===0&&m!==null?(m.childLanes=0,m.pendingProps=M):m=gl(M,c,0,null),n=Yr(n,c,o,null),m.return=i,n.return=i,m.sibling=n,i.child=m,i.child.memoizedState=Au(o),i.memoizedState=Tu,n):Ru(i,M));if(f=n.memoizedState,f!==null&&(N=f.dehydrated,N!==null))return Av(n,i,M,c,N,f,o);if(m){m=c.fallback,M=i.mode,f=n.child,N=f.sibling;var z={mode:"hidden",children:c.children};return(M&1)===0&&i.child!==f?(c=i.child,c.childLanes=0,c.pendingProps=z,i.deletions=null):(c=xr(f,z),c.subtreeFlags=f.subtreeFlags&14680064),N!==null?m=xr(N,m):(m=Yr(m,M,o,null),m.flags|=2),m.return=i,c.return=i,c.sibling=m,i.child=c,c=m,m=i.child,M=n.child.memoizedState,M=M===null?Au(o):{baseLanes:M.baseLanes|o,cachePool:null,transitions:M.transitions},m.memoizedState=M,m.childLanes=n.childLanes&~o,i.memoizedState=Tu,c}return m=n.child,n=m.sibling,c=xr(m,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=o),c.return=i,c.sibling=null,n!==null&&(o=i.deletions,o===null?(i.deletions=[n],i.flags|=16):o.push(n)),i.child=c,i.memoizedState=null,c}function Ru(n,i){return i=gl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function il(n,i,o,c){return c!==null&&eu(c),Cs(i,n.child,null,o),n=Ru(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function Av(n,i,o,c,f,m,M){if(o)return i.flags&256?(i.flags&=-257,c=Su(Error(t(422))),il(n,i,M,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(m=c.fallback,f=i.mode,c=gl({mode:"visible",children:c.children},f,0,null),m=Yr(m,f,M,null),m.flags|=2,c.return=i,m.return=i,c.sibling=m,i.child=c,(i.mode&1)!==0&&Cs(i,n.child,null,M),i.child.memoizedState=Au(M),i.memoizedState=Tu,m);if((i.mode&1)===0)return il(n,i,M,null);if(f.data==="$!"){if(c=f.nextSibling&&f.nextSibling.dataset,c)var N=c.dgst;return c=N,m=Error(t(419)),c=Su(m,c,void 0),il(n,i,M,c)}if(N=(M&n.childLanes)!==0,On||N){if(c=un,c!==null){switch(M&-M){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(c.suspendedLanes|M))!==0?0:f,f!==0&&f!==m.retryLane&&(m.retryLane=f,zi(n,f),gi(c,n,f,-1))}return Gu(),c=Su(Error(t(421))),il(n,i,M,c)}return f.data==="$?"?(i.flags|=128,i.child=n.child,i=Bv.bind(null,n),f._reactRetry=i,null):(n=m.treeContext,Xn=lr(f.nextSibling),jn=i,Xt=!0,fi=null,n!==null&&(ni[ii++]=ki,ni[ii++]=Bi,ni[ii++]=Br,ki=n.id,Bi=n.overflow,Br=i),i=Ru(i,c.children),i.flags|=4096,i)}function Bp(n,i,o){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),ru(n.return,i,o)}function Cu(n,i,o,c,f){var m=n.memoizedState;m===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:o,tailMode:f}:(m.isBackwards=i,m.rendering=null,m.renderingStartTime=0,m.last=c,m.tail=o,m.tailMode=f)}function zp(n,i,o){var c=i.pendingProps,f=c.revealOrder,m=c.tail;if(Pn(n,i,c.children,o),c=qt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Bp(n,o,i);else if(n.tag===19)Bp(n,o,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(Ht(qt,c),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(o=i.child,f=null;o!==null;)n=o.alternate,n!==null&&Ka(n)===null&&(f=o),o=o.sibling;o=f,o===null?(f=i.child,i.child=null):(f=o.sibling,o.sibling=null),Cu(i,!1,f,o,m);break;case"backwards":for(o=null,f=i.child,i.child=null;f!==null;){if(n=f.alternate,n!==null&&Ka(n)===null){i.child=f;break}n=f.sibling,f.sibling=o,o=f,f=n}Cu(i,!0,o,null,m);break;case"together":Cu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function rl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Vi(n,i,o){if(n!==null&&(i.dependencies=n.dependencies),Wr|=i.lanes,(o&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,o=xr(n,n.pendingProps),i.child=o,o.return=i;n.sibling!==null;)n=n.sibling,o=o.sibling=xr(n,n.pendingProps),o.return=i;o.sibling=null}return i.child}function Rv(n,i,o){switch(i.tag){case 3:Fp(i),Rs();break;case 5:ep(i);break;case 1:Fn(i.type)&&za(i);break;case 4:au(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,f=i.memoizedProps.value;Ht(Xa,c._currentValue),c._currentValue=f;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Ht(qt,qt.current&1),i.flags|=128,null):(o&i.child.childLanes)!==0?kp(n,i,o):(Ht(qt,qt.current&1),n=Vi(n,i,o),n!==null?n.sibling:null);Ht(qt,qt.current&1);break;case 19:if(c=(o&i.childLanes)!==0,(n.flags&128)!==0){if(c)return zp(n,i,o);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),Ht(qt,qt.current),c)break;return null;case 22:case 23:return i.lanes=0,Ip(n,i,o)}return Vi(n,i,o)}var Hp,bu,Vp,Gp;Hp=function(n,i){for(var o=i.child;o!==null;){if(o.tag===5||o.tag===6)n.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},bu=function(){},Vp=function(n,i,o,c){var f=n.memoizedProps;if(f!==c){n=i.stateNode,Vr(wi.current);var m=null;switch(o){case"input":f=It(n,f),c=It(n,c),m=[];break;case"select":f=se({},f,{value:void 0}),c=se({},c,{value:void 0}),m=[];break;case"textarea":f=Gt(n,f),c=Gt(n,c),m=[];break;default:typeof f.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=Oa)}qe(o,c);var M;o=null;for(J in f)if(!c.hasOwnProperty(J)&&f.hasOwnProperty(J)&&f[J]!=null)if(J==="style"){var N=f[J];for(M in N)N.hasOwnProperty(M)&&(o||(o={}),o[M]="")}else J!=="dangerouslySetInnerHTML"&&J!=="children"&&J!=="suppressContentEditableWarning"&&J!=="suppressHydrationWarning"&&J!=="autoFocus"&&(a.hasOwnProperty(J)?m||(m=[]):(m=m||[]).push(J,null));for(J in c){var z=c[J];if(N=f?.[J],c.hasOwnProperty(J)&&z!==N&&(z!=null||N!=null))if(J==="style")if(N){for(M in N)!N.hasOwnProperty(M)||z&&z.hasOwnProperty(M)||(o||(o={}),o[M]="");for(M in z)z.hasOwnProperty(M)&&N[M]!==z[M]&&(o||(o={}),o[M]=z[M])}else o||(m||(m=[]),m.push(J,o)),o=z;else J==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,N=N?N.__html:void 0,z!=null&&N!==z&&(m=m||[]).push(J,z)):J==="children"?typeof z!="string"&&typeof z!="number"||(m=m||[]).push(J,""+z):J!=="suppressContentEditableWarning"&&J!=="suppressHydrationWarning"&&(a.hasOwnProperty(J)?(z!=null&&J==="onScroll"&&Wt("scroll",n),m||N===z||(m=[])):(m=m||[]).push(J,z))}o&&(m=m||[]).push("style",o);var J=m;(i.updateQueue=J)&&(i.flags|=4)}},Gp=function(n,i,o,c){o!==c&&(i.flags|=4)};function Go(n,i){if(!Xt)switch(n.tailMode){case"hidden":i=n.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?n.tail=null:o.sibling=null;break;case"collapsed":o=n.tail;for(var c=null;o!==null;)o.alternate!==null&&(c=o),o=o.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function En(n){var i=n.alternate!==null&&n.alternate.child===n.child,o=0,c=0;if(i)for(var f=n.child;f!==null;)o|=f.lanes|f.childLanes,c|=f.subtreeFlags&14680064,c|=f.flags&14680064,f.return=n,f=f.sibling;else for(f=n.child;f!==null;)o|=f.lanes|f.childLanes,c|=f.subtreeFlags,c|=f.flags,f.return=n,f=f.sibling;return n.subtreeFlags|=c,n.childLanes=o,i}function Cv(n,i,o){var c=i.pendingProps;switch(Zc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return En(i),null;case 1:return Fn(i.type)&&Ba(),En(i),null;case 3:return c=i.stateNode,Ls(),jt(Un),jt(Sn),uu(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(Wa(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,fi!==null&&(zu(fi),fi=null))),bu(n,i),En(i),null;case 5:lu(i);var f=Vr(ko.current);if(o=i.type,n!==null&&i.stateNode!=null)Vp(n,i,o,c,f),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return En(i),null}if(n=Vr(wi.current),Wa(i)){c=i.stateNode,o=i.type;var m=i.memoizedProps;switch(c[Ei]=i,c[Io]=m,n=(i.mode&1)!==0,o){case"dialog":Wt("cancel",c),Wt("close",c);break;case"iframe":case"object":case"embed":Wt("load",c);break;case"video":case"audio":for(f=0;f<Po.length;f++)Wt(Po[f],c);break;case"source":Wt("error",c);break;case"img":case"image":case"link":Wt("error",c),Wt("load",c);break;case"details":Wt("toggle",c);break;case"input":dt(c,m),Wt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!m.multiple},Wt("invalid",c);break;case"textarea":I(c,m),Wt("invalid",c)}qe(o,m),f=null;for(var M in m)if(m.hasOwnProperty(M)){var N=m[M];M==="children"?typeof N=="string"?c.textContent!==N&&(m.suppressHydrationWarning!==!0&&Fa(c.textContent,N,n),f=["children",N]):typeof N=="number"&&c.textContent!==""+N&&(m.suppressHydrationWarning!==!0&&Fa(c.textContent,N,n),f=["children",""+N]):a.hasOwnProperty(M)&&N!=null&&M==="onScroll"&&Wt("scroll",c)}switch(o){case"input":mt(c),Ot(c,m,!0);break;case"textarea":mt(c),Z(c);break;case"select":case"option":break;default:typeof m.onClick=="function"&&(c.onclick=Oa)}c=f,i.updateQueue=c,c!==null&&(i.flags|=4)}else{M=f.nodeType===9?f:f.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=fe(o)),n==="http://www.w3.org/1999/xhtml"?o==="script"?(n=M.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=M.createElement(o,{is:c.is}):(n=M.createElement(o),o==="select"&&(M=n,c.multiple?M.multiple=!0:c.size&&(M.size=c.size))):n=M.createElementNS(n,o),n[Ei]=i,n[Io]=c,Hp(n,i,!1,!1),i.stateNode=n;e:{switch(M=Re(o,c),o){case"dialog":Wt("cancel",n),Wt("close",n),f=c;break;case"iframe":case"object":case"embed":Wt("load",n),f=c;break;case"video":case"audio":for(f=0;f<Po.length;f++)Wt(Po[f],n);f=c;break;case"source":Wt("error",n),f=c;break;case"img":case"image":case"link":Wt("error",n),Wt("load",n),f=c;break;case"details":Wt("toggle",n),f=c;break;case"input":dt(n,c),f=It(n,c),Wt("invalid",n);break;case"option":f=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},f=se({},c,{value:void 0}),Wt("invalid",n);break;case"textarea":I(n,c),f=Gt(n,c),Wt("invalid",n);break;default:f=c}qe(o,f),N=f;for(m in N)if(N.hasOwnProperty(m)){var z=N[m];m==="style"?Pe(n,z):m==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,z!=null&&$e(n,z)):m==="children"?typeof z=="string"?(o!=="textarea"||z!=="")&&Te(n,z):typeof z=="number"&&Te(n,""+z):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(a.hasOwnProperty(m)?z!=null&&m==="onScroll"&&Wt("scroll",n):z!=null&&D(n,m,z,M))}switch(o){case"input":mt(n),Ot(n,c,!1);break;case"textarea":mt(n),Z(n);break;case"option":c.value!=null&&n.setAttribute("value",""+Me(c.value));break;case"select":n.multiple=!!c.multiple,m=c.value,m!=null?Vt(n,!!c.multiple,m,!1):c.defaultValue!=null&&Vt(n,!!c.multiple,c.defaultValue,!0);break;default:typeof f.onClick=="function"&&(n.onclick=Oa)}switch(o){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return En(i),null;case 6:if(n&&i.stateNode!=null)Gp(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(o=Vr(ko.current),Vr(wi.current),Wa(i)){if(c=i.stateNode,o=i.memoizedProps,c[Ei]=i,(m=c.nodeValue!==o)&&(n=jn,n!==null))switch(n.tag){case 3:Fa(c.nodeValue,o,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Fa(c.nodeValue,o,(n.mode&1)!==0)}m&&(i.flags|=4)}else c=(o.nodeType===9?o:o.ownerDocument).createTextNode(c),c[Ei]=i,i.stateNode=c}return En(i),null;case 13:if(jt(qt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Xt&&Xn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Xh(),Rs(),i.flags|=98560,m=!1;else if(m=Wa(i),c!==null&&c.dehydrated!==null){if(n===null){if(!m)throw Error(t(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(t(317));m[Ei]=i}else Rs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;En(i),m=!1}else fi!==null&&(zu(fi),fi=null),m=!0;if(!m)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=o,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(qt.current&1)!==0?on===0&&(on=3):Gu())),i.updateQueue!==null&&(i.flags|=4),En(i),null);case 4:return Ls(),bu(n,i),n===null&&Lo(i.stateNode.containerInfo),En(i),null;case 10:return iu(i.type._context),En(i),null;case 17:return Fn(i.type)&&Ba(),En(i),null;case 19:if(jt(qt),m=i.memoizedState,m===null)return En(i),null;if(c=(i.flags&128)!==0,M=m.rendering,M===null)if(c)Go(m,!1);else{if(on!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(M=Ka(n),M!==null){for(i.flags|=128,Go(m,!1),c=M.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=o,o=i.child;o!==null;)m=o,n=c,m.flags&=14680066,M=m.alternate,M===null?(m.childLanes=0,m.lanes=n,m.child=null,m.subtreeFlags=0,m.memoizedProps=null,m.memoizedState=null,m.updateQueue=null,m.dependencies=null,m.stateNode=null):(m.childLanes=M.childLanes,m.lanes=M.lanes,m.child=M.child,m.subtreeFlags=0,m.deletions=null,m.memoizedProps=M.memoizedProps,m.memoizedState=M.memoizedState,m.updateQueue=M.updateQueue,m.type=M.type,n=M.dependencies,m.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),o=o.sibling;return Ht(qt,qt.current&1|2),i.child}n=n.sibling}m.tail!==null&&q()>Us&&(i.flags|=128,c=!0,Go(m,!1),i.lanes=4194304)}else{if(!c)if(n=Ka(M),n!==null){if(i.flags|=128,c=!0,o=n.updateQueue,o!==null&&(i.updateQueue=o,i.flags|=4),Go(m,!0),m.tail===null&&m.tailMode==="hidden"&&!M.alternate&&!Xt)return En(i),null}else 2*q()-m.renderingStartTime>Us&&o!==1073741824&&(i.flags|=128,c=!0,Go(m,!1),i.lanes=4194304);m.isBackwards?(M.sibling=i.child,i.child=M):(o=m.last,o!==null?o.sibling=M:i.child=M,m.last=M)}return m.tail!==null?(i=m.tail,m.rendering=i,m.tail=i.sibling,m.renderingStartTime=q(),i.sibling=null,o=qt.current,Ht(qt,c?o&1|2:o&1),i):(En(i),null);case 22:case 23:return Vu(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(qn&1073741824)!==0&&(En(i),i.subtreeFlags&6&&(i.flags|=8192)):En(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function bv(n,i){switch(Zc(i),i.tag){case 1:return Fn(i.type)&&Ba(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Ls(),jt(Un),jt(Sn),uu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return lu(i),null;case 13:if(jt(qt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Rs()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return jt(qt),null;case 4:return Ls(),null;case 10:return iu(i.type._context),null;case 22:case 23:return Vu(),null;case 24:return null;default:return null}}var sl=!1,wn=!1,Pv=typeof WeakSet=="function"?WeakSet:Set,Oe=null;function Is(n,i){var o=n.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(c){Zt(n,i,c)}else o.current=null}function Pu(n,i,o){try{o()}catch(c){Zt(n,i,c)}}var Wp=!1;function Lv(n,i){if(Vc=Ta,n=Mh(),Nc(n)){if("selectionStart"in n)var o={start:n.selectionStart,end:n.selectionEnd};else e:{o=(o=n.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var f=c.anchorOffset,m=c.focusNode;c=c.focusOffset;try{o.nodeType,m.nodeType}catch{o=null;break e}var M=0,N=-1,z=-1,J=0,ve=0,_e=n,me=null;t:for(;;){for(var Ne;_e!==o||f!==0&&_e.nodeType!==3||(N=M+f),_e!==m||c!==0&&_e.nodeType!==3||(z=M+c),_e.nodeType===3&&(M+=_e.nodeValue.length),(Ne=_e.firstChild)!==null;)me=_e,_e=Ne;for(;;){if(_e===n)break t;if(me===o&&++J===f&&(N=M),me===m&&++ve===c&&(z=M),(Ne=_e.nextSibling)!==null)break;_e=me,me=_e.parentNode}_e=Ne}o=N===-1||z===-1?null:{start:N,end:z}}else o=null}o=o||{start:0,end:0}}else o=null;for(Gc={focusedElem:n,selectionRange:o},Ta=!1,Oe=i;Oe!==null;)if(i=Oe,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Oe=n;else for(;Oe!==null;){i=Oe;try{var ze=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(ze!==null){var Xe=ze.memoizedProps,Jt=ze.memoizedState,K=i.stateNode,X=K.getSnapshotBeforeUpdate(i.elementType===i.type?Xe:hi(i.type,Xe),Jt);K.__reactInternalSnapshotBeforeUpdate=X}break;case 3:var Q=i.stateNode.containerInfo;Q.nodeType===1?Q.textContent="":Q.nodeType===9&&Q.documentElement&&Q.removeChild(Q.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(we){Zt(i,i.return,we)}if(n=i.sibling,n!==null){n.return=i.return,Oe=n;break}Oe=i.return}return ze=Wp,Wp=!1,ze}function Wo(n,i,o){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var f=c=c.next;do{if((f.tag&n)===n){var m=f.destroy;f.destroy=void 0,m!==void 0&&Pu(i,o,m)}f=f.next}while(f!==c)}}function ol(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var o=i=i.next;do{if((o.tag&n)===n){var c=o.create;o.destroy=c()}o=o.next}while(o!==i)}}function Lu(n){var i=n.ref;if(i!==null){var o=n.stateNode;n.tag,n=o,typeof i=="function"?i(n):i.current=n}}function jp(n){var i=n.alternate;i!==null&&(n.alternate=null,jp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Ei],delete i[Io],delete i[qc],delete i[hv],delete i[pv])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Xp(n){return n.tag===5||n.tag===3||n.tag===4}function qp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Xp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Du(n,i,o){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?o.nodeType===8?o.parentNode.insertBefore(n,i):o.insertBefore(n,i):(o.nodeType===8?(i=o.parentNode,i.insertBefore(n,o)):(i=o,i.appendChild(n)),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=Oa));else if(c!==4&&(n=n.child,n!==null))for(Du(n,i,o),n=n.sibling;n!==null;)Du(n,i,o),n=n.sibling}function Iu(n,i,o){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?o.insertBefore(n,i):o.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(Iu(n,i,o),n=n.sibling;n!==null;)Iu(n,i,o),n=n.sibling}var mn=null,pi=!1;function pr(n,i,o){for(o=o.child;o!==null;)Yp(n,i,o),o=o.sibling}function Yp(n,i,o){if(st&&typeof st.onCommitFiberUnmount=="function")try{st.onCommitFiberUnmount(Ze,o)}catch{}switch(o.tag){case 5:wn||Is(o,i);case 6:var c=mn,f=pi;mn=null,pr(n,i,o),mn=c,pi=f,mn!==null&&(pi?(n=mn,o=o.stateNode,n.nodeType===8?n.parentNode.removeChild(o):n.removeChild(o)):mn.removeChild(o.stateNode));break;case 18:mn!==null&&(pi?(n=mn,o=o.stateNode,n.nodeType===8?Xc(n.parentNode,o):n.nodeType===1&&Xc(n,o),Mo(n)):Xc(mn,o.stateNode));break;case 4:c=mn,f=pi,mn=o.stateNode.containerInfo,pi=!0,pr(n,i,o),mn=c,pi=f;break;case 0:case 11:case 14:case 15:if(!wn&&(c=o.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){f=c=c.next;do{var m=f,M=m.destroy;m=m.tag,M!==void 0&&((m&2)!==0||(m&4)!==0)&&Pu(o,i,M),f=f.next}while(f!==c)}pr(n,i,o);break;case 1:if(!wn&&(Is(o,i),c=o.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=o.memoizedProps,c.state=o.memoizedState,c.componentWillUnmount()}catch(N){Zt(o,i,N)}pr(n,i,o);break;case 21:pr(n,i,o);break;case 22:o.mode&1?(wn=(c=wn)||o.memoizedState!==null,pr(n,i,o),wn=c):pr(n,i,o);break;default:pr(n,i,o)}}function $p(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var o=n.stateNode;o===null&&(o=n.stateNode=new Pv),i.forEach(function(c){var f=zv.bind(null,n,c);o.has(c)||(o.add(c),c.then(f,f))})}}function mi(n,i){var o=i.deletions;if(o!==null)for(var c=0;c<o.length;c++){var f=o[c];try{var m=n,M=i,N=M;e:for(;N!==null;){switch(N.tag){case 5:mn=N.stateNode,pi=!1;break e;case 3:mn=N.stateNode.containerInfo,pi=!0;break e;case 4:mn=N.stateNode.containerInfo,pi=!0;break e}N=N.return}if(mn===null)throw Error(t(160));Yp(m,M,f),mn=null,pi=!1;var z=f.alternate;z!==null&&(z.return=null),f.return=null}catch(J){Zt(f,i,J)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Kp(i,n),i=i.sibling}function Kp(n,i){var o=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(mi(i,n),Ai(n),c&4){try{Wo(3,n,n.return),ol(3,n)}catch(Xe){Zt(n,n.return,Xe)}try{Wo(5,n,n.return)}catch(Xe){Zt(n,n.return,Xe)}}break;case 1:mi(i,n),Ai(n),c&512&&o!==null&&Is(o,o.return);break;case 5:if(mi(i,n),Ai(n),c&512&&o!==null&&Is(o,o.return),n.flags&32){var f=n.stateNode;try{Te(f,"")}catch(Xe){Zt(n,n.return,Xe)}}if(c&4&&(f=n.stateNode,f!=null)){var m=n.memoizedProps,M=o!==null?o.memoizedProps:m,N=n.type,z=n.updateQueue;if(n.updateQueue=null,z!==null)try{N==="input"&&m.type==="radio"&&m.name!=null&&nt(f,m),Re(N,M);var J=Re(N,m);for(M=0;M<z.length;M+=2){var ve=z[M],_e=z[M+1];ve==="style"?Pe(f,_e):ve==="dangerouslySetInnerHTML"?$e(f,_e):ve==="children"?Te(f,_e):D(f,ve,_e,J)}switch(N){case"input":Ve(f,m);break;case"textarea":T(f,m);break;case"select":var me=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!m.multiple;var Ne=m.value;Ne!=null?Vt(f,!!m.multiple,Ne,!1):me!==!!m.multiple&&(m.defaultValue!=null?Vt(f,!!m.multiple,m.defaultValue,!0):Vt(f,!!m.multiple,m.multiple?[]:"",!1))}f[Io]=m}catch(Xe){Zt(n,n.return,Xe)}}break;case 6:if(mi(i,n),Ai(n),c&4){if(n.stateNode===null)throw Error(t(162));f=n.stateNode,m=n.memoizedProps;try{f.nodeValue=m}catch(Xe){Zt(n,n.return,Xe)}}break;case 3:if(mi(i,n),Ai(n),c&4&&o!==null&&o.memoizedState.isDehydrated)try{Mo(i.containerInfo)}catch(Xe){Zt(n,n.return,Xe)}break;case 4:mi(i,n),Ai(n);break;case 13:mi(i,n),Ai(n),f=n.child,f.flags&8192&&(m=f.memoizedState!==null,f.stateNode.isHidden=m,!m||f.alternate!==null&&f.alternate.memoizedState!==null||(Fu=q())),c&4&&$p(n);break;case 22:if(ve=o!==null&&o.memoizedState!==null,n.mode&1?(wn=(J=wn)||ve,mi(i,n),wn=J):mi(i,n),Ai(n),c&8192){if(J=n.memoizedState!==null,(n.stateNode.isHidden=J)&&!ve&&(n.mode&1)!==0)for(Oe=n,ve=n.child;ve!==null;){for(_e=Oe=ve;Oe!==null;){switch(me=Oe,Ne=me.child,me.tag){case 0:case 11:case 14:case 15:Wo(4,me,me.return);break;case 1:Is(me,me.return);var ze=me.stateNode;if(typeof ze.componentWillUnmount=="function"){c=me,o=me.return;try{i=c,ze.props=i.memoizedProps,ze.state=i.memoizedState,ze.componentWillUnmount()}catch(Xe){Zt(c,o,Xe)}}break;case 5:Is(me,me.return);break;case 22:if(me.memoizedState!==null){Jp(_e);continue}}Ne!==null?(Ne.return=me,Oe=Ne):Jp(_e)}ve=ve.sibling}e:for(ve=null,_e=n;;){if(_e.tag===5){if(ve===null){ve=_e;try{f=_e.stateNode,J?(m=f.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none"):(N=_e.stateNode,z=_e.memoizedProps.style,M=z!=null&&z.hasOwnProperty("display")?z.display:null,N.style.display=Ee("display",M))}catch(Xe){Zt(n,n.return,Xe)}}}else if(_e.tag===6){if(ve===null)try{_e.stateNode.nodeValue=J?"":_e.memoizedProps}catch(Xe){Zt(n,n.return,Xe)}}else if((_e.tag!==22&&_e.tag!==23||_e.memoizedState===null||_e===n)&&_e.child!==null){_e.child.return=_e,_e=_e.child;continue}if(_e===n)break e;for(;_e.sibling===null;){if(_e.return===null||_e.return===n)break e;ve===_e&&(ve=null),_e=_e.return}ve===_e&&(ve=null),_e.sibling.return=_e.return,_e=_e.sibling}}break;case 19:mi(i,n),Ai(n),c&4&&$p(n);break;case 21:break;default:mi(i,n),Ai(n)}}function Ai(n){var i=n.flags;if(i&2){try{e:{for(var o=n.return;o!==null;){if(Xp(o)){var c=o;break e}o=o.return}throw Error(t(160))}switch(c.tag){case 5:var f=c.stateNode;c.flags&32&&(Te(f,""),c.flags&=-33);var m=qp(n);Iu(n,m,f);break;case 3:case 4:var M=c.stateNode.containerInfo,N=qp(n);Du(n,N,M);break;default:throw Error(t(161))}}catch(z){Zt(n,n.return,z)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function Dv(n,i,o){Oe=n,Zp(n)}function Zp(n,i,o){for(var c=(n.mode&1)!==0;Oe!==null;){var f=Oe,m=f.child;if(f.tag===22&&c){var M=f.memoizedState!==null||sl;if(!M){var N=f.alternate,z=N!==null&&N.memoizedState!==null||wn;N=sl;var J=wn;if(sl=M,(wn=z)&&!J)for(Oe=f;Oe!==null;)M=Oe,z=M.child,M.tag===22&&M.memoizedState!==null?em(f):z!==null?(z.return=M,Oe=z):em(f);for(;m!==null;)Oe=m,Zp(m),m=m.sibling;Oe=f,sl=N,wn=J}Qp(n)}else(f.subtreeFlags&8772)!==0&&m!==null?(m.return=f,Oe=m):Qp(n)}}function Qp(n){for(;Oe!==null;){var i=Oe;if((i.flags&8772)!==0){var o=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:wn||ol(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!wn)if(o===null)c.componentDidMount();else{var f=i.elementType===i.type?o.memoizedProps:hi(i.type,o.memoizedProps);c.componentDidUpdate(f,o.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var m=i.updateQueue;m!==null&&Jh(i,m,c);break;case 3:var M=i.updateQueue;if(M!==null){if(o=null,i.child!==null)switch(i.child.tag){case 5:o=i.child.stateNode;break;case 1:o=i.child.stateNode}Jh(i,M,o)}break;case 5:var N=i.stateNode;if(o===null&&i.flags&4){o=N;var z=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":z.autoFocus&&o.focus();break;case"img":z.src&&(o.src=z.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var J=i.alternate;if(J!==null){var ve=J.memoizedState;if(ve!==null){var _e=ve.dehydrated;_e!==null&&Mo(_e)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}wn||i.flags&512&&Lu(i)}catch(me){Zt(i,i.return,me)}}if(i===n){Oe=null;break}if(o=i.sibling,o!==null){o.return=i.return,Oe=o;break}Oe=i.return}}function Jp(n){for(;Oe!==null;){var i=Oe;if(i===n){Oe=null;break}var o=i.sibling;if(o!==null){o.return=i.return,Oe=o;break}Oe=i.return}}function em(n){for(;Oe!==null;){var i=Oe;try{switch(i.tag){case 0:case 11:case 15:var o=i.return;try{ol(4,i)}catch(z){Zt(i,o,z)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var f=i.return;try{c.componentDidMount()}catch(z){Zt(i,f,z)}}var m=i.return;try{Lu(i)}catch(z){Zt(i,m,z)}break;case 5:var M=i.return;try{Lu(i)}catch(z){Zt(i,M,z)}}}catch(z){Zt(i,i.return,z)}if(i===n){Oe=null;break}var N=i.sibling;if(N!==null){N.return=i.return,Oe=N;break}Oe=i.return}}var Iv=Math.ceil,al=R.ReactCurrentDispatcher,Nu=R.ReactCurrentOwner,oi=R.ReactCurrentBatchConfig,Et=0,un=null,en=null,gn=0,qn=0,Ns=cr(0),on=0,jo=null,Wr=0,ll=0,Uu=0,Xo=null,kn=null,Fu=0,Us=1/0,Gi=null,cl=!1,Ou=null,mr=null,ul=!1,gr=null,dl=0,qo=0,ku=null,fl=-1,hl=0;function Ln(){return(Et&6)!==0?q():fl!==-1?fl:fl=q()}function vr(n){return(n.mode&1)===0?1:(Et&2)!==0&&gn!==0?gn&-gn:gv.transition!==null?(hl===0&&(hl=bn()),hl):(n=_t,n!==0||(n=window.event,n=n===void 0?16:nh(n.type)),n)}function gi(n,i,o,c){if(50<qo)throw qo=0,ku=null,Error(t(185));Qt(n,o,c),((Et&2)===0||n!==un)&&(n===un&&((Et&2)===0&&(ll|=o),on===4&&_r(n,gn)),Bn(n,c),o===1&&Et===0&&(i.mode&1)===0&&(Us=q()+500,Ha&&dr()))}function Bn(n,i){var o=n.callbackNode;Ur(n,i);var c=ui(n,n===un?gn:0);if(c===0)o!==null&&Y(o),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(o!=null&&Y(o),i===1)n.tag===0?mv(nm.bind(null,n)):Hh(nm.bind(null,n)),dv(function(){(Et&6)===0&&dr()}),o=null;else{switch(Yf(c)){case 1:o=Ce;break;case 4:o=Be;break;case 16:o=Ie;break;case 536870912:o=rt;break;default:o=Ie}o=um(o,tm.bind(null,n))}n.callbackPriority=i,n.callbackNode=o}}function tm(n,i){if(fl=-1,hl=0,(Et&6)!==0)throw Error(t(327));var o=n.callbackNode;if(Fs()&&n.callbackNode!==o)return null;var c=ui(n,n===un?gn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=pl(n,c);else{i=c;var f=Et;Et|=2;var m=rm();(un!==n||gn!==i)&&(Gi=null,Us=q()+500,Xr(n,i));do try{Fv();break}catch(N){im(n,N)}while(!0);nu(),al.current=m,Et=f,en!==null?i=0:(un=null,gn=0,i=on)}if(i!==0){if(i===2&&(f=Bt(n),f!==0&&(c=f,i=Bu(n,f))),i===1)throw o=jo,Xr(n,0),_r(n,c),Bn(n,q()),o;if(i===6)_r(n,c);else{if(f=n.current.alternate,(c&30)===0&&!Nv(f)&&(i=pl(n,c),i===2&&(m=Bt(n),m!==0&&(c=m,i=Bu(n,m))),i===1))throw o=jo,Xr(n,0),_r(n,c),Bn(n,q()),o;switch(n.finishedWork=f,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:qr(n,kn,Gi);break;case 3:if(_r(n,c),(c&130023424)===c&&(i=Fu+500-q(),10<i)){if(ui(n,0)!==0)break;if(f=n.suspendedLanes,(f&c)!==c){Ln(),n.pingedLanes|=n.suspendedLanes&f;break}n.timeoutHandle=jc(qr.bind(null,n,kn,Gi),i);break}qr(n,kn,Gi);break;case 4:if(_r(n,c),(c&4194240)===c)break;for(i=n.eventTimes,f=-1;0<c;){var M=31-St(c);m=1<<M,M=i[M],M>f&&(f=M),c&=~m}if(c=f,c=q()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*Iv(c/1960))-c,10<c){n.timeoutHandle=jc(qr.bind(null,n,kn,Gi),c);break}qr(n,kn,Gi);break;case 5:qr(n,kn,Gi);break;default:throw Error(t(329))}}}return Bn(n,q()),n.callbackNode===o?tm.bind(null,n):null}function Bu(n,i){var o=Xo;return n.current.memoizedState.isDehydrated&&(Xr(n,i).flags|=256),n=pl(n,i),n!==2&&(i=kn,kn=o,i!==null&&zu(i)),n}function zu(n){kn===null?kn=n:kn.push.apply(kn,n)}function Nv(n){for(var i=n;;){if(i.flags&16384){var o=i.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var c=0;c<o.length;c++){var f=o[c],m=f.getSnapshot;f=f.value;try{if(!di(m(),f))return!1}catch{return!1}}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function _r(n,i){for(i&=~Uu,i&=~ll,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var o=31-St(i),c=1<<o;n[o]=-1,i&=~c}}function nm(n){if((Et&6)!==0)throw Error(t(327));Fs();var i=ui(n,0);if((i&1)===0)return Bn(n,q()),null;var o=pl(n,i);if(n.tag!==0&&o===2){var c=Bt(n);c!==0&&(i=c,o=Bu(n,c))}if(o===1)throw o=jo,Xr(n,0),_r(n,i),Bn(n,q()),o;if(o===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,qr(n,kn,Gi),Bn(n,q()),null}function Hu(n,i){var o=Et;Et|=1;try{return n(i)}finally{Et=o,Et===0&&(Us=q()+500,Ha&&dr())}}function jr(n){gr!==null&&gr.tag===0&&(Et&6)===0&&Fs();var i=Et;Et|=1;var o=oi.transition,c=_t;try{if(oi.transition=null,_t=1,n)return n()}finally{_t=c,oi.transition=o,Et=i,(Et&6)===0&&dr()}}function Vu(){qn=Ns.current,jt(Ns)}function Xr(n,i){n.finishedWork=null,n.finishedLanes=0;var o=n.timeoutHandle;if(o!==-1&&(n.timeoutHandle=-1,uv(o)),en!==null)for(o=en.return;o!==null;){var c=o;switch(Zc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Ba();break;case 3:Ls(),jt(Un),jt(Sn),uu();break;case 5:lu(c);break;case 4:Ls();break;case 13:jt(qt);break;case 19:jt(qt);break;case 10:iu(c.type._context);break;case 22:case 23:Vu()}o=o.return}if(un=n,en=n=xr(n.current,null),gn=qn=i,on=0,jo=null,Uu=ll=Wr=0,kn=Xo=null,Hr!==null){for(i=0;i<Hr.length;i++)if(o=Hr[i],c=o.interleaved,c!==null){o.interleaved=null;var f=c.next,m=o.pending;if(m!==null){var M=m.next;m.next=f,c.next=M}o.pending=c}Hr=null}return n}function im(n,i){do{var o=en;try{if(nu(),Za.current=tl,Qa){for(var c=Yt.memoizedState;c!==null;){var f=c.queue;f!==null&&(f.pending=null),c=c.next}Qa=!1}if(Gr=0,cn=sn=Yt=null,Bo=!1,zo=0,Nu.current=null,o===null||o.return===null){on=1,jo=i,en=null;break}e:{var m=n,M=o.return,N=o,z=i;if(i=gn,N.flags|=32768,z!==null&&typeof z=="object"&&typeof z.then=="function"){var J=z,ve=N,_e=ve.tag;if((ve.mode&1)===0&&(_e===0||_e===11||_e===15)){var me=ve.alternate;me?(ve.updateQueue=me.updateQueue,ve.memoizedState=me.memoizedState,ve.lanes=me.lanes):(ve.updateQueue=null,ve.memoizedState=null)}var Ne=Cp(M);if(Ne!==null){Ne.flags&=-257,bp(Ne,M,N,m,i),Ne.mode&1&&Rp(m,J,i),i=Ne,z=J;var ze=i.updateQueue;if(ze===null){var Xe=new Set;Xe.add(z),i.updateQueue=Xe}else ze.add(z);break e}else{if((i&1)===0){Rp(m,J,i),Gu();break e}z=Error(t(426))}}else if(Xt&&N.mode&1){var Jt=Cp(M);if(Jt!==null){(Jt.flags&65536)===0&&(Jt.flags|=256),bp(Jt,M,N,m,i),eu(Ds(z,N));break e}}m=z=Ds(z,N),on!==4&&(on=2),Xo===null?Xo=[m]:Xo.push(m),m=M;do{switch(m.tag){case 3:m.flags|=65536,i&=-i,m.lanes|=i;var K=Tp(m,z,i);Qh(m,K);break e;case 1:N=z;var X=m.type,Q=m.stateNode;if((m.flags&128)===0&&(typeof X.getDerivedStateFromError=="function"||Q!==null&&typeof Q.componentDidCatch=="function"&&(mr===null||!mr.has(Q)))){m.flags|=65536,i&=-i,m.lanes|=i;var we=Ap(m,N,i);Qh(m,we);break e}}m=m.return}while(m!==null)}om(o)}catch(Ye){i=Ye,en===o&&o!==null&&(en=o=o.return);continue}break}while(!0)}function rm(){var n=al.current;return al.current=tl,n===null?tl:n}function Gu(){(on===0||on===3||on===2)&&(on=4),un===null||(Wr&268435455)===0&&(ll&268435455)===0||_r(un,gn)}function pl(n,i){var o=Et;Et|=2;var c=rm();(un!==n||gn!==i)&&(Gi=null,Xr(n,i));do try{Uv();break}catch(f){im(n,f)}while(!0);if(nu(),Et=o,al.current=c,en!==null)throw Error(t(261));return un=null,gn=0,on}function Uv(){for(;en!==null;)sm(en)}function Fv(){for(;en!==null&&!ne();)sm(en)}function sm(n){var i=cm(n.alternate,n,qn);n.memoizedProps=n.pendingProps,i===null?om(n):en=i,Nu.current=null}function om(n){var i=n;do{var o=i.alternate;if(n=i.return,(i.flags&32768)===0){if(o=Cv(o,i,qn),o!==null){en=o;return}}else{if(o=bv(o,i),o!==null){o.flags&=32767,en=o;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{on=6,en=null;return}}if(i=i.sibling,i!==null){en=i;return}en=i=n}while(i!==null);on===0&&(on=5)}function qr(n,i,o){var c=_t,f=oi.transition;try{oi.transition=null,_t=1,Ov(n,i,o,c)}finally{oi.transition=f,_t=c}return null}function Ov(n,i,o,c){do Fs();while(gr!==null);if((Et&6)!==0)throw Error(t(327));o=n.finishedWork;var f=n.finishedLanes;if(o===null)return null;if(n.finishedWork=null,n.finishedLanes=0,o===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var m=o.lanes|o.childLanes;if(yn(n,m),n===un&&(en=un=null,gn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||ul||(ul=!0,um(Ie,function(){return Fs(),null})),m=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||m){m=oi.transition,oi.transition=null;var M=_t;_t=1;var N=Et;Et|=4,Nu.current=null,Lv(n,o),Kp(o,n),iv(Gc),Ta=!!Vc,Gc=Vc=null,n.current=o,Dv(o),ie(),Et=N,_t=M,oi.transition=m}else n.current=o;if(ul&&(ul=!1,gr=n,dl=f),m=n.pendingLanes,m===0&&(mr=null),Ct(o.stateNode),Bn(n,q()),i!==null)for(c=n.onRecoverableError,o=0;o<i.length;o++)f=i[o],c(f.value,{componentStack:f.stack,digest:f.digest});if(cl)throw cl=!1,n=Ou,Ou=null,n;return(dl&1)!==0&&n.tag!==0&&Fs(),m=n.pendingLanes,(m&1)!==0?n===ku?qo++:(qo=0,ku=n):qo=0,dr(),null}function Fs(){if(gr!==null){var n=Yf(dl),i=oi.transition,o=_t;try{if(oi.transition=null,_t=16>n?16:n,gr===null)var c=!1;else{if(n=gr,gr=null,dl=0,(Et&6)!==0)throw Error(t(331));var f=Et;for(Et|=4,Oe=n.current;Oe!==null;){var m=Oe,M=m.child;if((Oe.flags&16)!==0){var N=m.deletions;if(N!==null){for(var z=0;z<N.length;z++){var J=N[z];for(Oe=J;Oe!==null;){var ve=Oe;switch(ve.tag){case 0:case 11:case 15:Wo(8,ve,m)}var _e=ve.child;if(_e!==null)_e.return=ve,Oe=_e;else for(;Oe!==null;){ve=Oe;var me=ve.sibling,Ne=ve.return;if(jp(ve),ve===J){Oe=null;break}if(me!==null){me.return=Ne,Oe=me;break}Oe=Ne}}}var ze=m.alternate;if(ze!==null){var Xe=ze.child;if(Xe!==null){ze.child=null;do{var Jt=Xe.sibling;Xe.sibling=null,Xe=Jt}while(Xe!==null)}}Oe=m}}if((m.subtreeFlags&2064)!==0&&M!==null)M.return=m,Oe=M;else e:for(;Oe!==null;){if(m=Oe,(m.flags&2048)!==0)switch(m.tag){case 0:case 11:case 15:Wo(9,m,m.return)}var K=m.sibling;if(K!==null){K.return=m.return,Oe=K;break e}Oe=m.return}}var X=n.current;for(Oe=X;Oe!==null;){M=Oe;var Q=M.child;if((M.subtreeFlags&2064)!==0&&Q!==null)Q.return=M,Oe=Q;else e:for(M=X;Oe!==null;){if(N=Oe,(N.flags&2048)!==0)try{switch(N.tag){case 0:case 11:case 15:ol(9,N)}}catch(Ye){Zt(N,N.return,Ye)}if(N===M){Oe=null;break e}var we=N.sibling;if(we!==null){we.return=N.return,Oe=we;break e}Oe=N.return}}if(Et=f,dr(),st&&typeof st.onPostCommitFiberRoot=="function")try{st.onPostCommitFiberRoot(Ze,n)}catch{}c=!0}return c}finally{_t=o,oi.transition=i}}return!1}function am(n,i,o){i=Ds(o,i),i=Tp(n,i,1),n=hr(n,i,1),i=Ln(),n!==null&&(Qt(n,1,i),Bn(n,i))}function Zt(n,i,o){if(n.tag===3)am(n,n,o);else for(;i!==null;){if(i.tag===3){am(i,n,o);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(mr===null||!mr.has(c))){n=Ds(o,n),n=Ap(i,n,1),i=hr(i,n,1),n=Ln(),i!==null&&(Qt(i,1,n),Bn(i,n));break}}i=i.return}}function kv(n,i,o){var c=n.pingCache;c!==null&&c.delete(i),i=Ln(),n.pingedLanes|=n.suspendedLanes&o,un===n&&(gn&o)===o&&(on===4||on===3&&(gn&130023424)===gn&&500>q()-Fu?Xr(n,0):Uu|=o),Bn(n,i)}function lm(n,i){i===0&&((n.mode&1)===0?i=1:(i=vt,vt<<=1,(vt&130023424)===0&&(vt=4194304)));var o=Ln();n=zi(n,i),n!==null&&(Qt(n,i,o),Bn(n,o))}function Bv(n){var i=n.memoizedState,o=0;i!==null&&(o=i.retryLane),lm(n,o)}function zv(n,i){var o=0;switch(n.tag){case 13:var c=n.stateNode,f=n.memoizedState;f!==null&&(o=f.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),lm(n,o)}var cm;cm=function(n,i,o){if(n!==null)if(n.memoizedProps!==i.pendingProps||Un.current)On=!0;else{if((n.lanes&o)===0&&(i.flags&128)===0)return On=!1,Rv(n,i,o);On=(n.flags&131072)!==0}else On=!1,Xt&&(i.flags&1048576)!==0&&Vh(i,Ga,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;rl(n,i),n=i.pendingProps;var f=ws(i,Sn.current);Ps(i,o),f=hu(null,i,c,n,f,o);var m=pu();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Fn(c)?(m=!0,za(i)):m=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,ou(i),f.updater=nl,i.stateNode=f,f._reactInternals=i,yu(i,c,n,o),i=wu(null,i,c,!0,m,o)):(i.tag=0,Xt&&m&&Kc(i),Pn(null,i,f,o),i=i.child),i;case 16:c=i.elementType;e:{switch(rl(n,i),n=i.pendingProps,f=c._init,c=f(c._payload),i.type=c,f=i.tag=Vv(c),n=hi(c,n),f){case 0:i=Eu(null,i,c,n,o);break e;case 1:i=Up(null,i,c,n,o);break e;case 11:i=Pp(null,i,c,n,o);break e;case 14:i=Lp(null,i,c,hi(c.type,n),o);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:hi(c,f),Eu(n,i,c,f,o);case 1:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:hi(c,f),Up(n,i,c,f,o);case 3:e:{if(Fp(i),n===null)throw Error(t(387));c=i.pendingProps,m=i.memoizedState,f=m.element,Zh(n,i),$a(i,c,null,o);var M=i.memoizedState;if(c=M.element,m.isDehydrated)if(m={element:c,isDehydrated:!1,cache:M.cache,pendingSuspenseBoundaries:M.pendingSuspenseBoundaries,transitions:M.transitions},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){f=Ds(Error(t(423)),i),i=Op(n,i,c,o,f);break e}else if(c!==f){f=Ds(Error(t(424)),i),i=Op(n,i,c,o,f);break e}else for(Xn=lr(i.stateNode.containerInfo.firstChild),jn=i,Xt=!0,fi=null,o=$h(i,null,c,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(Rs(),c===f){i=Vi(n,i,o);break e}Pn(n,i,c,o)}i=i.child}return i;case 5:return ep(i),n===null&&Jc(i),c=i.type,f=i.pendingProps,m=n!==null?n.memoizedProps:null,M=f.children,Wc(c,f)?M=null:m!==null&&Wc(c,m)&&(i.flags|=32),Np(n,i),Pn(n,i,M,o),i.child;case 6:return n===null&&Jc(i),null;case 13:return kp(n,i,o);case 4:return au(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Cs(i,null,c,o):Pn(n,i,c,o),i.child;case 11:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:hi(c,f),Pp(n,i,c,f,o);case 7:return Pn(n,i,i.pendingProps,o),i.child;case 8:return Pn(n,i,i.pendingProps.children,o),i.child;case 12:return Pn(n,i,i.pendingProps.children,o),i.child;case 10:e:{if(c=i.type._context,f=i.pendingProps,m=i.memoizedProps,M=f.value,Ht(Xa,c._currentValue),c._currentValue=M,m!==null)if(di(m.value,M)){if(m.children===f.children&&!Un.current){i=Vi(n,i,o);break e}}else for(m=i.child,m!==null&&(m.return=i);m!==null;){var N=m.dependencies;if(N!==null){M=m.child;for(var z=N.firstContext;z!==null;){if(z.context===c){if(m.tag===1){z=Hi(-1,o&-o),z.tag=2;var J=m.updateQueue;if(J!==null){J=J.shared;var ve=J.pending;ve===null?z.next=z:(z.next=ve.next,ve.next=z),J.pending=z}}m.lanes|=o,z=m.alternate,z!==null&&(z.lanes|=o),ru(m.return,o,i),N.lanes|=o;break}z=z.next}}else if(m.tag===10)M=m.type===i.type?null:m.child;else if(m.tag===18){if(M=m.return,M===null)throw Error(t(341));M.lanes|=o,N=M.alternate,N!==null&&(N.lanes|=o),ru(M,o,i),M=m.sibling}else M=m.child;if(M!==null)M.return=m;else for(M=m;M!==null;){if(M===i){M=null;break}if(m=M.sibling,m!==null){m.return=M.return,M=m;break}M=M.return}m=M}Pn(n,i,f.children,o),i=i.child}return i;case 9:return f=i.type,c=i.pendingProps.children,Ps(i,o),f=ri(f),c=c(f),i.flags|=1,Pn(n,i,c,o),i.child;case 14:return c=i.type,f=hi(c,i.pendingProps),f=hi(c.type,f),Lp(n,i,c,f,o);case 15:return Dp(n,i,i.type,i.pendingProps,o);case 17:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:hi(c,f),rl(n,i),i.tag=1,Fn(c)?(n=!0,za(i)):n=!1,Ps(i,o),Ep(i,c,f),yu(i,c,f,o),wu(null,i,c,!0,n,o);case 19:return zp(n,i,o);case 22:return Ip(n,i,o)}throw Error(t(156,i.tag))};function um(n,i){return A(n,i)}function Hv(n,i,o,c){this.tag=n,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ai(n,i,o,c){return new Hv(n,i,o,c)}function Wu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Vv(n){if(typeof n=="function")return Wu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===$)return 11;if(n===ae)return 14}return 2}function xr(n,i){var o=n.alternate;return o===null?(o=ai(n.tag,i,n.key,n.mode),o.elementType=n.elementType,o.type=n.type,o.stateNode=n.stateNode,o.alternate=n,n.alternate=o):(o.pendingProps=i,o.type=n.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=n.flags&14680064,o.childLanes=n.childLanes,o.lanes=n.lanes,o.child=n.child,o.memoizedProps=n.memoizedProps,o.memoizedState=n.memoizedState,o.updateQueue=n.updateQueue,i=n.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=n.sibling,o.index=n.index,o.ref=n.ref,o}function ml(n,i,o,c,f,m){var M=2;if(c=n,typeof n=="function")Wu(n)&&(M=1);else if(typeof n=="string")M=5;else e:switch(n){case O:return Yr(o.children,f,m,i);case G:M=8,f|=8;break;case b:return n=ai(12,o,i,f|2),n.elementType=b,n.lanes=m,n;case te:return n=ai(13,o,i,f),n.elementType=te,n.lanes=m,n;case ce:return n=ai(19,o,i,f),n.elementType=ce,n.lanes=m,n;case he:return gl(o,f,m,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case C:M=10;break e;case H:M=9;break e;case $:M=11;break e;case ae:M=14;break e;case oe:M=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ai(M,o,i,f),i.elementType=n,i.type=c,i.lanes=m,i}function Yr(n,i,o,c){return n=ai(7,n,c,i),n.lanes=o,n}function gl(n,i,o,c){return n=ai(22,n,c,i),n.elementType=he,n.lanes=o,n.stateNode={isHidden:!1},n}function ju(n,i,o){return n=ai(6,n,null,i),n.lanes=o,n}function Xu(n,i,o){return i=ai(4,n.children!==null?n.children:[],n.key,i),i.lanes=o,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function Gv(n,i,o,c,f){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=xn(0),this.expirationTimes=xn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xn(0),this.identifierPrefix=c,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function qu(n,i,o,c,f,m,M,N,z){return n=new Gv(n,i,o,N,z),i===1?(i=1,m===!0&&(i|=8)):i=0,m=ai(3,null,null,i),n.current=m,m.stateNode=n,m.memoizedState={element:c,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},ou(m),n}function Wv(n,i,o){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:U,key:c==null?null:""+c,children:n,containerInfo:i,implementation:o}}function dm(n){if(!n)return ur;n=n._reactInternals;e:{if(Ui(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Fn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var o=n.type;if(Fn(o))return Bh(n,o,i)}return i}function fm(n,i,o,c,f,m,M,N,z){return n=qu(o,c,!0,n,f,m,M,N,z),n.context=dm(null),o=n.current,c=Ln(),f=vr(o),m=Hi(c,f),m.callback=i??null,hr(o,m,f),n.current.lanes=f,Qt(n,f,c),Bn(n,c),n}function vl(n,i,o,c){var f=i.current,m=Ln(),M=vr(f);return o=dm(o),i.context===null?i.context=o:i.pendingContext=o,i=Hi(m,M),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=hr(f,i,M),n!==null&&(gi(n,f,M,m),Ya(n,f,M)),M}function _l(n){return n=n.current,n.child?(n.child.tag===5,n.child.stateNode):null}function hm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var o=n.retryLane;n.retryLane=o!==0&&o<i?o:i}}function Yu(n,i){hm(n,i),(n=n.alternate)&&hm(n,i)}function jv(){return null}var pm=typeof reportError=="function"?reportError:function(n){console.error(n)};function $u(n){this._internalRoot=n}xl.prototype.render=$u.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));vl(n,i,null,null)},xl.prototype.unmount=$u.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;jr(function(){vl(null,n,null,null)}),i[Fi]=null}};function xl(n){this._internalRoot=n}xl.prototype.unstable_scheduleHydration=function(n){if(n){var i=Zf();n={blockedOn:null,target:n,priority:i};for(var o=0;o<sr.length&&i!==0&&i<sr[o].priority;o++);sr.splice(o,0,n),o===0&&eh(n)}};function Ku(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function yl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function mm(){}function Xv(n,i,o,c,f){if(f){if(typeof c=="function"){var m=c;c=function(){var J=_l(M);m.call(J)}}var M=fm(i,c,n,0,null,!1,!1,"",mm);return n._reactRootContainer=M,n[Fi]=M.current,Lo(n.nodeType===8?n.parentNode:n),jr(),M}for(;f=n.lastChild;)n.removeChild(f);if(typeof c=="function"){var N=c;c=function(){var J=_l(z);N.call(J)}}var z=qu(n,0,!1,null,null,!1,!1,"",mm);return n._reactRootContainer=z,n[Fi]=z.current,Lo(n.nodeType===8?n.parentNode:n),jr(function(){vl(i,z,o,c)}),z}function Sl(n,i,o,c,f){var m=o._reactRootContainer;if(m){var M=m;if(typeof f=="function"){var N=f;f=function(){var z=_l(M);N.call(z)}}vl(i,M,n,f)}else M=Xv(o,i,n,f,c);return _l(M)}$f=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var o=rn(i.pendingLanes);o!==0&&(Fr(i,o|1),Bn(i,q()),(Et&6)===0&&(Us=q()+500,dr()))}break;case 13:jr(function(){var c=zi(n,1);if(c!==null){var f=Ln();gi(c,n,1,f)}}),Yu(n,1)}},Sc=function(n){if(n.tag===13){var i=zi(n,134217728);if(i!==null){var o=Ln();gi(i,n,134217728,o)}Yu(n,134217728)}},Kf=function(n){if(n.tag===13){var i=vr(n),o=zi(n,i);if(o!==null){var c=Ln();gi(o,n,i,c)}Yu(n,i)}},Zf=function(){return _t},Qf=function(n,i){var o=_t;try{return _t=n,i()}finally{_t=o}},ye=function(n,i,o){switch(i){case"input":if(Ve(n,o),i=o.name,o.type==="radio"&&i!=null){for(o=n;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<o.length;i++){var c=o[i];if(c!==n&&c.form===n.form){var f=ka(c);if(!f)throw Error(t(90));nn(c),Ve(c,f)}}}break;case"textarea":T(n,o);break;case"select":i=o.value,i!=null&&Vt(n,!!o.multiple,i,!1)}},ut=Hu,bt=jr;var qv={usingClientEntryPoint:!1,Events:[No,Ms,ka,pe,We,Hu]},Yo={findFiberByHostInstance:Or,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Yv={bundleType:Yo.bundleType,version:Yo.version,rendererPackageName:Yo.rendererPackageName,rendererConfig:Yo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:R.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Sa(n),n===null?null:n.stateNode},findFiberByHostInstance:Yo.findFiberByHostInstance||jv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ml=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ml.isDisabled&&Ml.supportsFiber)try{Ze=Ml.inject(Yv),st=Ml}catch{}}return zn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=qv,zn.createPortal=function(n,i){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ku(i))throw Error(t(200));return Wv(n,i,null,o)},zn.createRoot=function(n,i){if(!Ku(n))throw Error(t(299));var o=!1,c="",f=pm;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=qu(n,1,!1,null,null,o,!1,c,f),n[Fi]=i.current,Lo(n.nodeType===8?n.parentNode:n),new $u(i)},zn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=Sa(i),n=n===null?null:n.stateNode,n},zn.flushSync=function(n){return jr(n)},zn.hydrate=function(n,i,o){if(!yl(i))throw Error(t(200));return Sl(null,n,i,!0,o)},zn.hydrateRoot=function(n,i,o){if(!Ku(n))throw Error(t(405));var c=o!=null&&o.hydratedSources||null,f=!1,m="",M=pm;if(o!=null&&(o.unstable_strictMode===!0&&(f=!0),o.identifierPrefix!==void 0&&(m=o.identifierPrefix),o.onRecoverableError!==void 0&&(M=o.onRecoverableError)),i=fm(i,null,n,1,o??null,f,!1,m,M),n[Fi]=i.current,Lo(n),c)for(n=0;n<c.length;n++)o=c[n],f=o._getVersion,f=f(o._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[o,f]:i.mutableSourceEagerHydrationData.push(o,f);return new xl(i)},zn.render=function(n,i,o){if(!yl(i))throw Error(t(200));return Sl(null,n,i,!1,o)},zn.unmountComponentAtNode=function(n){if(!yl(n))throw Error(t(40));return n._reactRootContainer?(jr(function(){Sl(null,null,n,!1,function(){n._reactRootContainer=null,n[Fi]=null})}),!0):!1},zn.unstable_batchedUpdates=Hu,zn.unstable_renderSubtreeIntoContainer=function(n,i,o,c){if(!yl(o))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Sl(n,i,o,!1,c)},zn.version="18.3.1-next-f1338f8080-20240426",zn}var Em;function n_(){if(Em)return Ju.exports;Em=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Ju.exports=t_(),Ju.exports}var wm;function i_(){if(wm)return El;wm=1;var s=n_();return El.createRoot=s.createRoot,El.hydrateRoot=s.hydrateRoot,El}var r_=i_();const s_=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Fg=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();var o_={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const a_=Rn.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:a="",children:l,iconNode:u,...d},p)=>Rn.createElement("svg",{ref:p,...o_,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:Fg("lucide",a),...d},[...u.map(([h,g])=>Rn.createElement(h,g)),...Array.isArray(l)?l:[l]]));const pn=(s,e)=>{const t=Rn.forwardRef(({className:r,...a},l)=>Rn.createElement(a_,{ref:l,iconNode:e,className:Fg(`lucide-${s_(s)}`,r),...a}));return t.displayName=`${s}`,t};const l_=pn("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);const c_=pn("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);const u_=pn("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);const d_=pn("CircleHelp",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);const f_=pn("CloudSun",[["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}],["path",{d:"M15.947 12.65a4 4 0 0 0-5.925-4.128",key:"dpwdj0"}],["path",{d:"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z",key:"s09mg5"}]]);const h_=pn("Expand",[["path",{d:"m21 21-6-6m6 6v-4.8m0 4.8h-4.8",key:"1c15vz"}],["path",{d:"M3 16.2V21m0 0h4.8M3 21l6-6",key:"1fsnz2"}],["path",{d:"M21 7.8V3m0 0h-4.8M21 3l-6 6",key:"hawz9i"}],["path",{d:"M3 7.8V3m0 0h4.8M3 3l6 6",key:"u9ee12"}]]);const Tm=pn("Gauge",[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]);const p_=pn("Lightbulb",[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]]);const nd=pn("MapPin",[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);const m_=pn("Megaphone",[["path",{d:"m3 11 18-5v12L3 14v-3z",key:"n962bs"}],["path",{d:"M11.6 16.8a3 3 0 1 1-5.8-1.6",key:"1yl0tm"}]]);const Am=pn("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);const id=pn("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);const Rm=pn("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);const wl=pn("TrainFront",[["path",{d:"M8 3.1V7a4 4 0 0 0 8 0V3.1",key:"1v71zp"}],["path",{d:"m9 15-1-1",key:"1yrq24"}],["path",{d:"m15 15 1-1",key:"1t0d6s"}],["path",{d:"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z",key:"1p0hjs"}],["path",{d:"m8 19-2 3",key:"13i0xs"}],["path",{d:"m16 19 2 3",key:"xo31yx"}]]);const Tl=pn("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);const g_=pn("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);const v_=pn("VolumeX",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]]);const __=pn("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);class x_{context;master;engineGain;engineOsc;windGain;windFilter;muted=!1;async start(){this.context||this.createGraph(),this.context?.state==="suspended"&&await this.context.resume()}createGraph(){const e=window.AudioContext;this.context=new e;const t=this.context;this.master=t.createGain(),this.master.gain.value=this.muted?0:.42,this.master.connect(t.destination),this.engineOsc=t.createOscillator(),this.engineOsc.type="sawtooth",this.engineOsc.frequency.value=42;const r=t.createBiquadFilter();r.type="lowpass",r.frequency.value=180,this.engineGain=t.createGain(),this.engineGain.gain.value=.025,this.engineOsc.connect(r).connect(this.engineGain).connect(this.master),this.engineOsc.start();const a=t.createBuffer(1,t.sampleRate*2,t.sampleRate),l=a.getChannelData(0);for(let d=0;d<l.length;d+=1)l[d]=Math.random()*2-1;const u=t.createBufferSource();u.buffer=a,u.loop=!0,this.windFilter=t.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=500,this.windFilter.Q.value=.45,this.windGain=t.createGain(),this.windGain.gain.value=0,u.connect(this.windFilter).connect(this.windGain).connect(this.master),u.start()}update(e,t){if(!this.context)return;const r=this.context.currentTime,a=e/3.6;this.engineOsc?.frequency.setTargetAtTime(38+t*4.5+a*.7,r,.12),this.engineGain?.gain.setTargetAtTime(.018+t*.005,r,.1),this.windGain?.gain.setTargetAtTime(Math.min(.2,a*.0045),r,.15),this.windFilter?.frequency.setTargetAtTime(280+a*35,r,.2)}horn(){if(!this.context||!this.master)return;const e=this.context,t=e.createGain();t.gain.setValueAtTime(0,e.currentTime),t.gain.linearRampToValueAtTime(.5,e.currentTime+.07),t.gain.setValueAtTime(.5,e.currentTime+.72),t.gain.exponentialRampToValueAtTime(.001,e.currentTime+1.25),t.connect(this.master),[220,277.18].forEach(r=>{const a=e.createOscillator();a.type="sawtooth",a.frequency.value=r;const l=e.createBiquadFilter();l.type="lowpass",l.frequency.value=1050,a.connect(l).connect(t),a.start(),a.stop(e.currentTime+1.3)})}brake(){if(!this.context||!this.master)return;const e=this.context.createOscillator(),t=this.context.createGain();e.type="sine",e.frequency.setValueAtTime(1550,this.context.currentTime),e.frequency.exponentialRampToValueAtTime(620,this.context.currentTime+.65),t.gain.setValueAtTime(.06,this.context.currentTime),t.gain.exponentialRampToValueAtTime(.001,this.context.currentTime+.7),e.connect(t).connect(this.master),e.start(),e.stop(this.context.currentTime+.75)}toggleMute(){return this.muted=!this.muted,this.master&&this.context&&this.master.gain.setTargetAtTime(this.muted?0:.42,this.context.currentTime,.05),this.muted}dispose(){this.context?.close(),this.context=void 0}}const bf="180",y_=0,Cm=1,S_=2,Og=1,kg=2,$i=3,Ir=0,Nn=1,Ki=2,Lr=0,so=1,bm=2,Pm=3,Lm=4,M_=5,rs=100,E_=101,w_=102,T_=103,A_=104,R_=200,C_=201,b_=202,P_=203,kd=204,Bd=205,L_=206,D_=207,I_=208,N_=209,U_=210,F_=211,O_=212,k_=213,B_=214,zd=0,Hd=1,Vd=2,ao=3,Gd=4,Wd=5,jd=6,Xd=7,pc=0,z_=1,H_=2,Dr=0,V_=1,G_=2,W_=3,Bg=4,j_=5,X_=6,q_=7,zg=300,lo=301,co=302,qd=303,Yd=304,mc=306,ac=1e3,os=1001,$d=1002,Qn=1003,Y_=1004,Al=1005,Pi=1006,rd=1007,as=1008,Ii=1009,Hg=1010,Vg=1011,da=1012,Pf=1013,cs=1014,Li=1015,ga=1016,Lf=1017,Df=1018,fa=1020,Gg=35902,Wg=35899,jg=1021,Xg=1022,Mi=1023,ha=1026,pa=1027,If=1028,Nf=1029,qg=1030,Uf=1031,Ff=1033,tc=33776,nc=33777,ic=33778,rc=33779,Kd=35840,Zd=35841,Qd=35842,Jd=35843,ef=36196,tf=37492,nf=37496,rf=37808,sf=37809,of=37810,af=37811,lf=37812,cf=37813,uf=37814,df=37815,ff=37816,hf=37817,pf=37818,mf=37819,gf=37820,vf=37821,_f=36492,xf=36494,yf=36495,Sf=36283,Mf=36284,Ef=36285,wf=36286,$_=3200,K_=3201,gc=0,Z_=1,br="",Hn="srgb",uo="srgb-linear",lc="linear",Ut="srgb",Os=7680,Dm=519,Q_=512,J_=513,ex=514,Yg=515,tx=516,nx=517,ix=518,rx=519,Tf=35044,Im="300 es",Di=2e3,cc=2001;class po{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const a=r[e];if(a!==void 0){const l=a.indexOf(t);l!==-1&&a.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const a=r.slice(0);for(let l=0,u=a.length;l<u;l++)a[l].call(this,e);e.target=null}}}const Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Nm=1234567;const la=Math.PI/180,fo=180/Math.PI;function Zi(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Tn[s&255]+Tn[s>>8&255]+Tn[s>>16&255]+Tn[s>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[r&255]+Tn[r>>8&255]+Tn[r>>16&255]+Tn[r>>24&255]).toLowerCase()}function xt(s,e,t){return Math.max(e,Math.min(t,s))}function Of(s,e){return(s%e+e)%e}function sx(s,e,t,r,a){return r+(s-e)*(a-r)/(t-e)}function ox(s,e,t){return s!==e?(t-s)/(e-s):0}function ca(s,e,t){return(1-t)*s+t*e}function ax(s,e,t,r){return ca(s,e,1-Math.exp(-t*r))}function lx(s,e=1){return e-Math.abs(Of(s,e*2)-e)}function cx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function ux(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function dx(s,e){return s+Math.floor(Math.random()*(e-s+1))}function fx(s,e){return s+Math.random()*(e-s)}function hx(s){return s*(.5-Math.random())}function px(s){s!==void 0&&(Nm=s);let e=Nm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function mx(s){return s*la}function gx(s){return s*fo}function vx(s){return(s&s-1)===0&&s!==0}function _x(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function xx(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function yx(s,e,t,r,a){const l=Math.cos,u=Math.sin,d=l(t/2),p=u(t/2),h=l((e+r)/2),g=u((e+r)/2),v=l((e-r)/2),x=u((e-r)/2),S=l((r-e)/2),w=u((r-e)/2);switch(a){case"XYX":s.set(d*g,p*v,p*x,d*h);break;case"YZY":s.set(p*x,d*g,p*v,d*h);break;case"ZXZ":s.set(p*v,p*x,d*g,d*h);break;case"XZX":s.set(d*g,p*w,p*S,d*h);break;case"YXY":s.set(p*S,d*g,p*w,d*h);break;case"ZYZ":s.set(p*w,p*S,d*g,d*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function yi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Dt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Sx={DEG2RAD:la,RAD2DEG:fo,generateUUID:Zi,clamp:xt,euclideanModulo:Of,mapLinear:sx,inverseLerp:ox,lerp:ca,damp:ax,pingpong:lx,smoothstep:cx,smootherstep:ux,randInt:dx,randFloat:fx,randFloatSpread:hx,seededRandom:px,degToRad:mx,radToDeg:gx,isPowerOfTwo:vx,ceilPowerOfTwo:_x,floorPowerOfTwo:xx,setQuaternionFromProperEuler:yx,normalize:Dt,denormalize:yi};class lt{constructor(e=0,t=0){lt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6],this.y=a[1]*t+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(xt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(xt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),a=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*a+e.x,this.y=l*a+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zn{constructor(e=0,t=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=a}static slerpFlat(e,t,r,a,l,u,d){let p=r[a+0],h=r[a+1],g=r[a+2],v=r[a+3];const x=l[u+0],S=l[u+1],w=l[u+2],E=l[u+3];if(d===0){e[t+0]=p,e[t+1]=h,e[t+2]=g,e[t+3]=v;return}if(d===1){e[t+0]=x,e[t+1]=S,e[t+2]=w,e[t+3]=E;return}if(v!==E||p!==x||h!==S||g!==w){let y=1-d;const _=p*x+h*S+g*w+v*E,P=_>=0?1:-1,D=1-_*_;if(D>Number.EPSILON){const F=Math.sqrt(D),U=Math.atan2(F,_*P);y=Math.sin(y*U)/F,d=Math.sin(d*U)/F}const R=d*P;if(p=p*y+x*R,h=h*y+S*R,g=g*y+w*R,v=v*y+E*R,y===1-d){const F=1/Math.sqrt(p*p+h*h+g*g+v*v);p*=F,h*=F,g*=F,v*=F}}e[t]=p,e[t+1]=h,e[t+2]=g,e[t+3]=v}static multiplyQuaternionsFlat(e,t,r,a,l,u){const d=r[a],p=r[a+1],h=r[a+2],g=r[a+3],v=l[u],x=l[u+1],S=l[u+2],w=l[u+3];return e[t]=d*w+g*v+p*S-h*x,e[t+1]=p*w+g*x+h*v-d*S,e[t+2]=h*w+g*S+d*x-p*v,e[t+3]=g*w-d*v-p*x-h*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,a){return this._x=e,this._y=t,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,a=e._y,l=e._z,u=e._order,d=Math.cos,p=Math.sin,h=d(r/2),g=d(a/2),v=d(l/2),x=p(r/2),S=p(a/2),w=p(l/2);switch(u){case"XYZ":this._x=x*g*v+h*S*w,this._y=h*S*v-x*g*w,this._z=h*g*w+x*S*v,this._w=h*g*v-x*S*w;break;case"YXZ":this._x=x*g*v+h*S*w,this._y=h*S*v-x*g*w,this._z=h*g*w-x*S*v,this._w=h*g*v+x*S*w;break;case"ZXY":this._x=x*g*v-h*S*w,this._y=h*S*v+x*g*w,this._z=h*g*w+x*S*v,this._w=h*g*v-x*S*w;break;case"ZYX":this._x=x*g*v-h*S*w,this._y=h*S*v+x*g*w,this._z=h*g*w-x*S*v,this._w=h*g*v+x*S*w;break;case"YZX":this._x=x*g*v+h*S*w,this._y=h*S*v+x*g*w,this._z=h*g*w-x*S*v,this._w=h*g*v-x*S*w;break;case"XZY":this._x=x*g*v-h*S*w,this._y=h*S*v-x*g*w,this._z=h*g*w+x*S*v,this._w=h*g*v+x*S*w;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],a=t[4],l=t[8],u=t[1],d=t[5],p=t[9],h=t[2],g=t[6],v=t[10],x=r+d+v;if(x>0){const S=.5/Math.sqrt(x+1);this._w=.25/S,this._x=(g-p)*S,this._y=(l-h)*S,this._z=(u-a)*S}else if(r>d&&r>v){const S=2*Math.sqrt(1+r-d-v);this._w=(g-p)/S,this._x=.25*S,this._y=(a+u)/S,this._z=(l+h)/S}else if(d>v){const S=2*Math.sqrt(1+d-r-v);this._w=(l-h)/S,this._x=(a+u)/S,this._y=.25*S,this._z=(p+g)/S}else{const S=2*Math.sqrt(1+v-r-d);this._w=(u-a)/S,this._x=(l+h)/S,this._y=(p+g)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const a=Math.min(1,t/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,a=e._y,l=e._z,u=e._w,d=t._x,p=t._y,h=t._z,g=t._w;return this._x=r*g+u*d+a*h-l*p,this._y=a*g+u*p+l*d-r*h,this._z=l*g+u*h+r*p-a*d,this._w=u*g-r*d-a*p-l*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,a=this._y,l=this._z,u=this._w;let d=u*e._w+r*e._x+a*e._y+l*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=u,this._x=r,this._y=a,this._z=l,this;const p=1-d*d;if(p<=Number.EPSILON){const S=1-t;return this._w=S*u+t*this._w,this._x=S*r+t*this._x,this._y=S*a+t*this._y,this._z=S*l+t*this._z,this.normalize(),this}const h=Math.sqrt(p),g=Math.atan2(h,d),v=Math.sin((1-t)*g)/h,x=Math.sin(t*g)/h;return this._w=u*v+this._w*x,this._x=r*v+this._x*x,this._y=a*v+this._y*x,this._z=l*v+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{constructor(e=0,t=0,r=0){V.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Um.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Um.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*a,this.y=l[1]*t+l[4]*r+l[7]*a,this.z=l[2]*t+l[5]*r+l[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*a+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*a+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*a+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*a+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,a=this.z,l=e.x,u=e.y,d=e.z,p=e.w,h=2*(u*a-d*r),g=2*(d*t-l*a),v=2*(l*r-u*t);return this.x=t+p*h+u*v-d*g,this.y=r+p*g+d*h-l*v,this.z=a+p*v+l*g-u*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*a,this.y=l[1]*t+l[5]*r+l[9]*a,this.z=l[2]*t+l[6]*r+l[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(xt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,a=e.y,l=e.z,u=t.x,d=t.y,p=t.z;return this.x=a*p-l*d,this.y=l*u-r*p,this.z=r*d-a*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return sd.copy(this).projectOnVector(e),this.sub(sd)}reflect(e){return this.sub(sd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(xt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return t*t+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const a=Math.sin(t)*e;return this.x=a*Math.sin(r),this.y=Math.cos(t)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sd=new V,Um=new Zn;class ht{constructor(e,t,r,a,l,u,d,p,h){ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,u,d,p,h)}set(e,t,r,a,l,u,d,p,h){const g=this.elements;return g[0]=e,g[1]=a,g[2]=d,g[3]=t,g[4]=l,g[5]=p,g[6]=r,g[7]=u,g[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,u=r[0],d=r[3],p=r[6],h=r[1],g=r[4],v=r[7],x=r[2],S=r[5],w=r[8],E=a[0],y=a[3],_=a[6],P=a[1],D=a[4],R=a[7],F=a[2],U=a[5],O=a[8];return l[0]=u*E+d*P+p*F,l[3]=u*y+d*D+p*U,l[6]=u*_+d*R+p*O,l[1]=h*E+g*P+v*F,l[4]=h*y+g*D+v*U,l[7]=h*_+g*R+v*O,l[2]=x*E+S*P+w*F,l[5]=x*y+S*D+w*U,l[8]=x*_+S*R+w*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],p=e[6],h=e[7],g=e[8];return t*u*g-t*d*h-r*l*g+r*d*p+a*l*h-a*u*p}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],p=e[6],h=e[7],g=e[8],v=g*u-d*h,x=d*p-g*l,S=h*l-u*p,w=t*v+r*x+a*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/w;return e[0]=v*E,e[1]=(a*h-g*r)*E,e[2]=(d*r-a*u)*E,e[3]=x*E,e[4]=(g*t-a*p)*E,e[5]=(a*l-d*t)*E,e[6]=S*E,e[7]=(r*p-h*t)*E,e[8]=(u*t-r*l)*E,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,a,l,u,d){const p=Math.cos(l),h=Math.sin(l);return this.set(r*p,r*h,-r*(p*u+h*d)+u+e,-a*h,a*p,-a*(-h*u+p*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(od.makeScale(e,t)),this}rotate(e){return this.premultiply(od.makeRotation(-e)),this}translate(e,t){return this.premultiply(od.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<9;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const od=new ht;function $g(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function uc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Mx(){const s=uc("canvas");return s.style.display="block",s}const Fm={};function ma(s){s in Fm||(Fm[s]=!0,console.warn(s))}function Ex(s,e,t){return new Promise(function(r,a){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:a();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}const Om=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),km=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wx(){const s={enabled:!0,workingColorSpace:uo,spaces:{},convert:function(a,l,u){return this.enabled===!1||l===u||!l||!u||(this.spaces[l].transfer===Ut&&(a.r=Qi(a.r),a.g=Qi(a.g),a.b=Qi(a.b)),this.spaces[l].primaries!==this.spaces[u].primaries&&(a.applyMatrix3(this.spaces[l].toXYZ),a.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Ut&&(a.r=oo(a.r),a.g=oo(a.g),a.b=oo(a.b))),a},workingToColorSpace:function(a,l){return this.convert(a,this.workingColorSpace,l)},colorSpaceToWorking:function(a,l){return this.convert(a,l,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===br?lc:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,l=this.workingColorSpace){return a.fromArray(this.spaces[l].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,l,u){return a.copy(this.spaces[l].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,l){return ma("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(a,l)},toWorkingColorSpace:function(a,l){return ma("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(a,l)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[uo]:{primaries:e,whitePoint:r,transfer:lc,toXYZ:Om,fromXYZ:km,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:e,whitePoint:r,transfer:Ut,toXYZ:Om,fromXYZ:km,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}}),s}const Tt=wx();function Qi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function oo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ks;class Tx{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{ks===void 0&&(ks=uc("canvas")),ks.width=e.width,ks.height=e.height;const a=ks.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),r=ks}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=uc("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const a=r.getImageData(0,0,e.width,e.height),l=a.data;for(let u=0;u<l.length;u++)l[u]=Qi(l[u]/255)*255;return r.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Qi(t[r]/255)*255):t[r]=Qi(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ax=0;class kf{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=Zi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let l;if(Array.isArray(a)){l=[];for(let u=0,d=a.length;u<d;u++)a[u].isDataTexture?l.push(ad(a[u].image)):l.push(ad(a[u]))}else l=ad(a);r.url=l}return t||(e.images[this.uuid]=r),r}}function ad(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Tx.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Rx=0;const ld=new V;class vn extends po{constructor(e=vn.DEFAULT_IMAGE,t=vn.DEFAULT_MAPPING,r=os,a=os,l=Pi,u=as,d=Mi,p=Ii,h=vn.DEFAULT_ANISOTROPY,g=br){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=Zi(),this.name="",this.source=new kf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=l,this.minFilter=u,this.anisotropy=h,this.format=d,this.internalFormat=null,this.type=p,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ld).x}get height(){return this.source.getSize(ld).y}get depth(){return this.source.getSize(ld).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ac:e.x=e.x-Math.floor(e.x);break;case os:e.x=e.x<0?0:1;break;case $d:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ac:e.y=e.y-Math.floor(e.y);break;case os:e.y=e.y<0?0:1;break;case $d:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=zg;vn.DEFAULT_ANISOTROPY=1;class Ft{constructor(e=0,t=0,r=0,a=1){Ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,a){return this.x=e,this.y=t,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*a+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*a+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*a+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*a+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,a,l;const p=e.elements,h=p[0],g=p[4],v=p[8],x=p[1],S=p[5],w=p[9],E=p[2],y=p[6],_=p[10];if(Math.abs(g-x)<.01&&Math.abs(v-E)<.01&&Math.abs(w-y)<.01){if(Math.abs(g+x)<.1&&Math.abs(v+E)<.1&&Math.abs(w+y)<.1&&Math.abs(h+S+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const D=(h+1)/2,R=(S+1)/2,F=(_+1)/2,U=(g+x)/4,O=(v+E)/4,G=(w+y)/4;return D>R&&D>F?D<.01?(r=0,a=.707106781,l=.707106781):(r=Math.sqrt(D),a=U/r,l=O/r):R>F?R<.01?(r=.707106781,a=0,l=.707106781):(a=Math.sqrt(R),r=U/a,l=G/a):F<.01?(r=.707106781,a=.707106781,l=0):(l=Math.sqrt(F),r=O/l,a=G/l),this.set(r,a,l,t),this}let P=Math.sqrt((y-w)*(y-w)+(v-E)*(v-E)+(x-g)*(x-g));return Math.abs(P)<.001&&(P=1),this.x=(y-w)/P,this.y=(v-E)/P,this.z=(x-g)/P,this.w=Math.acos((h+S+_-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(xt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cx extends po{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t);const a={width:e,height:t,depth:r.depth},l=new vn(a);this.textures=[];const u=r.count;for(let d=0;d<u;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const t={minFilter:Pi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let a=0,l=this.textures.length;a<l;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=r,this.textures[a].isArrayTexture=this.textures[a].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const a=Object.assign({},e.textures[t].image);this.textures[t].source=new kf(a)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class us extends Cx{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class Kg extends vn{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class bx extends vn{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ds{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,d=l.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,vi):vi.fromBufferAttribute(l,u),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Rl.copy(r.boundingBox)),Rl.applyMatrix4(e.matrixWorld),this.union(Rl)}const a=e.children;for(let l=0,u=a.length;l<u;l++)this.expandByObject(a[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ko),Cl.subVectors(this.max,Ko),Bs.subVectors(e.a,Ko),zs.subVectors(e.b,Ko),Hs.subVectors(e.c,Ko),Sr.subVectors(zs,Bs),Mr.subVectors(Hs,zs),$r.subVectors(Bs,Hs);let t=[0,-Sr.z,Sr.y,0,-Mr.z,Mr.y,0,-$r.z,$r.y,Sr.z,0,-Sr.x,Mr.z,0,-Mr.x,$r.z,0,-$r.x,-Sr.y,Sr.x,0,-Mr.y,Mr.x,0,-$r.y,$r.x,0];return!cd(t,Bs,zs,Hs,Cl)||(t=[1,0,0,0,1,0,0,0,1],!cd(t,Bs,zs,Hs,Cl))?!1:(bl.crossVectors(Sr,Mr),t=[bl.x,bl.y,bl.z],cd(t,Bs,zs,Hs,Cl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Wi=[new V,new V,new V,new V,new V,new V,new V,new V],vi=new V,Rl=new ds,Bs=new V,zs=new V,Hs=new V,Sr=new V,Mr=new V,$r=new V,Ko=new V,Cl=new V,bl=new V,Kr=new V;function cd(s,e,t,r,a){for(let l=0,u=s.length-3;l<=u;l+=3){Kr.fromArray(s,l);const d=a.x*Math.abs(Kr.x)+a.y*Math.abs(Kr.y)+a.z*Math.abs(Kr.z),p=e.dot(Kr),h=t.dot(Kr),g=r.dot(Kr);if(Math.max(-Math.max(p,h,g),Math.min(p,h,g))>d)return!1}return!0}const Px=new ds,Zo=new V,ud=new V;class mo{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):Px.setFromPoints(e).getCenter(r);let a=0;for(let l=0,u=e.length;l<u;l++)a=Math.max(a,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zo.subVectors(e,this.center);const t=Zo.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),a=(r-this.radius)*.5;this.center.addScaledVector(Zo,a/r),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ud.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zo.copy(e.center).add(ud)),this.expandByPoint(Zo.copy(e.center).sub(ud))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ji=new V,dd=new V,Pl=new V,Er=new V,fd=new V,Ll=new V,hd=new V;class Zg{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,r,a){dd.copy(e).add(t).multiplyScalar(.5),Pl.copy(t).sub(e).normalize(),Er.copy(this.origin).sub(dd);const l=e.distanceTo(t)*.5,u=-this.direction.dot(Pl),d=Er.dot(this.direction),p=-Er.dot(Pl),h=Er.lengthSq(),g=Math.abs(1-u*u);let v,x,S,w;if(g>0)if(v=u*p-d,x=u*d-p,w=l*g,v>=0)if(x>=-w)if(x<=w){const E=1/g;v*=E,x*=E,S=v*(v+u*x+2*d)+x*(u*v+x+2*p)+h}else x=l,v=Math.max(0,-(u*x+d)),S=-v*v+x*(x+2*p)+h;else x=-l,v=Math.max(0,-(u*x+d)),S=-v*v+x*(x+2*p)+h;else x<=-w?(v=Math.max(0,-(-u*l+d)),x=v>0?-l:Math.min(Math.max(-l,-p),l),S=-v*v+x*(x+2*p)+h):x<=w?(v=0,x=Math.min(Math.max(-l,-p),l),S=x*(x+2*p)+h):(v=Math.max(0,-(u*l+d)),x=v>0?l:Math.min(Math.max(-l,-p),l),S=-v*v+x*(x+2*p)+h);else x=u>0?-l:l,v=Math.max(0,-(u*x+d)),S=-v*v+x*(x+2*p)+h;return r&&r.copy(this.origin).addScaledVector(this.direction,v),a&&a.copy(dd).addScaledVector(Pl,x),S}intersectSphere(e,t){ji.subVectors(e.center,this.origin);const r=ji.dot(this.direction),a=ji.dot(ji)-r*r,l=e.radius*e.radius;if(a>l)return null;const u=Math.sqrt(l-a),d=r-u,p=r+u;return p<0?null:d<0?this.at(p,t):this.at(d,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,a,l,u,d,p;const h=1/this.direction.x,g=1/this.direction.y,v=1/this.direction.z,x=this.origin;return h>=0?(r=(e.min.x-x.x)*h,a=(e.max.x-x.x)*h):(r=(e.max.x-x.x)*h,a=(e.min.x-x.x)*h),g>=0?(l=(e.min.y-x.y)*g,u=(e.max.y-x.y)*g):(l=(e.max.y-x.y)*g,u=(e.min.y-x.y)*g),r>u||l>a||((l>r||isNaN(r))&&(r=l),(u<a||isNaN(a))&&(a=u),v>=0?(d=(e.min.z-x.z)*v,p=(e.max.z-x.z)*v):(d=(e.max.z-x.z)*v,p=(e.min.z-x.z)*v),r>p||d>a)||((d>r||r!==r)&&(r=d),(p<a||a!==a)&&(a=p),a<0)?null:this.at(r>=0?r:a,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,r,a,l){fd.subVectors(t,e),Ll.subVectors(r,e),hd.crossVectors(fd,Ll);let u=this.direction.dot(hd),d;if(u>0){if(a)return null;d=1}else if(u<0)d=-1,u=-u;else return null;Er.subVectors(this.origin,e);const p=d*this.direction.dot(Ll.crossVectors(Er,Ll));if(p<0)return null;const h=d*this.direction.dot(fd.cross(Er));if(h<0||p+h>u)return null;const g=-d*Er.dot(hd);return g<0?null:this.at(g/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Rt{constructor(e,t,r,a,l,u,d,p,h,g,v,x,S,w,E,y){Rt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,u,d,p,h,g,v,x,S,w,E,y)}set(e,t,r,a,l,u,d,p,h,g,v,x,S,w,E,y){const _=this.elements;return _[0]=e,_[4]=t,_[8]=r,_[12]=a,_[1]=l,_[5]=u,_[9]=d,_[13]=p,_[2]=h,_[6]=g,_[10]=v,_[14]=x,_[3]=S,_[7]=w,_[11]=E,_[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Rt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,a=1/Vs.setFromMatrixColumn(e,0).length(),l=1/Vs.setFromMatrixColumn(e,1).length(),u=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=r[0]*a,t[1]=r[1]*a,t[2]=r[2]*a,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,a=e.y,l=e.z,u=Math.cos(r),d=Math.sin(r),p=Math.cos(a),h=Math.sin(a),g=Math.cos(l),v=Math.sin(l);if(e.order==="XYZ"){const x=u*g,S=u*v,w=d*g,E=d*v;t[0]=p*g,t[4]=-p*v,t[8]=h,t[1]=S+w*h,t[5]=x-E*h,t[9]=-d*p,t[2]=E-x*h,t[6]=w+S*h,t[10]=u*p}else if(e.order==="YXZ"){const x=p*g,S=p*v,w=h*g,E=h*v;t[0]=x+E*d,t[4]=w*d-S,t[8]=u*h,t[1]=u*v,t[5]=u*g,t[9]=-d,t[2]=S*d-w,t[6]=E+x*d,t[10]=u*p}else if(e.order==="ZXY"){const x=p*g,S=p*v,w=h*g,E=h*v;t[0]=x-E*d,t[4]=-u*v,t[8]=w+S*d,t[1]=S+w*d,t[5]=u*g,t[9]=E-x*d,t[2]=-u*h,t[6]=d,t[10]=u*p}else if(e.order==="ZYX"){const x=u*g,S=u*v,w=d*g,E=d*v;t[0]=p*g,t[4]=w*h-S,t[8]=x*h+E,t[1]=p*v,t[5]=E*h+x,t[9]=S*h-w,t[2]=-h,t[6]=d*p,t[10]=u*p}else if(e.order==="YZX"){const x=u*p,S=u*h,w=d*p,E=d*h;t[0]=p*g,t[4]=E-x*v,t[8]=w*v+S,t[1]=v,t[5]=u*g,t[9]=-d*g,t[2]=-h*g,t[6]=S*v+w,t[10]=x-E*v}else if(e.order==="XZY"){const x=u*p,S=u*h,w=d*p,E=d*h;t[0]=p*g,t[4]=-v,t[8]=h*g,t[1]=x*v+E,t[5]=u*g,t[9]=S*v-w,t[2]=w*v-S,t[6]=d*g,t[10]=E*v+x}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lx,e,Dx)}lookAt(e,t,r){const a=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),wr.crossVectors(r,Yn),wr.lengthSq()===0&&(Math.abs(r.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),wr.crossVectors(r,Yn)),wr.normalize(),Dl.crossVectors(Yn,wr),a[0]=wr.x,a[4]=Dl.x,a[8]=Yn.x,a[1]=wr.y,a[5]=Dl.y,a[9]=Yn.y,a[2]=wr.z,a[6]=Dl.z,a[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,u=r[0],d=r[4],p=r[8],h=r[12],g=r[1],v=r[5],x=r[9],S=r[13],w=r[2],E=r[6],y=r[10],_=r[14],P=r[3],D=r[7],R=r[11],F=r[15],U=a[0],O=a[4],G=a[8],b=a[12],C=a[1],H=a[5],$=a[9],te=a[13],ce=a[2],ae=a[6],oe=a[10],he=a[14],W=a[3],ue=a[7],se=a[11],k=a[15];return l[0]=u*U+d*C+p*ce+h*W,l[4]=u*O+d*H+p*ae+h*ue,l[8]=u*G+d*$+p*oe+h*se,l[12]=u*b+d*te+p*he+h*k,l[1]=g*U+v*C+x*ce+S*W,l[5]=g*O+v*H+x*ae+S*ue,l[9]=g*G+v*$+x*oe+S*se,l[13]=g*b+v*te+x*he+S*k,l[2]=w*U+E*C+y*ce+_*W,l[6]=w*O+E*H+y*ae+_*ue,l[10]=w*G+E*$+y*oe+_*se,l[14]=w*b+E*te+y*he+_*k,l[3]=P*U+D*C+R*ce+F*W,l[7]=P*O+D*H+R*ae+F*ue,l[11]=P*G+D*$+R*oe+F*se,l[15]=P*b+D*te+R*he+F*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],a=e[8],l=e[12],u=e[1],d=e[5],p=e[9],h=e[13],g=e[2],v=e[6],x=e[10],S=e[14],w=e[3],E=e[7],y=e[11],_=e[15];return w*(+l*p*v-a*h*v-l*d*x+r*h*x+a*d*S-r*p*S)+E*(+t*p*S-t*h*x+l*u*x-a*u*S+a*h*g-l*p*g)+y*(+t*h*v-t*d*S-l*u*v+r*u*S+l*d*g-r*h*g)+_*(-a*d*g-t*p*v+t*d*x+a*u*v-r*u*x+r*p*g)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],p=e[6],h=e[7],g=e[8],v=e[9],x=e[10],S=e[11],w=e[12],E=e[13],y=e[14],_=e[15],P=v*y*h-E*x*h+E*p*S-d*y*S-v*p*_+d*x*_,D=w*x*h-g*y*h-w*p*S+u*y*S+g*p*_-u*x*_,R=g*E*h-w*v*h+w*d*S-u*E*S-g*d*_+u*v*_,F=w*v*p-g*E*p-w*d*x+u*E*x+g*d*y-u*v*y,U=t*P+r*D+a*R+l*F;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/U;return e[0]=P*O,e[1]=(E*x*l-v*y*l-E*a*S+r*y*S+v*a*_-r*x*_)*O,e[2]=(d*y*l-E*p*l+E*a*h-r*y*h-d*a*_+r*p*_)*O,e[3]=(v*p*l-d*x*l-v*a*h+r*x*h+d*a*S-r*p*S)*O,e[4]=D*O,e[5]=(g*y*l-w*x*l+w*a*S-t*y*S-g*a*_+t*x*_)*O,e[6]=(w*p*l-u*y*l-w*a*h+t*y*h+u*a*_-t*p*_)*O,e[7]=(u*x*l-g*p*l+g*a*h-t*x*h-u*a*S+t*p*S)*O,e[8]=R*O,e[9]=(w*v*l-g*E*l-w*r*S+t*E*S+g*r*_-t*v*_)*O,e[10]=(u*E*l-w*d*l+w*r*h-t*E*h-u*r*_+t*d*_)*O,e[11]=(g*d*l-u*v*l-g*r*h+t*v*h+u*r*S-t*d*S)*O,e[12]=F*O,e[13]=(g*E*a-w*v*a+w*r*x-t*E*x-g*r*y+t*v*y)*O,e[14]=(w*d*a-u*E*a-w*r*p+t*E*p+u*r*y-t*d*y)*O,e[15]=(u*v*a-g*d*a+g*r*p-t*v*p-u*r*x+t*d*x)*O,this}scale(e){const t=this.elements,r=e.x,a=e.y,l=e.z;return t[0]*=r,t[4]*=a,t[8]*=l,t[1]*=r,t[5]*=a,t[9]*=l,t[2]*=r,t[6]*=a,t[10]*=l,t[3]*=r,t[7]*=a,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,a))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),a=Math.sin(t),l=1-r,u=e.x,d=e.y,p=e.z,h=l*u,g=l*d;return this.set(h*u+r,h*d-a*p,h*p+a*d,0,h*d+a*p,g*d+r,g*p-a*u,0,h*p-a*d,g*p+a*u,l*p*p+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,a,l,u){return this.set(1,r,l,0,e,1,u,0,t,a,1,0,0,0,0,1),this}compose(e,t,r){const a=this.elements,l=t._x,u=t._y,d=t._z,p=t._w,h=l+l,g=u+u,v=d+d,x=l*h,S=l*g,w=l*v,E=u*g,y=u*v,_=d*v,P=p*h,D=p*g,R=p*v,F=r.x,U=r.y,O=r.z;return a[0]=(1-(E+_))*F,a[1]=(S+R)*F,a[2]=(w-D)*F,a[3]=0,a[4]=(S-R)*U,a[5]=(1-(x+_))*U,a[6]=(y+P)*U,a[7]=0,a[8]=(w+D)*O,a[9]=(y-P)*O,a[10]=(1-(x+E))*O,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,r){const a=this.elements;let l=Vs.set(a[0],a[1],a[2]).length();const u=Vs.set(a[4],a[5],a[6]).length(),d=Vs.set(a[8],a[9],a[10]).length();this.determinant()<0&&(l=-l),e.x=a[12],e.y=a[13],e.z=a[14],_i.copy(this);const h=1/l,g=1/u,v=1/d;return _i.elements[0]*=h,_i.elements[1]*=h,_i.elements[2]*=h,_i.elements[4]*=g,_i.elements[5]*=g,_i.elements[6]*=g,_i.elements[8]*=v,_i.elements[9]*=v,_i.elements[10]*=v,t.setFromRotationMatrix(_i),r.x=l,r.y=u,r.z=d,this}makePerspective(e,t,r,a,l,u,d=Di,p=!1){const h=this.elements,g=2*l/(t-e),v=2*l/(r-a),x=(t+e)/(t-e),S=(r+a)/(r-a);let w,E;if(p)w=l/(u-l),E=u*l/(u-l);else if(d===Di)w=-(u+l)/(u-l),E=-2*u*l/(u-l);else if(d===cc)w=-u/(u-l),E=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return h[0]=g,h[4]=0,h[8]=x,h[12]=0,h[1]=0,h[5]=v,h[9]=S,h[13]=0,h[2]=0,h[6]=0,h[10]=w,h[14]=E,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,r,a,l,u,d=Di,p=!1){const h=this.elements,g=2/(t-e),v=2/(r-a),x=-(t+e)/(t-e),S=-(r+a)/(r-a);let w,E;if(p)w=1/(u-l),E=u/(u-l);else if(d===Di)w=-2/(u-l),E=-(u+l)/(u-l);else if(d===cc)w=-1/(u-l),E=-l/(u-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return h[0]=g,h[4]=0,h[8]=0,h[12]=x,h[1]=0,h[5]=v,h[9]=0,h[13]=S,h[2]=0,h[6]=0,h[10]=w,h[14]=E,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<16;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const Vs=new V,_i=new Rt,Lx=new V(0,0,0),Dx=new V(1,1,1),wr=new V,Dl=new V,Yn=new V,Bm=new Rt,zm=new Zn;class ei{constructor(e=0,t=0,r=0,a=ei.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,a=this._order){return this._x=e,this._y=t,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const a=e.elements,l=a[0],u=a[4],d=a[8],p=a[1],h=a[5],g=a[9],v=a[2],x=a[6],S=a[10];switch(t){case"XYZ":this._y=Math.asin(xt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,S),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(x,h),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(p,h)):(this._y=Math.atan2(-v,l),this._z=0);break;case"ZXY":this._x=Math.asin(xt(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-v,S),this._z=Math.atan2(-u,h)):(this._y=0,this._z=Math.atan2(p,l));break;case"ZYX":this._y=Math.asin(-xt(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(x,S),this._z=Math.atan2(p,l)):(this._x=0,this._z=Math.atan2(-u,h));break;case"YZX":this._z=Math.asin(xt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,h),this._y=Math.atan2(-v,l)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(x,h),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-g,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Bm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zm.setFromEuler(this),this.setFromQuaternion(zm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ei.DEFAULT_ORDER="XYZ";class Qg{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ix=0;const Hm=new V,Gs=new Zn,Xi=new Rt,Il=new V,Qo=new V,Nx=new V,Ux=new Zn,Vm=new V(1,0,0),Gm=new V(0,1,0),Wm=new V(0,0,1),jm={type:"added"},Fx={type:"removed"},Ws={type:"childadded",child:null},pd={type:"childremoved",child:null};class Kt extends po{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ix++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kt.DEFAULT_UP.clone();const e=new V,t=new ei,r=new Zn,a=new V(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Rt},normalMatrix:{value:new ht}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=Kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(Vm,e)}rotateY(e){return this.rotateOnAxis(Gm,e)}rotateZ(e){return this.rotateOnAxis(Wm,e)}translateOnAxis(e,t){return Hm.copy(e).applyQuaternion(this.quaternion),this.position.add(Hm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vm,e)}translateY(e){return this.translateOnAxis(Gm,e)}translateZ(e){return this.translateOnAxis(Wm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?Il.copy(e):Il.set(e,t,r);const a=this.parent;this.updateWorldMatrix(!0,!1),Qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Qo,Il,this.up):Xi.lookAt(Il,Qo,this.up),this.quaternion.setFromRotationMatrix(Xi),a&&(Xi.extractRotation(a.matrixWorld),Gs.setFromRotationMatrix(Xi),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jm),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fx),pd.child=e,this.dispatchEvent(pd),pd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jm),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,a=this.children.length;r<a;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,e,Nx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,Ux,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(d=>({...d})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function l(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let h=0,g=p.length;h<g;h++){const v=p[h];l(e.shapes,v)}else l(e.shapes,p)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,h=this.material.length;p<h;p++)d.push(l(e.materials,this.material[p]));a.material=d}else a.material=l(e.materials,this.material);if(this.children.length>0){a.children=[];for(let d=0;d<this.children.length;d++)a.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];a.animations.push(l(e.animations,p))}}if(t){const d=u(e.geometries),p=u(e.materials),h=u(e.textures),g=u(e.images),v=u(e.shapes),x=u(e.skeletons),S=u(e.animations),w=u(e.nodes);d.length>0&&(r.geometries=d),p.length>0&&(r.materials=p),h.length>0&&(r.textures=h),g.length>0&&(r.images=g),v.length>0&&(r.shapes=v),x.length>0&&(r.skeletons=x),S.length>0&&(r.animations=S),w.length>0&&(r.nodes=w)}return r.object=a,r;function u(d){const p=[];for(const h in d){const g=d[h];delete g.metadata,p.push(g)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const a=e.children[r];this.add(a.clone())}return this}}Kt.DEFAULT_UP=new V(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xi=new V,qi=new V,md=new V,Yi=new V,js=new V,Xs=new V,Xm=new V,gd=new V,vd=new V,_d=new V,xd=new Ft,yd=new Ft,Sd=new Ft;class ci{constructor(e=new V,t=new V,r=new V){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,a){a.subVectors(r,t),xi.subVectors(e,t),a.cross(xi);const l=a.lengthSq();return l>0?a.multiplyScalar(1/Math.sqrt(l)):a.set(0,0,0)}static getBarycoord(e,t,r,a,l){xi.subVectors(a,t),qi.subVectors(r,t),md.subVectors(e,t);const u=xi.dot(xi),d=xi.dot(qi),p=xi.dot(md),h=qi.dot(qi),g=qi.dot(md),v=u*h-d*d;if(v===0)return l.set(0,0,0),null;const x=1/v,S=(h*p-d*g)*x,w=(u*g-d*p)*x;return l.set(1-S-w,w,S)}static containsPoint(e,t,r,a){return this.getBarycoord(e,t,r,a,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,r,a,l,u,d,p){return this.getBarycoord(e,t,r,a,Yi)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(l,Yi.x),p.addScaledVector(u,Yi.y),p.addScaledVector(d,Yi.z),p)}static getInterpolatedAttribute(e,t,r,a,l,u){return xd.setScalar(0),yd.setScalar(0),Sd.setScalar(0),xd.fromBufferAttribute(e,t),yd.fromBufferAttribute(e,r),Sd.fromBufferAttribute(e,a),u.setScalar(0),u.addScaledVector(xd,l.x),u.addScaledVector(yd,l.y),u.addScaledVector(Sd,l.z),u}static isFrontFacing(e,t,r,a){return xi.subVectors(r,t),qi.subVectors(e,t),xi.cross(qi).dot(a)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,a){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,r,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),xi.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ci.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ci.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,a,l){return ci.getInterpolation(e,this.a,this.b,this.c,t,r,a,l)}containsPoint(e){return ci.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ci.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,a=this.b,l=this.c;let u,d;js.subVectors(a,r),Xs.subVectors(l,r),gd.subVectors(e,r);const p=js.dot(gd),h=Xs.dot(gd);if(p<=0&&h<=0)return t.copy(r);vd.subVectors(e,a);const g=js.dot(vd),v=Xs.dot(vd);if(g>=0&&v<=g)return t.copy(a);const x=p*v-g*h;if(x<=0&&p>=0&&g<=0)return u=p/(p-g),t.copy(r).addScaledVector(js,u);_d.subVectors(e,l);const S=js.dot(_d),w=Xs.dot(_d);if(w>=0&&S<=w)return t.copy(l);const E=S*h-p*w;if(E<=0&&h>=0&&w<=0)return d=h/(h-w),t.copy(r).addScaledVector(Xs,d);const y=g*w-S*v;if(y<=0&&v-g>=0&&S-w>=0)return Xm.subVectors(l,a),d=(v-g)/(v-g+(S-w)),t.copy(a).addScaledVector(Xm,d);const _=1/(y+E+x);return u=E*_,d=x*_,t.copy(r).addScaledVector(js,u).addScaledVector(Xs,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Jg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tr={h:0,s:0,l:0},Nl={h:0,s:0,l:0};function Md(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class at{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,a=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Tt.colorSpaceToWorking(this,a),this}setHSL(e,t,r,a=Tt.workingColorSpace){if(e=Of(e,1),t=xt(t,0,1),r=xt(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=Md(u,l,e+1/3),this.g=Md(u,l,e),this.b=Md(u,l,e-1/3)}return Tt.colorSpaceToWorking(this,a),this}setStyle(e,t=Hn){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=a[1],d=a[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=a[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Hn){const r=Jg[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=oo(e.r),this.g=oo(e.g),this.b=oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Hn){return Tt.workingToColorSpace(An.copy(this),e),Math.round(xt(An.r*255,0,255))*65536+Math.round(xt(An.g*255,0,255))*256+Math.round(xt(An.b*255,0,255))}getHexString(e=Hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.workingToColorSpace(An.copy(this),t);const r=An.r,a=An.g,l=An.b,u=Math.max(r,a,l),d=Math.min(r,a,l);let p,h;const g=(d+u)/2;if(d===u)p=0,h=0;else{const v=u-d;switch(h=g<=.5?v/(u+d):v/(2-u-d),u){case r:p=(a-l)/v+(a<l?6:0);break;case a:p=(l-r)/v+2;break;case l:p=(r-a)/v+4;break}p/=6}return e.h=p,e.s=h,e.l=g,e}getRGB(e,t=Tt.workingColorSpace){return Tt.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=Hn){Tt.workingToColorSpace(An.copy(this),e);const t=An.r,r=An.g,a=An.b;return e!==Hn?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(e,t,r){return this.getHSL(Tr),this.setHSL(Tr.h+e,Tr.s+t,Tr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Tr),e.getHSL(Nl);const r=ca(Tr.h,Nl.h,t),a=ca(Tr.s,Nl.s,t),l=ca(Tr.l,Nl.l,t);return this.setHSL(r,a,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,a=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*a,this.g=l[1]*t+l[4]*r+l[7]*a,this.b=l[2]*t+l[5]*r+l[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const An=new at;at.NAMES=Jg;let Ox=0;class er extends po{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=so,this.side=Ir,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kd,this.blendDst=Bd,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==so&&(r.blending=this.blending),this.side!==Ir&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==kd&&(r.blendSrc=this.blendSrc),this.blendDst!==Bd&&(r.blendDst=this.blendDst),this.blendEquation!==rs&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==ao&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dm&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(l){const u=[];for(const d in l){const p=l[d];delete p.metadata,u.push(p)}return u}if(t){const l=a(e.textures),u=a(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const a=t.length;r=new Array(a);for(let l=0;l!==a;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class e0 extends er{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const tn=new V,Ul=new lt;let kx=0;class Jn{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Tf,this.updateRanges=[],this.gpuType=Li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let a=0,l=this.itemSize;a<l;a++)this.array[e+a]=t.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Ul.fromBufferAttribute(this,t),Ul.applyMatrix3(e),this.setXY(t,Ul.x,Ul.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=yi(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Dt(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),r=Dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,a){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),r=Dt(r,this.array),a=Dt(a,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,t,r,a,l){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),r=Dt(r,this.array),a=Dt(a,this.array),l=Dt(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tf&&(e.usage=this.usage),e}}class t0 extends Jn{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class n0 extends Jn{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class zt extends Jn{constructor(e,t,r){super(new Float32Array(e),t,r)}}let Bx=0;const li=new Rt,Ed=new Kt,qs=new V,$n=new ds,Jo=new ds,fn=new V;class hn extends po{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($g(e)?n0:t0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new ht().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,r){return li.makeTranslation(e,t,r),this.applyMatrix4(li),this}scale(e,t,r){return li.makeScale(e,t,r),this.applyMatrix4(li),this}lookAt(e){return Ed.lookAt(e),Ed.updateMatrix(),this.applyMatrix4(Ed.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new zt(r,3))}else{const r=Math.min(e.length,t.count);for(let a=0;a<r;a++){const l=e[a];t.setXYZ(a,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const l=t[r];$n.setFromBufferAttribute(l),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const r=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const d=t[l];Jo.setFromBufferAttribute(d),this.morphTargetsRelative?(fn.addVectors($n.min,Jo.min),$n.expandByPoint(fn),fn.addVectors($n.max,Jo.max),$n.expandByPoint(fn)):($n.expandByPoint(Jo.min),$n.expandByPoint(Jo.max))}$n.getCenter(r);let a=0;for(let l=0,u=e.count;l<u;l++)fn.fromBufferAttribute(e,l),a=Math.max(a,r.distanceToSquared(fn));if(t)for(let l=0,u=t.length;l<u;l++){const d=t[l],p=this.morphTargetsRelative;for(let h=0,g=d.count;h<g;h++)fn.fromBufferAttribute(d,h),p&&(qs.fromBufferAttribute(e,h),fn.add(qs)),a=Math.max(a,r.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,a=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jn(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),d=[],p=[];for(let G=0;G<r.count;G++)d[G]=new V,p[G]=new V;const h=new V,g=new V,v=new V,x=new lt,S=new lt,w=new lt,E=new V,y=new V;function _(G,b,C){h.fromBufferAttribute(r,G),g.fromBufferAttribute(r,b),v.fromBufferAttribute(r,C),x.fromBufferAttribute(l,G),S.fromBufferAttribute(l,b),w.fromBufferAttribute(l,C),g.sub(h),v.sub(h),S.sub(x),w.sub(x);const H=1/(S.x*w.y-w.x*S.y);isFinite(H)&&(E.copy(g).multiplyScalar(w.y).addScaledVector(v,-S.y).multiplyScalar(H),y.copy(v).multiplyScalar(S.x).addScaledVector(g,-w.x).multiplyScalar(H),d[G].add(E),d[b].add(E),d[C].add(E),p[G].add(y),p[b].add(y),p[C].add(y))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let G=0,b=P.length;G<b;++G){const C=P[G],H=C.start,$=C.count;for(let te=H,ce=H+$;te<ce;te+=3)_(e.getX(te+0),e.getX(te+1),e.getX(te+2))}const D=new V,R=new V,F=new V,U=new V;function O(G){F.fromBufferAttribute(a,G),U.copy(F);const b=d[G];D.copy(b),D.sub(F.multiplyScalar(F.dot(b))).normalize(),R.crossVectors(U,b);const H=R.dot(p[G])<0?-1:1;u.setXYZW(G,D.x,D.y,D.z,H)}for(let G=0,b=P.length;G<b;++G){const C=P[G],H=C.start,$=C.count;for(let te=H,ce=H+$;te<ce;te+=3)O(e.getX(te+0)),O(e.getX(te+1)),O(e.getX(te+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Jn(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let x=0,S=r.count;x<S;x++)r.setXYZ(x,0,0,0);const a=new V,l=new V,u=new V,d=new V,p=new V,h=new V,g=new V,v=new V;if(e)for(let x=0,S=e.count;x<S;x+=3){const w=e.getX(x+0),E=e.getX(x+1),y=e.getX(x+2);a.fromBufferAttribute(t,w),l.fromBufferAttribute(t,E),u.fromBufferAttribute(t,y),g.subVectors(u,l),v.subVectors(a,l),g.cross(v),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,E),h.fromBufferAttribute(r,y),d.add(g),p.add(g),h.add(g),r.setXYZ(w,d.x,d.y,d.z),r.setXYZ(E,p.x,p.y,p.z),r.setXYZ(y,h.x,h.y,h.z)}else for(let x=0,S=t.count;x<S;x+=3)a.fromBufferAttribute(t,x+0),l.fromBufferAttribute(t,x+1),u.fromBufferAttribute(t,x+2),g.subVectors(u,l),v.subVectors(a,l),g.cross(v),r.setXYZ(x+0,g.x,g.y,g.z),r.setXYZ(x+1,g.x,g.y,g.z),r.setXYZ(x+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(d,p){const h=d.array,g=d.itemSize,v=d.normalized,x=new h.constructor(p.length*g);let S=0,w=0;for(let E=0,y=p.length;E<y;E++){d.isInterleavedBufferAttribute?S=p[E]*d.data.stride+d.offset:S=p[E]*g;for(let _=0;_<g;_++)x[w++]=h[S++]}return new Jn(x,g,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new hn,r=this.index.array,a=this.attributes;for(const d in a){const p=a[d],h=e(p,r);t.setAttribute(d,h)}const l=this.morphAttributes;for(const d in l){const p=[],h=l[d];for(let g=0,v=h.length;g<v;g++){const x=h[g],S=e(x,r);p.push(S)}t.morphAttributes[d]=p}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,p=u.length;d<p;d++){const h=u[d];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const h in p)p[h]!==void 0&&(e[h]=p[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const p in r){const h=r[p];e.data.attributes[p]=h.toJSON(e.data)}const a={};let l=!1;for(const p in this.morphAttributes){const h=this.morphAttributes[p],g=[];for(let v=0,x=h.length;v<x;v++){const S=h[v];g.push(S.toJSON(e.data))}g.length>0&&(a[p]=g,l=!0)}l&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const a=e.attributes;for(const h in a){const g=a[h];this.setAttribute(h,g.clone(t))}const l=e.morphAttributes;for(const h in l){const g=[],v=l[h];for(let x=0,S=v.length;x<S;x++)g.push(v[x].clone(t));this.morphAttributes[h]=g}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let h=0,g=u.length;h<g;h++){const v=u[h];this.addGroup(v.start,v.count,v.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qm=new Rt,Zr=new Zg,Fl=new mo,Ym=new V,Ol=new V,kl=new V,Bl=new V,wd=new V,zl=new V,$m=new V,Hl=new V;class At extends Kt{constructor(e=new hn,t=new e0){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const r=this.geometry,a=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(a,e);const d=this.morphTargetInfluences;if(l&&d){zl.set(0,0,0);for(let p=0,h=l.length;p<h;p++){const g=d[p],v=l[p];g!==0&&(wd.fromBufferAttribute(v,e),u?zl.addScaledVector(wd,g):zl.addScaledVector(wd.sub(t),g))}t.add(zl)}return t}raycast(e,t){const r=this.geometry,a=this.material,l=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Fl.copy(r.boundingSphere),Fl.applyMatrix4(l),Zr.copy(e.ray).recast(e.near),!(Fl.containsPoint(Zr.origin)===!1&&(Zr.intersectSphere(Fl,Ym)===null||Zr.origin.distanceToSquared(Ym)>(e.far-e.near)**2))&&(qm.copy(l).invert(),Zr.copy(e.ray).applyMatrix4(qm),!(r.boundingBox!==null&&Zr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Zr)))}_computeIntersections(e,t,r){let a;const l=this.geometry,u=this.material,d=l.index,p=l.attributes.position,h=l.attributes.uv,g=l.attributes.uv1,v=l.attributes.normal,x=l.groups,S=l.drawRange;if(d!==null)if(Array.isArray(u))for(let w=0,E=x.length;w<E;w++){const y=x[w],_=u[y.materialIndex],P=Math.max(y.start,S.start),D=Math.min(d.count,Math.min(y.start+y.count,S.start+S.count));for(let R=P,F=D;R<F;R+=3){const U=d.getX(R),O=d.getX(R+1),G=d.getX(R+2);a=Vl(this,_,e,r,h,g,v,U,O,G),a&&(a.faceIndex=Math.floor(R/3),a.face.materialIndex=y.materialIndex,t.push(a))}}else{const w=Math.max(0,S.start),E=Math.min(d.count,S.start+S.count);for(let y=w,_=E;y<_;y+=3){const P=d.getX(y),D=d.getX(y+1),R=d.getX(y+2);a=Vl(this,u,e,r,h,g,v,P,D,R),a&&(a.faceIndex=Math.floor(y/3),t.push(a))}}else if(p!==void 0)if(Array.isArray(u))for(let w=0,E=x.length;w<E;w++){const y=x[w],_=u[y.materialIndex],P=Math.max(y.start,S.start),D=Math.min(p.count,Math.min(y.start+y.count,S.start+S.count));for(let R=P,F=D;R<F;R+=3){const U=R,O=R+1,G=R+2;a=Vl(this,_,e,r,h,g,v,U,O,G),a&&(a.faceIndex=Math.floor(R/3),a.face.materialIndex=y.materialIndex,t.push(a))}}else{const w=Math.max(0,S.start),E=Math.min(p.count,S.start+S.count);for(let y=w,_=E;y<_;y+=3){const P=y,D=y+1,R=y+2;a=Vl(this,u,e,r,h,g,v,P,D,R),a&&(a.faceIndex=Math.floor(y/3),t.push(a))}}}}function zx(s,e,t,r,a,l,u,d){let p;if(e.side===Nn?p=r.intersectTriangle(u,l,a,!0,d):p=r.intersectTriangle(a,l,u,e.side===Ir,d),p===null)return null;Hl.copy(d),Hl.applyMatrix4(s.matrixWorld);const h=t.ray.origin.distanceTo(Hl);return h<t.near||h>t.far?null:{distance:h,point:Hl.clone(),object:s}}function Vl(s,e,t,r,a,l,u,d,p,h){s.getVertexPosition(d,Ol),s.getVertexPosition(p,kl),s.getVertexPosition(h,Bl);const g=zx(s,e,t,r,Ol,kl,Bl,$m);if(g){const v=new V;ci.getBarycoord($m,Ol,kl,Bl,v),a&&(g.uv=ci.getInterpolatedAttribute(a,d,p,h,v,new lt)),l&&(g.uv1=ci.getInterpolatedAttribute(l,d,p,h,v,new lt)),u&&(g.normal=ci.getInterpolatedAttribute(u,d,p,h,v,new V),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const x={a:d,b:p,c:h,normal:new V,materialIndex:0};ci.getNormal(Ol,kl,Bl,x.normal),g.face=x,g.barycoord=v}return g}class Si extends hn{constructor(e=1,t=1,r=1,a=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:a,heightSegments:l,depthSegments:u};const d=this;a=Math.floor(a),l=Math.floor(l),u=Math.floor(u);const p=[],h=[],g=[],v=[];let x=0,S=0;w("z","y","x",-1,-1,r,t,e,u,l,0),w("z","y","x",1,-1,r,t,-e,u,l,1),w("x","z","y",1,1,e,r,t,a,u,2),w("x","z","y",1,-1,e,r,-t,a,u,3),w("x","y","z",1,-1,e,t,r,a,l,4),w("x","y","z",-1,-1,e,t,-r,a,l,5),this.setIndex(p),this.setAttribute("position",new zt(h,3)),this.setAttribute("normal",new zt(g,3)),this.setAttribute("uv",new zt(v,2));function w(E,y,_,P,D,R,F,U,O,G,b){const C=R/O,H=F/G,$=R/2,te=F/2,ce=U/2,ae=O+1,oe=G+1;let he=0,W=0;const ue=new V;for(let se=0;se<oe;se++){const k=se*H-te;for(let re=0;re<ae;re++){const Fe=re*C-$;ue[E]=Fe*P,ue[y]=k*D,ue[_]=ce,h.push(ue.x,ue.y,ue.z),ue[E]=0,ue[y]=0,ue[_]=U>0?1:-1,g.push(ue.x,ue.y,ue.z),v.push(re/O),v.push(1-se/G),he+=1}}for(let se=0;se<G;se++)for(let k=0;k<O;k++){const re=x+k+ae*se,Fe=x+k+ae*(se+1),je=x+(k+1)+ae*(se+1),He=x+(k+1)+ae*se;p.push(re,Fe,He),p.push(Fe,je,He),W+=6}d.addGroup(S,W,b),S+=W,x+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Si(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ho(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const a=s[t][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=a.clone():Array.isArray(a)?e[t][r]=a.slice():e[t][r]=a}}return e}function In(s){const e={};for(let t=0;t<s.length;t++){const r=ho(s[t]);for(const a in r)e[a]=r[a]}return e}function Hx(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function i0(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}const Vx={clone:ho,merge:In};var Gx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ji extends er{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gx,this.fragmentShader=Wx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ho(e.uniforms),this.uniformsGroups=Hx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const u=this.uniforms[a].value;u&&u.isTexture?t.uniforms[a]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[a]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[a]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[a]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[a]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[a]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[a]={type:"m4",value:u.toArray()}:t.uniforms[a]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class r0 extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ar=new V,Km=new lt,Zm=new lt;class Vn extends r0{constructor(e=50,t=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=fo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(la*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fo*2*Math.atan(Math.tan(la*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z),Ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z)}getViewSize(e,t){return this.getViewBounds(e,Km,Zm),t.subVectors(Zm,Km)}setViewOffset(e,t,r,a,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(la*.5*this.fov)/this.zoom,r=2*t,a=this.aspect*r,l=-.5*a;const u=this.view;if(this.view!==null&&this.view.enabled){const p=u.fullWidth,h=u.fullHeight;l+=u.offsetX*a/p,t-=u.offsetY*r/h,a*=u.width/p,r*=u.height/h}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+a,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ys=-90,$s=1;class jx extends Kt{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Vn(Ys,$s,e,t);a.layers=this.layers,this.add(a);const l=new Vn(Ys,$s,e,t);l.layers=this.layers,this.add(l);const u=new Vn(Ys,$s,e,t);u.layers=this.layers,this.add(u);const d=new Vn(Ys,$s,e,t);d.layers=this.layers,this.add(d);const p=new Vn(Ys,$s,e,t);p.layers=this.layers,this.add(p);const h=new Vn(Ys,$s,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,a,l,u,d,p]=t;for(const h of t)this.remove(h);if(e===Di)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===cc)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,d,p,h,g]=this.children,v=e.getRenderTarget(),x=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;const E=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,a),e.render(t,l),e.setRenderTarget(r,1,a),e.render(t,u),e.setRenderTarget(r,2,a),e.render(t,d),e.setRenderTarget(r,3,a),e.render(t,p),e.setRenderTarget(r,4,a),e.render(t,h),r.texture.generateMipmaps=E,e.setRenderTarget(r,5,a),e.render(t,g),e.setRenderTarget(v,x,S),e.xr.enabled=w,r.texture.needsPMREMUpdate=!0}}class s0 extends vn{constructor(e=[],t=lo,r,a,l,u,d,p,h,g){super(e,t,r,a,l,u,d,p,h,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Xx extends us{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},a=[r,r,r,r,r,r];this.texture=new s0(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Si(5,5,5),l=new Ji({name:"CubemapFromEquirect",uniforms:ho(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Nn,blending:Lr});l.uniforms.tEquirect.value=t;const u=new At(a,l),d=t.minFilter;return t.minFilter===as&&(t.minFilter=Pi),new jx(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,r=!0,a=!0){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,a);e.setRenderTarget(l)}}class Kn extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qx={type:"move"};class Td{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let a=null,l=null,u=null;const d=this._targetRay,p=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){u=!0;for(const E of e.hand.values()){const y=t.getJointPose(E,r),_=this._getHandJoint(h,E);y!==null&&(_.matrix.fromArray(y.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=y.radius),_.visible=y!==null}const g=h.joints["index-finger-tip"],v=h.joints["thumb-tip"],x=g.position.distanceTo(v.position),S=.02,w=.005;h.inputState.pinching&&x>S+w?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&x<=S-w&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(p.matrix.fromArray(l.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,l.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(l.linearVelocity)):p.hasLinearVelocity=!1,l.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(l.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(a=t.getPose(e.targetRaySpace,r),a===null&&l!==null&&(a=l),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(qx)))}return d!==null&&(d.visible=a!==null),p!==null&&(p.visible=l!==null),h!==null&&(h.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Kn;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}class Bf{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new at(e),this.density=t}clone(){return new Bf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Yx extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class $x{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Tf,this.updateRanges=[],this.version=0,this.uuid=Zi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let a=0,l=this.stride;a<l;a++)this.array[e+a]=t.array[r+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(t,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Dn=new V;class dc{constructor(e,t,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=r,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,r=this.data.count;t<r;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}getComponent(e,t){let r=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(r=yi(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Dt(r,this.array)),this.data.array[e*this.data.stride+this.offset+t]=r,this}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yi(t,this.array)),t}setXY(e,t,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),r=Dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this}setXYZ(e,t,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),r=Dt(r,this.array),a=Dt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=a,this}setXYZW(e,t,r,a,l){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),r=Dt(r,this.array),a=Dt(a,this.array),l=Dt(l,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=a,this.data.array[e+3]=l,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const a=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[a+l])}return new Jn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new dc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const a=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[a+l])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class o0 extends er{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new at(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ks;const ea=new V,Zs=new V,Qs=new V,Js=new lt,ta=new lt,a0=new Rt,Gl=new V,na=new V,Wl=new V,Qm=new lt,Ad=new lt,Jm=new lt;class eg extends Kt{constructor(e=new o0){if(super(),this.isSprite=!0,this.type="Sprite",Ks===void 0){Ks=new hn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new $x(t,5);Ks.setIndex([0,1,2,0,2,3]),Ks.setAttribute("position",new dc(r,3,0,!1)),Ks.setAttribute("uv",new dc(r,2,3,!1))}this.geometry=Ks,this.material=e,this.center=new lt(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zs.setFromMatrixScale(this.matrixWorld),a0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zs.multiplyScalar(-Qs.z);const r=this.material.rotation;let a,l;r!==0&&(l=Math.cos(r),a=Math.sin(r));const u=this.center;jl(Gl.set(-.5,-.5,0),Qs,u,Zs,a,l),jl(na.set(.5,-.5,0),Qs,u,Zs,a,l),jl(Wl.set(.5,.5,0),Qs,u,Zs,a,l),Qm.set(0,0),Ad.set(1,0),Jm.set(1,1);let d=e.ray.intersectTriangle(Gl,na,Wl,!1,ea);if(d===null&&(jl(na.set(-.5,.5,0),Qs,u,Zs,a,l),Ad.set(0,1),d=e.ray.intersectTriangle(Gl,Wl,na,!1,ea),d===null))return;const p=e.ray.origin.distanceTo(ea);p<e.near||p>e.far||t.push({distance:p,point:ea.clone(),uv:ci.getInterpolation(ea,Gl,na,Wl,Qm,Ad,Jm,new lt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function jl(s,e,t,r,a,l){Js.subVectors(s,t).addScalar(.5).multiply(r),a!==void 0?(ta.x=l*Js.x-a*Js.y,ta.y=a*Js.x+l*Js.y):ta.copy(Js),s.copy(e),s.x+=ta.x,s.y+=ta.y,s.applyMatrix4(a0)}class Kx extends vn{constructor(e=null,t=1,r=1,a,l,u,d,p,h=Qn,g=Qn,v,x){super(null,u,d,p,h,g,a,l,v,x),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class tg extends Jn{constructor(e,t,r,a=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const eo=new Rt,ng=new Rt,Xl=[],ig=new ds,Zx=new Rt,ia=new At,ra=new mo;class Ri extends At{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new tg(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<r;a++)this.setMatrixAt(a,Zx)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ds),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,eo),ig.copy(e.boundingBox).applyMatrix4(eo),this.boundingBox.union(ig)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,eo),ra.copy(e.boundingSphere).applyMatrix4(eo),this.boundingSphere.union(ra)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const r=t.morphTargetInfluences,a=this.morphTexture.source.data.data,l=r.length+1,u=e*l+1;for(let d=0;d<r.length;d++)r[d]=a[u+d]}raycast(e,t){const r=this.matrixWorld,a=this.count;if(ia.geometry=this.geometry,ia.material=this.material,ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ra.copy(this.boundingSphere),ra.applyMatrix4(r),e.ray.intersectsSphere(ra)!==!1))for(let l=0;l<a;l++){this.getMatrixAt(l,eo),ng.multiplyMatrices(r,eo),ia.matrixWorld=ng,ia.raycast(e,Xl);for(let u=0,d=Xl.length;u<d;u++){const p=Xl[u];p.instanceId=l,p.object=this,t.push(p)}Xl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new tg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const r=t.morphTargetInfluences,a=r.length+1;this.morphTexture===null&&(this.morphTexture=new Kx(new Float32Array(a*this.count),a,this.count,If,Li));const l=this.morphTexture.source.data.data;let u=0;for(let h=0;h<r.length;h++)u+=r[h];const d=this.geometry.morphTargetsRelative?1:1-u,p=a*e;l[p]=d,l.set(r,p+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Rd=new V,Qx=new V,Jx=new ht;class ts{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,a){return this.normal.set(e,t,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const a=Rd.subVectors(r,t).cross(Qx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(Rd),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/a;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||Jx.getNormalMatrix(e),a=this.coplanarPoint(Rd).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qr=new mo,ey=new lt(.5,.5),ql=new V;class zf{constructor(e=new ts,t=new ts,r=new ts,a=new ts,l=new ts,u=new ts){this.planes=[e,t,r,a,l,u]}set(e,t,r,a,l,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(a),d[4].copy(l),d[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Di,r=!1){const a=this.planes,l=e.elements,u=l[0],d=l[1],p=l[2],h=l[3],g=l[4],v=l[5],x=l[6],S=l[7],w=l[8],E=l[9],y=l[10],_=l[11],P=l[12],D=l[13],R=l[14],F=l[15];if(a[0].setComponents(h-u,S-g,_-w,F-P).normalize(),a[1].setComponents(h+u,S+g,_+w,F+P).normalize(),a[2].setComponents(h+d,S+v,_+E,F+D).normalize(),a[3].setComponents(h-d,S-v,_-E,F-D).normalize(),r)a[4].setComponents(p,x,y,R).normalize(),a[5].setComponents(h-p,S-x,_-y,F-R).normalize();else if(a[4].setComponents(h-p,S-x,_-y,F-R).normalize(),t===Di)a[5].setComponents(h+p,S+x,_+y,F+R).normalize();else if(t===cc)a[5].setComponents(p,x,y,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qr)}intersectsSprite(e){Qr.center.set(0,0,0);const t=ey.distanceTo(e.center);return Qr.radius=.7071067811865476+t,Qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qr)}intersectsSphere(e){const t=this.planes,r=e.center,a=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const a=t[r];if(ql.x=a.normal.x>0?e.max.x:e.min.x,ql.y=a.normal.y>0?e.max.y:e.min.y,ql.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(ql)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class l0 extends er{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new at(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const fc=new V,hc=new V,rg=new Rt,sa=new Zg,Yl=new mo,Cd=new V,sg=new V;class bd extends Kt{constructor(e=new hn,t=new l0){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let a=1,l=t.count;a<l;a++)fc.fromBufferAttribute(t,a-1),hc.fromBufferAttribute(t,a),r[a]=r[a-1],r[a]+=fc.distanceTo(hc);e.setAttribute("lineDistance",new zt(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const r=this.geometry,a=this.matrixWorld,l=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Yl.copy(r.boundingSphere),Yl.applyMatrix4(a),Yl.radius+=l,e.ray.intersectsSphere(Yl)===!1)return;rg.copy(a).invert(),sa.copy(e.ray).applyMatrix4(rg);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,h=this.isLineSegments?2:1,g=r.index,x=r.attributes.position;if(g!==null){const S=Math.max(0,u.start),w=Math.min(g.count,u.start+u.count);for(let E=S,y=w-1;E<y;E+=h){const _=g.getX(E),P=g.getX(E+1),D=$l(this,e,sa,p,_,P,E);D&&t.push(D)}if(this.isLineLoop){const E=g.getX(w-1),y=g.getX(S),_=$l(this,e,sa,p,E,y,w-1);_&&t.push(_)}}else{const S=Math.max(0,u.start),w=Math.min(x.count,u.start+u.count);for(let E=S,y=w-1;E<y;E+=h){const _=$l(this,e,sa,p,E,E+1,E);_&&t.push(_)}if(this.isLineLoop){const E=$l(this,e,sa,p,w-1,S,w-1);E&&t.push(E)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function $l(s,e,t,r,a,l,u){const d=s.geometry.attributes.position;if(fc.fromBufferAttribute(d,a),hc.fromBufferAttribute(d,l),t.distanceSqToSegment(fc,hc,Cd,sg)>r)return;Cd.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(Cd);if(!(h<e.near||h>e.far))return{distance:h,point:sg.clone().applyMatrix4(s.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:s}}class ty extends vn{constructor(e,t,r,a,l,u,d,p,h){super(e,t,r,a,l,u,d,p,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class c0 extends vn{constructor(e,t,r=cs,a,l,u,d=Qn,p=Qn,h,g=ha,v=1){if(g!==ha&&g!==pa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:e,height:t,depth:v};super(x,a,l,u,d,p,g,r,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new kf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class u0 extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Hf extends hn{constructor(e=1,t=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:r,thetaLength:a},t=Math.max(3,t);const l=[],u=[],d=[],p=[],h=new V,g=new lt;u.push(0,0,0),d.push(0,0,1),p.push(.5,.5);for(let v=0,x=3;v<=t;v++,x+=3){const S=r+v/t*a;h.x=e*Math.cos(S),h.y=e*Math.sin(S),u.push(h.x,h.y,h.z),d.push(0,0,1),g.x=(u[x]/e+1)/2,g.y=(u[x+1]/e+1)/2,p.push(g.x,g.y)}for(let v=1;v<=t;v++)l.push(v,v+1,0);this.setIndex(l),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hf(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Pr extends hn{constructor(e=1,t=1,r=1,a=32,l=1,u=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:a,heightSegments:l,openEnded:u,thetaStart:d,thetaLength:p};const h=this;a=Math.floor(a),l=Math.floor(l);const g=[],v=[],x=[],S=[];let w=0;const E=[],y=r/2;let _=0;P(),u===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(g),this.setAttribute("position",new zt(v,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(S,2));function P(){const R=new V,F=new V;let U=0;const O=(t-e)/r;for(let G=0;G<=l;G++){const b=[],C=G/l,H=C*(t-e)+e;for(let $=0;$<=a;$++){const te=$/a,ce=te*p+d,ae=Math.sin(ce),oe=Math.cos(ce);F.x=H*ae,F.y=-C*r+y,F.z=H*oe,v.push(F.x,F.y,F.z),R.set(ae,O,oe).normalize(),x.push(R.x,R.y,R.z),S.push(te,1-C),b.push(w++)}E.push(b)}for(let G=0;G<a;G++)for(let b=0;b<l;b++){const C=E[b][G],H=E[b+1][G],$=E[b+1][G+1],te=E[b][G+1];(e>0||b!==0)&&(g.push(C,H,te),U+=3),(t>0||b!==l-1)&&(g.push(H,$,te),U+=3)}h.addGroup(_,U,0),_+=U}function D(R){const F=w,U=new lt,O=new V;let G=0;const b=R===!0?e:t,C=R===!0?1:-1;for(let $=1;$<=a;$++)v.push(0,y*C,0),x.push(0,C,0),S.push(.5,.5),w++;const H=w;for(let $=0;$<=a;$++){const ce=$/a*p+d,ae=Math.cos(ce),oe=Math.sin(ce);O.x=b*oe,O.y=y*C,O.z=b*ae,v.push(O.x,O.y,O.z),x.push(0,C,0),U.x=ae*.5+.5,U.y=oe*.5*C+.5,S.push(U.x,U.y),w++}for(let $=0;$<a;$++){const te=F+$,ce=H+$;R===!0?g.push(ce,ce+1,te):g.push(ce+1,ce,te),G+=3}h.addGroup(_,G,R===!0?1:2),_+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vf extends Pr{constructor(e=1,t=1,r=32,a=1,l=!1,u=0,d=Math.PI*2){super(0,e,t,r,a,l,u,d),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:r,heightSegments:a,openEnded:l,thetaStart:u,thetaLength:d}}static fromJSON(e){return new Vf(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class vc extends hn{constructor(e=[],t=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:r,detail:a};const l=[],u=[];d(a),h(r),g(),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(l.slice(),3)),this.setAttribute("uv",new zt(u,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function d(P){const D=new V,R=new V,F=new V;for(let U=0;U<t.length;U+=3)S(t[U+0],D),S(t[U+1],R),S(t[U+2],F),p(D,R,F,P)}function p(P,D,R,F){const U=F+1,O=[];for(let G=0;G<=U;G++){O[G]=[];const b=P.clone().lerp(R,G/U),C=D.clone().lerp(R,G/U),H=U-G;for(let $=0;$<=H;$++)$===0&&G===U?O[G][$]=b:O[G][$]=b.clone().lerp(C,$/H)}for(let G=0;G<U;G++)for(let b=0;b<2*(U-G)-1;b++){const C=Math.floor(b/2);b%2===0?(x(O[G][C+1]),x(O[G+1][C]),x(O[G][C])):(x(O[G][C+1]),x(O[G+1][C+1]),x(O[G+1][C]))}}function h(P){const D=new V;for(let R=0;R<l.length;R+=3)D.x=l[R+0],D.y=l[R+1],D.z=l[R+2],D.normalize().multiplyScalar(P),l[R+0]=D.x,l[R+1]=D.y,l[R+2]=D.z}function g(){const P=new V;for(let D=0;D<l.length;D+=3){P.x=l[D+0],P.y=l[D+1],P.z=l[D+2];const R=y(P)/2/Math.PI+.5,F=_(P)/Math.PI+.5;u.push(R,1-F)}w(),v()}function v(){for(let P=0;P<u.length;P+=6){const D=u[P+0],R=u[P+2],F=u[P+4],U=Math.max(D,R,F),O=Math.min(D,R,F);U>.9&&O<.1&&(D<.2&&(u[P+0]+=1),R<.2&&(u[P+2]+=1),F<.2&&(u[P+4]+=1))}}function x(P){l.push(P.x,P.y,P.z)}function S(P,D){const R=P*3;D.x=e[R+0],D.y=e[R+1],D.z=e[R+2]}function w(){const P=new V,D=new V,R=new V,F=new V,U=new lt,O=new lt,G=new lt;for(let b=0,C=0;b<l.length;b+=9,C+=6){P.set(l[b+0],l[b+1],l[b+2]),D.set(l[b+3],l[b+4],l[b+5]),R.set(l[b+6],l[b+7],l[b+8]),U.set(u[C+0],u[C+1]),O.set(u[C+2],u[C+3]),G.set(u[C+4],u[C+5]),F.copy(P).add(D).add(R).divideScalar(3);const H=y(F);E(U,C+0,P,H),E(O,C+2,D,H),E(G,C+4,R,H)}}function E(P,D,R,F){F<0&&P.x===1&&(u[D]=P.x-1),R.x===0&&R.z===0&&(u[D]=F/2/Math.PI+.5)}function y(P){return Math.atan2(P.z,-P.x)}function _(P){return Math.atan2(-P.y,Math.sqrt(P.x*P.x+P.z*P.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vc(e.vertices,e.indices,e.radius,e.details)}}class Gf extends vc{constructor(e=1,t=0){const r=(1+Math.sqrt(5))/2,a=1/r,l=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-r,0,-a,r,0,a,-r,0,a,r,-a,-r,0,-a,r,0,a,-r,0,a,r,0,-r,0,-a,r,0,-a,-r,0,a,r,0,a],u=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(l,u,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Gf(e.radius,e.detail)}}class Wf extends vc{constructor(e=1,t=0){const r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],l=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,l,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Wf(e.radius,e.detail)}}class ls extends hn{constructor(e=1,t=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:a};const l=e/2,u=t/2,d=Math.floor(r),p=Math.floor(a),h=d+1,g=p+1,v=e/d,x=t/p,S=[],w=[],E=[],y=[];for(let _=0;_<g;_++){const P=_*x-u;for(let D=0;D<h;D++){const R=D*v-l;w.push(R,-P,0),E.push(0,0,1),y.push(D/d),y.push(1-_/p)}}for(let _=0;_<p;_++)for(let P=0;P<d;P++){const D=P+h*_,R=P+h*(_+1),F=P+1+h*(_+1),U=P+1+h*_;S.push(D,R,U),S.push(R,F,U)}this.setIndex(S),this.setAttribute("position",new zt(w,3)),this.setAttribute("normal",new zt(E,3)),this.setAttribute("uv",new zt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ls(e.width,e.height,e.widthSegments,e.heightSegments)}}class jf extends hn{constructor(e=.5,t=1,r=32,a=1,l=0,u=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:r,phiSegments:a,thetaStart:l,thetaLength:u},r=Math.max(3,r),a=Math.max(1,a);const d=[],p=[],h=[],g=[];let v=e;const x=(t-e)/a,S=new V,w=new lt;for(let E=0;E<=a;E++){for(let y=0;y<=r;y++){const _=l+y/r*u;S.x=v*Math.cos(_),S.y=v*Math.sin(_),p.push(S.x,S.y,S.z),h.push(0,0,1),w.x=(S.x/t+1)/2,w.y=(S.y/t+1)/2,g.push(w.x,w.y)}v+=x}for(let E=0;E<a;E++){const y=E*(r+1);for(let _=0;_<r;_++){const P=_+y,D=P,R=P+r+1,F=P+r+2,U=P+1;d.push(D,R,U),d.push(R,F,U)}}this.setIndex(d),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jf(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class io extends hn{constructor(e=1,t=32,r=16,a=0,l=Math.PI*2,u=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:a,phiLength:l,thetaStart:u,thetaLength:d},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const p=Math.min(u+d,Math.PI);let h=0;const g=[],v=new V,x=new V,S=[],w=[],E=[],y=[];for(let _=0;_<=r;_++){const P=[],D=_/r;let R=0;_===0&&u===0?R=.5/t:_===r&&p===Math.PI&&(R=-.5/t);for(let F=0;F<=t;F++){const U=F/t;v.x=-e*Math.cos(a+U*l)*Math.sin(u+D*d),v.y=e*Math.cos(u+D*d),v.z=e*Math.sin(a+U*l)*Math.sin(u+D*d),w.push(v.x,v.y,v.z),x.copy(v).normalize(),E.push(x.x,x.y,x.z),y.push(U+R,1-D),P.push(h++)}g.push(P)}for(let _=0;_<r;_++)for(let P=0;P<t;P++){const D=g[_][P+1],R=g[_][P],F=g[_+1][P],U=g[_+1][P+1];(_!==0||u>0)&&S.push(D,R,U),(_!==r-1||p<Math.PI)&&S.push(R,F,U)}this.setIndex(S),this.setAttribute("position",new zt(w,3)),this.setAttribute("normal",new zt(E,3)),this.setAttribute("uv",new zt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new io(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Lt extends er{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ny extends er{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new at(16777215),this.specular=new at(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class to extends er{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class iy extends er{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ry extends er{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class _c extends Kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new at(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class sy extends _c{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new at(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Pd=new Rt,og=new V,ag=new V;class Xf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=Ii,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zf,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;og.setFromMatrixPosition(e.matrixWorld),t.position.copy(og),ag.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ag),t.updateMatrixWorld(),Pd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pd,t.coordinateSystem,t.reversedDepth),t.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Pd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class oy extends Xf{constructor(){super(new Vn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,r=fo*2*e.angle*this.focus,a=this.mapSize.width/this.mapSize.height*this.aspect,l=e.distance||t.far;(r!==t.fov||a!==t.aspect||l!==t.far)&&(t.fov=r,t.aspect=a,t.far=l,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class ay extends _c{constructor(e,t,r=0,a=Math.PI/3,l=0,u=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.distance=r,this.angle=a,this.penumbra=l,this.decay=u,this.map=null,this.shadow=new oy}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const lg=new Rt,oa=new V,Ld=new V;class ly extends Xf{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new Ft(2,1,1,1),new Ft(0,1,1,1),new Ft(3,1,1,1),new Ft(1,1,1,1),new Ft(3,0,1,1),new Ft(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){const r=this.camera,a=this.matrix,l=e.distance||r.far;l!==r.far&&(r.far=l,r.updateProjectionMatrix()),oa.setFromMatrixPosition(e.matrixWorld),r.position.copy(oa),Ld.copy(r.position),Ld.add(this._cubeDirections[t]),r.up.copy(this._cubeUps[t]),r.lookAt(Ld),r.updateMatrixWorld(),a.makeTranslation(-oa.x,-oa.y,-oa.z),lg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lg,r.coordinateSystem,r.reversedDepth)}}class cy extends _c{constructor(e,t,r=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=a,this.shadow=new ly}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class d0 extends r0{constructor(e=-1,t=1,r=1,a=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=a,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,a,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let l=r-e,u=r+e,d=a+t,p=a-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=h*this.view.offsetX,u=l+h*this.view.width,d-=g*this.view.offsetY,p=d-g*this.view.height}this.projectionMatrix.makeOrthographic(l,u,d,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class uy extends Xf{constructor(){super(new d0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class dy extends _c{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new uy}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class fy extends Vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function cg(s,e,t,r){const a=hy(r);switch(t){case jg:return s*e;case If:return s*e/a.components*a.byteLength;case Nf:return s*e/a.components*a.byteLength;case qg:return s*e*2/a.components*a.byteLength;case Uf:return s*e*2/a.components*a.byteLength;case Xg:return s*e*3/a.components*a.byteLength;case Mi:return s*e*4/a.components*a.byteLength;case Ff:return s*e*4/a.components*a.byteLength;case tc:case nc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ic:case rc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Zd:case Jd:return Math.max(s,16)*Math.max(e,8)/4;case Kd:case Qd:return Math.max(s,8)*Math.max(e,8)/2;case ef:case tf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case nf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case rf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case sf:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case of:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case af:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case lf:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case cf:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case uf:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case df:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ff:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case hf:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case pf:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case mf:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case gf:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case vf:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case _f:case xf:case yf:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Sf:case Mf:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ef:case wf:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hy(s){switch(s){case Ii:case Hg:return{byteLength:1,components:1};case da:case Vg:case ga:return{byteLength:2,components:1};case Lf:case Df:return{byteLength:2,components:4};case cs:case Pf:case Li:return{byteLength:4,components:1};case Gg:case Wg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bf);function f0(){let s=null,e=!1,t=null,r=null;function a(l,u){t(l,u),r=s.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(a),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function py(s){const e=new WeakMap;function t(d,p){const h=d.array,g=d.usage,v=h.byteLength,x=s.createBuffer();s.bindBuffer(p,x),s.bufferData(p,h,g),d.onUploadCallback();let S;if(h instanceof Float32Array)S=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)S=s.HALF_FLOAT;else if(h instanceof Uint16Array)d.isFloat16BufferAttribute?S=s.HALF_FLOAT:S=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)S=s.SHORT;else if(h instanceof Uint32Array)S=s.UNSIGNED_INT;else if(h instanceof Int32Array)S=s.INT;else if(h instanceof Int8Array)S=s.BYTE;else if(h instanceof Uint8Array)S=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)S=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:x,type:S,bytesPerElement:h.BYTES_PER_ELEMENT,version:d.version,size:v}}function r(d,p,h){const g=p.array,v=p.updateRanges;if(s.bindBuffer(h,d),v.length===0)s.bufferSubData(h,0,g);else{v.sort((S,w)=>S.start-w.start);let x=0;for(let S=1;S<v.length;S++){const w=v[x],E=v[S];E.start<=w.start+w.count+1?w.count=Math.max(w.count,E.start+E.count-w.start):(++x,v[x]=E)}v.length=x+1;for(let S=0,w=v.length;S<w;S++){const E=v[S];s.bufferSubData(h,E.start*g.BYTES_PER_ELEMENT,g,E.start,E.count)}p.clearUpdateRanges()}p.onUploadCallback()}function a(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(s.deleteBuffer(p.buffer),e.delete(d))}function u(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const g=e.get(d);(!g||g.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const h=e.get(d);if(h===void 0)e.set(d,t(d,p));else if(h.version<d.version){if(h.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,d,p),h.version=d.version}}return{get:a,remove:l,update:u}}var my=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gy=`#ifdef USE_ALPHAHASH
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
#endif`,vy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_y=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sy=`#ifdef USE_AOMAP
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
#endif`,My=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ey=`#ifdef USE_BATCHING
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
#endif`,wy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ty=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ay=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ry=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cy=`#ifdef USE_IRIDESCENCE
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
#endif`,by=`#ifdef USE_BUMPMAP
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
#endif`,Py=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ly=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Iy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ny=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Uy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Oy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ky=`#define PI 3.141592653589793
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
} // validated`,By=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zy=`vec3 transformedNormal = objectNormal;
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
#endif`,Hy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qy=`#ifdef USE_ENVMAP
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
#endif`,Yy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$y=`#ifdef USE_ENVMAP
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
#endif`,Ky=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zy=`#ifdef USE_ENVMAP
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
#endif`,Qy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nS=`#ifdef USE_GRADIENTMAP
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
}`,iS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,oS=`uniform bool receiveShadow;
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
#endif`,aS=`#ifdef USE_ENVMAP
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
#endif`,lS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fS=`PhysicalMaterial material;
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
#endif`,hS=`struct PhysicalMaterial {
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
}`,pS=`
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
#endif`,mS=`#if defined( RE_IndirectDiffuse )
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
#endif`,gS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_S=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,SS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,MS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ES=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wS=`#if defined( USE_POINTS_UV )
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
#endif`,TS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,AS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,RS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,CS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,PS=`#ifdef USE_MORPHTARGETS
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
#endif`,LS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,IS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,NS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,US=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,FS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,OS=`#ifdef USE_NORMALMAP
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
#endif`,kS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,BS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,HS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,VS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,GS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,WS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,XS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,YS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$S=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,KS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ZS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,QS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,JS=`float getShadowMask() {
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
}`,eM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tM=`#ifdef USE_SKINNING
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
#endif`,nM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iM=`#ifdef USE_SKINNING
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
#endif`,rM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,aM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lM=`#ifdef USE_TRANSMISSION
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
#endif`,cM=`#ifdef USE_TRANSMISSION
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
#endif`,uM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const pM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mM=`uniform sampler2D t2D;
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
}`,gM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_M=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yM=`#include <common>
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
}`,SM=`#if DEPTH_PACKING == 3200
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
}`,MM=`#define DISTANCE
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
}`,EM=`#define DISTANCE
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
}`,wM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,TM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AM=`uniform float scale;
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
}`,RM=`uniform vec3 diffuse;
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
}`,CM=`#include <common>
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
}`,bM=`uniform vec3 diffuse;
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
}`,PM=`#define LAMBERT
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
}`,LM=`#define LAMBERT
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
}`,DM=`#define MATCAP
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
}`,IM=`#define MATCAP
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
}`,NM=`#define NORMAL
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
}`,UM=`#define NORMAL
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
}`,FM=`#define PHONG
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
}`,OM=`#define PHONG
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
}`,kM=`#define STANDARD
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
}`,BM=`#define STANDARD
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
}`,zM=`#define TOON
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
}`,HM=`#define TOON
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
}`,VM=`uniform float size;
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
}`,GM=`uniform vec3 diffuse;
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
}`,WM=`#include <common>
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
}`,jM=`uniform vec3 color;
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
}`,XM=`uniform float rotation;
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
}`,qM=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:my,alphahash_pars_fragment:gy,alphamap_fragment:vy,alphamap_pars_fragment:_y,alphatest_fragment:xy,alphatest_pars_fragment:yy,aomap_fragment:Sy,aomap_pars_fragment:My,batching_pars_vertex:Ey,batching_vertex:wy,begin_vertex:Ty,beginnormal_vertex:Ay,bsdfs:Ry,iridescence_fragment:Cy,bumpmap_pars_fragment:by,clipping_planes_fragment:Py,clipping_planes_pars_fragment:Ly,clipping_planes_pars_vertex:Dy,clipping_planes_vertex:Iy,color_fragment:Ny,color_pars_fragment:Uy,color_pars_vertex:Fy,color_vertex:Oy,common:ky,cube_uv_reflection_fragment:By,defaultnormal_vertex:zy,displacementmap_pars_vertex:Hy,displacementmap_vertex:Vy,emissivemap_fragment:Gy,emissivemap_pars_fragment:Wy,colorspace_fragment:jy,colorspace_pars_fragment:Xy,envmap_fragment:qy,envmap_common_pars_fragment:Yy,envmap_pars_fragment:$y,envmap_pars_vertex:Ky,envmap_physical_pars_fragment:aS,envmap_vertex:Zy,fog_vertex:Qy,fog_pars_vertex:Jy,fog_fragment:eS,fog_pars_fragment:tS,gradientmap_pars_fragment:nS,lightmap_pars_fragment:iS,lights_lambert_fragment:rS,lights_lambert_pars_fragment:sS,lights_pars_begin:oS,lights_toon_fragment:lS,lights_toon_pars_fragment:cS,lights_phong_fragment:uS,lights_phong_pars_fragment:dS,lights_physical_fragment:fS,lights_physical_pars_fragment:hS,lights_fragment_begin:pS,lights_fragment_maps:mS,lights_fragment_end:gS,logdepthbuf_fragment:vS,logdepthbuf_pars_fragment:_S,logdepthbuf_pars_vertex:xS,logdepthbuf_vertex:yS,map_fragment:SS,map_pars_fragment:MS,map_particle_fragment:ES,map_particle_pars_fragment:wS,metalnessmap_fragment:TS,metalnessmap_pars_fragment:AS,morphinstance_vertex:RS,morphcolor_vertex:CS,morphnormal_vertex:bS,morphtarget_pars_vertex:PS,morphtarget_vertex:LS,normal_fragment_begin:DS,normal_fragment_maps:IS,normal_pars_fragment:NS,normal_pars_vertex:US,normal_vertex:FS,normalmap_pars_fragment:OS,clearcoat_normal_fragment_begin:kS,clearcoat_normal_fragment_maps:BS,clearcoat_pars_fragment:zS,iridescence_pars_fragment:HS,opaque_fragment:VS,packing:GS,premultiplied_alpha_fragment:WS,project_vertex:jS,dithering_fragment:XS,dithering_pars_fragment:qS,roughnessmap_fragment:YS,roughnessmap_pars_fragment:$S,shadowmap_pars_fragment:KS,shadowmap_pars_vertex:ZS,shadowmap_vertex:QS,shadowmask_pars_fragment:JS,skinbase_vertex:eM,skinning_pars_vertex:tM,skinning_vertex:nM,skinnormal_vertex:iM,specularmap_fragment:rM,specularmap_pars_fragment:sM,tonemapping_fragment:oM,tonemapping_pars_fragment:aM,transmission_fragment:lM,transmission_pars_fragment:cM,uv_pars_fragment:uM,uv_pars_vertex:dM,uv_vertex:fM,worldpos_vertex:hM,background_vert:pM,background_frag:mM,backgroundCube_vert:gM,backgroundCube_frag:vM,cube_vert:_M,cube_frag:xM,depth_vert:yM,depth_frag:SM,distanceRGBA_vert:MM,distanceRGBA_frag:EM,equirect_vert:wM,equirect_frag:TM,linedashed_vert:AM,linedashed_frag:RM,meshbasic_vert:CM,meshbasic_frag:bM,meshlambert_vert:PM,meshlambert_frag:LM,meshmatcap_vert:DM,meshmatcap_frag:IM,meshnormal_vert:NM,meshnormal_frag:UM,meshphong_vert:FM,meshphong_frag:OM,meshphysical_vert:kM,meshphysical_frag:BM,meshtoon_vert:zM,meshtoon_frag:HM,points_vert:VM,points_frag:GM,shadow_vert:WM,shadow_frag:jM,sprite_vert:XM,sprite_frag:qM},be={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},bi={basic:{uniforms:In([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:In([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new at(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:In([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:In([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:In([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new at(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:In([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:In([be.points,be.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:In([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:In([be.common,be.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:In([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:In([be.sprite,be.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:In([be.common,be.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:In([be.lights,be.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};bi.physical={uniforms:In([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};const Kl={r:0,b:0,g:0},Jr=new ei,YM=new Rt;function $M(s,e,t,r,a,l,u){const d=new at(0);let p=l===!0?0:1,h,g,v=null,x=0,S=null;function w(D){let R=D.isScene===!0?D.background:null;return R&&R.isTexture&&(R=(D.backgroundBlurriness>0?t:e).get(R)),R}function E(D){let R=!1;const F=w(D);F===null?_(d,p):F&&F.isColor&&(_(F,1),R=!0);const U=s.xr.getEnvironmentBlendMode();U==="additive"?r.buffers.color.setClear(0,0,0,1,u):U==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||R)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(D,R){const F=w(R);F&&(F.isCubeTexture||F.mapping===mc)?(g===void 0&&(g=new At(new Si(1,1,1),new Ji({name:"BackgroundCubeMaterial",uniforms:ho(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(U,O,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(g)),Jr.copy(R.backgroundRotation),Jr.x*=-1,Jr.y*=-1,Jr.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(Jr.y*=-1,Jr.z*=-1),g.material.uniforms.envMap.value=F,g.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(YM.makeRotationFromEuler(Jr)),g.material.toneMapped=Tt.getTransfer(F.colorSpace)!==Ut,(v!==F||x!==F.version||S!==s.toneMapping)&&(g.material.needsUpdate=!0,v=F,x=F.version,S=s.toneMapping),g.layers.enableAll(),D.unshift(g,g.geometry,g.material,0,0,null)):F&&F.isTexture&&(h===void 0&&(h=new At(new ls(2,2),new Ji({name:"BackgroundMaterial",uniforms:ho(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Ir,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=F,h.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,h.material.toneMapped=Tt.getTransfer(F.colorSpace)!==Ut,F.matrixAutoUpdate===!0&&F.updateMatrix(),h.material.uniforms.uvTransform.value.copy(F.matrix),(v!==F||x!==F.version||S!==s.toneMapping)&&(h.material.needsUpdate=!0,v=F,x=F.version,S=s.toneMapping),h.layers.enableAll(),D.unshift(h,h.geometry,h.material,0,0,null))}function _(D,R){D.getRGB(Kl,i0(s)),r.buffers.color.setClear(Kl.r,Kl.g,Kl.b,R,u)}function P(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return d},setClearColor:function(D,R=1){d.set(D),p=R,_(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(D){p=D,_(d,p)},render:E,addToRenderList:y,dispose:P}}function KM(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},a=x(null);let l=a,u=!1;function d(C,H,$,te,ce){let ae=!1;const oe=v(te,$,H);l!==oe&&(l=oe,h(l.object)),ae=S(C,te,$,ce),ae&&w(C,te,$,ce),ce!==null&&e.update(ce,s.ELEMENT_ARRAY_BUFFER),(ae||u)&&(u=!1,R(C,H,$,te),ce!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ce).buffer))}function p(){return s.createVertexArray()}function h(C){return s.bindVertexArray(C)}function g(C){return s.deleteVertexArray(C)}function v(C,H,$){const te=$.wireframe===!0;let ce=r[C.id];ce===void 0&&(ce={},r[C.id]=ce);let ae=ce[H.id];ae===void 0&&(ae={},ce[H.id]=ae);let oe=ae[te];return oe===void 0&&(oe=x(p()),ae[te]=oe),oe}function x(C){const H=[],$=[],te=[];for(let ce=0;ce<t;ce++)H[ce]=0,$[ce]=0,te[ce]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:$,attributeDivisors:te,object:C,attributes:{},index:null}}function S(C,H,$,te){const ce=l.attributes,ae=H.attributes;let oe=0;const he=$.getAttributes();for(const W in he)if(he[W].location>=0){const se=ce[W];let k=ae[W];if(k===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(k=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(k=C.instanceColor)),se===void 0||se.attribute!==k||k&&se.data!==k.data)return!0;oe++}return l.attributesNum!==oe||l.index!==te}function w(C,H,$,te){const ce={},ae=H.attributes;let oe=0;const he=$.getAttributes();for(const W in he)if(he[W].location>=0){let se=ae[W];se===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(se=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(se=C.instanceColor));const k={};k.attribute=se,se&&se.data&&(k.data=se.data),ce[W]=k,oe++}l.attributes=ce,l.attributesNum=oe,l.index=te}function E(){const C=l.newAttributes;for(let H=0,$=C.length;H<$;H++)C[H]=0}function y(C){_(C,0)}function _(C,H){const $=l.newAttributes,te=l.enabledAttributes,ce=l.attributeDivisors;$[C]=1,te[C]===0&&(s.enableVertexAttribArray(C),te[C]=1),ce[C]!==H&&(s.vertexAttribDivisor(C,H),ce[C]=H)}function P(){const C=l.newAttributes,H=l.enabledAttributes;for(let $=0,te=H.length;$<te;$++)H[$]!==C[$]&&(s.disableVertexAttribArray($),H[$]=0)}function D(C,H,$,te,ce,ae,oe){oe===!0?s.vertexAttribIPointer(C,H,$,ce,ae):s.vertexAttribPointer(C,H,$,te,ce,ae)}function R(C,H,$,te){E();const ce=te.attributes,ae=$.getAttributes(),oe=H.defaultAttributeValues;for(const he in ae){const W=ae[he];if(W.location>=0){let ue=ce[he];if(ue===void 0&&(he==="instanceMatrix"&&C.instanceMatrix&&(ue=C.instanceMatrix),he==="instanceColor"&&C.instanceColor&&(ue=C.instanceColor)),ue!==void 0){const se=ue.normalized,k=ue.itemSize,re=e.get(ue);if(re===void 0)continue;const Fe=re.buffer,je=re.type,He=re.bytesPerElement,ee=je===s.INT||je===s.UNSIGNED_INT||ue.gpuType===Pf;if(ue.isInterleavedBufferAttribute){const de=ue.data,Me=de.stride,Le=ue.offset;if(de.isInstancedInterleavedBuffer){for(let Ue=0;Ue<W.locationSize;Ue++)_(W.location+Ue,de.meshPerAttribute);C.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ue=0;Ue<W.locationSize;Ue++)y(W.location+Ue);s.bindBuffer(s.ARRAY_BUFFER,Fe);for(let Ue=0;Ue<W.locationSize;Ue++)D(W.location+Ue,k/W.locationSize,je,se,Me*He,(Le+k/W.locationSize*Ue)*He,ee)}else{if(ue.isInstancedBufferAttribute){for(let de=0;de<W.locationSize;de++)_(W.location+de,ue.meshPerAttribute);C.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let de=0;de<W.locationSize;de++)y(W.location+de);s.bindBuffer(s.ARRAY_BUFFER,Fe);for(let de=0;de<W.locationSize;de++)D(W.location+de,k/W.locationSize,je,se,k*He,k/W.locationSize*de*He,ee)}}else if(oe!==void 0){const se=oe[he];if(se!==void 0)switch(se.length){case 2:s.vertexAttrib2fv(W.location,se);break;case 3:s.vertexAttrib3fv(W.location,se);break;case 4:s.vertexAttrib4fv(W.location,se);break;default:s.vertexAttrib1fv(W.location,se)}}}}P()}function F(){G();for(const C in r){const H=r[C];for(const $ in H){const te=H[$];for(const ce in te)g(te[ce].object),delete te[ce];delete H[$]}delete r[C]}}function U(C){if(r[C.id]===void 0)return;const H=r[C.id];for(const $ in H){const te=H[$];for(const ce in te)g(te[ce].object),delete te[ce];delete H[$]}delete r[C.id]}function O(C){for(const H in r){const $=r[H];if($[C.id]===void 0)continue;const te=$[C.id];for(const ce in te)g(te[ce].object),delete te[ce];delete $[C.id]}}function G(){b(),u=!0,l!==a&&(l=a,h(l.object))}function b(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:d,reset:G,resetDefaultState:b,dispose:F,releaseStatesOfGeometry:U,releaseStatesOfProgram:O,initAttributes:E,enableAttribute:y,disableUnusedAttributes:P}}function ZM(s,e,t){let r;function a(h){r=h}function l(h,g){s.drawArrays(r,h,g),t.update(g,r,1)}function u(h,g,v){v!==0&&(s.drawArraysInstanced(r,h,g,v),t.update(g,r,v))}function d(h,g,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,g,0,v);let S=0;for(let w=0;w<v;w++)S+=g[w];t.update(S,r,1)}function p(h,g,v,x){if(v===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let w=0;w<h.length;w++)u(h[w],g[w],x[w]);else{S.multiDrawArraysInstancedWEBGL(r,h,0,g,0,x,0,v);let w=0;for(let E=0;E<v;E++)w+=g[E]*x[E];t.update(w,r,1)}}this.setMode=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function QM(s,e,t,r){let a;function l(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");a=s.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function u(O){return!(O!==Mi&&r.convert(O)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){const G=O===ga&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==Ii&&r.convert(O)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Li&&!G)}function p(O){if(O==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const g=p(h);g!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",g,"instead."),h=g);const v=t.logarithmicDepthBuffer===!0,x=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),S=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_TEXTURE_SIZE),y=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),P=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),D=s.getParameter(s.MAX_VARYING_VECTORS),R=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),F=w>0,U=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:p,textureFormatReadable:u,textureTypeReadable:d,precision:h,logarithmicDepthBuffer:v,reversedDepthBuffer:x,maxTextures:S,maxVertexTextures:w,maxTextureSize:E,maxCubemapSize:y,maxAttributes:_,maxVertexUniforms:P,maxVaryings:D,maxFragmentUniforms:R,vertexTextures:F,maxSamples:U}}function JM(s){const e=this;let t=null,r=0,a=!1,l=!1;const u=new ts,d=new ht,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(v,x){const S=v.length!==0||x||r!==0||a;return a=x,r=v.length,S},this.beginShadows=function(){l=!0,g(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(v,x){t=g(v,x,0)},this.setState=function(v,x,S){const w=v.clippingPlanes,E=v.clipIntersection,y=v.clipShadows,_=s.get(v);if(!a||w===null||w.length===0||l&&!y)l?g(null):h();else{const P=l?0:r,D=P*4;let R=_.clippingState||null;p.value=R,R=g(w,x,D,S);for(let F=0;F!==D;++F)R[F]=t[F];_.clippingState=R,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=P}};function h(){p.value!==t&&(p.value=t,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function g(v,x,S,w){const E=v!==null?v.length:0;let y=null;if(E!==0){if(y=p.value,w!==!0||y===null){const _=S+E*4,P=x.matrixWorldInverse;d.getNormalMatrix(P),(y===null||y.length<_)&&(y=new Float32Array(_));for(let D=0,R=S;D!==E;++D,R+=4)u.copy(v[D]).applyMatrix4(P,d),u.normal.toArray(y,R),y[R+3]=u.constant}p.value=y,p.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,y}}function e1(s){let e=new WeakMap;function t(u,d){return d===qd?u.mapping=lo:d===Yd&&(u.mapping=co),u}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===qd||d===Yd)if(e.has(u)){const p=e.get(u).texture;return t(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const h=new Xx(p.height);return h.fromEquirectangularTexture(s,u),e.set(u,h),u.addEventListener("dispose",a),t(h.texture,u.mapping)}else return null}}return u}function a(u){const d=u.target;d.removeEventListener("dispose",a);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}const ro=4,ug=[.125,.215,.35,.446,.526,.582],ss=20,Dd=new d0,dg=new at;let Id=null,Nd=0,Ud=0,Fd=!1;const ns=(1+Math.sqrt(5))/2,no=1/ns,fg=[new V(-ns,no,0),new V(ns,no,0),new V(-no,0,ns),new V(no,0,ns),new V(0,ns,-no),new V(0,ns,no),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],t1=new V;class hg{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,a=100,l={}){const{size:u=256,position:d=t1}=l;Id=this._renderer.getRenderTarget(),Nd=this._renderer.getActiveCubeFace(),Ud=this._renderer.getActiveMipmapLevel(),Fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(u);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,r,a,p,d),t>0&&this._blur(p,0,0,t),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Id,Nd,Ud),this._renderer.xr.enabled=Fd,e.scissorTest=!1,Zl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===lo||e.mapping===co?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Id=this._renderer.getRenderTarget(),Nd=this._renderer.getActiveCubeFace(),Ud=this._renderer.getActiveMipmapLevel(),Fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Pi,minFilter:Pi,generateMipmaps:!1,type:ga,format:Mi,colorSpace:uo,depthBuffer:!1},a=pg(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pg(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=n1(l)),this._blurMaterial=i1(l,e,t)}return a}_compileMaterial(e){const t=new At(this._lodPlanes[0],e);this._renderer.compile(t,Dd)}_sceneToCubeUV(e,t,r,a,l){const p=new Vn(90,1,t,r),h=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],v=this._renderer,x=v.autoClear,S=v.toneMapping;v.getClearColor(dg),v.toneMapping=Dr,v.autoClear=!1,v.state.buffers.depth.getReversed()&&(v.setRenderTarget(a),v.clearDepth(),v.setRenderTarget(null));const E=new e0({name:"PMREM.Background",side:Nn,depthWrite:!1,depthTest:!1}),y=new At(new Si,E);let _=!1;const P=e.background;P?P.isColor&&(E.color.copy(P),e.background=null,_=!0):(E.color.copy(dg),_=!0);for(let D=0;D<6;D++){const R=D%3;R===0?(p.up.set(0,h[D],0),p.position.set(l.x,l.y,l.z),p.lookAt(l.x+g[D],l.y,l.z)):R===1?(p.up.set(0,0,h[D]),p.position.set(l.x,l.y,l.z),p.lookAt(l.x,l.y+g[D],l.z)):(p.up.set(0,h[D],0),p.position.set(l.x,l.y,l.z),p.lookAt(l.x,l.y,l.z+g[D]));const F=this._cubeSize;Zl(a,R*F,D>2?F:0,F,F),v.setRenderTarget(a),_&&v.render(y,p),v.render(e,p)}y.geometry.dispose(),y.material.dispose(),v.toneMapping=S,v.autoClear=x,e.background=P}_textureToCubeUV(e,t){const r=this._renderer,a=e.mapping===lo||e.mapping===co;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=gg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mg());const l=a?this._cubemapMaterial:this._equirectMaterial,u=new At(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=e;const p=this._cubeSize;Zl(t,0,0,3*p,2*p),r.setRenderTarget(t),r.render(u,Dd)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let l=1;l<a;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=fg[(a-l-1)%fg.length];this._blur(e,l-1,l,u,d)}t.autoClear=r}_blur(e,t,r,a,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,a,"latitudinal",l),this._halfBlur(u,e,r,r,a,"longitudinal",l)}_halfBlur(e,t,r,a,l,u,d){const p=this._renderer,h=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,v=new At(this._lodPlanes[a],h),x=h.uniforms,S=this._sizeLods[r]-1,w=isFinite(l)?Math.PI/(2*S):2*Math.PI/(2*ss-1),E=l/w,y=isFinite(l)?1+Math.floor(g*E):ss;y>ss&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${ss}`);const _=[];let P=0;for(let O=0;O<ss;++O){const G=O/E,b=Math.exp(-G*G/2);_.push(b),O===0?P+=b:O<y&&(P+=2*b)}for(let O=0;O<_.length;O++)_[O]=_[O]/P;x.envMap.value=e.texture,x.samples.value=y,x.weights.value=_,x.latitudinal.value=u==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:D}=this;x.dTheta.value=w,x.mipInt.value=D-r;const R=this._sizeLods[a],F=3*R*(a>D-ro?a-D+ro:0),U=4*(this._cubeSize-R);Zl(t,F,U,3*R,2*R),p.setRenderTarget(t),p.render(v,Dd)}}function n1(s){const e=[],t=[],r=[];let a=s;const l=s-ro+1+ug.length;for(let u=0;u<l;u++){const d=Math.pow(2,a);t.push(d);let p=1/d;u>s-ro?p=ug[u-s+ro-1]:u===0&&(p=0),r.push(p);const h=1/(d-2),g=-h,v=1+h,x=[g,g,v,g,v,v,g,g,v,v,g,v],S=6,w=6,E=3,y=2,_=1,P=new Float32Array(E*w*S),D=new Float32Array(y*w*S),R=new Float32Array(_*w*S);for(let U=0;U<S;U++){const O=U%3*2/3-1,G=U>2?0:-1,b=[O,G,0,O+2/3,G,0,O+2/3,G+1,0,O,G,0,O+2/3,G+1,0,O,G+1,0];P.set(b,E*w*U),D.set(x,y*w*U);const C=[U,U,U,U,U,U];R.set(C,_*w*U)}const F=new hn;F.setAttribute("position",new Jn(P,E)),F.setAttribute("uv",new Jn(D,y)),F.setAttribute("faceIndex",new Jn(R,_)),e.push(F),a>ro&&a--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function pg(s,e,t){const r=new us(s,e,t);return r.texture.mapping=mc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Zl(s,e,t,r,a){s.viewport.set(e,t,r,a),s.scissor.set(e,t,r,a)}function i1(s,e,t){const r=new Float32Array(ss),a=new V(0,1,0);return new Ji({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:qf(),fragmentShader:`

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
		`,blending:Lr,depthTest:!1,depthWrite:!1})}function mg(){return new Ji({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qf(),fragmentShader:`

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
		`,blending:Lr,depthTest:!1,depthWrite:!1})}function gg(){return new Ji({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Lr,depthTest:!1,depthWrite:!1})}function qf(){return`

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
	`}function r1(s){let e=new WeakMap,t=null;function r(d){if(d&&d.isTexture){const p=d.mapping,h=p===qd||p===Yd,g=p===lo||p===co;if(h||g){let v=e.get(d);const x=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return t===null&&(t=new hg(s)),v=h?t.fromEquirectangular(d,v):t.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),v.texture;if(v!==void 0)return v.texture;{const S=d.image;return h&&S&&S.height>0||g&&S&&a(S)?(t===null&&(t=new hg(s)),v=h?t.fromEquirectangular(d):t.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),d.addEventListener("dispose",l),v.texture):null}}}return d}function a(d){let p=0;const h=6;for(let g=0;g<h;g++)d[g]!==void 0&&p++;return p===h}function l(d){const p=d.target;p.removeEventListener("dispose",l);const h=e.get(p);h!==void 0&&(e.delete(p),h.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:u}}function s1(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let a;switch(r){case"WEBGL_depth_texture":a=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=s.getExtension(r)}return e[r]=a,a}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const a=t(r);return a===null&&ma("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function o1(s,e,t,r){const a={},l=new WeakMap;function u(v){const x=v.target;x.index!==null&&e.remove(x.index);for(const w in x.attributes)e.remove(x.attributes[w]);x.removeEventListener("dispose",u),delete a[x.id];const S=l.get(x);S&&(e.remove(S),l.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function d(v,x){return a[x.id]===!0||(x.addEventListener("dispose",u),a[x.id]=!0,t.memory.geometries++),x}function p(v){const x=v.attributes;for(const S in x)e.update(x[S],s.ARRAY_BUFFER)}function h(v){const x=[],S=v.index,w=v.attributes.position;let E=0;if(S!==null){const P=S.array;E=S.version;for(let D=0,R=P.length;D<R;D+=3){const F=P[D+0],U=P[D+1],O=P[D+2];x.push(F,U,U,O,O,F)}}else if(w!==void 0){const P=w.array;E=w.version;for(let D=0,R=P.length/3-1;D<R;D+=3){const F=D+0,U=D+1,O=D+2;x.push(F,U,U,O,O,F)}}else return;const y=new($g(x)?n0:t0)(x,1);y.version=E;const _=l.get(v);_&&e.remove(_),l.set(v,y)}function g(v){const x=l.get(v);if(x){const S=v.index;S!==null&&x.version<S.version&&h(v)}else h(v);return l.get(v)}return{get:d,update:p,getWireframeAttribute:g}}function a1(s,e,t){let r;function a(x){r=x}let l,u;function d(x){l=x.type,u=x.bytesPerElement}function p(x,S){s.drawElements(r,S,l,x*u),t.update(S,r,1)}function h(x,S,w){w!==0&&(s.drawElementsInstanced(r,S,l,x*u,w),t.update(S,r,w))}function g(x,S,w){if(w===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,l,x,0,w);let y=0;for(let _=0;_<w;_++)y+=S[_];t.update(y,r,1)}function v(x,S,w,E){if(w===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let _=0;_<x.length;_++)h(x[_]/u,S[_],E[_]);else{y.multiDrawElementsInstancedWEBGL(r,S,0,l,x,0,E,0,w);let _=0;for(let P=0;P<w;P++)_+=S[P]*E[P];t.update(_,r,1)}}this.setMode=a,this.setIndex=d,this.render=p,this.renderInstances=h,this.renderMultiDraw=g,this.renderMultiDrawInstances=v}function l1(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,d){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=d*(l/3);break;case s.LINES:t.lines+=d*(l/2);break;case s.LINE_STRIP:t.lines+=d*(l-1);break;case s.LINE_LOOP:t.lines+=d*l;break;case s.POINTS:t.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:r}}function c1(s,e,t){const r=new WeakMap,a=new Ft;function l(u,d,p){const h=u.morphTargetInfluences,g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,v=g!==void 0?g.length:0;let x=r.get(d);if(x===void 0||x.count!==v){let C=function(){G.dispose(),r.delete(d),d.removeEventListener("dispose",C)};var S=C;x!==void 0&&x.texture.dispose();const w=d.morphAttributes.position!==void 0,E=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,_=d.morphAttributes.position||[],P=d.morphAttributes.normal||[],D=d.morphAttributes.color||[];let R=0;w===!0&&(R=1),E===!0&&(R=2),y===!0&&(R=3);let F=d.attributes.position.count*R,U=1;F>e.maxTextureSize&&(U=Math.ceil(F/e.maxTextureSize),F=e.maxTextureSize);const O=new Float32Array(F*U*4*v),G=new Kg(O,F,U,v);G.type=Li,G.needsUpdate=!0;const b=R*4;for(let H=0;H<v;H++){const $=_[H],te=P[H],ce=D[H],ae=F*U*4*H;for(let oe=0;oe<$.count;oe++){const he=oe*b;w===!0&&(a.fromBufferAttribute($,oe),O[ae+he+0]=a.x,O[ae+he+1]=a.y,O[ae+he+2]=a.z,O[ae+he+3]=0),E===!0&&(a.fromBufferAttribute(te,oe),O[ae+he+4]=a.x,O[ae+he+5]=a.y,O[ae+he+6]=a.z,O[ae+he+7]=0),y===!0&&(a.fromBufferAttribute(ce,oe),O[ae+he+8]=a.x,O[ae+he+9]=a.y,O[ae+he+10]=a.z,O[ae+he+11]=ce.itemSize===4?a.w:1)}}x={count:v,texture:G,size:new lt(F,U)},r.set(d,x),d.addEventListener("dispose",C)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)p.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let w=0;for(let y=0;y<h.length;y++)w+=h[y];const E=d.morphTargetsRelative?1:1-w;p.getUniforms().setValue(s,"morphTargetBaseInfluence",E),p.getUniforms().setValue(s,"morphTargetInfluences",h)}p.getUniforms().setValue(s,"morphTargetsTexture",x.texture,t),p.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}return{update:l}}function u1(s,e,t,r){let a=new WeakMap;function l(p){const h=r.render.frame,g=p.geometry,v=e.get(p,g);if(a.get(v)!==h&&(e.update(v),a.set(v,h)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),a.get(p)!==h&&(t.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,s.ARRAY_BUFFER),a.set(p,h))),p.isSkinnedMesh){const x=p.skeleton;a.get(x)!==h&&(x.update(),a.set(x,h))}return v}function u(){a=new WeakMap}function d(p){const h=p.target;h.removeEventListener("dispose",d),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:l,dispose:u}}const h0=new vn,vg=new c0(1,1),p0=new Kg,m0=new bx,g0=new s0,_g=[],xg=[],yg=new Float32Array(16),Sg=new Float32Array(9),Mg=new Float32Array(4);function go(s,e,t){const r=s[0];if(r<=0||r>0)return s;const a=e*t;let l=_g[a];if(l===void 0&&(l=new Float32Array(a),_g[a]=l),e!==0){r.toArray(l,0);for(let u=1,d=0;u!==e;++u)d+=t,s[u].toArray(l,d)}return l}function an(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function ln(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function xc(s,e){let t=xg[e];t===void 0&&(t=new Int32Array(e),xg[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function d1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function f1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;s.uniform2fv(this.addr,e),ln(t,e)}}function h1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;s.uniform3fv(this.addr,e),ln(t,e)}}function p1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;s.uniform4fv(this.addr,e),ln(t,e)}}function m1(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(an(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(an(t,r))return;Mg.set(r),s.uniformMatrix2fv(this.addr,!1,Mg),ln(t,r)}}function g1(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(an(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(an(t,r))return;Sg.set(r),s.uniformMatrix3fv(this.addr,!1,Sg),ln(t,r)}}function v1(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(an(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(an(t,r))return;yg.set(r),s.uniformMatrix4fv(this.addr,!1,yg),ln(t,r)}}function _1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function x1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;s.uniform2iv(this.addr,e),ln(t,e)}}function y1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;s.uniform3iv(this.addr,e),ln(t,e)}}function S1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;s.uniform4iv(this.addr,e),ln(t,e)}}function M1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function E1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;s.uniform2uiv(this.addr,e),ln(t,e)}}function w1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;s.uniform3uiv(this.addr,e),ln(t,e)}}function T1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;s.uniform4uiv(this.addr,e),ln(t,e)}}function A1(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a);let l;this.type===s.SAMPLER_2D_SHADOW?(vg.compareFunction=Yg,l=vg):l=h0,t.setTexture2D(e||l,a)}function R1(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture3D(e||m0,a)}function C1(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTextureCube(e||g0,a)}function b1(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture2DArray(e||p0,a)}function P1(s){switch(s){case 5126:return d1;case 35664:return f1;case 35665:return h1;case 35666:return p1;case 35674:return m1;case 35675:return g1;case 35676:return v1;case 5124:case 35670:return _1;case 35667:case 35671:return x1;case 35668:case 35672:return y1;case 35669:case 35673:return S1;case 5125:return M1;case 36294:return E1;case 36295:return w1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return R1;case 35680:case 36300:case 36308:case 36293:return C1;case 36289:case 36303:case 36311:case 36292:return b1}}function L1(s,e){s.uniform1fv(this.addr,e)}function D1(s,e){const t=go(e,this.size,2);s.uniform2fv(this.addr,t)}function I1(s,e){const t=go(e,this.size,3);s.uniform3fv(this.addr,t)}function N1(s,e){const t=go(e,this.size,4);s.uniform4fv(this.addr,t)}function U1(s,e){const t=go(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function F1(s,e){const t=go(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function O1(s,e){const t=go(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function k1(s,e){s.uniform1iv(this.addr,e)}function B1(s,e){s.uniform2iv(this.addr,e)}function z1(s,e){s.uniform3iv(this.addr,e)}function H1(s,e){s.uniform4iv(this.addr,e)}function V1(s,e){s.uniform1uiv(this.addr,e)}function G1(s,e){s.uniform2uiv(this.addr,e)}function W1(s,e){s.uniform3uiv(this.addr,e)}function j1(s,e){s.uniform4uiv(this.addr,e)}function X1(s,e,t){const r=this.cache,a=e.length,l=xc(t,a);an(r,l)||(s.uniform1iv(this.addr,l),ln(r,l));for(let u=0;u!==a;++u)t.setTexture2D(e[u]||h0,l[u])}function q1(s,e,t){const r=this.cache,a=e.length,l=xc(t,a);an(r,l)||(s.uniform1iv(this.addr,l),ln(r,l));for(let u=0;u!==a;++u)t.setTexture3D(e[u]||m0,l[u])}function Y1(s,e,t){const r=this.cache,a=e.length,l=xc(t,a);an(r,l)||(s.uniform1iv(this.addr,l),ln(r,l));for(let u=0;u!==a;++u)t.setTextureCube(e[u]||g0,l[u])}function $1(s,e,t){const r=this.cache,a=e.length,l=xc(t,a);an(r,l)||(s.uniform1iv(this.addr,l),ln(r,l));for(let u=0;u!==a;++u)t.setTexture2DArray(e[u]||p0,l[u])}function K1(s){switch(s){case 5126:return L1;case 35664:return D1;case 35665:return I1;case 35666:return N1;case 35674:return U1;case 35675:return F1;case 35676:return O1;case 5124:case 35670:return k1;case 35667:case 35671:return B1;case 35668:case 35672:return z1;case 35669:case 35673:return H1;case 5125:return V1;case 36294:return G1;case 36295:return W1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return X1;case 35679:case 36299:case 36307:return q1;case 35680:case 36300:case 36308:case 36293:return Y1;case 36289:case 36303:case 36311:case 36292:return $1}}class Z1{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=P1(t.type)}}class Q1{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=K1(t.type)}}class J1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const a=this.seq;for(let l=0,u=a.length;l!==u;++l){const d=a[l];d.setValue(e,t[d.id],r)}}}const Od=/(\w+)(\])?(\[|\.)?/g;function Eg(s,e){s.seq.push(e),s.map[e.id]=e}function eE(s,e,t){const r=s.name,a=r.length;for(Od.lastIndex=0;;){const l=Od.exec(r),u=Od.lastIndex;let d=l[1];const p=l[2]==="]",h=l[3];if(p&&(d=d|0),h===void 0||h==="["&&u+2===a){Eg(t,h===void 0?new Z1(d,s,e):new Q1(d,s,e));break}else{let v=t.map[d];v===void 0&&(v=new J1(d),Eg(t,v)),t=v}}}class sc{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<r;++a){const l=e.getActiveUniform(t,a),u=e.getUniformLocation(t,l.name);eE(l,u,this)}}setValue(e,t,r,a){const l=this.map[t];l!==void 0&&l.setValue(e,r,a)}setOptional(e,t,r){const a=t[r];a!==void 0&&this.setValue(e,r,a)}static upload(e,t,r,a){for(let l=0,u=t.length;l!==u;++l){const d=t[l],p=r[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,a)}}static seqWithValue(e,t){const r=[];for(let a=0,l=e.length;a!==l;++a){const u=e[a];u.id in t&&r.push(u)}return r}}function wg(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const tE=37297;let nE=0;function iE(s,e){const t=s.split(`
`),r=[],a=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=a;u<l;u++){const d=u+1;r.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return r.join(`
`)}const Tg=new ht;function rE(s){Tt._getMatrix(Tg,Tt.workingColorSpace,s);const e=`mat3( ${Tg.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(s)){case lc:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Ag(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),l=(s.getShaderInfoLog(e)||"").trim();if(r&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const d=parseInt(u[1]);return t.toUpperCase()+`

`+l+`

`+iE(s.getShaderSource(e),d)}else return l}function sE(s,e){const t=rE(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function oE(s,e){let t;switch(e){case V_:t="Linear";break;case G_:t="Reinhard";break;case W_:t="Cineon";break;case Bg:t="ACESFilmic";break;case X_:t="AgX";break;case q_:t="Neutral";break;case j_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ql=new V;function aE(){Tt.getLuminanceCoefficients(Ql);const s=Ql.x.toFixed(4),e=Ql.y.toFixed(4),t=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function cE(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function uE(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){const l=s.getActiveAttrib(e,a),u=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:d}}return t}function aa(s){return s!==""}function Rg(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Cg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Af(s){return s.replace(dE,hE)}const fE=new Map;function hE(s,e){let t=pt[e];if(t===void 0){const r=fE.get(e);if(r!==void 0)t=pt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Af(t)}const pE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bg(s){return s.replace(pE,mE)}function mE(s,e,t,r){let a="";for(let l=parseInt(e);l<parseInt(t);l++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function Pg(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function gE(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Og?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===kg?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===$i&&(e="SHADOWMAP_TYPE_VSM"),e}function vE(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case lo:case co:e="ENVMAP_TYPE_CUBE";break;case mc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _E(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===co&&(e="ENVMAP_MODE_REFRACTION"),e}function xE(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case pc:e="ENVMAP_BLENDING_MULTIPLY";break;case z_:e="ENVMAP_BLENDING_MIX";break;case H_:e="ENVMAP_BLENDING_ADD";break}return e}function yE(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function SE(s,e,t,r){const a=s.getContext(),l=t.defines;let u=t.vertexShader,d=t.fragmentShader;const p=gE(t),h=vE(t),g=_E(t),v=xE(t),x=yE(t),S=lE(t),w=cE(l),E=a.createProgram();let y,_,P=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(aa).join(`
`),y.length>0&&(y+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(aa).join(`
`),_.length>0&&(_+=`
`)):(y=[Pg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),_=[Pg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+g:"",t.envMap?"#define "+v:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Dr?"#define TONE_MAPPING":"",t.toneMapping!==Dr?pt.tonemapping_pars_fragment:"",t.toneMapping!==Dr?oE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,sE("linearToOutputTexel",t.outputColorSpace),aE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(aa).join(`
`)),u=Af(u),u=Rg(u,t),u=Cg(u,t),d=Af(d),d=Rg(d,t),d=Cg(d,t),u=bg(u),d=bg(d),t.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,y=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["#define varying in",t.glslVersion===Im?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Im?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const D=P+y+u,R=P+_+d,F=wg(a,a.VERTEX_SHADER,D),U=wg(a,a.FRAGMENT_SHADER,R);a.attachShader(E,F),a.attachShader(E,U),t.index0AttributeName!==void 0?a.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(E,0,"position"),a.linkProgram(E);function O(H){if(s.debug.checkShaderErrors){const $=a.getProgramInfoLog(E)||"",te=a.getShaderInfoLog(F)||"",ce=a.getShaderInfoLog(U)||"",ae=$.trim(),oe=te.trim(),he=ce.trim();let W=!0,ue=!0;if(a.getProgramParameter(E,a.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(a,E,F,U);else{const se=Ag(a,F,"vertex"),k=Ag(a,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(E,a.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+ae+`
`+se+`
`+k)}else ae!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ae):(oe===""||he==="")&&(ue=!1);ue&&(H.diagnostics={runnable:W,programLog:ae,vertexShader:{log:oe,prefix:y},fragmentShader:{log:he,prefix:_}})}a.deleteShader(F),a.deleteShader(U),G=new sc(a,E),b=uE(a,E)}let G;this.getUniforms=function(){return G===void 0&&O(this),G};let b;this.getAttributes=function(){return b===void 0&&O(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=a.getProgramParameter(E,tE)),C},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nE++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=F,this.fragmentShader=U,this}let ME=0;class EE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,a=this._getShaderStage(t),l=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(a)===!1&&(u.add(a),a.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new wE(e),t.set(e,r)),r}}class wE{constructor(e){this.id=ME++,this.code=e,this.usedTimes=0}}function TE(s,e,t,r,a,l,u){const d=new Qg,p=new EE,h=new Set,g=[],v=a.logarithmicDepthBuffer,x=a.vertexTextures;let S=a.precision;const w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(b){return h.add(b),b===0?"uv":`uv${b}`}function y(b,C,H,$,te){const ce=$.fog,ae=te.geometry,oe=b.isMeshStandardMaterial?$.environment:null,he=(b.isMeshStandardMaterial?t:e).get(b.envMap||oe),W=he&&he.mapping===mc?he.image.height:null,ue=w[b.type];b.precision!==null&&(S=a.getMaxPrecision(b.precision),S!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",S,"instead."));const se=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,k=se!==void 0?se.length:0;let re=0;ae.morphAttributes.position!==void 0&&(re=1),ae.morphAttributes.normal!==void 0&&(re=2),ae.morphAttributes.color!==void 0&&(re=3);let Fe,je,He,ee;if(ue){const yt=bi[ue];Fe=yt.vertexShader,je=yt.fragmentShader}else Fe=b.vertexShader,je=b.fragmentShader,p.update(b),He=p.getVertexShaderID(b),ee=p.getFragmentShaderID(b);const de=s.getRenderTarget(),Me=s.state.buffers.depth.getReversed(),Le=te.isInstancedMesh===!0,Ue=te.isBatchedMesh===!0,mt=!!b.map,nn=!!b.matcap,B=!!he,It=!!b.aoMap,dt=!!b.lightMap,nt=!!b.bumpMap,Ve=!!b.normalMap,Ot=!!b.displacementMap,Ge=!!b.emissiveMap,ct=!!b.metalnessMap,Vt=!!b.roughnessMap,Gt=b.anisotropy>0,I=b.clearcoat>0,T=b.dispersion>0,Z=b.iridescence>0,fe=b.sheen>0,ge=b.transmission>0,le=Gt&&!!b.anisotropyMap,$e=I&&!!b.clearcoatMap,Te=I&&!!b.clearcoatNormalMap,ke=I&&!!b.clearcoatRoughnessMap,Ke=Z&&!!b.iridescenceMap,Ee=Z&&!!b.iridescenceThicknessMap,Pe=fe&&!!b.sheenColorMap,it=fe&&!!b.sheenRoughnessMap,qe=!!b.specularMap,Re=!!b.specularColorMap,ft=!!b.specularIntensityMap,j=ge&&!!b.transmissionMap,ye=ge&&!!b.thicknessMap,Ae=!!b.gradientMap,De=!!b.alphaMap,xe=b.alphaTest>0,pe=!!b.alphaHash,We=!!b.extensions;let ut=Dr;b.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(ut=s.toneMapping);const bt={shaderID:ue,shaderType:b.type,shaderName:b.name,vertexShader:Fe,fragmentShader:je,defines:b.defines,customVertexShaderID:He,customFragmentShaderID:ee,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:S,batching:Ue,batchingColor:Ue&&te._colorsTexture!==null,instancing:Le,instancingColor:Le&&te.instanceColor!==null,instancingMorph:Le&&te.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:de===null?s.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:uo,alphaToCoverage:!!b.alphaToCoverage,map:mt,matcap:nn,envMap:B,envMapMode:B&&he.mapping,envMapCubeUVHeight:W,aoMap:It,lightMap:dt,bumpMap:nt,normalMap:Ve,displacementMap:x&&Ot,emissiveMap:Ge,normalMapObjectSpace:Ve&&b.normalMapType===Z_,normalMapTangentSpace:Ve&&b.normalMapType===gc,metalnessMap:ct,roughnessMap:Vt,anisotropy:Gt,anisotropyMap:le,clearcoat:I,clearcoatMap:$e,clearcoatNormalMap:Te,clearcoatRoughnessMap:ke,dispersion:T,iridescence:Z,iridescenceMap:Ke,iridescenceThicknessMap:Ee,sheen:fe,sheenColorMap:Pe,sheenRoughnessMap:it,specularMap:qe,specularColorMap:Re,specularIntensityMap:ft,transmission:ge,transmissionMap:j,thicknessMap:ye,gradientMap:Ae,opaque:b.transparent===!1&&b.blending===so&&b.alphaToCoverage===!1,alphaMap:De,alphaTest:xe,alphaHash:pe,combine:b.combine,mapUv:mt&&E(b.map.channel),aoMapUv:It&&E(b.aoMap.channel),lightMapUv:dt&&E(b.lightMap.channel),bumpMapUv:nt&&E(b.bumpMap.channel),normalMapUv:Ve&&E(b.normalMap.channel),displacementMapUv:Ot&&E(b.displacementMap.channel),emissiveMapUv:Ge&&E(b.emissiveMap.channel),metalnessMapUv:ct&&E(b.metalnessMap.channel),roughnessMapUv:Vt&&E(b.roughnessMap.channel),anisotropyMapUv:le&&E(b.anisotropyMap.channel),clearcoatMapUv:$e&&E(b.clearcoatMap.channel),clearcoatNormalMapUv:Te&&E(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&E(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ke&&E(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&E(b.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&E(b.sheenColorMap.channel),sheenRoughnessMapUv:it&&E(b.sheenRoughnessMap.channel),specularMapUv:qe&&E(b.specularMap.channel),specularColorMapUv:Re&&E(b.specularColorMap.channel),specularIntensityMapUv:ft&&E(b.specularIntensityMap.channel),transmissionMapUv:j&&E(b.transmissionMap.channel),thicknessMapUv:ye&&E(b.thicknessMap.channel),alphaMapUv:De&&E(b.alphaMap.channel),vertexTangents:!!ae.attributes.tangent&&(Ve||Gt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,pointsUvs:te.isPoints===!0&&!!ae.attributes.uv&&(mt||De),fog:!!ce,useFog:b.fog===!0,fogExp2:!!ce&&ce.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:Me,skinning:te.isSkinnedMesh===!0,morphTargets:ae.morphAttributes.position!==void 0,morphNormals:ae.morphAttributes.normal!==void 0,morphColors:ae.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:re,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&H.length>0,shadowMapType:s.shadowMap.type,toneMapping:ut,decodeVideoTexture:mt&&b.map.isVideoTexture===!0&&Tt.getTransfer(b.map.colorSpace)===Ut,decodeVideoTextureEmissive:Ge&&b.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(b.emissiveMap.colorSpace)===Ut,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ki,flipSided:b.side===Nn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:We&&b.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&b.extensions.multiDraw===!0||Ue)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return bt.vertexUv1s=h.has(1),bt.vertexUv2s=h.has(2),bt.vertexUv3s=h.has(3),h.clear(),bt}function _(b){const C=[];if(b.shaderID?C.push(b.shaderID):(C.push(b.customVertexShaderID),C.push(b.customFragmentShaderID)),b.defines!==void 0)for(const H in b.defines)C.push(H),C.push(b.defines[H]);return b.isRawShaderMaterial===!1&&(P(C,b),D(C,b),C.push(s.outputColorSpace)),C.push(b.customProgramCacheKey),C.join()}function P(b,C){b.push(C.precision),b.push(C.outputColorSpace),b.push(C.envMapMode),b.push(C.envMapCubeUVHeight),b.push(C.mapUv),b.push(C.alphaMapUv),b.push(C.lightMapUv),b.push(C.aoMapUv),b.push(C.bumpMapUv),b.push(C.normalMapUv),b.push(C.displacementMapUv),b.push(C.emissiveMapUv),b.push(C.metalnessMapUv),b.push(C.roughnessMapUv),b.push(C.anisotropyMapUv),b.push(C.clearcoatMapUv),b.push(C.clearcoatNormalMapUv),b.push(C.clearcoatRoughnessMapUv),b.push(C.iridescenceMapUv),b.push(C.iridescenceThicknessMapUv),b.push(C.sheenColorMapUv),b.push(C.sheenRoughnessMapUv),b.push(C.specularMapUv),b.push(C.specularColorMapUv),b.push(C.specularIntensityMapUv),b.push(C.transmissionMapUv),b.push(C.thicknessMapUv),b.push(C.combine),b.push(C.fogExp2),b.push(C.sizeAttenuation),b.push(C.morphTargetsCount),b.push(C.morphAttributeCount),b.push(C.numDirLights),b.push(C.numPointLights),b.push(C.numSpotLights),b.push(C.numSpotLightMaps),b.push(C.numHemiLights),b.push(C.numRectAreaLights),b.push(C.numDirLightShadows),b.push(C.numPointLightShadows),b.push(C.numSpotLightShadows),b.push(C.numSpotLightShadowsWithMaps),b.push(C.numLightProbes),b.push(C.shadowMapType),b.push(C.toneMapping),b.push(C.numClippingPlanes),b.push(C.numClipIntersection),b.push(C.depthPacking)}function D(b,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),C.gradientMap&&d.enable(22),b.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reversedDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),b.push(d.mask)}function R(b){const C=w[b.type];let H;if(C){const $=bi[C];H=Vx.clone($.uniforms)}else H=b.uniforms;return H}function F(b,C){let H;for(let $=0,te=g.length;$<te;$++){const ce=g[$];if(ce.cacheKey===C){H=ce,++H.usedTimes;break}}return H===void 0&&(H=new SE(s,C,b,l),g.push(H)),H}function U(b){if(--b.usedTimes===0){const C=g.indexOf(b);g[C]=g[g.length-1],g.pop(),b.destroy()}}function O(b){p.remove(b)}function G(){p.dispose()}return{getParameters:y,getProgramCacheKey:_,getUniforms:R,acquireProgram:F,releaseProgram:U,releaseShaderCache:O,programs:g,dispose:G}}function AE(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let d=s.get(u);return d===void 0&&(d={},s.set(u,d)),d}function r(u){s.delete(u)}function a(u,d,p){s.get(u)[d]=p}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:a,dispose:l}}function RE(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Lg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Dg(){const s=[];let e=0;const t=[],r=[],a=[];function l(){e=0,t.length=0,r.length=0,a.length=0}function u(v,x,S,w,E,y){let _=s[e];return _===void 0?(_={id:v.id,object:v,geometry:x,material:S,groupOrder:w,renderOrder:v.renderOrder,z:E,group:y},s[e]=_):(_.id=v.id,_.object=v,_.geometry=x,_.material=S,_.groupOrder=w,_.renderOrder=v.renderOrder,_.z=E,_.group=y),e++,_}function d(v,x,S,w,E,y){const _=u(v,x,S,w,E,y);S.transmission>0?r.push(_):S.transparent===!0?a.push(_):t.push(_)}function p(v,x,S,w,E,y){const _=u(v,x,S,w,E,y);S.transmission>0?r.unshift(_):S.transparent===!0?a.unshift(_):t.unshift(_)}function h(v,x){t.length>1&&t.sort(v||RE),r.length>1&&r.sort(x||Lg),a.length>1&&a.sort(x||Lg)}function g(){for(let v=e,x=s.length;v<x;v++){const S=s[v];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:r,transparent:a,init:l,push:d,unshift:p,finish:g,sort:h}}function CE(){let s=new WeakMap;function e(r,a){const l=s.get(r);let u;return l===void 0?(u=new Dg,s.set(r,[u])):a>=l.length?(u=new Dg,l.push(u)):u=l[a],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function bE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new at};break;case"SpotLight":t={position:new V,direction:new V,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new V,halfWidth:new V,halfHeight:new V};break}return s[e.id]=t,t}}}function PE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let LE=0;function DE(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function IE(s){const e=new bE,t=PE(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new V);const a=new V,l=new Rt,u=new Rt;function d(h){let g=0,v=0,x=0;for(let b=0;b<9;b++)r.probe[b].set(0,0,0);let S=0,w=0,E=0,y=0,_=0,P=0,D=0,R=0,F=0,U=0,O=0;h.sort(DE);for(let b=0,C=h.length;b<C;b++){const H=h[b],$=H.color,te=H.intensity,ce=H.distance,ae=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)g+=$.r*te,v+=$.g*te,x+=$.b*te;else if(H.isLightProbe){for(let oe=0;oe<9;oe++)r.probe[oe].addScaledVector(H.sh.coefficients[oe],te);O++}else if(H.isDirectionalLight){const oe=e.get(H);if(oe.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const he=H.shadow,W=t.get(H);W.shadowIntensity=he.intensity,W.shadowBias=he.bias,W.shadowNormalBias=he.normalBias,W.shadowRadius=he.radius,W.shadowMapSize=he.mapSize,r.directionalShadow[S]=W,r.directionalShadowMap[S]=ae,r.directionalShadowMatrix[S]=H.shadow.matrix,P++}r.directional[S]=oe,S++}else if(H.isSpotLight){const oe=e.get(H);oe.position.setFromMatrixPosition(H.matrixWorld),oe.color.copy($).multiplyScalar(te),oe.distance=ce,oe.coneCos=Math.cos(H.angle),oe.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),oe.decay=H.decay,r.spot[E]=oe;const he=H.shadow;if(H.map&&(r.spotLightMap[F]=H.map,F++,he.updateMatrices(H),H.castShadow&&U++),r.spotLightMatrix[E]=he.matrix,H.castShadow){const W=t.get(H);W.shadowIntensity=he.intensity,W.shadowBias=he.bias,W.shadowNormalBias=he.normalBias,W.shadowRadius=he.radius,W.shadowMapSize=he.mapSize,r.spotShadow[E]=W,r.spotShadowMap[E]=ae,R++}E++}else if(H.isRectAreaLight){const oe=e.get(H);oe.color.copy($).multiplyScalar(te),oe.halfWidth.set(H.width*.5,0,0),oe.halfHeight.set(0,H.height*.5,0),r.rectArea[y]=oe,y++}else if(H.isPointLight){const oe=e.get(H);if(oe.color.copy(H.color).multiplyScalar(H.intensity),oe.distance=H.distance,oe.decay=H.decay,H.castShadow){const he=H.shadow,W=t.get(H);W.shadowIntensity=he.intensity,W.shadowBias=he.bias,W.shadowNormalBias=he.normalBias,W.shadowRadius=he.radius,W.shadowMapSize=he.mapSize,W.shadowCameraNear=he.camera.near,W.shadowCameraFar=he.camera.far,r.pointShadow[w]=W,r.pointShadowMap[w]=ae,r.pointShadowMatrix[w]=H.shadow.matrix,D++}r.point[w]=oe,w++}else if(H.isHemisphereLight){const oe=e.get(H);oe.skyColor.copy(H.color).multiplyScalar(te),oe.groundColor.copy(H.groundColor).multiplyScalar(te),r.hemi[_]=oe,_++}}y>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=be.LTC_FLOAT_1,r.rectAreaLTC2=be.LTC_FLOAT_2):(r.rectAreaLTC1=be.LTC_HALF_1,r.rectAreaLTC2=be.LTC_HALF_2)),r.ambient[0]=g,r.ambient[1]=v,r.ambient[2]=x;const G=r.hash;(G.directionalLength!==S||G.pointLength!==w||G.spotLength!==E||G.rectAreaLength!==y||G.hemiLength!==_||G.numDirectionalShadows!==P||G.numPointShadows!==D||G.numSpotShadows!==R||G.numSpotMaps!==F||G.numLightProbes!==O)&&(r.directional.length=S,r.spot.length=E,r.rectArea.length=y,r.point.length=w,r.hemi.length=_,r.directionalShadow.length=P,r.directionalShadowMap.length=P,r.pointShadow.length=D,r.pointShadowMap.length=D,r.spotShadow.length=R,r.spotShadowMap.length=R,r.directionalShadowMatrix.length=P,r.pointShadowMatrix.length=D,r.spotLightMatrix.length=R+F-U,r.spotLightMap.length=F,r.numSpotLightShadowsWithMaps=U,r.numLightProbes=O,G.directionalLength=S,G.pointLength=w,G.spotLength=E,G.rectAreaLength=y,G.hemiLength=_,G.numDirectionalShadows=P,G.numPointShadows=D,G.numSpotShadows=R,G.numSpotMaps=F,G.numLightProbes=O,r.version=LE++)}function p(h,g){let v=0,x=0,S=0,w=0,E=0;const y=g.matrixWorldInverse;for(let _=0,P=h.length;_<P;_++){const D=h[_];if(D.isDirectionalLight){const R=r.directional[v];R.direction.setFromMatrixPosition(D.matrixWorld),a.setFromMatrixPosition(D.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(y),v++}else if(D.isSpotLight){const R=r.spot[S];R.position.setFromMatrixPosition(D.matrixWorld),R.position.applyMatrix4(y),R.direction.setFromMatrixPosition(D.matrixWorld),a.setFromMatrixPosition(D.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(y),S++}else if(D.isRectAreaLight){const R=r.rectArea[w];R.position.setFromMatrixPosition(D.matrixWorld),R.position.applyMatrix4(y),u.identity(),l.copy(D.matrixWorld),l.premultiply(y),u.extractRotation(l),R.halfWidth.set(D.width*.5,0,0),R.halfHeight.set(0,D.height*.5,0),R.halfWidth.applyMatrix4(u),R.halfHeight.applyMatrix4(u),w++}else if(D.isPointLight){const R=r.point[x];R.position.setFromMatrixPosition(D.matrixWorld),R.position.applyMatrix4(y),x++}else if(D.isHemisphereLight){const R=r.hemi[E];R.direction.setFromMatrixPosition(D.matrixWorld),R.direction.transformDirection(y),E++}}}return{setup:d,setupView:p,state:r}}function Ig(s){const e=new IE(s),t=[],r=[];function a(g){h.camera=g,t.length=0,r.length=0}function l(g){t.push(g)}function u(g){r.push(g)}function d(){e.setup(t)}function p(g){e.setupView(t,g)}const h={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:h,setupLights:d,setupLightsView:p,pushLight:l,pushShadow:u}}function NE(s){let e=new WeakMap;function t(a,l=0){const u=e.get(a);let d;return u===void 0?(d=new Ig(s),e.set(a,[d])):l>=u.length?(d=new Ig(s),u.push(d)):d=u[l],d}function r(){e=new WeakMap}return{get:t,dispose:r}}const UE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,FE=`uniform sampler2D shadow_pass;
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
}`;function OE(s,e,t){let r=new zf;const a=new lt,l=new lt,u=new Ft,d=new iy({depthPacking:K_}),p=new ry,h={},g=t.maxTextureSize,v={[Ir]:Nn,[Nn]:Ir,[Ki]:Ki},x=new Ji({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:UE,fragmentShader:FE}),S=x.clone();S.defines.HORIZONTAL_PASS=1;const w=new hn;w.setAttribute("position",new Jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new At(w,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Og;let _=this.type;this.render=function(U,O,G){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||U.length===0)return;const b=s.getRenderTarget(),C=s.getActiveCubeFace(),H=s.getActiveMipmapLevel(),$=s.state;$.setBlending(Lr),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const te=_!==$i&&this.type===$i,ce=_===$i&&this.type!==$i;for(let ae=0,oe=U.length;ae<oe;ae++){const he=U[ae],W=he.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;a.copy(W.mapSize);const ue=W.getFrameExtents();if(a.multiply(ue),l.copy(W.mapSize),(a.x>g||a.y>g)&&(a.x>g&&(l.x=Math.floor(g/ue.x),a.x=l.x*ue.x,W.mapSize.x=l.x),a.y>g&&(l.y=Math.floor(g/ue.y),a.y=l.y*ue.y,W.mapSize.y=l.y)),W.map===null||te===!0||ce===!0){const k=this.type!==$i?{minFilter:Qn,magFilter:Qn}:{};W.map!==null&&W.map.dispose(),W.map=new us(a.x,a.y,k),W.map.texture.name=he.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const se=W.getViewportCount();for(let k=0;k<se;k++){const re=W.getViewport(k);u.set(l.x*re.x,l.y*re.y,l.x*re.z,l.y*re.w),$.viewport(u),W.updateMatrices(he,k),r=W.getFrustum(),R(O,G,W.camera,he,this.type)}W.isPointLightShadow!==!0&&this.type===$i&&P(W,G),W.needsUpdate=!1}_=this.type,y.needsUpdate=!1,s.setRenderTarget(b,C,H)};function P(U,O){const G=e.update(E);x.defines.VSM_SAMPLES!==U.blurSamples&&(x.defines.VSM_SAMPLES=U.blurSamples,S.defines.VSM_SAMPLES=U.blurSamples,x.needsUpdate=!0,S.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new us(a.x,a.y)),x.uniforms.shadow_pass.value=U.map.texture,x.uniforms.resolution.value=U.mapSize,x.uniforms.radius.value=U.radius,s.setRenderTarget(U.mapPass),s.clear(),s.renderBufferDirect(O,null,G,x,E,null),S.uniforms.shadow_pass.value=U.mapPass.texture,S.uniforms.resolution.value=U.mapSize,S.uniforms.radius.value=U.radius,s.setRenderTarget(U.map),s.clear(),s.renderBufferDirect(O,null,G,S,E,null)}function D(U,O,G,b){let C=null;const H=G.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(H!==void 0)C=H;else if(C=G.isPointLight===!0?p:d,s.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const $=C.uuid,te=O.uuid;let ce=h[$];ce===void 0&&(ce={},h[$]=ce);let ae=ce[te];ae===void 0&&(ae=C.clone(),ce[te]=ae,O.addEventListener("dispose",F)),C=ae}if(C.visible=O.visible,C.wireframe=O.wireframe,b===$i?C.side=O.shadowSide!==null?O.shadowSide:O.side:C.side=O.shadowSide!==null?O.shadowSide:v[O.side],C.alphaMap=O.alphaMap,C.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,C.map=O.map,C.clipShadows=O.clipShadows,C.clippingPlanes=O.clippingPlanes,C.clipIntersection=O.clipIntersection,C.displacementMap=O.displacementMap,C.displacementScale=O.displacementScale,C.displacementBias=O.displacementBias,C.wireframeLinewidth=O.wireframeLinewidth,C.linewidth=O.linewidth,G.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const $=s.properties.get(C);$.light=G}return C}function R(U,O,G,b,C){if(U.visible===!1)return;if(U.layers.test(O.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&C===$i)&&(!U.frustumCulled||r.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,U.matrixWorld);const te=e.update(U),ce=U.material;if(Array.isArray(ce)){const ae=te.groups;for(let oe=0,he=ae.length;oe<he;oe++){const W=ae[oe],ue=ce[W.materialIndex];if(ue&&ue.visible){const se=D(U,ue,b,C);U.onBeforeShadow(s,U,O,G,te,se,W),s.renderBufferDirect(G,null,te,se,U,W),U.onAfterShadow(s,U,O,G,te,se,W)}}}else if(ce.visible){const ae=D(U,ce,b,C);U.onBeforeShadow(s,U,O,G,te,ae,null),s.renderBufferDirect(G,null,te,ae,U,null),U.onAfterShadow(s,U,O,G,te,ae,null)}}const $=U.children;for(let te=0,ce=$.length;te<ce;te++)R($[te],O,G,b,C)}function F(U){U.target.removeEventListener("dispose",F);for(const G in h){const b=h[G],C=U.target.uuid;C in b&&(b[C].dispose(),delete b[C])}}}const kE={[zd]:Hd,[Vd]:jd,[Gd]:Xd,[ao]:Wd,[Hd]:zd,[jd]:Vd,[Xd]:Gd,[Wd]:ao};function BE(s,e){function t(){let j=!1;const ye=new Ft;let Ae=null;const De=new Ft(0,0,0,0);return{setMask:function(xe){Ae!==xe&&!j&&(s.colorMask(xe,xe,xe,xe),Ae=xe)},setLocked:function(xe){j=xe},setClear:function(xe,pe,We,ut,bt){bt===!0&&(xe*=ut,pe*=ut,We*=ut),ye.set(xe,pe,We,ut),De.equals(ye)===!1&&(s.clearColor(xe,pe,We,ut),De.copy(ye))},reset:function(){j=!1,Ae=null,De.set(-1,0,0,0)}}}function r(){let j=!1,ye=!1,Ae=null,De=null,xe=null;return{setReversed:function(pe){if(ye!==pe){const We=e.get("EXT_clip_control");pe?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),ye=pe;const ut=xe;xe=null,this.setClear(ut)}},getReversed:function(){return ye},setTest:function(pe){pe?de(s.DEPTH_TEST):Me(s.DEPTH_TEST)},setMask:function(pe){Ae!==pe&&!j&&(s.depthMask(pe),Ae=pe)},setFunc:function(pe){if(ye&&(pe=kE[pe]),De!==pe){switch(pe){case zd:s.depthFunc(s.NEVER);break;case Hd:s.depthFunc(s.ALWAYS);break;case Vd:s.depthFunc(s.LESS);break;case ao:s.depthFunc(s.LEQUAL);break;case Gd:s.depthFunc(s.EQUAL);break;case Wd:s.depthFunc(s.GEQUAL);break;case jd:s.depthFunc(s.GREATER);break;case Xd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}De=pe}},setLocked:function(pe){j=pe},setClear:function(pe){xe!==pe&&(ye&&(pe=1-pe),s.clearDepth(pe),xe=pe)},reset:function(){j=!1,Ae=null,De=null,xe=null,ye=!1}}}function a(){let j=!1,ye=null,Ae=null,De=null,xe=null,pe=null,We=null,ut=null,bt=null;return{setTest:function(yt){j||(yt?de(s.STENCIL_TEST):Me(s.STENCIL_TEST))},setMask:function(yt){ye!==yt&&!j&&(s.stencilMask(yt),ye=yt)},setFunc:function(yt,ti,_n){(Ae!==yt||De!==ti||xe!==_n)&&(s.stencilFunc(yt,ti,_n),Ae=yt,De=ti,xe=_n)},setOp:function(yt,ti,_n){(pe!==yt||We!==ti||ut!==_n)&&(s.stencilOp(yt,ti,_n),pe=yt,We=ti,ut=_n)},setLocked:function(yt){j=yt},setClear:function(yt){bt!==yt&&(s.clearStencil(yt),bt=yt)},reset:function(){j=!1,ye=null,Ae=null,De=null,xe=null,pe=null,We=null,ut=null,bt=null}}}const l=new t,u=new r,d=new a,p=new WeakMap,h=new WeakMap;let g={},v={},x=new WeakMap,S=[],w=null,E=!1,y=null,_=null,P=null,D=null,R=null,F=null,U=null,O=new at(0,0,0),G=0,b=!1,C=null,H=null,$=null,te=null,ce=null;const ae=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let oe=!1,he=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(W)[1]),oe=he>=1):W.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),oe=he>=2);let ue=null,se={};const k=s.getParameter(s.SCISSOR_BOX),re=s.getParameter(s.VIEWPORT),Fe=new Ft().fromArray(k),je=new Ft().fromArray(re);function He(j,ye,Ae,De){const xe=new Uint8Array(4),pe=s.createTexture();s.bindTexture(j,pe),s.texParameteri(j,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(j,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let We=0;We<Ae;We++)j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?s.texImage3D(ye,0,s.RGBA,1,1,De,0,s.RGBA,s.UNSIGNED_BYTE,xe):s.texImage2D(ye+We,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,xe);return pe}const ee={};ee[s.TEXTURE_2D]=He(s.TEXTURE_2D,s.TEXTURE_2D,1),ee[s.TEXTURE_CUBE_MAP]=He(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[s.TEXTURE_2D_ARRAY]=He(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ee[s.TEXTURE_3D]=He(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),d.setClear(0),de(s.DEPTH_TEST),u.setFunc(ao),nt(!1),Ve(Cm),de(s.CULL_FACE),It(Lr);function de(j){g[j]!==!0&&(s.enable(j),g[j]=!0)}function Me(j){g[j]!==!1&&(s.disable(j),g[j]=!1)}function Le(j,ye){return v[j]!==ye?(s.bindFramebuffer(j,ye),v[j]=ye,j===s.DRAW_FRAMEBUFFER&&(v[s.FRAMEBUFFER]=ye),j===s.FRAMEBUFFER&&(v[s.DRAW_FRAMEBUFFER]=ye),!0):!1}function Ue(j,ye){let Ae=S,De=!1;if(j){Ae=x.get(ye),Ae===void 0&&(Ae=[],x.set(ye,Ae));const xe=j.textures;if(Ae.length!==xe.length||Ae[0]!==s.COLOR_ATTACHMENT0){for(let pe=0,We=xe.length;pe<We;pe++)Ae[pe]=s.COLOR_ATTACHMENT0+pe;Ae.length=xe.length,De=!0}}else Ae[0]!==s.BACK&&(Ae[0]=s.BACK,De=!0);De&&s.drawBuffers(Ae)}function mt(j){return w!==j?(s.useProgram(j),w=j,!0):!1}const nn={[rs]:s.FUNC_ADD,[E_]:s.FUNC_SUBTRACT,[w_]:s.FUNC_REVERSE_SUBTRACT};nn[T_]=s.MIN,nn[A_]=s.MAX;const B={[R_]:s.ZERO,[C_]:s.ONE,[b_]:s.SRC_COLOR,[kd]:s.SRC_ALPHA,[U_]:s.SRC_ALPHA_SATURATE,[I_]:s.DST_COLOR,[L_]:s.DST_ALPHA,[P_]:s.ONE_MINUS_SRC_COLOR,[Bd]:s.ONE_MINUS_SRC_ALPHA,[N_]:s.ONE_MINUS_DST_COLOR,[D_]:s.ONE_MINUS_DST_ALPHA,[F_]:s.CONSTANT_COLOR,[O_]:s.ONE_MINUS_CONSTANT_COLOR,[k_]:s.CONSTANT_ALPHA,[B_]:s.ONE_MINUS_CONSTANT_ALPHA};function It(j,ye,Ae,De,xe,pe,We,ut,bt,yt){if(j===Lr){E===!0&&(Me(s.BLEND),E=!1);return}if(E===!1&&(de(s.BLEND),E=!0),j!==M_){if(j!==y||yt!==b){if((_!==rs||R!==rs)&&(s.blendEquation(s.FUNC_ADD),_=rs,R=rs),yt)switch(j){case so:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case bm:s.blendFunc(s.ONE,s.ONE);break;case Pm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Lm:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case so:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case bm:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Pm:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lm:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}P=null,D=null,F=null,U=null,O.set(0,0,0),G=0,y=j,b=yt}return}xe=xe||ye,pe=pe||Ae,We=We||De,(ye!==_||xe!==R)&&(s.blendEquationSeparate(nn[ye],nn[xe]),_=ye,R=xe),(Ae!==P||De!==D||pe!==F||We!==U)&&(s.blendFuncSeparate(B[Ae],B[De],B[pe],B[We]),P=Ae,D=De,F=pe,U=We),(ut.equals(O)===!1||bt!==G)&&(s.blendColor(ut.r,ut.g,ut.b,bt),O.copy(ut),G=bt),y=j,b=!1}function dt(j,ye){j.side===Ki?Me(s.CULL_FACE):de(s.CULL_FACE);let Ae=j.side===Nn;ye&&(Ae=!Ae),nt(Ae),j.blending===so&&j.transparent===!1?It(Lr):It(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),u.setFunc(j.depthFunc),u.setTest(j.depthTest),u.setMask(j.depthWrite),l.setMask(j.colorWrite);const De=j.stencilWrite;d.setTest(De),De&&(d.setMask(j.stencilWriteMask),d.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),d.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Ge(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?de(s.SAMPLE_ALPHA_TO_COVERAGE):Me(s.SAMPLE_ALPHA_TO_COVERAGE)}function nt(j){C!==j&&(j?s.frontFace(s.CW):s.frontFace(s.CCW),C=j)}function Ve(j){j!==y_?(de(s.CULL_FACE),j!==H&&(j===Cm?s.cullFace(s.BACK):j===S_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Me(s.CULL_FACE),H=j}function Ot(j){j!==$&&(oe&&s.lineWidth(j),$=j)}function Ge(j,ye,Ae){j?(de(s.POLYGON_OFFSET_FILL),(te!==ye||ce!==Ae)&&(s.polygonOffset(ye,Ae),te=ye,ce=Ae)):Me(s.POLYGON_OFFSET_FILL)}function ct(j){j?de(s.SCISSOR_TEST):Me(s.SCISSOR_TEST)}function Vt(j){j===void 0&&(j=s.TEXTURE0+ae-1),ue!==j&&(s.activeTexture(j),ue=j)}function Gt(j,ye,Ae){Ae===void 0&&(ue===null?Ae=s.TEXTURE0+ae-1:Ae=ue);let De=se[Ae];De===void 0&&(De={type:void 0,texture:void 0},se[Ae]=De),(De.type!==j||De.texture!==ye)&&(ue!==Ae&&(s.activeTexture(Ae),ue=Ae),s.bindTexture(j,ye||ee[j]),De.type=j,De.texture=ye)}function I(){const j=se[ue];j!==void 0&&j.type!==void 0&&(s.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function T(){try{s.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Z(){try{s.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function fe(){try{s.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ge(){try{s.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function le(){try{s.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function $e(){try{s.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Te(){try{s.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ke(){try{s.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ke(){try{s.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ee(){try{s.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Pe(j){Fe.equals(j)===!1&&(s.scissor(j.x,j.y,j.z,j.w),Fe.copy(j))}function it(j){je.equals(j)===!1&&(s.viewport(j.x,j.y,j.z,j.w),je.copy(j))}function qe(j,ye){let Ae=h.get(ye);Ae===void 0&&(Ae=new WeakMap,h.set(ye,Ae));let De=Ae.get(j);De===void 0&&(De=s.getUniformBlockIndex(ye,j.name),Ae.set(j,De))}function Re(j,ye){const De=h.get(ye).get(j);p.get(ye)!==De&&(s.uniformBlockBinding(ye,De,j.__bindingPointIndex),p.set(ye,De))}function ft(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),g={},ue=null,se={},v={},x=new WeakMap,S=[],w=null,E=!1,y=null,_=null,P=null,D=null,R=null,F=null,U=null,O=new at(0,0,0),G=0,b=!1,C=null,H=null,$=null,te=null,ce=null,Fe.set(0,0,s.canvas.width,s.canvas.height),je.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),d.reset()}return{buffers:{color:l,depth:u,stencil:d},enable:de,disable:Me,bindFramebuffer:Le,drawBuffers:Ue,useProgram:mt,setBlending:It,setMaterial:dt,setFlipSided:nt,setCullFace:Ve,setLineWidth:Ot,setPolygonOffset:Ge,setScissorTest:ct,activeTexture:Vt,bindTexture:Gt,unbindTexture:I,compressedTexImage2D:T,compressedTexImage3D:Z,texImage2D:Ke,texImage3D:Ee,updateUBOMapping:qe,uniformBlockBinding:Re,texStorage2D:Te,texStorage3D:ke,texSubImage2D:fe,texSubImage3D:ge,compressedTexSubImage2D:le,compressedTexSubImage3D:$e,scissor:Pe,viewport:it,reset:ft}}function zE(s,e,t,r,a,l,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new lt,g=new WeakMap;let v;const x=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(I,T){return S?new OffscreenCanvas(I,T):uc("canvas")}function E(I,T,Z){let fe=1;const ge=Gt(I);if((ge.width>Z||ge.height>Z)&&(fe=Z/Math.max(ge.width,ge.height)),fe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const le=Math.floor(fe*ge.width),$e=Math.floor(fe*ge.height);v===void 0&&(v=w(le,$e));const Te=T?w(le,$e):v;return Te.width=le,Te.height=$e,Te.getContext("2d").drawImage(I,0,0,le,$e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+le+"x"+$e+")."),Te}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),I;return I}function y(I){return I.generateMipmaps}function _(I){s.generateMipmap(I)}function P(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function D(I,T,Z,fe,ge=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let le=T;if(T===s.RED&&(Z===s.FLOAT&&(le=s.R32F),Z===s.HALF_FLOAT&&(le=s.R16F),Z===s.UNSIGNED_BYTE&&(le=s.R8)),T===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(le=s.R8UI),Z===s.UNSIGNED_SHORT&&(le=s.R16UI),Z===s.UNSIGNED_INT&&(le=s.R32UI),Z===s.BYTE&&(le=s.R8I),Z===s.SHORT&&(le=s.R16I),Z===s.INT&&(le=s.R32I)),T===s.RG&&(Z===s.FLOAT&&(le=s.RG32F),Z===s.HALF_FLOAT&&(le=s.RG16F),Z===s.UNSIGNED_BYTE&&(le=s.RG8)),T===s.RG_INTEGER&&(Z===s.UNSIGNED_BYTE&&(le=s.RG8UI),Z===s.UNSIGNED_SHORT&&(le=s.RG16UI),Z===s.UNSIGNED_INT&&(le=s.RG32UI),Z===s.BYTE&&(le=s.RG8I),Z===s.SHORT&&(le=s.RG16I),Z===s.INT&&(le=s.RG32I)),T===s.RGB_INTEGER&&(Z===s.UNSIGNED_BYTE&&(le=s.RGB8UI),Z===s.UNSIGNED_SHORT&&(le=s.RGB16UI),Z===s.UNSIGNED_INT&&(le=s.RGB32UI),Z===s.BYTE&&(le=s.RGB8I),Z===s.SHORT&&(le=s.RGB16I),Z===s.INT&&(le=s.RGB32I)),T===s.RGBA_INTEGER&&(Z===s.UNSIGNED_BYTE&&(le=s.RGBA8UI),Z===s.UNSIGNED_SHORT&&(le=s.RGBA16UI),Z===s.UNSIGNED_INT&&(le=s.RGBA32UI),Z===s.BYTE&&(le=s.RGBA8I),Z===s.SHORT&&(le=s.RGBA16I),Z===s.INT&&(le=s.RGBA32I)),T===s.RGB&&(Z===s.UNSIGNED_INT_5_9_9_9_REV&&(le=s.RGB9_E5),Z===s.UNSIGNED_INT_10F_11F_11F_REV&&(le=s.R11F_G11F_B10F)),T===s.RGBA){const $e=ge?lc:Tt.getTransfer(fe);Z===s.FLOAT&&(le=s.RGBA32F),Z===s.HALF_FLOAT&&(le=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(le=$e===Ut?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT_4_4_4_4&&(le=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(le=s.RGB5_A1)}return(le===s.R16F||le===s.R32F||le===s.RG16F||le===s.RG32F||le===s.RGBA16F||le===s.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function R(I,T){let Z;return I?T===null||T===cs||T===fa?Z=s.DEPTH24_STENCIL8:T===Li?Z=s.DEPTH32F_STENCIL8:T===da&&(Z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===cs||T===fa?Z=s.DEPTH_COMPONENT24:T===Li?Z=s.DEPTH_COMPONENT32F:T===da&&(Z=s.DEPTH_COMPONENT16),Z}function F(I,T){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==Qn&&I.minFilter!==Pi?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function U(I){const T=I.target;T.removeEventListener("dispose",U),G(T),T.isVideoTexture&&g.delete(T)}function O(I){const T=I.target;T.removeEventListener("dispose",O),C(T)}function G(I){const T=r.get(I);if(T.__webglInit===void 0)return;const Z=I.source,fe=x.get(Z);if(fe){const ge=fe[T.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&b(I),Object.keys(fe).length===0&&x.delete(Z)}r.remove(I)}function b(I){const T=r.get(I);s.deleteTexture(T.__webglTexture);const Z=I.source,fe=x.get(Z);delete fe[T.__cacheKey],u.memory.textures--}function C(I){const T=r.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),r.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(T.__webglFramebuffer[fe]))for(let ge=0;ge<T.__webglFramebuffer[fe].length;ge++)s.deleteFramebuffer(T.__webglFramebuffer[fe][ge]);else s.deleteFramebuffer(T.__webglFramebuffer[fe]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[fe])}else{if(Array.isArray(T.__webglFramebuffer))for(let fe=0;fe<T.__webglFramebuffer.length;fe++)s.deleteFramebuffer(T.__webglFramebuffer[fe]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let fe=0;fe<T.__webglColorRenderbuffer.length;fe++)T.__webglColorRenderbuffer[fe]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[fe]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Z=I.textures;for(let fe=0,ge=Z.length;fe<ge;fe++){const le=r.get(Z[fe]);le.__webglTexture&&(s.deleteTexture(le.__webglTexture),u.memory.textures--),r.remove(Z[fe])}r.remove(I)}let H=0;function $(){H=0}function te(){const I=H;return I>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+a.maxTextures),H+=1,I}function ce(I){const T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function ae(I,T){const Z=r.get(I);if(I.isVideoTexture&&ct(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Z.__version!==I.version){const fe=I.image;if(fe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(Z,I,T);return}}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+T)}function oe(I,T){const Z=r.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){ee(Z,I,T);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+T)}function he(I,T){const Z=r.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){ee(Z,I,T);return}t.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+T)}function W(I,T){const Z=r.get(I);if(I.version>0&&Z.__version!==I.version){de(Z,I,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+T)}const ue={[ac]:s.REPEAT,[os]:s.CLAMP_TO_EDGE,[$d]:s.MIRRORED_REPEAT},se={[Qn]:s.NEAREST,[Y_]:s.NEAREST_MIPMAP_NEAREST,[Al]:s.NEAREST_MIPMAP_LINEAR,[Pi]:s.LINEAR,[rd]:s.LINEAR_MIPMAP_NEAREST,[as]:s.LINEAR_MIPMAP_LINEAR},k={[Q_]:s.NEVER,[rx]:s.ALWAYS,[J_]:s.LESS,[Yg]:s.LEQUAL,[ex]:s.EQUAL,[ix]:s.GEQUAL,[tx]:s.GREATER,[nx]:s.NOTEQUAL};function re(I,T){if(T.type===Li&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Pi||T.magFilter===rd||T.magFilter===Al||T.magFilter===as||T.minFilter===Pi||T.minFilter===rd||T.minFilter===Al||T.minFilter===as)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,ue[T.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,ue[T.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,ue[T.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,se[T.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,se[T.minFilter]),T.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,k[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Qn||T.minFilter!==Al&&T.minFilter!==as||T.type===Li&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,a.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function Fe(I,T){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",U));const fe=T.source;let ge=x.get(fe);ge===void 0&&(ge={},x.set(fe,ge));const le=ce(T);if(le!==I.__cacheKey){ge[le]===void 0&&(ge[le]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,Z=!0),ge[le].usedTimes++;const $e=ge[I.__cacheKey];$e!==void 0&&(ge[I.__cacheKey].usedTimes--,$e.usedTimes===0&&b(T)),I.__cacheKey=le,I.__webglTexture=ge[le].texture}return Z}function je(I,T,Z){return Math.floor(Math.floor(I/Z)/T)}function He(I,T,Z,fe){const le=I.updateRanges;if(le.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,Z,fe,T.data);else{le.sort((Ee,Pe)=>Ee.start-Pe.start);let $e=0;for(let Ee=1;Ee<le.length;Ee++){const Pe=le[$e],it=le[Ee],qe=Pe.start+Pe.count,Re=je(it.start,T.width,4),ft=je(Pe.start,T.width,4);it.start<=qe+1&&Re===ft&&je(it.start+it.count-1,T.width,4)===Re?Pe.count=Math.max(Pe.count,it.start+it.count-Pe.start):(++$e,le[$e]=it)}le.length=$e+1;const Te=s.getParameter(s.UNPACK_ROW_LENGTH),ke=s.getParameter(s.UNPACK_SKIP_PIXELS),Ke=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Ee=0,Pe=le.length;Ee<Pe;Ee++){const it=le[Ee],qe=Math.floor(it.start/4),Re=Math.ceil(it.count/4),ft=qe%T.width,j=Math.floor(qe/T.width),ye=Re,Ae=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,ft),s.pixelStorei(s.UNPACK_SKIP_ROWS,j),t.texSubImage2D(s.TEXTURE_2D,0,ft,j,ye,Ae,Z,fe,T.data)}I.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Te),s.pixelStorei(s.UNPACK_SKIP_PIXELS,ke),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ke)}}function ee(I,T,Z){let fe=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(fe=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(fe=s.TEXTURE_3D);const ge=Fe(I,T),le=T.source;t.bindTexture(fe,I.__webglTexture,s.TEXTURE0+Z);const $e=r.get(le);if(le.version!==$e.__version||ge===!0){t.activeTexture(s.TEXTURE0+Z);const Te=Tt.getPrimaries(Tt.workingColorSpace),ke=T.colorSpace===br?null:Tt.getPrimaries(T.colorSpace),Ke=T.colorSpace===br||Te===ke?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let Ee=E(T.image,!1,a.maxTextureSize);Ee=Vt(T,Ee);const Pe=l.convert(T.format,T.colorSpace),it=l.convert(T.type);let qe=D(T.internalFormat,Pe,it,T.colorSpace,T.isVideoTexture);re(fe,T);let Re;const ft=T.mipmaps,j=T.isVideoTexture!==!0,ye=$e.__version===void 0||ge===!0,Ae=le.dataReady,De=F(T,Ee);if(T.isDepthTexture)qe=R(T.format===pa,T.type),ye&&(j?t.texStorage2D(s.TEXTURE_2D,1,qe,Ee.width,Ee.height):t.texImage2D(s.TEXTURE_2D,0,qe,Ee.width,Ee.height,0,Pe,it,null));else if(T.isDataTexture)if(ft.length>0){j&&ye&&t.texStorage2D(s.TEXTURE_2D,De,qe,ft[0].width,ft[0].height);for(let xe=0,pe=ft.length;xe<pe;xe++)Re=ft[xe],j?Ae&&t.texSubImage2D(s.TEXTURE_2D,xe,0,0,Re.width,Re.height,Pe,it,Re.data):t.texImage2D(s.TEXTURE_2D,xe,qe,Re.width,Re.height,0,Pe,it,Re.data);T.generateMipmaps=!1}else j?(ye&&t.texStorage2D(s.TEXTURE_2D,De,qe,Ee.width,Ee.height),Ae&&He(T,Ee,Pe,it)):t.texImage2D(s.TEXTURE_2D,0,qe,Ee.width,Ee.height,0,Pe,it,Ee.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){j&&ye&&t.texStorage3D(s.TEXTURE_2D_ARRAY,De,qe,ft[0].width,ft[0].height,Ee.depth);for(let xe=0,pe=ft.length;xe<pe;xe++)if(Re=ft[xe],T.format!==Mi)if(Pe!==null)if(j){if(Ae)if(T.layerUpdates.size>0){const We=cg(Re.width,Re.height,T.format,T.type);for(const ut of T.layerUpdates){const bt=Re.data.subarray(ut*We/Re.data.BYTES_PER_ELEMENT,(ut+1)*We/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,xe,0,0,ut,Re.width,Re.height,1,Pe,bt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,xe,0,0,0,Re.width,Re.height,Ee.depth,Pe,Re.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,xe,qe,Re.width,Re.height,Ee.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?Ae&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,xe,0,0,0,Re.width,Re.height,Ee.depth,Pe,it,Re.data):t.texImage3D(s.TEXTURE_2D_ARRAY,xe,qe,Re.width,Re.height,Ee.depth,0,Pe,it,Re.data)}else{j&&ye&&t.texStorage2D(s.TEXTURE_2D,De,qe,ft[0].width,ft[0].height);for(let xe=0,pe=ft.length;xe<pe;xe++)Re=ft[xe],T.format!==Mi?Pe!==null?j?Ae&&t.compressedTexSubImage2D(s.TEXTURE_2D,xe,0,0,Re.width,Re.height,Pe,Re.data):t.compressedTexImage2D(s.TEXTURE_2D,xe,qe,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?Ae&&t.texSubImage2D(s.TEXTURE_2D,xe,0,0,Re.width,Re.height,Pe,it,Re.data):t.texImage2D(s.TEXTURE_2D,xe,qe,Re.width,Re.height,0,Pe,it,Re.data)}else if(T.isDataArrayTexture)if(j){if(ye&&t.texStorage3D(s.TEXTURE_2D_ARRAY,De,qe,Ee.width,Ee.height,Ee.depth),Ae)if(T.layerUpdates.size>0){const xe=cg(Ee.width,Ee.height,T.format,T.type);for(const pe of T.layerUpdates){const We=Ee.data.subarray(pe*xe/Ee.data.BYTES_PER_ELEMENT,(pe+1)*xe/Ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,pe,Ee.width,Ee.height,1,Pe,it,We)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,Pe,it,Ee.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,qe,Ee.width,Ee.height,Ee.depth,0,Pe,it,Ee.data);else if(T.isData3DTexture)j?(ye&&t.texStorage3D(s.TEXTURE_3D,De,qe,Ee.width,Ee.height,Ee.depth),Ae&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,Pe,it,Ee.data)):t.texImage3D(s.TEXTURE_3D,0,qe,Ee.width,Ee.height,Ee.depth,0,Pe,it,Ee.data);else if(T.isFramebufferTexture){if(ye)if(j)t.texStorage2D(s.TEXTURE_2D,De,qe,Ee.width,Ee.height);else{let xe=Ee.width,pe=Ee.height;for(let We=0;We<De;We++)t.texImage2D(s.TEXTURE_2D,We,qe,xe,pe,0,Pe,it,null),xe>>=1,pe>>=1}}else if(ft.length>0){if(j&&ye){const xe=Gt(ft[0]);t.texStorage2D(s.TEXTURE_2D,De,qe,xe.width,xe.height)}for(let xe=0,pe=ft.length;xe<pe;xe++)Re=ft[xe],j?Ae&&t.texSubImage2D(s.TEXTURE_2D,xe,0,0,Pe,it,Re):t.texImage2D(s.TEXTURE_2D,xe,qe,Pe,it,Re);T.generateMipmaps=!1}else if(j){if(ye){const xe=Gt(Ee);t.texStorage2D(s.TEXTURE_2D,De,qe,xe.width,xe.height)}Ae&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Pe,it,Ee)}else t.texImage2D(s.TEXTURE_2D,0,qe,Pe,it,Ee);y(T)&&_(fe),$e.__version=le.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function de(I,T,Z){if(T.image.length!==6)return;const fe=Fe(I,T),ge=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+Z);const le=r.get(ge);if(ge.version!==le.__version||fe===!0){t.activeTexture(s.TEXTURE0+Z);const $e=Tt.getPrimaries(Tt.workingColorSpace),Te=T.colorSpace===br?null:Tt.getPrimaries(T.colorSpace),ke=T.colorSpace===br||$e===Te?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);const Ke=T.isCompressedTexture||T.image[0].isCompressedTexture,Ee=T.image[0]&&T.image[0].isDataTexture,Pe=[];for(let pe=0;pe<6;pe++)!Ke&&!Ee?Pe[pe]=E(T.image[pe],!0,a.maxCubemapSize):Pe[pe]=Ee?T.image[pe].image:T.image[pe],Pe[pe]=Vt(T,Pe[pe]);const it=Pe[0],qe=l.convert(T.format,T.colorSpace),Re=l.convert(T.type),ft=D(T.internalFormat,qe,Re,T.colorSpace),j=T.isVideoTexture!==!0,ye=le.__version===void 0||fe===!0,Ae=ge.dataReady;let De=F(T,it);re(s.TEXTURE_CUBE_MAP,T);let xe;if(Ke){j&&ye&&t.texStorage2D(s.TEXTURE_CUBE_MAP,De,ft,it.width,it.height);for(let pe=0;pe<6;pe++){xe=Pe[pe].mipmaps;for(let We=0;We<xe.length;We++){const ut=xe[We];T.format!==Mi?qe!==null?j?Ae&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We,0,0,ut.width,ut.height,qe,ut.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We,ft,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We,0,0,ut.width,ut.height,qe,Re,ut.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We,ft,ut.width,ut.height,0,qe,Re,ut.data)}}}else{if(xe=T.mipmaps,j&&ye){xe.length>0&&De++;const pe=Gt(Pe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,De,ft,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(Ee){j?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Pe[pe].width,Pe[pe].height,qe,Re,Pe[pe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ft,Pe[pe].width,Pe[pe].height,0,qe,Re,Pe[pe].data);for(let We=0;We<xe.length;We++){const bt=xe[We].image[pe].image;j?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We+1,0,0,bt.width,bt.height,qe,Re,bt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We+1,ft,bt.width,bt.height,0,qe,Re,bt.data)}}else{j?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,qe,Re,Pe[pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ft,qe,Re,Pe[pe]);for(let We=0;We<xe.length;We++){const ut=xe[We];j?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We+1,0,0,qe,Re,ut.image[pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We+1,ft,qe,Re,ut.image[pe])}}}y(T)&&_(s.TEXTURE_CUBE_MAP),le.__version=ge.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Me(I,T,Z,fe,ge,le){const $e=l.convert(Z.format,Z.colorSpace),Te=l.convert(Z.type),ke=D(Z.internalFormat,$e,Te,Z.colorSpace),Ke=r.get(T),Ee=r.get(Z);if(Ee.__renderTarget=T,!Ke.__hasExternalTextures){const Pe=Math.max(1,T.width>>le),it=Math.max(1,T.height>>le);ge===s.TEXTURE_3D||ge===s.TEXTURE_2D_ARRAY?t.texImage3D(ge,le,ke,Pe,it,T.depth,0,$e,Te,null):t.texImage2D(ge,le,ke,Pe,it,0,$e,Te,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),Ge(T)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,fe,ge,Ee.__webglTexture,0,Ot(T)):(ge===s.TEXTURE_2D||ge>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,fe,ge,Ee.__webglTexture,le),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Le(I,T,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,I),T.depthBuffer){const fe=T.depthTexture,ge=fe&&fe.isDepthTexture?fe.type:null,le=R(T.stencilBuffer,ge),$e=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=Ot(T);Ge(T)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te,le,T.width,T.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te,le,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,le,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,$e,s.RENDERBUFFER,I)}else{const fe=T.textures;for(let ge=0;ge<fe.length;ge++){const le=fe[ge],$e=l.convert(le.format,le.colorSpace),Te=l.convert(le.type),ke=D(le.internalFormat,$e,Te,le.colorSpace),Ke=Ot(T);Z&&Ge(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ke,ke,T.width,T.height):Ge(T)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ke,ke,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ke,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ue(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const fe=r.get(T.depthTexture);fe.__renderTarget=T,(!fe.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ae(T.depthTexture,0);const ge=fe.__webglTexture,le=Ot(T);if(T.depthTexture.format===ha)Ge(T)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ge,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ge,0);else if(T.depthTexture.format===pa)Ge(T)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ge,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function mt(I){const T=r.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){const fe=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),fe){const ge=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,fe.removeEventListener("dispose",ge)};fe.addEventListener("dispose",ge),T.__depthDisposeCallback=ge}T.__boundDepthTexture=fe}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");const fe=I.texture.mipmaps;fe&&fe.length>0?Ue(T.__webglFramebuffer[0],I):Ue(T.__webglFramebuffer,I)}else if(Z){T.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[fe]),T.__webglDepthbuffer[fe]===void 0)T.__webglDepthbuffer[fe]=s.createRenderbuffer(),Le(T.__webglDepthbuffer[fe],I,!1);else{const ge=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer[fe];s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,le)}}else{const fe=I.texture.mipmaps;if(fe&&fe.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Le(T.__webglDepthbuffer,I,!1);else{const ge=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,le)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function nn(I,T,Z){const fe=r.get(I);T!==void 0&&Me(fe.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&mt(I)}function B(I){const T=I.texture,Z=r.get(I),fe=r.get(T);I.addEventListener("dispose",O);const ge=I.textures,le=I.isWebGLCubeRenderTarget===!0,$e=ge.length>1;if($e||(fe.__webglTexture===void 0&&(fe.__webglTexture=s.createTexture()),fe.__version=T.version,u.memory.textures++),le){Z.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer[Te]=[];for(let ke=0;ke<T.mipmaps.length;ke++)Z.__webglFramebuffer[Te][ke]=s.createFramebuffer()}else Z.__webglFramebuffer[Te]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Te=0;Te<T.mipmaps.length;Te++)Z.__webglFramebuffer[Te]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if($e)for(let Te=0,ke=ge.length;Te<ke;Te++){const Ke=r.get(ge[Te]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=s.createTexture(),u.memory.textures++)}if(I.samples>0&&Ge(I)===!1){Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Te=0;Te<ge.length;Te++){const ke=ge[Te];Z.__webglColorRenderbuffer[Te]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[Te]);const Ke=l.convert(ke.format,ke.colorSpace),Ee=l.convert(ke.type),Pe=D(ke.internalFormat,Ke,Ee,ke.colorSpace,I.isXRRenderTarget===!0),it=Ot(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,it,Pe,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,Z.__webglColorRenderbuffer[Te])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),Le(Z.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(le){t.bindTexture(s.TEXTURE_CUBE_MAP,fe.__webglTexture),re(s.TEXTURE_CUBE_MAP,T);for(let Te=0;Te<6;Te++)if(T.mipmaps&&T.mipmaps.length>0)for(let ke=0;ke<T.mipmaps.length;ke++)Me(Z.__webglFramebuffer[Te][ke],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ke);else Me(Z.__webglFramebuffer[Te],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);y(T)&&_(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if($e){for(let Te=0,ke=ge.length;Te<ke;Te++){const Ke=ge[Te],Ee=r.get(Ke);let Pe=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Pe=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Pe,Ee.__webglTexture),re(Pe,Ke),Me(Z.__webglFramebuffer,I,Ke,s.COLOR_ATTACHMENT0+Te,Pe,0),y(Ke)&&_(Pe)}t.unbindTexture()}else{let Te=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Te=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Te,fe.__webglTexture),re(Te,T),T.mipmaps&&T.mipmaps.length>0)for(let ke=0;ke<T.mipmaps.length;ke++)Me(Z.__webglFramebuffer[ke],I,T,s.COLOR_ATTACHMENT0,Te,ke);else Me(Z.__webglFramebuffer,I,T,s.COLOR_ATTACHMENT0,Te,0);y(T)&&_(Te),t.unbindTexture()}I.depthBuffer&&mt(I)}function It(I){const T=I.textures;for(let Z=0,fe=T.length;Z<fe;Z++){const ge=T[Z];if(y(ge)){const le=P(I),$e=r.get(ge).__webglTexture;t.bindTexture(le,$e),_(le),t.unbindTexture()}}}const dt=[],nt=[];function Ve(I){if(I.samples>0){if(Ge(I)===!1){const T=I.textures,Z=I.width,fe=I.height;let ge=s.COLOR_BUFFER_BIT;const le=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$e=r.get(I),Te=T.length>1;if(Te)for(let Ke=0;Ke<T.length;Ke++)t.bindFramebuffer(s.FRAMEBUFFER,$e.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ke,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,$e.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ke,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,$e.__webglMultisampledFramebuffer);const ke=I.texture.mipmaps;ke&&ke.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,$e.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let Ke=0;Ke<T.length;Ke++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ge|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ge|=s.STENCIL_BUFFER_BIT)),Te){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,$e.__webglColorRenderbuffer[Ke]);const Ee=r.get(T[Ke]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ee,0)}s.blitFramebuffer(0,0,Z,fe,0,0,Z,fe,ge,s.NEAREST),p===!0&&(dt.length=0,nt.length=0,dt.push(s.COLOR_ATTACHMENT0+Ke),I.depthBuffer&&I.resolveDepthBuffer===!1&&(dt.push(le),nt.push(le),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,nt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,dt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Te)for(let Ke=0;Ke<T.length;Ke++){t.bindFramebuffer(s.FRAMEBUFFER,$e.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ke,s.RENDERBUFFER,$e.__webglColorRenderbuffer[Ke]);const Ee=r.get(T[Ke]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,$e.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ke,s.TEXTURE_2D,Ee,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,$e.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&p){const T=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Ot(I){return Math.min(a.maxSamples,I.samples)}function Ge(I){const T=r.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ct(I){const T=u.render.frame;g.get(I)!==T&&(g.set(I,T),I.update())}function Vt(I,T){const Z=I.colorSpace,fe=I.format,ge=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Z!==uo&&Z!==br&&(Tt.getTransfer(Z)===Ut?(fe!==Mi||ge!==Ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),T}function Gt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=te,this.resetTextureUnits=$,this.setTexture2D=ae,this.setTexture2DArray=oe,this.setTexture3D=he,this.setTextureCube=W,this.rebindTextures=nn,this.setupRenderTarget=B,this.updateRenderTargetMipmap=It,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=Ge}function HE(s,e){function t(r,a=br){let l;const u=Tt.getTransfer(a);if(r===Ii)return s.UNSIGNED_BYTE;if(r===Lf)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Df)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Gg)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===Wg)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===Hg)return s.BYTE;if(r===Vg)return s.SHORT;if(r===da)return s.UNSIGNED_SHORT;if(r===Pf)return s.INT;if(r===cs)return s.UNSIGNED_INT;if(r===Li)return s.FLOAT;if(r===ga)return s.HALF_FLOAT;if(r===jg)return s.ALPHA;if(r===Xg)return s.RGB;if(r===Mi)return s.RGBA;if(r===ha)return s.DEPTH_COMPONENT;if(r===pa)return s.DEPTH_STENCIL;if(r===If)return s.RED;if(r===Nf)return s.RED_INTEGER;if(r===qg)return s.RG;if(r===Uf)return s.RG_INTEGER;if(r===Ff)return s.RGBA_INTEGER;if(r===tc||r===nc||r===ic||r===rc)if(u===Ut)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===tc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===nc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ic)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===rc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===tc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===nc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ic)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===rc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Kd||r===Zd||r===Qd||r===Jd)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Kd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Zd)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Qd)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Jd)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ef||r===tf||r===nf)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===ef||r===tf)return u===Ut?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===nf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===rf||r===sf||r===of||r===af||r===lf||r===cf||r===uf||r===df||r===ff||r===hf||r===pf||r===mf||r===gf||r===vf)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===rf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===sf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===of)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===af)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===lf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===cf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===uf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===df)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ff)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===hf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===pf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===mf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===gf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===vf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===_f||r===xf||r===yf)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===_f)return u===Ut?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===xf)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===yf)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Sf||r===Mf||r===Ef||r===wf)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Sf)return l.COMPRESSED_RED_RGTC1_EXT;if(r===Mf)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ef)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===wf)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===fa?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const VE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GE=`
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

}`;class WE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new u0(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Ji({vertexShader:VE,fragmentShader:GE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new ls(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jE extends po{constructor(e,t){super();const r=this;let a=null,l=1,u=null,d="local-floor",p=1,h=null,g=null,v=null,x=null,S=null,w=null;const E=typeof XRWebGLBinding<"u",y=new WE,_={},P=t.getContextAttributes();let D=null,R=null;const F=[],U=[],O=new lt;let G=null;const b=new Vn;b.viewport=new Ft;const C=new Vn;C.viewport=new Ft;const H=[b,C],$=new fy;let te=null,ce=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let de=F[ee];return de===void 0&&(de=new Td,F[ee]=de),de.getTargetRaySpace()},this.getControllerGrip=function(ee){let de=F[ee];return de===void 0&&(de=new Td,F[ee]=de),de.getGripSpace()},this.getHand=function(ee){let de=F[ee];return de===void 0&&(de=new Td,F[ee]=de),de.getHandSpace()};function ae(ee){const de=U.indexOf(ee.inputSource);if(de===-1)return;const Me=F[de];Me!==void 0&&(Me.update(ee.inputSource,ee.frame,h||u),Me.dispatchEvent({type:ee.type,data:ee.inputSource}))}function oe(){a.removeEventListener("select",ae),a.removeEventListener("selectstart",ae),a.removeEventListener("selectend",ae),a.removeEventListener("squeeze",ae),a.removeEventListener("squeezestart",ae),a.removeEventListener("squeezeend",ae),a.removeEventListener("end",oe),a.removeEventListener("inputsourceschange",he);for(let ee=0;ee<F.length;ee++){const de=U[ee];de!==null&&(U[ee]=null,F[ee].disconnect(de))}te=null,ce=null,y.reset();for(const ee in _)delete _[ee];e.setRenderTarget(D),S=null,x=null,v=null,a=null,R=null,He.stop(),r.isPresenting=!1,e.setPixelRatio(G),e.setSize(O.width,O.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){l=ee,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){d=ee,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||u},this.setReferenceSpace=function(ee){h=ee},this.getBaseLayer=function(){return x!==null?x:S},this.getBinding=function(){return v===null&&E&&(v=new XRWebGLBinding(a,t)),v},this.getFrame=function(){return w},this.getSession=function(){return a},this.setSession=async function(ee){if(a=ee,a!==null){if(D=e.getRenderTarget(),a.addEventListener("select",ae),a.addEventListener("selectstart",ae),a.addEventListener("selectend",ae),a.addEventListener("squeeze",ae),a.addEventListener("squeezestart",ae),a.addEventListener("squeezeend",ae),a.addEventListener("end",oe),a.addEventListener("inputsourceschange",he),P.xrCompatible!==!0&&await t.makeXRCompatible(),G=e.getPixelRatio(),e.getSize(O),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Le=null,Ue=null;P.depth&&(Ue=P.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=P.stencil?pa:ha,Le=P.stencil?fa:cs);const mt={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:l};v=this.getBinding(),x=v.createProjectionLayer(mt),a.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),R=new us(x.textureWidth,x.textureHeight,{format:Mi,type:Ii,depthTexture:new c0(x.textureWidth,x.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:P.stencil,colorSpace:e.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const Me={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:l};S=new XRWebGLLayer(a,t,Me),a.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),R=new us(S.framebufferWidth,S.framebufferHeight,{format:Mi,type:Ii,colorSpace:e.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(p),h=null,u=await a.requestReferenceSpace(d),He.setContext(a),He.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function he(ee){for(let de=0;de<ee.removed.length;de++){const Me=ee.removed[de],Le=U.indexOf(Me);Le>=0&&(U[Le]=null,F[Le].disconnect(Me))}for(let de=0;de<ee.added.length;de++){const Me=ee.added[de];let Le=U.indexOf(Me);if(Le===-1){for(let mt=0;mt<F.length;mt++)if(mt>=U.length){U.push(Me),Le=mt;break}else if(U[mt]===null){U[mt]=Me,Le=mt;break}if(Le===-1)break}const Ue=F[Le];Ue&&Ue.connect(Me)}}const W=new V,ue=new V;function se(ee,de,Me){W.setFromMatrixPosition(de.matrixWorld),ue.setFromMatrixPosition(Me.matrixWorld);const Le=W.distanceTo(ue),Ue=de.projectionMatrix.elements,mt=Me.projectionMatrix.elements,nn=Ue[14]/(Ue[10]-1),B=Ue[14]/(Ue[10]+1),It=(Ue[9]+1)/Ue[5],dt=(Ue[9]-1)/Ue[5],nt=(Ue[8]-1)/Ue[0],Ve=(mt[8]+1)/mt[0],Ot=nn*nt,Ge=nn*Ve,ct=Le/(-nt+Ve),Vt=ct*-nt;if(de.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(Vt),ee.translateZ(ct),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),Ue[10]===-1)ee.projectionMatrix.copy(de.projectionMatrix),ee.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{const Gt=nn+ct,I=B+ct,T=Ot-Vt,Z=Ge+(Le-Vt),fe=It*B/I*Gt,ge=dt*B/I*Gt;ee.projectionMatrix.makePerspective(T,Z,fe,ge,Gt,I),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function k(ee,de){de===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(de.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(a===null)return;let de=ee.near,Me=ee.far;y.texture!==null&&(y.depthNear>0&&(de=y.depthNear),y.depthFar>0&&(Me=y.depthFar)),$.near=C.near=b.near=de,$.far=C.far=b.far=Me,(te!==$.near||ce!==$.far)&&(a.updateRenderState({depthNear:$.near,depthFar:$.far}),te=$.near,ce=$.far),$.layers.mask=ee.layers.mask|6,b.layers.mask=$.layers.mask&3,C.layers.mask=$.layers.mask&5;const Le=ee.parent,Ue=$.cameras;k($,Le);for(let mt=0;mt<Ue.length;mt++)k(Ue[mt],Le);Ue.length===2?se($,b,C):$.projectionMatrix.copy(b.projectionMatrix),re(ee,$,Le)};function re(ee,de,Me){Me===null?ee.matrix.copy(de.matrixWorld):(ee.matrix.copy(Me.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(de.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(de.projectionMatrix),ee.projectionMatrixInverse.copy(de.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=fo*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(x===null&&S===null))return p},this.setFoveation=function(ee){p=ee,x!==null&&(x.fixedFoveation=ee),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=ee)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh($)},this.getCameraTexture=function(ee){return _[ee]};let Fe=null;function je(ee,de){if(g=de.getViewerPose(h||u),w=de,g!==null){const Me=g.views;S!==null&&(e.setRenderTargetFramebuffer(R,S.framebuffer),e.setRenderTarget(R));let Le=!1;Me.length!==$.cameras.length&&($.cameras.length=0,Le=!0);for(let B=0;B<Me.length;B++){const It=Me[B];let dt=null;if(S!==null)dt=S.getViewport(It);else{const Ve=v.getViewSubImage(x,It);dt=Ve.viewport,B===0&&(e.setRenderTargetTextures(R,Ve.colorTexture,Ve.depthStencilTexture),e.setRenderTarget(R))}let nt=H[B];nt===void 0&&(nt=new Vn,nt.layers.enable(B),nt.viewport=new Ft,H[B]=nt),nt.matrix.fromArray(It.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(It.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(dt.x,dt.y,dt.width,dt.height),B===0&&($.matrix.copy(nt.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),Le===!0&&$.cameras.push(nt)}const Ue=a.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&E){v=r.getBinding();const B=v.getDepthInformation(Me[0]);B&&B.isValid&&B.texture&&y.init(B,a.renderState)}if(Ue&&Ue.includes("camera-access")&&E){e.state.unbindTexture(),v=r.getBinding();for(let B=0;B<Me.length;B++){const It=Me[B].camera;if(It){let dt=_[It];dt||(dt=new u0,_[It]=dt);const nt=v.getCameraImage(It);dt.sourceTexture=nt}}}}for(let Me=0;Me<F.length;Me++){const Le=U[Me],Ue=F[Me];Le!==null&&Ue!==void 0&&Ue.update(Le,de,h||u)}Fe&&Fe(ee,de),de.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:de}),w=null}const He=new f0;He.setAnimationLoop(je),this.setAnimationLoop=function(ee){Fe=ee},this.dispose=function(){}}}const es=new ei,XE=new Rt;function qE(s,e){function t(y,_){y.matrixAutoUpdate===!0&&y.updateMatrix(),_.value.copy(y.matrix)}function r(y,_){_.color.getRGB(y.fogColor.value,i0(s)),_.isFog?(y.fogNear.value=_.near,y.fogFar.value=_.far):_.isFogExp2&&(y.fogDensity.value=_.density)}function a(y,_,P,D,R){_.isMeshBasicMaterial||_.isMeshLambertMaterial?l(y,_):_.isMeshToonMaterial?(l(y,_),v(y,_)):_.isMeshPhongMaterial?(l(y,_),g(y,_)):_.isMeshStandardMaterial?(l(y,_),x(y,_),_.isMeshPhysicalMaterial&&S(y,_,R)):_.isMeshMatcapMaterial?(l(y,_),w(y,_)):_.isMeshDepthMaterial?l(y,_):_.isMeshDistanceMaterial?(l(y,_),E(y,_)):_.isMeshNormalMaterial?l(y,_):_.isLineBasicMaterial?(u(y,_),_.isLineDashedMaterial&&d(y,_)):_.isPointsMaterial?p(y,_,P,D):_.isSpriteMaterial?h(y,_):_.isShadowMaterial?(y.color.value.copy(_.color),y.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function l(y,_){y.opacity.value=_.opacity,_.color&&y.diffuse.value.copy(_.color),_.emissive&&y.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(y.map.value=_.map,t(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,t(_.alphaMap,y.alphaMapTransform)),_.bumpMap&&(y.bumpMap.value=_.bumpMap,t(_.bumpMap,y.bumpMapTransform),y.bumpScale.value=_.bumpScale,_.side===Nn&&(y.bumpScale.value*=-1)),_.normalMap&&(y.normalMap.value=_.normalMap,t(_.normalMap,y.normalMapTransform),y.normalScale.value.copy(_.normalScale),_.side===Nn&&y.normalScale.value.negate()),_.displacementMap&&(y.displacementMap.value=_.displacementMap,t(_.displacementMap,y.displacementMapTransform),y.displacementScale.value=_.displacementScale,y.displacementBias.value=_.displacementBias),_.emissiveMap&&(y.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,y.emissiveMapTransform)),_.specularMap&&(y.specularMap.value=_.specularMap,t(_.specularMap,y.specularMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest);const P=e.get(_),D=P.envMap,R=P.envMapRotation;D&&(y.envMap.value=D,es.copy(R),es.x*=-1,es.y*=-1,es.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),y.envMapRotation.value.setFromMatrix4(XE.makeRotationFromEuler(es)),y.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=_.reflectivity,y.ior.value=_.ior,y.refractionRatio.value=_.refractionRatio),_.lightMap&&(y.lightMap.value=_.lightMap,y.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,y.lightMapTransform)),_.aoMap&&(y.aoMap.value=_.aoMap,y.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,y.aoMapTransform))}function u(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,_.map&&(y.map.value=_.map,t(_.map,y.mapTransform))}function d(y,_){y.dashSize.value=_.dashSize,y.totalSize.value=_.dashSize+_.gapSize,y.scale.value=_.scale}function p(y,_,P,D){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.size.value=_.size*P,y.scale.value=D*.5,_.map&&(y.map.value=_.map,t(_.map,y.uvTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,t(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function h(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.rotation.value=_.rotation,_.map&&(y.map.value=_.map,t(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,t(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function g(y,_){y.specular.value.copy(_.specular),y.shininess.value=Math.max(_.shininess,1e-4)}function v(y,_){_.gradientMap&&(y.gradientMap.value=_.gradientMap)}function x(y,_){y.metalness.value=_.metalness,_.metalnessMap&&(y.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,y.metalnessMapTransform)),y.roughness.value=_.roughness,_.roughnessMap&&(y.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,y.roughnessMapTransform)),_.envMap&&(y.envMapIntensity.value=_.envMapIntensity)}function S(y,_,P){y.ior.value=_.ior,_.sheen>0&&(y.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),y.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(y.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,y.sheenColorMapTransform)),_.sheenRoughnessMap&&(y.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,y.sheenRoughnessMapTransform))),_.clearcoat>0&&(y.clearcoat.value=_.clearcoat,y.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(y.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,y.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(y.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Nn&&y.clearcoatNormalScale.value.negate())),_.dispersion>0&&(y.dispersion.value=_.dispersion),_.iridescence>0&&(y.iridescence.value=_.iridescence,y.iridescenceIOR.value=_.iridescenceIOR,y.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(y.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,y.iridescenceMapTransform)),_.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),_.transmission>0&&(y.transmission.value=_.transmission,y.transmissionSamplerMap.value=P.texture,y.transmissionSamplerSize.value.set(P.width,P.height),_.transmissionMap&&(y.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,y.transmissionMapTransform)),y.thickness.value=_.thickness,_.thicknessMap&&(y.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=_.attenuationDistance,y.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(y.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(y.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=_.specularIntensity,y.specularColor.value.copy(_.specularColor),_.specularColorMap&&(y.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,y.specularColorMapTransform)),_.specularIntensityMap&&(y.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,y.specularIntensityMapTransform))}function w(y,_){_.matcap&&(y.matcap.value=_.matcap)}function E(y,_){const P=e.get(_).light;y.referencePosition.value.setFromMatrixPosition(P.matrixWorld),y.nearDistance.value=P.shadow.camera.near,y.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function YE(s,e,t,r){let a={},l={},u=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function p(P,D){const R=D.program;r.uniformBlockBinding(P,R)}function h(P,D){let R=a[P.id];R===void 0&&(w(P),R=g(P),a[P.id]=R,P.addEventListener("dispose",y));const F=D.program;r.updateUBOMapping(P,F);const U=e.render.frame;l[P.id]!==U&&(x(P),l[P.id]=U)}function g(P){const D=v();P.__bindingPointIndex=D;const R=s.createBuffer(),F=P.__size,U=P.usage;return s.bindBuffer(s.UNIFORM_BUFFER,R),s.bufferData(s.UNIFORM_BUFFER,F,U),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,D,R),R}function v(){for(let P=0;P<d;P++)if(u.indexOf(P)===-1)return u.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(P){const D=a[P.id],R=P.uniforms,F=P.__cache;s.bindBuffer(s.UNIFORM_BUFFER,D);for(let U=0,O=R.length;U<O;U++){const G=Array.isArray(R[U])?R[U]:[R[U]];for(let b=0,C=G.length;b<C;b++){const H=G[b];if(S(H,U,b,F)===!0){const $=H.__offset,te=Array.isArray(H.value)?H.value:[H.value];let ce=0;for(let ae=0;ae<te.length;ae++){const oe=te[ae],he=E(oe);typeof oe=="number"||typeof oe=="boolean"?(H.__data[0]=oe,s.bufferSubData(s.UNIFORM_BUFFER,$+ce,H.__data)):oe.isMatrix3?(H.__data[0]=oe.elements[0],H.__data[1]=oe.elements[1],H.__data[2]=oe.elements[2],H.__data[3]=0,H.__data[4]=oe.elements[3],H.__data[5]=oe.elements[4],H.__data[6]=oe.elements[5],H.__data[7]=0,H.__data[8]=oe.elements[6],H.__data[9]=oe.elements[7],H.__data[10]=oe.elements[8],H.__data[11]=0):(oe.toArray(H.__data,ce),ce+=he.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,$,H.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function S(P,D,R,F){const U=P.value,O=D+"_"+R;if(F[O]===void 0)return typeof U=="number"||typeof U=="boolean"?F[O]=U:F[O]=U.clone(),!0;{const G=F[O];if(typeof U=="number"||typeof U=="boolean"){if(G!==U)return F[O]=U,!0}else if(G.equals(U)===!1)return G.copy(U),!0}return!1}function w(P){const D=P.uniforms;let R=0;const F=16;for(let O=0,G=D.length;O<G;O++){const b=Array.isArray(D[O])?D[O]:[D[O]];for(let C=0,H=b.length;C<H;C++){const $=b[C],te=Array.isArray($.value)?$.value:[$.value];for(let ce=0,ae=te.length;ce<ae;ce++){const oe=te[ce],he=E(oe),W=R%F,ue=W%he.boundary,se=W+ue;R+=ue,se!==0&&F-se<he.storage&&(R+=F-se),$.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=R,R+=he.storage}}}const U=R%F;return U>0&&(R+=F-U),P.__size=R,P.__cache={},this}function E(P){const D={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(D.boundary=4,D.storage=4):P.isVector2?(D.boundary=8,D.storage=8):P.isVector3||P.isColor?(D.boundary=16,D.storage=12):P.isVector4?(D.boundary=16,D.storage=16):P.isMatrix3?(D.boundary=48,D.storage=48):P.isMatrix4?(D.boundary=64,D.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),D}function y(P){const D=P.target;D.removeEventListener("dispose",y);const R=u.indexOf(D.__bindingPointIndex);u.splice(R,1),s.deleteBuffer(a[D.id]),delete a[D.id],delete l[D.id]}function _(){for(const P in a)s.deleteBuffer(a[P]);u=[],a={},l={}}return{bind:p,update:h,dispose:_}}class $E{constructor(e={}){const{canvas:t=Mx(),context:r=null,depth:a=!0,stencil:l=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:h=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let S;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=r.getContextAttributes().alpha}else S=u;const w=new Uint32Array(4),E=new Int32Array(4);let y=null,_=null;const P=[],D=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let F=!1;this._outputColorSpace=Hn;let U=0,O=0,G=null,b=-1,C=null;const H=new Ft,$=new Ft;let te=null;const ce=new at(0);let ae=0,oe=t.width,he=t.height,W=1,ue=null,se=null;const k=new Ft(0,0,oe,he),re=new Ft(0,0,oe,he);let Fe=!1;const je=new zf;let He=!1,ee=!1;const de=new Rt,Me=new V,Le=new Ft,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let mt=!1;function nn(){return G===null?W:1}let B=r;function It(A,Y){return t.getContext(A,Y)}try{const A={alpha:!0,depth:a,stencil:l,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:h,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${bf}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",xe,!1),B===null){const Y="webgl2";if(B=It(Y,A),B===null)throw It(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let dt,nt,Ve,Ot,Ge,ct,Vt,Gt,I,T,Z,fe,ge,le,$e,Te,ke,Ke,Ee,Pe,it,qe,Re,ft;function j(){dt=new s1(B),dt.init(),qe=new HE(B,dt),nt=new QM(B,dt,e,qe),Ve=new BE(B,dt),nt.reversedDepthBuffer&&x&&Ve.buffers.depth.setReversed(!0),Ot=new l1(B),Ge=new AE,ct=new zE(B,dt,Ve,Ge,nt,qe,Ot),Vt=new e1(R),Gt=new r1(R),I=new py(B),Re=new KM(B,I),T=new o1(B,I,Ot,Re),Z=new u1(B,T,I,Ot),Ee=new c1(B,nt,ct),Te=new JM(Ge),fe=new TE(R,Vt,Gt,dt,nt,Re,Te),ge=new qE(R,Ge),le=new CE,$e=new NE(dt),Ke=new $M(R,Vt,Gt,Ve,Z,S,p),ke=new OE(R,Z,nt),ft=new YE(B,Ot,nt,Ve),Pe=new ZM(B,dt,Ot),it=new a1(B,dt,Ot),Ot.programs=fe.programs,R.capabilities=nt,R.extensions=dt,R.properties=Ge,R.renderLists=le,R.shadowMap=ke,R.state=Ve,R.info=Ot}j();const ye=new jE(R,B);this.xr=ye,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const A=dt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=dt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(A){A!==void 0&&(W=A,this.setSize(oe,he,!1))},this.getSize=function(A){return A.set(oe,he)},this.setSize=function(A,Y,ne=!0){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}oe=A,he=Y,t.width=Math.floor(A*W),t.height=Math.floor(Y*W),ne===!0&&(t.style.width=A+"px",t.style.height=Y+"px"),this.setViewport(0,0,A,Y)},this.getDrawingBufferSize=function(A){return A.set(oe*W,he*W).floor()},this.setDrawingBufferSize=function(A,Y,ne){oe=A,he=Y,W=ne,t.width=Math.floor(A*ne),t.height=Math.floor(Y*ne),this.setViewport(0,0,A,Y)},this.getCurrentViewport=function(A){return A.copy(H)},this.getViewport=function(A){return A.copy(k)},this.setViewport=function(A,Y,ne,ie){A.isVector4?k.set(A.x,A.y,A.z,A.w):k.set(A,Y,ne,ie),Ve.viewport(H.copy(k).multiplyScalar(W).round())},this.getScissor=function(A){return A.copy(re)},this.setScissor=function(A,Y,ne,ie){A.isVector4?re.set(A.x,A.y,A.z,A.w):re.set(A,Y,ne,ie),Ve.scissor($.copy(re).multiplyScalar(W).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(A){Ve.setScissorTest(Fe=A)},this.setOpaqueSort=function(A){ue=A},this.setTransparentSort=function(A){se=A},this.getClearColor=function(A){return A.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor(...arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha(...arguments)},this.clear=function(A=!0,Y=!0,ne=!0){let ie=0;if(A){let q=!1;if(G!==null){const Se=G.texture.format;q=Se===Ff||Se===Uf||Se===Nf}if(q){const Se=G.texture.type,Ce=Se===Ii||Se===cs||Se===da||Se===fa||Se===Lf||Se===Df,Be=Ke.getClearColor(),Ie=Ke.getClearAlpha(),tt=Be.r,rt=Be.g,Ze=Be.b;Ce?(w[0]=tt,w[1]=rt,w[2]=Ze,w[3]=Ie,B.clearBufferuiv(B.COLOR,0,w)):(E[0]=tt,E[1]=rt,E[2]=Ze,E[3]=Ie,B.clearBufferiv(B.COLOR,0,E))}else ie|=B.COLOR_BUFFER_BIT}Y&&(ie|=B.DEPTH_BUFFER_BIT),ne&&(ie|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Ke.dispose(),le.dispose(),$e.dispose(),Ge.dispose(),Vt.dispose(),Gt.dispose(),Z.dispose(),Re.dispose(),ft.dispose(),fe.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",_n),ye.removeEventListener("sessionend",fs),Gn.stop()};function Ae(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const A=Ot.autoReset,Y=ke.enabled,ne=ke.autoUpdate,ie=ke.needsUpdate,q=ke.type;j(),Ot.autoReset=A,ke.enabled=Y,ke.autoUpdate=ne,ke.needsUpdate=ie,ke.type=q}function xe(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function pe(A){const Y=A.target;Y.removeEventListener("dispose",pe),We(Y)}function We(A){ut(A),Ge.remove(A)}function ut(A){const Y=Ge.get(A).programs;Y!==void 0&&(Y.forEach(function(ne){fe.releaseProgram(ne)}),A.isShaderMaterial&&fe.releaseShaderCache(A))}this.renderBufferDirect=function(A,Y,ne,ie,q,Se){Y===null&&(Y=Ue);const Ce=q.isMesh&&q.matrixWorld.determinant()<0,Be=Ui(A,Y,ne,ie,q);Ve.setMaterial(ie,Ce);let Ie=ne.index,tt=1;if(ie.wireframe===!0){if(Ie=T.getWireframeAttribute(ne),Ie===void 0)return;tt=2}const rt=ne.drawRange,Ze=ne.attributes.position;let st=rt.start*tt,Ct=(rt.start+rt.count)*tt;Se!==null&&(st=Math.max(st,Se.start*tt),Ct=Math.min(Ct,(Se.start+Se.count)*tt)),Ie!==null?(st=Math.max(st,0),Ct=Math.min(Ct,Ie.count)):Ze!=null&&(st=Math.max(st,0),Ct=Math.min(Ct,Ze.count));const St=Ct-st;if(St<0||St===1/0)return;Re.setup(q,ie,Be,ne,Ie);let kt,Pt=Pe;if(Ie!==null&&(kt=I.get(Ie),Pt=it,Pt.setIndex(kt)),q.isMesh)ie.wireframe===!0?(Ve.setLineWidth(ie.wireframeLinewidth*nn()),Pt.setMode(B.LINES)):Pt.setMode(B.TRIANGLES);else if(q.isLine){let Qe=ie.linewidth;Qe===void 0&&(Qe=1),Ve.setLineWidth(Qe*nn()),q.isLineSegments?Pt.setMode(B.LINES):q.isLineLoop?Pt.setMode(B.LINE_LOOP):Pt.setMode(B.LINE_STRIP)}else q.isPoints?Pt.setMode(B.POINTS):q.isSprite&&Pt.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)ma("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Pt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))Pt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Qe=q._multiDrawStarts,Nt=q._multiDrawCounts,vt=q._multiDrawCount,rn=Ie?I.get(Ie).bytesPerElement:1,ui=Ge.get(ie).currentProgram.getUniforms();for(let Cn=0;Cn<vt;Cn++)ui.setValue(B,"_gl_DrawID",Cn),Pt.render(Qe[Cn]/rn,Nt[Cn])}else if(q.isInstancedMesh)Pt.renderInstances(st,St,q.count);else if(ne.isInstancedBufferGeometry){const Qe=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Nt=Math.min(ne.instanceCount,Qe);Pt.renderInstances(st,St,Nt)}else Pt.render(st,St)};function bt(A,Y,ne){A.transparent===!0&&A.side===Ki&&A.forceSinglePass===!1?(A.side=Nn,A.needsUpdate=!0,ps(A,Y,ne),A.side=Ir,A.needsUpdate=!0,ps(A,Y,ne),A.side=Ki):ps(A,Y,ne)}this.compile=function(A,Y,ne=null){ne===null&&(ne=A),_=$e.get(ne),_.init(Y),D.push(_),ne.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),A!==ne&&A.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),_.setupLights();const ie=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Se=q.material;if(Se)if(Array.isArray(Se))for(let Ce=0;Ce<Se.length;Ce++){const Be=Se[Ce];bt(Be,ne,q),ie.add(Be)}else bt(Se,ne,q),ie.add(Se)}),_=D.pop(),ie},this.compileAsync=function(A,Y,ne=null){const ie=this.compile(A,Y,ne);return new Promise(q=>{function Se(){if(ie.forEach(function(Ce){Ge.get(Ce).currentProgram.isReady()&&ie.delete(Ce)}),ie.size===0){q(A);return}setTimeout(Se,10)}dt.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let yt=null;function ti(A){yt&&yt(A)}function _n(){Gn.stop()}function fs(){Gn.start()}const Gn=new f0;Gn.setAnimationLoop(ti),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(A){yt=A,ye.setAnimationLoop(A),A===null?Gn.stop():Gn.start()},ye.addEventListener("sessionstart",_n),ye.addEventListener("sessionend",fs),this.render=function(A,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(Y),Y=ye.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,Y,G),_=$e.get(A,D.length),_.init(Y),D.push(_),de.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),je.setFromProjectionMatrix(de,Di,Y.reversedDepth),ee=this.localClippingEnabled,He=Te.init(this.clippingPlanes,ee),y=le.get(A,P.length),y.init(),P.push(y),ye.enabled===!0&&ye.isPresenting===!0){const Se=R.xr.getDepthSensingMesh();Se!==null&&vo(Se,Y,-1/0,R.sortObjects)}vo(A,Y,0,R.sortObjects),y.finish(),R.sortObjects===!0&&y.sort(ue,se),mt=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,mt&&Ke.addToRenderList(y,A),this.info.render.frame++,He===!0&&Te.beginShadows();const ne=_.state.shadowsArray;ke.render(ne,A,Y),He===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();const ie=y.opaque,q=y.transmissive;if(_.setupLights(),Y.isArrayCamera){const Se=Y.cameras;if(q.length>0)for(let Ce=0,Be=Se.length;Ce<Be;Ce++){const Ie=Se[Ce];Nr(ie,q,A,Ie)}mt&&Ke.render(A);for(let Ce=0,Be=Se.length;Ce<Be;Ce++){const Ie=Se[Ce];tr(y,A,Ie,Ie.viewport)}}else q.length>0&&Nr(ie,q,A,Y),mt&&Ke.render(A),tr(y,A,Y);G!==null&&O===0&&(ct.updateMultisampleRenderTarget(G),ct.updateRenderTargetMipmap(G)),A.isScene===!0&&A.onAfterRender(R,A,Y),Re.resetDefaultState(),b=-1,C=null,D.pop(),D.length>0?(_=D[D.length-1],He===!0&&Te.setGlobalState(R.clippingPlanes,_.state.camera)):_=null,P.pop(),P.length>0?y=P[P.length-1]:y=null};function vo(A,Y,ne,ie){if(A.visible===!1)return;if(A.layers.test(Y.layers)){if(A.isGroup)ne=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Y);else if(A.isLight)_.pushLight(A),A.castShadow&&_.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||je.intersectsSprite(A)){ie&&Le.setFromMatrixPosition(A.matrixWorld).applyMatrix4(de);const Ce=Z.update(A),Be=A.material;Be.visible&&y.push(A,Ce,Be,ne,Le.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||je.intersectsObject(A))){const Ce=Z.update(A),Be=A.material;if(ie&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Le.copy(A.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Le.copy(Ce.boundingSphere.center)),Le.applyMatrix4(A.matrixWorld).applyMatrix4(de)),Array.isArray(Be)){const Ie=Ce.groups;for(let tt=0,rt=Ie.length;tt<rt;tt++){const Ze=Ie[tt],st=Be[Ze.materialIndex];st&&st.visible&&y.push(A,Ce,st,ne,Le.z,Ze)}}else Be.visible&&y.push(A,Ce,Be,ne,Le.z,null)}}const Se=A.children;for(let Ce=0,Be=Se.length;Ce<Be;Ce++)vo(Se[Ce],Y,ne,ie)}function tr(A,Y,ne,ie){const q=A.opaque,Se=A.transmissive,Ce=A.transparent;_.setupLightsView(ne),He===!0&&Te.setGlobalState(R.clippingPlanes,ne),ie&&Ve.viewport(H.copy(ie)),q.length>0&&Ni(q,Y,ne),Se.length>0&&Ni(Se,Y,ne),Ce.length>0&&Ni(Ce,Y,ne),Ve.buffers.depth.setTest(!0),Ve.buffers.depth.setMask(!0),Ve.buffers.color.setMask(!0),Ve.setPolygonOffset(!1)}function Nr(A,Y,ne,ie){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[ie.id]===void 0&&(_.state.transmissionRenderTarget[ie.id]=new us(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?ga:Ii,minFilter:as,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Tt.workingColorSpace}));const Se=_.state.transmissionRenderTarget[ie.id],Ce=ie.viewport||H;Se.setSize(Ce.z*R.transmissionResolutionScale,Ce.w*R.transmissionResolutionScale);const Be=R.getRenderTarget(),Ie=R.getActiveCubeFace(),tt=R.getActiveMipmapLevel();R.setRenderTarget(Se),R.getClearColor(ce),ae=R.getClearAlpha(),ae<1&&R.setClearColor(16777215,.5),R.clear(),mt&&Ke.render(ne);const rt=R.toneMapping;R.toneMapping=Dr;const Ze=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),_.setupLightsView(ie),He===!0&&Te.setGlobalState(R.clippingPlanes,ie),Ni(A,ne,ie),ct.updateMultisampleRenderTarget(Se),ct.updateRenderTargetMipmap(Se),dt.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let Ct=0,St=Y.length;Ct<St;Ct++){const kt=Y[Ct],Pt=kt.object,Qe=kt.geometry,Nt=kt.material,vt=kt.group;if(Nt.side===Ki&&Pt.layers.test(ie.layers)){const rn=Nt.side;Nt.side=Nn,Nt.needsUpdate=!0,hs(Pt,ne,ie,Qe,Nt,vt),Nt.side=rn,Nt.needsUpdate=!0,st=!0}}st===!0&&(ct.updateMultisampleRenderTarget(Se),ct.updateRenderTargetMipmap(Se))}R.setRenderTarget(Be,Ie,tt),R.setClearColor(ce,ae),Ze!==void 0&&(ie.viewport=Ze),R.toneMapping=rt}function Ni(A,Y,ne){const ie=Y.isScene===!0?Y.overrideMaterial:null;for(let q=0,Se=A.length;q<Se;q++){const Ce=A[q],Be=Ce.object,Ie=Ce.geometry,tt=Ce.group;let rt=Ce.material;rt.allowOverride===!0&&ie!==null&&(rt=ie),Be.layers.test(ne.layers)&&hs(Be,Y,ne,Ie,rt,tt)}}function hs(A,Y,ne,ie,q,Se){A.onBeforeRender(R,Y,ne,ie,q,Se),A.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(R,Y,ne,ie,A,Se),q.transparent===!0&&q.side===Ki&&q.forceSinglePass===!1?(q.side=Nn,q.needsUpdate=!0,R.renderBufferDirect(ne,Y,ie,q,A,Se),q.side=Ir,q.needsUpdate=!0,R.renderBufferDirect(ne,Y,ie,q,A,Se),q.side=Ki):R.renderBufferDirect(ne,Y,ie,q,A,Se),A.onAfterRender(R,Y,ne,ie,q,Se)}function ps(A,Y,ne){Y.isScene!==!0&&(Y=Ue);const ie=Ge.get(A),q=_.state.lights,Se=_.state.shadowsArray,Ce=q.state.version,Be=fe.getParameters(A,q.state,Se,Y,ne),Ie=fe.getProgramCacheKey(Be);let tt=ie.programs;ie.environment=A.isMeshStandardMaterial?Y.environment:null,ie.fog=Y.fog,ie.envMap=(A.isMeshStandardMaterial?Gt:Vt).get(A.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&A.envMap===null?Y.environmentRotation:A.envMapRotation,tt===void 0&&(A.addEventListener("dispose",pe),tt=new Map,ie.programs=tt);let rt=tt.get(Ie);if(rt!==void 0){if(ie.currentProgram===rt&&ie.lightsStateVersion===Ce)return _a(A,Be),rt}else Be.uniforms=fe.getUniforms(A),A.onBeforeCompile(Be,R),rt=fe.acquireProgram(Be,Ie),tt.set(Ie,rt),ie.uniforms=Be.uniforms;const Ze=ie.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ze.clippingPlanes=Te.uniform),_a(A,Be),ie.needsLights=ya(A),ie.lightsStateVersion=Ce,ie.needsLights&&(Ze.ambientLightColor.value=q.state.ambient,Ze.lightProbe.value=q.state.probe,Ze.directionalLights.value=q.state.directional,Ze.directionalLightShadows.value=q.state.directionalShadow,Ze.spotLights.value=q.state.spot,Ze.spotLightShadows.value=q.state.spotShadow,Ze.rectAreaLights.value=q.state.rectArea,Ze.ltc_1.value=q.state.rectAreaLTC1,Ze.ltc_2.value=q.state.rectAreaLTC2,Ze.pointLights.value=q.state.point,Ze.pointLightShadows.value=q.state.pointShadow,Ze.hemisphereLights.value=q.state.hemi,Ze.directionalShadowMap.value=q.state.directionalShadowMap,Ze.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ze.spotShadowMap.value=q.state.spotShadowMap,Ze.spotLightMatrix.value=q.state.spotLightMatrix,Ze.spotLightMap.value=q.state.spotLightMap,Ze.pointShadowMap.value=q.state.pointShadowMap,Ze.pointShadowMatrix.value=q.state.pointShadowMatrix),ie.currentProgram=rt,ie.uniformsList=null,rt}function va(A){if(A.uniformsList===null){const Y=A.currentProgram.getUniforms();A.uniformsList=sc.seqWithValue(Y.seq,A.uniforms)}return A.uniformsList}function _a(A,Y){const ne=Ge.get(A);ne.outputColorSpace=Y.outputColorSpace,ne.batching=Y.batching,ne.batchingColor=Y.batchingColor,ne.instancing=Y.instancing,ne.instancingColor=Y.instancingColor,ne.instancingMorph=Y.instancingMorph,ne.skinning=Y.skinning,ne.morphTargets=Y.morphTargets,ne.morphNormals=Y.morphNormals,ne.morphColors=Y.morphColors,ne.morphTargetsCount=Y.morphTargetsCount,ne.numClippingPlanes=Y.numClippingPlanes,ne.numIntersection=Y.numClipIntersection,ne.vertexAlphas=Y.vertexAlphas,ne.vertexTangents=Y.vertexTangents,ne.toneMapping=Y.toneMapping}function Ui(A,Y,ne,ie,q){Y.isScene!==!0&&(Y=Ue),ct.resetTextureUnits();const Se=Y.fog,Ce=ie.isMeshStandardMaterial?Y.environment:null,Be=G===null?R.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:uo,Ie=(ie.isMeshStandardMaterial?Gt:Vt).get(ie.envMap||Ce),tt=ie.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,rt=!!ne.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Ze=!!ne.morphAttributes.position,st=!!ne.morphAttributes.normal,Ct=!!ne.morphAttributes.color;let St=Dr;ie.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(St=R.toneMapping);const kt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Pt=kt!==void 0?kt.length:0,Qe=Ge.get(ie),Nt=_.state.lights;if(He===!0&&(ee===!0||A!==C)){const Qt=A===C&&ie.id===b;Te.setState(ie,A,Qt)}let vt=!1;ie.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==Nt.state.version||Qe.outputColorSpace!==Be||q.isBatchedMesh&&Qe.batching===!1||!q.isBatchedMesh&&Qe.batching===!0||q.isBatchedMesh&&Qe.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Qe.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Qe.instancing===!1||!q.isInstancedMesh&&Qe.instancing===!0||q.isSkinnedMesh&&Qe.skinning===!1||!q.isSkinnedMesh&&Qe.skinning===!0||q.isInstancedMesh&&Qe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Qe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Qe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Qe.instancingMorph===!1&&q.morphTexture!==null||Qe.envMap!==Ie||ie.fog===!0&&Qe.fog!==Se||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==Te.numPlanes||Qe.numIntersection!==Te.numIntersection)||Qe.vertexAlphas!==tt||Qe.vertexTangents!==rt||Qe.morphTargets!==Ze||Qe.morphNormals!==st||Qe.morphColors!==Ct||Qe.toneMapping!==St||Qe.morphTargetsCount!==Pt)&&(vt=!0):(vt=!0,Qe.__version=ie.version);let rn=Qe.currentProgram;vt===!0&&(rn=ps(ie,Y,q));let ui=!1,Cn=!1,Ur=!1;const Bt=rn.getUniforms(),bn=Qe.uniforms;if(Ve.useProgram(rn.program)&&(ui=!0,Cn=!0,Ur=!0),ie.id!==b&&(b=ie.id,Cn=!0),ui||C!==A){Ve.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Bt.setValue(B,"projectionMatrix",A.projectionMatrix),Bt.setValue(B,"viewMatrix",A.matrixWorldInverse);const yn=Bt.map.cameraPosition;yn!==void 0&&yn.setValue(B,Me.setFromMatrixPosition(A.matrixWorld)),nt.logarithmicDepthBuffer&&Bt.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Bt.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),C!==A&&(C=A,Cn=!0,Ur=!0)}if(q.isSkinnedMesh){Bt.setOptional(B,q,"bindMatrix"),Bt.setOptional(B,q,"bindMatrixInverse");const Qt=q.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),Bt.setValue(B,"boneTexture",Qt.boneTexture,ct))}q.isBatchedMesh&&(Bt.setOptional(B,q,"batchingTexture"),Bt.setValue(B,"batchingTexture",q._matricesTexture,ct),Bt.setOptional(B,q,"batchingIdTexture"),Bt.setValue(B,"batchingIdTexture",q._indirectTexture,ct),Bt.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&Bt.setValue(B,"batchingColorTexture",q._colorsTexture,ct));const xn=ne.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&Ee.update(q,ne,rn),(Cn||Qe.receiveShadow!==q.receiveShadow)&&(Qe.receiveShadow=q.receiveShadow,Bt.setValue(B,"receiveShadow",q.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(bn.envMap.value=Ie,bn.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&Y.environment!==null&&(bn.envMapIntensity.value=Y.environmentIntensity),Cn&&(Bt.setValue(B,"toneMappingExposure",R.toneMappingExposure),Qe.needsLights&&xa(bn,Ur),Se&&ie.fog===!0&&ge.refreshFogUniforms(bn,Se),ge.refreshMaterialUniforms(bn,ie,W,he,_.state.transmissionRenderTarget[A.id]),sc.upload(B,va(Qe),bn,ct)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(sc.upload(B,va(Qe),bn,ct),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Bt.setValue(B,"center",q.center),Bt.setValue(B,"modelViewMatrix",q.modelViewMatrix),Bt.setValue(B,"normalMatrix",q.normalMatrix),Bt.setValue(B,"modelMatrix",q.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){const Qt=ie.uniformsGroups;for(let yn=0,Fr=Qt.length;yn<Fr;yn++){const _t=Qt[yn];ft.update(_t,rn),ft.bind(_t,rn)}}return rn}function xa(A,Y){A.ambientLightColor.needsUpdate=Y,A.lightProbe.needsUpdate=Y,A.directionalLights.needsUpdate=Y,A.directionalLightShadows.needsUpdate=Y,A.pointLights.needsUpdate=Y,A.pointLightShadows.needsUpdate=Y,A.spotLights.needsUpdate=Y,A.spotLightShadows.needsUpdate=Y,A.rectAreaLights.needsUpdate=Y,A.hemisphereLights.needsUpdate=Y}function ya(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(A,Y,ne){const ie=Ge.get(A);ie.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),Ge.get(A.texture).__webglTexture=Y,Ge.get(A.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ne,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,Y){const ne=Ge.get(A);ne.__webglFramebuffer=Y,ne.__useDefaultFramebuffer=Y===void 0};const yc=B.createFramebuffer();this.setRenderTarget=function(A,Y=0,ne=0){G=A,U=Y,O=ne;let ie=!0,q=null,Se=!1,Ce=!1;if(A){const Ie=Ge.get(A);if(Ie.__useDefaultFramebuffer!==void 0)Ve.bindFramebuffer(B.FRAMEBUFFER,null),ie=!1;else if(Ie.__webglFramebuffer===void 0)ct.setupRenderTarget(A);else if(Ie.__hasExternalTextures)ct.rebindTextures(A,Ge.get(A.texture).__webglTexture,Ge.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ze=A.depthTexture;if(Ie.__boundDepthTexture!==Ze){if(Ze!==null&&Ge.has(Ze)&&(A.width!==Ze.image.width||A.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ct.setupDepthRenderbuffer(A)}}const tt=A.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(Ce=!0);const rt=Ge.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(rt[Y])?q=rt[Y][ne]:q=rt[Y],Se=!0):A.samples>0&&ct.useMultisampledRTT(A)===!1?q=Ge.get(A).__webglMultisampledFramebuffer:Array.isArray(rt)?q=rt[ne]:q=rt,H.copy(A.viewport),$.copy(A.scissor),te=A.scissorTest}else H.copy(k).multiplyScalar(W).floor(),$.copy(re).multiplyScalar(W).floor(),te=Fe;if(ne!==0&&(q=yc),Ve.bindFramebuffer(B.FRAMEBUFFER,q)&&ie&&Ve.drawBuffers(A,q),Ve.viewport(H),Ve.scissor($),Ve.setScissorTest(te),Se){const Ie=Ge.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ie.__webglTexture,ne)}else if(Ce){const Ie=Y;for(let tt=0;tt<A.textures.length;tt++){const rt=Ge.get(A.textures[tt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+tt,rt.__webglTexture,ne,Ie)}}else if(A!==null&&ne!==0){const Ie=Ge.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ie.__webglTexture,ne)}b=-1},this.readRenderTargetPixels=function(A,Y,ne,ie,q,Se,Ce,Be=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ie=Ie[Ce]),Ie){Ve.bindFramebuffer(B.FRAMEBUFFER,Ie);try{const tt=A.textures[Be],rt=tt.format,Ze=tt.type;if(!nt.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=A.width-ie&&ne>=0&&ne<=A.height-q&&(A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Be),B.readPixels(Y,ne,ie,q,qe.convert(rt),qe.convert(Ze),Se))}finally{const tt=G!==null?Ge.get(G).__webglFramebuffer:null;Ve.bindFramebuffer(B.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(A,Y,ne,ie,q,Se,Ce,Be=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ie=Ie[Ce]),Ie)if(Y>=0&&Y<=A.width-ie&&ne>=0&&ne<=A.height-q){Ve.bindFramebuffer(B.FRAMEBUFFER,Ie);const tt=A.textures[Be],rt=tt.format,Ze=tt.type;if(!nt.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const st=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,st),B.bufferData(B.PIXEL_PACK_BUFFER,Se.byteLength,B.STREAM_READ),A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Be),B.readPixels(Y,ne,ie,q,qe.convert(rt),qe.convert(Ze),0);const Ct=G!==null?Ge.get(G).__webglFramebuffer:null;Ve.bindFramebuffer(B.FRAMEBUFFER,Ct);const St=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Ex(B,St,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,st),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Se),B.deleteBuffer(st),B.deleteSync(St),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,Y=null,ne=0){const ie=Math.pow(2,-ne),q=Math.floor(A.image.width*ie),Se=Math.floor(A.image.height*ie),Ce=Y!==null?Y.x:0,Be=Y!==null?Y.y:0;ct.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,ne,0,0,Ce,Be,q,Se),Ve.unbindTexture()};const Sa=B.createFramebuffer(),Ma=B.createFramebuffer();this.copyTextureToTexture=function(A,Y,ne=null,ie=null,q=0,Se=null){Se===null&&(q!==0?(ma("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Se=q,q=0):Se=0);let Ce,Be,Ie,tt,rt,Ze,st,Ct,St;const kt=A.isCompressedTexture?A.mipmaps[Se]:A.image;if(ne!==null)Ce=ne.max.x-ne.min.x,Be=ne.max.y-ne.min.y,Ie=ne.isBox3?ne.max.z-ne.min.z:1,tt=ne.min.x,rt=ne.min.y,Ze=ne.isBox3?ne.min.z:0;else{const xn=Math.pow(2,-q);Ce=Math.floor(kt.width*xn),Be=Math.floor(kt.height*xn),A.isDataArrayTexture?Ie=kt.depth:A.isData3DTexture?Ie=Math.floor(kt.depth*xn):Ie=1,tt=0,rt=0,Ze=0}ie!==null?(st=ie.x,Ct=ie.y,St=ie.z):(st=0,Ct=0,St=0);const Pt=qe.convert(Y.format),Qe=qe.convert(Y.type);let Nt;Y.isData3DTexture?(ct.setTexture3D(Y,0),Nt=B.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ct.setTexture2DArray(Y,0),Nt=B.TEXTURE_2D_ARRAY):(ct.setTexture2D(Y,0),Nt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,Y.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,Y.unpackAlignment);const vt=B.getParameter(B.UNPACK_ROW_LENGTH),rn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),ui=B.getParameter(B.UNPACK_SKIP_PIXELS),Cn=B.getParameter(B.UNPACK_SKIP_ROWS),Ur=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,kt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,kt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,tt),B.pixelStorei(B.UNPACK_SKIP_ROWS,rt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ze);const Bt=A.isDataArrayTexture||A.isData3DTexture,bn=Y.isDataArrayTexture||Y.isData3DTexture;if(A.isDepthTexture){const xn=Ge.get(A),Qt=Ge.get(Y),yn=Ge.get(xn.__renderTarget),Fr=Ge.get(Qt.__renderTarget);Ve.bindFramebuffer(B.READ_FRAMEBUFFER,yn.__webglFramebuffer),Ve.bindFramebuffer(B.DRAW_FRAMEBUFFER,Fr.__webglFramebuffer);for(let _t=0;_t<Ie;_t++)Bt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ge.get(A).__webglTexture,q,Ze+_t),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ge.get(Y).__webglTexture,Se,St+_t)),B.blitFramebuffer(tt,rt,Ce,Be,st,Ct,Ce,Be,B.DEPTH_BUFFER_BIT,B.NEAREST);Ve.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ve.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||Ge.has(A)){const xn=Ge.get(A),Qt=Ge.get(Y);Ve.bindFramebuffer(B.READ_FRAMEBUFFER,Sa),Ve.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ma);for(let yn=0;yn<Ie;yn++)Bt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,xn.__webglTexture,q,Ze+yn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,xn.__webglTexture,q),bn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Qt.__webglTexture,Se,St+yn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Qt.__webglTexture,Se),q!==0?B.blitFramebuffer(tt,rt,Ce,Be,st,Ct,Ce,Be,B.COLOR_BUFFER_BIT,B.NEAREST):bn?B.copyTexSubImage3D(Nt,Se,st,Ct,St+yn,tt,rt,Ce,Be):B.copyTexSubImage2D(Nt,Se,st,Ct,tt,rt,Ce,Be);Ve.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ve.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else bn?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Nt,Se,st,Ct,St,Ce,Be,Ie,Pt,Qe,kt.data):Y.isCompressedArrayTexture?B.compressedTexSubImage3D(Nt,Se,st,Ct,St,Ce,Be,Ie,Pt,kt.data):B.texSubImage3D(Nt,Se,st,Ct,St,Ce,Be,Ie,Pt,Qe,kt):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Se,st,Ct,Ce,Be,Pt,Qe,kt.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Se,st,Ct,kt.width,kt.height,Pt,kt.data):B.texSubImage2D(B.TEXTURE_2D,Se,st,Ct,Ce,Be,Pt,Qe,kt);B.pixelStorei(B.UNPACK_ROW_LENGTH,vt),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,rn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ui),B.pixelStorei(B.UNPACK_SKIP_ROWS,Cn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ur),Se===0&&Y.generateMipmaps&&B.generateMipmap(Nt),Ve.unbindTexture()},this.initRenderTarget=function(A){Ge.get(A).__webglFramebuffer===void 0&&ct.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ct.setTextureCube(A,0):A.isData3DTexture?ct.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ct.setTexture2DArray(A,0):ct.setTexture2D(A,0),Ve.unbindTexture()},this.resetState=function(){U=0,O=0,G=null,Ve.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}}function KE(s,e=!1){const t=s[0].index!==null,r=new Set(Object.keys(s[0].attributes)),a=new Set(Object.keys(s[0].morphAttributes)),l={},u={},d=s[0].morphTargetsRelative,p=new hn;let h=0;for(let g=0;g<s.length;++g){const v=s[g];let x=0;if(t!==(v.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const S in v.attributes){if(!r.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+'. All geometries must have compatible attributes; make sure "'+S+'" attribute exists among all geometries, or in none of them.'),null;l[S]===void 0&&(l[S]=[]),l[S].push(v.attributes[S]),x++}if(x!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". Make sure all geometries have the same number of attributes."),null;if(d!==v.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const S in v.morphAttributes){if(!a.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+".  .morphAttributes must be consistent throughout all geometries."),null;u[S]===void 0&&(u[S]=[]),u[S].push(v.morphAttributes[S])}if(e){let S;if(t)S=v.index.count;else if(v.attributes.position!==void 0)S=v.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". The geometry must have either an index or a position attribute"),null;p.addGroup(h,S,g),h+=S}}if(t){let g=0;const v=[];for(let x=0;x<s.length;++x){const S=s[x].index;for(let w=0;w<S.count;++w)v.push(S.getX(w)+g);g+=s[x].attributes.position.count}p.setIndex(v)}for(const g in l){const v=Ng(l[g]);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+g+" attribute."),null;p.setAttribute(g,v)}for(const g in u){const v=u[g][0].length;if(v===0)break;p.morphAttributes=p.morphAttributes||{},p.morphAttributes[g]=[];for(let x=0;x<v;++x){const S=[];for(let E=0;E<u[g].length;++E)S.push(u[g][E][x]);const w=Ng(S);if(!w)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+g+" morphAttribute."),null;p.morphAttributes[g].push(w)}}return p}function Ng(s){let e,t,r,a=-1,l=0;for(let h=0;h<s.length;++h){const g=s[h];if(e===void 0&&(e=g.array.constructor),e!==g.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=g.itemSize),t!==g.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=g.normalized),r!==g.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=g.gpuType),a!==g.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;l+=g.count*t}const u=new e(l),d=new Jn(u,t,r);let p=0;for(let h=0;h<s.length;++h){const g=s[h];if(g.isInterleavedBufferAttribute){const v=p/t;for(let x=0,S=g.count;x<S;x++)for(let w=0;w<t;w++){const E=g.getComponent(x,w);d.setComponent(x+v,w,E)}}else u.set(g.array,p);p+=g.count*t}return a!==void 0&&(d.gpuType=a),d}const Ci=4300,Cr=4040,is=[{start:0,limit:60},{start:520,limit:120},{start:1480,limit:80},{start:2240,limit:140},{start:3150,limit:100},{start:3620,limit:60},{start:3890,limit:40}],ZE={started:!1,paused:!1,completed:!1,succeeded:!1,stopError:0,speed:0,acceleration:0,throttle:0,brake:0,distance:0,progress:0,limit:60,nextLimit:120,nextLimitDistance:520,stationDistance:Cr,camera:"cab",lights:!0,muted:!1,score:100,overspeed:!1,emergency:!1,stopHold:0,elapsed:0},Rr=new V(0,0,-1),Jl=new V(0,1,0);function ua(s){return Math.sin(s*.00135)*32+Math.sin(s*37e-5+.6)*70-Math.sin(.6)*70}function $t(s,e=0,t=0){const r=new V(ua(s-1),0,-(s-1)),l=new V(ua(s+1),0,-(s+1)).sub(r).normalize(),u=new V(-l.z,0,l.x).normalize();return{position:new V(ua(s),t,-s).addScaledVector(u,e),tangent:l,normal:u}}function ec(s,e){const t=Math.abs(e);if(t<20)return-.34;const r=Math.max(0,t-28)/90,a=Math.max(4,13+Math.sin(s*.0031+e*.017)*8+Math.sin(s*.0077-e*.026)*4);return-.34+Math.min(105,Math.pow(r,1.32)*a)}function Rf(s){return()=>{s|=0,s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function oc(s,e,t){const r=document.createElement("canvas");r.width=s,r.height=e;const a=r.getContext("2d");if(!a)throw new Error("Canvas 2D is unavailable");t(a);const l=new ty(r);return l.colorSpace=Hn,l.anisotropy=4,l}function QE(){const s=Rf(81),e=oc(128,128,t=>{t.fillStyle="#686a60",t.fillRect(0,0,128,128);for(let r=0;r<5200;r+=1){const a=62+Math.floor(s()*62);t.fillStyle=`rgb(${a}, ${a+2}, ${a})`;const l=1+s()*2.4;t.fillRect(s()*128,s()*128,l,l)}});return e.wrapS=e.wrapT=ac,e.repeat.set(2,1),e}function Mt(s,e,t,r){const a=new At(new Si(...e),r);return a.position.set(...t),s.add(a),a}function JE(){const e=document.createElement("canvas").getContext("webgl2",{antialias:!1});if(!e)return!1;const t=e.getExtension("WEBGL_debug_renderer_info"),r=t?String(e.getParameter(t.UNMASKED_RENDERER_WEBGL)):"";return e.getExtension("WEBGL_lose_context")?.loseContext(),/swiftshader|llvmpipe|software/i.test(r)}class ew{constructor(e){this.container=e,this.lowQuality=JE(),this.renderer=new $E({antialias:!this.lowQuality,powerPreference:"high-performance"}),this.renderer.setPixelRatio(this.lowQuality?.5:Math.min(window.devicePixelRatio,1.5)),this.renderer.outputColorSpace=Hn,this.renderer.toneMapping=Bg,this.renderer.toneMappingExposure=1.08,this.renderer.shadowMap.enabled=!this.lowQuality,this.renderer.shadowMap.type=kg,this.renderer.domElement.className="game-canvas",this.renderer.domElement.setAttribute("aria-label","实时三维列车驾驶场景"),e.appendChild(this.renderer.domElement),this.camera.far=this.lowQuality?1500:6500,this.camera.updateProjectionMatrix(),this.scene.background=new at(10137269),this.scene.fog=new Bf(11187886,this.lowQuality?.0022:.00135),this.scene.add(this.camera,this.locomotive),this.camera.add(this.cab);const t=new sy(13231087,3359020,2.1);this.scene.add(t),this.sun=new dy(16768940,3.35),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024),this.sun.shadow.camera.left=-95,this.sun.shadow.camera.right=95,this.sun.shadow.camera.top=95,this.sun.shadow.camera.bottom=-95,this.sun.shadow.camera.near=10,this.sun.shadow.camera.far=520,this.sun.shadow.bias=-15e-5,this.sun.target=this.sunTarget,this.scene.add(this.sun,this.sunTarget),this.headlight=new ay(16773317,650,210,.28,.65,1.3),this.headlight.target=this.headlightTarget,this.scene.add(this.headlight,this.headlightTarget),this.sky=this.buildSky(),this.buildTerrain(),this.buildTrack(),this.buildCatenary(),this.buildScenery(),this.buildLineside(),this.buildStation(),this.buildLocomotive(),this.buildCab(),this.batchStaticMeshes(),this.resize(),this.update(0,0,"cab",!0,0,0)}container;renderer;scene=new Yx;camera=new Vn(66,1,.1,6500);locomotive=new Kn;cab=new Kn;wheels=[];sky;clouds=new Kn;sun;sunTarget=new Kt;headlight;headlightTarget=new Kt;lowQuality;resize(){const e=Math.max(1,this.container.clientWidth),t=Math.max(1,this.container.clientHeight);this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}batchStaticMeshes(){this.scene.updateMatrixWorld(!0);const e=new Map;this.scene.traverse(t=>{if(!(t instanceof At)||t instanceof Ri||t===this.sky||Array.isArray(t.material))return;let r=t;for(;r;){if(r===this.cab||r===this.locomotive)return;r=r.parent}const a=e.get(t.material.uuid)??[];a.push(t),e.set(t.material.uuid,a)}),e.forEach(t=>{if(t.length<2)return;const r=t.map(u=>u.geometry.clone().applyMatrix4(u.matrixWorld)),a=KE(r,!1);if(r.forEach(u=>u.dispose()),!a)return;const l=new At(a,t[0].material);l.castShadow=t.some(u=>u.castShadow),l.receiveShadow=t.some(u=>u.receiveShadow),this.scene.add(l),t.forEach(u=>{u.removeFromParent(),u.geometry.dispose()})})}buildTrack(){const e=[],t=[],r=[],a=Math.ceil((Ci+450)/4);for(let _=0;_<=a;_+=1){const P=-200+_*4;if([-2.15,2.15].forEach((D,R)=>{const F=$t(P,D,.015);e.push(F.position.x,F.position.y,F.position.z),t.push(R,P/7)}),_<a){const D=_*2;r.push(D,D+2,D+1,D+2,D+3,D+1)}}const l=new hn;l.setAttribute("position",new zt(e,3)),l.setAttribute("uv",new zt(t,2)),l.setIndex(r),l.computeVertexNormals();const u=new At(l,new to({map:QE(),color:11908262}));u.receiveShadow=!0,this.scene.add(u);const d=new Rt,p=new V(1,1,1),h=Math.ceil((Ci+400)/5),g=this.lowQuality?new ny({color:10134175,shininess:75,specular:11450804}):new Lt({color:10134175,metalness:.9,roughness:.27}),v=new Ri(new Si(.075,.16,5.14),g,(h+1)*2);let x=0;for(let _=0;_<=h;_+=1){const P=-150+_*5;for(const D of[-.7525,.7525]){const R=$t(P,D,.225),F=new Zn().setFromUnitVectors(Rr,R.tangent);d.compose(R.position,F,p),v.setMatrixAt(x,d),x+=1}}v.receiveShadow=!0,this.scene.add(v);const S=Math.ceil((Ci+400)/1.85),w=this.lowQuality?new ls(2.52,.25).rotateX(-Math.PI/2):new Si(2.52,.16,.25),E=this.lowQuality?new to({color:4802880}):new Lt({color:4802880,roughness:.96}),y=new Ri(w,E,S);for(let _=0;_<S;_+=1){const P=$t(-150+_*1.85,0,.075),D=new Zn().setFromUnitVectors(Rr,P.tangent);d.compose(P.position,D,p),y.setMatrixAt(_,d)}y.receiveShadow=!0,this.scene.add(y)}buildCatenary(){const e=new Rt,t=new V(1,1,1),r=Math.floor((Ci+300)/48),a=new Lt({color:5398108,metalness:.72,roughness:.46}),l=new Ri(new Pr(.09,.13,6.3,8),a,r),u=new Ri(new Si(3.9,.09,.09),a,r);for(let d=0;d<r;d+=1){const p=-100+d*48,h=$t(p,3.55,2.8);e.compose(h.position,new Zn,t),l.setMatrixAt(d,e);const g=$t(p,1.62,5.82),v=new Zn().setFromUnitVectors(Rr,h.tangent);e.compose(g.position,v,t),u.setMatrixAt(d,e)}this.scene.add(l,u);for(const d of[5.52,6.12]){const p=[];for(let v=-150;v<=Ci+250;v+=4){const x=d>6?Math.abs(Math.sin(v/48*Math.PI))*.18:0;p.push($t(v,0,d+x).position)}const h=new hn().setFromPoints(p),g=new bd(h,new l0({color:3161148,transparent:!0,opacity:.85}));this.scene.add(g)}}buildScenery(){const e=Rf(2027),t=this.lowQuality?300:940,r=new Ri(new Pr(.12,.2,1,6),new to({color:4931118}),t),a=new Ri(new Wf(1,this.lowQuality?0:1),new to({color:4744004}),t),l=new Rt;for(let v=0;v<t;v+=1){const x=-180+e()*(Ci+480);let w=(e()>.5?1:-1)*(12+e()*270);Math.abs(x-Cr)<170&&Math.abs(w)<45&&(w*=2.4);const E=ec(x,w),y=2.4+e()*3.4,_=1.05+e()*1.25,P=$t(x,w,E+y*.5).position;l.compose(P,new Zn,new V(1,y,1)),r.setMatrixAt(v,l),P.y=E+y+_*.48;const D=new Zn().setFromAxisAngle(Jl,e()*Math.PI*2);l.compose(P,D,new V(_,_*(1.05+e()*.4),_)),a.setMatrixAt(v,l),a.setColorAt(v,new at().setHSL(.27+e()*.055,.24+e()*.18,.25+e()*.11))}r.receiveShadow=!0,a.receiveShadow=!0,this.scene.add(r,a);const u=170,d=new Ri(new Gf(1,0),new to({color:7830125}),u);for(let v=0;v<u;v+=1){const x=e()*Ci,S=(e()>.5?1:-1)*(7+e()*180),w=.25+e()*1.5,E=$t(x,S,ec(x,S)+w*.3).position,y=new Zn().setFromEuler(new ei(e(),e()*Math.PI,e()));l.compose(E,y,new V(w*1.5,w*.7,w)),d.setMatrixAt(v,l)}d.receiveShadow=!0,this.scene.add(d);const p=new Lt({color:12168849,roughness:.96}),h=new Lt({color:5132617,roughness:.9}),g=new Lt({color:16766099,emissive:16760163,emissiveIntensity:.7});[380,920,1330,1860,2540,2910,3410].forEach((v,x)=>{for(let S=0;S<2;S+=1){const w=(x%2===0?1:-1)*(29+S*13+e()*10),E=ec(v,w),y=new Kn,_=$t(v+S*16,w,E);y.position.copy(_.position),y.quaternion.setFromUnitVectors(Rr,_.tangent);const P=Mt(y,[6.4,3.3,8],[0,1.65,0],p);P.castShadow=!0;const D=new At(new Vf(5.4,2.1,4),h);D.position.y=4.25,D.rotation.y=Math.PI/4,D.scale.z=1.25,y.add(D),Mt(y,[1.25,1.25,.05],[-1.6,1.8,-4.03],g),Mt(y,[1.25,1.25,.05],[1.6,1.8,-4.03],g),this.scene.add(y)}})}buildLineside(){const e=new Lt({color:4936785,metalness:.6,roughness:.5});is.slice(1).forEach(a=>{const l=oc(256,256,h=>{h.clearRect(0,0,256,256),h.beginPath(),h.arc(128,128,112,0,Math.PI*2),h.fillStyle="#f3f0dc",h.fill(),h.lineWidth=20,h.strokeStyle="#d74b3f",h.stroke(),h.fillStyle="#18201f",h.font="bold 112px Arial",h.textAlign="center",h.textBaseline="middle",h.fillText(String(a.limit),128,139)}),u=new Kn,d=$t(a.start,3.25,0);u.position.copy(d.position),u.quaternion.setFromUnitVectors(new V(0,0,1),d.tangent.clone().negate()),Mt(u,[.09,2.8,.09],[0,1.4,0],e);const p=new At(new ls(1.12,1.12),new Lt({map:l,transparent:!0,roughness:.7}));p.position.set(0,2.55,.06),u.add(p),this.scene.add(u)});const t=new Lt({color:1911080,metalness:.55,roughness:.55}),r=new Lt({color:9437121,emissive:3538826,emissiveIntensity:3.2});[690,1450,2200,3110,3590,3860,4150].forEach(a=>{const l=new Kn,u=$t(a,-3.1,0);l.position.copy(u.position),l.quaternion.setFromUnitVectors(new V(0,0,1),u.tangent.clone().negate()),Mt(l,[.12,4.2,.12],[0,2.1,0],e),Mt(l,[.62,1.45,.32],[0,4.05,0],t);const d=new At(new io(.16,12,8),r);d.position.set(0,4.27,.19),l.add(d);const p=new At(new io(.13,12,8),new Lt({color:4332825,roughness:.6}));p.position.set(0,3.83,.18),l.add(p),this.scene.add(l)})}buildStation(){const e=new Rt,t=new V(1,1,1),r=46,a=new Ri(new Si(3.9,.9,6.08),new Lt({color:10132369,roughness:.9}),r),l=new Ri(new Si(.13,.025,6.08),new Lt({color:15842627,roughness:.72}),r);for(let E=0;E<r;E+=1){const y=3900+E*6,_=$t(y,4.12,.36),P=new Zn().setFromUnitVectors(Rr,_.tangent);e.compose(_.position,P,t),a.setMatrixAt(E,e);const D=$t(y,2.23,.825);e.compose(D.position,P,t),l.setMatrixAt(E,e)}a.receiveShadow=!0,this.scene.add(a,l);const u=new Kn,d=$t(4050,11.5,0);u.position.copy(d.position),u.quaternion.setFromUnitVectors(Rr,d.tangent);const p=new Lt({color:12631465,roughness:.88}),h=new Lt({color:2505788,metalness:.35,roughness:.6}),g=new Lt({color:7508625,metalness:.4,roughness:.18}),v=Mt(u,[11,4.2,25],[0,2.1,0],p);v.castShadow=!0,Mt(u,[12,.35,26],[0,4.32,0],h);for(const E of[-8,-3,3,8])Mt(u,[.08,1.65,2.5],[-5.53,2.2,E],g);Mt(u,[.1,2.5,2],[-5.55,1.25,0],h),this.scene.add(u);const x=new Kn,S=$t(4045,5.55,0);x.position.copy(S.position),x.quaternion.setFromUnitVectors(Rr,S.tangent),Mt(x,[5.6,.18,42],[0,3.75,0],h);for(const E of[-18,-9,0,9,18])Mt(x,[.12,3.7,.12],[1.8,1.85,E],h),Mt(x,[.12,3.7,.12],[-1.8,1.85,E],h);this.scene.add(x);const w=oc(768,192,E=>{E.fillStyle="#173c48",E.fillRect(0,0,768,192),E.strokeStyle="#e6e2c9",E.lineWidth=8,E.strokeRect(8,8,752,176),E.fillStyle="#f4f0db",E.font="bold 86px sans-serif",E.textAlign="center",E.textBaseline="middle",E.fillText("云 溪 站",384,78),E.font="28px monospace",E.fillText("YUNXI  RAILWAY  STATION",384,148)});for(const E of[3975,4095]){const y=new Kn,_=$t(E,3.1,0);y.position.copy(_.position),y.quaternion.setFromUnitVectors(new V(0,0,1),_.tangent.clone().negate()),Mt(y,[.08,3.3,.08],[-1.35,1.65,0],h),Mt(y,[.08,3.3,.08],[1.35,1.65,0],h);const P=new At(new ls(3.8,.95),new Lt({map:w,roughness:.6}));P.position.set(0,2.8,.05),y.add(P),this.scene.add(y)}}buildLocomotive(){const e=new Lt({color:9317927,metalness:.55,roughness:.36}),t=new Lt({color:2108204,metalness:.7,roughness:.34}),r=new Lt({color:14143412,metalness:.35,roughness:.48}),a=new Lt({color:1584950,metalness:.65,roughness:.12}),l=new Lt({color:1382680,roughness:.9});Mt(this.locomotive,[3.15,2.7,15],[0,2.45,7.5],e),Mt(this.locomotive,[3.2,.48,15.2],[0,4.02,7.5],t),Mt(this.locomotive,[3.22,.32,14.9],[0,2.2,7.45],r),Mt(this.locomotive,[3,.75,.55],[0,1.15,-.12],t),Mt(this.locomotive,[1.25,.9,.08],[-.72,3.22,-.035],a),Mt(this.locomotive,[1.25,.9,.08],[.72,3.22,-.035],a),Mt(this.locomotive,[.12,1.05,.12],[0,3.22,-.1],t),Mt(this.locomotive,[2.4,.1,.1],[0,2.58,-.12],r);for(const p of[-1.03,1.03]){const h=new At(new Pr(.16,.16,.08,20),new Lt({color:16774350,emissive:16767364,emissiveIntensity:4}));h.rotation.x=Math.PI/2,h.position.set(p,1.55,-.34),this.locomotive.add(h)}for(const p of[3.1,11.9]){Mt(this.locomotive,[2.5,.48,3.4],[0,.91,p],t);for(const h of[p-1.1,p,p+1.1])for(const g of[-1.42,1.42]){const v=new At(new Pr(.48,.48,.18,20),l);v.rotation.z=Math.PI/2,v.position.set(g,.78,h),this.locomotive.add(v),this.wheels.push(v)}}const u=new Lt({color:3423291,metalness:.85,roughness:.35}),d=(p,h)=>{const g=h.clone().sub(p),v=new At(new Pr(.035,.035,g.length(),6),u);v.position.copy(p).add(h).multiplyScalar(.5),v.quaternion.setFromUnitVectors(Jl,g.normalize()),this.locomotive.add(v)};d(new V(-.8,4.28,8.8),new V(0,5.25,7.5)),d(new V(.8,4.28,8.8),new V(0,5.25,7.5)),d(new V(0,5.25,7.5),new V(0,5.52,6.5)),Mt(this.locomotive,[2.2,.07,.12],[0,5.52,6.5],u),this.locomotive.traverse(p=>{p instanceof At&&(p.castShadow=!0)})}buildCab(){const e=new Lt({color:1516322,metalness:.45,roughness:.56}),t=new Lt({color:2503216,metalness:.72,roughness:.35}),r=new Lt({color:527886,roughness:.7}),a=new Lt({color:11855316,emissive:6470564,emissiveIntensity:1.4});Mt(this.cab,[3.7,.5,1.15],[0,-1.12,-1.5],e),Mt(this.cab,[3.9,.28,.3],[0,1.32,-1.8],t),Mt(this.cab,[.18,3.1,.22],[-1.72,0,-1.76],t),Mt(this.cab,[.18,3.1,.22],[1.72,0,-1.76],t),Mt(this.cab,[3.55,.36,2.1],[0,-1.42,-2.4],e),Mt(this.cab,[.72,.68,.7],[-1.28,-.92,-1.22],r),Mt(this.cab,[.72,.68,.7],[1.28,-.92,-1.22],r);for(const p of[-.46,.46]){const h=new At(new Hf(.24,32),r);h.position.set(p,-.89,-.91),h.rotation.x=-.18,this.cab.add(h);const g=new At(new jf(.225,.25,32),a);g.position.copy(h.position),g.position.z+=.008,g.rotation.copy(h.rotation),this.cab.add(g)}for(let p=0;p<7;p+=1){const h=new At(new io(.025,8,6),p<4?a:new Lt({color:14919245,emissive:12020249,emissiveIntensity:1.1}));h.position.set(-.36+p*.12,-1.12,-.87),this.cab.add(h)}const l=Mt(this.cab,[.018,.92,.018],[-1.18,-.62,-1.78],r);l.rotation.z=-.18;const u=Mt(this.cab,[.018,.92,.018],[1.18,-.62,-1.78],r);u.rotation.z=.18;const d=new cy(10471611,3.5,5,2);d.position.set(0,.15,-.5),d.visible=!this.lowQuality,this.cab.add(d)}buildSky(){const e=new Ji({side:Nn,depthWrite:!1,uniforms:{topColor:{value:new at(5603224)},horizonColor:{value:new at(15058592)},sunColor:{value:new at(16769443)},sunDirection:{value:new V(-.45,.42,.3).normalize()}},vertexShader:"varying vec3 vPosition; void main(){ vPosition = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        varying vec3 vPosition;
        uniform vec3 topColor;
        uniform vec3 horizonColor;
        uniform vec3 sunColor;
        uniform vec3 sunDirection;
        void main(){
          vec3 direction = normalize(vPosition);
          float horizon = pow(max(direction.y, 0.0), 0.58);
          vec3 color = mix(horizonColor, topColor, horizon);
          float glow = pow(max(dot(direction, sunDirection), 0.0), 180.0);
          color += sunColor * glow * 1.6;
          gl_FragColor = vec4(color, 1.0);
        }`}),t=new At(new io(this.lowQuality?1100:4200,this.lowQuality?24:36,this.lowQuality?14:20),e);t.frustumCulled=!1,this.scene.add(t);const r=Rf(914),a=oc(256,128,l=>{for(let u=0;u<18;u+=1){const d=35+r()*185,p=42+r()*48,h=24+r()*35,g=l.createRadialGradient(d,p,0,d,p,h);g.addColorStop(0,"rgba(255,250,237,0.38)"),g.addColorStop(1,"rgba(255,250,237,0)"),l.fillStyle=g,l.fillRect(0,0,256,128)}});for(let l=0;l<(this.lowQuality?4:34);l+=1){const u=new o0({map:a,transparent:!0,opacity:.48,depthWrite:!1,fog:!0}),d=new eg(u),p=-400+r()*(Ci+900);d.position.set(ua(p)+(r()-.5)*2100,230+r()*260,-p),d.scale.set(300+r()*330,120+r()*120,1),this.clouds.add(d)}return this.scene.add(this.clouds),t}buildTerrain(){const e=this.lowQuality?100:196,t=this.lowQuality?28:52,r=[],a=[],l=[],u=new at(4545597),d=new at(7633515);for(let g=0;g<=e;g+=1){const v=-350+g/e*(Ci+900);for(let x=0;x<=t;x+=1){const S=-650+x/t*1300,w=ec(v,S);r.push(ua(v)+S,w,-v);const E=Sx.clamp(w/95,0,1),y=u.clone().lerp(d,E).multiplyScalar(.88+Math.sin(v*.19+S)*.035);if(a.push(y.r,y.g,y.b),g<e&&x<t){const _=g*(t+1)+x,P=_+t+1;l.push(_,P,_+1,P,P+1,_+1)}}}const p=new hn;p.setAttribute("position",new zt(r,3)),p.setAttribute("color",new zt(a,3)),p.setIndex(l),p.computeVertexNormals();const h=new At(p,new to({vertexColors:!0}));h.receiveShadow=!0,this.scene.add(h)}update(e,t,r,a,l,u){const d=$t(e,0,0);if(this.locomotive.position.copy(d.position),this.locomotive.quaternion.setFromUnitVectors(Rr,d.tangent),this.locomotive.visible=r==="chase",this.cab.visible=r==="cab",r==="cab"){const p=Math.min(1,t/24),h=$t(e-1.25,0,3.46+Math.sin(l*13.2)*.009*p);h.position.addScaledVector(h.normal,Math.sin(l*3.7)*.018*p),this.camera.position.copy(h.position),this.camera.up.copy(Jl),this.camera.lookAt($t(e+135,0,3.12).position)}else{const p=$t(e+15,9.5,6.2);this.camera.position.copy(p.position),this.camera.up.copy(Jl),this.camera.lookAt($t(e-5.5,0,2.15).position)}this.sky.position.copy(this.camera.position),this.clouds.position.x=Math.sin(l*.012)*18,this.sun.position.copy(d.position).add(new V(-180,240,110)),this.sunTarget.position.copy(d.position),this.headlight.position.copy($t(e+.2,0,1.55).position),this.headlightTarget.position.copy($t(e+110,0,.4).position),this.headlight.visible=a&&!this.lowQuality,this.headlight.intensity=a?650:0,this.wheels.forEach(p=>p.rotateY(-(t*u)/.48))}render(){this.renderer.render(this.scene,this.camera)}dispose(){const e=new Set,t=new Set,r=new Set;this.scene.traverse(a=>{(a instanceof At||a instanceof bd)&&e.add(a.geometry),(a instanceof At||a instanceof bd||a instanceof eg)&&(Array.isArray(a.material)?a.material:[a.material]).forEach(u=>t.add(u))}),t.forEach(a=>{Object.values(a).forEach(l=>{l instanceof vn&&r.add(l)}),a.dispose()}),r.forEach(a=>a.dispose()),e.forEach(a=>a.dispose()),this.renderer.dispose(),this.renderer.domElement.remove()}}class tw{world;audio=new x_;onSnapshot;onNotice;animationFrame=0;lastFrame=performance.now();lastUiUpdate=0;speed=0;acceleration=0;throttle=0;brake=0;distance=0;elapsed=0;score=100;started=!1;paused=!1;completed=!1;succeeded=!1;emergency=!1;stopHold=0;stopError=0;lights=!0;muted=!1;camera="cab";currentZoneStart=0;warnedZone=-1;wasOverspeed=!1;constructor(e,t,r){this.onSnapshot=t,this.onNotice=r,this.world=new ew(e),window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("resize",this.handleResize),this.emitSnapshot(),this.animationFrame=requestAnimationFrame(this.frame)}start(){this.completed&&this.reset(),this.started=!0,this.paused=!1,this.audio.start(),this.onNotice("机车自检完成，可以缓解制动并提升牵引","success"),this.emitSnapshot()}reset(){this.speed=0,this.acceleration=0,this.throttle=0,this.brake=0,this.distance=0,this.elapsed=0,this.score=100,this.completed=!1,this.succeeded=!1,this.emergency=!1,this.stopHold=0,this.stopError=0,this.currentZoneStart=0,this.warnedZone=-1,this.wasOverspeed=!1,this.paused=!1,this.started=!0,this.emitSnapshot()}togglePause(){!this.started||this.completed||(this.paused=!this.paused,this.emitSnapshot())}setThrottle(e){this.throttle=Math.round(Math.min(8,Math.max(0,e))),this.emitSnapshot()}adjustThrottle(e){this.setThrottle(this.throttle+e)}setBrake(e){this.brake=Math.min(1,Math.max(0,e)),this.brake<.75&&(this.emergency=!1),this.emitSnapshot()}applyEmergency(){!this.started||this.completed||(this.throttle=0,this.brake=1,this.emergency||(this.score=Math.max(0,this.score-8),this.audio.brake(),this.onNotice("紧急制动已施加，已扣除 8 分","warning")),this.emergency=!0,this.emitSnapshot())}horn(){!this.started||this.paused||this.audio.start().then(()=>this.audio.horn())}toggleCamera(){this.camera=this.camera==="cab"?"chase":"cab",this.emitSnapshot()}toggleLights(){this.lights=!this.lights,this.emitSnapshot()}toggleMute(){this.muted=this.audio.toggleMute(),this.emitSnapshot()}currentLimit(){let e=is[0].limit;for(const t of is)this.distance>=t.start&&(e=t.limit);return e}updatePhysics(e){const t=this.speed,r=this.throttle>0&&!this.emergency?this.throttle/8*1.16*Math.max(.18,1-this.speed/72):0,a=this.emergency?2.35:this.brake*1.38,l=this.speed>.03?.012+this.speed*.0012+this.speed*this.speed*105e-6:0,u=Math.sin(this.distance*.0011)*.028;this.acceleration=r-a-l-u,this.speed=Math.min(48,Math.max(0,this.speed+this.acceleration*e)),this.speed===0&&this.acceleration<0&&(this.acceleration=0),this.distance+=(t+this.speed)*.5*e,this.elapsed+=e;const d=this.speed*3.6,p=this.currentLimit(),h=d>p+3;h?(this.score=Math.max(0,this.score-e*1.05),this.wasOverspeed||this.onNotice(`当前限速 ${p} km/h，请立即减速`,"warning")):this.wasOverspeed&&this.onNotice("速度已回落至允许范围","info"),this.wasOverspeed=h;const g=[...is].reverse().find(S=>this.distance>=S.start)??is[0];g.start!==this.currentZoneStart&&(this.currentZoneStart=g.start,this.onNotice(`进入 ${g.limit} km/h 限速区段`,"info"));const v=is.find(S=>S.start>this.distance+.1);v&&v.limit<g.limit&&v.start-this.distance<260&&this.warnedZone!==v.start&&(this.warnedZone=v.start,this.onNotice(`前方 ${Math.ceil(v.start-this.distance)} m 限速 ${v.limit} km/h`,"warning")),Math.abs(this.distance-Cr)<=24&&this.speed<.28?(this.stopHold+=e,this.stopHold>=2.5&&(this.completed=!0,this.succeeded=!0,this.speed=0,this.throttle=0,this.brake=1,this.stopError=Math.abs(this.distance-Cr),this.score=Math.max(0,Math.round(this.score-this.stopError*.18)),this.audio.brake(),this.onNotice(`云溪站停靠完成，停车误差 ${this.stopError.toFixed(1)} m`,"success"))):this.stopHold=0,!this.completed&&(this.distance>Cr+45||this.distance>=Ci)&&(this.completed=!0,this.succeeded=!1,this.throttle=0,this.brake=1,this.stopError=Math.abs(this.distance-Cr),this.score=Math.min(35,Math.round(this.score)),this.onNotice("已越过停车点，本次值乘结束","warning"))}snapshot(){const e=this.currentLimit(),t=is.find(r=>r.start>this.distance+.1);return{started:this.started,paused:this.paused,completed:this.completed,succeeded:this.succeeded,stopError:this.stopError,speed:this.speed*3.6,acceleration:this.acceleration,throttle:this.throttle,brake:Math.round(this.brake*100),distance:this.distance,progress:Math.min(1,this.distance/Cr),limit:e,nextLimit:t?.limit??e,nextLimitDistance:t?Math.max(0,t.start-this.distance):0,stationDistance:Cr-this.distance,camera:this.camera,lights:this.lights,muted:this.muted,score:Math.round(this.score),overspeed:this.wasOverspeed,emergency:this.emergency,stopHold:this.stopHold,elapsed:this.elapsed}}emitSnapshot(){this.onSnapshot(this.snapshot())}frame=e=>{const t=Math.min(.2,Math.max(0,(e-this.lastFrame)/1e3));this.lastFrame=e,this.started&&!this.paused&&!this.completed&&this.updatePhysics(t),this.world.update(this.distance,this.speed,this.camera,this.lights,this.elapsed,t),this.audio.update(this.started&&!this.paused?this.speed*3.6:0,this.paused?0:this.throttle),this.world.render(),e-this.lastUiUpdate>90&&(this.lastUiUpdate=e,this.emitSnapshot()),this.animationFrame=requestAnimationFrame(this.frame)};handleKeyDown=e=>{const t=e.target;if(!(t&&["INPUT","TEXTAREA","SELECT"].includes(t.tagName)||!["Enter","KeyW","KeyS","ArrowUp","ArrowDown","Space","KeyH","KeyC","KeyL","KeyM","KeyP","Escape","KeyR"].includes(e.code))&&(e.preventDefault(),!(e.repeat&&!["ArrowUp","ArrowDown"].includes(e.code)))){if(e.code==="Enter"&&(!this.started||this.completed)){this.start();return}if(e.code==="KeyR"&&this.completed){this.start();return}if(this.started)switch(e.code){case"KeyW":this.adjustThrottle(1);break;case"KeyS":this.adjustThrottle(-1);break;case"ArrowUp":this.setBrake(this.brake-.125);break;case"ArrowDown":this.setBrake(this.brake+.125);break;case"Space":this.applyEmergency();break;case"KeyH":this.horn();break;case"KeyC":this.toggleCamera();break;case"KeyL":this.toggleLights();break;case"KeyM":this.toggleMute();break;case"KeyP":case"Escape":this.togglePause();break}}};handleResize=()=>this.world.resize();dispose(){cancelAnimationFrame(this.animationFrame),window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("resize",this.handleResize),this.audio.dispose(),this.world.dispose()}}function nw({speed:s,acceleration:e}){const t=Math.min(1,Math.max(0,s/160));return L.jsxs("div",{className:"speedometer",role:"meter","aria-label":"当前速度","aria-valuemin":0,"aria-valuemax":160,"aria-valuenow":Math.round(s),children:[L.jsxs("svg",{viewBox:"0 0 180 180","aria-hidden":"true",children:[L.jsx("defs",{children:L.jsxs("linearGradient",{id:"speed-arc",x1:"0",y1:"1",x2:"1",y2:"0",children:[L.jsx("stop",{offset:"0",stopColor:"#8bbdb3"}),L.jsx("stop",{offset:"0.72",stopColor:"#f2bc55"}),L.jsx("stop",{offset:"1",stopColor:"#ff6652"})]})}),L.jsx("circle",{className:"gauge-track",cx:"90",cy:"90",r:"69",pathLength:"100",strokeDasharray:"75 25",transform:"rotate(135 90 90)"}),L.jsx("circle",{className:"gauge-value",cx:"90",cy:"90",r:"69",pathLength:"100",strokeDasharray:`${t*75} 100`,transform:"rotate(135 90 90)"}),Array.from({length:9},(r,a)=>{const l=a*20,u=(135+l/160*270)*(Math.PI/180),d=a%2===0?57:61;return L.jsx("line",{className:"gauge-tick",x1:90+Math.cos(u)*d,y1:90+Math.sin(u)*d,x2:90+Math.cos(u)*65,y2:90+Math.sin(u)*65},l)})]}),L.jsxs("div",{className:"speed-readout",children:[L.jsx("strong",{children:Math.round(s).toString().padStart(2,"0")}),L.jsx("span",{children:"km/h"})]}),L.jsxs("div",{className:`acceleration ${e>.04?"positive":e<-.04?"negative":""}`,children:[e>=0?"+":"",e.toFixed(2)," ",L.jsx("small",{children:"m/s²"})]})]})}function Ug({label:s,value:e,max:t,step:r,display:a,disabled:l,onChange:u}){return L.jsxs("div",{className:"lever-control",children:[L.jsx("span",{className:"lever-label",children:s}),L.jsx("button",{type:"button","aria-label":`增加${s}`,disabled:l,onClick:()=>u(Math.min(t,e+r)),children:L.jsx(u_,{size:15})}),L.jsx("input",{"aria-label":s,className:"lever-range",type:"range",min:"0",max:t,step:r,value:e,disabled:l,onChange:d=>u(Number(d.target.value)),style:{"--level":`${e/t*100}%`}}),L.jsx("button",{type:"button","aria-label":`减少${s}`,disabled:l,onClick:()=>u(Math.max(0,e-r)),children:L.jsx(c_,{size:15})}),L.jsx("strong",{children:a})]})}function iw(){const s=Rn.useRef(null),e=Rn.useRef(null),t=Rn.useRef(null),r=Rn.useRef(null),[a,l]=Rn.useState(ZE),[u,d]=Rn.useState(null),[p,h]=Rn.useState(!1),[g,v]=Rn.useState(""),x=Rn.useCallback((P,D="info")=>{r.current&&clearTimeout(r.current),d({id:Date.now(),message:P,tone:D}),r.current=setTimeout(()=>d(null),3400)},[]);Rn.useEffect(()=>{if(s.current)try{const P=new tw(s.current,l,x);return t.current=P,()=>{P.dispose(),t.current=null,r.current&&clearTimeout(r.current)}}catch{v("当前浏览器未能启动 3D 渲染，请开启硬件加速后重试。")}},[x]);const S=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await e.current?.requestFullscreen()}catch{x("浏览器未允许全屏，仍可继续驾驶","info")}},w=!a.started||a.paused||a.completed,E=P=>`${Math.floor(P/60).toString().padStart(2,"0")}:${Math.floor(P%60).toString().padStart(2,"0")}`,y=a.stationDistance>=1e3?`${(a.stationDistance/1e3).toFixed(1)} km`:`${Math.max(0,Math.round(a.stationDistance))} m`,_=a.score>=95?"S":a.score>=85?"A":a.score>=70?"B":"C";return L.jsxs("main",{className:"game-shell",ref:e,"aria-label":"铁驭 3D 火车驾驶游戏",children:[L.jsx("div",{className:"scene-container",ref:s}),L.jsx("div",{className:"windshield-vignette","aria-hidden":"true"}),L.jsxs("header",{className:"topbar",children:[L.jsxs("div",{className:"brand-lockup",children:[L.jsx("div",{className:"brand-mark",children:L.jsx(wl,{size:22,strokeWidth:1.7})}),L.jsxs("div",{children:[L.jsx("strong",{children:"铁驭"}),L.jsx("span",{children:"RAIL DRIVER / 01"})]})]}),L.jsxs("div",{className:"top-route",children:[L.jsx("span",{children:"沪西山线"}),L.jsx("i",{}),L.jsx("strong",{children:"K706 次"}),L.jsx("i",{}),L.jsx("span",{children:"青石 — 云溪"})]}),L.jsxs("div",{className:"top-actions",children:[L.jsxs("div",{className:"weather",children:[L.jsx(f_,{size:17}),L.jsxs("span",{children:["17:42",L.jsx("br",{}),L.jsx("small",{children:"薄雾 · 18°C"})]})]}),L.jsx("button",{type:"button",className:"icon-button","aria-label":"操作帮助",onClick:()=>h(!0),children:L.jsx(d_,{size:19})}),L.jsx("button",{type:"button",className:"icon-button","aria-label":"切换全屏",onClick:()=>{S()},children:L.jsx(h_,{size:18})})]})]}),!a.started&&!g&&L.jsxs("section",{className:"start-screen","aria-labelledby":"game-title",children:[L.jsxs("div",{className:"start-content",children:[L.jsxs("div",{className:"ready-label",children:[L.jsx("span",{})," HXD3D · 0607 / 机车已就绪"]}),L.jsxs("h1",{id:"game-title",children:["铁驭",L.jsx("span",{children:"RAIL DRIVER"})]}),L.jsxs("p",{className:"start-lead",children:["握住主控手柄，穿过沪西山谷。",L.jsx("br",{}),"这一次，钢轨的尽头由你抵达。"]}),L.jsxs("button",{type:"button",className:"start-button",onClick:()=>t.current?.start(),children:[L.jsx(id,{size:20,fill:"currentColor"}),L.jsxs("span",{children:["启动机车",L.jsx("small",{children:"START SERVICE"})]}),L.jsx("kbd",{children:"ENTER"})]}),L.jsxs("div",{className:"quick-keys","aria-label":"基础操作",children:[L.jsxs("span",{children:[L.jsx("kbd",{children:"W"}),L.jsx("kbd",{children:"S"}),"牵引级位"]}),L.jsxs("span",{children:[L.jsx("kbd",{children:"↑"}),L.jsx("kbd",{children:"↓"}),"空气制动"]}),L.jsxs("span",{children:[L.jsx("kbd",{children:"C"}),"切换视角"]})]})]}),L.jsxs("aside",{className:"assignment-card",children:[L.jsxs("div",{className:"assignment-heading",children:[L.jsx("span",{children:"本次值乘"}),L.jsx("strong",{children:"K706"})]}),L.jsxs("div",{className:"assignment-route",children:[L.jsxs("div",{children:[L.jsx("i",{}),L.jsxs("span",{children:["青石",L.jsx("small",{children:"K117+000"})]}),L.jsx("time",{children:"17:42"})]}),L.jsx("b",{}),L.jsxs("div",{children:[L.jsx("i",{}),L.jsxs("span",{children:["云溪",L.jsx("small",{children:"K121+040"})]}),L.jsx("time",{children:"终点"})]})]}),L.jsxs("dl",{children:[L.jsxs("div",{children:[L.jsx("dt",{children:"里程"}),L.jsx("dd",{children:"4.04 km"})]}),L.jsxs("div",{children:[L.jsx("dt",{children:"最高限速"}),L.jsx("dd",{children:"140 km/h"})]}),L.jsxs("div",{children:[L.jsx("dt",{children:"任务"}),L.jsx("dd",{children:"安全驾驶 · 对位停车"})]})]}),L.jsxs("p",{children:[L.jsx(nd,{size:14})," 在云溪站停车标 ±24 m 内停稳 2.5 秒"]})]}),L.jsx("div",{className:"start-footnote",children:"PROCEDURAL 3D · REAL-TIME PHYSICS · HEADPHONES RECOMMENDED"})]}),a.started&&!a.completed&&L.jsxs(L.Fragment,{children:[L.jsxs("div",{className:"running-meta",children:[L.jsxs("div",{className:"signal-status",children:[L.jsx("i",{}),L.jsxs("span",{children:["绿灯",L.jsx("small",{children:"正线空闲"})]})]}),L.jsxs("div",{className:"run-number",children:[L.jsx("span",{children:"HXD3D"}),L.jsx("strong",{children:"0607"})]}),L.jsxs("div",{className:"run-score",children:[L.jsx("span",{children:"安全评分"}),L.jsx("strong",{children:a.score})]})]}),(a.overspeed||a.emergency)&&L.jsxs("div",{className:`warning-banner ${a.emergency?"emergency":""}`,role:"alert",children:[L.jsx(Tl,{size:18}),L.jsx("span",{children:a.emergency?"紧急制动 / 保持至列车停稳":`超速运行 / 限速 ${a.limit} km/h`})]}),L.jsxs("aside",{className:"route-panel","aria-label":"运行任务",children:[L.jsxs("div",{className:"panel-kicker",children:[L.jsx("span",{children:"运行任务"}),L.jsx("strong",{children:E(a.elapsed)})]}),L.jsxs("div",{className:"next-station",children:[L.jsx(nd,{size:18}),L.jsxs("div",{children:[L.jsx("small",{children:"下一停车站"}),L.jsx("strong",{children:"云溪站"})]}),L.jsx("b",{children:y})]}),L.jsxs("div",{className:"route-progress","aria-label":`行程完成 ${Math.round(a.progress*100)}%`,children:[L.jsxs("div",{className:"station-labels",children:[L.jsx("span",{children:"青石"}),L.jsx("span",{children:"云溪"})]}),L.jsxs("div",{className:"rail-line",children:[L.jsx("i",{className:"origin"}),L.jsx("i",{className:"destination"}),L.jsx("span",{style:{left:`${a.progress*100}%`},children:L.jsx(wl,{size:13})})]})]}),L.jsxs("div",{className:"limit-grid",children:[L.jsxs("div",{children:[L.jsx("span",{className:"limit-disc",children:a.limit}),L.jsxs("p",{children:["当前限速",L.jsx("small",{children:"LIMIT NOW"})]})]}),L.jsxs("div",{children:[L.jsx("span",{className:"limit-disc next",children:a.nextLimit}),L.jsxs("p",{children:[a.nextLimitDistance>0?`${Math.ceil(a.nextLimitDistance)} m 后`:"终点区段",L.jsx("small",{children:"NEXT LIMIT"})]})]})]}),L.jsxs("div",{className:"braking-hint",children:[L.jsx(Tm,{size:15}),L.jsx("span",{children:a.stationDistance<500?"进站制动注意":a.nextLimit<a.limit?"前方降低限速":"按限速运行"}),L.jsx("small",{children:a.stationDistance<500?"提前减速，避免越过停车标":"留意线路标志"})]}),Math.abs(a.stationDistance)<=24&&a.stopHold>0&&L.jsxs("div",{className:"stop-hold",children:[L.jsxs("span",{children:["保持停稳 ",a.stopHold.toFixed(1)," / 2.5 s"]}),L.jsx("i",{children:L.jsx("b",{style:{width:`${Math.min(100,a.stopHold/2.5*100)}%`}})})]})]}),L.jsxs("section",{className:"control-deck","aria-label":"机车驾驶台",children:[L.jsxs("div",{className:"speed-unit",children:[L.jsxs("div",{className:"deck-caption",children:[L.jsx("span",{children:"速度监控"}),L.jsx("small",{children:"VELOCITY"})]}),L.jsx(nw,{speed:a.speed,acceleration:a.acceleration})]}),L.jsxs("div",{className:"master-unit",children:[L.jsxs("div",{className:"deck-caption",children:[L.jsx("span",{children:"主控手柄"}),L.jsx("small",{children:"MASTER CONTROL"})]}),L.jsxs("div",{className:"levers",children:[L.jsx(Ug,{label:"牵引",value:a.throttle,max:8,step:1,display:`N${a.throttle}`,disabled:w,onChange:P=>t.current?.setThrottle(P)}),L.jsx(Ug,{label:"制动",value:a.brake,max:100,step:12.5,display:`${a.brake}%`,disabled:w,onChange:P=>t.current?.setBrake(P/100)})]}),L.jsxs("div",{className:"lever-key-hints",children:[L.jsxs("span",{children:[L.jsx("kbd",{children:"W"})," / ",L.jsx("kbd",{children:"S"})]}),L.jsxs("span",{children:[L.jsx("kbd",{children:"↑"})," / ",L.jsx("kbd",{children:"↓"})]})]})]}),L.jsxs("div",{className:"action-unit",children:[L.jsxs("div",{className:"deck-caption",children:[L.jsx("span",{children:"司机操作"}),L.jsx("small",{children:"CAB CONTROLS"})]}),L.jsxs("div",{className:"action-grid",children:[L.jsxs("button",{type:"button",className:a.camera==="chase"?"active":"",disabled:!a.started||a.completed,onClick:()=>t.current?.toggleCamera(),title:"快捷键 C",children:[L.jsx(l_,{size:18}),L.jsx("span",{children:a.camera==="cab"?"司机视角":"车外视角"}),L.jsx("kbd",{children:"C"})]}),L.jsxs("button",{type:"button",disabled:w,onClick:()=>t.current?.horn(),title:"快捷键 H",children:[L.jsx(m_,{size:18}),L.jsx("span",{children:"鸣笛"}),L.jsx("kbd",{children:"H"})]}),L.jsxs("button",{type:"button",className:a.lights?"active":"",disabled:!a.started||a.completed,onClick:()=>t.current?.toggleLights(),title:"快捷键 L",children:[L.jsx(p_,{size:18}),L.jsx("span",{children:"前照灯"}),L.jsx("kbd",{children:"L"})]}),L.jsxs("button",{type:"button",disabled:!a.started||a.completed,onClick:()=>t.current?.toggleMute(),title:"快捷键 M",children:[a.muted?L.jsx(v_,{size:18}):L.jsx(g_,{size:18}),L.jsx("span",{children:a.muted?"已静音":"声音"}),L.jsx("kbd",{children:"M"})]}),L.jsxs("button",{type:"button",className:a.paused?"active":"",onClick:()=>t.current?.togglePause(),title:"快捷键 P",children:[a.paused?L.jsx(id,{size:18}):L.jsx(Am,{size:18}),L.jsx("span",{children:a.paused?"继续":"暂停"}),L.jsx("kbd",{children:"P"})]})]}),L.jsxs("button",{type:"button",className:"emergency-button",disabled:w,onClick:()=>t.current?.applyEmergency(),children:[L.jsx(Tl,{size:17}),L.jsx("strong",{children:"紧急制动"}),L.jsx("span",{children:"SPACE"})]})]})]})]}),a.paused&&!a.completed&&L.jsx("section",{className:"modal-shade",role:"dialog","aria-modal":"true","aria-labelledby":"pause-title",children:L.jsxs("div",{className:"pause-card",children:[L.jsx("span",{className:"modal-kicker",children:"DRIVER'S CAB / STANDBY"}),L.jsx(Am,{size:30}),L.jsx("h2",{id:"pause-title",children:"列车已暂停"}),L.jsx("p",{children:"物理时钟与运行任务已停止。"}),L.jsxs("button",{type:"button",className:"primary-action",onClick:()=>t.current?.togglePause(),children:[L.jsx(id,{size:17}),"继续驾驶 ",L.jsx("kbd",{children:"P"})]}),L.jsxs("button",{type:"button",className:"text-action",onClick:()=>t.current?.reset(),children:[L.jsx(Rm,{size:15}),"重新开始本次值乘"]})]})}),a.completed&&L.jsx("section",{className:"modal-shade completion-shade",role:"dialog","aria-modal":"true","aria-labelledby":"complete-title",children:L.jsxs("div",{className:"completion-card",children:[L.jsx("span",{className:"modal-kicker",children:"K706 / 云溪站 / 行程报告"}),L.jsxs("div",{className:"completion-heading",children:[L.jsxs("div",{children:[L.jsx("small",{children:a.succeeded?"SERVICE COMPLETE":"SERVICE REVIEW"}),L.jsx("h2",{id:"complete-title",children:a.succeeded?"值乘完成":"越过停车点"}),L.jsx("p",{children:a.succeeded?"列车已安全抵达云溪站。":"提前施加制动，在停车标前将列车停稳。"})]}),L.jsx("strong",{className:"grade-badge",children:_})]}),L.jsxs("div",{className:"report-grid",children:[L.jsxs("div",{children:[L.jsx("span",{children:"安全评分"}),L.jsxs("strong",{children:[a.score,L.jsx("small",{children:"/ 100"})]})]}),L.jsxs("div",{children:[L.jsx("span",{children:"运行时间"}),L.jsx("strong",{children:E(a.elapsed)})]}),L.jsxs("div",{children:[L.jsx("span",{children:"停车误差"}),L.jsxs("strong",{children:[a.stopError.toFixed(1),L.jsx("small",{children:" m"})]})]})]}),L.jsxs("div",{className:"report-note",children:[L.jsx(wl,{size:18}),L.jsx("span",{children:a.succeeded?"平稳、准确、遵守限速，是每一位司机的准则。":"提示：最后 500 m 将牵引归零，并根据速度逐步增加制动。"})]}),L.jsxs("button",{type:"button",className:"primary-action",onClick:()=>t.current?.start(),children:[L.jsx(Rm,{size:17}),"再次值乘 ",L.jsx("kbd",{children:"ENTER"})]})]})}),p&&L.jsx("section",{className:"modal-shade help-shade",role:"dialog","aria-modal":"true","aria-labelledby":"help-title",onClick:()=>h(!1),children:L.jsxs("div",{className:"help-card",onClick:P=>P.stopPropagation(),children:[L.jsx("button",{type:"button",className:"close-button","aria-label":"关闭帮助",onClick:()=>h(!1),children:L.jsx(__,{size:20})}),L.jsx("span",{className:"modal-kicker",children:"DRIVER'S HANDBOOK / 01"}),L.jsx("h2",{id:"help-title",children:"司机操作手册"}),L.jsx("p",{children:"牵引与制动相互独立。进站前先降低牵引，再平稳施加制动。"}),L.jsxs("div",{className:"help-grid",children:[L.jsxs("div",{children:[L.jsxs("span",{children:[L.jsx("kbd",{children:"W"}),L.jsx("kbd",{children:"S"})]}),L.jsx("strong",{children:"牵引加级 / 减级"})]}),L.jsxs("div",{children:[L.jsxs("span",{children:[L.jsx("kbd",{children:"↑"}),L.jsx("kbd",{children:"↓"})]}),L.jsx("strong",{children:"缓解 / 施加制动"})]}),L.jsxs("div",{children:[L.jsx("span",{children:L.jsx("kbd",{children:"Space"})}),L.jsx("strong",{children:"紧急制动"})]}),L.jsxs("div",{children:[L.jsx("span",{children:L.jsx("kbd",{children:"C"})}),L.jsx("strong",{children:"司机 / 车外视角"})]}),L.jsxs("div",{children:[L.jsx("span",{children:L.jsx("kbd",{children:"H"})}),L.jsx("strong",{children:"风笛鸣笛"})]}),L.jsxs("div",{children:[L.jsx("span",{children:L.jsx("kbd",{children:"L"})}),L.jsx("strong",{children:"前照灯开关"})]}),L.jsxs("div",{children:[L.jsx("span",{children:L.jsx("kbd",{children:"M"})}),L.jsx("strong",{children:"声音开关"})]}),L.jsxs("div",{children:[L.jsx("span",{children:L.jsx("kbd",{children:"P"})}),L.jsx("strong",{children:"暂停 / 继续"})]})]}),L.jsxs("div",{className:"help-tip",children:[L.jsx(nd,{size:16}),L.jsx("span",{children:"终点云溪站设有 48 m 停车区，停稳并保持 2.5 秒即可完成值乘。超速与紧急制动会影响评分。"})]})]})}),L.jsx("div",{className:"notice-region","aria-live":"polite","aria-atomic":"true",children:u&&L.jsxs("div",{className:`toast ${u.tone}`,children:[u.tone==="warning"?L.jsx(Tl,{size:17}):u.tone==="success"?L.jsx(wl,{size:17}):L.jsx(Tm,{size:17}),L.jsx("span",{children:u.message})]},u.id)}),g&&L.jsxs("div",{className:"fatal-error",role:"alert",children:[L.jsx(Tl,{size:24}),L.jsx("strong",{children:"无法启动机车"}),L.jsx("p",{children:g})]})]})}const v0=document.getElementById("root");if(!v0)throw new Error("Missing #root element");r_.createRoot(v0).render(L.jsx(Rn.StrictMode,{children:L.jsx(iw,{})}));
