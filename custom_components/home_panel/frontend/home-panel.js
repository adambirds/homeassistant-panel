var n8=Object.create;var b7=Object.defineProperty;var A8=Object.getOwnPropertyDescriptor;var s8=Object.getOwnPropertyNames;var d8=Object.getPrototypeOf,l8=Object.prototype.hasOwnProperty;var p8=(a,e)=>()=>{try{return e||a((e={exports:{}}).exports,e),e.exports}catch(r){throw e=0,r}};var m8=(a,e,r,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let o of s8(e))!l8.call(a,o)&&o!==r&&b7(a,o,{get:()=>e[o],enumerable:!(i=A8(e,o))||i.enumerable});return a};var v8=(a,e,r)=>(r=a!=null?n8(d8(a)):{},m8(e||!a||!a.__esModule?b7(r,"default",{value:a,enumerable:!0}):r,a));var O9=p8(($5,_9)=>{(function(a,e){typeof $5=="object"&&typeof _9<"u"?e($5):typeof define=="function"&&define.amd?define(["exports"],e):(a=typeof globalThis<"u"?globalThis:a||self,e(a.leaflet={}))})($5,(function(a){"use strict";var e="1.9.4";function r(C){var H,V,t,M;for(V=1,t=arguments.length;V<t;V++){M=arguments[V];for(H in M)C[H]=M[H]}return C}var i=Object.create||(function(){function C(){}return function(H){return C.prototype=H,new C}})();function o(C,H){var V=Array.prototype.slice;if(C.bind)return C.bind.apply(C,V.call(arguments,1));var t=V.call(arguments,2);return function(){return C.apply(H,t.length?t.concat(V.call(arguments)):arguments)}}var n=0;function s(C){return"_leaflet_id"in C||(C._leaflet_id=++n),C._leaflet_id}function p(C,H,V){var t,M,A,l;return l=function(){t=!1,M&&(A.apply(V,M),M=!1)},A=function(){t?M=arguments:(C.apply(V,arguments),setTimeout(l,H),t=!0)},A}function u(C,H,V){var t=H[1],M=H[0],A=t-M;return C===t&&V?C:((C-M)%A+A)%A+M}function Z(){return!1}function g(C,H){if(H===!1)return C;var V=Math.pow(10,H===void 0?6:H);return Math.round(C*V)/V}function f(C){return C.trim?C.trim():C.replace(/^\s+|\s+$/g,"")}function b(C){return f(C).split(/\s+/)}function T(C,H){Object.prototype.hasOwnProperty.call(C,"options")||(C.options=C.options?i(C.options):{});for(var V in H)C.options[V]=H[V];return C.options}function W1(C,H,V){var t=[];for(var M in C)t.push(encodeURIComponent(V?M.toUpperCase():M)+"="+encodeURIComponent(C[M]));return(!H||H.indexOf("?")===-1?"?":"&")+t.join("&")}var F9=/\{ *([\w_ -]+) *\}/g;function l0(C,H){return C.replace(F9,function(V,t){var M=H[t];if(M===void 0)throw new Error("No value provided for variable "+V);return typeof M=="function"&&(M=M(H)),M})}var m1=Array.isArray||function(C){return Object.prototype.toString.call(C)==="[object Array]"};function N5(C,H){for(var V=0;V<C.length;V++)if(C[V]===H)return V;return-1}var C5="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function z5(C){return window["webkit"+C]||window["moz"+C]||window["ms"+C]}var p0=0;function m0(C){var H=+new Date,V=Math.max(0,16-(H-p0));return p0=H+V,window.setTimeout(C,V)}var I5=window.requestAnimationFrame||z5("RequestAnimationFrame")||m0,v0=window.cancelAnimationFrame||z5("CancelAnimationFrame")||z5("CancelRequestAnimationFrame")||function(C){window.clearTimeout(C)};function i1(C,H,V){if(V&&I5===m0)C.call(H);else return I5.call(window,o(C,H))}function s1(C){C&&v0.call(window,C)}var $9={__proto__:null,extend:r,create:i,bind:o,get lastId(){return n},stamp:s,throttle:p,wrapNum:u,falseFn:Z,formatNum:g,trim:f,splitWords:b,setOptions:T,getParamString:W1,template:l0,isArray:m1,indexOf:N5,emptyImageUrl:C5,requestFn:I5,cancelFn:v0,requestAnimFrame:i1,cancelAnimFrame:s1};function g1(){}g1.extend=function(C){var H=function(){T(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},V=H.__super__=this.prototype,t=i(V);t.constructor=H,H.prototype=t;for(var M in this)Object.prototype.hasOwnProperty.call(this,M)&&M!=="prototype"&&M!=="__super__"&&(H[M]=this[M]);return C.statics&&r(H,C.statics),C.includes&&(D9(C.includes),r.apply(null,[t].concat(C.includes))),r(t,C),delete t.statics,delete t.includes,t.options&&(t.options=V.options?i(V.options):{},r(t.options,C.options)),t._initHooks=[],t.callInitHooks=function(){if(!this._initHooksCalled){V.callInitHooks&&V.callInitHooks.call(this),this._initHooksCalled=!0;for(var A=0,l=t._initHooks.length;A<l;A++)t._initHooks[A].call(this)}},H},g1.include=function(C){var H=this.prototype.options;return r(this.prototype,C),C.options&&(this.prototype.options=H,this.mergeOptions(C.options)),this},g1.mergeOptions=function(C){return r(this.prototype.options,C),this},g1.addInitHook=function(C){var H=Array.prototype.slice.call(arguments,1),V=typeof C=="function"?C:function(){this[C].apply(this,H)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(V),this};function D9(C){if(!(typeof L>"u"||!L||!L.Mixin)){C=m1(C)?C:[C];for(var H=0;H<C.length;H++)C[H]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var A1={on:function(C,H,V){if(typeof C=="object")for(var t in C)this._on(t,C[t],H);else{C=b(C);for(var M=0,A=C.length;M<A;M++)this._on(C[M],H,V)}return this},off:function(C,H,V){if(!arguments.length)delete this._events;else if(typeof C=="object")for(var t in C)this._off(t,C[t],H);else{C=b(C);for(var M=arguments.length===1,A=0,l=C.length;A<l;A++)M?this._off(C[A]):this._off(C[A],H,V)}return this},_on:function(C,H,V,t){if(typeof H!="function"){console.warn("wrong listener type: "+typeof H);return}if(this._listens(C,H,V)===!1){V===this&&(V=void 0);var M={fn:H,ctx:V};t&&(M.once=!0),this._events=this._events||{},this._events[C]=this._events[C]||[],this._events[C].push(M)}},_off:function(C,H,V){var t,M,A;if(this._events&&(t=this._events[C],!!t)){if(arguments.length===1){if(this._firingCount)for(M=0,A=t.length;M<A;M++)t[M].fn=Z;delete this._events[C];return}if(typeof H!="function"){console.warn("wrong listener type: "+typeof H);return}var l=this._listens(C,H,V);if(l!==!1){var m=t[l];this._firingCount&&(m.fn=Z,this._events[C]=t=t.slice()),t.splice(l,1)}}},fire:function(C,H,V){if(!this.listens(C,V))return this;var t=r({},H,{type:C,target:this,sourceTarget:H&&H.sourceTarget||this});if(this._events){var M=this._events[C];if(M){this._firingCount=this._firingCount+1||1;for(var A=0,l=M.length;A<l;A++){var m=M[A],v=m.fn;m.once&&this.off(C,v,m.ctx),v.call(m.ctx||this,t)}this._firingCount--}}return V&&this._propagateEvent(t),this},listens:function(C,H,V,t){typeof C!="string"&&console.warn('"string" type argument expected');var M=H;typeof H!="function"&&(t=!!H,M=void 0,V=void 0);var A=this._events&&this._events[C];if(A&&A.length&&this._listens(C,M,V)!==!1)return!0;if(t){for(var l in this._eventParents)if(this._eventParents[l].listens(C,H,V,t))return!0}return!1},_listens:function(C,H,V){if(!this._events)return!1;var t=this._events[C]||[];if(!H)return!!t.length;V===this&&(V=void 0);for(var M=0,A=t.length;M<A;M++)if(t[M].fn===H&&t[M].ctx===V)return M;return!1},once:function(C,H,V){if(typeof C=="object")for(var t in C)this._on(t,C[t],H,!0);else{C=b(C);for(var M=0,A=C.length;M<A;M++)this._on(C[M],H,V,!0)}return this},addEventParent:function(C){return this._eventParents=this._eventParents||{},this._eventParents[s(C)]=C,this},removeEventParent:function(C){return this._eventParents&&delete this._eventParents[s(C)],this},_propagateEvent:function(C){for(var H in this._eventParents)this._eventParents[H].fire(C.type,r({layer:C.target,propagatedFrom:C.target},C),!0)}};A1.addEventListener=A1.on,A1.removeEventListener=A1.clearAllEventListeners=A1.off,A1.addOneTimeEventListener=A1.once,A1.fireEvent=A1.fire,A1.hasEventListeners=A1.listens;var f2=g1.extend(A1);function k(C,H,V){this.x=V?Math.round(C):C,this.y=V?Math.round(H):H}var u0=Math.trunc||function(C){return C>0?Math.floor(C):Math.ceil(C)};k.prototype={clone:function(){return new k(this.x,this.y)},add:function(C){return this.clone()._add(w(C))},_add:function(C){return this.x+=C.x,this.y+=C.y,this},subtract:function(C){return this.clone()._subtract(w(C))},_subtract:function(C){return this.x-=C.x,this.y-=C.y,this},divideBy:function(C){return this.clone()._divideBy(C)},_divideBy:function(C){return this.x/=C,this.y/=C,this},multiplyBy:function(C){return this.clone()._multiplyBy(C)},_multiplyBy:function(C){return this.x*=C,this.y*=C,this},scaleBy:function(C){return new k(this.x*C.x,this.y*C.y)},unscaleBy:function(C){return new k(this.x/C.x,this.y/C.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=u0(this.x),this.y=u0(this.y),this},distanceTo:function(C){C=w(C);var H=C.x-this.x,V=C.y-this.y;return Math.sqrt(H*H+V*V)},equals:function(C){return C=w(C),C.x===this.x&&C.y===this.y},contains:function(C){return C=w(C),Math.abs(C.x)<=Math.abs(this.x)&&Math.abs(C.y)<=Math.abs(this.y)},toString:function(){return"Point("+g(this.x)+", "+g(this.y)+")"}};function w(C,H,V){return C instanceof k?C:m1(C)?new k(C[0],C[1]):C==null?C:typeof C=="object"&&"x"in C&&"y"in C?new k(C.x,C.y):new k(C,H,V)}function q(C,H){if(C)for(var V=H?[C,H]:C,t=0,M=V.length;t<M;t++)this.extend(V[t])}q.prototype={extend:function(C){var H,V;if(!C)return this;if(C instanceof k||typeof C[0]=="number"||"x"in C)H=V=w(C);else if(C=M1(C),H=C.min,V=C.max,!H||!V)return this;return!this.min&&!this.max?(this.min=H.clone(),this.max=V.clone()):(this.min.x=Math.min(H.x,this.min.x),this.max.x=Math.max(V.x,this.max.x),this.min.y=Math.min(H.y,this.min.y),this.max.y=Math.max(V.y,this.max.y)),this},getCenter:function(C){return w((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,C)},getBottomLeft:function(){return w(this.min.x,this.max.y)},getTopRight:function(){return w(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(C){var H,V;return typeof C[0]=="number"||C instanceof k?C=w(C):C=M1(C),C instanceof q?(H=C.min,V=C.max):H=V=C,H.x>=this.min.x&&V.x<=this.max.x&&H.y>=this.min.y&&V.y<=this.max.y},intersects:function(C){C=M1(C);var H=this.min,V=this.max,t=C.min,M=C.max,A=M.x>=H.x&&t.x<=V.x,l=M.y>=H.y&&t.y<=V.y;return A&&l},overlaps:function(C){C=M1(C);var H=this.min,V=this.max,t=C.min,M=C.max,A=M.x>H.x&&t.x<V.x,l=M.y>H.y&&t.y<V.y;return A&&l},isValid:function(){return!!(this.min&&this.max)},pad:function(C){var H=this.min,V=this.max,t=Math.abs(H.x-V.x)*C,M=Math.abs(H.y-V.y)*C;return M1(w(H.x-t,H.y-M),w(V.x+t,V.y+M))},equals:function(C){return C?(C=M1(C),this.min.equals(C.getTopLeft())&&this.max.equals(C.getBottomRight())):!1}};function M1(C,H){return!C||C instanceof q?C:new q(C,H)}function o1(C,H){if(C)for(var V=H?[C,H]:C,t=0,M=V.length;t<M;t++)this.extend(V[t])}o1.prototype={extend:function(C){var H=this._southWest,V=this._northEast,t,M;if(C instanceof U)t=C,M=C;else if(C instanceof o1){if(t=C._southWest,M=C._northEast,!t||!M)return this}else return C?this.extend($(C)||J(C)):this;return!H&&!V?(this._southWest=new U(t.lat,t.lng),this._northEast=new U(M.lat,M.lng)):(H.lat=Math.min(t.lat,H.lat),H.lng=Math.min(t.lng,H.lng),V.lat=Math.max(M.lat,V.lat),V.lng=Math.max(M.lng,V.lng)),this},pad:function(C){var H=this._southWest,V=this._northEast,t=Math.abs(H.lat-V.lat)*C,M=Math.abs(H.lng-V.lng)*C;return new o1(new U(H.lat-t,H.lng-M),new U(V.lat+t,V.lng+M))},getCenter:function(){return new U((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new U(this.getNorth(),this.getWest())},getSouthEast:function(){return new U(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(C){typeof C[0]=="number"||C instanceof U||"lat"in C?C=$(C):C=J(C);var H=this._southWest,V=this._northEast,t,M;return C instanceof o1?(t=C.getSouthWest(),M=C.getNorthEast()):t=M=C,t.lat>=H.lat&&M.lat<=V.lat&&t.lng>=H.lng&&M.lng<=V.lng},intersects:function(C){C=J(C);var H=this._southWest,V=this._northEast,t=C.getSouthWest(),M=C.getNorthEast(),A=M.lat>=H.lat&&t.lat<=V.lat,l=M.lng>=H.lng&&t.lng<=V.lng;return A&&l},overlaps:function(C){C=J(C);var H=this._southWest,V=this._northEast,t=C.getSouthWest(),M=C.getNorthEast(),A=M.lat>H.lat&&t.lat<V.lat,l=M.lng>H.lng&&t.lng<V.lng;return A&&l},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(C,H){return C?(C=J(C),this._southWest.equals(C.getSouthWest(),H)&&this._northEast.equals(C.getNorthEast(),H)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function J(C,H){return C instanceof o1?C:new o1(C,H)}function U(C,H,V){if(isNaN(C)||isNaN(H))throw new Error("Invalid LatLng object: ("+C+", "+H+")");this.lat=+C,this.lng=+H,V!==void 0&&(this.alt=+V)}U.prototype={equals:function(C,H){if(!C)return!1;C=$(C);var V=Math.max(Math.abs(this.lat-C.lat),Math.abs(this.lng-C.lng));return V<=(H===void 0?1e-9:H)},toString:function(C){return"LatLng("+g(this.lat,C)+", "+g(this.lng,C)+")"},distanceTo:function(C){return B1.distance(this,$(C))},wrap:function(){return B1.wrapLatLng(this)},toBounds:function(C){var H=180*C/40075017,V=H/Math.cos(Math.PI/180*this.lat);return J([this.lat-H,this.lng-V],[this.lat+H,this.lng+V])},clone:function(){return new U(this.lat,this.lng,this.alt)}};function $(C,H,V){return C instanceof U?C:m1(C)&&typeof C[0]!="object"?C.length===3?new U(C[0],C[1],C[2]):C.length===2?new U(C[0],C[1]):null:C==null?C:typeof C=="object"&&"lat"in C?new U(C.lat,"lng"in C?C.lng:C.lon,C.alt):H===void 0?null:new U(C,H,V)}var _1={latLngToPoint:function(C,H){var V=this.projection.project(C),t=this.scale(H);return this.transformation._transform(V,t)},pointToLatLng:function(C,H){var V=this.scale(H),t=this.transformation.untransform(C,V);return this.projection.unproject(t)},project:function(C){return this.projection.project(C)},unproject:function(C){return this.projection.unproject(C)},scale:function(C){return 256*Math.pow(2,C)},zoom:function(C){return Math.log(C/256)/Math.LN2},getProjectedBounds:function(C){if(this.infinite)return null;var H=this.projection.bounds,V=this.scale(C),t=this.transformation.transform(H.min,V),M=this.transformation.transform(H.max,V);return new q(t,M)},infinite:!1,wrapLatLng:function(C){var H=this.wrapLng?u(C.lng,this.wrapLng,!0):C.lng,V=this.wrapLat?u(C.lat,this.wrapLat,!0):C.lat,t=C.alt;return new U(V,H,t)},wrapLatLngBounds:function(C){var H=C.getCenter(),V=this.wrapLatLng(H),t=H.lat-V.lat,M=H.lng-V.lng;if(t===0&&M===0)return C;var A=C.getSouthWest(),l=C.getNorthEast(),m=new U(A.lat-t,A.lng-M),v=new U(l.lat-t,l.lng-M);return new o1(m,v)}},B1=r({},_1,{wrapLng:[-180,180],R:6371e3,distance:function(C,H){var V=Math.PI/180,t=C.lat*V,M=H.lat*V,A=Math.sin((H.lat-C.lat)*V/2),l=Math.sin((H.lng-C.lng)*V/2),m=A*A+Math.cos(t)*Math.cos(M)*l*l,v=2*Math.atan2(Math.sqrt(m),Math.sqrt(1-m));return this.R*v}}),c0=6378137,W5={R:c0,MAX_LATITUDE:85.0511287798,project:function(C){var H=Math.PI/180,V=this.MAX_LATITUDE,t=Math.max(Math.min(V,C.lat),-V),M=Math.sin(t*H);return new k(this.R*C.lng*H,this.R*Math.log((1+M)/(1-M))/2)},unproject:function(C){var H=180/Math.PI;return new U((2*Math.atan(Math.exp(C.y/this.R))-Math.PI/2)*H,C.x*H/this.R)},bounds:(function(){var C=c0*Math.PI;return new q([-C,-C],[C,C])})()};function U5(C,H,V,t){if(m1(C)){this._a=C[0],this._b=C[1],this._c=C[2],this._d=C[3];return}this._a=C,this._b=H,this._c=V,this._d=t}U5.prototype={transform:function(C,H){return this._transform(C.clone(),H)},_transform:function(C,H){return H=H||1,C.x=H*(this._a*C.x+this._b),C.y=H*(this._c*C.y+this._d),C},untransform:function(C,H){return H=H||1,new k((C.x/H-this._b)/this._a,(C.y/H-this._d)/this._c)}};function S2(C,H,V,t){return new U5(C,H,V,t)}var G5=r({},B1,{code:"EPSG:3857",projection:W5,transformation:(function(){var C=.5/(Math.PI*W5.R);return S2(C,.5,-C,.5)})()}),N9=r({},G5,{code:"EPSG:900913"});function x0(C){return document.createElementNS("http://www.w3.org/2000/svg",C)}function h0(C,H){var V="",t,M,A,l,m,v;for(t=0,A=C.length;t<A;t++){for(m=C[t],M=0,l=m.length;M<l;M++)v=m[M],V+=(M?"L":"M")+v.x+" "+v.y;V+=H?O.svg?"z":"x":""}return V||"M0 0"}var Q5=document.documentElement.style,H5="ActiveXObject"in window,z9=H5&&!document.addEventListener,Z0="msLaunchUri"in navigator&&!("documentMode"in document),K5=x1("webkit"),f0=x1("android"),S0=x1("android 2")||x1("android 3"),I9=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),W9=f0&&x1("Google")&&I9<537&&!("AudioNode"in window),q5=!!window.opera,g0=!Z0&&x1("chrome"),_0=x1("gecko")&&!K5&&!q5&&!H5,U9=!g0&&x1("safari"),O0=x1("phantom"),y0="OTransition"in Q5,G9=navigator.platform.indexOf("Win")===0,b0=H5&&"transition"in Q5,j5="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!S0,w0="MozPerspective"in Q5,Q9=!window.L_DISABLE_3D&&(b0||j5||w0)&&!y0&&!O0,g2=typeof orientation<"u"||x1("mobile"),K9=g2&&K5,q9=g2&&j5,k0=!window.PointerEvent&&window.MSPointerEvent,P0=!!(window.PointerEvent||k0),T0="ontouchstart"in window||!!window.TouchEvent,j9=!window.L_NO_TOUCH&&(T0||P0),Y9=g2&&q5,J9=g2&&_0,X9=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,C6=(function(){var C=!1;try{var H=Object.defineProperty({},"passive",{get:function(){C=!0}});window.addEventListener("testPassiveEventSupport",Z,H),window.removeEventListener("testPassiveEventSupport",Z,H)}catch{}return C})(),H6=(function(){return!!document.createElement("canvas").getContext})(),Y5=!!(document.createElementNS&&x0("svg").createSVGRect),V6=!!Y5&&(function(){var C=document.createElement("div");return C.innerHTML="<svg/>",(C.firstChild&&C.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"})(),L6=!Y5&&(function(){try{var C=document.createElement("div");C.innerHTML='<v:shape adj="1"/>';var H=C.firstChild;return H.style.behavior="url(#default#VML)",H&&typeof H.adj=="object"}catch{return!1}})(),e6=navigator.platform.indexOf("Mac")===0,t6=navigator.platform.indexOf("Linux")===0;function x1(C){return navigator.userAgent.toLowerCase().indexOf(C)>=0}var O={ie:H5,ielt9:z9,edge:Z0,webkit:K5,android:f0,android23:S0,androidStock:W9,opera:q5,chrome:g0,gecko:_0,safari:U9,phantom:O0,opera12:y0,win:G9,ie3d:b0,webkit3d:j5,gecko3d:w0,any3d:Q9,mobile:g2,mobileWebkit:K9,mobileWebkit3d:q9,msPointer:k0,pointer:P0,touch:j9,touchNative:T0,mobileOpera:Y9,mobileGecko:J9,retina:X9,passiveEvents:C6,canvas:H6,svg:Y5,vml:L6,inlineSvg:V6,mac:e6,linux:t6},B0=O.msPointer?"MSPointerDown":"pointerdown",R0=O.msPointer?"MSPointerMove":"pointermove",E0=O.msPointer?"MSPointerUp":"pointerup",F0=O.msPointer?"MSPointerCancel":"pointercancel",J5={touchstart:B0,touchmove:R0,touchend:E0,touchcancel:F0},$0={touchstart:n6,touchmove:V5,touchend:V5,touchcancel:V5},t2={},D0=!1;function r6(C,H,V){return H==="touchstart"&&a6(),$0[H]?(V=$0[H].bind(this,V),C.addEventListener(J5[H],V,!1),V):(console.warn("wrong event specified:",H),Z)}function i6(C,H,V){if(!J5[H]){console.warn("wrong event specified:",H);return}C.removeEventListener(J5[H],V,!1)}function M6(C){t2[C.pointerId]=C}function o6(C){t2[C.pointerId]&&(t2[C.pointerId]=C)}function N0(C){delete t2[C.pointerId]}function a6(){D0||(document.addEventListener(B0,M6,!0),document.addEventListener(R0,o6,!0),document.addEventListener(E0,N0,!0),document.addEventListener(F0,N0,!0),D0=!0)}function V5(C,H){if(H.pointerType!==(H.MSPOINTER_TYPE_MOUSE||"mouse")){H.touches=[];for(var V in t2)H.touches.push(t2[V]);H.changedTouches=[H],C(H)}}function n6(C,H){H.MSPOINTER_TYPE_TOUCH&&H.pointerType===H.MSPOINTER_TYPE_TOUCH&&L1(H),V5(C,H)}function A6(C){var H={},V,t;for(t in C)V=C[t],H[t]=V&&V.bind?V.bind(C):V;return C=H,H.type="dblclick",H.detail=2,H.isTrusted=!1,H._simulated=!0,H}var s6=200;function d6(C,H){C.addEventListener("dblclick",H);var V=0,t;function M(A){if(A.detail!==1){t=A.detail;return}if(!(A.pointerType==="mouse"||A.sourceCapabilities&&!A.sourceCapabilities.firesTouchEvents)){var l=G0(A);if(!(l.some(function(v){return v instanceof HTMLLabelElement&&v.attributes.for})&&!l.some(function(v){return v instanceof HTMLInputElement||v instanceof HTMLSelectElement}))){var m=Date.now();m-V<=s6?(t++,t===2&&H(A6(A))):t=1,V=m}}}return C.addEventListener("click",M),{dblclick:H,simDblclick:M}}function l6(C,H){C.removeEventListener("dblclick",H.dblclick),C.removeEventListener("click",H.simDblclick)}var X5=t5(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),_2=t5(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),z0=_2==="webkitTransition"||_2==="OTransition"?_2+"End":"transitionend";function I0(C){return typeof C=="string"?document.getElementById(C):C}function O2(C,H){var V=C.style[H]||C.currentStyle&&C.currentStyle[H];if((!V||V==="auto")&&document.defaultView){var t=document.defaultView.getComputedStyle(C,null);V=t?t[H]:null}return V==="auto"?null:V}function z(C,H,V){var t=document.createElement(C);return t.className=H||"",V&&V.appendChild(t),t}function j(C){var H=C.parentNode;H&&H.removeChild(C)}function L5(C){for(;C.firstChild;)C.removeChild(C.firstChild)}function r2(C){var H=C.parentNode;H&&H.lastChild!==C&&H.appendChild(C)}function i2(C){var H=C.parentNode;H&&H.firstChild!==C&&H.insertBefore(C,H.firstChild)}function C3(C,H){if(C.classList!==void 0)return C.classList.contains(H);var V=e5(C);return V.length>0&&new RegExp("(^|\\s)"+H+"(\\s|$)").test(V)}function B(C,H){if(C.classList!==void 0)for(var V=b(H),t=0,M=V.length;t<M;t++)C.classList.add(V[t]);else if(!C3(C,H)){var A=e5(C);H3(C,(A?A+" ":"")+H)}}function Y(C,H){C.classList!==void 0?C.classList.remove(H):H3(C,f((" "+e5(C)+" ").replace(" "+H+" "," ")))}function H3(C,H){C.className.baseVal===void 0?C.className=H:C.className.baseVal=H}function e5(C){return C.correspondingElement&&(C=C.correspondingElement),C.className.baseVal===void 0?C.className:C.className.baseVal}function d1(C,H){"opacity"in C.style?C.style.opacity=H:"filter"in C.style&&p6(C,H)}function p6(C,H){var V=!1,t="DXImageTransform.Microsoft.Alpha";try{V=C.filters.item(t)}catch{if(H===1)return}H=Math.round(H*100),V?(V.Enabled=H!==100,V.Opacity=H):C.style.filter+=" progid:"+t+"(opacity="+H+")"}function t5(C){for(var H=document.documentElement.style,V=0;V<C.length;V++)if(C[V]in H)return C[V];return!1}function U1(C,H,V){var t=H||new k(0,0);C.style[X5]=(O.ie3d?"translate("+t.x+"px,"+t.y+"px)":"translate3d("+t.x+"px,"+t.y+"px,0)")+(V?" scale("+V+")":"")}function X(C,H){C._leaflet_pos=H,O.any3d?U1(C,H):(C.style.left=H.x+"px",C.style.top=H.y+"px")}function G1(C){return C._leaflet_pos||new k(0,0)}var y2,b2,V3;if("onselectstart"in document)y2=function(){P(window,"selectstart",L1)},b2=function(){G(window,"selectstart",L1)};else{var w2=t5(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);y2=function(){if(w2){var C=document.documentElement.style;V3=C[w2],C[w2]="none"}},b2=function(){w2&&(document.documentElement.style[w2]=V3,V3=void 0)}}function L3(){P(window,"dragstart",L1)}function e3(){G(window,"dragstart",L1)}var r5,t3;function r3(C){for(;C.tabIndex===-1;)C=C.parentNode;C.style&&(i5(),r5=C,t3=C.style.outlineStyle,C.style.outlineStyle="none",P(window,"keydown",i5))}function i5(){r5&&(r5.style.outlineStyle=t3,r5=void 0,t3=void 0,G(window,"keydown",i5))}function W0(C){do C=C.parentNode;while((!C.offsetWidth||!C.offsetHeight)&&C!==document.body);return C}function i3(C){var H=C.getBoundingClientRect();return{x:H.width/C.offsetWidth||1,y:H.height/C.offsetHeight||1,boundingClientRect:H}}var m6={__proto__:null,TRANSFORM:X5,TRANSITION:_2,TRANSITION_END:z0,get:I0,getStyle:O2,create:z,remove:j,empty:L5,toFront:r2,toBack:i2,hasClass:C3,addClass:B,removeClass:Y,setClass:H3,getClass:e5,setOpacity:d1,testProp:t5,setTransform:U1,setPosition:X,getPosition:G1,get disableTextSelection(){return y2},get enableTextSelection(){return b2},disableImageDrag:L3,enableImageDrag:e3,preventOutline:r3,restoreOutline:i5,getSizedParentNode:W0,getScale:i3};function P(C,H,V,t){if(H&&typeof H=="object")for(var M in H)o3(C,M,H[M],V);else{H=b(H);for(var A=0,l=H.length;A<l;A++)o3(C,H[A],V,t)}return this}var h1="_leaflet_events";function G(C,H,V,t){if(arguments.length===1)U0(C),delete C[h1];else if(H&&typeof H=="object")for(var M in H)a3(C,M,H[M],V);else if(H=b(H),arguments.length===2)U0(C,function(m){return N5(H,m)!==-1});else for(var A=0,l=H.length;A<l;A++)a3(C,H[A],V,t);return this}function U0(C,H){for(var V in C[h1]){var t=V.split(/\d/)[0];(!H||H(t))&&a3(C,t,null,null,V)}}var M3={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function o3(C,H,V,t){var M=H+s(V)+(t?"_"+s(t):"");if(C[h1]&&C[h1][M])return this;var A=function(m){return V.call(t||C,m||window.event)},l=A;!O.touchNative&&O.pointer&&H.indexOf("touch")===0?A=r6(C,H,A):O.touch&&H==="dblclick"?A=d6(C,A):"addEventListener"in C?H==="touchstart"||H==="touchmove"||H==="wheel"||H==="mousewheel"?C.addEventListener(M3[H]||H,A,O.passiveEvents?{passive:!1}:!1):H==="mouseenter"||H==="mouseleave"?(A=function(m){m=m||window.event,A3(C,m)&&l(m)},C.addEventListener(M3[H],A,!1)):C.addEventListener(H,l,!1):C.attachEvent("on"+H,A),C[h1]=C[h1]||{},C[h1][M]=A}function a3(C,H,V,t,M){M=M||H+s(V)+(t?"_"+s(t):"");var A=C[h1]&&C[h1][M];if(!A)return this;!O.touchNative&&O.pointer&&H.indexOf("touch")===0?i6(C,H,A):O.touch&&H==="dblclick"?l6(C,A):"removeEventListener"in C?C.removeEventListener(M3[H]||H,A,!1):C.detachEvent("on"+H,A),C[h1][M]=null}function Q1(C){return C.stopPropagation?C.stopPropagation():C.originalEvent?C.originalEvent._stopped=!0:C.cancelBubble=!0,this}function n3(C){return o3(C,"wheel",Q1),this}function k2(C){return P(C,"mousedown touchstart dblclick contextmenu",Q1),C._leaflet_disable_click=!0,this}function L1(C){return C.preventDefault?C.preventDefault():C.returnValue=!1,this}function K1(C){return L1(C),Q1(C),this}function G0(C){if(C.composedPath)return C.composedPath();for(var H=[],V=C.target;V;)H.push(V),V=V.parentNode;return H}function Q0(C,H){if(!H)return new k(C.clientX,C.clientY);var V=i3(H),t=V.boundingClientRect;return new k((C.clientX-t.left)/V.x-H.clientLeft,(C.clientY-t.top)/V.y-H.clientTop)}var v6=O.linux&&O.chrome?window.devicePixelRatio:O.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function K0(C){return O.edge?C.wheelDeltaY/2:C.deltaY&&C.deltaMode===0?-C.deltaY/v6:C.deltaY&&C.deltaMode===1?-C.deltaY*20:C.deltaY&&C.deltaMode===2?-C.deltaY*60:C.deltaX||C.deltaZ?0:C.wheelDelta?(C.wheelDeltaY||C.wheelDelta)/2:C.detail&&Math.abs(C.detail)<32765?-C.detail*20:C.detail?C.detail/-32765*60:0}function A3(C,H){var V=H.relatedTarget;if(!V)return!0;try{for(;V&&V!==C;)V=V.parentNode}catch{return!1}return V!==C}var u6={__proto__:null,on:P,off:G,stopPropagation:Q1,disableScrollPropagation:n3,disableClickPropagation:k2,preventDefault:L1,stop:K1,getPropagationPath:G0,getMousePosition:Q0,getWheelDelta:K0,isExternalTarget:A3,addListener:P,removeListener:G},q0=f2.extend({run:function(C,H,V,t){this.stop(),this._el=C,this._inProgress=!0,this._duration=V||.25,this._easeOutPower=1/Math.max(t||.5,.2),this._startPos=G1(C),this._offset=H.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=i1(this._animate,this),this._step()},_step:function(C){var H=+new Date-this._startTime,V=this._duration*1e3;H<V?this._runFrame(this._easeOut(H/V),C):(this._runFrame(1),this._complete())},_runFrame:function(C,H){var V=this._startPos.add(this._offset.multiplyBy(C));H&&V._round(),X(this._el,V),this.fire("step")},_complete:function(){s1(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(C){return 1-Math.pow(1-C,this._easeOutPower)}}),D=f2.extend({options:{crs:G5,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(C,H){H=T(this,H),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(C),this._initLayout(),this._onResize=o(this._onResize,this),this._initEvents(),H.maxBounds&&this.setMaxBounds(H.maxBounds),H.zoom!==void 0&&(this._zoom=this._limitZoom(H.zoom)),H.center&&H.zoom!==void 0&&this.setView($(H.center),H.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=_2&&O.any3d&&!O.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),P(this._proxy,z0,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(C,H,V){if(H=H===void 0?this._zoom:this._limitZoom(H),C=this._limitCenter($(C),H,this.options.maxBounds),V=V||{},this._stop(),this._loaded&&!V.reset&&V!==!0){V.animate!==void 0&&(V.zoom=r({animate:V.animate},V.zoom),V.pan=r({animate:V.animate,duration:V.duration},V.pan));var t=this._zoom!==H?this._tryAnimatedZoom&&this._tryAnimatedZoom(C,H,V.zoom):this._tryAnimatedPan(C,V.pan);if(t)return clearTimeout(this._sizeTimer),this}return this._resetView(C,H,V.pan&&V.pan.noMoveStart),this},setZoom:function(C,H){return this._loaded?this.setView(this.getCenter(),C,{zoom:H}):(this._zoom=C,this)},zoomIn:function(C,H){return C=C||(O.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+C,H)},zoomOut:function(C,H){return C=C||(O.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-C,H)},setZoomAround:function(C,H,V){var t=this.getZoomScale(H),M=this.getSize().divideBy(2),A=C instanceof k?C:this.latLngToContainerPoint(C),l=A.subtract(M).multiplyBy(1-1/t),m=this.containerPointToLatLng(M.add(l));return this.setView(m,H,{zoom:V})},_getBoundsCenterZoom:function(C,H){H=H||{},C=C.getBounds?C.getBounds():J(C);var V=w(H.paddingTopLeft||H.padding||[0,0]),t=w(H.paddingBottomRight||H.padding||[0,0]),M=this.getBoundsZoom(C,!1,V.add(t));if(M=typeof H.maxZoom=="number"?Math.min(H.maxZoom,M):M,M===1/0)return{center:C.getCenter(),zoom:M};var A=t.subtract(V).divideBy(2),l=this.project(C.getSouthWest(),M),m=this.project(C.getNorthEast(),M),v=this.unproject(l.add(m).divideBy(2).add(A),M);return{center:v,zoom:M}},fitBounds:function(C,H){if(C=J(C),!C.isValid())throw new Error("Bounds are not valid.");var V=this._getBoundsCenterZoom(C,H);return this.setView(V.center,V.zoom,H)},fitWorld:function(C){return this.fitBounds([[-90,-180],[90,180]],C)},panTo:function(C,H){return this.setView(C,this._zoom,{pan:H})},panBy:function(C,H){if(C=w(C).round(),H=H||{},!C.x&&!C.y)return this.fire("moveend");if(H.animate!==!0&&!this.getSize().contains(C))return this._resetView(this.unproject(this.project(this.getCenter()).add(C)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new q0,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),H.noMoveStart||this.fire("movestart"),H.animate!==!1){B(this._mapPane,"leaflet-pan-anim");var V=this._getMapPanePos().subtract(C).round();this._panAnim.run(this._mapPane,V,H.duration||.25,H.easeLinearity)}else this._rawPanBy(C),this.fire("move").fire("moveend");return this},flyTo:function(C,H,V){if(V=V||{},V.animate===!1||!O.any3d)return this.setView(C,H,V);this._stop();var t=this.project(this.getCenter()),M=this.project(C),A=this.getSize(),l=this._zoom;C=$(C),H=H===void 0?l:H;var m=Math.max(A.x,A.y),v=m*this.getZoomScale(l,H),x=M.distanceTo(t)||1,S=1.42,y=S*S;function R(C1){var u5=C1?-1:1,i8=C1?v:m,M8=v*v-m*m+u5*y*y*x*x,o8=2*i8*y*x,Z3=M8/o8,y7=Math.sqrt(Z3*Z3+1)-Z3,a8=y7<1e-9?-18:Math.log(y7);return a8}function t1(C1){return(Math.exp(C1)-Math.exp(-C1))/2}function H1(C1){return(Math.exp(C1)+Math.exp(-C1))/2}function p1(C1){return t1(C1)/H1(C1)}var a1=R(0);function s2(C1){return m*(H1(a1)/H1(a1+S*C1))}function L8(C1){return m*(H1(a1)*p1(a1+S*C1)-t1(a1))/y}function e8(C1){return 1-Math.pow(1-C1,1.5)}var t8=Date.now(),_7=(R(1)-a1)/S,r8=V.duration?1e3*V.duration:1e3*_7*.8;function O7(){var C1=(Date.now()-t8)/r8,u5=e8(C1)*_7;C1<=1?(this._flyToFrame=i1(O7,this),this._move(this.unproject(t.add(M.subtract(t).multiplyBy(L8(u5)/x)),l),this.getScaleZoom(m/s2(u5),l),{flyTo:!0})):this._move(C,H)._moveEnd(!0)}return this._moveStart(!0,V.noMoveStart),O7.call(this),this},flyToBounds:function(C,H){var V=this._getBoundsCenterZoom(C,H);return this.flyTo(V.center,V.zoom,H)},setMaxBounds:function(C){return C=J(C),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),C.isValid()?(this.options.maxBounds=C,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(C){var H=this.options.minZoom;return this.options.minZoom=C,this._loaded&&H!==C&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(C):this},setMaxZoom:function(C){var H=this.options.maxZoom;return this.options.maxZoom=C,this._loaded&&H!==C&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(C):this},panInsideBounds:function(C,H){this._enforcingBounds=!0;var V=this.getCenter(),t=this._limitCenter(V,this._zoom,J(C));return V.equals(t)||this.panTo(t,H),this._enforcingBounds=!1,this},panInside:function(C,H){H=H||{};var V=w(H.paddingTopLeft||H.padding||[0,0]),t=w(H.paddingBottomRight||H.padding||[0,0]),M=this.project(this.getCenter()),A=this.project(C),l=this.getPixelBounds(),m=M1([l.min.add(V),l.max.subtract(t)]),v=m.getSize();if(!m.contains(A)){this._enforcingBounds=!0;var x=A.subtract(m.getCenter()),S=m.extend(A).getSize().subtract(v);M.x+=x.x<0?-S.x:S.x,M.y+=x.y<0?-S.y:S.y,this.panTo(this.unproject(M),H),this._enforcingBounds=!1}return this},invalidateSize:function(C){if(!this._loaded)return this;C=r({animate:!1,pan:!0},C===!0?{animate:!0}:C);var H=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var V=this.getSize(),t=H.divideBy(2).round(),M=V.divideBy(2).round(),A=t.subtract(M);return!A.x&&!A.y?this:(C.animate&&C.pan?this.panBy(A):(C.pan&&this._rawPanBy(A),this.fire("move"),C.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(o(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:H,newSize:V}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(C){if(C=this._locateOptions=r({timeout:1e4,watch:!1},C),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var H=o(this._handleGeolocationResponse,this),V=o(this._handleGeolocationError,this);return C.watch?this._locationWatchId=navigator.geolocation.watchPosition(H,V,C):navigator.geolocation.getCurrentPosition(H,V,C),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(C){if(this._container._leaflet_id){var H=C.code,V=C.message||(H===1?"permission denied":H===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:H,message:"Geolocation error: "+V+"."})}},_handleGeolocationResponse:function(C){if(this._container._leaflet_id){var H=C.coords.latitude,V=C.coords.longitude,t=new U(H,V),M=t.toBounds(C.coords.accuracy*2),A=this._locateOptions;if(A.setView){var l=this.getBoundsZoom(M);this.setView(t,A.maxZoom?Math.min(l,A.maxZoom):l)}var m={latlng:t,bounds:M,timestamp:C.timestamp};for(var v in C.coords)typeof C.coords[v]=="number"&&(m[v]=C.coords[v]);this.fire("locationfound",m)}},addHandler:function(C,H){if(!H)return this;var V=this[C]=new H(this);return this._handlers.push(V),this.options[C]&&V.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),j(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(s1(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var C;for(C in this._layers)this._layers[C].remove();for(C in this._panes)j(this._panes[C]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(C,H){var V="leaflet-pane"+(C?" leaflet-"+C.replace("Pane","")+"-pane":""),t=z("div",V,H||this._mapPane);return C&&(this._panes[C]=t),t},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var C=this.getPixelBounds(),H=this.unproject(C.getBottomLeft()),V=this.unproject(C.getTopRight());return new o1(H,V)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(C,H,V){C=J(C),V=w(V||[0,0]);var t=this.getZoom()||0,M=this.getMinZoom(),A=this.getMaxZoom(),l=C.getNorthWest(),m=C.getSouthEast(),v=this.getSize().subtract(V),x=M1(this.project(m,t),this.project(l,t)).getSize(),S=O.any3d?this.options.zoomSnap:1,y=v.x/x.x,R=v.y/x.y,t1=H?Math.max(y,R):Math.min(y,R);return t=this.getScaleZoom(t1,t),S&&(t=Math.round(t/(S/100))*(S/100),t=H?Math.ceil(t/S)*S:Math.floor(t/S)*S),Math.max(M,Math.min(A,t))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new k(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(C,H){var V=this._getTopLeftPoint(C,H);return new q(V,V.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(C){return this.options.crs.getProjectedBounds(C===void 0?this.getZoom():C)},getPane:function(C){return typeof C=="string"?this._panes[C]:C},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(C,H){var V=this.options.crs;return H=H===void 0?this._zoom:H,V.scale(C)/V.scale(H)},getScaleZoom:function(C,H){var V=this.options.crs;H=H===void 0?this._zoom:H;var t=V.zoom(C*V.scale(H));return isNaN(t)?1/0:t},project:function(C,H){return H=H===void 0?this._zoom:H,this.options.crs.latLngToPoint($(C),H)},unproject:function(C,H){return H=H===void 0?this._zoom:H,this.options.crs.pointToLatLng(w(C),H)},layerPointToLatLng:function(C){var H=w(C).add(this.getPixelOrigin());return this.unproject(H)},latLngToLayerPoint:function(C){var H=this.project($(C))._round();return H._subtract(this.getPixelOrigin())},wrapLatLng:function(C){return this.options.crs.wrapLatLng($(C))},wrapLatLngBounds:function(C){return this.options.crs.wrapLatLngBounds(J(C))},distance:function(C,H){return this.options.crs.distance($(C),$(H))},containerPointToLayerPoint:function(C){return w(C).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(C){return w(C).add(this._getMapPanePos())},containerPointToLatLng:function(C){var H=this.containerPointToLayerPoint(w(C));return this.layerPointToLatLng(H)},latLngToContainerPoint:function(C){return this.layerPointToContainerPoint(this.latLngToLayerPoint($(C)))},mouseEventToContainerPoint:function(C){return Q0(C,this._container)},mouseEventToLayerPoint:function(C){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(C))},mouseEventToLatLng:function(C){return this.layerPointToLatLng(this.mouseEventToLayerPoint(C))},_initContainer:function(C){var H=this._container=I0(C);if(H){if(H._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");P(H,"scroll",this._onScroll,this),this._containerId=s(H)},_initLayout:function(){var C=this._container;this._fadeAnimated=this.options.fadeAnimation&&O.any3d,B(C,"leaflet-container"+(O.touch?" leaflet-touch":"")+(O.retina?" leaflet-retina":"")+(O.ielt9?" leaflet-oldie":"")+(O.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var H=O2(C,"position");H!=="absolute"&&H!=="relative"&&H!=="fixed"&&H!=="sticky"&&(C.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var C=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),X(this._mapPane,new k(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(B(C.markerPane,"leaflet-zoom-hide"),B(C.shadowPane,"leaflet-zoom-hide"))},_resetView:function(C,H,V){X(this._mapPane,new k(0,0));var t=!this._loaded;this._loaded=!0,H=this._limitZoom(H),this.fire("viewprereset");var M=this._zoom!==H;this._moveStart(M,V)._move(C,H)._moveEnd(M),this.fire("viewreset"),t&&this.fire("load")},_moveStart:function(C,H){return C&&this.fire("zoomstart"),H||this.fire("movestart"),this},_move:function(C,H,V,t){H===void 0&&(H=this._zoom);var M=this._zoom!==H;return this._zoom=H,this._lastCenter=C,this._pixelOrigin=this._getNewPixelOrigin(C),t?V&&V.pinch&&this.fire("zoom",V):((M||V&&V.pinch)&&this.fire("zoom",V),this.fire("move",V)),this},_moveEnd:function(C){return C&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return s1(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(C){X(this._mapPane,this._getMapPanePos().subtract(C))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(C){this._targets={},this._targets[s(this._container)]=this;var H=C?G:P;H(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&H(window,"resize",this._onResize,this),O.any3d&&this.options.transform3DLimit&&(C?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){s1(this._resizeRequest),this._resizeRequest=i1(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var C=this._getMapPanePos();Math.max(Math.abs(C.x),Math.abs(C.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(C,H){for(var V=[],t,M=H==="mouseout"||H==="mouseover",A=C.target||C.srcElement,l=!1;A;){if(t=this._targets[s(A)],t&&(H==="click"||H==="preclick")&&this._draggableMoved(t)){l=!0;break}if(t&&t.listens(H,!0)&&(M&&!A3(A,C)||(V.push(t),M))||A===this._container)break;A=A.parentNode}return!V.length&&!l&&!M&&this.listens(H,!0)&&(V=[this]),V},_isClickDisabled:function(C){for(;C&&C!==this._container;){if(C._leaflet_disable_click)return!0;C=C.parentNode}},_handleDOMEvent:function(C){var H=C.target||C.srcElement;if(!(!this._loaded||H._leaflet_disable_events||C.type==="click"&&this._isClickDisabled(H))){var V=C.type;V==="mousedown"&&r3(H),this._fireDOMEvent(C,V)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(C,H,V){if(C.type==="click"){var t=r({},C);t.type="preclick",this._fireDOMEvent(t,t.type,V)}var M=this._findEventTargets(C,H);if(V){for(var A=[],l=0;l<V.length;l++)V[l].listens(H,!0)&&A.push(V[l]);M=A.concat(M)}if(M.length){H==="contextmenu"&&L1(C);var m=M[0],v={originalEvent:C};if(C.type!=="keypress"&&C.type!=="keydown"&&C.type!=="keyup"){var x=m.getLatLng&&(!m._radius||m._radius<=10);v.containerPoint=x?this.latLngToContainerPoint(m.getLatLng()):this.mouseEventToContainerPoint(C),v.layerPoint=this.containerPointToLayerPoint(v.containerPoint),v.latlng=x?m.getLatLng():this.layerPointToLatLng(v.layerPoint)}for(l=0;l<M.length;l++)if(M[l].fire(H,v,!0),v.originalEvent._stopped||M[l].options.bubblingMouseEvents===!1&&N5(this._mouseEvents,H)!==-1)return}},_draggableMoved:function(C){return C=C.dragging&&C.dragging.enabled()?C:this,C.dragging&&C.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var C=0,H=this._handlers.length;C<H;C++)this._handlers[C].disable()},whenReady:function(C,H){return this._loaded?C.call(H||this,{target:this}):this.on("load",C,H),this},_getMapPanePos:function(){return G1(this._mapPane)||new k(0,0)},_moved:function(){var C=this._getMapPanePos();return C&&!C.equals([0,0])},_getTopLeftPoint:function(C,H){var V=C&&H!==void 0?this._getNewPixelOrigin(C,H):this.getPixelOrigin();return V.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(C,H){var V=this.getSize()._divideBy(2);return this.project(C,H)._subtract(V)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(C,H,V){var t=this._getNewPixelOrigin(V,H);return this.project(C,H)._subtract(t)},_latLngBoundsToNewLayerBounds:function(C,H,V){var t=this._getNewPixelOrigin(V,H);return M1([this.project(C.getSouthWest(),H)._subtract(t),this.project(C.getNorthWest(),H)._subtract(t),this.project(C.getSouthEast(),H)._subtract(t),this.project(C.getNorthEast(),H)._subtract(t)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(C){return this.latLngToLayerPoint(C).subtract(this._getCenterLayerPoint())},_limitCenter:function(C,H,V){if(!V)return C;var t=this.project(C,H),M=this.getSize().divideBy(2),A=new q(t.subtract(M),t.add(M)),l=this._getBoundsOffset(A,V,H);return Math.abs(l.x)<=1&&Math.abs(l.y)<=1?C:this.unproject(t.add(l),H)},_limitOffset:function(C,H){if(!H)return C;var V=this.getPixelBounds(),t=new q(V.min.add(C),V.max.add(C));return C.add(this._getBoundsOffset(t,H))},_getBoundsOffset:function(C,H,V){var t=M1(this.project(H.getNorthEast(),V),this.project(H.getSouthWest(),V)),M=t.min.subtract(C.min),A=t.max.subtract(C.max),l=this._rebound(M.x,-A.x),m=this._rebound(M.y,-A.y);return new k(l,m)},_rebound:function(C,H){return C+H>0?Math.round(C-H)/2:Math.max(0,Math.ceil(C))-Math.max(0,Math.floor(H))},_limitZoom:function(C){var H=this.getMinZoom(),V=this.getMaxZoom(),t=O.any3d?this.options.zoomSnap:1;return t&&(C=Math.round(C/t)*t),Math.max(H,Math.min(V,C))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){Y(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(C,H){var V=this._getCenterOffset(C)._trunc();return(H&&H.animate)!==!0&&!this.getSize().contains(V)?!1:(this.panBy(V,H),!0)},_createAnimProxy:function(){var C=this._proxy=z("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(C),this.on("zoomanim",function(H){var V=X5,t=this._proxy.style[V];U1(this._proxy,this.project(H.center,H.zoom),this.getZoomScale(H.zoom,1)),t===this._proxy.style[V]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){j(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var C=this.getCenter(),H=this.getZoom();U1(this._proxy,this.project(C,H),this.getZoomScale(H,1))},_catchTransitionEnd:function(C){this._animatingZoom&&C.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(C,H,V){if(this._animatingZoom)return!0;if(V=V||{},!this._zoomAnimated||V.animate===!1||this._nothingToAnimate()||Math.abs(H-this._zoom)>this.options.zoomAnimationThreshold)return!1;var t=this.getZoomScale(H),M=this._getCenterOffset(C)._divideBy(1-1/t);return V.animate!==!0&&!this.getSize().contains(M)?!1:(i1(function(){this._moveStart(!0,V.noMoveStart||!1)._animateZoom(C,H,!0)},this),!0)},_animateZoom:function(C,H,V,t){this._mapPane&&(V&&(this._animatingZoom=!0,this._animateToCenter=C,this._animateToZoom=H,B(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:C,zoom:H,noUpdate:t}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(o(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&Y(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function c6(C,H){return new D(C,H)}var v1=g1.extend({options:{position:"topright"},initialize:function(C){T(this,C)},getPosition:function(){return this.options.position},setPosition:function(C){var H=this._map;return H&&H.removeControl(this),this.options.position=C,H&&H.addControl(this),this},getContainer:function(){return this._container},addTo:function(C){this.remove(),this._map=C;var H=this._container=this.onAdd(C),V=this.getPosition(),t=C._controlCorners[V];return B(H,"leaflet-control"),V.indexOf("bottom")!==-1?t.insertBefore(H,t.firstChild):t.appendChild(H),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(j(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(C){this._map&&C&&C.screenX>0&&C.screenY>0&&this._map.getContainer().focus()}}),P2=function(C){return new v1(C)};D.include({addControl:function(C){return C.addTo(this),this},removeControl:function(C){return C.remove(),this},_initControlPos:function(){var C=this._controlCorners={},H="leaflet-",V=this._controlContainer=z("div",H+"control-container",this._container);function t(M,A){var l=H+M+" "+H+A;C[M+A]=z("div",l,V)}t("top","left"),t("top","right"),t("bottom","left"),t("bottom","right")},_clearControlPos:function(){for(var C in this._controlCorners)j(this._controlCorners[C]);j(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var j0=v1.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(C,H,V,t){return V<t?-1:t<V?1:0}},initialize:function(C,H,V){T(this,V),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var t in C)this._addLayer(C[t],t);for(t in H)this._addLayer(H[t],t,!0)},onAdd:function(C){this._initLayout(),this._update(),this._map=C,C.on("zoomend",this._checkDisabledLayers,this);for(var H=0;H<this._layers.length;H++)this._layers[H].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(C){return v1.prototype.addTo.call(this,C),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var C=0;C<this._layers.length;C++)this._layers[C].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(C,H){return this._addLayer(C,H),this._map?this._update():this},addOverlay:function(C,H){return this._addLayer(C,H,!0),this._map?this._update():this},removeLayer:function(C){C.off("add remove",this._onLayerChange,this);var H=this._getLayer(s(C));return H&&this._layers.splice(this._layers.indexOf(H),1),this._map?this._update():this},expand:function(){B(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var C=this._map.getSize().y-(this._container.offsetTop+50);return C<this._section.clientHeight?(B(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=C+"px"):Y(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return Y(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var C="leaflet-control-layers",H=this._container=z("div",C),V=this.options.collapsed;H.setAttribute("aria-haspopup",!0),k2(H),n3(H);var t=this._section=z("section",C+"-list");V&&(this._map.on("click",this.collapse,this),P(H,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var M=this._layersLink=z("a",C+"-toggle",H);M.href="#",M.title="Layers",M.setAttribute("role","button"),P(M,{keydown:function(A){A.keyCode===13&&this._expandSafely()},click:function(A){L1(A),this._expandSafely()}},this),V||this.expand(),this._baseLayersList=z("div",C+"-base",t),this._separator=z("div",C+"-separator",t),this._overlaysList=z("div",C+"-overlays",t),H.appendChild(t)},_getLayer:function(C){for(var H=0;H<this._layers.length;H++)if(this._layers[H]&&s(this._layers[H].layer)===C)return this._layers[H]},_addLayer:function(C,H,V){this._map&&C.on("add remove",this._onLayerChange,this),this._layers.push({layer:C,name:H,overlay:V}),this.options.sortLayers&&this._layers.sort(o(function(t,M){return this.options.sortFunction(t.layer,M.layer,t.name,M.name)},this)),this.options.autoZIndex&&C.setZIndex&&(this._lastZIndex++,C.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;L5(this._baseLayersList),L5(this._overlaysList),this._layerControlInputs=[];var C,H,V,t,M=0;for(V=0;V<this._layers.length;V++)t=this._layers[V],this._addItem(t),H=H||t.overlay,C=C||!t.overlay,M+=t.overlay?0:1;return this.options.hideSingleBase&&(C=C&&M>1,this._baseLayersList.style.display=C?"":"none"),this._separator.style.display=H&&C?"":"none",this},_onLayerChange:function(C){this._handlingClick||this._update();var H=this._getLayer(s(C.target)),V=H.overlay?C.type==="add"?"overlayadd":"overlayremove":C.type==="add"?"baselayerchange":null;V&&this._map.fire(V,H)},_createRadioElement:function(C,H){var V='<input type="radio" class="leaflet-control-layers-selector" name="'+C+'"'+(H?' checked="checked"':"")+"/>",t=document.createElement("div");return t.innerHTML=V,t.firstChild},_addItem:function(C){var H=document.createElement("label"),V=this._map.hasLayer(C.layer),t;C.overlay?(t=document.createElement("input"),t.type="checkbox",t.className="leaflet-control-layers-selector",t.defaultChecked=V):t=this._createRadioElement("leaflet-base-layers_"+s(this),V),this._layerControlInputs.push(t),t.layerId=s(C.layer),P(t,"click",this._onInputClick,this);var M=document.createElement("span");M.innerHTML=" "+C.name;var A=document.createElement("span");H.appendChild(A),A.appendChild(t),A.appendChild(M);var l=C.overlay?this._overlaysList:this._baseLayersList;return l.appendChild(H),this._checkDisabledLayers(),H},_onInputClick:function(){if(!this._preventClick){var C=this._layerControlInputs,H,V,t=[],M=[];this._handlingClick=!0;for(var A=C.length-1;A>=0;A--)H=C[A],V=this._getLayer(H.layerId).layer,H.checked?t.push(V):H.checked||M.push(V);for(A=0;A<M.length;A++)this._map.hasLayer(M[A])&&this._map.removeLayer(M[A]);for(A=0;A<t.length;A++)this._map.hasLayer(t[A])||this._map.addLayer(t[A]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var C=this._layerControlInputs,H,V,t=this._map.getZoom(),M=C.length-1;M>=0;M--)H=C[M],V=this._getLayer(H.layerId).layer,H.disabled=V.options.minZoom!==void 0&&t<V.options.minZoom||V.options.maxZoom!==void 0&&t>V.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var C=this._section;this._preventClick=!0,P(C,"click",L1),this.expand();var H=this;setTimeout(function(){G(C,"click",L1),H._preventClick=!1})}}),x6=function(C,H,V){return new j0(C,H,V)},s3=v1.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(C){var H="leaflet-control-zoom",V=z("div",H+" leaflet-bar"),t=this.options;return this._zoomInButton=this._createButton(t.zoomInText,t.zoomInTitle,H+"-in",V,this._zoomIn),this._zoomOutButton=this._createButton(t.zoomOutText,t.zoomOutTitle,H+"-out",V,this._zoomOut),this._updateDisabled(),C.on("zoomend zoomlevelschange",this._updateDisabled,this),V},onRemove:function(C){C.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(C){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(C.shiftKey?3:1))},_zoomOut:function(C){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(C.shiftKey?3:1))},_createButton:function(C,H,V,t,M){var A=z("a",V,t);return A.innerHTML=C,A.href="#",A.title=H,A.setAttribute("role","button"),A.setAttribute("aria-label",H),k2(A),P(A,"click",K1),P(A,"click",M,this),P(A,"click",this._refocusOnMap,this),A},_updateDisabled:function(){var C=this._map,H="leaflet-disabled";Y(this._zoomInButton,H),Y(this._zoomOutButton,H),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||C._zoom===C.getMinZoom())&&(B(this._zoomOutButton,H),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||C._zoom===C.getMaxZoom())&&(B(this._zoomInButton,H),this._zoomInButton.setAttribute("aria-disabled","true"))}});D.mergeOptions({zoomControl:!0}),D.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new s3,this.addControl(this.zoomControl))});var h6=function(C){return new s3(C)},Y0=v1.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(C){var H="leaflet-control-scale",V=z("div",H),t=this.options;return this._addScales(t,H+"-line",V),C.on(t.updateWhenIdle?"moveend":"move",this._update,this),C.whenReady(this._update,this),V},onRemove:function(C){C.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(C,H,V){C.metric&&(this._mScale=z("div",H,V)),C.imperial&&(this._iScale=z("div",H,V))},_update:function(){var C=this._map,H=C.getSize().y/2,V=C.distance(C.containerPointToLatLng([0,H]),C.containerPointToLatLng([this.options.maxWidth,H]));this._updateScales(V)},_updateScales:function(C){this.options.metric&&C&&this._updateMetric(C),this.options.imperial&&C&&this._updateImperial(C)},_updateMetric:function(C){var H=this._getRoundNum(C),V=H<1e3?H+" m":H/1e3+" km";this._updateScale(this._mScale,V,H/C)},_updateImperial:function(C){var H=C*3.2808399,V,t,M;H>5280?(V=H/5280,t=this._getRoundNum(V),this._updateScale(this._iScale,t+" mi",t/V)):(M=this._getRoundNum(H),this._updateScale(this._iScale,M+" ft",M/H))},_updateScale:function(C,H,V){C.style.width=Math.round(this.options.maxWidth*V)+"px",C.innerHTML=H},_getRoundNum:function(C){var H=Math.pow(10,(Math.floor(C)+"").length-1),V=C/H;return V=V>=10?10:V>=5?5:V>=3?3:V>=2?2:1,H*V}}),Z6=function(C){return new Y0(C)},f6='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',d3=v1.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(O.inlineSvg?f6+" ":"")+"Leaflet</a>"},initialize:function(C){T(this,C),this._attributions={}},onAdd:function(C){C.attributionControl=this,this._container=z("div","leaflet-control-attribution"),k2(this._container);for(var H in C._layers)C._layers[H].getAttribution&&this.addAttribution(C._layers[H].getAttribution());return this._update(),C.on("layeradd",this._addAttribution,this),this._container},onRemove:function(C){C.off("layeradd",this._addAttribution,this)},_addAttribution:function(C){C.layer.getAttribution&&(this.addAttribution(C.layer.getAttribution()),C.layer.once("remove",function(){this.removeAttribution(C.layer.getAttribution())},this))},setPrefix:function(C){return this.options.prefix=C,this._update(),this},addAttribution:function(C){return C?(this._attributions[C]||(this._attributions[C]=0),this._attributions[C]++,this._update(),this):this},removeAttribution:function(C){return C?(this._attributions[C]&&(this._attributions[C]--,this._update()),this):this},_update:function(){if(this._map){var C=[];for(var H in this._attributions)this._attributions[H]&&C.push(H);var V=[];this.options.prefix&&V.push(this.options.prefix),C.length&&V.push(C.join(", ")),this._container.innerHTML=V.join(' <span aria-hidden="true">|</span> ')}}});D.mergeOptions({attributionControl:!0}),D.addInitHook(function(){this.options.attributionControl&&new d3().addTo(this)});var S6=function(C){return new d3(C)};v1.Layers=j0,v1.Zoom=s3,v1.Scale=Y0,v1.Attribution=d3,P2.layers=x6,P2.zoom=h6,P2.scale=Z6,P2.attribution=S6;var Z1=g1.extend({initialize:function(C){this._map=C},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});Z1.addTo=function(C,H){return C.addHandler(H,this),this};var g6={Events:A1},J0=O.touch?"touchstart mousedown":"mousedown",R1=f2.extend({options:{clickTolerance:3},initialize:function(C,H,V,t){T(this,t),this._element=C,this._dragStartTarget=H||C,this._preventOutline=V},enable:function(){this._enabled||(P(this._dragStartTarget,J0,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(R1._dragging===this&&this.finishDrag(!0),G(this._dragStartTarget,J0,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(C){if(this._enabled&&(this._moved=!1,!C3(this._element,"leaflet-zoom-anim"))){if(C.touches&&C.touches.length!==1){R1._dragging===this&&this.finishDrag();return}if(!(R1._dragging||C.shiftKey||C.which!==1&&C.button!==1&&!C.touches)&&(R1._dragging=this,this._preventOutline&&r3(this._element),L3(),y2(),!this._moving)){this.fire("down");var H=C.touches?C.touches[0]:C,V=W0(this._element);this._startPoint=new k(H.clientX,H.clientY),this._startPos=G1(this._element),this._parentScale=i3(V);var t=C.type==="mousedown";P(document,t?"mousemove":"touchmove",this._onMove,this),P(document,t?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(C){if(this._enabled){if(C.touches&&C.touches.length>1){this._moved=!0;return}var H=C.touches&&C.touches.length===1?C.touches[0]:C,V=new k(H.clientX,H.clientY)._subtract(this._startPoint);!V.x&&!V.y||Math.abs(V.x)+Math.abs(V.y)<this.options.clickTolerance||(V.x/=this._parentScale.x,V.y/=this._parentScale.y,L1(C),this._moved||(this.fire("dragstart"),this._moved=!0,B(document.body,"leaflet-dragging"),this._lastTarget=C.target||C.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),B(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(V),this._moving=!0,this._lastEvent=C,this._updatePosition())}},_updatePosition:function(){var C={originalEvent:this._lastEvent};this.fire("predrag",C),X(this._element,this._newPos),this.fire("drag",C)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(C){Y(document.body,"leaflet-dragging"),this._lastTarget&&(Y(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),G(document,"mousemove touchmove",this._onMove,this),G(document,"mouseup touchend touchcancel",this._onUp,this),e3(),b2();var H=this._moved&&this._moving;this._moving=!1,R1._dragging=!1,H&&this.fire("dragend",{noInertia:C,distance:this._newPos.distanceTo(this._startPos)})}});function X0(C,H,V){var t,M=[1,4,2,8],A,l,m,v,x,S,y,R;for(A=0,S=C.length;A<S;A++)C[A]._code=q1(C[A],H);for(m=0;m<4;m++){for(y=M[m],t=[],A=0,S=C.length,l=S-1;A<S;l=A++)v=C[A],x=C[l],v._code&y?x._code&y||(R=M5(x,v,y,H,V),R._code=q1(R,H),t.push(R)):(x._code&y&&(R=M5(x,v,y,H,V),R._code=q1(R,H),t.push(R)),t.push(v));C=t}return C}function C7(C,H){var V,t,M,A,l,m,v,x,S;if(!C||C.length===0)throw new Error("latlngs not passed");l1(C)||(console.warn("latlngs are not flat! Only the first ring will be used"),C=C[0]);var y=$([0,0]),R=J(C),t1=R.getNorthWest().distanceTo(R.getSouthWest())*R.getNorthEast().distanceTo(R.getNorthWest());t1<1700&&(y=l3(C));var H1=C.length,p1=[];for(V=0;V<H1;V++){var a1=$(C[V]);p1.push(H.project($([a1.lat-y.lat,a1.lng-y.lng])))}for(m=v=x=0,V=0,t=H1-1;V<H1;t=V++)M=p1[V],A=p1[t],l=M.y*A.x-A.y*M.x,v+=(M.x+A.x)*l,x+=(M.y+A.y)*l,m+=l*3;m===0?S=p1[0]:S=[v/m,x/m];var s2=H.unproject(w(S));return $([s2.lat+y.lat,s2.lng+y.lng])}function l3(C){for(var H=0,V=0,t=0,M=0;M<C.length;M++){var A=$(C[M]);H+=A.lat,V+=A.lng,t++}return $([H/t,V/t])}var _6={__proto__:null,clipPolygon:X0,polygonCenter:C7,centroid:l3};function H7(C,H){if(!H||!C.length)return C.slice();var V=H*H;return C=b6(C,V),C=y6(C,V),C}function V7(C,H,V){return Math.sqrt(T2(C,H,V,!0))}function O6(C,H,V){return T2(C,H,V)}function y6(C,H){var V=C.length,t=typeof Uint8Array<"u"?Uint8Array:Array,M=new t(V);M[0]=M[V-1]=1,p3(C,M,H,0,V-1);var A,l=[];for(A=0;A<V;A++)M[A]&&l.push(C[A]);return l}function p3(C,H,V,t,M){var A=0,l,m,v;for(m=t+1;m<=M-1;m++)v=T2(C[m],C[t],C[M],!0),v>A&&(l=m,A=v);A>V&&(H[l]=1,p3(C,H,V,t,l),p3(C,H,V,l,M))}function b6(C,H){for(var V=[C[0]],t=1,M=0,A=C.length;t<A;t++)w6(C[t],C[M])>H&&(V.push(C[t]),M=t);return M<A-1&&V.push(C[A-1]),V}var L7;function e7(C,H,V,t,M){var A=t?L7:q1(C,V),l=q1(H,V),m,v,x;for(L7=l;;){if(!(A|l))return[C,H];if(A&l)return!1;m=A||l,v=M5(C,H,m,V,M),x=q1(v,V),m===A?(C=v,A=x):(H=v,l=x)}}function M5(C,H,V,t,M){var A=H.x-C.x,l=H.y-C.y,m=t.min,v=t.max,x,S;return V&8?(x=C.x+A*(v.y-C.y)/l,S=v.y):V&4?(x=C.x+A*(m.y-C.y)/l,S=m.y):V&2?(x=v.x,S=C.y+l*(v.x-C.x)/A):V&1&&(x=m.x,S=C.y+l*(m.x-C.x)/A),new k(x,S,M)}function q1(C,H){var V=0;return C.x<H.min.x?V|=1:C.x>H.max.x&&(V|=2),C.y<H.min.y?V|=4:C.y>H.max.y&&(V|=8),V}function w6(C,H){var V=H.x-C.x,t=H.y-C.y;return V*V+t*t}function T2(C,H,V,t){var M=H.x,A=H.y,l=V.x-M,m=V.y-A,v=l*l+m*m,x;return v>0&&(x=((C.x-M)*l+(C.y-A)*m)/v,x>1?(M=V.x,A=V.y):x>0&&(M+=l*x,A+=m*x)),l=C.x-M,m=C.y-A,t?l*l+m*m:new k(M,A)}function l1(C){return!m1(C[0])||typeof C[0][0]!="object"&&typeof C[0][0]<"u"}function t7(C){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),l1(C)}function r7(C,H){var V,t,M,A,l,m,v,x;if(!C||C.length===0)throw new Error("latlngs not passed");l1(C)||(console.warn("latlngs are not flat! Only the first ring will be used"),C=C[0]);var S=$([0,0]),y=J(C),R=y.getNorthWest().distanceTo(y.getSouthWest())*y.getNorthEast().distanceTo(y.getNorthWest());R<1700&&(S=l3(C));var t1=C.length,H1=[];for(V=0;V<t1;V++){var p1=$(C[V]);H1.push(H.project($([p1.lat-S.lat,p1.lng-S.lng])))}for(V=0,t=0;V<t1-1;V++)t+=H1[V].distanceTo(H1[V+1])/2;if(t===0)x=H1[0];else for(V=0,A=0;V<t1-1;V++)if(l=H1[V],m=H1[V+1],M=l.distanceTo(m),A+=M,A>t){v=(A-t)/M,x=[m.x-v*(m.x-l.x),m.y-v*(m.y-l.y)];break}var a1=H.unproject(w(x));return $([a1.lat+S.lat,a1.lng+S.lng])}var k6={__proto__:null,simplify:H7,pointToSegmentDistance:V7,closestPointOnSegment:O6,clipSegment:e7,_getEdgeIntersection:M5,_getBitCode:q1,_sqClosestPointOnSegment:T2,isFlat:l1,_flat:t7,polylineCenter:r7},m3={project:function(C){return new k(C.lng,C.lat)},unproject:function(C){return new U(C.y,C.x)},bounds:new q([-180,-90],[180,90])},v3={R:6378137,R_MINOR:6356752314245179e-9,bounds:new q([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(C){var H=Math.PI/180,V=this.R,t=C.lat*H,M=this.R_MINOR/V,A=Math.sqrt(1-M*M),l=A*Math.sin(t),m=Math.tan(Math.PI/4-t/2)/Math.pow((1-l)/(1+l),A/2);return t=-V*Math.log(Math.max(m,1e-10)),new k(C.lng*H*V,t)},unproject:function(C){for(var H=180/Math.PI,V=this.R,t=this.R_MINOR/V,M=Math.sqrt(1-t*t),A=Math.exp(-C.y/V),l=Math.PI/2-2*Math.atan(A),m=0,v=.1,x;m<15&&Math.abs(v)>1e-7;m++)x=M*Math.sin(l),x=Math.pow((1-x)/(1+x),M/2),v=Math.PI/2-2*Math.atan(A*x)-l,l+=v;return new U(l*H,C.x*H/V)}},P6={__proto__:null,LonLat:m3,Mercator:v3,SphericalMercator:W5},T6=r({},B1,{code:"EPSG:3395",projection:v3,transformation:(function(){var C=.5/(Math.PI*v3.R);return S2(C,.5,-C,.5)})()}),i7=r({},B1,{code:"EPSG:4326",projection:m3,transformation:S2(1/180,1,-1/180,.5)}),B6=r({},_1,{projection:m3,transformation:S2(1,0,-1,0),scale:function(C){return Math.pow(2,C)},zoom:function(C){return Math.log(C)/Math.LN2},distance:function(C,H){var V=H.lng-C.lng,t=H.lat-C.lat;return Math.sqrt(V*V+t*t)},infinite:!0});_1.Earth=B1,_1.EPSG3395=T6,_1.EPSG3857=G5,_1.EPSG900913=N9,_1.EPSG4326=i7,_1.Simple=B6;var u1=f2.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(C){return C.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(C){return C&&C.removeLayer(this),this},getPane:function(C){return this._map.getPane(C?this.options[C]||C:this.options.pane)},addInteractiveTarget:function(C){return this._map._targets[s(C)]=this,this},removeInteractiveTarget:function(C){return delete this._map._targets[s(C)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(C){var H=C.target;if(H.hasLayer(this)){if(this._map=H,this._zoomAnimated=H._zoomAnimated,this.getEvents){var V=this.getEvents();H.on(V,this),this.once("remove",function(){H.off(V,this)},this)}this.onAdd(H),this.fire("add"),H.fire("layeradd",{layer:this})}}});D.include({addLayer:function(C){if(!C._layerAdd)throw new Error("The provided object is not a Layer.");var H=s(C);return this._layers[H]?this:(this._layers[H]=C,C._mapToAdd=this,C.beforeAdd&&C.beforeAdd(this),this.whenReady(C._layerAdd,C),this)},removeLayer:function(C){var H=s(C);return this._layers[H]?(this._loaded&&C.onRemove(this),delete this._layers[H],this._loaded&&(this.fire("layerremove",{layer:C}),C.fire("remove")),C._map=C._mapToAdd=null,this):this},hasLayer:function(C){return s(C)in this._layers},eachLayer:function(C,H){for(var V in this._layers)C.call(H,this._layers[V]);return this},_addLayers:function(C){C=C?m1(C)?C:[C]:[];for(var H=0,V=C.length;H<V;H++)this.addLayer(C[H])},_addZoomLimit:function(C){(!isNaN(C.options.maxZoom)||!isNaN(C.options.minZoom))&&(this._zoomBoundLayers[s(C)]=C,this._updateZoomLevels())},_removeZoomLimit:function(C){var H=s(C);this._zoomBoundLayers[H]&&(delete this._zoomBoundLayers[H],this._updateZoomLevels())},_updateZoomLevels:function(){var C=1/0,H=-1/0,V=this._getZoomSpan();for(var t in this._zoomBoundLayers){var M=this._zoomBoundLayers[t].options;C=M.minZoom===void 0?C:Math.min(C,M.minZoom),H=M.maxZoom===void 0?H:Math.max(H,M.maxZoom)}this._layersMaxZoom=H===-1/0?void 0:H,this._layersMinZoom=C===1/0?void 0:C,V!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var M2=u1.extend({initialize:function(C,H){T(this,H),this._layers={};var V,t;if(C)for(V=0,t=C.length;V<t;V++)this.addLayer(C[V])},addLayer:function(C){var H=this.getLayerId(C);return this._layers[H]=C,this._map&&this._map.addLayer(C),this},removeLayer:function(C){var H=C in this._layers?C:this.getLayerId(C);return this._map&&this._layers[H]&&this._map.removeLayer(this._layers[H]),delete this._layers[H],this},hasLayer:function(C){var H=typeof C=="number"?C:this.getLayerId(C);return H in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(C){var H=Array.prototype.slice.call(arguments,1),V,t;for(V in this._layers)t=this._layers[V],t[C]&&t[C].apply(t,H);return this},onAdd:function(C){this.eachLayer(C.addLayer,C)},onRemove:function(C){this.eachLayer(C.removeLayer,C)},eachLayer:function(C,H){for(var V in this._layers)C.call(H,this._layers[V]);return this},getLayer:function(C){return this._layers[C]},getLayers:function(){var C=[];return this.eachLayer(C.push,C),C},setZIndex:function(C){return this.invoke("setZIndex",C)},getLayerId:function(C){return s(C)}}),R6=function(C,H){return new M2(C,H)},O1=M2.extend({addLayer:function(C){return this.hasLayer(C)?this:(C.addEventParent(this),M2.prototype.addLayer.call(this,C),this.fire("layeradd",{layer:C}))},removeLayer:function(C){return this.hasLayer(C)?(C in this._layers&&(C=this._layers[C]),C.removeEventParent(this),M2.prototype.removeLayer.call(this,C),this.fire("layerremove",{layer:C})):this},setStyle:function(C){return this.invoke("setStyle",C)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var C=new o1;for(var H in this._layers){var V=this._layers[H];C.extend(V.getBounds?V.getBounds():V.getLatLng())}return C}}),E6=function(C,H){return new O1(C,H)},o2=g1.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(C){T(this,C)},createIcon:function(C){return this._createIcon("icon",C)},createShadow:function(C){return this._createIcon("shadow",C)},_createIcon:function(C,H){var V=this._getIconUrl(C);if(!V){if(C==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var t=this._createImg(V,H&&H.tagName==="IMG"?H:null);return this._setIconStyles(t,C),(this.options.crossOrigin||this.options.crossOrigin==="")&&(t.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),t},_setIconStyles:function(C,H){var V=this.options,t=V[H+"Size"];typeof t=="number"&&(t=[t,t]);var M=w(t),A=w(H==="shadow"&&V.shadowAnchor||V.iconAnchor||M&&M.divideBy(2,!0));C.className="leaflet-marker-"+H+" "+(V.className||""),A&&(C.style.marginLeft=-A.x+"px",C.style.marginTop=-A.y+"px"),M&&(C.style.width=M.x+"px",C.style.height=M.y+"px")},_createImg:function(C,H){return H=H||document.createElement("img"),H.src=C,H},_getIconUrl:function(C){return O.retina&&this.options[C+"RetinaUrl"]||this.options[C+"Url"]}});function F6(C){return new o2(C)}var B2=o2.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(C){return typeof B2.imagePath!="string"&&(B2.imagePath=this._detectIconPath()),(this.options.imagePath||B2.imagePath)+o2.prototype._getIconUrl.call(this,C)},_stripUrl:function(C){var H=function(V,t,M){var A=t.exec(V);return A&&A[M]};return C=H(C,/^url\((['"])?(.+)\1\)$/,2),C&&H(C,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var C=z("div","leaflet-default-icon-path",document.body),H=O2(C,"background-image")||O2(C,"backgroundImage");if(document.body.removeChild(C),H=this._stripUrl(H),H)return H;var V=document.querySelector('link[href$="leaflet.css"]');return V?V.href.substring(0,V.href.length-11-1):""}}),M7=Z1.extend({initialize:function(C){this._marker=C},addHooks:function(){var C=this._marker._icon;this._draggable||(this._draggable=new R1(C,C,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),B(C,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&Y(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(C){var H=this._marker,V=H._map,t=this._marker.options.autoPanSpeed,M=this._marker.options.autoPanPadding,A=G1(H._icon),l=V.getPixelBounds(),m=V.getPixelOrigin(),v=M1(l.min._subtract(m).add(M),l.max._subtract(m).subtract(M));if(!v.contains(A)){var x=w((Math.max(v.max.x,A.x)-v.max.x)/(l.max.x-v.max.x)-(Math.min(v.min.x,A.x)-v.min.x)/(l.min.x-v.min.x),(Math.max(v.max.y,A.y)-v.max.y)/(l.max.y-v.max.y)-(Math.min(v.min.y,A.y)-v.min.y)/(l.min.y-v.min.y)).multiplyBy(t);V.panBy(x,{animate:!1}),this._draggable._newPos._add(x),this._draggable._startPos._add(x),X(H._icon,this._draggable._newPos),this._onDrag(C),this._panRequest=i1(this._adjustPan.bind(this,C))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(C){this._marker.options.autoPan&&(s1(this._panRequest),this._panRequest=i1(this._adjustPan.bind(this,C)))},_onDrag:function(C){var H=this._marker,V=H._shadow,t=G1(H._icon),M=H._map.layerPointToLatLng(t);V&&X(V,t),H._latlng=M,C.latlng=M,C.oldLatLng=this._oldLatLng,H.fire("move",C).fire("drag",C)},_onDragEnd:function(C){s1(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",C)}}),o5=u1.extend({options:{icon:new B2,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(C,H){T(this,H),this._latlng=$(C)},onAdd:function(C){this._zoomAnimated=this._zoomAnimated&&C.options.markerZoomAnimation,this._zoomAnimated&&C.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(C){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&C.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(C){var H=this._latlng;return this._latlng=$(C),this.update(),this.fire("move",{oldLatLng:H,latlng:this._latlng})},setZIndexOffset:function(C){return this.options.zIndexOffset=C,this.update()},getIcon:function(){return this.options.icon},setIcon:function(C){return this.options.icon=C,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var C=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(C)}return this},_initIcon:function(){var C=this.options,H="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),V=C.icon.createIcon(this._icon),t=!1;V!==this._icon&&(this._icon&&this._removeIcon(),t=!0,C.title&&(V.title=C.title),V.tagName==="IMG"&&(V.alt=C.alt||"")),B(V,H),C.keyboard&&(V.tabIndex="0",V.setAttribute("role","button")),this._icon=V,C.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&P(V,"focus",this._panOnFocus,this);var M=C.icon.createShadow(this._shadow),A=!1;M!==this._shadow&&(this._removeShadow(),A=!0),M&&(B(M,H),M.alt=""),this._shadow=M,C.opacity<1&&this._updateOpacity(),t&&this.getPane().appendChild(this._icon),this._initInteraction(),M&&A&&this.getPane(C.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&G(this._icon,"focus",this._panOnFocus,this),j(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&j(this._shadow),this._shadow=null},_setPos:function(C){this._icon&&X(this._icon,C),this._shadow&&X(this._shadow,C),this._zIndex=C.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(C){this._icon&&(this._icon.style.zIndex=this._zIndex+C)},_animateZoom:function(C){var H=this._map._latLngToNewLayerPoint(this._latlng,C.zoom,C.center).round();this._setPos(H)},_initInteraction:function(){if(this.options.interactive&&(B(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),M7)){var C=this.options.draggable;this.dragging&&(C=this.dragging.enabled(),this.dragging.disable()),this.dragging=new M7(this),C&&this.dragging.enable()}},setOpacity:function(C){return this.options.opacity=C,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var C=this.options.opacity;this._icon&&d1(this._icon,C),this._shadow&&d1(this._shadow,C)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var C=this._map;if(C){var H=this.options.icon.options,V=H.iconSize?w(H.iconSize):w(0,0),t=H.iconAnchor?w(H.iconAnchor):w(0,0);C.panInside(this._latlng,{paddingTopLeft:t,paddingBottomRight:V.subtract(t)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function $6(C,H){return new o5(C,H)}var E1=u1.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(C){this._renderer=C.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(C){return T(this,C),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&C&&Object.prototype.hasOwnProperty.call(C,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),a5=E1.extend({options:{fill:!0,radius:10},initialize:function(C,H){T(this,H),this._latlng=$(C),this._radius=this.options.radius},setLatLng:function(C){var H=this._latlng;return this._latlng=$(C),this.redraw(),this.fire("move",{oldLatLng:H,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(C){return this.options.radius=this._radius=C,this.redraw()},getRadius:function(){return this._radius},setStyle:function(C){var H=C&&C.radius||this._radius;return E1.prototype.setStyle.call(this,C),this.setRadius(H),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var C=this._radius,H=this._radiusY||C,V=this._clickTolerance(),t=[C+V,H+V];this._pxBounds=new q(this._point.subtract(t),this._point.add(t))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(C){return C.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function D6(C,H){return new a5(C,H)}var u3=a5.extend({initialize:function(C,H,V){if(typeof H=="number"&&(H=r({},V,{radius:H})),T(this,H),this._latlng=$(C),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(C){return this._mRadius=C,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var C=[this._radius,this._radiusY||this._radius];return new o1(this._map.layerPointToLatLng(this._point.subtract(C)),this._map.layerPointToLatLng(this._point.add(C)))},setStyle:E1.prototype.setStyle,_project:function(){var C=this._latlng.lng,H=this._latlng.lat,V=this._map,t=V.options.crs;if(t.distance===B1.distance){var M=Math.PI/180,A=this._mRadius/B1.R/M,l=V.project([H+A,C]),m=V.project([H-A,C]),v=l.add(m).divideBy(2),x=V.unproject(v).lat,S=Math.acos((Math.cos(A*M)-Math.sin(H*M)*Math.sin(x*M))/(Math.cos(H*M)*Math.cos(x*M)))/M;(isNaN(S)||S===0)&&(S=A/Math.cos(Math.PI/180*H)),this._point=v.subtract(V.getPixelOrigin()),this._radius=isNaN(S)?0:v.x-V.project([x,C-S]).x,this._radiusY=v.y-l.y}else{var y=t.unproject(t.project(this._latlng).subtract([this._mRadius,0]));this._point=V.latLngToLayerPoint(this._latlng),this._radius=this._point.x-V.latLngToLayerPoint(y).x}this._updateBounds()}});function N6(C,H,V){return new u3(C,H,V)}var y1=E1.extend({options:{smoothFactor:1,noClip:!1},initialize:function(C,H){T(this,H),this._setLatLngs(C)},getLatLngs:function(){return this._latlngs},setLatLngs:function(C){return this._setLatLngs(C),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(C){for(var H=1/0,V=null,t=T2,M,A,l=0,m=this._parts.length;l<m;l++)for(var v=this._parts[l],x=1,S=v.length;x<S;x++){M=v[x-1],A=v[x];var y=t(C,M,A,!0);y<H&&(H=y,V=t(C,M,A))}return V&&(V.distance=Math.sqrt(H)),V},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return r7(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(C,H){return H=H||this._defaultShape(),C=$(C),H.push(C),this._bounds.extend(C),this.redraw()},_setLatLngs:function(C){this._bounds=new o1,this._latlngs=this._convertLatLngs(C)},_defaultShape:function(){return l1(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(C){for(var H=[],V=l1(C),t=0,M=C.length;t<M;t++)V?(H[t]=$(C[t]),this._bounds.extend(H[t])):H[t]=this._convertLatLngs(C[t]);return H},_project:function(){var C=new q;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,C),this._bounds.isValid()&&C.isValid()&&(this._rawPxBounds=C,this._updateBounds())},_updateBounds:function(){var C=this._clickTolerance(),H=new k(C,C);this._rawPxBounds&&(this._pxBounds=new q([this._rawPxBounds.min.subtract(H),this._rawPxBounds.max.add(H)]))},_projectLatlngs:function(C,H,V){var t=C[0]instanceof U,M=C.length,A,l;if(t){for(l=[],A=0;A<M;A++)l[A]=this._map.latLngToLayerPoint(C[A]),V.extend(l[A]);H.push(l)}else for(A=0;A<M;A++)this._projectLatlngs(C[A],H,V)},_clipPoints:function(){var C=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(C))){if(this.options.noClip){this._parts=this._rings;return}var H=this._parts,V,t,M,A,l,m,v;for(V=0,M=0,A=this._rings.length;V<A;V++)for(v=this._rings[V],t=0,l=v.length;t<l-1;t++)m=e7(v[t],v[t+1],C,t,!0),m&&(H[M]=H[M]||[],H[M].push(m[0]),(m[1]!==v[t+1]||t===l-2)&&(H[M].push(m[1]),M++))}},_simplifyPoints:function(){for(var C=this._parts,H=this.options.smoothFactor,V=0,t=C.length;V<t;V++)C[V]=H7(C[V],H)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(C,H){var V,t,M,A,l,m,v=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(C))return!1;for(V=0,A=this._parts.length;V<A;V++)for(m=this._parts[V],t=0,l=m.length,M=l-1;t<l;M=t++)if(!(!H&&t===0)&&V7(C,m[M],m[t])<=v)return!0;return!1}});function z6(C,H){return new y1(C,H)}y1._flat=t7;var a2=y1.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return C7(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(C){var H=y1.prototype._convertLatLngs.call(this,C),V=H.length;return V>=2&&H[0]instanceof U&&H[0].equals(H[V-1])&&H.pop(),H},_setLatLngs:function(C){y1.prototype._setLatLngs.call(this,C),l1(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return l1(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var C=this._renderer._bounds,H=this.options.weight,V=new k(H,H);if(C=new q(C.min.subtract(V),C.max.add(V)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(C))){if(this.options.noClip){this._parts=this._rings;return}for(var t=0,M=this._rings.length,A;t<M;t++)A=X0(this._rings[t],C,!0),A.length&&this._parts.push(A)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(C){var H=!1,V,t,M,A,l,m,v,x;if(!this._pxBounds||!this._pxBounds.contains(C))return!1;for(A=0,v=this._parts.length;A<v;A++)for(V=this._parts[A],l=0,x=V.length,m=x-1;l<x;m=l++)t=V[l],M=V[m],t.y>C.y!=M.y>C.y&&C.x<(M.x-t.x)*(C.y-t.y)/(M.y-t.y)+t.x&&(H=!H);return H||y1.prototype._containsPoint.call(this,C,!0)}});function I6(C,H){return new a2(C,H)}var b1=O1.extend({initialize:function(C,H){T(this,H),this._layers={},C&&this.addData(C)},addData:function(C){var H=m1(C)?C:C.features,V,t,M;if(H){for(V=0,t=H.length;V<t;V++)M=H[V],(M.geometries||M.geometry||M.features||M.coordinates)&&this.addData(M);return this}var A=this.options;if(A.filter&&!A.filter(C))return this;var l=n5(C,A);return l?(l.feature=d5(C),l.defaultOptions=l.options,this.resetStyle(l),A.onEachFeature&&A.onEachFeature(C,l),this.addLayer(l)):this},resetStyle:function(C){return C===void 0?this.eachLayer(this.resetStyle,this):(C.options=r({},C.defaultOptions),this._setLayerStyle(C,this.options.style),this)},setStyle:function(C){return this.eachLayer(function(H){this._setLayerStyle(H,C)},this)},_setLayerStyle:function(C,H){C.setStyle&&(typeof H=="function"&&(H=H(C.feature)),C.setStyle(H))}});function n5(C,H){var V=C.type==="Feature"?C.geometry:C,t=V?V.coordinates:null,M=[],A=H&&H.pointToLayer,l=H&&H.coordsToLatLng||c3,m,v,x,S;if(!t&&!V)return null;switch(V.type){case"Point":return m=l(t),o7(A,C,m,H);case"MultiPoint":for(x=0,S=t.length;x<S;x++)m=l(t[x]),M.push(o7(A,C,m,H));return new O1(M);case"LineString":case"MultiLineString":return v=A5(t,V.type==="LineString"?0:1,l),new y1(v,H);case"Polygon":case"MultiPolygon":return v=A5(t,V.type==="Polygon"?1:2,l),new a2(v,H);case"GeometryCollection":for(x=0,S=V.geometries.length;x<S;x++){var y=n5({geometry:V.geometries[x],type:"Feature",properties:C.properties},H);y&&M.push(y)}return new O1(M);case"FeatureCollection":for(x=0,S=V.features.length;x<S;x++){var R=n5(V.features[x],H);R&&M.push(R)}return new O1(M);default:throw new Error("Invalid GeoJSON object.")}}function o7(C,H,V,t){return C?C(H,V):new o5(V,t&&t.markersInheritOptions&&t)}function c3(C){return new U(C[1],C[0],C[2])}function A5(C,H,V){for(var t=[],M=0,A=C.length,l;M<A;M++)l=H?A5(C[M],H-1,V):(V||c3)(C[M]),t.push(l);return t}function x3(C,H){return C=$(C),C.alt!==void 0?[g(C.lng,H),g(C.lat,H),g(C.alt,H)]:[g(C.lng,H),g(C.lat,H)]}function s5(C,H,V,t){for(var M=[],A=0,l=C.length;A<l;A++)M.push(H?s5(C[A],l1(C[A])?0:H-1,V,t):x3(C[A],t));return!H&&V&&M.length>0&&M.push(M[0].slice()),M}function n2(C,H){return C.feature?r({},C.feature,{geometry:H}):d5(H)}function d5(C){return C.type==="Feature"||C.type==="FeatureCollection"?C:{type:"Feature",properties:{},geometry:C}}var h3={toGeoJSON:function(C){return n2(this,{type:"Point",coordinates:x3(this.getLatLng(),C)})}};o5.include(h3),u3.include(h3),a5.include(h3),y1.include({toGeoJSON:function(C){var H=!l1(this._latlngs),V=s5(this._latlngs,H?1:0,!1,C);return n2(this,{type:(H?"Multi":"")+"LineString",coordinates:V})}}),a2.include({toGeoJSON:function(C){var H=!l1(this._latlngs),V=H&&!l1(this._latlngs[0]),t=s5(this._latlngs,V?2:H?1:0,!0,C);return H||(t=[t]),n2(this,{type:(V?"Multi":"")+"Polygon",coordinates:t})}}),M2.include({toMultiPoint:function(C){var H=[];return this.eachLayer(function(V){H.push(V.toGeoJSON(C).geometry.coordinates)}),n2(this,{type:"MultiPoint",coordinates:H})},toGeoJSON:function(C){var H=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(H==="MultiPoint")return this.toMultiPoint(C);var V=H==="GeometryCollection",t=[];return this.eachLayer(function(M){if(M.toGeoJSON){var A=M.toGeoJSON(C);if(V)t.push(A.geometry);else{var l=d5(A);l.type==="FeatureCollection"?t.push.apply(t,l.features):t.push(l)}}}),V?n2(this,{geometries:t,type:"GeometryCollection"}):{type:"FeatureCollection",features:t}}});function a7(C,H){return new b1(C,H)}var W6=a7,l5=u1.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(C,H,V){this._url=C,this._bounds=J(H),T(this,V)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(B(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){j(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(C){return this.options.opacity=C,this._image&&this._updateOpacity(),this},setStyle:function(C){return C.opacity&&this.setOpacity(C.opacity),this},bringToFront:function(){return this._map&&r2(this._image),this},bringToBack:function(){return this._map&&i2(this._image),this},setUrl:function(C){return this._url=C,this._image&&(this._image.src=C),this},setBounds:function(C){return this._bounds=J(C),this._map&&this._reset(),this},getEvents:function(){var C={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(C.zoomanim=this._animateZoom),C},setZIndex:function(C){return this.options.zIndex=C,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var C=this._url.tagName==="IMG",H=this._image=C?this._url:z("img");if(B(H,"leaflet-image-layer"),this._zoomAnimated&&B(H,"leaflet-zoom-animated"),this.options.className&&B(H,this.options.className),H.onselectstart=Z,H.onmousemove=Z,H.onload=o(this.fire,this,"load"),H.onerror=o(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(H.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),C){this._url=H.src;return}H.src=this._url,H.alt=this.options.alt},_animateZoom:function(C){var H=this._map.getZoomScale(C.zoom),V=this._map._latLngBoundsToNewLayerBounds(this._bounds,C.zoom,C.center).min;U1(this._image,V,H)},_reset:function(){var C=this._image,H=new q(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),V=H.getSize();X(C,H.min),C.style.width=V.x+"px",C.style.height=V.y+"px"},_updateOpacity:function(){d1(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var C=this.options.errorOverlayUrl;C&&this._url!==C&&(this._url=C,this._image.src=C)},getCenter:function(){return this._bounds.getCenter()}}),U6=function(C,H,V){return new l5(C,H,V)},n7=l5.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var C=this._url.tagName==="VIDEO",H=this._image=C?this._url:z("video");if(B(H,"leaflet-image-layer"),this._zoomAnimated&&B(H,"leaflet-zoom-animated"),this.options.className&&B(H,this.options.className),H.onselectstart=Z,H.onmousemove=Z,H.onloadeddata=o(this.fire,this,"load"),C){for(var V=H.getElementsByTagName("source"),t=[],M=0;M<V.length;M++)t.push(V[M].src);this._url=V.length>0?t:[H.src];return}m1(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(H.style,"objectFit")&&(H.style.objectFit="fill"),H.autoplay=!!this.options.autoplay,H.loop=!!this.options.loop,H.muted=!!this.options.muted,H.playsInline=!!this.options.playsInline;for(var A=0;A<this._url.length;A++){var l=z("source");l.src=this._url[A],H.appendChild(l)}}});function G6(C,H,V){return new n7(C,H,V)}var A7=l5.extend({_initImage:function(){var C=this._image=this._url;B(C,"leaflet-image-layer"),this._zoomAnimated&&B(C,"leaflet-zoom-animated"),this.options.className&&B(C,this.options.className),C.onselectstart=Z,C.onmousemove=Z}});function Q6(C,H,V){return new A7(C,H,V)}var f1=u1.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(C,H){C&&(C instanceof U||m1(C))?(this._latlng=$(C),T(this,H)):(T(this,C),this._source=H),this.options.content&&(this._content=this.options.content)},openOn:function(C){return C=arguments.length?C:this._source._map,C.hasLayer(this)||C.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(C){return this._map?this.close():(arguments.length?this._source=C:C=this._source,this._prepareOpen(),this.openOn(C._map)),this},onAdd:function(C){this._zoomAnimated=C._zoomAnimated,this._container||this._initLayout(),C._fadeAnimated&&d1(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),C._fadeAnimated&&d1(this._container,1),this.bringToFront(),this.options.interactive&&(B(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(C){C._fadeAnimated?(d1(this._container,0),this._removeTimeout=setTimeout(o(j,void 0,this._container),200)):j(this._container),this.options.interactive&&(Y(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(C){return this._latlng=$(C),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(C){return this._content=C,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var C={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(C.zoomanim=this._animateZoom),C},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&r2(this._container),this},bringToBack:function(){return this._map&&i2(this._container),this},_prepareOpen:function(C){var H=this._source;if(!H._map)return!1;if(H instanceof O1){H=null;var V=this._source._layers;for(var t in V)if(V[t]._map){H=V[t];break}if(!H)return!1;this._source=H}if(!C)if(H.getCenter)C=H.getCenter();else if(H.getLatLng)C=H.getLatLng();else if(H.getBounds)C=H.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(C),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var C=this._contentNode,H=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof H=="string")C.innerHTML=H;else{for(;C.hasChildNodes();)C.removeChild(C.firstChild);C.appendChild(H)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var C=this._map.latLngToLayerPoint(this._latlng),H=w(this.options.offset),V=this._getAnchor();this._zoomAnimated?X(this._container,C.add(V)):H=H.add(C).add(V);var t=this._containerBottom=-H.y,M=this._containerLeft=-Math.round(this._containerWidth/2)+H.x;this._container.style.bottom=t+"px",this._container.style.left=M+"px"}},_getAnchor:function(){return[0,0]}});D.include({_initOverlay:function(C,H,V,t){var M=H;return M instanceof C||(M=new C(t).setContent(H)),V&&M.setLatLng(V),M}}),u1.include({_initOverlay:function(C,H,V,t){var M=V;return M instanceof C?(T(M,t),M._source=this):(M=H&&!t?H:new C(t,this),M.setContent(V)),M}});var p5=f1.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(C){return C=arguments.length?C:this._source._map,!C.hasLayer(this)&&C._popup&&C._popup.options.autoClose&&C.removeLayer(C._popup),C._popup=this,f1.prototype.openOn.call(this,C)},onAdd:function(C){f1.prototype.onAdd.call(this,C),C.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof E1||this._source.on("preclick",Q1))},onRemove:function(C){f1.prototype.onRemove.call(this,C),C.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof E1||this._source.off("preclick",Q1))},getEvents:function(){var C=f1.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(C.preclick=this.close),this.options.keepInView&&(C.moveend=this._adjustPan),C},_initLayout:function(){var C="leaflet-popup",H=this._container=z("div",C+" "+(this.options.className||"")+" leaflet-zoom-animated"),V=this._wrapper=z("div",C+"-content-wrapper",H);if(this._contentNode=z("div",C+"-content",V),k2(H),n3(this._contentNode),P(H,"contextmenu",Q1),this._tipContainer=z("div",C+"-tip-container",H),this._tip=z("div",C+"-tip",this._tipContainer),this.options.closeButton){var t=this._closeButton=z("a",C+"-close-button",H);t.setAttribute("role","button"),t.setAttribute("aria-label","Close popup"),t.href="#close",t.innerHTML='<span aria-hidden="true">&#215;</span>',P(t,"click",function(M){L1(M),this.close()},this)}},_updateLayout:function(){var C=this._contentNode,H=C.style;H.width="",H.whiteSpace="nowrap";var V=C.offsetWidth;V=Math.min(V,this.options.maxWidth),V=Math.max(V,this.options.minWidth),H.width=V+1+"px",H.whiteSpace="",H.height="";var t=C.offsetHeight,M=this.options.maxHeight,A="leaflet-popup-scrolled";M&&t>M?(H.height=M+"px",B(C,A)):Y(C,A),this._containerWidth=this._container.offsetWidth},_animateZoom:function(C){var H=this._map._latLngToNewLayerPoint(this._latlng,C.zoom,C.center),V=this._getAnchor();X(this._container,H.add(V))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var C=this._map,H=parseInt(O2(this._container,"marginBottom"),10)||0,V=this._container.offsetHeight+H,t=this._containerWidth,M=new k(this._containerLeft,-V-this._containerBottom);M._add(G1(this._container));var A=C.layerPointToContainerPoint(M),l=w(this.options.autoPanPadding),m=w(this.options.autoPanPaddingTopLeft||l),v=w(this.options.autoPanPaddingBottomRight||l),x=C.getSize(),S=0,y=0;A.x+t+v.x>x.x&&(S=A.x+t-x.x+v.x),A.x-S-m.x<0&&(S=A.x-m.x),A.y+V+v.y>x.y&&(y=A.y+V-x.y+v.y),A.y-y-m.y<0&&(y=A.y-m.y),(S||y)&&(this.options.keepInView&&(this._autopanning=!0),C.fire("autopanstart").panBy([S,y]))}},_getAnchor:function(){return w(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),K6=function(C,H){return new p5(C,H)};D.mergeOptions({closePopupOnClick:!0}),D.include({openPopup:function(C,H,V){return this._initOverlay(p5,C,H,V).openOn(this),this},closePopup:function(C){return C=arguments.length?C:this._popup,C&&C.close(),this}}),u1.include({bindPopup:function(C,H){return this._popup=this._initOverlay(p5,this._popup,C,H),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(C){return this._popup&&(this instanceof O1||(this._popup._source=this),this._popup._prepareOpen(C||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(C){return this._popup&&this._popup.setContent(C),this},getPopup:function(){return this._popup},_openPopup:function(C){if(!(!this._popup||!this._map)){K1(C);var H=C.layer||C.target;if(this._popup._source===H&&!(H instanceof E1)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(C.latlng);return}this._popup._source=H,this.openPopup(C.latlng)}},_movePopup:function(C){this._popup.setLatLng(C.latlng)},_onKeyPress:function(C){C.originalEvent.keyCode===13&&this._openPopup(C)}});var m5=f1.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(C){f1.prototype.onAdd.call(this,C),this.setOpacity(this.options.opacity),C.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(C){f1.prototype.onRemove.call(this,C),C.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var C=f1.prototype.getEvents.call(this);return this.options.permanent||(C.preclick=this.close),C},_initLayout:function(){var C="leaflet-tooltip",H=C+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=z("div",H),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+s(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(C){var H,V,t=this._map,M=this._container,A=t.latLngToContainerPoint(t.getCenter()),l=t.layerPointToContainerPoint(C),m=this.options.direction,v=M.offsetWidth,x=M.offsetHeight,S=w(this.options.offset),y=this._getAnchor();m==="top"?(H=v/2,V=x):m==="bottom"?(H=v/2,V=0):m==="center"?(H=v/2,V=x/2):m==="right"?(H=0,V=x/2):m==="left"?(H=v,V=x/2):l.x<A.x?(m="right",H=0,V=x/2):(m="left",H=v+(S.x+y.x)*2,V=x/2),C=C.subtract(w(H,V,!0)).add(S).add(y),Y(M,"leaflet-tooltip-right"),Y(M,"leaflet-tooltip-left"),Y(M,"leaflet-tooltip-top"),Y(M,"leaflet-tooltip-bottom"),B(M,"leaflet-tooltip-"+m),X(M,C)},_updatePosition:function(){var C=this._map.latLngToLayerPoint(this._latlng);this._setPosition(C)},setOpacity:function(C){this.options.opacity=C,this._container&&d1(this._container,C)},_animateZoom:function(C){var H=this._map._latLngToNewLayerPoint(this._latlng,C.zoom,C.center);this._setPosition(H)},_getAnchor:function(){return w(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),q6=function(C,H){return new m5(C,H)};D.include({openTooltip:function(C,H,V){return this._initOverlay(m5,C,H,V).openOn(this),this},closeTooltip:function(C){return C.close(),this}}),u1.include({bindTooltip:function(C,H){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(m5,this._tooltip,C,H),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(C){if(!(!C&&this._tooltipHandlersAdded)){var H=C?"off":"on",V={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?V.add=this._openTooltip:(V.mouseover=this._openTooltip,V.mouseout=this.closeTooltip,V.click=this._openTooltip,this._map?this._addFocusListeners():V.add=this._addFocusListeners),this._tooltip.options.sticky&&(V.mousemove=this._moveTooltip),this[H](V),this._tooltipHandlersAdded=!C}},openTooltip:function(C){return this._tooltip&&(this instanceof O1||(this._tooltip._source=this),this._tooltip._prepareOpen(C)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(C){return this._tooltip&&this._tooltip.setContent(C),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(C){var H=typeof C.getElement=="function"&&C.getElement();H&&(P(H,"focus",function(){this._tooltip._source=C,this.openTooltip()},this),P(H,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(C){var H=typeof C.getElement=="function"&&C.getElement();H&&H.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(C){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var H=this;this._map.once("moveend",function(){H._openOnceFlag=!1,H._openTooltip(C)});return}this._tooltip._source=C.layer||C.target,this.openTooltip(this._tooltip.options.sticky?C.latlng:void 0)}},_moveTooltip:function(C){var H=C.latlng,V,t;this._tooltip.options.sticky&&C.originalEvent&&(V=this._map.mouseEventToContainerPoint(C.originalEvent),t=this._map.containerPointToLayerPoint(V),H=this._map.layerPointToLatLng(t)),this._tooltip.setLatLng(H)}});var s7=o2.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(C){var H=C&&C.tagName==="DIV"?C:document.createElement("div"),V=this.options;if(V.html instanceof Element?(L5(H),H.appendChild(V.html)):H.innerHTML=V.html!==!1?V.html:"",V.bgPos){var t=w(V.bgPos);H.style.backgroundPosition=-t.x+"px "+-t.y+"px"}return this._setIconStyles(H,"icon"),H},createShadow:function(){return null}});function j6(C){return new s7(C)}o2.Default=B2;var R2=u1.extend({options:{tileSize:256,opacity:1,updateWhenIdle:O.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(C){T(this,C)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(C){C._addZoomLimit(this)},onRemove:function(C){this._removeAllTiles(),j(this._container),C._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(r2(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(i2(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(C){return this.options.opacity=C,this._updateOpacity(),this},setZIndex:function(C){return this.options.zIndex=C,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var C=this._clampZoom(this._map.getZoom());C!==this._tileZoom&&(this._tileZoom=C,this._updateLevels()),this._update()}return this},getEvents:function(){var C={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=p(this._onMoveEnd,this.options.updateInterval,this)),C.move=this._onMove),this._zoomAnimated&&(C.zoomanim=this._animateZoom),C},createTile:function(){return document.createElement("div")},getTileSize:function(){var C=this.options.tileSize;return C instanceof k?C:new k(C,C)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(C){for(var H=this.getPane().children,V=-C(-1/0,1/0),t=0,M=H.length,A;t<M;t++)A=H[t].style.zIndex,H[t]!==this._container&&A&&(V=C(V,+A));isFinite(V)&&(this.options.zIndex=V+C(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!O.ielt9){d1(this._container,this.options.opacity);var C=+new Date,H=!1,V=!1;for(var t in this._tiles){var M=this._tiles[t];if(!(!M.current||!M.loaded)){var A=Math.min(1,(C-M.loaded)/200);d1(M.el,A),A<1?H=!0:(M.active?V=!0:this._onOpaqueTile(M),M.active=!0)}}V&&!this._noPrune&&this._pruneTiles(),H&&(s1(this._fadeFrame),this._fadeFrame=i1(this._updateOpacity,this))}},_onOpaqueTile:Z,_initContainer:function(){this._container||(this._container=z("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var C=this._tileZoom,H=this.options.maxZoom;if(C!==void 0){for(var V in this._levels)V=Number(V),this._levels[V].el.children.length||V===C?(this._levels[V].el.style.zIndex=H-Math.abs(C-V),this._onUpdateLevel(V)):(j(this._levels[V].el),this._removeTilesAtZoom(V),this._onRemoveLevel(V),delete this._levels[V]);var t=this._levels[C],M=this._map;return t||(t=this._levels[C]={},t.el=z("div","leaflet-tile-container leaflet-zoom-animated",this._container),t.el.style.zIndex=H,t.origin=M.project(M.unproject(M.getPixelOrigin()),C).round(),t.zoom=C,this._setZoomTransform(t,M.getCenter(),M.getZoom()),Z(t.el.offsetWidth),this._onCreateLevel(t)),this._level=t,t}},_onUpdateLevel:Z,_onRemoveLevel:Z,_onCreateLevel:Z,_pruneTiles:function(){if(this._map){var C,H,V=this._map.getZoom();if(V>this.options.maxZoom||V<this.options.minZoom){this._removeAllTiles();return}for(C in this._tiles)H=this._tiles[C],H.retain=H.current;for(C in this._tiles)if(H=this._tiles[C],H.current&&!H.active){var t=H.coords;this._retainParent(t.x,t.y,t.z,t.z-5)||this._retainChildren(t.x,t.y,t.z,t.z+2)}for(C in this._tiles)this._tiles[C].retain||this._removeTile(C)}},_removeTilesAtZoom:function(C){for(var H in this._tiles)this._tiles[H].coords.z===C&&this._removeTile(H)},_removeAllTiles:function(){for(var C in this._tiles)this._removeTile(C)},_invalidateAll:function(){for(var C in this._levels)j(this._levels[C].el),this._onRemoveLevel(Number(C)),delete this._levels[C];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(C,H,V,t){var M=Math.floor(C/2),A=Math.floor(H/2),l=V-1,m=new k(+M,+A);m.z=+l;var v=this._tileCoordsToKey(m),x=this._tiles[v];return x&&x.active?(x.retain=!0,!0):(x&&x.loaded&&(x.retain=!0),l>t?this._retainParent(M,A,l,t):!1)},_retainChildren:function(C,H,V,t){for(var M=2*C;M<2*C+2;M++)for(var A=2*H;A<2*H+2;A++){var l=new k(M,A);l.z=V+1;var m=this._tileCoordsToKey(l),v=this._tiles[m];if(v&&v.active){v.retain=!0;continue}else v&&v.loaded&&(v.retain=!0);V+1<t&&this._retainChildren(M,A,V+1,t)}},_resetView:function(C){var H=C&&(C.pinch||C.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),H,H)},_animateZoom:function(C){this._setView(C.center,C.zoom,!0,C.noUpdate)},_clampZoom:function(C){var H=this.options;return H.minNativeZoom!==void 0&&C<H.minNativeZoom?H.minNativeZoom:H.maxNativeZoom!==void 0&&H.maxNativeZoom<C?H.maxNativeZoom:C},_setView:function(C,H,V,t){var M=Math.round(H);this.options.maxZoom!==void 0&&M>this.options.maxZoom||this.options.minZoom!==void 0&&M<this.options.minZoom?M=void 0:M=this._clampZoom(M);var A=this.options.updateWhenZooming&&M!==this._tileZoom;(!t||A)&&(this._tileZoom=M,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),M!==void 0&&this._update(C),V||this._pruneTiles(),this._noPrune=!!V),this._setZoomTransforms(C,H)},_setZoomTransforms:function(C,H){for(var V in this._levels)this._setZoomTransform(this._levels[V],C,H)},_setZoomTransform:function(C,H,V){var t=this._map.getZoomScale(V,C.zoom),M=C.origin.multiplyBy(t).subtract(this._map._getNewPixelOrigin(H,V)).round();O.any3d?U1(C.el,M,t):X(C.el,M)},_resetGrid:function(){var C=this._map,H=C.options.crs,V=this._tileSize=this.getTileSize(),t=this._tileZoom,M=this._map.getPixelWorldBounds(this._tileZoom);M&&(this._globalTileRange=this._pxBoundsToTileRange(M)),this._wrapX=H.wrapLng&&!this.options.noWrap&&[Math.floor(C.project([0,H.wrapLng[0]],t).x/V.x),Math.ceil(C.project([0,H.wrapLng[1]],t).x/V.y)],this._wrapY=H.wrapLat&&!this.options.noWrap&&[Math.floor(C.project([H.wrapLat[0],0],t).y/V.x),Math.ceil(C.project([H.wrapLat[1],0],t).y/V.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(C){var H=this._map,V=H._animatingZoom?Math.max(H._animateToZoom,H.getZoom()):H.getZoom(),t=H.getZoomScale(V,this._tileZoom),M=H.project(C,this._tileZoom).floor(),A=H.getSize().divideBy(t*2);return new q(M.subtract(A),M.add(A))},_update:function(C){var H=this._map;if(H){var V=this._clampZoom(H.getZoom());if(C===void 0&&(C=H.getCenter()),this._tileZoom!==void 0){var t=this._getTiledPixelBounds(C),M=this._pxBoundsToTileRange(t),A=M.getCenter(),l=[],m=this.options.keepBuffer,v=new q(M.getBottomLeft().subtract([m,-m]),M.getTopRight().add([m,-m]));if(!(isFinite(M.min.x)&&isFinite(M.min.y)&&isFinite(M.max.x)&&isFinite(M.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var x in this._tiles){var S=this._tiles[x].coords;(S.z!==this._tileZoom||!v.contains(new k(S.x,S.y)))&&(this._tiles[x].current=!1)}if(Math.abs(V-this._tileZoom)>1){this._setView(C,V);return}for(var y=M.min.y;y<=M.max.y;y++)for(var R=M.min.x;R<=M.max.x;R++){var t1=new k(R,y);if(t1.z=this._tileZoom,!!this._isValidTile(t1)){var H1=this._tiles[this._tileCoordsToKey(t1)];H1?H1.current=!0:l.push(t1)}}if(l.sort(function(a1,s2){return a1.distanceTo(A)-s2.distanceTo(A)}),l.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var p1=document.createDocumentFragment();for(R=0;R<l.length;R++)this._addTile(l[R],p1);this._level.el.appendChild(p1)}}}},_isValidTile:function(C){var H=this._map.options.crs;if(!H.infinite){var V=this._globalTileRange;if(!H.wrapLng&&(C.x<V.min.x||C.x>V.max.x)||!H.wrapLat&&(C.y<V.min.y||C.y>V.max.y))return!1}if(!this.options.bounds)return!0;var t=this._tileCoordsToBounds(C);return J(this.options.bounds).overlaps(t)},_keyToBounds:function(C){return this._tileCoordsToBounds(this._keyToTileCoords(C))},_tileCoordsToNwSe:function(C){var H=this._map,V=this.getTileSize(),t=C.scaleBy(V),M=t.add(V),A=H.unproject(t,C.z),l=H.unproject(M,C.z);return[A,l]},_tileCoordsToBounds:function(C){var H=this._tileCoordsToNwSe(C),V=new o1(H[0],H[1]);return this.options.noWrap||(V=this._map.wrapLatLngBounds(V)),V},_tileCoordsToKey:function(C){return C.x+":"+C.y+":"+C.z},_keyToTileCoords:function(C){var H=C.split(":"),V=new k(+H[0],+H[1]);return V.z=+H[2],V},_removeTile:function(C){var H=this._tiles[C];H&&(j(H.el),delete this._tiles[C],this.fire("tileunload",{tile:H.el,coords:this._keyToTileCoords(C)}))},_initTile:function(C){B(C,"leaflet-tile");var H=this.getTileSize();C.style.width=H.x+"px",C.style.height=H.y+"px",C.onselectstart=Z,C.onmousemove=Z,O.ielt9&&this.options.opacity<1&&d1(C,this.options.opacity)},_addTile:function(C,H){var V=this._getTilePos(C),t=this._tileCoordsToKey(C),M=this.createTile(this._wrapCoords(C),o(this._tileReady,this,C));this._initTile(M),this.createTile.length<2&&i1(o(this._tileReady,this,C,null,M)),X(M,V),this._tiles[t]={el:M,coords:C,current:!0},H.appendChild(M),this.fire("tileloadstart",{tile:M,coords:C})},_tileReady:function(C,H,V){H&&this.fire("tileerror",{error:H,tile:V,coords:C});var t=this._tileCoordsToKey(C);V=this._tiles[t],V&&(V.loaded=+new Date,this._map._fadeAnimated?(d1(V.el,0),s1(this._fadeFrame),this._fadeFrame=i1(this._updateOpacity,this)):(V.active=!0,this._pruneTiles()),H||(B(V.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:V.el,coords:C})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),O.ielt9||!this._map._fadeAnimated?i1(this._pruneTiles,this):setTimeout(o(this._pruneTiles,this),250)))},_getTilePos:function(C){return C.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(C){var H=new k(this._wrapX?u(C.x,this._wrapX):C.x,this._wrapY?u(C.y,this._wrapY):C.y);return H.z=C.z,H},_pxBoundsToTileRange:function(C){var H=this.getTileSize();return new q(C.min.unscaleBy(H).floor(),C.max.unscaleBy(H).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var C in this._tiles)if(!this._tiles[C].loaded)return!1;return!0}});function Y6(C){return new R2(C)}var A2=R2.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(C,H){this._url=C,H=T(this,H),H.detectRetina&&O.retina&&H.maxZoom>0?(H.tileSize=Math.floor(H.tileSize/2),H.zoomReverse?(H.zoomOffset--,H.minZoom=Math.min(H.maxZoom,H.minZoom+1)):(H.zoomOffset++,H.maxZoom=Math.max(H.minZoom,H.maxZoom-1)),H.minZoom=Math.max(0,H.minZoom)):H.zoomReverse?H.minZoom=Math.min(H.maxZoom,H.minZoom):H.maxZoom=Math.max(H.minZoom,H.maxZoom),typeof H.subdomains=="string"&&(H.subdomains=H.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(C,H){return this._url===C&&H===void 0&&(H=!0),this._url=C,H||this.redraw(),this},createTile:function(C,H){var V=document.createElement("img");return P(V,"load",o(this._tileOnLoad,this,H,V)),P(V,"error",o(this._tileOnError,this,H,V)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(V.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(V.referrerPolicy=this.options.referrerPolicy),V.alt="",V.src=this.getTileUrl(C),V},getTileUrl:function(C){var H={r:O.retina?"@2x":"",s:this._getSubdomain(C),x:C.x,y:C.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var V=this._globalTileRange.max.y-C.y;this.options.tms&&(H.y=V),H["-y"]=V}return l0(this._url,r(H,this.options))},_tileOnLoad:function(C,H){O.ielt9?setTimeout(o(C,this,null,H),0):C(null,H)},_tileOnError:function(C,H,V){var t=this.options.errorTileUrl;t&&H.getAttribute("src")!==t&&(H.src=t),C(V,H)},_onTileRemove:function(C){C.tile.onload=null},_getZoomForUrl:function(){var C=this._tileZoom,H=this.options.maxZoom,V=this.options.zoomReverse,t=this.options.zoomOffset;return V&&(C=H-C),C+t},_getSubdomain:function(C){var H=Math.abs(C.x+C.y)%this.options.subdomains.length;return this.options.subdomains[H]},_abortLoading:function(){var C,H;for(C in this._tiles)if(this._tiles[C].coords.z!==this._tileZoom&&(H=this._tiles[C].el,H.onload=Z,H.onerror=Z,!H.complete)){H.src=C5;var V=this._tiles[C].coords;j(H),delete this._tiles[C],this.fire("tileabort",{tile:H,coords:V})}},_removeTile:function(C){var H=this._tiles[C];if(H)return H.el.setAttribute("src",C5),R2.prototype._removeTile.call(this,C)},_tileReady:function(C,H,V){if(!(!this._map||V&&V.getAttribute("src")===C5))return R2.prototype._tileReady.call(this,C,H,V)}});function d7(C,H){return new A2(C,H)}var l7=A2.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(C,H){this._url=C;var V=r({},this.defaultWmsParams);for(var t in H)t in this.options||(V[t]=H[t]);H=T(this,H);var M=H.detectRetina&&O.retina?2:1,A=this.getTileSize();V.width=A.x*M,V.height=A.y*M,this.wmsParams=V},onAdd:function(C){this._crs=this.options.crs||C.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var H=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[H]=this._crs.code,A2.prototype.onAdd.call(this,C)},getTileUrl:function(C){var H=this._tileCoordsToNwSe(C),V=this._crs,t=M1(V.project(H[0]),V.project(H[1])),M=t.min,A=t.max,l=(this._wmsVersion>=1.3&&this._crs===i7?[M.y,M.x,A.y,A.x]:[M.x,M.y,A.x,A.y]).join(","),m=A2.prototype.getTileUrl.call(this,C);return m+W1(this.wmsParams,m,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+l},setParams:function(C,H){return r(this.wmsParams,C),H||this.redraw(),this}});function J6(C,H){return new l7(C,H)}A2.WMS=l7,d7.wms=J6;var w1=u1.extend({options:{padding:.1},initialize:function(C){T(this,C),s(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),B(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var C={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(C.zoomanim=this._onAnimZoom),C},_onAnimZoom:function(C){this._updateTransform(C.center,C.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(C,H){var V=this._map.getZoomScale(H,this._zoom),t=this._map.getSize().multiplyBy(.5+this.options.padding),M=this._map.project(this._center,H),A=t.multiplyBy(-V).add(M).subtract(this._map._getNewPixelOrigin(C,H));O.any3d?U1(this._container,A,V):X(this._container,A)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var C in this._layers)this._layers[C]._reset()},_onZoomEnd:function(){for(var C in this._layers)this._layers[C]._project()},_updatePaths:function(){for(var C in this._layers)this._layers[C]._update()},_update:function(){var C=this.options.padding,H=this._map.getSize(),V=this._map.containerPointToLayerPoint(H.multiplyBy(-C)).round();this._bounds=new q(V,V.add(H.multiplyBy(1+C*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),p7=w1.extend({options:{tolerance:0},getEvents:function(){var C=w1.prototype.getEvents.call(this);return C.viewprereset=this._onViewPreReset,C},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){w1.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var C=this._container=document.createElement("canvas");P(C,"mousemove",this._onMouseMove,this),P(C,"click dblclick mousedown mouseup contextmenu",this._onClick,this),P(C,"mouseout",this._handleMouseOut,this),C._leaflet_disable_events=!0,this._ctx=C.getContext("2d")},_destroyContainer:function(){s1(this._redrawRequest),delete this._ctx,j(this._container),G(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var C;this._redrawBounds=null;for(var H in this._layers)C=this._layers[H],C._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){w1.prototype._update.call(this);var C=this._bounds,H=this._container,V=C.getSize(),t=O.retina?2:1;X(H,C.min),H.width=t*V.x,H.height=t*V.y,H.style.width=V.x+"px",H.style.height=V.y+"px",O.retina&&this._ctx.scale(2,2),this._ctx.translate(-C.min.x,-C.min.y),this.fire("update")}},_reset:function(){w1.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(C){this._updateDashArray(C),this._layers[s(C)]=C;var H=C._order={layer:C,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=H),this._drawLast=H,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(C){this._requestRedraw(C)},_removePath:function(C){var H=C._order,V=H.next,t=H.prev;V?V.prev=t:this._drawLast=t,t?t.next=V:this._drawFirst=V,delete C._order,delete this._layers[s(C)],this._requestRedraw(C)},_updatePath:function(C){this._extendRedrawBounds(C),C._project(),C._update(),this._requestRedraw(C)},_updateStyle:function(C){this._updateDashArray(C),this._requestRedraw(C)},_updateDashArray:function(C){if(typeof C.options.dashArray=="string"){var H=C.options.dashArray.split(/[, ]+/),V=[],t,M;for(M=0;M<H.length;M++){if(t=Number(H[M]),isNaN(t))return;V.push(t)}C.options._dashArray=V}else C.options._dashArray=C.options.dashArray},_requestRedraw:function(C){this._map&&(this._extendRedrawBounds(C),this._redrawRequest=this._redrawRequest||i1(this._redraw,this))},_extendRedrawBounds:function(C){if(C._pxBounds){var H=(C.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new q,this._redrawBounds.extend(C._pxBounds.min.subtract([H,H])),this._redrawBounds.extend(C._pxBounds.max.add([H,H]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var C=this._redrawBounds;if(C){var H=C.getSize();this._ctx.clearRect(C.min.x,C.min.y,H.x,H.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var C,H=this._redrawBounds;if(this._ctx.save(),H){var V=H.getSize();this._ctx.beginPath(),this._ctx.rect(H.min.x,H.min.y,V.x,V.y),this._ctx.clip()}this._drawing=!0;for(var t=this._drawFirst;t;t=t.next)C=t.layer,(!H||C._pxBounds&&C._pxBounds.intersects(H))&&C._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(C,H){if(this._drawing){var V,t,M,A,l=C._parts,m=l.length,v=this._ctx;if(m){for(v.beginPath(),V=0;V<m;V++){for(t=0,M=l[V].length;t<M;t++)A=l[V][t],v[t?"lineTo":"moveTo"](A.x,A.y);H&&v.closePath()}this._fillStroke(v,C)}}},_updateCircle:function(C){if(!(!this._drawing||C._empty())){var H=C._point,V=this._ctx,t=Math.max(Math.round(C._radius),1),M=(Math.max(Math.round(C._radiusY),1)||t)/t;M!==1&&(V.save(),V.scale(1,M)),V.beginPath(),V.arc(H.x,H.y/M,t,0,Math.PI*2,!1),M!==1&&V.restore(),this._fillStroke(V,C)}},_fillStroke:function(C,H){var V=H.options;V.fill&&(C.globalAlpha=V.fillOpacity,C.fillStyle=V.fillColor||V.color,C.fill(V.fillRule||"evenodd")),V.stroke&&V.weight!==0&&(C.setLineDash&&C.setLineDash(H.options&&H.options._dashArray||[]),C.globalAlpha=V.opacity,C.lineWidth=V.weight,C.strokeStyle=V.color,C.lineCap=V.lineCap,C.lineJoin=V.lineJoin,C.stroke())},_onClick:function(C){for(var H=this._map.mouseEventToLayerPoint(C),V,t,M=this._drawFirst;M;M=M.next)V=M.layer,V.options.interactive&&V._containsPoint(H)&&(!(C.type==="click"||C.type==="preclick")||!this._map._draggableMoved(V))&&(t=V);this._fireEvent(t?[t]:!1,C)},_onMouseMove:function(C){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var H=this._map.mouseEventToLayerPoint(C);this._handleMouseHover(C,H)}},_handleMouseOut:function(C){var H=this._hoveredLayer;H&&(Y(this._container,"leaflet-interactive"),this._fireEvent([H],C,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(C,H){if(!this._mouseHoverThrottled){for(var V,t,M=this._drawFirst;M;M=M.next)V=M.layer,V.options.interactive&&V._containsPoint(H)&&(t=V);t!==this._hoveredLayer&&(this._handleMouseOut(C),t&&(B(this._container,"leaflet-interactive"),this._fireEvent([t],C,"mouseover"),this._hoveredLayer=t)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,C),this._mouseHoverThrottled=!0,setTimeout(o(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(C,H,V){this._map._fireDOMEvent(H,V||H.type,C)},_bringToFront:function(C){var H=C._order;if(H){var V=H.next,t=H.prev;if(V)V.prev=t;else return;t?t.next=V:V&&(this._drawFirst=V),H.prev=this._drawLast,this._drawLast.next=H,H.next=null,this._drawLast=H,this._requestRedraw(C)}},_bringToBack:function(C){var H=C._order;if(H){var V=H.next,t=H.prev;if(t)t.next=V;else return;V?V.prev=t:t&&(this._drawLast=t),H.prev=null,H.next=this._drawFirst,this._drawFirst.prev=H,this._drawFirst=H,this._requestRedraw(C)}}});function m7(C){return O.canvas?new p7(C):null}var E2=(function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(C){return document.createElement("<lvml:"+C+' class="lvml">')}}catch{}return function(C){return document.createElement("<"+C+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}})(),X6={_initContainer:function(){this._container=z("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(w1.prototype._update.call(this),this.fire("update"))},_initPath:function(C){var H=C._container=E2("shape");B(H,"leaflet-vml-shape "+(this.options.className||"")),H.coordsize="1 1",C._path=E2("path"),H.appendChild(C._path),this._updateStyle(C),this._layers[s(C)]=C},_addPath:function(C){var H=C._container;this._container.appendChild(H),C.options.interactive&&C.addInteractiveTarget(H)},_removePath:function(C){var H=C._container;j(H),C.removeInteractiveTarget(H),delete this._layers[s(C)]},_updateStyle:function(C){var H=C._stroke,V=C._fill,t=C.options,M=C._container;M.stroked=!!t.stroke,M.filled=!!t.fill,t.stroke?(H||(H=C._stroke=E2("stroke")),M.appendChild(H),H.weight=t.weight+"px",H.color=t.color,H.opacity=t.opacity,t.dashArray?H.dashStyle=m1(t.dashArray)?t.dashArray.join(" "):t.dashArray.replace(/( *, *)/g," "):H.dashStyle="",H.endcap=t.lineCap.replace("butt","flat"),H.joinstyle=t.lineJoin):H&&(M.removeChild(H),C._stroke=null),t.fill?(V||(V=C._fill=E2("fill")),M.appendChild(V),V.color=t.fillColor||t.color,V.opacity=t.fillOpacity):V&&(M.removeChild(V),C._fill=null)},_updateCircle:function(C){var H=C._point.round(),V=Math.round(C._radius),t=Math.round(C._radiusY||V);this._setPath(C,C._empty()?"M0 0":"AL "+H.x+","+H.y+" "+V+","+t+" 0,"+65535*360)},_setPath:function(C,H){C._path.v=H},_bringToFront:function(C){r2(C._container)},_bringToBack:function(C){i2(C._container)}},v5=O.vml?E2:x0,F2=w1.extend({_initContainer:function(){this._container=v5("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=v5("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){j(this._container),G(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){w1.prototype._update.call(this);var C=this._bounds,H=C.getSize(),V=this._container;(!this._svgSize||!this._svgSize.equals(H))&&(this._svgSize=H,V.setAttribute("width",H.x),V.setAttribute("height",H.y)),X(V,C.min),V.setAttribute("viewBox",[C.min.x,C.min.y,H.x,H.y].join(" ")),this.fire("update")}},_initPath:function(C){var H=C._path=v5("path");C.options.className&&B(H,C.options.className),C.options.interactive&&B(H,"leaflet-interactive"),this._updateStyle(C),this._layers[s(C)]=C},_addPath:function(C){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(C._path),C.addInteractiveTarget(C._path)},_removePath:function(C){j(C._path),C.removeInteractiveTarget(C._path),delete this._layers[s(C)]},_updatePath:function(C){C._project(),C._update()},_updateStyle:function(C){var H=C._path,V=C.options;H&&(V.stroke?(H.setAttribute("stroke",V.color),H.setAttribute("stroke-opacity",V.opacity),H.setAttribute("stroke-width",V.weight),H.setAttribute("stroke-linecap",V.lineCap),H.setAttribute("stroke-linejoin",V.lineJoin),V.dashArray?H.setAttribute("stroke-dasharray",V.dashArray):H.removeAttribute("stroke-dasharray"),V.dashOffset?H.setAttribute("stroke-dashoffset",V.dashOffset):H.removeAttribute("stroke-dashoffset")):H.setAttribute("stroke","none"),V.fill?(H.setAttribute("fill",V.fillColor||V.color),H.setAttribute("fill-opacity",V.fillOpacity),H.setAttribute("fill-rule",V.fillRule||"evenodd")):H.setAttribute("fill","none"))},_updatePoly:function(C,H){this._setPath(C,h0(C._parts,H))},_updateCircle:function(C){var H=C._point,V=Math.max(Math.round(C._radius),1),t=Math.max(Math.round(C._radiusY),1)||V,M="a"+V+","+t+" 0 1,0 ",A=C._empty()?"M0 0":"M"+(H.x-V)+","+H.y+M+V*2+",0 "+M+-V*2+",0 ";this._setPath(C,A)},_setPath:function(C,H){C._path.setAttribute("d",H)},_bringToFront:function(C){r2(C._path)},_bringToBack:function(C){i2(C._path)}});O.vml&&F2.include(X6);function v7(C){return O.svg||O.vml?new F2(C):null}D.include({getRenderer:function(C){var H=C.options.renderer||this._getPaneRenderer(C.options.pane)||this.options.renderer||this._renderer;return H||(H=this._renderer=this._createRenderer()),this.hasLayer(H)||this.addLayer(H),H},_getPaneRenderer:function(C){if(C==="overlayPane"||C===void 0)return!1;var H=this._paneRenderers[C];return H===void 0&&(H=this._createRenderer({pane:C}),this._paneRenderers[C]=H),H},_createRenderer:function(C){return this.options.preferCanvas&&m7(C)||v7(C)}});var u7=a2.extend({initialize:function(C,H){a2.prototype.initialize.call(this,this._boundsToLatLngs(C),H)},setBounds:function(C){return this.setLatLngs(this._boundsToLatLngs(C))},_boundsToLatLngs:function(C){return C=J(C),[C.getSouthWest(),C.getNorthWest(),C.getNorthEast(),C.getSouthEast()]}});function C8(C,H){return new u7(C,H)}F2.create=v5,F2.pointsToPath=h0,b1.geometryToLayer=n5,b1.coordsToLatLng=c3,b1.coordsToLatLngs=A5,b1.latLngToCoords=x3,b1.latLngsToCoords=s5,b1.getFeature=n2,b1.asFeature=d5,D.mergeOptions({boxZoom:!0});var c7=Z1.extend({initialize:function(C){this._map=C,this._container=C._container,this._pane=C._panes.overlayPane,this._resetStateTimeout=0,C.on("unload",this._destroy,this)},addHooks:function(){P(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){G(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){j(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(C){if(!C.shiftKey||C.which!==1&&C.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),y2(),L3(),this._startPoint=this._map.mouseEventToContainerPoint(C),P(document,{contextmenu:K1,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(C){this._moved||(this._moved=!0,this._box=z("div","leaflet-zoom-box",this._container),B(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(C);var H=new q(this._point,this._startPoint),V=H.getSize();X(this._box,H.min),this._box.style.width=V.x+"px",this._box.style.height=V.y+"px"},_finish:function(){this._moved&&(j(this._box),Y(this._container,"leaflet-crosshair")),b2(),e3(),G(document,{contextmenu:K1,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(C){if(!(C.which!==1&&C.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(o(this._resetState,this),0);var H=new o1(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(H).fire("boxzoomend",{boxZoomBounds:H})}},_onKeyDown:function(C){C.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});D.addInitHook("addHandler","boxZoom",c7),D.mergeOptions({doubleClickZoom:!0});var x7=Z1.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(C){var H=this._map,V=H.getZoom(),t=H.options.zoomDelta,M=C.originalEvent.shiftKey?V-t:V+t;H.options.doubleClickZoom==="center"?H.setZoom(M):H.setZoomAround(C.containerPoint,M)}});D.addInitHook("addHandler","doubleClickZoom",x7),D.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var h7=Z1.extend({addHooks:function(){if(!this._draggable){var C=this._map;this._draggable=new R1(C._mapPane,C._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),C.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),C.on("zoomend",this._onZoomEnd,this),C.whenReady(this._onZoomEnd,this))}B(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){Y(this._map._container,"leaflet-grab"),Y(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var C=this._map;if(C._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var H=J(this._map.options.maxBounds);this._offsetLimit=M1(this._map.latLngToContainerPoint(H.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(H.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;C.fire("movestart").fire("dragstart"),C.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(C){if(this._map.options.inertia){var H=this._lastTime=+new Date,V=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(V),this._times.push(H),this._prunePositions(H)}this._map.fire("move",C).fire("drag",C)},_prunePositions:function(C){for(;this._positions.length>1&&C-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var C=this._map.getSize().divideBy(2),H=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=H.subtract(C).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(C,H){return C-(C-H)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var C=this._draggable._newPos.subtract(this._draggable._startPos),H=this._offsetLimit;C.x<H.min.x&&(C.x=this._viscousLimit(C.x,H.min.x)),C.y<H.min.y&&(C.y=this._viscousLimit(C.y,H.min.y)),C.x>H.max.x&&(C.x=this._viscousLimit(C.x,H.max.x)),C.y>H.max.y&&(C.y=this._viscousLimit(C.y,H.max.y)),this._draggable._newPos=this._draggable._startPos.add(C)}},_onPreDragWrap:function(){var C=this._worldWidth,H=Math.round(C/2),V=this._initialWorldOffset,t=this._draggable._newPos.x,M=(t-H+V)%C+H-V,A=(t+H+V)%C-H-V,l=Math.abs(M+V)<Math.abs(A+V)?M:A;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=l},_onDragEnd:function(C){var H=this._map,V=H.options,t=!V.inertia||C.noInertia||this._times.length<2;if(H.fire("dragend",C),t)H.fire("moveend");else{this._prunePositions(+new Date);var M=this._lastPos.subtract(this._positions[0]),A=(this._lastTime-this._times[0])/1e3,l=V.easeLinearity,m=M.multiplyBy(l/A),v=m.distanceTo([0,0]),x=Math.min(V.inertiaMaxSpeed,v),S=m.multiplyBy(x/v),y=x/(V.inertiaDeceleration*l),R=S.multiplyBy(-y/2).round();!R.x&&!R.y?H.fire("moveend"):(R=H._limitOffset(R,H.options.maxBounds),i1(function(){H.panBy(R,{duration:y,easeLinearity:l,noMoveStart:!0,animate:!0})}))}}});D.addInitHook("addHandler","dragging",h7),D.mergeOptions({keyboard:!0,keyboardPanDelta:80});var Z7=Z1.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(C){this._map=C,this._setPanDelta(C.options.keyboardPanDelta),this._setZoomDelta(C.options.zoomDelta)},addHooks:function(){var C=this._map._container;C.tabIndex<=0&&(C.tabIndex="0"),P(C,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),G(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var C=document.body,H=document.documentElement,V=C.scrollTop||H.scrollTop,t=C.scrollLeft||H.scrollLeft;this._map._container.focus(),window.scrollTo(t,V)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(C){var H=this._panKeys={},V=this.keyCodes,t,M;for(t=0,M=V.left.length;t<M;t++)H[V.left[t]]=[-1*C,0];for(t=0,M=V.right.length;t<M;t++)H[V.right[t]]=[C,0];for(t=0,M=V.down.length;t<M;t++)H[V.down[t]]=[0,C];for(t=0,M=V.up.length;t<M;t++)H[V.up[t]]=[0,-1*C]},_setZoomDelta:function(C){var H=this._zoomKeys={},V=this.keyCodes,t,M;for(t=0,M=V.zoomIn.length;t<M;t++)H[V.zoomIn[t]]=C;for(t=0,M=V.zoomOut.length;t<M;t++)H[V.zoomOut[t]]=-C},_addHooks:function(){P(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){G(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(C){if(!(C.altKey||C.ctrlKey||C.metaKey)){var H=C.keyCode,V=this._map,t;if(H in this._panKeys){if(!V._panAnim||!V._panAnim._inProgress)if(t=this._panKeys[H],C.shiftKey&&(t=w(t).multiplyBy(3)),V.options.maxBounds&&(t=V._limitOffset(w(t),V.options.maxBounds)),V.options.worldCopyJump){var M=V.wrapLatLng(V.unproject(V.project(V.getCenter()).add(t)));V.panTo(M)}else V.panBy(t)}else if(H in this._zoomKeys)V.setZoom(V.getZoom()+(C.shiftKey?3:1)*this._zoomKeys[H]);else if(H===27&&V._popup&&V._popup.options.closeOnEscapeKey)V.closePopup();else return;K1(C)}}});D.addInitHook("addHandler","keyboard",Z7),D.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var f7=Z1.extend({addHooks:function(){P(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){G(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(C){var H=K0(C),V=this._map.options.wheelDebounceTime;this._delta+=H,this._lastMousePos=this._map.mouseEventToContainerPoint(C),this._startTime||(this._startTime=+new Date);var t=Math.max(V-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(o(this._performZoom,this),t),K1(C)},_performZoom:function(){var C=this._map,H=C.getZoom(),V=this._map.options.zoomSnap||0;C._stop();var t=this._delta/(this._map.options.wheelPxPerZoomLevel*4),M=4*Math.log(2/(1+Math.exp(-Math.abs(t))))/Math.LN2,A=V?Math.ceil(M/V)*V:M,l=C._limitZoom(H+(this._delta>0?A:-A))-H;this._delta=0,this._startTime=null,l&&(C.options.scrollWheelZoom==="center"?C.setZoom(H+l):C.setZoomAround(this._lastMousePos,H+l))}});D.addInitHook("addHandler","scrollWheelZoom",f7);var H8=600;D.mergeOptions({tapHold:O.touchNative&&O.safari&&O.mobile,tapTolerance:15});var S7=Z1.extend({addHooks:function(){P(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){G(this._map._container,"touchstart",this._onDown,this)},_onDown:function(C){if(clearTimeout(this._holdTimeout),C.touches.length===1){var H=C.touches[0];this._startPos=this._newPos=new k(H.clientX,H.clientY),this._holdTimeout=setTimeout(o(function(){this._cancel(),this._isTapValid()&&(P(document,"touchend",L1),P(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",H))},this),H8),P(document,"touchend touchcancel contextmenu",this._cancel,this),P(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function C(){G(document,"touchend",L1),G(document,"touchend touchcancel",C)},_cancel:function(){clearTimeout(this._holdTimeout),G(document,"touchend touchcancel contextmenu",this._cancel,this),G(document,"touchmove",this._onMove,this)},_onMove:function(C){var H=C.touches[0];this._newPos=new k(H.clientX,H.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(C,H){var V=new MouseEvent(C,{bubbles:!0,cancelable:!0,view:window,screenX:H.screenX,screenY:H.screenY,clientX:H.clientX,clientY:H.clientY});V._simulated=!0,H.target.dispatchEvent(V)}});D.addInitHook("addHandler","tapHold",S7),D.mergeOptions({touchZoom:O.touch,bounceAtZoomLimits:!0});var g7=Z1.extend({addHooks:function(){B(this._map._container,"leaflet-touch-zoom"),P(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){Y(this._map._container,"leaflet-touch-zoom"),G(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(C){var H=this._map;if(!(!C.touches||C.touches.length!==2||H._animatingZoom||this._zooming)){var V=H.mouseEventToContainerPoint(C.touches[0]),t=H.mouseEventToContainerPoint(C.touches[1]);this._centerPoint=H.getSize()._divideBy(2),this._startLatLng=H.containerPointToLatLng(this._centerPoint),H.options.touchZoom!=="center"&&(this._pinchStartLatLng=H.containerPointToLatLng(V.add(t)._divideBy(2))),this._startDist=V.distanceTo(t),this._startZoom=H.getZoom(),this._moved=!1,this._zooming=!0,H._stop(),P(document,"touchmove",this._onTouchMove,this),P(document,"touchend touchcancel",this._onTouchEnd,this),L1(C)}},_onTouchMove:function(C){if(!(!C.touches||C.touches.length!==2||!this._zooming)){var H=this._map,V=H.mouseEventToContainerPoint(C.touches[0]),t=H.mouseEventToContainerPoint(C.touches[1]),M=V.distanceTo(t)/this._startDist;if(this._zoom=H.getScaleZoom(M,this._startZoom),!H.options.bounceAtZoomLimits&&(this._zoom<H.getMinZoom()&&M<1||this._zoom>H.getMaxZoom()&&M>1)&&(this._zoom=H._limitZoom(this._zoom)),H.options.touchZoom==="center"){if(this._center=this._startLatLng,M===1)return}else{var A=V._add(t)._divideBy(2)._subtract(this._centerPoint);if(M===1&&A.x===0&&A.y===0)return;this._center=H.unproject(H.project(this._pinchStartLatLng,this._zoom).subtract(A),this._zoom)}this._moved||(H._moveStart(!0,!1),this._moved=!0),s1(this._animRequest);var l=o(H._move,H,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=i1(l,this,!0),L1(C)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,s1(this._animRequest),G(document,"touchmove",this._onTouchMove,this),G(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});D.addInitHook("addHandler","touchZoom",g7),D.BoxZoom=c7,D.DoubleClickZoom=x7,D.Drag=h7,D.Keyboard=Z7,D.ScrollWheelZoom=f7,D.TapHold=S7,D.TouchZoom=g7,a.Bounds=q,a.Browser=O,a.CRS=_1,a.Canvas=p7,a.Circle=u3,a.CircleMarker=a5,a.Class=g1,a.Control=v1,a.DivIcon=s7,a.DivOverlay=f1,a.DomEvent=u6,a.DomUtil=m6,a.Draggable=R1,a.Evented=f2,a.FeatureGroup=O1,a.GeoJSON=b1,a.GridLayer=R2,a.Handler=Z1,a.Icon=o2,a.ImageOverlay=l5,a.LatLng=U,a.LatLngBounds=o1,a.Layer=u1,a.LayerGroup=M2,a.LineUtil=k6,a.Map=D,a.Marker=o5,a.Mixin=g6,a.Path=E1,a.Point=k,a.PolyUtil=_6,a.Polygon=a2,a.Polyline=y1,a.Popup=p5,a.PosAnimation=q0,a.Projection=P6,a.Rectangle=u7,a.Renderer=w1,a.SVG=F2,a.SVGOverlay=A7,a.TileLayer=A2,a.Tooltip=m5,a.Transformation=U5,a.Util=$9,a.VideoOverlay=n7,a.bind=o,a.bounds=M1,a.canvas=m7,a.circle=N6,a.circleMarker=D6,a.control=P2,a.divIcon=j6,a.extend=r,a.featureGroup=E6,a.geoJSON=a7,a.geoJson=W6,a.gridLayer=Y6,a.icon=F6,a.imageOverlay=U6,a.latLng=$,a.latLngBounds=J,a.layerGroup=R6,a.map=c6,a.marker=$6,a.point=w,a.polygon=I6,a.polyline=z6,a.popup=K6,a.rectangle=C8,a.setOptions=T,a.stamp=s,a.svg=v7,a.svgOverlay=Q6,a.tileLayer=d7,a.tooltip=q6,a.transformation=S2,a.version=e,a.videoOverlay=G6;var V8=window.L;a.noConflict=function(){return window.L=V8,this},window.L=a}))});var w7="M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z";var k7="M12,4A4,4 0 0,1 16,8C16,9.95 14.6,11.58 12.75,11.93L8.07,7.25C8.42,5.4 10.05,4 12,4M12.28,14L18.28,20L20,21.72L18.73,23L15.73,20H4V18C4,16.16 6.5,14.61 9.87,14.14L2.78,7.05L4.05,5.78L12.28,14M20,18V19.18L15.14,14.32C18,14.93 20,16.35 20,18Z";var $2="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z";var c5="M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16";var P7="M20 21H4V10H6V19H18V10H20V21M3 3H21V9H3V3M9.5 11H14.5C14.78 11 15 11.22 15 11.5V13H9V11.5C9 11.22 9.22 11 9.5 11M5 5V7H19V5H5Z";var T7="M11,4H13V16L18.5,10.5L19.92,11.92L12,19.84L4.08,11.92L5.5,10.5L11,16V4Z";var B7="M13,20H11V8L5.5,13.5L4.08,12.08L12,4.16L19.92,12.08L18.5,13.5L13,8V20Z";var d2="M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z";var R7="M16,17H8V6H16M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z";var E7="M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.66C6,21.4 6.6,22 7.33,22H16.66C17.4,22 18,21.4 18,20.67V5.33C18,4.6 17.4,4 16.67,4M11,20V14.5H9L13,7V12.5H15";var x5="M21,19V20H3V19L5,17V11C5,7.9 7.03,5.17 10,4.29C10,4.19 10,4.1 10,4A2,2 0 0,1 12,2A2,2 0 0,1 14,4C14,4.1 14,4.19 14,4.29C16.97,5.17 19,7.9 19,11V17L21,19M14,21A2,2 0 0,1 12,23A2,2 0 0,1 10,21M19.75,3.19L18.33,4.61C20.04,6.3 21,8.6 21,11H23C23,8.07 21.84,5.25 19.75,3.19M1,11H3C3,8.6 3.96,6.3 5.67,4.61L4.25,3.19C2.16,5.25 1,8.07 1,11Z";var D2="M9,10V12H7V10H9M13,10V12H11V10H13M17,10V12H15V10H17M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5C3.89,21 3,20.1 3,19V5A2,2 0 0,1 5,3H6V1H8V3H16V1H18V3H19M19,19V8H5V19H19M9,14V16H7V14H9M13,14V16H11V14H13M17,14V16H15V14H17Z";var h5="M6.03 12.03L8.03 15.5L5.5 18.68L2 12.62L6.03 12.03M17 18V15.29C17.88 14.9 18.5 14.03 18.5 13C18.5 12.43 18.3 11.9 17.97 11.5L19.94 10.35C20.95 9.76 21.3 8.47 20.71 7.46L19.33 5.06C18.74 4.05 17.45 3.7 16.44 4.28L8.31 9C7.36 9.53 7.03 10.75 7.58 11.71L9.08 14.31C9.63 15.26 10.86 15.59 11.81 15.04L13.69 13.96C13.94 14.55 14.41 15.03 15 15.29V18C15 19.1 15.9 20 17 20H22V18H17Z";var F7="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z",$7="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z";var D7="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var N7="M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z";var S1="M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z";var z7="M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z";var f3="M18,9H16V7H18M18,13H16V11H18M18,17H16V15H18M8,9H6V7H8M8,13H6V11H8M8,17H6V15H8M18,3V5H16V3H8V5H6V3H4V21H6V19H8V21H16V19H18V21H20V3H18Z";var S3="M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z";var I7="M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M12,4A6,6 0 0,0 6,10C6,13.31 8.69,16 12.1,16L11.22,13.77C10.95,13.29 11.11,12.68 11.59,12.4L12.45,11.9C12.93,11.63 13.54,11.79 13.82,12.27L15.74,14.69C17.12,13.59 18,11.9 18,10A6,6 0 0,0 12,4M12,9A1,1 0 0,1 13,10A1,1 0 0,1 12,11A1,1 0 0,1 11,10A1,1 0 0,1 12,9M7,18A1,1 0 0,0 6,19A1,1 0 0,0 7,20A1,1 0 0,0 8,19A1,1 0 0,0 7,18M12.09,13.27L14.58,19.58L17.17,18.08L12.95,12.77L12.09,13.27Z";var W7="M15 13L11 17V14H2V12H11V9L15 13M5 20V16H7V18H17V10.19L12 5.69L7.21 10H4.22L12 3L22 12H19V20H5Z";var U7="M12 5.69L17 10.19V18H15V12H9V18H7V10.19L12 5.69M12 3L2 12H5V20H11V14H13V20H19V12H22";var g3="M4,1C2.89,1 2,1.89 2,3V7C2,8.11 2.89,9 4,9H1V11H13V9H10C11.11,9 12,8.11 12,7V3C12,1.89 11.11,1 10,1H4M4,3H10V7H4V3M14,13C12.89,13 12,13.89 12,15V19C12,20.11 12.89,21 14,21H11V23H23V21H20C21.11,21 22,20.11 22,19V15C22,13.89 21.11,13 20,13H14M3.88,13.46L2.46,14.88L4.59,17L2.46,19.12L3.88,20.54L6,18.41L8.12,20.54L9.54,19.12L7.41,17L9.54,14.88L8.12,13.46L6,15.59L3.88,13.46M14,15H20V19H14V15Z";var Z5="M15 14V16A1 1 0 0 1 14 17H10A1 1 0 0 1 9 16V14A5 5 0 1 1 15 14M14 18H10V19A1 1 0 0 0 11 20H13A1 1 0 0 0 14 19M7 19V18H5V19A1 1 0 0 0 6 20H7.17A2.93 2.93 0 0 1 7 19M5 10A6.79 6.79 0 0 1 5.68 7A4 4 0 0 0 4 14.45V16A1 1 0 0 0 5 17H7V14.88A6.92 6.92 0 0 1 5 10M17 18V19A2.93 2.93 0 0 1 16.83 20H18A1 1 0 0 0 19 19V18M18.32 7A6.79 6.79 0 0 1 19 10A6.92 6.92 0 0 1 17 14.88V17H19A1 1 0 0 0 20 16V14.45A4 4 0 0 0 18.32 7Z";var G7="M7 19A2.93 2.93 0 0 0 7.17 20H6A1 1 0 0 1 5 19V18H7M10 19A1 1 0 0 0 11 20H13A1 1 0 0 0 14 19V18H10M4 16A1 1 0 0 0 5 17H7V14.88A6.92 6.92 0 0 1 5 10A6.79 6.79 0 0 1 5.68 7A4 4 0 0 0 4 14.45M17 19A2.93 2.93 0 0 1 16.83 20H18A1 1 0 0 0 19 19V18H17M17 10A5 5 0 0 1 15 14V16A1 1 0 0 1 14 17H10A1 1 0 0 1 9 16V14A5 5 0 1 1 17 10M15 10A3 3 0 1 0 11 12.82V15H13V12.82A3 3 0 0 0 15 10M18.32 7A6.79 6.79 0 0 1 19 10A6.92 6.92 0 0 1 17 14.88V17H19A1 1 0 0 0 20 16V14.45A4 4 0 0 0 18.32 7Z";var _3="M12,2C9.76,2 7.78,3.05 6.5,4.68L7.93,6.11C8.84,4.84 10.32,4 12,4A5,5 0 0,1 17,9C17,10.68 16.16,12.16 14.89,13.06L16.31,14.5C17.94,13.21 19,11.24 19,9A7,7 0 0,0 12,2M3.28,4L2,5.27L5.04,8.3C5,8.53 5,8.76 5,9C5,11.38 6.19,13.47 8,14.74V17A1,1 0 0,0 9,18H14.73L18.73,22L20,20.72L3.28,4M7.23,10.5L12.73,16H10V13.58C8.68,13 7.66,11.88 7.23,10.5M9,20V21A1,1 0 0,0 10,22H14A1,1 0 0,0 15,21V20H9Z",O3="M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1H13M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63Z";var N2="M12,2A7,7 0 0,1 19,9C19,11.38 17.81,13.47 16,14.74V17A1,1 0 0,1 15,18H9A1,1 0 0,1 8,17V14.74C6.19,13.47 5,11.38 5,9A7,7 0 0,1 12,2M9,21V20H15V21A1,1 0 0,1 14,22H10A1,1 0 0,1 9,21M12,4A5,5 0 0,0 7,9C7,11.05 8.23,12.81 10,13.58V16H14V13.58C15.77,12.81 17,11.05 17,9A5,5 0 0,0 12,4Z";var Q7="M11 15H6L13 1V9H18L11 23V15Z";var K7="M12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5M12,2A7,7 0 0,1 19,9C19,14.25 12,22 12,22C12,22 5,14.25 5,9A7,7 0 0,1 12,2M12,4A5,5 0 0,0 7,9C7,10 7,12 12,18.71C17,12 17,10 17,9A5,5 0 0,0 12,4Z";var q7="M12 4C14.2 4 16 5.8 16 8C16 10.1 13.9 13.5 12 15.9C10.1 13.4 8 10.1 8 8C8 5.8 9.8 4 12 4M12 2C8.7 2 6 4.7 6 8C6 12.5 12 19 12 19S18 12.4 18 8C18 4.7 15.3 2 12 2M12 6C10.9 6 10 6.9 10 8S10.9 10 12 10 14 9.1 14 8 13.1 6 12 6M20 19C20 21.2 16.4 23 12 23S4 21.2 4 19C4 17.7 5.2 16.6 7.1 15.8L7.7 16.7C6.7 17.2 6 17.8 6 18.5C6 19.9 8.7 21 12 21S18 19.9 18 18.5C18 17.8 17.3 17.2 16.2 16.7L16.8 15.8C18.8 16.6 20 17.7 20 19Z";var j7="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";var Y7="M19,13H5V11H19V13Z";var y3="M10,0.2C9,0.2 8.2,1 8.2,2C8.2,3 9,3.8 10,3.8C11,3.8 11.8,3 11.8,2C11.8,1 11,0.2 10,0.2M15.67,1A7.33,7.33 0 0,0 23,8.33V7A6,6 0 0,1 17,1H15.67M18.33,1C18.33,3.58 20.42,5.67 23,5.67V4.33C21.16,4.33 19.67,2.84 19.67,1H18.33M21,1A2,2 0 0,0 23,3V1H21M7.92,4.03C7.75,4.03 7.58,4.06 7.42,4.11L2,5.8V11H3.8V7.33L5.91,6.67L2,22H3.8L6.67,13.89L9,17V22H10.8V15.59L8.31,11.05L9.04,8.18L10.12,10H15V8.2H11.38L9.38,4.87C9.08,4.37 8.54,4.03 7.92,4.03Z";var J7="M20.54,5.23C20.83,5.57 21,6 21,6.5V19A2,2 0 0,1 19,21H5A2,2 0 0,1 3,19V6.5C3,6 3.17,5.57 3.46,5.23L4.84,3.55C5.12,3.21 5.53,3 6,3H18C18.47,3 18.88,3.21 19.15,3.55L20.54,5.23M5.12,5H18.87L17.93,4H5.93L5.12,5M12,9.5L6.5,15H10V17H14V15H17.5L12,9.5Z";var l2="M14,19H18V5H14M6,19H10V5H6V19Z";var F1="M8,5.14V19.14L19,12.14L8,5.14Z";var X7="M4 6H2V20C2 21.1 2.9 22 4 22H18V20H4V6M20 4V16H8V4H20M20 2H8C6.9 2 6 2.9 6 4V16C6 17.1 6.9 18 8 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2M12 14.5V5.5L18 10L12 14.5Z";var C4="M4,2C2.89,2 2,2.89 2,4V20C2,21.11 2.89,22 4,22H20C21.11,22 22,21.11 22,20V4C22,2.89 21.11,2 20,2H4M8.56,6H12.06L15.5,12L12.06,18H8.56L12,12L8.56,6Z";var H4="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var f5="M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13";var V4="M4 2A2 2 0 0 0 2 4V20A2 2 0 0 0 4 22H20A2 2 0 0 0 22 20V4A2 2 0 0 0 20 2H4M4 4H20V20H4V4M11 7V11H13V7H11M6 14.75V17H9.5V14.75H6M14.5 14.75V17H18V14.75H14.5Z";var L4="M18,3H6V7H18M19,12A1,1 0 0,1 18,11A1,1 0 0,1 19,10A1,1 0 0,1 20,11A1,1 0 0,1 19,12M16,19H8V14H16M19,8H5A3,3 0 0,0 2,11V17H6V21H18V17H22V11A3,3 0 0,0 19,8Z";var z2="M12,2C14.65,2 17.19,3.06 19.07,4.93L17.65,6.35C16.15,4.85 14.12,4 12,4C9.88,4 7.84,4.84 6.35,6.35L4.93,4.93C6.81,3.06 9.35,2 12,2M3.66,6.5L5.11,7.94C4.39,9.17 4,10.57 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,10.57 19.61,9.17 18.88,7.94L20.34,6.5C21.42,8.12 22,10.04 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12C2,10.04 2.58,8.12 3.66,6.5M12,6A6,6 0 0,1 18,12C18,13.59 17.37,15.12 16.24,16.24L14.83,14.83C14.08,15.58 13.06,16 12,16C10.94,16 9.92,15.58 9.17,14.83L7.76,16.24C6.63,15.12 6,13.59 6,12A6,6 0 0,1 12,6M12,8A1,1 0 0,0 11,9A1,1 0 0,0 12,10A1,1 0 0,0 13,9A1,1 0 0,0 12,8Z";var e4="M20.2,5.9L21,5.1C19.6,3.7 17.8,3 16,3C14.2,3 12.4,3.7 11,5.1L11.8,5.9C13,4.8 14.5,4.2 16,4.2C17.5,4.2 19,4.8 20.2,5.9M19.3,6.7C18.4,5.8 17.2,5.3 16,5.3C14.8,5.3 13.6,5.8 12.7,6.7L13.5,7.5C14.2,6.8 15.1,6.5 16,6.5C16.9,6.5 17.8,6.8 18.5,7.5L19.3,6.7M19,13H17V9H15V13H5A2,2 0 0,0 3,15V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V15A2,2 0 0,0 19,13M8,18H6V16H8V18M11.5,18H9.5V16H11.5V18M15,18H13V16H15V18Z";var t4="M11,13H13V16H16V11H18L12,6L6,11H8V16H11V13M12,1L21,5V11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1Z",r4="M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M11,14H13V17H16V12H18L12,7L6,12H8V17H11V14";var j1="M18,18H6V6H18V18Z";var i4="M8.16,3L6.75,4.41L9.34,7H4C2.89,7 2,7.89 2,9V19C2,20.11 2.89,21 4,21H20C21.11,21 22,20.11 22,19V9C22,7.89 21.11,7 20,7H14.66L17.25,4.41L15.84,3L12,6.84L8.16,3M4,9H17V19H4V9M19.5,9A1,1 0 0,1 20.5,10A1,1 0 0,1 19.5,11A1,1 0 0,1 18.5,10A1,1 0 0,1 19.5,9M19.5,12A1,1 0 0,1 20.5,13A1,1 0 0,1 19.5,14A1,1 0 0,1 18.5,13A1,1 0 0,1 19.5,12Z";var S5="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z";var M4="M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z";var o4="M9,3V4H4V6H5V19A2,2 0 0,0 7,21H17A2,2 0 0,0 19,19V6H20V4H15V3H9M7,6H17V19H7V6M9,8V17H11V8H9M13,8V17H15V8H13Z";var a4="M19,5V7H15V5H19M9,5V11H5V5H9M19,13V19H15V13H19M9,17V19H5V17H9M21,3H13V9H21V3M11,3H3V13H11V3M21,11H13V21H21V11M11,15H3V21H11V15Z";var n4="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z";var A4="M14.83,11.17C16.39,12.73 16.39,15.27 14.83,16.83C13.27,18.39 10.73,18.39 9.17,16.83L14.83,11.17M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M7,4A1,1 0 0,0 6,5A1,1 0 0,0 7,6A1,1 0 0,0 8,5A1,1 0 0,0 7,4M10,4A1,1 0 0,0 9,5A1,1 0 0,0 10,6A1,1 0 0,0 11,5A1,1 0 0,0 10,4M12,8A6,6 0 0,0 6,14A6,6 0 0,0 12,20A6,6 0 0,0 18,14A6,6 0 0,0 12,8Z";var s4="M12,3.77L11.25,4.61C11.25,4.61 9.97,6.06 8.68,7.94C7.39,9.82 6,12.07 6,14.23A6,6 0 0,0 12,20.23A6,6 0 0,0 18,14.23C18,12.07 16.61,9.82 15.32,7.94C14.03,6.06 12.75,4.61 12.75,4.61L12,3.77M12,6.9C12.44,7.42 12.84,7.85 13.68,9.07C14.89,10.83 16,13.07 16,14.23C16,16.45 14.22,18.23 12,18.23C9.78,18.23 8,16.45 8,14.23C8,13.07 9.11,10.83 10.32,9.07C11.16,7.85 11.56,7.42 12,6.9Z",g5="M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z";var b3="M6,19A5,5 0 0,1 1,14A5,5 0 0,1 6,9C7,6.65 9.3,5 12,5C15.43,5 18.24,7.66 18.5,11.03L19,11A4,4 0 0,1 23,15A4,4 0 0,1 19,19H6M19,13H17V12A5,5 0 0,0 12,7C9.5,7 7.45,8.82 7.06,11.19C6.73,11.07 6.37,11 6,11A3,3 0 0,0 3,14A3,3 0 0,0 6,17H19A2,2 0 0,0 21,15A2,2 0 0,0 19,13Z";var d4="M3,15H13A1,1 0 0,1 14,16A1,1 0 0,1 13,17H3A1,1 0 0,1 2,16A1,1 0 0,1 3,15M16,15H21A1,1 0 0,1 22,16A1,1 0 0,1 21,17H16A1,1 0 0,1 15,16A1,1 0 0,1 16,15M1,12A5,5 0 0,1 6,7C7,4.65 9.3,3 12,3C15.43,3 18.24,5.66 18.5,9.03L19,9C21.19,9 22.97,10.76 23,13H21A2,2 0 0,0 19,11H17V10A5,5 0 0,0 12,5C9.5,5 7.45,6.82 7.06,9.19C6.73,9.07 6.37,9 6,9A3,3 0 0,0 3,12C3,12.35 3.06,12.69 3.17,13H1.1L1,12M3,19H5A1,1 0 0,1 6,20A1,1 0 0,1 5,21H3A1,1 0 0,1 2,20A1,1 0 0,1 3,19M8,19H21A1,1 0 0,1 22,20A1,1 0 0,1 21,21H8A1,1 0 0,1 7,20A1,1 0 0,1 8,19Z",l4="M6,14A1,1 0 0,1 7,15A1,1 0 0,1 6,16A5,5 0 0,1 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16H18A1,1 0 0,1 17,15A1,1 0 0,1 18,14H19A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11A3,3 0 0,0 6,14M10,18A2,2 0 0,1 12,20A2,2 0 0,1 10,22A2,2 0 0,1 8,20A2,2 0 0,1 10,18M14.5,16A1.5,1.5 0 0,1 16,17.5A1.5,1.5 0 0,1 14.5,19A1.5,1.5 0 0,1 13,17.5A1.5,1.5 0 0,1 14.5,16M10.5,12A1.5,1.5 0 0,1 12,13.5A1.5,1.5 0 0,1 10.5,15A1.5,1.5 0 0,1 9,13.5A1.5,1.5 0 0,1 10.5,12Z";var p4="M6,16A5,5 0 0,1 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16H18A1,1 0 0,1 17,15A1,1 0 0,1 18,14H19A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11A3,3 0 0,0 6,14H7A1,1 0 0,1 8,15A1,1 0 0,1 7,16H6M12,11H15L13,15H15L11.25,22L12,17H9.5L12,11Z",m4="M4.5,13.59C5,13.87 5.14,14.5 4.87,14.96C4.59,15.44 4,15.6 3.5,15.33V15.33C2,14.47 1,12.85 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16A1,1 0 0,1 18,15A1,1 0 0,1 19,14A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11C3,12.11 3.6,13.08 4.5,13.6V13.59M9.5,11H12.5L10.5,15H12.5L8.75,22L9.5,17H7L9.5,11M17.5,18.67C17.5,19.96 16.5,21 15.25,21C14,21 13,19.96 13,18.67C13,17.12 15.25,14.5 15.25,14.5C15.25,14.5 17.5,17.12 17.5,18.67Z";var v4="M17.75,4.09L15.22,6.03L16.13,9.09L13.5,7.28L10.87,9.09L11.78,6.03L9.25,4.09L12.44,4L13.5,1L14.56,4L17.75,4.09M21.25,11L19.61,12.25L20.2,14.23L18.5,13.06L16.8,14.23L17.39,12.25L15.75,11L17.81,10.95L18.5,9L19.19,10.95L21.25,11M18.97,15.95C19.8,15.87 20.69,17.05 20.16,17.8C19.84,18.25 19.5,18.67 19.08,19.07C15.17,23 8.84,23 4.94,19.07C1.03,15.17 1.03,8.83 4.94,4.93C5.34,4.53 5.76,4.17 6.21,3.85C6.96,3.32 8.14,4.21 8.06,5.04C7.79,7.9 8.75,10.87 10.95,13.06C13.14,15.26 16.1,16.22 18.97,15.95M17.33,17.97C14.5,17.81 11.7,16.64 9.53,14.5C7.36,12.31 6.2,9.5 6.04,6.68C3.23,9.82 3.34,14.64 6.35,17.66C9.37,20.67 14.19,20.78 17.33,17.97Z";var u4="M12.74,5.47C15.1,6.5 16.35,9.03 15.92,11.46C17.19,12.56 18,14.19 18,16V16.17C18.31,16.06 18.65,16 19,16A3,3 0 0,1 22,19A3,3 0 0,1 19,22H6A4,4 0 0,1 2,18A4,4 0 0,1 6,14H6.27C5,12.45 4.6,10.24 5.5,8.26C6.72,5.5 9.97,4.24 12.74,5.47M11.93,7.3C10.16,6.5 8.09,7.31 7.31,9.07C6.85,10.09 6.93,11.22 7.41,12.13C8.5,10.83 10.16,10 12,10C12.7,10 13.38,10.12 14,10.34C13.94,9.06 13.18,7.86 11.93,7.3M13.55,3.64C13,3.4 12.45,3.23 11.88,3.12L14.37,1.82L15.27,4.71C14.76,4.29 14.19,3.93 13.55,3.64M6.09,4.44C5.6,4.79 5.17,5.19 4.8,5.63L4.91,2.82L7.87,3.5C7.25,3.71 6.65,4.03 6.09,4.44M18,9.71C17.91,9.12 17.78,8.55 17.59,8L19.97,9.5L17.92,11.73C18.03,11.08 18.05,10.4 18,9.71M3.04,11.3C3.11,11.9 3.24,12.47 3.43,13L1.06,11.5L3.1,9.28C3,9.93 2.97,10.61 3.04,11.3M19,18H16V16A4,4 0 0,0 12,12A4,4 0 0,0 8,16H6A2,2 0 0,0 4,18A2,2 0 0,0 6,20H19A1,1 0 0,0 20,19A1,1 0 0,0 19,18Z";var c4="M12.75,4.47C15.1,5.5 16.35,8.03 15.92,10.46C17.19,11.56 18,13.19 18,15V15.17C18.31,15.06 18.65,15 19,15A3,3 0 0,1 22,18A3,3 0 0,1 19,21H17C17,21 16,21 16,20C16,19 17,19 17,19H19A1,1 0 0,0 20,18A1,1 0 0,0 19,17H16V15A4,4 0 0,0 12,11A4,4 0 0,0 8,15H6A2,2 0 0,0 4,17A2,2 0 0,0 6,19H7C7,19 8,19 8,20C8,21 7,21 7,21H6A4,4 0 0,1 2,17A4,4 0 0,1 6,13H6.27C5,11.45 4.6,9.24 5.5,7.25C6.72,4.5 9.97,3.24 12.75,4.47M11.93,6.3C10.16,5.5 8.09,6.31 7.31,8.07C6.85,9.09 6.93,10.22 7.41,11.13C8.5,9.83 10.16,9 12,9C12.7,9 13.38,9.12 14,9.34C13.94,8.06 13.18,6.86 11.93,6.3M13.55,2.63C13,2.4 12.45,2.23 11.88,2.12L14.37,0.82L15.27,3.71C14.76,3.29 14.19,2.93 13.55,2.63M6.09,3.44C5.6,3.79 5.17,4.19 4.8,4.63L4.91,1.82L7.87,2.5C7.25,2.71 6.65,3.03 6.09,3.44M18,8.71C17.91,8.12 17.78,7.55 17.59,7L19.97,8.5L17.92,10.73C18.03,10.08 18.05,9.4 18,8.71M3.04,10.3C3.11,10.9 3.25,11.47 3.43,12L1.06,10.5L3.1,8.28C3,8.93 2.97,9.61 3.04,10.3M12,18.91C12.59,19.82 13,20.63 13,21A1,1 0 0,1 12,22A1,1 0 0,1 11,21C11,20.63 11.41,19.82 12,18.91M12,15.62C12,15.62 9,19 9,21A3,3 0 0,0 12,24A3,3 0 0,0 15,21C15,19 12,15.62 12,15.62Z";var x4="M9,12C9.53,12.14 9.85,12.69 9.71,13.22L8.41,18.05C8.27,18.59 7.72,18.9 7.19,18.76C6.65,18.62 6.34,18.07 6.5,17.54L7.78,12.71C7.92,12.17 8.47,11.86 9,12M13,12C13.53,12.14 13.85,12.69 13.71,13.22L11.64,20.95C11.5,21.5 10.95,21.8 10.41,21.66C9.88,21.5 9.56,20.97 9.7,20.43L11.78,12.71C11.92,12.17 12.47,11.86 13,12M17,12C17.53,12.14 17.85,12.69 17.71,13.22L16.41,18.05C16.27,18.59 15.72,18.9 15.19,18.76C14.65,18.62 14.34,18.07 14.5,17.54L15.78,12.71C15.92,12.17 16.47,11.86 17,12M17,10V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11C3,12.11 3.6,13.08 4.5,13.6V13.59C5,13.87 5.14,14.5 4.87,14.96C4.59,15.43 4,15.6 3.5,15.32V15.33C2,14.47 1,12.85 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12C23,13.5 22.2,14.77 21,15.46V15.46C20.5,15.73 19.91,15.57 19.63,15.09C19.36,14.61 19.5,14 20,13.72V13.73C20.6,13.39 21,12.74 21,12A2,2 0 0,0 19,10H17Z",h4="M6,14.03A1,1 0 0,1 7,15.03C7,15.58 6.55,16.03 6,16.03C3.24,16.03 1,13.79 1,11.03C1,8.27 3.24,6.03 6,6.03C7,3.68 9.3,2.03 12,2.03C15.43,2.03 18.24,4.69 18.5,8.06L19,8.03A4,4 0 0,1 23,12.03C23,14.23 21.21,16.03 19,16.03H18C17.45,16.03 17,15.58 17,15.03C17,14.47 17.45,14.03 18,14.03H19A2,2 0 0,0 21,12.03A2,2 0 0,0 19,10.03H17V9.03C17,6.27 14.76,4.03 12,4.03C9.5,4.03 7.45,5.84 7.06,8.21C6.73,8.09 6.37,8.03 6,8.03A3,3 0 0,0 3,11.03A3,3 0 0,0 6,14.03M12,14.15C12.18,14.39 12.37,14.66 12.56,14.94C13,15.56 14,17.03 14,18C14,19.11 13.1,20 12,20A2,2 0 0,1 10,18C10,17.03 11,15.56 11.44,14.94C11.63,14.66 11.82,14.4 12,14.15M12,11.03L11.5,11.59C11.5,11.59 10.65,12.55 9.79,13.81C8.93,15.06 8,16.56 8,18A4,4 0 0,0 12,22A4,4 0 0,0 16,18C16,16.56 15.07,15.06 14.21,13.81C13.35,12.55 12.5,11.59 12.5,11.59",Z4="M6,14A1,1 0 0,1 7,15A1,1 0 0,1 6,16A5,5 0 0,1 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16H18A1,1 0 0,1 17,15A1,1 0 0,1 18,14H19A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11A3,3 0 0,0 6,14M7.88,18.07L10.07,17.5L8.46,15.88C8.07,15.5 8.07,14.86 8.46,14.46C8.85,14.07 9.5,14.07 9.88,14.46L11.5,16.07L12.07,13.88C12.21,13.34 12.76,13.03 13.29,13.17C13.83,13.31 14.14,13.86 14,14.4L13.41,16.59L15.6,16C16.14,15.86 16.69,16.17 16.83,16.71C16.97,17.24 16.66,17.79 16.12,17.93L13.93,18.5L15.54,20.12C15.93,20.5 15.93,21.15 15.54,21.54C15.15,21.93 14.5,21.93 14.12,21.54L12.5,19.93L11.93,22.12C11.79,22.66 11.24,22.97 10.71,22.83C10.17,22.69 9.86,22.14 10,21.6L10.59,19.41L8.4,20C7.86,20.14 7.31,19.83 7.17,19.29C7.03,18.76 7.34,18.21 7.88,18.07Z";var f4="M18.5,18.67C18.5,19.96 17.5,21 16.25,21C15,21 14,19.96 14,18.67C14,17.12 16.25,14.5 16.25,14.5C16.25,14.5 18.5,17.12 18.5,18.67M4,17.36C3.86,16.82 4.18,16.25 4.73,16.11L7,15.5L5.33,13.86C4.93,13.46 4.93,12.81 5.33,12.4C5.73,12 6.4,12 6.79,12.4L8.45,14.05L9.04,11.8C9.18,11.24 9.75,10.92 10.29,11.07C10.85,11.21 11.17,11.78 11,12.33L10.42,14.58L12.67,14C13.22,13.83 13.79,14.15 13.93,14.71C14.08,15.25 13.76,15.82 13.2,15.96L10.95,16.55L12.6,18.21C13,18.6 13,19.27 12.6,19.67C12.2,20.07 11.54,20.07 11.15,19.67L9.5,18L8.89,20.27C8.75,20.83 8.18,21.14 7.64,21C7.08,20.86 6.77,20.29 6.91,19.74L7.5,17.5L5.26,18.09C4.71,18.23 4.14,17.92 4,17.36M1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16A1,1 0 0,1 18,15A1,1 0 0,1 19,14A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11C3,11.85 3.35,12.61 3.91,13.16C4.27,13.55 4.26,14.16 3.88,14.54C3.5,14.93 2.85,14.93 2.47,14.54C1.56,13.63 1,12.38 1,11Z",S4="M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,2L14.39,5.42C13.65,5.15 12.84,5 12,5C11.16,5 10.35,5.15 9.61,5.42L12,2M3.34,7L7.5,6.65C6.9,7.16 6.36,7.78 5.94,8.5C5.5,9.24 5.25,10 5.11,10.79L3.34,7M3.36,17L5.12,13.23C5.26,14 5.53,14.78 5.95,15.5C6.37,16.24 6.91,16.86 7.5,17.37L3.36,17M20.65,7L18.88,10.79C18.74,10 18.47,9.23 18.05,8.5C17.63,7.78 17.1,7.15 16.5,6.64L20.65,7M20.64,17L16.5,17.36C17.09,16.85 17.62,16.22 18.04,15.5C18.46,14.77 18.73,14 18.87,13.21L20.64,17M12,22L9.59,18.56C10.33,18.83 11.14,19 12,19C12.82,19 13.63,18.83 14.37,18.56L12,22Z";var I2="M4,10A1,1 0 0,1 3,9A1,1 0 0,1 4,8H12A2,2 0 0,0 14,6A2,2 0 0,0 12,4C11.45,4 10.95,4.22 10.59,4.59C10.2,5 9.56,5 9.17,4.59C8.78,4.2 8.78,3.56 9.17,3.17C9.9,2.45 10.9,2 12,2A4,4 0 0,1 16,6A4,4 0 0,1 12,10H4M19,12A1,1 0 0,0 20,11A1,1 0 0,0 19,10C18.72,10 18.47,10.11 18.29,10.29C17.9,10.68 17.27,10.68 16.88,10.29C16.5,9.9 16.5,9.27 16.88,8.88C17.42,8.34 18.17,8 19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14H5A1,1 0 0,1 4,13A1,1 0 0,1 5,12H19M18,18H4A1,1 0 0,1 3,17A1,1 0 0,1 4,16H18A3,3 0 0,1 21,19A3,3 0 0,1 18,22C17.17,22 16.42,21.66 15.88,21.12C15.5,20.73 15.5,20.1 15.88,19.71C16.27,19.32 16.9,19.32 17.29,19.71C17.47,19.89 17.72,20 18,20A1,1 0 0,0 19,19A1,1 0 0,0 18,18Z";var g4="M12,21L15.6,16.2C14.6,15.45 13.35,15 12,15C10.65,15 9.4,15.45 8.4,16.2L12,21M12,3C7.95,3 4.21,4.34 1.2,6.6L3,9C5.5,7.12 8.62,6 12,6C15.38,6 18.5,7.12 21,9L22.8,6.6C19.79,4.34 16.05,3 12,3M12,9C9.3,9 6.81,9.89 4.8,11.4L6.6,13.8C8.1,12.67 9.97,12 12,12C14.03,12 15.9,12.67 17.4,13.8L19.2,11.4C17.19,9.89 14.7,9 12,9Z";var _5=globalThis,O5=_5.ShadowRoot&&(_5.ShadyCSS===void 0||_5.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,w3=Symbol(),_4=new WeakMap,W2=class{constructor(e,r,i){if(this._$cssResult$=!0,i!==w3)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=r}get styleSheet(){let e=this.o,r=this.t;if(O5&&e===void 0){let i=r!==void 0&&r.length===1;i&&(e=_4.get(r)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&_4.set(r,e))}return e}toString(){return this.cssText}},y5=a=>new W2(typeof a=="string"?a:a+"",void 0,w3),W=(a,...e)=>{let r=a.length===1?a[0]:e.reduce((i,o,n)=>i+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+a[n+1],a[0]);return new W2(r,a,w3)},O4=(a,e)=>{if(O5)a.adoptedStyleSheets=e.map(r=>r instanceof CSSStyleSheet?r:r.styleSheet);else for(let r of e){let i=document.createElement("style"),o=_5.litNonce;o!==void 0&&i.setAttribute("nonce",o),i.textContent=r.cssText,a.appendChild(i)}},k3=O5?a=>a:a=>a instanceof CSSStyleSheet?(e=>{let r="";for(let i of e.cssRules)r+=i.cssText;return y5(r)})(a):a;var{is:u8,defineProperty:c8,getOwnPropertyDescriptor:x8,getOwnPropertyNames:h8,getOwnPropertySymbols:Z8,getPrototypeOf:f8}=Object,b5=globalThis,y4=b5.trustedTypes,S8=y4?y4.emptyScript:"",g8=b5.reactiveElementPolyfillSupport,U2=(a,e)=>a,P3={toAttribute(a,e){switch(e){case Boolean:a=a?S8:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,e){let r=a;switch(e){case Boolean:r=a!==null;break;case Number:r=a===null?null:Number(a);break;case Object:case Array:try{r=JSON.parse(a)}catch{r=null}}return r}},w4=(a,e)=>!u8(a,e),b4={attribute:!0,type:String,converter:P3,reflect:!1,useDefault:!1,hasChanged:w4};Symbol.metadata??=Symbol("metadata"),b5.litPropertyMetadata??=new WeakMap;var k1=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,r=b4){if(r.state&&(r.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((r=Object.create(r)).wrapped=!0),this.elementProperties.set(e,r),!r.noAccessor){let i=Symbol(),o=this.getPropertyDescriptor(e,i,r);o!==void 0&&c8(this.prototype,e,o)}}static getPropertyDescriptor(e,r,i){let{get:o,set:n}=x8(this.prototype,e)??{get(){return this[r]},set(s){this[r]=s}};return{get:o,set(s){let p=o?.call(this);n?.call(this,s),this.requestUpdate(e,p,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??b4}static _$Ei(){if(this.hasOwnProperty(U2("elementProperties")))return;let e=f8(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(U2("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(U2("properties"))){let r=this.properties,i=[...h8(r),...Z8(r)];for(let o of i)this.createProperty(o,r[o])}let e=this[Symbol.metadata];if(e!==null){let r=litPropertyMetadata.get(e);if(r!==void 0)for(let[i,o]of r)this.elementProperties.set(i,o)}this._$Eh=new Map;for(let[r,i]of this.elementProperties){let o=this._$Eu(r,i);o!==void 0&&this._$Eh.set(o,r)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let r=[];if(Array.isArray(e)){let i=new Set(e.flat(1/0).reverse());for(let o of i)r.unshift(k3(o))}else e!==void 0&&r.push(k3(e));return r}static _$Eu(e,r){let i=r.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,r=this.constructor.elementProperties;for(let i of r.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return O4(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,r,i){this._$AK(e,i)}_$ET(e,r){let i=this.constructor.elementProperties.get(e),o=this.constructor._$Eu(e,i);if(o!==void 0&&i.reflect===!0){let n=(i.converter?.toAttribute!==void 0?i.converter:P3).toAttribute(r,i.type);this._$Em=e,n==null?this.removeAttribute(o):this.setAttribute(o,n),this._$Em=null}}_$AK(e,r){let i=this.constructor,o=i._$Eh.get(e);if(o!==void 0&&this._$Em!==o){let n=i.getPropertyOptions(o),s=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:P3;this._$Em=o;let p=s.fromAttribute(r,n.type);this[o]=p??this._$Ej?.get(o)??p,this._$Em=null}}requestUpdate(e,r,i,o=!1,n){if(e!==void 0){let s=this.constructor;if(o===!1&&(n=this[e]),i??=s.getPropertyOptions(e),!((i.hasChanged??w4)(n,r)||i.useDefault&&i.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,i))))return;this.C(e,r,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,r,{useDefault:i,reflect:o,wrapped:n},s){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??r??this[e]),n!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(r=void 0),this._$AL.set(e,r)),o===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(r){Promise.reject(r)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,n]of this._$Ep)this[o]=n;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[o,n]of i){let{wrapped:s}=n,p=this[o];s!==!0||this._$AL.has(o)||p===void 0||this.C(o,void 0,n,p)}}let e=!1,r=this._$AL;try{e=this.shouldUpdate(r),e?(this.willUpdate(r),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(r)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(r)}willUpdate(e){}_$AE(e){this._$EO?.forEach(r=>r.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(r=>this._$ET(r,this[r])),this._$EM()}updated(e){}firstUpdated(e){}};k1.elementStyles=[],k1.shadowRootOptions={mode:"open"},k1[U2("elementProperties")]=new Map,k1[U2("finalized")]=new Map,g8?.({ReactiveElement:k1}),(b5.reactiveElementVersions??=[]).push("2.1.2");var D3=globalThis,k4=a=>a,w5=D3.trustedTypes,P4=w5?w5.createPolicy("lit-html",{createHTML:a=>a}):void 0,$4="$lit$",$1=`lit$${Math.random().toFixed(9).slice(2)}$`,D4="?"+$1,_8=`<${D4}>`,X1=document,Q2=()=>X1.createComment(""),K2=a=>a===null||typeof a!="object"&&typeof a!="function",N3=Array.isArray,O8=a=>N3(a)||typeof a?.[Symbol.iterator]=="function",T3=`[ 	
\f\r]`,G2=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,T4=/-->/g,B4=/>/g,Y1=RegExp(`>|${T3}(?:([^\\s"'>=/]+)(${T3}*=${T3}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),R4=/'/g,E4=/"/g,N4=/^(?:script|style|textarea|title)$/i,z3=a=>(e,...r)=>({_$litType$:a,strings:e,values:r}),d=z3(1),H2=z3(2),uC=z3(3),C2=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),F4=new WeakMap,J1=X1.createTreeWalker(X1,129);function z4(a,e){if(!N3(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return P4!==void 0?P4.createHTML(e):e}var y8=(a,e)=>{let r=a.length-1,i=[],o,n=e===2?"<svg>":e===3?"<math>":"",s=G2;for(let p=0;p<r;p++){let u=a[p],Z,g,f=-1,b=0;for(;b<u.length&&(s.lastIndex=b,g=s.exec(u),g!==null);)b=s.lastIndex,s===G2?g[1]==="!--"?s=T4:g[1]!==void 0?s=B4:g[2]!==void 0?(N4.test(g[2])&&(o=RegExp("</"+g[2],"g")),s=Y1):g[3]!==void 0&&(s=Y1):s===Y1?g[0]===">"?(s=o??G2,f=-1):g[1]===void 0?f=-2:(f=s.lastIndex-g[2].length,Z=g[1],s=g[3]===void 0?Y1:g[3]==='"'?E4:R4):s===E4||s===R4?s=Y1:s===T4||s===B4?s=G2:(s=Y1,o=void 0);let T=s===Y1&&a[p+1].startsWith("/>")?" ":"";n+=s===G2?u+_8:f>=0?(i.push(Z),u.slice(0,f)+$4+u.slice(f)+$1+T):u+$1+(f===-2?p:T)}return[z4(a,n+(a[r]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]},q2=class a{constructor({strings:e,_$litType$:r},i){let o;this.parts=[];let n=0,s=0,p=e.length-1,u=this.parts,[Z,g]=y8(e,r);if(this.el=a.createElement(Z,i),J1.currentNode=this.el.content,r===2||r===3){let f=this.el.content.firstChild;f.replaceWith(...f.childNodes)}for(;(o=J1.nextNode())!==null&&u.length<p;){if(o.nodeType===1){if(o.hasAttributes())for(let f of o.getAttributeNames())if(f.endsWith($4)){let b=g[s++],T=o.getAttribute(f).split($1),W1=/([.?@])?(.*)/.exec(b);u.push({type:1,index:n,name:W1[2],strings:T,ctor:W1[1]==="."?R3:W1[1]==="?"?E3:W1[1]==="@"?F3:m2}),o.removeAttribute(f)}else f.startsWith($1)&&(u.push({type:6,index:n}),o.removeAttribute(f));if(N4.test(o.tagName)){let f=o.textContent.split($1),b=f.length-1;if(b>0){o.textContent=w5?w5.emptyScript:"";for(let T=0;T<b;T++)o.append(f[T],Q2()),J1.nextNode(),u.push({type:2,index:++n});o.append(f[b],Q2())}}}else if(o.nodeType===8)if(o.data===D4)u.push({type:2,index:n});else{let f=-1;for(;(f=o.data.indexOf($1,f+1))!==-1;)u.push({type:7,index:n}),f+=$1.length-1}n++}}static createElement(e,r){let i=X1.createElement("template");return i.innerHTML=e,i}};function p2(a,e,r=a,i){if(e===C2)return e;let o=i!==void 0?r._$Co?.[i]:r._$Cl,n=K2(e)?void 0:e._$litDirective$;return o?.constructor!==n&&(o?._$AO?.(!1),n===void 0?o=void 0:(o=new n(a),o._$AT(a,r,i)),i!==void 0?(r._$Co??=[])[i]=o:r._$Cl=o),o!==void 0&&(e=p2(a,o._$AS(a,e.values),o,i)),e}var B3=class{constructor(e,r){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=r}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:r},parts:i}=this._$AD,o=(e?.creationScope??X1).importNode(r,!0);J1.currentNode=o;let n=J1.nextNode(),s=0,p=0,u=i[0];for(;u!==void 0;){if(s===u.index){let Z;u.type===2?Z=new j2(n,n.nextSibling,this,e):u.type===1?Z=new u.ctor(n,u.name,u.strings,this,e):u.type===6&&(Z=new $3(n,this,e)),this._$AV.push(Z),u=i[++p]}s!==u?.index&&(n=J1.nextNode(),s++)}return J1.currentNode=X1,o}p(e){let r=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,r),r+=i.strings.length-2):i._$AI(e[r])),r++}},j2=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,r,i,o){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=e,this._$AB=r,this._$AM=i,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,r=this._$AM;return r!==void 0&&e?.nodeType===11&&(e=r.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,r=this){e=p2(this,e,r),K2(e)?e===c||e==null||e===""?(this._$AH!==c&&this._$AR(),this._$AH=c):e!==this._$AH&&e!==C2&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):O8(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==c&&K2(this._$AH)?this._$AA.nextSibling.data=e:this.T(X1.createTextNode(e)),this._$AH=e}$(e){let{values:r,_$litType$:i}=e,o=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=q2.createElement(z4(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===o)this._$AH.p(r);else{let n=new B3(o,this),s=n.u(this.options);n.p(r),this.T(s),this._$AH=n}}_$AC(e){let r=F4.get(e.strings);return r===void 0&&F4.set(e.strings,r=new q2(e)),r}k(e){N3(this._$AH)||(this._$AH=[],this._$AR());let r=this._$AH,i,o=0;for(let n of e)o===r.length?r.push(i=new a(this.O(Q2()),this.O(Q2()),this,this.options)):i=r[o],i._$AI(n),o++;o<r.length&&(this._$AR(i&&i._$AB.nextSibling,o),r.length=o)}_$AR(e=this._$AA.nextSibling,r){for(this._$AP?.(!1,!0,r);e!==this._$AB;){let i=k4(e).nextSibling;k4(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},m2=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,r,i,o,n){this.type=1,this._$AH=c,this._$AN=void 0,this.element=e,this.name=r,this._$AM=o,this.options=n,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=c}_$AI(e,r=this,i,o){let n=this.strings,s=!1;if(n===void 0)e=p2(this,e,r,0),s=!K2(e)||e!==this._$AH&&e!==C2,s&&(this._$AH=e);else{let p=e,u,Z;for(e=n[0],u=0;u<n.length-1;u++)Z=p2(this,p[i+u],r,u),Z===C2&&(Z=this._$AH[u]),s||=!K2(Z)||Z!==this._$AH[u],Z===c?e=c:e!==c&&(e+=(Z??"")+n[u+1]),this._$AH[u]=Z}s&&!o&&this.j(e)}j(e){e===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},R3=class extends m2{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===c?void 0:e}},E3=class extends m2{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==c)}},F3=class extends m2{constructor(e,r,i,o,n){super(e,r,i,o,n),this.type=5}_$AI(e,r=this){if((e=p2(this,e,r,0)??c)===C2)return;let i=this._$AH,o=e===c&&i!==c||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,n=e!==c&&(i===c||o);o&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},$3=class{constructor(e,r,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=r,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){p2(this,e)}};var b8=D3.litHtmlPolyfillSupport;b8?.(q2,j2),(D3.litHtmlVersions??=[]).push("3.3.3");var I4=(a,e,r)=>{let i=r?.renderBefore??e,o=i._$litPart$;if(o===void 0){let n=r?.renderBefore??null;i._$litPart$=o=new j2(e.insertBefore(Q2(),n),n,void 0,r??{})}return o._$AI(a),o};var I3=globalThis,I=class extends k1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=I4(r,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return C2}};I._$litElement$=!0,I.finalized=!0,I3.litElementHydrateSupport?.({LitElement:I});var w8=I3.litElementPolyfillSupport;w8?.({LitElement:I});(I3.litElementVersions??=[]).push("4.2.2");var W4="data:font/woff2;base64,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";var U4="data:font/woff2;base64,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";var G4="data:font/woff2;base64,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";var Q4="home-panel-fonts";function K4(){if(document.getElementById(Q4))return;let a=[[500,W4],[600,U4],[700,G4]].map(([r,i])=>`@font-face{font-family:"Rajdhani";font-style:normal;font-display:swap;font-weight:${r};src:url(${i}) format("woff2")}`).join(""),e=document.createElement("style");e.id=Q4,e.textContent=a,document.head.append(e)}function V1(a,e){return a.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:e})}function j4(a,e){return a.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",timeZone:e})}function Y2(a,e){return new Date(a).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:e})}function k5(a,e){return new Date(a).toLocaleDateString("en-GB",{weekday:"short",timeZone:e})}function Y4(a,e){let r=Number(a.toLocaleTimeString("en-GB",{hour:"2-digit",hour12:!1,timeZone:e}));return r<5?"Good night":r<12?"Good morning":r<18?"Good afternoon":"Good evening"}function v2(a,e){let r=new Date(a),i=Math.round((e.getTime()-r.getTime())/1e3);if(!Number.isFinite(i))return"never";if(i<60)return"just now";let o=Math.round(i/60);if(o<60)return`${o} min ago`;let n=Math.round(o/60);if(n<24)return`${n} h ago`;let s=Math.round(n/24);return s<7?`${s} day${s===1?"":"s"} ago`:r.toLocaleDateString("en-GB",{day:"numeric",month:"short"})}function D1(a,e=1){return a===null?"\u2013":`${a.toFixed(e)}\xB0`}function J4(a){return["N","NE","E","SE","S","SW","W","NW"][Math.round((a%360+360)%360/45)%8]??"N"}var B8={"clear-night":"Clear",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunder","lightning-rainy":"Thunderstorms",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Sleet",sunny:"Sunny",windy:"Windy","windy-variant":"Windy"};function V2(a){return a?B8[a]??a:""}var q4=["B","KB","MB","GB","TB","PB"];function u2(a,e=1){if(!Number.isFinite(a)||a<=0)return"0 B";let r=Math.min(q4.length-1,Math.floor(Math.log(a)/Math.log(1024)));return`${(a/1024**r).toFixed(r===0?0:e)} ${q4[r]}`}function c2(a){return`${u2(a)}/s`}function W3(a){if(!Number.isFinite(a)||a<60)return"under a minute";let e=Math.round(a/60),r=Math.floor(e/60),i=Math.floor(r/24);return i>0?`${i} d ${r%24} h`:r>0?`${r} h ${e%60} min`:`${e} min`}function N1(a,e,r){let i=n=>n.toLocaleDateString("en-CA",{timeZone:r}),o=new Date(e);return o.setDate(e.getDate()+1),i(a)===i(e)?"Today":i(a)===i(o)?"Tomorrow":a.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",timeZone:r})}function X4(a,e,r){let i=Math.round((a.getTime()-e.getTime())/6e4);return i<=0?"now":i<60?`in ${i} min`:i<180?`in ${Math.floor(i/60)} h ${i%60} min`:`at ${V1(a,r)}`}var R8={"clear-night":v4,cloudy:b3,exceptional:$2,fog:d4,hail:l4,lightning:p4,"lightning-rainy":m4,partlycloudy:u4,pouring:x4,rainy:h4,snowy:Z4,"snowy-rainy":f4,sunny:S4,windy:I2,"windy-variant":I2};function L2(a){return a&&R8[a]||b3}function h(a,e=22,r){return r?H2`<svg viewBox="0 0 24 24" width=${e} height=${e} role="img" aria-label=${r} fill="currentColor"><path d=${a}></path></svg>`:H2`<svg viewBox="0 0 24 24" width=${e} height=${e} aria-hidden="true" fill="currentColor"><path d=${a}></path></svg>`}var Q=W`
  :host {
    --hp-bg: #04080f;
    --hp-panel: linear-gradient(180deg, rgba(14, 30, 50, 0.92), rgba(7, 16, 28, 0.92));
    --hp-line: rgba(56, 225, 255, 0.22);
    --hp-line-soft: rgba(56, 225, 255, 0.14);
    --hp-text: #e8f6ff;
    --hp-muted: #8fa8c2;
    --hp-cyan: #38e1ff;
    --hp-cyan-soft: #9df1ff;
    --hp-amber: #ffb547;
    --hp-violet: #b78cff;
    --hp-sky: #7dd3fc;
    --hp-green: #3df5a0;
    --hp-red: #ff6b4a;
    --hp-display: "Rajdhani", "Inter", system-ui, sans-serif;
    color: var(--hp-text);
    font-family: "Inter", system-ui, sans-serif;
  }
  * {
    box-sizing: border-box;
  }
  button {
    font: inherit;
    color: inherit;
    cursor: pointer;
  }
  button:focus-visible,
  a:focus-visible {
    outline: 2px solid var(--hp-cyan);
    outline-offset: 2px;
  }
  .panel {
    background: var(--hp-panel);
    border: 1px solid var(--hp-line);
    border-radius: 14px;
    box-shadow: inset 0 0 28px rgba(56, 225, 255, 0.06);
  }
  .heading {
    margin: 0;
    font-family: var(--hp-display);
    font-weight: 600;
    font-size: 17px;
    letter-spacing: 2.5px;
    text-transform: uppercase;
  }
  .label {
    font-size: 11px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: var(--hp-muted);
  }
  .muted {
    color: var(--hp-muted);
  }
  .display {
    font-family: var(--hp-display);
    font-weight: 600;
  }
  .row {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .spacer {
    flex: 1;
  }
  .tile {
    border: 1px solid var(--hp-line-soft);
    border-radius: 10px;
    padding: 8px 12px;
    background: rgba(7, 16, 28, 0.6);
  }
  .glow-cyan {
    box-shadow: 0 0 16px rgba(56, 225, 255, 0.3);
  }
  .empty {
    color: var(--hp-muted);
    font-size: 13px;
  }
  @media (prefers-reduced-motion: reduce) {
    * {
      animation: none !important;
      transition: none !important;
    }
  }
`,e1=W`
  :host {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  p,
  h2,
  h3 {
    margin: 0;
  }
  .card {
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-width: 0;
  }
  .columns {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    align-items: flex-start;
  }
  .columns > * {
    flex: 1 1 340px;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(var(--min, 220px), 1fr));
    gap: 10px;
  }
  .stat {
    font-size: 15px;
    font-weight: 600;
    margin-top: 2px;
  }
  .big {
    font-family: var(--hp-display);
    font-weight: 600;
    font-size: 34px;
    line-height: 1;
  }
  .small {
    font-size: 12px;
  }
  .tiny {
    font-size: 11px;
  }
  .amber {
    color: var(--hp-amber);
  }
  .cyan {
    color: var(--hp-cyan);
  }
  .green {
    color: var(--hp-green);
  }
  .red {
    color: var(--hp-red);
  }
  .violet {
    color: var(--hp-violet);
  }
  .btn {
    min-height: 40px;
    padding: 0 14px;
    border-radius: 10px;
    border: 1px solid rgba(56, 225, 255, 0.35);
    background: rgba(56, 225, 255, 0.06);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    font-size: 13px;
    white-space: nowrap;
  }
  .btn:hover {
    background: rgba(56, 225, 255, 0.14);
  }
  .btn.on {
    border-color: rgba(56, 225, 255, 0.8);
    background: rgba(56, 225, 255, 0.16);
    color: var(--hp-cyan-soft);
    box-shadow: 0 0 14px rgba(56, 225, 255, 0.3);
  }
  .btn.warm {
    border-color: rgba(255, 181, 71, 0.6);
    color: #ffe2b0;
    background: rgba(255, 181, 71, 0.1);
  }
  .btn.danger {
    border-color: rgba(255, 107, 74, 0.6);
    color: #ffc2b4;
    background: rgba(255, 107, 74, 0.1);
  }
  .btn.round {
    width: 40px;
    padding: 0;
  }
  .btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 1px;
    text-transform: uppercase;
    padding: 2px 10px;
    border-radius: 999px;
    border: 1px solid var(--hp-line-soft);
    color: var(--hp-muted);
  }
  .chip.on {
    color: var(--hp-cyan);
    border-color: rgba(56, 225, 255, 0.6);
  }
  .chip.warm {
    color: var(--hp-amber);
    border-color: rgba(255, 181, 71, 0.6);
  }
  .chip.bad {
    color: var(--hp-red);
    border-color: rgba(255, 107, 74, 0.6);
  }
  .chip.good {
    color: var(--hp-green);
    border-color: rgba(61, 245, 160, 0.5);
  }
  .meter {
    height: 6px;
    border-radius: 6px;
    background: rgba(56, 225, 255, 0.12);
    overflow: hidden;
  }
  .meter > div {
    height: 100%;
    border-radius: 6px;
    background: linear-gradient(90deg, #1aa6c9, var(--hp-cyan));
    box-shadow: 0 0 8px rgba(56, 225, 255, 0.6);
  }
  .meter.warm > div {
    background: linear-gradient(90deg, #c77d1a, var(--hp-amber));
    box-shadow: 0 0 8px rgba(255, 181, 71, 0.6);
  }
  .meter.bad > div {
    background: var(--hp-red);
    box-shadow: 0 0 8px rgba(255, 107, 74, 0.6);
  }
  input[type="range"] {
    width: 100%;
    accent-color: var(--hp-amber);
    min-height: 28px;
  }
  .list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 12px;
    border-radius: 10px;
    border: 1px solid var(--hp-line-soft);
    background: rgba(7, 16, 28, 0.6);
    min-width: 0;
  }
  .item .grow {
    flex: 1;
    min-width: 0;
  }
  .ellipsis {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .empty-card {
    padding: 22px;
    color: var(--hp-muted);
    font-size: 14px;
    line-height: 1.6;
  }
  .empty-card b {
    color: var(--hp-text);
  }
  .empty-card ol {
    margin: 8px 0 0;
    padding-left: 20px;
  }
`;var E8=new Set(["unavailable","unknown"]);function _(a,e){return a?.attributes[e]}function N(a){return _(a,"friendly_name")??a.entity_id}function E(a){return a.split(".",1)[0]??""}function F(a){return a!==void 0&&!E8.has(a.state)}function c1(a,e){let r=a.devices[e];return r?.name_by_user||r?.name||"Device"}function P1(a,e){let r=[];for(let i of Object.values(a.entities)){if(i?.device_id!==e)continue;let o=a.states[i.entity_id];o&&r.push(o)}return r.sort((i,o)=>i.entity_id.localeCompare(o.entity_id))}function x2(a,e,r){for(let i of r){let o=a.find(n=>E(n.entity_id)===e&&n.entity_id.endsWith(i));if(o)return o}}function U3(a,e){return Object.keys(a.states).filter(r=>E(r)===e).sort()}function r1(a,e){a.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}function P5(a,e){if(!e||!a.toLowerCase().startsWith(e.toLowerCase()))return a;let r=a.slice(e.length).trim();return r?r.charAt(0).toUpperCase()+r.slice(1):a}var C9=["_operation_state","_machine_state"],F8=new Set(["run","running","active","delayedstart","pause","paused"]),H9=new Set(["off","unknown","unavailable","absent","inactive","none",""]);function G3(a){let e=a.attributes.device_class;return typeof e=="string"?e:void 0}function V9(a){let e=new Set;for(let r of Object.values(a.entities))!r?.device_id||E(r.entity_id)!=="sensor"||C9.some(i=>r.entity_id.endsWith(i))&&e.add(r.device_id);return[...e].map(r=>$8(a,r)).sort((r,i)=>r.name.localeCompare(i.name))}function $8(a,e){let r=P1(a,e),i=r.filter(n=>E(n.entity_id)==="sensor"),o=i.filter(n=>G3(n)==="energy");return{deviceId:e,name:c1(a,e),state:x2(r,"sensor",C9),job:x2(r,"sensor",["_job_state"]),programme:x2(r,"select",["_active_programme","_selected_programme"]),progress:i.find(n=>n.entity_id.includes("progress")),finish:i.find(n=>/finish_time|completion_time/.test(n.entity_id)),door:x2(r,"sensor",["_door"]),temperature:i.find(n=>G3(n)==="temperature"),power:x2(r,"switch",["_power"]),energy:o.find(n=>n.entity_id.endsWith("_energy"))??o[0],powerUse:i.find(n=>G3(n)==="power"),stop:r.find(n=>E(n.entity_id)==="button"&&n.entity_id.includes("stop")),alerts:i.filter(n=>/nearly_empty|aborted|_error|_fault/.test(n.entity_id)&&!H9.has(n.state))}}function L9(a){let e=a.state?.state.toLowerCase()??"",r=a.job?.state.toLowerCase()??"";return F8.has(e)||r!==""&&!H9.has(r)}function e9(a){if(!F(a.progress))return null;let e=Number.parseFloat(a.progress.state);return Number.isFinite(e)?Math.max(0,Math.min(100,e)):null}function t9(a,e){if(!F(a.finish))return null;let r=new Date(a.finish.state);return Number.isFinite(r.getTime())&&r>e?r:null}function r9(a){return Object.values(a.states).filter(e=>e!==void 0&&E(e.entity_id)==="sensor"&&_(e,"device_class")==="energy"&&_(e,"state_class")?.startsWith("total")===!0&&!/_saved$|_difference$|_power_energy$/.test(e.entity_id)).map(e=>e?.entity_id??"").sort()}function i9(a){let e=new Map;for(let[r,i]of Object.entries(a))for(let o of i??[]){let n=Math.max(0,o.change??0),s=e.get(o.start)??{start:new Date(o.start),total:0,bySensor:{}};s.total+=n,s.bySensor[r]=(s.bySensor[r]??0)+n,e.set(o.start,s)}return[...e.values()].sort((r,i)=>r.start.getTime()-i.start.getTime())}function M9(a){let e=new Map;for(let r of a)for(let[i,o]of Object.entries(r.bySensor))e.set(i,(e.get(i)??0)+o);return[...e.entries()].sort((r,i)=>i[1]-r[1])}function K(a,e){customElements.get(a)||customElements.define(a,e)}var o9=7,D8=30*6e4,N8=4e3,Q3=class extends I{static{this.properties={hass:{attribute:!1},config:{attribute:!1},now:{attribute:!1},_energy:{state:!0},_energyError:{state:!0},_confirm:{state:!0}}}constructor(){super(),this.now=new Date,this._energyError=!1}connectedCallback(){super.connectedCallback(),this._loadEnergy(),this._timer=window.setInterval(()=>{this._loadEnergy()},D8)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer),window.clearTimeout(this._confirmTimer)}async _loadEnergy(){if(!this.hass)return;let e=r9(this.hass);if(e.length===0){this._energy=[];return}let r=new Date;r.setHours(0,0,0,0),r.setDate(r.getDate()-(o9-1));try{let i=await this.hass.callWS({type:"recorder/statistics_during_period",start_time:r.toISOString(),period:"day",statistic_ids:e,types:["change"],units:{energy:"kWh"}});this._energy=i9(i),this._energyError=!1}catch(i){console.warn("home-panel: energy statistics",i),this._energyError=!0}}_state(e){return e?this.hass.formatEntityState?.(e)??e.state:"\u2013"}_stop(e){if(this._confirm!==e.entity_id){this._confirm=e.entity_id,window.clearTimeout(this._confirmTimer),this._confirmTimer=window.setTimeout(()=>{this._confirm=void 0},N8);return}this._confirm=void 0,this.hass.callService("button","press",{},{entity_id:e.entity_id})}_toggle(e){this.hass.callService("homeassistant","toggle",{},{entity_id:e.entity_id})}_appliance(e){let r=L9(e),i=e9(e),o=t9(e,this.now),n=this.hass.config.time_zone,s=!F(e.state),p=[];e.door&&p.push(["Door",this._state(e.door)]),F(e.temperature)&&p.push(["Temperature",this._state(e.temperature)]),F(e.powerUse)&&p.push(["Using",this._state(e.powerUse)]),F(e.energy)&&p.push(["Energy to date",this._state(e.energy)]);let u=e.power?.state==="on";return d`<section class="panel card appliance ${r?"running":""}">
      <div class="row">
        <div class="grow">
          <h3 class="name">${e.name}</h3>
          <p class="muted small">${s?"Offline":this._state(e.state)}</p>
        </div>
        <span class="chip ${r?"warm":s?"bad":""}">${r?"Running":s?"Offline":"Idle"}</span>
      </div>
      ${r?d`<div class="run">
            ${F(e.programme)?d`<p class="stat">${this._state(e.programme)}</p>`:c}
            ${i!==null?d`<div class="meter warm"><div style="width:${i}%"></div></div>
                  <p class="small muted">${Math.round(i)} % done</p>`:c}
            ${o?d`<p class="small amber">Finishes ${X4(o,this.now,n)} (${V1(o,n)})</p>`:c}
          </div>`:c}
      ${e.alerts.length?d`<div class="alerts">
            ${e.alerts.map(Z=>d`<span class="chip bad">${h(c5,14)} ${N(Z).replace(e.name,"").trim()}</span>`)}
          </div>`:c}
      ${p.length?d`<div class="facts">
            ${p.map(([Z,g])=>d`<div class="tile"><p class="label">${Z}</p><p class="stat">${g}</p></div>`)}
          </div>`:c}
      <div class="row actions">
        ${e.power?d`<button
              class="btn ${u?"on":""}"
              ?disabled=${!F(e.power)}
              aria-pressed=${u?"true":"false"}
              @click=${()=>e.power&&this._toggle(e.power)}
            >
              ${h(f5,18)} ${u?"On":"Off"}
            </button>`:c}
        ${e.stop&&r?d`<button class="btn danger" @click=${()=>e.stop&&this._stop(e.stop)}>
              ${h(j1,18)} ${this._confirm===e.stop.entity_id?"Tap again to stop":"Stop programme"}
            </button>`:c}
        <span class="spacer"></span>
        ${e.state?d`<button class="btn round" aria-label="More details" @click=${()=>e.state&&r1(this,e.state.entity_id)}>
              ${h(S1,18)}
            </button>`:c}
      </div>
    </section>`}_energyChart(e){let r=Math.max(.1,...e.map(n=>n.total)),i=100/Math.max(1,e.length),o=this.hass.config.time_zone;return d`<div class="chart" role="img" aria-label="Energy use per day">
      <svg viewBox="0 0 100 60" preserveAspectRatio="none">
        ${e.map((n,s)=>{let p=n.total/r*52;return H2`<rect x=${s*i+i*.2} y=${58-p} width=${i*.6} height=${Math.max(p,.5)} rx="1"></rect>`})}
      </svg>
      <div class="days" style="grid-template-columns: repeat(${e.length}, 1fr)">
        ${e.map(n=>d`<div><b>${n.total.toFixed(1)}</b><span class="muted">${k5(n.start.toISOString(),o)}</span></div>`)}
      </div>
    </div>`}_energyCard(){let e=this._energy,r=e?.reduce((o,n)=>o+n.total,0)??0,i=e?M9(e):[];return d`<section class="panel card">
      <div class="row">
        <h2 class="heading">Energy</h2>
        <span class="spacer"></span>
        <span class="label">Last ${o9} days</span>
      </div>
      ${this._energyError?d`<p class="empty">Couldn't load energy history.</p>`:e?e.length===0?d`<p class="empty">No devices report energy use yet.</p>`:d`<p class="row"><span class="amber">${h(Q7,26)}</span><span class="big">${r.toFixed(1)}</span><span class="muted">kWh measured</span></p>
                ${this._energyChart(e)}
                <div class="list">
                  ${i.map(([o,n])=>{let s=this.hass.states[o],p=this.hass.entities[o]?.device_id,u=p?c1(this.hass,p):s?N(s):o;return d`<div class="item"><span class="grow ellipsis">${u}</span><b>${n.toFixed(2)} kWh</b></div>`})}
                </div>
                <p class="muted tiny">Only devices that measure their own use are counted.</p>`:d`<p class="empty">Loading…</p>`}
    </section>`}_othersCard(){let e=Object.values(this.hass.states).filter(s=>s!==void 0&&s.entity_id.includes("_cartridge")),r=Object.values(this.hass.states).find(s=>s!==void 0&&E(s.entity_id)==="sensor"&&/officejet|printer|laserjet|envy|deskjet/.test(s.entity_id)&&_(s,"device_class")==="enum"),i=new Set(this.config.heater_entities),o=Object.values(this.hass.states).filter(s=>s!==void 0&&E(s.entity_id)==="switch"&&!i.has(s.entity_id)&&!this.hass.entities[s.entity_id]?.entity_category&&(_(s,"device_class")==="outlet"||s.entity_id.includes("plug")));if(e.length===0&&o.length===0)return c;let n=s=>s.includes("cyan")?"#38e1ff":s.includes("magenta")?"#ff7eb6":s.includes("yellow")?"#f4e06d":"#c9dcef";return d`<section class="panel card">
      <h2 class="heading">Other devices</h2>
      ${e.length?d`<div class="item printer">
            <span class="cyan">${h(L4,26)}</span>
            <div class="grow">
              <p class="stat">Printer</p>
              <p class="muted small">${r?this._state(r):""}</p>
              <div class="inks">
                ${e.map(s=>{let p=Number.parseFloat(s.state),u=Number.isFinite(p)&&p<=15;return d`<div class="ink" title=${N(s)}>
                    <div class="tank"><div style="height:${Number.isFinite(p)?p:0}%;background:${n(s.entity_id)}"></div></div>
                    <span class="tiny ${u?"red":"muted"}">${Number.isFinite(p)?`${p}%`:"\u2013"}</span>
                  </div>`})}
              </div>
            </div>
          </div>`:c}
      ${o.map(s=>{let p=s.state==="on";return d`<div class="item">
          <span class=${p?"cyan":"muted"}>${h(V4,24)}</span>
          <span class="grow">${N(s)}</span>
          <button class="btn ${p?"on":""}" ?disabled=${!F(s)} aria-pressed=${p?"true":"false"} @click=${()=>this._toggle(s)}>
            ${F(s)?p?"On":"Off":"Offline"}
          </button>
        </div>`})}
    </section>`}render(){let e=V9(this.hass);return d`
      ${e.length?d`<div class="appliances">${e.map(r=>this._appliance(r))}</div>`:d`<section class="panel empty-card">No connected appliances found. Appliances appear here when their integration reports an operation state (Home Connect, SmartThings and similar).</section>`}
      <div class="columns">${this._energyCard()} ${this._othersCard()}</div>
    `}static{this.styles=[Q,e1,W`
      .grow {
        flex: 1;
        min-width: 0;
      }
      .appliances {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        gap: 14px;
        align-items: start;
      }
      .appliance.running {
        border-color: rgba(255, 181, 71, 0.55);
        box-shadow: 0 0 22px rgba(255, 181, 71, 0.16), inset 0 0 28px rgba(255, 181, 71, 0.06);
      }
      .name {
        font-size: 17px;
        font-weight: 600;
      }
      .run {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .alerts {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .facts {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
      }
      .actions {
        flex-wrap: wrap;
      }
      .chart svg {
        width: 100%;
        height: 120px;
        display: block;
      }
      .chart rect {
        fill: var(--hp-amber);
        filter: drop-shadow(0 0 2px #ffb547);
      }
      .days {
        display: grid;
        text-align: center;
        font-size: 11px;
        margin-top: 6px;
      }
      .days div {
        display: flex;
        flex-direction: column;
      }
      .printer {
        align-items: flex-start;
      }
      .inks {
        display: flex;
        gap: 14px;
        margin-top: 8px;
      }
      .ink {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
      }
      .tank {
        width: 18px;
        height: 46px;
        border-radius: 4px;
        border: 1px solid var(--hp-line-soft);
        display: flex;
        align-items: flex-end;
        overflow: hidden;
      }
      .tank div {
        width: 100%;
        box-shadow: 0 0 6px currentColor;
      }
    `]}};K("hp-appliances-view",Q3);function a9(a,e){return a.toLocaleDateString("en-CA",{timeZone:e})}function n9(a){if(a.dateTime)return new Date(a.dateTime);if(a.date){let[e,r,i]=a.date.split("-").map(Number);if(e&&r&&i)return new Date(e,r-1,i)}return null}function A9(a,e){let r=n9(e.start),i=n9(e.end);return!r||!i?null:{calendar:a,summary:e.summary||"Busy",location:e.location||null,start:r,end:i,allDay:e.start.dateTime===void 0}}function s9(a,e,r,i){let o=new Map,n=new Date(e);n.setHours(0,0,0,0);for(let s=0;s<r;s+=1){let p=new Date(n);p.setDate(n.getDate()+s);let u=a9(p,i);o.set(u,{key:u,date:p,events:[]})}for(let s of a){if(s.end<=e)continue;let p=new Date(Math.max(s.start.getTime(),n.getTime())),u=new Date(s.end.getTime()-1);for(let Z=0;p<=u&&Z<r;Z+=1)o.get(a9(p,i))?.events.push(s),p.setDate(p.getDate()+1),p.setHours(0,0,0,0)}for(let s of o.values())s.events.sort((p,u)=>Number(u.allDay)-Number(p.allDay)||p.start.getTime()-u.start.getTime());return[...o.values()]}var K3=14,z8=15*6e4,q3=["#38e1ff","#ffb547","#b78cff","#3df5a0","#ff7eb6","#f4f1a6"],j3=class extends I{constructor(){super();this._key="";this.now=new Date,this._failed=[]}static{this.properties={hass:{attribute:!1},config:{attribute:!1},now:{attribute:!1},_events:{state:!0},_failed:{state:!0}}}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>{this._load()},z8)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer)}willUpdate(r){if(!r.has("config")&&!r.has("hass"))return;let i=this.config.calendar_entities.join(",");this.hass&&i!==this._key&&(this._key=i,this._load())}async _load(){let r=this.config.calendar_entities;if(r.length===0){this._events=[];return}let i=new Date;i.setHours(0,0,0,0);let o=new Date(i);o.setDate(i.getDate()+K3);let n=`start=${encodeURIComponent(i.toISOString())}&end=${encodeURIComponent(o.toISOString())}`,s=[],p=await Promise.all(r.map(async u=>{try{return(await this.hass.callApi("GET",`calendars/${u}?${n}`)).map(g=>A9(u,g)).filter(g=>g!==null)}catch(Z){return console.warn(`home-panel: calendar ${u}`,Z),s.push(u),[]}}));this._events=p.flat(),this._failed=s}_colour(r){let i=this.config.calendar_entities.indexOf(r);return q3[(i<0?0:i)%q3.length]??q3[0]}_calendarName(r){let i=this.hass.states[r];return i?N(i):r}_setup(){return d`<section class="panel empty-card">
      <p class="row"><span class="cyan">${h(D2,26)}</span><b>Connect your iCloud calendar</b></p>
      <ol>
        <li>Create an app-specific password at account.apple.com → Sign-In and Security → App-Specific Passwords.</li>
        <li>In Home Assistant go to Settings → Devices & services → Add integration → <b>CalDAV</b>.</li>
        <li>Use the URL <b>https://caldav.icloud.com</b>, your Apple ID and the app-specific password.</li>
        <li>Open Home Panel's settings (Configure → Entities) and pick the calendars to show.</li>
      </ol>
    </section>`}_event(r,i){let o=this.hass.config.time_zone,n=r.start.toDateString()===i.toDateString(),s=r.allDay?"All day":n?`${V1(r.start,o)} \u2013 ${V1(r.end,o)}`:`Until ${V1(r.end,o)}`,p=!r.allDay&&r.end<this.now;return d`<div class="event ${p?"past":""}" style="--c:${this._colour(r.calendar)}">
      <span class="time small">${s}</span>
      <div class="grow">
        <p class="title">${r.summary}</p>
        ${r.location?d`<p class="muted tiny row">${h(K7,13)} <span class="ellipsis">${r.location}</span></p>`:c}
      </div>
    </div>`}render(){if(this.config.calendar_entities.length===0)return this._setup();let r=this.hass.config.time_zone,o=(this._events?s9(this._events,this.now,K3,r):[]).filter(n=>n.events.length>0);return d`
      <section class="panel card">
        <div class="row">
          <span class="cyan">${h(D2,26)}</span>
          <h2 class="heading">Calendar</h2>
          <span class="spacer"></span>
          ${this.config.calendar_entities.map(n=>d`<span class="chip" style="color:${this._colour(n)};border-color:${this._colour(n)}">${this._calendarName(n)}</span>`)}
        </div>
        ${this._failed.length?d`<p class="small amber">Couldn't load ${this._failed.map(n=>this._calendarName(n)).join(", ")}.</p>`:c}
      </section>
      ${this._events?o.length===0?d`<section class="panel empty-card">Nothing in the next ${K3} days.</section>`:d`<div class="days">
              ${o.map(n=>{let s=N1(n.date,this.now,r);return d`<section class="panel card day ${s==="Today"?"today":""}">
                  <h3 class="heading small-heading">${s}</h3>
                  <div class="list">${n.events.map(p=>this._event(p,n.date))}</div>
                </section>`})}
            </div>`:d`<section class="panel empty-card">Loading…</section>`}
    `}static{this.styles=[Q,e1,W`
      .grow {
        flex: 1;
        min-width: 0;
      }
      .row {
        flex-wrap: wrap;
      }
      .days {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        gap: 14px;
        align-items: start;
      }
      .day.today {
        border-color: rgba(56, 225, 255, 0.6);
        box-shadow: 0 0 22px rgba(56, 225, 255, 0.18);
      }
      .small-heading {
        font-size: 15px;
      }
      .event {
        display: flex;
        gap: 12px;
        padding: 10px 12px;
        border-radius: 10px;
        border: 1px solid var(--hp-line-soft);
        border-left: 3px solid var(--c);
        background: rgba(7, 16, 28, 0.6);
      }
      .event.past {
        opacity: 0.5;
      }
      .time {
        width: 96px;
        flex: none;
        color: var(--c);
      }
      .title {
        font-weight: 600;
        font-size: 14px;
      }
    `]}};K("hp-calendar-view",j3);var I8=new Set(["cleaning","paused","returning","docked","idle","error"]),W8={cleaning:"Cleaning",paused:"Paused",returning:"Heading home",docked:"On the dock",idle:"Stopped",error:"Needs help",offline:"Offline"};function d9(a){return W8[a]}function U8(a){return F(a)?I8.has(a.state)?a.state:"idle":"offline"}function G8(a,e){let r=P5(N(a),e);return r.replace(/^clean\s+/i,"").trim()||r}function Y3(a){return a?.state==="on"}function h2(a,e,r){return a.find(i=>E(i.entity_id)===e&&i.entity_id.endsWith(r))}function Q8(a,e){let r=a.entities[e.entity_id]?.device_id,i=r?P1(a,r):[],o=r?c1(a,r):N(e),n=_(e,"error_text"),s=_(e,"error_code"),p=i.find(f=>E(f.entity_id)==="sensor"&&_(f,"device_class")==="battery"),u=_(e,"battery_level")??(F(p)?Number(p.state):void 0),Z=h2(i,"sensor","_wifi_signal")??h2(i,"sensor","_rssi"),g=i.filter(f=>E(f.entity_id)==="button"&&/_clean_/.test(f.entity_id)).map(f=>({name:G8(f,o),button:f.entity_id})).sort((f,b)=>f.name.localeCompare(b.name));return{entity:e,name:o,activity:U8(e),battery:Number.isFinite(u)?u:void 0,charging:_(e,"is_charging")??Y3(h2(i,"binary_sensor","_charging")),emptyingBin:_(e,"is_evacuating")??Y3(h2(i,"binary_sensor","_emptying_bin")),error:s&&n&&n!=="No error"?n:void 0,warning:Y3(h2(i,"binary_sensor","_warning")),fanSpeed:_(e,"fan_speed"),fanSpeeds:_(e,"fan_speed_list")??[],cleanMode:h2(i,"select","_clean_mode"),rooms:g,floorPlan:i.find(f=>E(f.entity_id)==="image"),wifi:F(Z)?Number(Z.state):void 0}}function l9(a){return Object.values(a.states).filter(e=>e!==void 0&&E(e.entity_id)==="vacuum").sort((e,r)=>e.entity_id.localeCompare(r.entity_id)).map(e=>Q8(a,e))}function p9(a){return a>=-55?"Strong":a>=-67?"Good":a>=-75?"Fair":"Weak"}var K8={eco:"Eco",normal:"Normal",max:"Max"};function q8(a){return K8[a]??a.charAt(0).toUpperCase()+a.slice(1)}var J3=class extends I{static{this.properties={hass:{attribute:!1},_sent:{state:!0}}}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._sentTimer)}_vacuum(e,r,i={}){this.hass.callService("vacuum",r,i,{entity_id:e.entity.entity_id})}_room(e){this.hass.callService("button","press",{},{entity_id:e}),this._sent=e,window.clearTimeout(this._sentTimer),this._sentTimer=window.setTimeout(()=>{this._sent=void 0},4e3)}_controls(e){let r=e.activity!=="offline",i=e.activity==="cleaning"||e.activity==="returning",o=e.activity==="paused";return d`<div class="controls">
      ${i?d`<button class="btn warm" @click=${()=>this._vacuum(e,"pause")}>${h(l2,20)} Pause</button>`:d`<button class="btn on" ?disabled=${!r} @click=${()=>this._vacuum(e,"start")}>
            ${h(F1,20)} ${o?"Resume":"Clean everywhere"}
          </button>`}
      ${i||o?d`<button class="btn" @click=${()=>this._vacuum(e,"stop")}>${h(j1,20)} Stop</button>`:c}
      <button
        class="btn"
        ?disabled=${!r||e.activity==="docked"||e.activity==="returning"}
        @click=${()=>this._vacuum(e,"return_to_base")}
      >
        ${h(W7,20)} Dock
      </button>
      <button class="btn" ?disabled=${!r} @click=${()=>this._vacuum(e,"locate")}>
        ${h(q7,20)} Find
      </button>
    </div>`}_settings(e){let r=e.activity!=="offline",i=e.cleanMode,o=i?_(i,"options")??[]:[];return d`
      ${e.fanSpeeds.length?d`<div class="setting">
            <p class="label">Suction</p>
            <div class="chips">
              ${e.fanSpeeds.map(n=>d`<button
                  class="chip ${n===e.fanSpeed?"on":""}"
                  aria-pressed=${n===e.fanSpeed?"true":"false"}
                  ?disabled=${!r}
                  @click=${()=>this._vacuum(e,"set_fan_speed",{fan_speed:n})}
                >
                  ${q8(n)}
                </button>`)}
            </div>
          </div>`:c}
      ${i&&o.length?d`<div class="setting">
            <p class="label">Room cleans</p>
            <div class="chips">
              ${o.map(n=>d`<button
                  class="chip ${n===i.state?"on":""}"
                  aria-pressed=${n===i.state?"true":"false"}
                  ?disabled=${!F(i)}
                  @click=${()=>{this.hass.callService("select","select_option",{option:n},{entity_id:i.entity_id})}}
                >
                  ${n==="Matrix"?"Matrix (two passes)":n==="Normal"?"Single pass":n}
                </button>`)}
            </div>
          </div>`:c}
    `}_status(e){let r=e.battery,i=r!==void 0&&r<=20;return d`<section class="panel card main ${e.activity}">
      <div class="row">
        <h2 class="heading">${e.name}</h2>
        <span class="spacer"></span>
        <button class="btn round" aria-label="More options" @click=${()=>r1(this,e.entity.entity_id)}>
          ${h(S1,18)}
        </button>
      </div>
      <div class="hero">
        <span class="robot">${h(z2,64)}</span>
        <div>
          <p class="display state">${d9(e.activity)}</p>
          <p class="muted small">
            ${e.emptyingBin?"Emptying its bin":e.charging?"Charging":e.activity==="docked"?"Ready to go":""}
          </p>
        </div>
      </div>
      ${e.error?d`<p class="chip bad alert">${h($2,16)} ${e.error}</p>`:e.warning?d`<p class="chip warm alert">${h($2,16)} Check the vacuum in the Shark app</p>`:c}
      <div class="facts">
        <div class="tile">
          <p class="label">${h(e.charging?E7:d2,14)} Battery</p>
          <p class="stat">${r!==void 0?`${r}%`:"\u2013"}</p>
          ${r!==void 0?d`<div class="meter ${i?"bad":""}"><div style="width:${Math.max(0,Math.min(100,r))}%"></div></div>`:c}
        </div>
        <div class="tile">
          <p class="label">${h(g4,14)} Wi-Fi</p>
          <p class="stat">${e.wifi!==void 0?p9(e.wifi):"\u2013"}</p>
          ${e.wifi!==void 0?d`<p class="muted tiny">${e.wifi} dBm</p>`:c}
        </div>
        <div class="tile">
          <p class="label">${h(o4,14)} Bin</p>
          <p class="stat">${e.emptyingBin?"Emptying":"OK"}</p>
        </div>
      </div>
      ${this._controls(e)} ${this._settings(e)}
    </section>`}_rooms(e){let r=e.activity!=="offline";return d`<section class="panel card">
      <div class="row"><h2 class="heading">Rooms</h2></div>
      ${e.rooms.length===0?d`<p class="empty">No rooms yet. Draw them on the map in the SharkClean app.</p>`:d`<div class="rooms">
            ${e.rooms.map(i=>d`<button class="room" ?disabled=${!r} @click=${()=>this._room(i.button)}>
                <b>${i.name}</b>
                <span class="muted tiny">${this._sent===i.button?"Sent":"Tap to clean"}</span>
              </button>`)}
          </div>`}
      ${e.rooms.length===1?d`<p class="muted tiny">The map is one big room. Split it in the SharkClean app to clean rooms on their own.</p>`:c}
    </section>`}_plan(e){let r=e.floorPlan,i=r?_(r,"entity_picture"):void 0;return!r||!i||!F(r)?c:d`<section class="panel card">
      <div class="row"><h2 class="heading">Floor plan</h2></div>
      <button class="plan" aria-label="Open the floor plan" @click=${()=>r1(this,r.entity_id)}>
        <img src=${this.hass.hassUrl(i)} alt=${`${e.name} floor plan`} />
      </button>
    </section>`}render(){let e=l9(this.hass);return e.length===0?d`<section class="panel card empty-card">
        ${h(z2,40)}
        <p>No robot vacuums yet.</p>
        <p class="muted small">Add your vacuum's integration to Home Assistant and it will show up here.</p>
      </section>`:d`${e.map(r=>d`<div class="columns">
        ${this._status(r)}
        <div class="stack">${this._rooms(r)} ${this._plan(r)}</div>
      </div>`)}`}static{this.styles=[Q,e1,W`
      :host {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .columns > .main {
        flex: 3 1 480px;
      }
      .columns > .stack {
        flex: 2 1 320px;
      }
      .stack {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .hero {
        display: flex;
        align-items: center;
        gap: 18px;
        padding: 6px 0;
      }
      .robot {
        width: 96px;
        height: 96px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        flex: none;
        color: var(--hp-muted);
        border: 2px solid var(--hp-line);
        background: radial-gradient(circle, rgba(56, 225, 255, 0.08), transparent 70%);
      }
      .cleaning .robot,
      .returning .robot {
        color: var(--hp-cyan);
        border-color: var(--hp-cyan);
        box-shadow: 0 0 24px rgba(56, 225, 255, 0.45);
        animation: spin 6s linear infinite;
      }
      .docked .robot {
        color: var(--hp-green);
        border-color: rgba(61, 245, 160, 0.6);
      }
      .paused .robot {
        color: var(--hp-amber);
        border-color: rgba(255, 181, 71, 0.6);
      }
      .error .robot {
        color: var(--hp-red);
        border-color: rgba(255, 107, 74, 0.7);
        box-shadow: 0 0 20px rgba(255, 107, 74, 0.35);
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .robot {
          animation: none !important;
        }
      }
      .state {
        font-size: 30px;
        margin: 0;
      }
      .alert {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        align-self: flex-start;
      }
      .facts {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
      }
      .facts .label {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .controls {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .controls .btn {
        min-height: 48px;
        padding: 0 18px;
      }
      .setting {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .chips {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .chips .chip {
        cursor: pointer;
        padding: 8px 16px;
        font-size: 13px;
        font-family: inherit;
        color: var(--hp-muted);
        background: rgba(56, 225, 255, 0.04);
      }
      .chips .chip.on {
        color: var(--hp-cyan);
        background: rgba(56, 225, 255, 0.12);
        box-shadow: 0 0 12px rgba(56, 225, 255, 0.3);
      }
      .chips .chip[disabled] {
        opacity: 0.5;
        cursor: default;
      }
      .rooms {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
        gap: 8px;
      }
      .room {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 4px;
        padding: 14px;
        border-radius: 12px;
        border: 1px solid var(--hp-line);
        background: rgba(56, 225, 255, 0.04);
        color: inherit;
        font: inherit;
        cursor: pointer;
        text-align: left;
      }
      .room:hover:not([disabled]) {
        border-color: rgba(56, 225, 255, 0.6);
      }
      .room[disabled] {
        opacity: 0.5;
        cursor: default;
      }
      .plan {
        padding: 0;
        border: 1px solid var(--hp-line);
        border-radius: 12px;
        overflow: hidden;
        background: #f4f6f8;
        cursor: zoom-in;
      }
      .plan img {
        display: block;
        width: 100%;
        max-height: 360px;
        object-fit: contain;
      }
      @media (max-width: 520px) {
        .facts {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        .hero .robot {
          width: 72px;
          height: 72px;
        }
      }
    `]}};K("hp-cleaning-view",J3);function m9(a){let e=[];for(let r of a){let i=Number.parseFloat(r.s);Number.isFinite(i)&&e.push({time:r.lu*1e3,value:i})}return e}function v9(a,e,r){let i=[...a].sort((p,u)=>p.time-u.time),o=[],n=0,s=null;for(let p=0;p<r;p+=1){let u=e+p*36e5,Z=u+36e5;for(;n<i.length&&(i[n]?.time??1/0)<u;)s=i[n]?.value??s,n+=1;let g=[];for(;n<i.length&&(i[n]?.time??1/0)<Z;){let f=i[n]?.value;f!==void 0&&g.push(f),n+=1}g.length>0?(o.push(g.reduce((f,b)=>f+b,0)/g.length),s=g[g.length-1]??s):o.push(s)}return o}function X3(a,e=.5){let r=a.flat().filter(n=>n!==null);if(r.length===0)return null;let i=Math.floor(Math.min(...r)-e),o=Math.ceil(Math.max(...r)+e);return[i,o===i?i+1:o]}function T5(a,e,r,[i,o]){let n=a.length>1?e/(a.length-1):0,s="",p=!1;return a.forEach((u,Z)=>{if(u===null){p=!1;return}let g=Z*n,f=r-(u-i)/(o-i)*r;s+=`${p?"L":"M"}${g.toFixed(1)},${f.toFixed(1)} `,p=!0}),s.trim()}function u9(a,e,r){if(!a)return"";let i=a.slice(1,a.indexOf(","));return`${a} L${e},${r} L${i},${r} Z`}function C0(a){for(let e=a.length-1;e>=0;e-=1){let r=a[e];if(r!=null)return r}return null}function B5(a){if(!a)return null;let e=Number.parseFloat(a.state);return Number.isFinite(e)?e:null}function R5(a){return Array.isArray(a.attributes.entity_id)}function J2(a,e){let r=a.entities[e];return r?r.area_id?r.area_id:r.device_id?a.devices[r.device_id]?.area_id??null:null:null}function E5(a){let e=new Map;for(let i of Object.keys(a.states)){if(!i.startsWith("light."))continue;let o=a.entities[i];if(!o||o.hidden||o.entity_category)continue;let n=J2(a,i);n&&e.set(n,[...e.get(n)??[],i])}let r=[];for(let i of Object.values(a.areas)){if(!i)continue;let o=(e.get(i.area_id)??[]).sort(),n=i.temperature_entity_id?B5(a.states[i.temperature_entity_id]):null,s=i.humidity_entity_id?B5(a.states[i.humidity_entity_id]):null;if(o.length===0&&i.temperature_entity_id==null)continue;let p=i.floor_id?a.floors[i.floor_id]:void 0,u=o.filter(Z=>{let g=a.states[Z];return g?.state==="on"&&!R5(g)}).length;r.push({id:i.area_id,name:i.name,floor:p?.name??null,floorLevel:p?.level??Number.MAX_SAFE_INTEGER,temperature:n,humidity:s,lights:o,lightsOn:u})}return r.sort((i,o)=>i.floorLevel-o.floorLevel||i.name.localeCompare(o.name))}function H0(a){return Object.values(a.states).filter(e=>e!==void 0&&e.entity_id.startsWith("light.")&&e.state==="on"&&!R5(e)).length}function V0(a,e){return e.lights.some(r=>a.states[r]?.state==="on")}function z1(a){let e=a.filter(r=>r!==null);return e.length===0?null:e.reduce((r,i)=>r+i,0)/e.length}function Z2(a){if(!a)return!1;if(a.entity_id.startsWith("climate.")){if(a.state==="off"||a.state==="unavailable")return!1;let e=a.attributes.hvac_action;return typeof e=="string"?e==="heating":a.state==="heat"}return a.state==="on"}var c9=24,j8=10*6e4,x9=["#ffb547","#38e1ff","#b78cff","#3df5a0","#ff7eb6","#f4f1a6"],T1=600,X2=150,F5=60,L0=class extends I{constructor(){super();this._key="";this.lines=[],this.outdoor=null,this._indoor=[],this._outside=[],this._start=0,this._error=!1}static{this.properties={hass:{attribute:!1},lines:{attribute:!1},outdoor:{attribute:!1},_indoor:{state:!0},_outside:{state:!0},_start:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>{this._load()},j8)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer)}willUpdate(r){if(!r.has("lines")&&!r.has("outdoor")&&!r.has("hass"))return;let i=[...this.lines.map(o=>o.entityId),this.outdoor].join(",");this.hass&&i!==this._key&&(this._key=i,this._load())}async _load(){let r=this.hass;if(!r)return;let i=this.lines.map(s=>s.entityId);if(this.outdoor&&i.push(this.outdoor),i.length===0)return;let o=new Date;o.setMinutes(0,0,0),o.setHours(o.getHours()+1);let n=new Date(o.getTime()-c9*36e5);try{let s=await r.callWS({type:"history/history_during_period",start_time:n.toISOString(),end_time:new Date().toISOString(),entity_ids:i,minimal_response:!0,no_attributes:!0,significant_changes_only:!1}),p=u=>v9(m9(s[u]??[]),n.getTime(),c9);this._indoor=this.lines.map((u,Z)=>({...u,colour:x9[Z%x9.length]??"#38e1ff",series:p(u.entityId)})),this._outside=this.outdoor?p(this.outdoor):[],this._start=n.getTime(),this._error=!1}catch(s){this._error=!0,console.warn("home-panel: history",s)}}_hourLabels(){if(!this._start)return[];let r=this.hass?.config.time_zone;return[0,6,12,18].map(i=>new Date(this._start+i*36e5).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:r}))}_gap(){let r=z1(this._indoor.map(n=>C0(n.series))),i=C0(this._outside);if(r===null||i===null)return null;let o=r-i;return`Indoors is ${Math.abs(o).toFixed(1)}\xB0 ${o>=0?"warmer":"cooler"} than outside`}render(){if(this._error)return d`<p class="empty">Temperature history is unavailable.</p>`;let r=X3(this._indoor.map(n=>n.series),.3),i=X3([this._outside],.3),o=this._gap();return d`
      <div class="legend">
        ${this._indoor.map(n=>d`<span><i style="background:${n.colour}"></i>${n.name}</span>`)}
        ${this.outdoor?d`<span><i class="dashed"></i>Outside</span>`:c}
      </div>
      ${r?d`<p class="scale">Indoor · ${r[0]}–${r[1]} °C</p>
            <svg
              viewBox="0 0 ${T1} ${X2}"
              preserveAspectRatio="none"
              class="indoor"
              role="img"
              aria-label="Indoor temperatures over the last 24 hours"
            >
              <g class="grid">
                <path d="M0 ${X2/4}H${T1}M0 ${X2/2}H${T1}M0 ${X2*3/4}H${T1}"></path>
              </g>
              ${this._indoor.map((n,s)=>H2`<path
                  d=${T5(n.series,T1,X2,r)}
                  fill="none"
                  stroke=${n.colour}
                  stroke-width=${s===0?2.4:2}
                  vector-effect="non-scaling-stroke"
                  class=${s===0?"lead":""}
                ></path>`)}
            </svg>`:d`<p class="empty">Waiting for temperature readings…</p>`}
      ${this.outdoor?d`<div class="scale row">
              <span>Outside${i?` \xB7 ${i[0]}\u2013${i[1]} \xB0C`:""}</span>
              <span class="spacer"></span>
              ${o?d`<span>${o}</span>`:c}
            </div>
            ${i?d`<svg
                  viewBox="0 0 ${T1} ${F5}"
                  preserveAspectRatio="none"
                  class="outdoor"
                  role="img"
                  aria-label="Outside temperature over the last 24 hours"
                >
                  <defs>
                    <linearGradient id="outside-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stop-color="#7dd3fc" stop-opacity="0.28"></stop>
                      <stop offset="1" stop-color="#7dd3fc" stop-opacity="0"></stop>
                    </linearGradient>
                  </defs>
                  <path
                    d=${u9(T5(this._outside,T1,F5,i),T1,F5)}
                    fill="url(#outside-fill)"
                  ></path>
                  <path
                    d=${T5(this._outside,T1,F5,i)}
                    fill="none"
                    stroke="#7dd3fc"
                    stroke-width="2"
                    stroke-dasharray="5 4"
                    vector-effect="non-scaling-stroke"
                  ></path>
                </svg>`:d`<p class="empty">Outside history starts building once the sensor has readings.</p>`}`:c}
      <div class="hours">
        ${this._hourLabels().map(n=>d`<span>${n}</span>`)}<span>Now</span>
      </div>
    `}static{this.styles=[Q,W`
      :host {
        display: block;
      }
      .legend {
        display: flex;
        flex-wrap: wrap;
        gap: 4px 12px;
        font-size: 11px;
        color: var(--hp-muted);
        margin-bottom: 6px;
      }
      .legend i {
        display: inline-block;
        width: 14px;
        height: 3px;
        border-radius: 2px;
        margin-right: 5px;
        vertical-align: middle;
      }
      .legend i.dashed {
        background: repeating-linear-gradient(90deg, #7dd3fc 0 4px, transparent 4px 7px);
      }
      .scale {
        margin: 4px 0 2px;
        font-size: 10px;
        color: var(--hp-muted);
      }
      svg {
        display: block;
        width: 100%;
      }
      svg.indoor {
        height: 130px;
      }
      svg.outdoor {
        height: 52px;
      }
      .grid path {
        stroke: rgba(56, 225, 255, 0.08);
      }
      .lead {
        filter: drop-shadow(0 0 4px #ffb547);
      }
      .hours {
        display: flex;
        justify-content: space-between;
        font-size: 10px;
        color: var(--hp-muted);
        margin-top: 2px;
      }
    `]}};K("hp-temperature-chart",L0);function Y8(a){return a===null?{label:"No sensor",tone:""}:a<16?{label:"Cold",tone:"cold"}:a<18?{label:"Chilly",tone:"cold"}:a<23?{label:"Comfortable",tone:"good"}:a<25?{label:"Warm",tone:"warm"}:{label:"Hot",tone:"hot"}}function J8(a){return a===null?"":a<35?"Dry":a>60?"Humid":"Good"}var e0=class extends I{static{this.properties={hass:{attribute:!1},config:{attribute:!1},now:{attribute:!1}}}constructor(){super(),this.now=new Date}_heaters(){let e=new Set(this.config.heater_entities);for(let r of Object.keys(this.hass.states))E(r)==="climate"&&e.add(r);return[...e].map(r=>this.hass.states[r]).filter(r=>r!==void 0)}_setTarget(e,r){let i=_(e,"temperature");if(i===void 0)return;let o=_(e,"min_temp")??5,n=_(e,"max_temp")??35,s=Math.min(n,Math.max(o,Math.round((i+r)*10)/10));this.hass.callService("climate","set_temperature",{temperature:s},{entity_id:e.entity_id})}_togglePower(e){if(E(e.entity_id)!=="climate"){this.hass.callService("homeassistant","toggle",{},{entity_id:e.entity_id});return}let r=_(e,"hvac_modes")??[],i=e.state==="off"?r.find(o=>o==="heat")??r.find(o=>o!=="off"):"off";i&&this.hass.callService("climate","set_hvac_mode",{hvac_mode:i},{entity_id:e.entity_id})}_autoOff(e){let r=this.hass.entities[e.entity_id]?.device_id;if(!r)return null;let i=P1(this.hass,r),o=i.find(p=>p.entity_id.endsWith("_auto_off_at"));if(F(o)){let p=new Date(o.state);if(Number.isFinite(p.getTime())&&p>this.now)return`Turns off at ${V1(p,this.hass.config.time_zone)}`}let n=i.find(p=>p.entity_id.endsWith("_auto_off_enabled")),s=i.find(p=>p.entity_id.endsWith("_turn_off_in"));return n?.state==="on"&&F(s)?`Auto-off after ${s.state} min`:null}_summary(e,r){let i=z1(e.map(p=>p.temperature)),o=z1(e.map(p=>p.humidity)),n=this.config.outdoor_temperature_entity?B5(this.hass.states[this.config.outdoor_temperature_entity]):null,s=r.filter(Z2);return d`<section class="panel card">
      <h2 class="heading">Climate</h2>
      <div class="facts">
        <div class="tile"><p class="label">Indoors</p><p class="big cyan">${D1(i)}</p></div>
        <div class="tile"><p class="label">Outside</p><p class="big">${D1(n)}</p></div>
        <div class="tile">
          <p class="label">Humidity</p>
          <p class="big">${o===null?"\u2013":`${Math.round(o)}%`}</p>
          <p class="muted tiny">${J8(o)}</p>
        </div>
        <div class="tile ${s.length?"hot-tile":""}">
          <p class="label">Heating</p>
          <p class="big ${s.length?"red":""}">${s.length?"On":"Off"}</p>
          <p class="muted tiny">${s.length?s.map(N).join(" \xB7 "):"All heaters idle"}</p>
        </div>
      </div>
    </section>`}_heater(e){let r=E(e.entity_id)==="climate",i=e.state==="unavailable",o=r?e.state!=="off"&&!i:e.state==="on",n=Z2(e),s=_(e,"current_temperature"),p=_(e,"temperature"),u=_(e,"target_temp_step")??.5,Z=r?null:this._autoOff(e);return d`<div class="heater ${n?"heating":o?"on":""}">
      <div class="row">
        <span class="flame">${h(S3,26)}</span>
        <div class="grow">
          <p class="hname">${N(e)}</p>
          <p class="muted tiny">
            ${i?"Offline":n?"Heating":o?"On \xB7 idle":"Off"}${s!==void 0?` \xB7 room ${s}\xB0`:""}
          </p>
        </div>
        <button class="btn round" aria-label="More options" @click=${()=>r1(this,e.entity_id)}>
          ${h(S1,18)}
        </button>
        <button
          class="btn round ${o?"on":""}"
          ?disabled=${i}
          aria-pressed=${o?"true":"false"}
          aria-label=${`${N(e)} ${o?"off":"on"}`}
          @click=${()=>this._togglePower(e)}
        >
          ${h(f5,20)}
        </button>
      </div>
      ${r&&p!==void 0?d`<div class="target">
            <button class="btn round" ?disabled=${!o} aria-label="Lower target" @click=${()=>this._setTarget(e,-u)}>
              ${h(Y7,18)}
            </button>
            <div class="tvalue">
              <p class="label">Target</p>
              <p class="big ${o?"amber":"muted"}">${p}°</p>
            </div>
            <button class="btn round" ?disabled=${!o} aria-label="Raise target" @click=${()=>this._setTarget(e,u)}>
              ${h(H4,18)}
            </button>
          </div>`:c}
      ${Z?d`<p class="small amber">${Z}</p>`:c}
    </div>`}_rooms(e,r){let i=o=>r.find(n=>J2(this.hass,n.entity_id)===o&&Z2(n));return d`<section class="panel card">
      <h2 class="heading">Rooms</h2>
      <div class="grid" style="--min: 170px">
        ${e.filter(o=>o.temperature!==null||o.humidity!==null).map(o=>{let n=Y8(o.temperature),s=i(o.id);return d`<div class="tile rtile ${n.tone}">
              <div class="row">
                <b class="grow">${o.name}</b>
                ${s?d`<span class="red" title="Heating">${h(S3,16)}</span>`:c}
              </div>
              <p class="big">${h(S5,20)}${D1(o.temperature)}</p>
              <p class="muted small">
                ${o.humidity!==null?d`${h(g5,14)} ${Math.round(o.humidity)} % · `:c}<span class="tone">${n.label}</span>
              </p>
            </div>`})}
      </div>
    </section>`}render(){let e=E5(this.hass),r=this._heaters(),i=e.filter(o=>o.temperature!==null).map(o=>({entityId:this.hass.areas[o.id]?.temperature_entity_id??"",name:o.name}));return d`
      ${this._summary(e,r)}
      <div class="columns">
        <section class="panel card chart">
          <h2 class="heading">Last 24 hours</h2>
          <hp-temperature-chart .hass=${this.hass} .lines=${i} .outdoor=${this.config.outdoor_temperature_entity}></hp-temperature-chart>
        </section>
        <section class="panel card">
          <h2 class="heading">Heaters</h2>
          ${r.length?d`<div class="list">${r.map(o=>this._heater(o))}</div>`:d`<p class="empty">Choose heaters in the integration's settings.</p>`}
        </section>
      </div>
      ${this._rooms(e,r)}
    `}static{this.styles=[Q,e1,W`
      .grow {
        flex: 1;
        min-width: 0;
      }
      .facts {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 10px;
      }
      .facts .tile {
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 12px 14px;
      }
      .hot-tile {
        border-color: rgba(255, 107, 74, 0.5);
        box-shadow: 0 0 16px rgba(255, 107, 74, 0.2);
      }
      .columns > .chart {
        flex: 2 1 520px;
      }
      .heater {
        border: 1px solid var(--hp-line-soft);
        border-radius: 12px;
        padding: 12px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        background: rgba(7, 16, 28, 0.6);
      }
      .heater.on {
        border-color: rgba(56, 225, 255, 0.45);
      }
      .heater.heating {
        border-color: rgba(255, 107, 74, 0.6);
        box-shadow: 0 0 18px rgba(255, 107, 74, 0.2);
      }
      .flame {
        color: var(--hp-muted);
      }
      .heater.heating .flame {
        color: var(--hp-red);
        filter: drop-shadow(0 0 8px #ff6b4a);
      }
      .hname {
        font-weight: 600;
        font-size: 14px;
      }
      .target {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 18px;
      }
      .tvalue {
        text-align: center;
        min-width: 90px;
      }
      .rtile {
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 12px;
      }
      .rtile .big {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        font-size: 28px;
      }
      .rtile.good .tone {
        color: var(--hp-green);
      }
      .rtile.cold .tone {
        color: var(--hp-sky);
      }
      .rtile.warm .tone {
        color: var(--hp-amber);
      }
      .rtile.hot .tone {
        color: var(--hp-red);
      }
    `]}};K("hp-climate-view",e0);function h9(a){let e=new Map,r=n=>{let s=a.areas[n];if(!s)return;let p=e.get(n);return p||(p={id:n,name:s.name,bulbs:[]},e.set(n,p)),p};for(let n of Object.values(a.states)){if(!n)continue;let s=E(n.entity_id);if(s!=="light"&&s!=="select")continue;let p=a.entities[n.entity_id];if(!p||p.hidden||p.entity_category)continue;let u=J2(a,n.entity_id);if(!u)continue;if(s==="select"){if(n.entity_id.endsWith("_scene")){let g=r(u);g&&(g.scene=n)}continue}let Z=r(u);Z&&(R5(n)?Z.group=n:Z.bulbs.push(n))}let i=new Map;for(let n of e.values()){if(n.bulbs.length===0&&!n.group)continue;n.bulbs.sort((Z,g)=>Z.entity_id.localeCompare(g.entity_id));let s=a.areas[n.id]?.floor_id??null,p=s?a.floors[s]:void 0,u=i.get(s);u||(u={id:s,name:p?.name??"Other",level:p?.level??Number.MAX_SAFE_INTEGER,rooms:[]},i.set(s,u)),u.rooms.push(n)}let o=[...i.values()].sort((n,s)=>n.level-s.level);for(let n of o)n.rooms.sort((s,p)=>s.name.localeCompare(p.name));return o}function Z9(a){if(a.state!=="on")return 0;let e=_(a,"brightness");return e===void 0?100:Math.round(e/255*100)}function f9(a){return(_(a,"supported_color_modes")??[]).some(r=>r!=="onoff")}function S9(a){let e=_(a,"rgb_color");return a.state!=="on"?"transparent":e&&e.length===3?`rgb(${e.join(",")})`:"#ffb547"}function t0(a){return a.bulbs.some(e=>e.state==="on")||a.group?.state==="on"}var r0=class extends I{static{this.properties={hass:{attribute:!1}}}_setAreas(e,r){e.length!==0&&this.hass.callService("light",r?"turn_on":"turn_off",{},{area_id:e})}_toggle(e){this.hass.callService("light","toggle",{},{entity_id:e.entity_id})}_brightness(e,r){let i=Number(r.target.value);if(i<=0){this.hass.callService("light","turn_off",{},{entity_id:e.entity_id});return}this.hass.callService("light","turn_on",{brightness_pct:i},{entity_id:e.entity_id})}_scene(e,r){this.hass.callService("select","select_option",{option:r},{entity_id:e.entity_id})}_bulb(e,r){let i=r.state==="on",o=r.state==="unavailable",n=Z9(r);return d`<div class="bulb ${i?"on":""}" style="--glow:${S9(r)}">
      <button
        class="bulb-btn"
        ?disabled=${o}
        aria-pressed=${i?"true":"false"}
        aria-label=${`${N(r)} ${i?"on":"off"}`}
        @click=${()=>this._toggle(r)}
      >
        ${h(i?O3:o?_3:N2,22)}
      </button>
      <div class="grow">
        <div class="row between">
          <span class="ellipsis">${P5(N(r),e.name)}</span>
          <span class="muted tiny">${o?"Offline":i?`${n} %`:"Off"}</span>
        </div>
        ${f9(r)&&!o?d`<input
              type="range"
              min="0"
              max="100"
              step="5"
              .value=${String(n)}
              aria-label=${`${N(r)} brightness`}
              @change=${s=>this._brightness(r,s)}
            />`:c}
      </div>
    </div>`}_room(e){let r=t0(e),i=e.bulbs.filter(n=>n.state==="on").length,o=_(e.scene,"options")??[];return d`<section class="panel card room ${r?"lit":""}">
      <div class="row">
        <div class="grow">
          <h3 class="name">${e.name}</h3>
          <p class="muted small">
            ${e.bulbs.length?`${i} of ${e.bulbs.length} on`:r?"On":"Off"}
          </p>
        </div>
        ${e.group?d`<button class="btn round" aria-label="More options" @click=${()=>e.group&&r1(this,e.group.entity_id)}>
              ${h(S1,18)}
            </button>`:c}
        <button
          class="btn ${r?"warm":""}"
          aria-pressed=${r?"true":"false"}
          @click=${()=>this._setAreas([e.id],!r)}
        >
          ${h(Z5,18)} ${r?"Turn off":"Turn on"}
        </button>
      </div>
      ${e.scene&&o.length?d`<div class="scenes" role="group" aria-label=${`${e.name} scenes`}>
            ${o.map(n=>d`<button
                class="scene ${e.scene?.state===n?"active":""}"
                @click=${()=>e.scene&&this._scene(e.scene,n)}
              >
                ${n}
              </button>`)}
          </div>`:c}
      <div class="bulbs">${e.bulbs.map(n=>this._bulb(e,n))}</div>
    </section>`}_floor(e){let r=e.rooms.map(o=>o.id),i=e.rooms.filter(t0).length;return d`<div class="floor">
      <div class="row floor-head">
        <h2 class="heading">${e.name}</h2>
        <span class="muted small">${i?`${i} room${i===1?"":"s"} lit`:"All off"}</span>
        <span class="spacer"></span>
        <button class="btn" @click=${()=>this._setAreas(r,!0)}>All on</button>
        <button class="btn" @click=${()=>this._setAreas(r,!1)}>All off</button>
      </div>
      <div class="rooms">${e.rooms.map(o=>this._room(o))}</div>
    </div>`}render(){let e=h9(this.hass),r=e.flatMap(n=>n.rooms.flatMap(s=>s.bulbs)),i=r.filter(n=>n.state==="on").length,o=e.flatMap(n=>n.rooms.map(s=>s.id));return e.length===0?d`<section class="panel empty-card">
        No lights are assigned to areas yet. Give each light an area in Settings → Devices & services and it will appear here.
      </section>`:d`
      <section class="panel card summary">
        <div class="row">
          <span class="glow-icon ${i?"lit":""}">${h(i?O3:N2,34)}</span>
          <div>
            <h2 class="heading">Lighting</h2>
            <p class="muted small">${i} of ${r.length} lights on</p>
          </div>
          <span class="spacer"></span>
          <button class="btn danger" ?disabled=${i===0} @click=${()=>this._setAreas(o,!1)}>
            ${h(_3,18)} Everything off
          </button>
        </div>
      </section>
      ${e.map(n=>this._floor(n))}
    `}static{this.styles=[Q,e1,W`
      .grow {
        flex: 1;
        min-width: 0;
      }
      .between {
        justify-content: space-between;
      }
      .glow-icon {
        color: var(--hp-muted);
      }
      .glow-icon.lit {
        color: var(--hp-amber);
        filter: drop-shadow(0 0 10px #ffb547);
      }
      .floor {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .floor-head {
        flex-wrap: wrap;
        padding: 4px 4px 0;
      }
      .rooms {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        gap: 14px;
        align-items: start;
      }
      .room.lit {
        border-color: rgba(255, 181, 71, 0.45);
        box-shadow: 0 0 22px rgba(255, 181, 71, 0.14), inset 0 0 28px rgba(255, 181, 71, 0.06);
      }
      .name {
        font-size: 17px;
        font-weight: 600;
      }
      .scenes {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .scene {
        min-height: 32px;
        padding: 0 12px;
        border-radius: 999px;
        border: 1px solid var(--hp-line-soft);
        background: rgba(7, 16, 28, 0.6);
        font-size: 12px;
      }
      .scene.active {
        border-color: rgba(183, 140, 255, 0.7);
        color: #dcc8ff;
        box-shadow: 0 0 12px rgba(183, 140, 255, 0.3);
      }
      .bulbs {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .bulb {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px 10px;
        border-radius: 10px;
        border: 1px solid var(--hp-line-soft);
        background: rgba(7, 16, 28, 0.6);
        font-size: 13px;
      }
      .bulb.on {
        border-color: rgba(255, 181, 71, 0.35);
      }
      .bulb-btn {
        width: 42px;
        height: 42px;
        flex: none;
        border-radius: 50%;
        border: 1px solid var(--hp-line-soft);
        background: rgba(7, 16, 28, 0.8);
        display: grid;
        place-items: center;
        color: var(--hp-muted);
      }
      .bulb.on .bulb-btn {
        color: #fff3da;
        border-color: var(--glow);
        background: radial-gradient(circle, color-mix(in srgb, var(--glow) 45%, transparent), transparent 70%);
        box-shadow: 0 0 14px color-mix(in srgb, var(--glow) 60%, transparent);
      }
      .bulb-btn:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    `]}};K("hp-lighting-view",r0);function i0(a){let e=new Map;for(let r of a.flat()){let i=`${r.title}|${r.subtitle}`,o=e.get(i);(!o||!o.has_file&&r.has_file)&&e.set(i,r)}return[...e.values()].sort((r,i)=>r.date.localeCompare(i.date))}var X8=6e4,g9={sonarr:"Sonarr",radarr:"Radarr",qbittorrent:"qBittorrent"},M0=class extends I{static{this.properties={hass:{attribute:!1},config:{attribute:!1},now:{attribute:!1},_servers:{state:!0},_error:{state:!0}}}constructor(){super(),this.now=new Date,this._error=!1}connectedCallback(){super.connectedCallback(),this._load(),this._timer=window.setInterval(()=>{document.visibilityState==="visible"&&this._load()},X8)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer)}async _load(){if(this.hass)try{let e=await this.hass.callWS({type:"home_panel/media"});this._servers=e.servers,this._error=!1}catch(e){console.warn("home-panel: media",e),this._error=!0}}_players(){return Object.values(this.hass.states).filter(e=>e!==void 0&&e.entity_id.startsWith("media_player.")&&(e.state==="playing"||e.state==="paused"))}_plexServers(){return Object.values(this.hass.states).filter(e=>e!==void 0&&e.entity_id.startsWith("sensor.")&&_(e,"unit_of_measurement")==="watching")}_nowPlaying(){let e=this._players(),r=this._plexServers();return d`<section class="panel card">
      <div class="row">
        <span class="amber">${h(C4,24)}</span>
        <h2 class="heading">Now playing</h2>
        <span class="spacer"></span>
        ${r.map(i=>d`<span class="chip ${Number(i.state)>0?"warm":""}">
            ${N(i).replace(/\.adbtechltd\.co\.uk|\.[a-z0-9-]+\.[a-z]{2,}$/i,"")} · ${F(i)?`${i.state} watching`:"offline"}
          </span>`)}
      </div>
      ${e.length===0?d`<p class="empty">Nothing is playing.</p>`:d`<div class="playing">
            ${e.map(i=>{let o=_(i,"entity_picture"),n=_(i,"media_title")??"",s=_(i,"media_series_title"),p=_(i,"media_season"),u=_(i,"media_episode"),Z=_(i,"media_duration"),g=_(i,"media_position"),f=_(i,"username"),b=Z&&g!==void 0?Math.min(100,g/Z*100):0,T=i.state==="paused";return d`<div class="np">
                ${o?d`<img src=${this.hass.hassUrl(o)} alt="" />`:d`<div class="poster-ph">${h(f3,28)}</div>`}
                <div class="grow">
                  <p class="label amber">${T?"Paused":"Playing"} · ${N(i).replace(/^Plex \(|\)$/g,"")}${f?` \xB7 ${f}`:""}</p>
                  <p class="np-title">${s??n}</p>
                  ${s?d`<p class="muted small">${p!==void 0?`S${p} E${u??"?"} \xB7 `:""}${n}</p>`:c}
                  <div class="meter warm"><div style="width:${b}%"></div></div>
                  ${Z?d`<p class="muted tiny">${W3(Math.max(0,Z-(g??0)))} left</p>`:c}
                </div>
                <button
                  class="btn round"
                  aria-label=${T?"Play":"Pause"}
                  @click=${()=>this.hass.callService("media_player","media_play_pause",{},{entity_id:i.entity_id})}
                >
                  ${h(T?F1:l2,20)}
                </button>
              </div>`})}
          </div>`}
    </section>`}_downloads(e){let r=e.filter(s=>s.kind==="qbittorrent"),i=e.filter(s=>s.role==="active"||s.kind==="qbittorrent").flatMap(s=>(s.queue??[]).map(p=>({...p,source:g9[s.kind]})));if(r.length===0&&i.length===0)return c;let o=r.reduce((s,p)=>s+(p.transfer?.download_speed??0),0),n=r.reduce((s,p)=>s+(p.transfer?.upload_speed??0),0);return d`<section class="panel card">
      <div class="row">
        <span class="cyan">${h(z7,24)}</span>
        <h2 class="heading">Downloads</h2>
        <span class="spacer"></span>
        ${r.length?d`<span class="chip on">${h(T7,14)} ${c2(o)}</span><span class="chip">${h(B7,14)} ${c2(n)}</span>`:c}
      </div>
      ${i.length===0?d`<p class="empty">Nothing downloading.</p>`:d`<div class="list">
            ${i.map(s=>d`<div class="item dl">
                <div class="grow">
                  <div class="row">
                    <span class="grow ellipsis"><b>${s.title}</b>${s.detail?d` <span class="muted">${s.detail}</span>`:c}</span>
                    <span class="small">${s.progress.toFixed(0)}%</span>
                  </div>
                  <div class="meter"><div style="width:${s.progress}%"></div></div>
                  <p class="muted tiny">
                    ${s.source} · ${s.status||"queued"}${s.speed?` \xB7 ${c2(s.speed)}`:""}${s.eta_seconds?` \xB7 ${W3(s.eta_seconds)} left`:""}${s.size?` \xB7 ${u2(s.size)}`:""}
                  </p>
                </div>
              </div>`)}
          </div>`}
    </section>`}_releases(e,r,i){let o=this.hass.config.time_zone;return d`<section class="panel card">
      <div class="row">
        <span class="violet">${h(r,24)}</span>
        <h2 class="heading">${e}</h2>
        <span class="spacer"></span>
        <span class="label">Next 14 days</span>
      </div>
      ${i.length===0?d`<p class="empty">Nothing due.</p>`:d`<div class="posters">
            ${i.map(n=>{let s=new Date(n.date),p=n.release==="TV";return d`<div class="release ${n.has_file?"got":""}">
                <div class="poster">
                  ${n.poster?d`<img src=${n.poster} alt="" loading="lazy" referrerpolicy="no-referrer" />`:d`<span>${h(r,30)}</span>`}
                  ${n.has_file?d`<span class="got-badge" title="Downloaded">${h(F7,18)}</span>`:c}
                </div>
                <p class="rtitle ellipsis" title=${n.title}>${n.title}</p>
                <p class="muted tiny ellipsis" title=${n.subtitle}>${n.subtitle}</p>
                <p class="tiny cyan">${N1(s,this.now,o)}${p?` \xB7 ${V1(s,o)}`:""}</p>
              </div>`})}
          </div>`}
    </section>`}_libraries(e){let r=e.filter(i=>i.library);return r.length===0?c:d`<section class="panel card">
      <div class="row"><span class="cyan">${h(I7,24)}</span><h2 class="heading">Libraries</h2></div>
      <div class="grid" style="--min: 240px">
        ${r.map(i=>{let o=i.library;if(!o)return c;let n=i.kind==="sonarr";return d`<div class="tile lib">
            <div class="row">
              <b class="grow">${n?"TV":"Films"} · ${i.name}</b>
              <span class="chip ${i.role==="archive"?"":"on"}">${i.role==="archive"?"Archive":"Active"}</span>
            </div>
            <p><span class="big">${o.titles}</span> <span class="muted">${n?"series":"films"}</span></p>
            <p class="muted small">${o.files} ${n?"episodes":"downloaded"} · ${u2(o.size)}</p>
            ${o.storage.map(s=>{let p=s.total>0?(s.total-s.free)/s.total*100:0;return d`<div>
                <div class="meter ${p>90?"bad":p>75?"warm":""}"><div style="width:${p}%"></div></div>
                <p class="muted tiny">${u2(s.free)} free${s.total?` of ${u2(s.total)}`:""}</p>
              </div>`})}
          </div>`})}
      </div>
    </section>`}render(){let e=this._servers??[],r=e.filter(n=>!n.ok),i=i0(e.filter(n=>n.kind==="sonarr").map(n=>n.upcoming??[])),o=i0(e.filter(n=>n.kind==="radarr").map(n=>n.upcoming??[]));return d`
      ${this._nowPlaying()}
      ${r.length?d`<section class="panel card warn">
            ${r.map(n=>d`<p class="row small">${h(c5,18)} ${g9[n.kind]} (${n.name}): ${n.error}</p>`)}
          </section>`:c}
      ${this._error?d`<section class="panel empty-card">Couldn't load media servers.</section>`:c}
      ${this._servers&&e.length===0?d`<section class="panel empty-card">
            Add the <b>Sonarr</b>, <b>Radarr</b> and <b>qBittorrent</b> integrations in Settings → Devices & services and they will appear here
            automatically. Servers on your home network are shown as archives.
          </section>`:c}
      ${!this._servers&&!this._error?d`<section class="panel empty-card">Loading media servers…</section>`:c}
      ${this._downloads(e)}
      ${e.some(n=>n.kind==="sonarr")?this._releases("Coming up \xB7 TV",i4,i):c}
      ${e.some(n=>n.kind==="radarr")?this._releases("Coming up \xB7 Films",f3,o):c}
      ${this._libraries(e)}
    `}static{this.styles=[Q,e1,W`
      .grow {
        flex: 1;
        min-width: 0;
      }
      .row {
        flex-wrap: wrap;
      }
      .playing {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
        gap: 12px;
      }
      .np {
        display: flex;
        gap: 12px;
        align-items: center;
        border: 1px solid rgba(255, 181, 71, 0.35);
        border-radius: 12px;
        padding: 12px;
        box-shadow: 0 0 18px rgba(255, 181, 71, 0.12);
      }
      .np img,
      .poster-ph {
        width: 68px;
        height: 100px;
        border-radius: 8px;
        object-fit: cover;
        flex: none;
        background: #120c05;
        display: grid;
        place-items: center;
        color: var(--hp-muted);
      }
      .np-title {
        margin: 4px 0 2px;
        font-size: 16px;
        font-weight: 600;
      }
      .np .meter {
        margin-top: 8px;
      }
      .warn {
        border-color: rgba(255, 181, 71, 0.5);
        color: #ffe2b0;
      }
      .dl .row {
        flex-wrap: nowrap;
      }
      .dl .meter {
        margin: 6px 0 4px;
      }
      .posters {
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: 128px;
        gap: 12px;
        overflow-x: auto;
        padding-bottom: 6px;
        scroll-snap-type: x proximity;
      }
      .release {
        scroll-snap-align: start;
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
      }
      .poster {
        position: relative;
        aspect-ratio: 2 / 3;
        border-radius: 10px;
        overflow: hidden;
        border: 1px solid var(--hp-line-soft);
        background: linear-gradient(160deg, #161033, #070b16);
        display: grid;
        place-items: center;
        color: var(--hp-muted);
        margin-bottom: 4px;
      }
      .poster img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .release.got .poster {
        border-color: rgba(61, 245, 160, 0.55);
      }
      .got-badge {
        position: absolute;
        top: 6px;
        right: 6px;
        color: var(--hp-green);
        filter: drop-shadow(0 0 4px #000);
      }
      .rtitle {
        font-size: 13px;
        font-weight: 600;
      }
      .lib {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 12px;
      }
    `]}};K("hp-media-view",M0);var e2=v8(O9(),1);var y9=`/* required styles */\r
\r
.leaflet-pane,\r
.leaflet-tile,\r
.leaflet-marker-icon,\r
.leaflet-marker-shadow,\r
.leaflet-tile-container,\r
.leaflet-pane > svg,\r
.leaflet-pane > canvas,\r
.leaflet-zoom-box,\r
.leaflet-image-layer,\r
.leaflet-layer {\r
	position: absolute;\r
	left: 0;\r
	top: 0;\r
	}\r
.leaflet-container {\r
	overflow: hidden;\r
	}\r
.leaflet-tile,\r
.leaflet-marker-icon,\r
.leaflet-marker-shadow {\r
	-webkit-user-select: none;\r
	   -moz-user-select: none;\r
	        user-select: none;\r
	  -webkit-user-drag: none;\r
	}\r
/* Prevents IE11 from highlighting tiles in blue */\r
.leaflet-tile::selection {\r
	background: transparent;\r
}\r
/* Safari renders non-retina tile on retina better with this, but Chrome is worse */\r
.leaflet-safari .leaflet-tile {\r
	image-rendering: -webkit-optimize-contrast;\r
	}\r
/* hack that prevents hw layers "stretching" when loading new tiles */\r
.leaflet-safari .leaflet-tile-container {\r
	width: 1600px;\r
	height: 1600px;\r
	-webkit-transform-origin: 0 0;\r
	}\r
.leaflet-marker-icon,\r
.leaflet-marker-shadow {\r
	display: block;\r
	}\r
/* .leaflet-container svg: reset svg max-width decleration shipped in Joomla! (joomla.org) 3.x */\r
/* .leaflet-container img: map is broken in FF if you have max-width: 100% on tiles */\r
.leaflet-container .leaflet-overlay-pane svg {\r
	max-width: none !important;\r
	max-height: none !important;\r
	}\r
.leaflet-container .leaflet-marker-pane img,\r
.leaflet-container .leaflet-shadow-pane img,\r
.leaflet-container .leaflet-tile-pane img,\r
.leaflet-container img.leaflet-image-layer,\r
.leaflet-container .leaflet-tile {\r
	max-width: none !important;\r
	max-height: none !important;\r
	width: auto;\r
	padding: 0;\r
	}\r
\r
.leaflet-container img.leaflet-tile {\r
	/* See: https://bugs.chromium.org/p/chromium/issues/detail?id=600120 */\r
	mix-blend-mode: plus-lighter;\r
}\r
\r
.leaflet-container.leaflet-touch-zoom {\r
	-ms-touch-action: pan-x pan-y;\r
	touch-action: pan-x pan-y;\r
	}\r
.leaflet-container.leaflet-touch-drag {\r
	-ms-touch-action: pinch-zoom;\r
	/* Fallback for FF which doesn't support pinch-zoom */\r
	touch-action: none;\r
	touch-action: pinch-zoom;\r
}\r
.leaflet-container.leaflet-touch-drag.leaflet-touch-zoom {\r
	-ms-touch-action: none;\r
	touch-action: none;\r
}\r
.leaflet-container {\r
	-webkit-tap-highlight-color: transparent;\r
}\r
.leaflet-container a {\r
	-webkit-tap-highlight-color: rgba(51, 181, 229, 0.4);\r
}\r
.leaflet-tile {\r
	filter: inherit;\r
	visibility: hidden;\r
	}\r
.leaflet-tile-loaded {\r
	visibility: inherit;\r
	}\r
.leaflet-zoom-box {\r
	width: 0;\r
	height: 0;\r
	-moz-box-sizing: border-box;\r
	     box-sizing: border-box;\r
	z-index: 800;\r
	}\r
/* workaround for https://bugzilla.mozilla.org/show_bug.cgi?id=888319 */\r
.leaflet-overlay-pane svg {\r
	-moz-user-select: none;\r
	}\r
\r
.leaflet-pane         { z-index: 400; }\r
\r
.leaflet-tile-pane    { z-index: 200; }\r
.leaflet-overlay-pane { z-index: 400; }\r
.leaflet-shadow-pane  { z-index: 500; }\r
.leaflet-marker-pane  { z-index: 600; }\r
.leaflet-tooltip-pane   { z-index: 650; }\r
.leaflet-popup-pane   { z-index: 700; }\r
\r
.leaflet-map-pane canvas { z-index: 100; }\r
.leaflet-map-pane svg    { z-index: 200; }\r
\r
.leaflet-vml-shape {\r
	width: 1px;\r
	height: 1px;\r
	}\r
.lvml {\r
	behavior: url(#default#VML);\r
	display: inline-block;\r
	position: absolute;\r
	}\r
\r
\r
/* control positioning */\r
\r
.leaflet-control {\r
	position: relative;\r
	z-index: 800;\r
	pointer-events: visiblePainted; /* IE 9-10 doesn't have auto */\r
	pointer-events: auto;\r
	}\r
.leaflet-top,\r
.leaflet-bottom {\r
	position: absolute;\r
	z-index: 1000;\r
	pointer-events: none;\r
	}\r
.leaflet-top {\r
	top: 0;\r
	}\r
.leaflet-right {\r
	right: 0;\r
	}\r
.leaflet-bottom {\r
	bottom: 0;\r
	}\r
.leaflet-left {\r
	left: 0;\r
	}\r
.leaflet-control {\r
	float: left;\r
	clear: both;\r
	}\r
.leaflet-right .leaflet-control {\r
	float: right;\r
	}\r
.leaflet-top .leaflet-control {\r
	margin-top: 10px;\r
	}\r
.leaflet-bottom .leaflet-control {\r
	margin-bottom: 10px;\r
	}\r
.leaflet-left .leaflet-control {\r
	margin-left: 10px;\r
	}\r
.leaflet-right .leaflet-control {\r
	margin-right: 10px;\r
	}\r
\r
\r
/* zoom and fade animations */\r
\r
.leaflet-fade-anim .leaflet-popup {\r
	opacity: 0;\r
	-webkit-transition: opacity 0.2s linear;\r
	   -moz-transition: opacity 0.2s linear;\r
	        transition: opacity 0.2s linear;\r
	}\r
.leaflet-fade-anim .leaflet-map-pane .leaflet-popup {\r
	opacity: 1;\r
	}\r
.leaflet-zoom-animated {\r
	-webkit-transform-origin: 0 0;\r
	    -ms-transform-origin: 0 0;\r
	        transform-origin: 0 0;\r
	}\r
svg.leaflet-zoom-animated {\r
	will-change: transform;\r
}\r
\r
.leaflet-zoom-anim .leaflet-zoom-animated {\r
	-webkit-transition: -webkit-transform 0.25s cubic-bezier(0,0,0.25,1);\r
	   -moz-transition:    -moz-transform 0.25s cubic-bezier(0,0,0.25,1);\r
	        transition:         transform 0.25s cubic-bezier(0,0,0.25,1);\r
	}\r
.leaflet-zoom-anim .leaflet-tile,\r
.leaflet-pan-anim .leaflet-tile {\r
	-webkit-transition: none;\r
	   -moz-transition: none;\r
	        transition: none;\r
	}\r
\r
.leaflet-zoom-anim .leaflet-zoom-hide {\r
	visibility: hidden;\r
	}\r
\r
\r
/* cursors */\r
\r
.leaflet-interactive {\r
	cursor: pointer;\r
	}\r
.leaflet-grab {\r
	cursor: -webkit-grab;\r
	cursor:    -moz-grab;\r
	cursor:         grab;\r
	}\r
.leaflet-crosshair,\r
.leaflet-crosshair .leaflet-interactive {\r
	cursor: crosshair;\r
	}\r
.leaflet-popup-pane,\r
.leaflet-control {\r
	cursor: auto;\r
	}\r
.leaflet-dragging .leaflet-grab,\r
.leaflet-dragging .leaflet-grab .leaflet-interactive,\r
.leaflet-dragging .leaflet-marker-draggable {\r
	cursor: move;\r
	cursor: -webkit-grabbing;\r
	cursor:    -moz-grabbing;\r
	cursor:         grabbing;\r
	}\r
\r
/* marker & overlays interactivity */\r
.leaflet-marker-icon,\r
.leaflet-marker-shadow,\r
.leaflet-image-layer,\r
.leaflet-pane > svg path,\r
.leaflet-tile-container {\r
	pointer-events: none;\r
	}\r
\r
.leaflet-marker-icon.leaflet-interactive,\r
.leaflet-image-layer.leaflet-interactive,\r
.leaflet-pane > svg path.leaflet-interactive,\r
svg.leaflet-image-layer.leaflet-interactive path {\r
	pointer-events: visiblePainted; /* IE 9-10 doesn't have auto */\r
	pointer-events: auto;\r
	}\r
\r
/* visual tweaks */\r
\r
.leaflet-container {\r
	background: #ddd;\r
	outline-offset: 1px;\r
	}\r
.leaflet-container a {\r
	color: #0078A8;\r
	}\r
.leaflet-zoom-box {\r
	border: 2px dotted #38f;\r
	background: rgba(255,255,255,0.5);\r
	}\r
\r
\r
/* general typography */\r
.leaflet-container {\r
	font-family: "Helvetica Neue", Arial, Helvetica, sans-serif;\r
	font-size: 12px;\r
	font-size: 0.75rem;\r
	line-height: 1.5;\r
	}\r
\r
\r
/* general toolbar styles */\r
\r
.leaflet-bar {\r
	box-shadow: 0 1px 5px rgba(0,0,0,0.65);\r
	border-radius: 4px;\r
	}\r
.leaflet-bar a {\r
	background-color: #fff;\r
	border-bottom: 1px solid #ccc;\r
	width: 26px;\r
	height: 26px;\r
	line-height: 26px;\r
	display: block;\r
	text-align: center;\r
	text-decoration: none;\r
	color: black;\r
	}\r
.leaflet-bar a,\r
.leaflet-control-layers-toggle {\r
	background-position: 50% 50%;\r
	background-repeat: no-repeat;\r
	display: block;\r
	}\r
.leaflet-bar a:hover,\r
.leaflet-bar a:focus {\r
	background-color: #f4f4f4;\r
	}\r
.leaflet-bar a:first-child {\r
	border-top-left-radius: 4px;\r
	border-top-right-radius: 4px;\r
	}\r
.leaflet-bar a:last-child {\r
	border-bottom-left-radius: 4px;\r
	border-bottom-right-radius: 4px;\r
	border-bottom: none;\r
	}\r
.leaflet-bar a.leaflet-disabled {\r
	cursor: default;\r
	background-color: #f4f4f4;\r
	color: #bbb;\r
	}\r
\r
.leaflet-touch .leaflet-bar a {\r
	width: 30px;\r
	height: 30px;\r
	line-height: 30px;\r
	}\r
.leaflet-touch .leaflet-bar a:first-child {\r
	border-top-left-radius: 2px;\r
	border-top-right-radius: 2px;\r
	}\r
.leaflet-touch .leaflet-bar a:last-child {\r
	border-bottom-left-radius: 2px;\r
	border-bottom-right-radius: 2px;\r
	}\r
\r
/* zoom control */\r
\r
.leaflet-control-zoom-in,\r
.leaflet-control-zoom-out {\r
	font: bold 18px 'Lucida Console', Monaco, monospace;\r
	text-indent: 1px;\r
	}\r
\r
.leaflet-touch .leaflet-control-zoom-in, .leaflet-touch .leaflet-control-zoom-out  {\r
	font-size: 22px;\r
	}\r
\r
\r
/* layers control */\r
\r
.leaflet-control-layers {\r
	box-shadow: 0 1px 5px rgba(0,0,0,0.4);\r
	background: #fff;\r
	border-radius: 5px;\r
	}\r
.leaflet-control-layers-toggle {\r
	background-image: url(images/layers.png);\r
	width: 36px;\r
	height: 36px;\r
	}\r
.leaflet-retina .leaflet-control-layers-toggle {\r
	background-image: url(images/layers-2x.png);\r
	background-size: 26px 26px;\r
	}\r
.leaflet-touch .leaflet-control-layers-toggle {\r
	width: 44px;\r
	height: 44px;\r
	}\r
.leaflet-control-layers .leaflet-control-layers-list,\r
.leaflet-control-layers-expanded .leaflet-control-layers-toggle {\r
	display: none;\r
	}\r
.leaflet-control-layers-expanded .leaflet-control-layers-list {\r
	display: block;\r
	position: relative;\r
	}\r
.leaflet-control-layers-expanded {\r
	padding: 6px 10px 6px 6px;\r
	color: #333;\r
	background: #fff;\r
	}\r
.leaflet-control-layers-scrollbar {\r
	overflow-y: scroll;\r
	overflow-x: hidden;\r
	padding-right: 5px;\r
	}\r
.leaflet-control-layers-selector {\r
	margin-top: 2px;\r
	position: relative;\r
	top: 1px;\r
	}\r
.leaflet-control-layers label {\r
	display: block;\r
	font-size: 13px;\r
	font-size: 1.08333em;\r
	}\r
.leaflet-control-layers-separator {\r
	height: 0;\r
	border-top: 1px solid #ddd;\r
	margin: 5px -10px 5px -6px;\r
	}\r
\r
/* Default icon URLs */\r
.leaflet-default-icon-path { /* used only in path-guessing heuristic, see L.Icon.Default */\r
	background-image: url(images/marker-icon.png);\r
	}\r
\r
\r
/* attribution and scale controls */\r
\r
.leaflet-container .leaflet-control-attribution {\r
	background: #fff;\r
	background: rgba(255, 255, 255, 0.8);\r
	margin: 0;\r
	}\r
.leaflet-control-attribution,\r
.leaflet-control-scale-line {\r
	padding: 0 5px;\r
	color: #333;\r
	line-height: 1.4;\r
	}\r
.leaflet-control-attribution a {\r
	text-decoration: none;\r
	}\r
.leaflet-control-attribution a:hover,\r
.leaflet-control-attribution a:focus {\r
	text-decoration: underline;\r
	}\r
.leaflet-attribution-flag {\r
	display: inline !important;\r
	vertical-align: baseline !important;\r
	width: 1em;\r
	height: 0.6669em;\r
	}\r
.leaflet-left .leaflet-control-scale {\r
	margin-left: 5px;\r
	}\r
.leaflet-bottom .leaflet-control-scale {\r
	margin-bottom: 5px;\r
	}\r
.leaflet-control-scale-line {\r
	border: 2px solid #777;\r
	border-top: none;\r
	line-height: 1.1;\r
	padding: 2px 5px 1px;\r
	white-space: nowrap;\r
	-moz-box-sizing: border-box;\r
	     box-sizing: border-box;\r
	background: rgba(255, 255, 255, 0.8);\r
	text-shadow: 1px 1px #fff;\r
	}\r
.leaflet-control-scale-line:not(:first-child) {\r
	border-top: 2px solid #777;\r
	border-bottom: none;\r
	margin-top: -2px;\r
	}\r
.leaflet-control-scale-line:not(:first-child):not(:last-child) {\r
	border-bottom: 2px solid #777;\r
	}\r
\r
.leaflet-touch .leaflet-control-attribution,\r
.leaflet-touch .leaflet-control-layers,\r
.leaflet-touch .leaflet-bar {\r
	box-shadow: none;\r
	}\r
.leaflet-touch .leaflet-control-layers,\r
.leaflet-touch .leaflet-bar {\r
	border: 2px solid rgba(0,0,0,0.2);\r
	background-clip: padding-box;\r
	}\r
\r
\r
/* popup */\r
\r
.leaflet-popup {\r
	position: absolute;\r
	text-align: center;\r
	margin-bottom: 20px;\r
	}\r
.leaflet-popup-content-wrapper {\r
	padding: 1px;\r
	text-align: left;\r
	border-radius: 12px;\r
	}\r
.leaflet-popup-content {\r
	margin: 13px 24px 13px 20px;\r
	line-height: 1.3;\r
	font-size: 13px;\r
	font-size: 1.08333em;\r
	min-height: 1px;\r
	}\r
.leaflet-popup-content p {\r
	margin: 17px 0;\r
	margin: 1.3em 0;\r
	}\r
.leaflet-popup-tip-container {\r
	width: 40px;\r
	height: 20px;\r
	position: absolute;\r
	left: 50%;\r
	margin-top: -1px;\r
	margin-left: -20px;\r
	overflow: hidden;\r
	pointer-events: none;\r
	}\r
.leaflet-popup-tip {\r
	width: 17px;\r
	height: 17px;\r
	padding: 1px;\r
\r
	margin: -10px auto 0;\r
	pointer-events: auto;\r
\r
	-webkit-transform: rotate(45deg);\r
	   -moz-transform: rotate(45deg);\r
	    -ms-transform: rotate(45deg);\r
	        transform: rotate(45deg);\r
	}\r
.leaflet-popup-content-wrapper,\r
.leaflet-popup-tip {\r
	background: white;\r
	color: #333;\r
	box-shadow: 0 3px 14px rgba(0,0,0,0.4);\r
	}\r
.leaflet-container a.leaflet-popup-close-button {\r
	position: absolute;\r
	top: 0;\r
	right: 0;\r
	border: none;\r
	text-align: center;\r
	width: 24px;\r
	height: 24px;\r
	font: 16px/24px Tahoma, Verdana, sans-serif;\r
	color: #757575;\r
	text-decoration: none;\r
	background: transparent;\r
	}\r
.leaflet-container a.leaflet-popup-close-button:hover,\r
.leaflet-container a.leaflet-popup-close-button:focus {\r
	color: #585858;\r
	}\r
.leaflet-popup-scrolled {\r
	overflow: auto;\r
	}\r
\r
.leaflet-oldie .leaflet-popup-content-wrapper {\r
	-ms-zoom: 1;\r
	}\r
.leaflet-oldie .leaflet-popup-tip {\r
	width: 24px;\r
	margin: 0 auto;\r
\r
	-ms-filter: "progid:DXImageTransform.Microsoft.Matrix(M11=0.70710678, M12=0.70710678, M21=-0.70710678, M22=0.70710678)";\r
	filter: progid:DXImageTransform.Microsoft.Matrix(M11=0.70710678, M12=0.70710678, M21=-0.70710678, M22=0.70710678);\r
	}\r
\r
.leaflet-oldie .leaflet-control-zoom,\r
.leaflet-oldie .leaflet-control-layers,\r
.leaflet-oldie .leaflet-popup-content-wrapper,\r
.leaflet-oldie .leaflet-popup-tip {\r
	border: 1px solid #999;\r
	}\r
\r
\r
/* div icon */\r
\r
.leaflet-div-icon {\r
	background: #fff;\r
	border: 1px solid #666;\r
	}\r
\r
\r
/* Tooltip */\r
/* Base styles for the element that has a tooltip */\r
.leaflet-tooltip {\r
	position: absolute;\r
	padding: 6px;\r
	background-color: #fff;\r
	border: 1px solid #fff;\r
	border-radius: 3px;\r
	color: #222;\r
	white-space: nowrap;\r
	-webkit-user-select: none;\r
	-moz-user-select: none;\r
	-ms-user-select: none;\r
	user-select: none;\r
	pointer-events: none;\r
	box-shadow: 0 1px 3px rgba(0,0,0,0.4);\r
	}\r
.leaflet-tooltip.leaflet-interactive {\r
	cursor: pointer;\r
	pointer-events: auto;\r
	}\r
.leaflet-tooltip-top:before,\r
.leaflet-tooltip-bottom:before,\r
.leaflet-tooltip-left:before,\r
.leaflet-tooltip-right:before {\r
	position: absolute;\r
	pointer-events: none;\r
	border: 6px solid transparent;\r
	background: transparent;\r
	content: "";\r
	}\r
\r
/* Directions */\r
\r
.leaflet-tooltip-bottom {\r
	margin-top: 6px;\r
}\r
.leaflet-tooltip-top {\r
	margin-top: -6px;\r
}\r
.leaflet-tooltip-bottom:before,\r
.leaflet-tooltip-top:before {\r
	left: 50%;\r
	margin-left: -6px;\r
	}\r
.leaflet-tooltip-top:before {\r
	bottom: 0;\r
	margin-bottom: -12px;\r
	border-top-color: #fff;\r
	}\r
.leaflet-tooltip-bottom:before {\r
	top: 0;\r
	margin-top: -12px;\r
	margin-left: -6px;\r
	border-bottom-color: #fff;\r
	}\r
.leaflet-tooltip-left {\r
	margin-left: -6px;\r
}\r
.leaflet-tooltip-right {\r
	margin-left: 6px;\r
}\r
.leaflet-tooltip-left:before,\r
.leaflet-tooltip-right:before {\r
	top: 50%;\r
	margin-top: -6px;\r
	}\r
.leaflet-tooltip-left:before {\r
	right: 0;\r
	margin-right: -12px;\r
	border-left-color: #fff;\r
	}\r
.leaflet-tooltip-right:before {\r
	left: 0;\r
	margin-left: -12px;\r
	border-right-color: #fff;\r
	}\r
\r
/* Printing */\r
\r
@media print {\r
	/* Prevent printers from removing background-images of controls. */\r
	.leaflet-control {\r
		-webkit-print-color-adjust: exact;\r
		print-color-adjust: exact;\r
		}\r
	}\r
`;var b9="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas",HC=`${b9}/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}`,VC=`${b9}/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}`,LC="Map &copy; Esri, HERE, Garmin, &copy; OpenStreetMap contributors",eC=600,tC=1800,rC=5*6e4,o0=class extends I{constructor(){super();this._layers=[];this.compact=!1,this._index=0,this._playing=!0}static{this.properties={hass:{attribute:!1},compact:{type:Boolean},_radar:{state:!0},_index:{state:!0},_playing:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this._refresh=window.setInterval(()=>{this._load()},rC)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._refresh),window.clearTimeout(this._timer),this._resize?.disconnect(),this._map?.remove(),this._map=void 0,this._layers=[]}firstUpdated(){let r=this.renderRoot.querySelector(".map");if(!r||!this.hass)return;let i=[this.hass.config.latitude,this.hass.config.longitude];this._map=e2.default.map(r,{center:i,zoom:this.compact?7:8,minZoom:5,maxZoom:10,zoomControl:!this.compact,attributionControl:!0,scrollWheelZoom:!this.compact}),this._map.createPane("labels");let o=this._map.getPane("labels");o&&(o.style.zIndex="450",o.style.pointerEvents="none"),e2.default.tileLayer(HC,{attribution:LC,maxZoom:16,className:"base-tiles"}).addTo(this._map),e2.default.tileLayer(VC,{pane:"labels",maxZoom:16}).addTo(this._map),e2.default.circleMarker(i,{radius:6,color:"#38e1ff",weight:2,fillColor:"#38e1ff",fillOpacity:.9,className:"home-marker"}).addTo(this._map),e2.default.circle(i,{radius:4e3,color:"#38e1ff",weight:1,opacity:.45,fill:!1,interactive:!1}).addTo(this._map),this._resize=new ResizeObserver(()=>this._map?.invalidateSize()),this._resize.observe(r),this._load()}updated(r){(r.has("_index")||r.has("_radar"))&&this._showFrame(),(r.has("_playing")||r.has("_radar"))&&this._schedule()}async _load(){if(!(!this.hass||!this._map))try{let r=await this.hass.callWS({type:"home_panel/radar"});this._error=void 0,this._setFrames(r)}catch(r){this._error="Radar unavailable right now",console.warn("home-panel: radar",r)}}_setFrames(r){let i=this._map;if(i){for(let o of this._layers)o.remove();this._layers=r.frames.map(o=>e2.default.tileLayer(o.tile_url,{opacity:0,maxNativeZoom:r.max_zoom,maxZoom:10,attribution:r.attribution,className:"radar-frame"}).addTo(i)),this._radar=r,this._index=Math.max(r.frames.length-1,0)}}_showFrame(){this._layers.forEach((r,i)=>r.setOpacity(i===this._index?.75:0))}_schedule(){window.clearTimeout(this._timer);let r=this._layers.length;if(!this._playing||r<2)return;let i=this._index===r-1;this._timer=window.setTimeout(()=>{this._index=(this._index+1)%r},i?tC:eC)}_togglePlay(){this._playing=!this._playing}_seek(r){this._playing=!1,this._index=Number(r.target.value)}_frameLabel(){let r=this._radar?.frames[this._index];if(!r)return"";let i=new Date(r.time*1e3).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:this.hass?.config.time_zone});return this._index===(this._radar?.frames.length??0)-1?`${i} \xB7 latest`:i}render(){let r=this._radar?.frames.length??0;return d`
      <div class="wrap">
        <div class="map" role="img" aria-label="Rain radar map around home"></div>
        ${this._error?d`<p class="error">${this._error}</p>`:c}
      </div>
      <div class="controls">
        <button
          class="play"
          @click=${this._togglePlay}
          aria-label=${this._playing?"Pause radar loop":"Play radar loop"}
        >
          ${h(this._playing?l2:F1,18)}
        </button>
        <input
          type="range"
          min="0"
          max=${Math.max(r-1,0)}
          .value=${String(this._index)}
          @input=${this._seek}
          aria-label="Radar time"
        />
        <span class="time">${this._frameLabel()}</span>
      </div>
      <div class="legend" aria-hidden="true">
        Light<span class="scale"></span>Heavy
      </div>
    `}static{this.styles=[y5(y9),Q,W`
      :host {
        display: block;
      }
      .wrap {
        position: relative;
        border-radius: 10px;
        overflow: hidden;
        border: 1px solid var(--hp-line-soft);
      }
      .map {
        height: var(--hp-radar-height, 220px);
        background: #07131f;
      }
      :host([compact]) .leaflet-control-attribution {
        font-size: 8px;
      }
      .leaflet-container {
        font: inherit;
        background: #07131f;
      }
      .leaflet-control-attribution {
        background: rgba(4, 8, 15, 0.7) !important;
        color: var(--hp-muted);
        font-size: 10px;
      }
      .leaflet-control-attribution a {
        color: var(--hp-cyan-soft);
      }
      .leaflet-bar a {
        background: rgba(7, 16, 28, 0.9);
        color: var(--hp-text);
        border-color: var(--hp-line-soft);
      }
      .base-tiles {
        filter: brightness(0.55) contrast(1.15) saturate(1.3) hue-rotate(-12deg);
      }
      .home-marker {
        filter: drop-shadow(0 0 6px #38e1ff);
      }
      .error {
        position: absolute;
        inset: auto 8px 8px 8px;
        margin: 0;
        padding: 6px 10px;
        border-radius: 8px;
        background: rgba(4, 8, 15, 0.85);
        font-size: 12px;
        color: var(--hp-amber);
        z-index: 500;
      }
      .controls {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px 2px 4px;
      }
      .play {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        border: 1px solid rgba(56, 225, 255, 0.45);
        background: transparent;
        color: var(--hp-cyan);
        display: grid;
        place-items: center;
        flex: none;
      }
      input[type="range"] {
        flex: 1;
        accent-color: var(--hp-cyan);
        min-width: 0;
      }
      .time {
        font-size: 12px;
        color: var(--hp-muted);
        min-width: 86px;
        text-align: right;
      }
      .legend {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 10px;
        color: var(--hp-muted);
      }
      .scale {
        flex: 1;
        height: 5px;
        border-radius: 5px;
        background: linear-gradient(90deg, #88ddee, #0099cc, #0077aa, #ffee00, #ff4400, #ff0000);
      }
    `]}};K("hp-radar-map",o0);var iC=1e4;function n1(a,e){return a?.attributes[e]}var a0=class extends I{static{this.properties={hass:{attribute:!1},config:{attribute:!1},hourly:{attribute:!1},nowcast:{attribute:!1},now:{attribute:!1},_cameraTick:{state:!0}}}constructor(){super(),this.hourly=[],this.now=new Date,this._cameraTick=0}connectedCallback(){super.connectedCallback(),this._cameraTimer=window.setInterval(()=>{document.visibilityState==="visible"&&(this._cameraTick+=1)},iC)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._cameraTimer)}_openWeather(){this.dispatchEvent(new CustomEvent("hp-navigate",{detail:"weather",bubbles:!0,composed:!0}))}async _toggleRoom(e){let r=V0(this.hass,e)?"turn_off":"turn_on";await this.hass.callService("light",r,{},{area_id:e.id})}async _toggleControl(e){let[r]=e.entity_id.split(".");if(r==="climate"){let i=n1(e,"hvac_modes")??[],o=e.state==="off"?i.find(n=>n==="heat")??i.find(n=>n!=="off"):"off";if(!o)return;await this.hass.callService("climate","set_hvac_mode",{hvac_mode:o},{entity_id:e.entity_id});return}await this.hass.callService("homeassistant","toggle",{},{entity_id:e.entity_id})}_state(e){return this.hass.formatEntityState?.(e)??e.state}_name(e){return n1(e,"friendly_name")??e.entity_id}_weatherCard(){let e=this.config.weather_entity?this.hass.states[this.config.weather_entity]:void 0,r=this.hass.config.time_zone,i=n1(e,"temperature"),o=n1(e,"apparent_temperature"),n=n1(e,"humidity"),s=n1(e,"wind_speed"),p=n1(e,"wind_speed_unit")??"km/h";return d`
      <section class="panel card weather">
        <div class="row">
          <h2 class="heading">Weather</h2>
          <span class="spacer"></span>
          <button class="link" @click=${this._openWeather}>Open ${h(D7,16)}</button>
        </div>
        ${e?d`<div class="row now">
              <span class="cond">${h(L2(e.state),54)}</span>
              <div>
                <p class="display big">${i??"\u2013"}<small> °C</small></p>
                <p class="muted small">
                  ${V2(e.state)}${o!==void 0?d` · feels like ${o}°`:c}
                </p>
              </div>
              <span class="spacer"></span>
              <p class="facts muted">
                Humidity <b>${n??"\u2013"} %</b><br />Wind <b>${s??"\u2013"} ${p}</b>
              </p>
            </div>`:d`<p class="empty">Choose a weather entity in the integration's settings.</p>`}
        ${this.nowcast?d`<p class="nowcast ${this.nowcast.raining_now?"wet":""}">${this.nowcast.summary}</p>`:c}
        <hp-radar-map compact .hass=${this.hass}></hp-radar-map>
        ${this.hourly.length?d`<div>
              <p class="label">Hourly forecast</p>
              <div class="hourly">
                ${this.hourly.slice(0,8).map(u=>d`<div>
                    <span class="muted">${Y2(u.datetime,r)}</span>
                    ${h(L2(u.condition),20)}
                    <b>${u.temperature!==void 0?Math.round(u.temperature):"\u2013"}°</b>
                    <span class="rain">${u.precipitation??0} mm</span>
                  </div>`)}
              </div>
            </div>`:c}
      </section>
    `}_liveCard(e){let r=z1(e.map(f=>f.temperature)),i=z1(e.map(f=>f.humidity)),n=this.config.heater_entities.map(f=>this.hass.states[f]).filter(f=>f!==void 0).filter(Z2),s=e.filter(f=>f.temperature!==null),p=[...s].sort((f,b)=>(b.temperature??0)-(f.temperature??0))[0],u=[...s].sort((f,b)=>(f.temperature??0)-(b.temperature??0))[0],Z=s.map(f=>({entityId:this.hass.areas[f.id]?.temperature_entity_id??"",name:f.name})),g=this.config.status_entities.map(f=>this.hass.states[f]).filter(f=>f!==void 0);return d`
      <section class="panel card live">
        <div class="row">
          <div>
            <h2 class="heading">Home <span class="amber">live</span></h2>
            <p class="label sub">Real-time house status</p>
          </div>
        </div>
        <div class="stage">
          <svg class="house" viewBox="0 0 600 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            <path class="arc cyan" d="M150 190 Q300 40 450 190"></path>
            <path class="arc amber" d="M150 190 Q300 300 450 190"></path>
            <g class="outline"><path d="M230 210 L300 150 L370 210"></path><path d="M245 198 V262 H355 V198"></path><path d="M288 262 V228 H312 V262"></path></g>
            <g class="windows ${H0(this.hass)>0?"lit":""}"><rect x="258" y="212" width="18" height="14" rx="2"></rect><rect x="324" y="212" width="18" height="14" rx="2"></rect></g>
            <path class="ground" d="M120 270 H480"></path>
          </svg>
          <div class="ring top amber-ring">
            <div><p class="label">Lights</p><p class="display value amber">${H0(this.hass)} on</p></div>
          </div>
          <div class="ring left cyan-ring">
            <div>
              <p class="label">Indoor avg</p>
              <p class="display value cyan">${D1(r)}</p>
              ${i!==null?d`<p class="muted tiny">${Math.round(i)} % RH</p>`:c}
            </div>
          </div>
          <div class="ring right ${n.length?"hot-ring":"idle-ring"}">
            <div>
              <p class="label">Heating</p>
              <p class="display value ${n.length?"hot":""}">${n.length?"ON":"OFF"}</p>
              <p class="muted tiny">${n.length?n.map(f=>this._name(f)).join(" \xB7 "):"All heaters idle"}</p>
            </div>
          </div>
        </div>
        <div class="stats">
          ${p?d`<div class="tile"><p class="label">Warmest</p><p class="stat">${p.name} ${D1(p.temperature)}</p></div>`:c}
          ${u&&u!==p?d`<div class="tile"><p class="label">Coolest</p><p class="stat">${u.name} ${D1(u.temperature)}</p></div>`:c}
          ${g.map(f=>d`<div class="tile"><p class="label">${this._name(f)}</p><p class="stat">${this._state(f)}</p></div>`)}
        </div>
        <div class="tile chart">
          <p class="label bright">Temperature · 24 hours</p>
          <hp-temperature-chart .hass=${this.hass} .lines=${Z} .outdoor=${this.config.outdoor_temperature_entity}></hp-temperature-chart>
        </div>
      </section>
    `}_doorCard(){let e=this.config.camera_entity?this.hass.states[this.config.camera_entity]:void 0,r=n1(e,"entity_picture"),i=this.config.doorbell_entity?this.hass.states[this.config.doorbell_entity]:void 0,o=this.config.motion_entity?this.hass.states[this.config.motion_entity]:void 0,n=s=>{if(!s)return"\u2013";let p=s.entity_id.startsWith("event.")?s.state:s.last_changed;return v2(p,this.now)};return!e&&!i?c:d`
      <section class="panel card">
        <div class="row"><h2 class="heading">Front door</h2><span class="spacer"></span><span class="label">${e?"Camera":""}</span></div>
        <div class="camera">
          ${r&&e?.state!=="unavailable"?d`<img src=${`${this.hass.hassUrl(r)}&t=${this._cameraTick}`} alt="Front door camera" />`:d`<span class="cam-empty">${h(h5,36)}<span>Camera unavailable</span></span>`}
        </div>
        <div class="events">
          ${i?d`<div class="tile"><p class="label">Last ring</p><p class="stat">${n(i)}</p></div>`:c}
          ${o?d`<div class="tile"><p class="label">Motion</p><p class="stat">${n(o)}</p></div>`:c}
        </div>
      </section>
    `}_controlsCard(){let e=this.config.control_entities.map(r=>this.hass.states[r]).filter(r=>r!==void 0);return e.length===0?c:d`
      <section class="panel card">
        <h2 class="heading">Controls</h2>
        <div class="controls">
          ${e.map(r=>{let i=r.entity_id.startsWith("climate.")?r.state!=="off":r.state==="on",o=r.state==="unavailable",n=n1(r,"current_temperature");return d`<button
              class="control ${i?"on":""}"
              ?disabled=${o}
              aria-pressed=${i?"true":"false"}
              @click=${()=>this._toggleControl(r)}
            >
              <span class="cname">${this._name(r)}</span>
              <span class="badge">${o?"OFFLINE":i?"ON":"OFF"}</span>
              <span class="muted tiny">${n!==void 0?`Room ${n}\xB0`:this._state(r)}</span>
            </button>`})}
        </div>
      </section>
    `}_roomsCard(e){return d`
      <section class="panel card">
        <div class="row">
          <h2 class="heading">Rooms</h2>
          <span class="spacer"></span>
          <span class="label">Tap a room to switch its lights</span>
        </div>
        <div class="rooms">
          ${e.map(r=>{let i=V0(this.hass,r),o=r.temperature!==null&&r.temperature>=23,n=r.temperature!==null&&r.temperature<18;return d`<button
              class="room ${i?"lit":""}"
              ?disabled=${r.lights.length===0}
              aria-pressed=${i?"true":"false"}
              @click=${()=>this._toggleRoom(r)}
            >
              <span class="rtop"><b>${r.name}</b><span class="rl">${h(i?Z5:N2,18)}</span></span>
              <span class="display rtemp">${r.temperature!==null?d`${h(S5,16)} ${r.temperature.toFixed(1)} °C`:"\u2014"}</span>
              <span class="muted small">${r.humidity!==null?d`${h(g5,14)} ${Math.round(r.humidity)} %`:r.lights.length?`${r.lights.length} light${r.lights.length===1?"":"s"}`:""}</span>
              <span class="comfort ${o?"warm":n?"cold":""}">${r.temperature===null?i?"Lights on":"Lights off":o?"Warm":n?"Chilly":"Comfortable"}</span>
            </button>`})}
        </div>
      </section>
    `}_mediaCard(){let e=Object.values(this.hass.states).filter(r=>r!==void 0&&r.entity_id.startsWith("media_player.")&&(r.state==="playing"||r.state==="paused"));return e.length===0?c:d`
      <section class="panel card">
        <div class="row"><h2 class="heading">Now playing</h2></div>
        <div class="media">
          ${e.map(r=>{let i=n1(r,"entity_picture"),o=n1(r,"media_title")??"",n=n1(r,"media_series_title"),s=n1(r,"media_duration"),p=n1(r,"media_position"),u=s&&p!==void 0?Math.min(100,p/s*100):0;return d`<div class="now-playing">
              ${i?d`<img src=${this.hass.hassUrl(i)} alt="" />`:d`<div class="poster"></div>`}
              <div class="np-text">
                <p class="label amber">${r.state==="paused"?"Paused":"Playing"} · ${this._name(r)}</p>
                <p class="np-title">${n??o}</p>
                ${n?d`<p class="muted small">${o}</p>`:c}
                <div class="bar"><div style="width:${u}%"></div></div>
              </div>
            </div>`})}
        </div>
      </section>
    `}render(){let e=E5(this.hass);return d`
      <div class="top">
        ${this._weatherCard()} ${this._liveCard(e)}
        <div class="side">${this._doorCard()} ${this._controlsCard()}</div>
      </div>
      ${this._roomsCard(e)} ${this._mediaCard()}
    `}static{this.styles=[Q,W`
      :host {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      p {
        margin: 0;
      }
      .top {
        display: flex;
        flex-wrap: wrap;
        gap: 14px;
      }
      .card {
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        min-width: 0;
      }
      .weather {
        flex: 1 1 300px;
      }
      .live {
        flex: 2 1 520px;
      }
      .side {
        flex: 1 1 280px;
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-width: 0;
      }
      .link {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        background: none;
        border: 0;
        color: var(--hp-cyan);
        font-size: 12px;
        min-height: 32px;
      }
      .now {
        gap: 14px;
      }
      .cond {
        color: #9db8d6;
      }
      .big {
        font-size: 44px;
        line-height: 1;
      }
      .big small {
        font-size: 22px;
      }
      .small {
        font-size: 12px;
      }
      .tiny {
        font-size: 11px;
      }
      .facts {
        font-size: 12px;
        line-height: 1.7;
        text-align: right;
        margin: 0;
      }
      .facts b {
        color: var(--hp-text);
      }
      .nowcast {
        font-size: 13px;
        color: var(--hp-cyan-soft);
        padding: 8px 10px;
        border: 1px solid var(--hp-line-soft);
        border-radius: 10px;
      }
      .nowcast.wet {
        color: var(--hp-amber);
        border-color: rgba(255, 181, 71, 0.4);
      }
      .hourly {
        display: grid;
        grid-template-columns: repeat(8, minmax(0, 1fr));
        gap: 4px;
        text-align: center;
        font-size: 12px;
        margin-top: 8px;
      }
      .hourly div {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        color: #9db8d6;
      }
      .hourly b {
        color: var(--hp-text);
      }
      .rain {
        color: var(--hp-cyan);
        font-size: 10px;
      }
      .amber {
        color: var(--hp-amber);
      }
      .cyan {
        color: var(--hp-cyan);
      }
      .sub {
        margin-top: 2px;
      }
      .bright {
        color: #c9dcef;
        margin-bottom: 6px;
      }
      .stage {
        position: relative;
        height: 300px;
        border-radius: 12px;
        overflow: hidden;
        background: radial-gradient(ellipse at 50% 85%, rgba(255, 181, 71, 0.16), transparent 55%),
          radial-gradient(ellipse at 50% 40%, #0d2540, #050d18 75%);
      }
      .house {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
      }
      .arc {
        fill: none;
        stroke-dasharray: 4 6;
        animation: flow 6s linear infinite;
      }
      .arc.cyan {
        stroke: rgba(56, 225, 255, 0.35);
      }
      .arc.amber {
        stroke: rgba(255, 181, 71, 0.3);
      }
      @keyframes flow {
        to {
          stroke-dashoffset: -100;
        }
      }
      .outline path {
        stroke: var(--hp-amber);
        stroke-width: 1.6;
        fill: none;
        filter: drop-shadow(0 0 6px #ffb547);
      }
      .windows rect {
        fill: #1b2a3a;
      }
      .windows.lit rect {
        fill: #ffd48a;
        filter: drop-shadow(0 0 6px #ffb547);
      }
      .ground {
        stroke: rgba(56, 225, 255, 0.25);
      }
      .ring {
        position: absolute;
        width: 124px;
        height: 124px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        text-align: center;
        background: radial-gradient(circle, rgba(4, 12, 22, 0.95) 58%, rgba(4, 12, 22, 0.6));
        border: 2px solid;
      }
      .ring .value {
        font-size: 30px;
        font-weight: 700;
        margin-top: 2px;
      }
      .ring .tiny {
        padding: 0 10px;
      }
      .ring.top {
        left: 50%;
        top: 16px;
        transform: translateX(-50%);
      }
      .ring.left {
        left: 6%;
        bottom: 24px;
      }
      .ring.right {
        right: 6%;
        bottom: 24px;
      }
      .amber-ring {
        border-color: var(--hp-amber);
        box-shadow: 0 0 26px rgba(255, 181, 71, 0.55), inset 0 0 18px rgba(255, 181, 71, 0.25);
      }
      .cyan-ring {
        border-color: var(--hp-cyan);
        box-shadow: 0 0 26px rgba(56, 225, 255, 0.5), inset 0 0 18px rgba(56, 225, 255, 0.2);
      }
      .idle-ring {
        border-color: #5b7a99;
        box-shadow: 0 0 20px rgba(91, 122, 153, 0.25);
      }
      .hot-ring {
        border-color: var(--hp-red);
        box-shadow: 0 0 26px rgba(255, 107, 74, 0.55), inset 0 0 18px rgba(255, 107, 74, 0.25);
      }
      .hot {
        color: var(--hp-red);
      }
      .stats {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
      }
      .stats .tile {
        flex: 1 1 120px;
      }
      .stat {
        margin-top: 2px;
        font-size: 15px;
        font-weight: 600;
      }
      .camera {
        position: relative;
        aspect-ratio: 16 / 10;
        border-radius: 10px;
        overflow: hidden;
        border: 1px solid var(--hp-line-soft);
        background: linear-gradient(160deg, #0e1c2b, #060c14);
        display: grid;
        place-items: center;
      }
      .camera img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .cam-empty {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        color: var(--hp-muted);
        font-size: 12px;
      }
      .events {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
      }
      .controls {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
      }
      .control {
        min-height: 92px;
        border-radius: 12px;
        border: 1px solid var(--hp-line-soft);
        background: rgba(7, 16, 28, 0.6);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 6px;
        padding: 8px;
        transition: box-shadow 0.2s, border-color 0.2s;
      }
      .control.on {
        border-color: rgba(56, 225, 255, 0.6);
        background: rgba(56, 225, 255, 0.1);
        box-shadow: 0 0 16px rgba(56, 225, 255, 0.3);
      }
      .control:disabled {
        opacity: 0.55;
        cursor: not-allowed;
      }
      .cname {
        font-size: 13px;
        font-weight: 500;
        text-align: center;
      }
      .badge {
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 1px;
        padding: 2px 10px;
        border-radius: 999px;
        border: 1px solid var(--hp-line-soft);
        color: var(--hp-muted);
      }
      .control.on .badge {
        color: var(--hp-cyan);
        border-color: rgba(56, 225, 255, 0.6);
      }
      .rooms {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
        gap: 10px;
      }
      .room {
        text-align: left;
        min-height: 118px;
        padding: 12px;
        border-radius: 12px;
        border: 1px solid var(--hp-line-soft);
        background: rgba(7, 16, 28, 0.6);
        display: flex;
        flex-direction: column;
        gap: 4px;
        transition: box-shadow 0.2s, border-color 0.2s, background 0.2s;
      }
      .room:disabled {
        cursor: default;
      }
      .room.lit {
        border-color: rgba(255, 181, 71, 0.45);
        background: linear-gradient(160deg, rgba(255, 181, 71, 0.12), rgba(7, 16, 28, 0.9));
        box-shadow: 0 0 18px rgba(255, 181, 71, 0.18);
      }
      .rtop {
        display: flex;
        justify-content: space-between;
        width: 100%;
        font-size: 14px;
      }
      .rl {
        color: var(--hp-muted);
      }
      .room.lit .rl {
        color: var(--hp-amber);
      }
      .rtemp {
        font-size: 22px;
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .room.lit .rtemp {
        color: #ffe2b0;
      }
      .comfort {
        font-size: 11px;
        color: var(--hp-green);
      }
      .comfort.warm {
        color: var(--hp-amber);
      }
      .comfort.cold {
        color: var(--hp-sky);
      }
      .media {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
      }
      .now-playing {
        flex: 1 1 280px;
        display: flex;
        gap: 12px;
        align-items: center;
        border: 1px solid rgba(255, 181, 71, 0.3);
        border-radius: 12px;
        padding: 12px;
        box-shadow: 0 0 18px rgba(255, 181, 71, 0.12);
      }
      .now-playing img,
      .poster {
        width: 64px;
        height: 92px;
        border-radius: 8px;
        object-fit: cover;
        flex: none;
        background: #120c05;
      }
      .np-text {
        min-width: 0;
        flex: 1;
      }
      .np-title {
        margin-top: 4px;
        font-size: 16px;
        font-weight: 600;
      }
      .bar {
        margin-top: 8px;
        height: 3px;
        border-radius: 3px;
        background: rgba(255, 181, 71, 0.2);
      }
      .bar div {
        height: 3px;
        background: var(--hp-amber);
        box-shadow: 0 0 6px var(--hp-amber);
      }
      @media (max-width: 600px) {
        .stage {
          height: 240px;
        }
        .ring {
          width: 100px;
          height: 100px;
        }
        .ring .value {
          font-size: 24px;
        }
        .hourly {
          grid-template-columns: repeat(4, minmax(0, 1fr));
        }
      }
    `]}};K("hp-overview",a0);var MC=3e3,w9=48,oC=4e3,n0=class extends I{constructor(){super();this._eventKey="";this.now=new Date,this._tick=0}static{this.properties={hass:{attribute:!1},config:{attribute:!1},now:{attribute:!1},_tick:{state:!0},_activity:{state:!0},_confirm:{state:!0}}}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>{document.visibilityState==="visible"&&(this._tick+=1)},MC)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer),window.clearTimeout(this._confirmTimer)}_eventIds(){return[this.config.doorbell_entity,this.config.motion_entity].filter(r=>!!r)}willUpdate(r){if(!r.has("hass")||!this.hass)return;let i=this._eventIds().map(o=>`${o}=${this.hass.states[o]?.state??""}`).join(",");i!==this._eventKey&&(this._eventKey=i,this._loadActivity())}async _loadActivity(){let r=this._eventIds();if(r.length===0){this._activity=[];return}let i=new Date(Date.now()-w9*36e5);try{let o=await this.hass.callWS({type:"logbook/get_events",start_time:i.toISOString(),entity_ids:r});this._activity=o.filter(n=>n.state!==void 0&&n.state!=="unavailable"&&n.state!=="unknown").map(n=>({kind:n.entity_id===this.config.doorbell_entity?"ring":"motion",when:new Date(n.when*1e3)})).sort((n,s)=>s.when.getTime()-n.when.getTime())}catch(o){console.warn("home-panel: activity",o),this._activity=[]}}_confirmThen(r,i){if(this._confirm!==r){this._confirm=r,window.clearTimeout(this._confirmTimer),this._confirmTimer=window.setTimeout(()=>{this._confirm=void 0},oC);return}this._confirm=void 0,i()}_call(r,i,o,n={}){this.hass.callService(r,i,n,{entity_id:o})}_volume(r){let i=_(r,"min")??0,o=_(r,"max")??100,n=_(r,"step")??1;return d`<label class="volume">
      <span class="row small">${h(n4,16)} ${N(r)}<span class="spacer"></span><b>${r.state}</b></span>
      <input
        type="range"
        min=${i}
        max=${o}
        step=${n}
        .value=${r.state}
        ?disabled=${!F(r)}
        @change=${s=>this._call("number","set_value",r.entity_id,{value:Number(s.target.value)})}
      />
    </label>`}_camera(){let r=this.config.camera_entity?this.hass.states[this.config.camera_entity]:void 0;if(!r)return c;let i=_(r,"entity_picture"),o=this.hass.entities[r.entity_id]?.device_id,n=o?P1(this.hass,o):[],s=n.find(b=>_(b,"device_class")==="battery"),p=n.filter(b=>E(b.entity_id)==="switch"),u=n.filter(b=>E(b.entity_id)==="number"&&b.entity_id.includes("volume")),Z=this.config.doorbell_entity?this.hass.states[this.config.doorbell_entity]:void 0,g=this.config.motion_entity?this.hass.states[this.config.motion_entity]:void 0,f=b=>b?v2(E(b.entity_id)==="event"?b.state:b.last_changed,this.now):"\u2013";return d`<section class="panel card camera-card">
      <div class="row">
        <h2 class="heading">${o?c1(this.hass,o):N(r)}</h2>
        <span class="spacer"></span>
        ${s?d`<span class="chip ${Number(s.state)<=20?"bad":""}">${h(d2,14)} ${s.state}%</span>`:c}
      </div>
      <button class="camera" aria-label="Watch the live view" @click=${()=>r1(this,r.entity_id)}>
        ${i&&F(r)?d`<img src=${`${this.hass.hassUrl(i)}&t=${this._tick}`} alt="Front door camera snapshot" />
              <span class="live">${h(F1,18)} Watch live</span>`:d`<span class="cam-empty">${h(h5,40)}<span>Camera unavailable</span><span class="tiny">Re-authenticate the camera's integration if this persists.</span></span>`}
      </button>
      <div class="facts">
        <div class="tile"><p class="label">${h(x5,14)} Last ring</p><p class="stat">${f(Z)}</p></div>
        <div class="tile"><p class="label">${h(y3,14)} Last motion</p><p class="stat">${f(g)}</p></div>
      </div>
      ${p.map(b=>{let T=b.state==="on";return d`<div class="item">
          <span class="grow">${N(b)}</span>
          <button class="btn ${T?"on":""}" ?disabled=${!F(b)} aria-pressed=${T?"true":"false"} @click=${()=>this._call("homeassistant","toggle",b.entity_id)}>
            ${T?"On":"Off"}
          </button>
        </div>`})}
      ${u.map(b=>this._volume(b))}
    </section>`}_activityCard(){let r=this.hass.config.time_zone,i=this._activity,o="";return d`<section class="panel card">
      <div class="row"><h2 class="heading">Activity</h2><span class="spacer"></span><span class="label">Last ${w9} hours</span></div>
      ${i?i.length===0?d`<p class="empty">No rings or motion.</p>`:d`<div class="list timeline">
              ${i.slice(0,40).map(n=>{let s=N1(n.when,this.now,r),p=s!==o?d`<p class="label day">${s}</p>`:c;return o=s,d`${p}<div class="item ${n.kind}">
                  <span class="dot">${h(n.kind==="ring"?x5:y3,18)}</span>
                  <span class="grow">${n.kind==="ring"?"Doorbell rang":"Motion at the door"}</span>
                  <span class="muted small">${V1(n.when,r)}</span>
                </div>`})}
            </div>`:d`<p class="empty">Loading…</p>`}
    </section>`}_sirensCard(){let r=U3(this.hass,"siren").map(o=>this.hass.states[o]).filter(o=>o!==void 0);if(r.length===0)return c;let i=r.filter(o=>o.state==="on");return d`<section class="panel card">
      <div class="row">
        <h2 class="heading">Sirens</h2>
        <span class="spacer"></span>
        ${i.length?d`<button class="btn danger" @click=${()=>i.forEach(o=>this._call("siren","turn_off",o.entity_id))}>
              ${h(j1,18)} Silence all
            </button>`:c}
      </div>
      <div class="list">
        ${r.map(o=>{let n=o.state==="on",s=`siren:${o.entity_id}`,p=this.hass.entities[o.entity_id]?.device_id,u=p?P1(this.hass,p).find(Z=>E(Z.entity_id)==="select"&&Z.entity_id.includes("sound")):void 0;return d`<div class="item ${n?"sounding":""}">
            <span class=${n?"red":"muted"}>${h(x5,22)}</span>
            <div class="grow">
              <p>${N(o)}</p>
              <p class="muted tiny">${F(o)?n?"Sounding":u?`Sound: ${u.state}`:"Quiet":"Offline"}</p>
            </div>
            ${n?d`<button class="btn danger" @click=${()=>this._call("siren","turn_off",o.entity_id)}>${h(j1,18)} Stop</button>`:d`<button class="btn" ?disabled=${!F(o)} @click=${()=>this._confirmThen(s,()=>this._call("siren","turn_on",o.entity_id))}>
                  ${this._confirm===s?"Tap again to sound":"Test"}
                </button>`}
            <button class="btn round" aria-label="More options" @click=${()=>r1(this,o.entity_id)}>${h(S1,18)}</button>
          </div>`})}
      </div>
    </section>`}_peopleCard(){let r=U3(this.hass,"person").map(o=>this.hass.states[o]).filter(o=>o!==void 0);if(r.length===0)return c;let i=r.filter(o=>o.state==="home").length;return d`<section class="panel card">
      <div class="row">
        <span class=${i?"green":"muted"}>${h(t4,26)}</span>
        <h2 class="heading">People</h2>
        <span class="spacer"></span>
        <span class="muted small">${i?`${i} home`:"Nobody home"}</span>
      </div>
      <div class="people">
        ${r.map(o=>{let n=_(o,"entity_picture"),s=o.state==="home";return d`<div class="person ${s?"home":""}">
            ${n?d`<img src=${this.hass.hassUrl(n)} alt="" />`:d`<span class="avatar">${h(s?w7:k7,28)}</span>`}
            <b>${N(o)}</b>
            <span class="muted tiny">${this.hass.formatEntityState?.(o)??o.state}</span>
          </div>`})}
      </div>
    </section>`}render(){return d`
      <div class="columns">
        ${this._camera()}
        <div class="stack">${this._peopleCard()} ${this._activityCard()}</div>
      </div>
      ${this._sirensCard()}
    `}static{this.styles=[Q,e1,W`
      .grow {
        flex: 1;
        min-width: 0;
      }
      .columns > .camera-card {
        flex: 2 1 520px;
      }
      .stack {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .camera {
        position: relative;
        padding: 0;
        aspect-ratio: 16 / 9;
        border-radius: 12px;
        overflow: hidden;
        border: 1px solid var(--hp-line);
        background: linear-gradient(160deg, #0e1c2b, #060c14);
        display: grid;
        place-items: center;
        box-shadow: 0 0 22px rgba(56, 225, 255, 0.14);
      }
      .camera img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .live {
        position: absolute;
        right: 12px;
        bottom: 12px;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 6px 12px;
        border-radius: 999px;
        background: rgba(4, 8, 15, 0.75);
        border: 1px solid rgba(56, 225, 255, 0.5);
        font-size: 12px;
      }
      .cam-empty {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        color: var(--hp-muted);
        font-size: 13px;
        padding: 0 20px;
        text-align: center;
      }
      .facts {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
      }
      .facts .label {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .volume {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .timeline {
        max-height: 420px;
        overflow-y: auto;
      }
      .day {
        margin-top: 4px;
      }
      .dot {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        flex: none;
      }
      .ring .dot {
        color: var(--hp-amber);
        background: rgba(255, 181, 71, 0.12);
      }
      .motion .dot {
        color: var(--hp-cyan);
        background: rgba(56, 225, 255, 0.1);
      }
      .sounding {
        border-color: rgba(255, 107, 74, 0.7);
        box-shadow: 0 0 18px rgba(255, 107, 74, 0.3);
      }
      .people {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
      }
      .person {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        min-width: 90px;
      }
      .person img,
      .avatar {
        width: 56px;
        height: 56px;
        border-radius: 50%;
        object-fit: cover;
        border: 2px solid #5b7a99;
        display: grid;
        place-items: center;
        color: var(--hp-muted);
      }
      .person.home img,
      .person.home .avatar {
        border-color: var(--hp-green);
        box-shadow: 0 0 14px rgba(61, 245, 160, 0.4);
      }
    `]}};K("hp-security-view",n0);var D5=20;function k9(a){let e=[];for(let r of Object.values(a.states)){if(!r||E(r.entity_id)!=="sensor"||_(r,"device_class")!=="battery")continue;let i=Number.parseFloat(r.state);if(!Number.isFinite(i))continue;let o=a.entities[r.entity_id]?.device_id;e.push({entity:r,name:o?c1(a,o):N(r),level:i})}return e.sort((r,i)=>r.level-i.level)}var aC=new Set(["update","button","event","scene","notify","image","tts","stt"]);function P9(a){let e=new Map;for(let i of Object.values(a.entities)){if(!i?.device_id||i.entity_category||i.hidden||aC.has(E(i.entity_id)))continue;let o=a.states[i.entity_id];if(!o)continue;let n=e.get(i.device_id)??{total:0,down:[]};n.total+=1,o.state==="unavailable"&&n.down.push(o.entity_id),e.set(i.device_id,n)}let r=[];for(let[i,o]of e)o.total>0&&o.down.length===o.total&&r.push({deviceId:i,name:c1(a,i),entities:o.down});return r.sort((i,o)=>i.name.localeCompare(o.name))}function T9(a){return Object.values(a.states).filter(e=>e!==void 0&&E(e.entity_id)==="update"&&e.state==="on").sort((e,r)=>N(e).localeCompare(N(r)))}var A0=class extends I{static{this.properties={hass:{attribute:!1},now:{attribute:!1}}}constructor(){super(),this.now=new Date}_sensor(e){return this.hass.states[e]}_updates(){let e=T9(this.hass);return d`<section class="panel card">
      <div class="row">
        <span class=${e.length?"amber":"green"}>${h(J7,24)}</span>
        <h2 class="heading">Updates</h2>
        <span class="spacer"></span>
        <span class="chip ${e.length?"warm":"good"}">${e.length||"Up to date"}</span>
      </div>
      ${e.length===0?d`<p class="empty">Everything is up to date.</p>`:d`<div class="list">
            ${e.map(r=>d`<button class="item link" @click=${()=>r1(this,r.entity_id)}>
                <span class="grow ellipsis">${_(r,"title")||N(r)}</span>
                <span class="muted small">${_(r,"installed_version")??""} → <b class="amber">${_(r,"latest_version")??""}</b></span>
              </button>`)}
          </div>
          <p class="muted tiny">Tap an update to read its release notes and install it.</p>`}
    </section>`}_when(e){if(!F(e))return"\u2013";let r=new Date(e.state);if(!Number.isFinite(r.getTime()))return e.state;let i=this.hass.config.time_zone;return`${N1(r,this.now,i)} ${V1(r,i)}`}_backups(){let e=this._sensor("sensor.backup_last_successful_automatic_backup"),r=this._sensor("sensor.backup_next_scheduled_automatic_backup"),i=this._sensor("sensor.backup_last_successful_automatic_backup_size"),o=this._sensor("sensor.backup_backup_manager_state");if(!e&&!r)return c;let n=F(e)?new Date(e.state):null,s=!n||this.now.getTime()-n.getTime()>2*864e5,p=u=>u?this.hass.formatEntityState?.(u)??u.state:"\u2013";return d`<section class="panel card">
      <div class="row">
        <span class=${s?"red":"green"}>${h(P7,24)}</span>
        <h2 class="heading">Backups</h2>
        <span class="spacer"></span>
        <span class="chip ${s?"bad":"good"}">${s?"Overdue":"OK"}</span>
      </div>
      <div class="facts">
        <div class="tile"><p class="label">Last backup</p><p class="stat">${n?v2(n.toISOString(),this.now):"Never"}</p></div>
        <div class="tile"><p class="label">Next</p><p class="stat">${this._when(r)}</p></div>
        <div class="tile"><p class="label">Size</p><p class="stat">${F(i)?`${Number(i.state).toFixed(0)} MiB`:"\u2013"}</p></div>
        <div class="tile"><p class="label">Status</p><p class="stat">${p(o)}</p></div>
      </div>
    </section>`}_network(){let e=Object.values(this.hass.states).find(n=>n!==void 0&&E(n.entity_id)==="binary_sensor"&&n.entity_id.includes("wan_status")),r=Object.values(this.hass.states).filter(n=>n!==void 0&&_(n,"device_class")==="data_rate"&&E(n.entity_id)==="sensor");if(!e&&r.length===0)return c;let i=e?.state==="on",o=n=>{let s=Number.parseFloat(n.state),p=_(n,"unit_of_measurement")??"",u={"B/s":1,"KiB/s":1024,"kB/s":1e3,"MiB/s":1024**2,"MB/s":1e3**2};return Number.isFinite(s)?s*(u[p]??1):0};return d`<section class="panel card">
      <div class="row">
        <span class=${i?"green":"red"}>${h(e4,24)}</span>
        <h2 class="heading">Internet</h2>
        <span class="spacer"></span>
        ${e?d`<span class="chip ${i?"good":"bad"}">${i?"Connected":"Down"}</span>`:c}
      </div>
      <div class="facts">
        ${r.map(n=>d`<div class="tile">
            <p class="label">${N(n).replace(/^.*?(download|upload)/i,"$1")}</p>
            <p class="stat">${F(n)?c2(o(n)):"\u2013"}</p>
          </div>`)}
      </div>
    </section>`}_offline(){let e=P9(this.hass);return d`<section class="panel card">
      <div class="row">
        <span class=${e.length?"red":"green"}>${h(e.length?g3:$7,24)}</span>
        <h2 class="heading">Devices</h2>
        <span class="spacer"></span>
        <span class="chip ${e.length?"bad":"good"}">${e.length?`${e.length} offline`:"All online"}</span>
      </div>
      ${e.length===0?d`<p class="empty">Every device is responding.</p>`:d`<div class="list">
            ${e.map(r=>d`<button class="item link" @click=${()=>r.entities[0]&&r1(this,r.entities[0])}>
                <span class="red">${h(g3,18)}</span>
                <span class="grow ellipsis">${r.name}</span>
                <span class="muted tiny">${r.entities.length} entit${r.entities.length===1?"y":"ies"}</span>
              </button>`)}
          </div>`}
    </section>`}_batteries(){let e=k9(this.hass);if(e.length===0)return c;let r=e.filter(i=>i.level<=D5).length;return d`<section class="panel card">
      <div class="row">
        <span class=${r?"red":"green"}>${h(r?R7:d2,24)}</span>
        <h2 class="heading">Batteries</h2>
        <span class="spacer"></span>
        <span class="chip ${r?"bad":"good"}">${r?`${r} low`:"All good"}</span>
      </div>
      <div class="list">
        ${e.map(i=>d`<div class="item">
            <div class="grow">
              <div class="row"><span class="grow ellipsis">${i.name}</span><b class=${i.level<=D5?"red":""}>${i.level}%</b></div>
              <div class="meter ${i.level<=D5?"bad":i.level<=40?"warm":""}"><div style="width:${i.level}%"></div></div>
            </div>
          </div>`)}
      </div>
    </section>`}render(){return d`
      <div class="columns">${this._updates()} ${this._backups()}</div>
      <div class="columns">${this._offline()} ${this._batteries()} ${this._network()}</div>
    `}static{this.styles=[Q,e1,W`
      .grow {
        flex: 1;
        min-width: 0;
      }
      .facts {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
        gap: 8px;
      }
      .link {
        width: 100%;
        text-align: left;
        color: inherit;
      }
      .link:hover {
        border-color: rgba(56, 225, 255, 0.5);
      }
      .meter {
        margin-top: 6px;
      }
    `]}};K("hp-system-view",A0);function I1(a,e){return a?.attributes[e]}var s0=class extends I{static{this.properties={hass:{attribute:!1},config:{attribute:!1},hourly:{attribute:!1},daily:{attribute:!1},nowcast:{attribute:!1}}}constructor(){super(),this.hourly=[],this.daily=[]}_nowcastChart(e){let r=this.hass.config.time_zone,i=Math.max(1,...e.steps.map(o=>o.precipitation));return d`
      <div class="nowcast">
        ${e.steps.map((o,n)=>d`<div class="bar-col" title="${o.precipitation} mm">
            <div class="bar" style="height:${Math.max(2,o.precipitation/i*100)}%"></div>
            <span>${n%2===0?Y2(o.time,r):""}</span>
          </div>`)}
      </div>
    `}_daily(){if(this.daily.length===0)return c;let e=this.daily.map(p=>p.templow??p.temperature??0),r=this.daily.map(p=>p.temperature??0),i=Math.min(...e),o=Math.max(...r),n=Math.max(1,o-i),s=this.hass.config.time_zone;return d`
      <section class="panel card">
        <h2 class="heading">Next 7 days</h2>
        <ul class="days">
          ${this.daily.slice(0,7).map((p,u)=>{let Z=p.templow??p.temperature??0,g=p.temperature??Z;return d`<li>
              <span class="day">${u===0?"Today":k5(p.datetime,s)}</span>
              <span class="dicon">${h(L2(p.condition),22,V2(p.condition))}</span>
              <span class="low">${Math.round(Z)}°</span>
              <span class="range">
                <span style="left:${(Z-i)/n*100}%;right:${100-(g-i)/n*100}%"></span>
              </span>
              <span class="high">${Math.round(g)}°</span>
              <span class="pp">${p.precipitation?`${p.precipitation} mm`:""}</span>
            </li>`})}
        </ul>
      </section>
    `}render(){let e=this.config.weather_entity?this.hass.states[this.config.weather_entity]:void 0,r=this.hass.config.time_zone,i=I1(e,"wind_bearing");return d`
      <div class="grid">
        <section class="panel card radar">
          <div class="row">
            <h2 class="heading">Rainfall radar</h2>
            <span class="spacer"></span>
            <span class="label">Last 2 hours · every 10 min</span>
          </div>
          <hp-radar-map .hass=${this.hass}></hp-radar-map>
        </section>
        <div class="col">
          <section class="panel card">
            <h2 class="heading">Now</h2>
            ${e?d`<div class="row">
                    <span class="cond">${h(L2(e.state),60)}</span>
                    <div>
                      <p class="display big">${I1(e,"temperature")??"\u2013"}<small> °C</small></p>
                      <p class="muted">${V2(e.state)}</p>
                    </div>
                  </div>
                  <div class="facts">
                    <div class="tile"><p class="label">Humidity</p><p class="stat">${I1(e,"humidity")??"\u2013"} %</p></div>
                    <div class="tile">
                      <p class="label">Wind</p>
                      <p class="stat">${h(I2,16)} ${I1(e,"wind_speed")??"\u2013"} ${I1(e,"wind_speed_unit")??""}${i!==void 0?` ${J4(i)}`:""}</p>
                    </div>
                    <div class="tile"><p class="label">Pressure</p><p class="stat">${I1(e,"pressure")??"\u2013"} ${I1(e,"pressure_unit")??""}</p></div>
                    <div class="tile"><p class="label">Dew point</p><p class="stat">${I1(e,"dew_point")??"\u2013"}°</p></div>
                  </div>`:d`<p class="empty">Choose a weather entity in the integration's settings.</p>`}
          </section>
          <section class="panel card">
            <div class="row"><h2 class="heading">Rain · next 3 hours</h2>${h(s4,18)}</div>
            ${this.nowcast?d`<p class="summary ${this.nowcast.raining_now?"wet":""}">${this.nowcast.summary}</p>
                  ${this._nowcastChart(this.nowcast)}`:d`<p class="empty">Loading the rain forecast…</p>`}
          </section>
        </div>
      </div>
      ${this.hourly.length?d`<section class="panel card">
            <h2 class="heading">Next 24 hours</h2>
            <div class="hours">
              ${this.hourly.slice(0,24).map(o=>d`<div>
                  <span class="muted">${Y2(o.datetime,r)}</span>
                  ${h(L2(o.condition),22)}
                  <b>${o.temperature!==void 0?Math.round(o.temperature):"\u2013"}°</b>
                  <span class="rain">${o.precipitation??0} mm</span>
                </div>`)}
            </div>
          </section>`:c}
      ${this._daily()}
    `}static{this.styles=[Q,W`
      :host {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      p {
        margin: 0;
      }
      .grid {
        display: flex;
        flex-wrap: wrap;
        gap: 14px;
      }
      .card {
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        min-width: 0;
      }
      .radar {
        flex: 3 1 520px;
        --hp-radar-height: min(62vh, 560px);
      }
      .col {
        flex: 1 1 300px;
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-width: 0;
      }
      .cond {
        color: #9db8d6;
      }
      .big {
        font-size: 48px;
        line-height: 1;
      }
      .big small {
        font-size: 22px;
      }
      .facts {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
      }
      .stat {
        margin-top: 2px;
        font-size: 15px;
        font-weight: 600;
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .summary {
        font-size: 15px;
        color: var(--hp-cyan-soft);
      }
      .summary.wet {
        color: var(--hp-amber);
      }
      .nowcast {
        display: grid;
        grid-template-columns: repeat(12, minmax(0, 1fr));
        gap: 4px;
        height: 120px;
        align-items: end;
      }
      .bar-col {
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        align-items: center;
        gap: 4px;
        font-size: 9px;
        color: var(--hp-muted);
      }
      .bar {
        width: 100%;
        border-radius: 4px 4px 0 0;
        background: linear-gradient(180deg, #38e1ff, rgba(56, 225, 255, 0.25));
        box-shadow: 0 0 10px rgba(56, 225, 255, 0.35);
      }
      .bar-col span {
        height: 12px;
        white-space: nowrap;
      }
      .hours {
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: 64px;
        gap: 6px;
        overflow-x: auto;
        padding-bottom: 6px;
      }
      .hours div {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        font-size: 12px;
        color: #9db8d6;
        padding: 8px 0;
        border: 1px solid var(--hp-line-soft);
        border-radius: 10px;
      }
      .hours b {
        color: var(--hp-text);
      }
      .rain {
        color: var(--hp-cyan);
        font-size: 10px;
      }
      .days {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .days li {
        display: grid;
        grid-template-columns: 56px 28px 36px 1fr 36px 56px;
        align-items: center;
        gap: 10px;
        font-size: 14px;
        min-height: 36px;
      }
      .day {
        font-weight: 600;
      }
      .dicon {
        color: #9db8d6;
        display: grid;
      }
      .low {
        color: var(--hp-muted);
        text-align: right;
      }
      .range {
        position: relative;
        height: 6px;
        border-radius: 6px;
        background: rgba(56, 225, 255, 0.1);
      }
      .range span {
        position: absolute;
        top: 0;
        bottom: 0;
        border-radius: 6px;
        background: linear-gradient(90deg, #38e1ff, #ffb547);
        box-shadow: 0 0 8px rgba(255, 181, 71, 0.4);
      }
      .pp {
        font-size: 11px;
        color: var(--hp-cyan);
      }
    `]}};K("hp-weather-view",s0);var E9=[{id:"overview",label:"Overview",icon:a4},{id:"lighting",label:"Lighting",icon:G7},{id:"climate",label:"Climate",icon:M4},{id:"appliances",label:"Appliances",icon:A4},{id:"security",label:"Security",icon:r4},{id:"cleaning",label:"Cleaning",icon:z2},{id:"media",label:"Media",icon:X7},{id:"calendar",label:"Calendar",icon:D2},{id:"weather",label:"Weather",icon:c4},{id:"system",label:"System",icon:N7,admin:!0}],B9="home-panel:page";function R9(a){return E9.some(e=>e.id===a)}var nC=15e3,AC=10*6e4,d0=class extends I{constructor(){super();this._unsubs=[];this._started=!1;this.narrow=!1;let r=window.localStorage.getItem(B9);this._page=R9(r)?r:"overview",this._hourly=[],this._daily=[],this._now=new Date,K4()}static{this.properties={hass:{attribute:!1},narrow:{type:Boolean},_page:{state:!0},_config:{state:!0},_configError:{state:!0},_hourly:{state:!0},_daily:{state:!0},_nowcast:{state:!0},_now:{state:!0}}}connectedCallback(){super.connectedCallback(),this._clock=window.setInterval(()=>{this._now=new Date},nC),this._started&&this._start()}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._clock),this._stop()}willUpdate(r){r.has("hass")&&this.hass&&!this._started&&(this._started=!0,this._start())}updated(r){(r.has("_page")||r.has("narrow"))&&this.renderRoot.querySelector(".tabs .active")?.scrollIntoView({inline:"center",block:"nearest"})}_start(){this._loadConfig(),this._loadNowcast(),window.clearInterval(this._nowcastTimer),this._nowcastTimer=window.setInterval(()=>{this._loadNowcast()},AC)}_stop(){window.clearInterval(this._nowcastTimer);for(let r of this._unsubs)r.then(i=>i()).catch(()=>{});this._unsubs=[]}async _loadConfig(){if(this.hass)try{this._config=await this.hass.callWS({type:"home_panel/config"}),this._configError=void 0,this._subscribeForecasts()}catch(r){this._configError="Home Panel isn't set up. Add the Home Panel integration in Settings.",console.warn("home-panel: config",r)}}_subscribeForecasts(){let r=this.hass,i=this._config?.weather_entity;if(!(!r||!i))for(let o of["hourly","daily"])this._unsubs.push(r.connection.subscribeMessage(n=>{let s=n.forecast??[];o==="hourly"?this._hourly=s:this._daily=s},{type:"weather/subscribe_forecast",entity_id:i,forecast_type:o}).catch(n=>(console.warn(`home-panel: ${o} forecast`,n),()=>{})))}async _loadNowcast(){if(this.hass)try{this._nowcast=await this.hass.callWS({type:"home_panel/nowcast"})}catch(r){console.warn("home-panel: nowcast",r)}}_pages(){let r=this.hass?.user?.is_admin===!0;return E9.filter(i=>!i.admin||r)}_go(r){this._page=r,window.localStorage.setItem(B9,r),this.renderRoot.querySelector("main")?.scrollTo({top:0})}_onNavigate(r){R9(r.detail)&&this._go(r.detail)}_toggleMenu(){this.dispatchEvent(new Event("hass-toggle-menu",{bubbles:!0,composed:!0}))}_unavailableCount(){if(!this.hass)return 0;let r=[...this._config?.heater_entities??[],...this._config?.control_entities??[],...this._config?.status_entities??[]];return new Set(r).size===0?0:[...new Set(r)].filter(i=>{let o=this.hass?.states[i]?.state;return o===void 0||o==="unavailable"}).length}_header(){let r=this.hass;if(!r)return c;let i=r.config.time_zone,o=this._config?.weather_entity?r.states[this._config.weather_entity]:void 0,n=r.user?.name?.split(" ")[0];return d`
      <header class="panel header">
        ${this.narrow?d`<button class="icon-btn" @click=${this._toggleMenu} aria-label="Open Home Assistant menu">${h(j7)}</button>`:c}
        <span class="brand display">${this.narrow?V1(this._now,i):"HOME"}</span>
        <span class="muted greet">${Y4(this._now,i)}${n?`, ${n}`:""}</span>
        <span class="spacer"></span>
        ${o?d`<span class="fact"><span class="label">Outside</span> ${o.attributes.temperature} °C · ${V2(o.state)}</span>
              <span class="fact wide"><span class="label">Humidity</span> ${o.attributes.humidity} %</span>
              <span class="fact wide"><span class="label">Wind</span> ${o.attributes.wind_speed} ${o.attributes.wind_speed_unit}</span>`:c}
      </header>
    `}_nav(){let r=this.hass?.config.time_zone,i=this._unavailableCount();return d`
      <nav class="panel nav" aria-label="Home Panel pages">
        <div class="logo">${h(U7,40)}</div>
        ${this._pages().map(o=>d`<button
            class="nav-btn ${this._page===o.id?"active":""}"
            aria-current=${this._page===o.id?"page":"false"}
            @click=${()=>this._go(o.id)}
          >
            ${h(o.icon,20)}<span>${o.label}</span>
          </button>`)}
        <span class="spacer"></span>
        <div class="clock">
          <p class="display time">${V1(this._now,r)}</p>
          <p class="muted date">${j4(this._now,r)}</p>
        </div>
        <div class="status">
          <span><b class="ok">●</b> Home Assistant connected</span>
          ${i?d`<span><b class="warn">●</b> ${i} panel device${i===1?"":"s"} offline</span>`:d`<span><b class="ok">●</b> All panel devices online</span>`}
        </div>
      </nav>
    `}_view(r){let i=this.hass;if(!i)return c;switch(this._pages().some(n=>n.id===this._page)?this._page:"overview"){case"lighting":return d`<hp-lighting-view .hass=${i}></hp-lighting-view>`;case"climate":return d`<hp-climate-view .hass=${i} .config=${r} .now=${this._now}></hp-climate-view>`;case"appliances":return d`<hp-appliances-view .hass=${i} .config=${r} .now=${this._now}></hp-appliances-view>`;case"security":return d`<hp-security-view .hass=${i} .config=${r} .now=${this._now}></hp-security-view>`;case"cleaning":return d`<hp-cleaning-view .hass=${i}></hp-cleaning-view>`;case"media":return d`<hp-media-view .hass=${i} .config=${r} .now=${this._now}></hp-media-view>`;case"calendar":return d`<hp-calendar-view .hass=${i} .config=${r} .now=${this._now}></hp-calendar-view>`;case"system":return d`<hp-system-view .hass=${i} .now=${this._now}></hp-system-view>`;case"weather":return d`<hp-weather-view
          .hass=${i}
          .config=${r}
          .hourly=${this._hourly}
          .daily=${this._daily}
          .nowcast=${this._nowcast}
        ></hp-weather-view>`;default:return d`<hp-overview
          .hass=${i}
          .config=${r}
          .hourly=${this._hourly}
          .nowcast=${this._nowcast}
          .now=${this._now}
          @hp-navigate=${this._onNavigate}
        ></hp-overview>`}}render(){if(!this.hass)return c;let r=this._configError?d`<section class="panel notice">${this._configError}</section>`:this._config?this._view(this._config):d`<section class="panel notice">Loading…</section>`;return d`
      <div class="layout ${this.narrow?"narrow":""}">
        ${this.narrow?c:this._nav()}
        <main>
          ${this._header()}
          ${this.narrow?d`<div class="tabs" role="tablist">
                ${this._pages().map(i=>d`<button
                    role="tab"
                    aria-selected=${this._page===i.id?"true":"false"}
                    class=${this._page===i.id?"active":""}
                    @click=${()=>this._go(i.id)}
                  >
                    ${h(i.icon,18)} ${i.label}
                  </button>`)}
              </div>`:c}
          ${r}
        </main>
      </div>
    `}static{this.styles=[Q,W`
      :host {
        display: block;
        min-height: 100vh;
        background: radial-gradient(1200px 600px at 55% 20%, #0b1e33 0%, #04080f 60%) fixed, #04080f;
      }
      p {
        margin: 0;
      }
      .layout {
        display: flex;
        gap: 14px;
        padding: 14px;
        min-height: 100vh;
        align-items: flex-start;
      }
      .layout.narrow {
        padding: 8px;
      }
      main {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .nav {
        position: sticky;
        top: 14px;
        width: 190px;
        flex: none;
        min-height: calc(100vh - 28px);
        padding: 14px 10px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .logo {
        display: grid;
        place-items: center;
        height: 64px;
        margin-bottom: 8px;
        color: var(--hp-cyan);
        filter: drop-shadow(0 0 8px #38e1ff);
      }
      .nav-btn {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        min-height: 46px;
        padding: 0 14px;
        border-radius: 10px;
        border: 1px solid rgba(56, 225, 255, 0.12);
        background: rgba(56, 225, 255, 0.02);
        color: #c9dcef;
        font-size: 14px;
        text-align: left;
      }
      .nav-btn.active {
        border-color: rgba(56, 225, 255, 0.7);
        background: rgba(56, 225, 255, 0.12);
        color: var(--hp-cyan-soft);
        box-shadow: 0 0 16px rgba(56, 225, 255, 0.35);
      }
      .clock {
        text-align: center;
        margin-top: 18px;
      }
      .time {
        font-size: 40px;
        text-shadow: 0 0 14px rgba(56, 225, 255, 0.5);
      }
      .date {
        font-size: 12px;
        margin-bottom: 12px;
      }
      .status {
        border-top: 1px solid var(--hp-line-soft);
        padding-top: 12px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        font-size: 12px;
        color: var(--hp-muted);
      }
      .ok {
        color: var(--hp-green);
      }
      .warn {
        color: var(--hp-amber);
      }
      .header {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px 22px;
        padding: 10px 18px;
        min-height: 60px;
      }
      .brand {
        font-size: 20px;
        letter-spacing: 2px;
      }
      .greet {
        font-size: 13px;
      }
      .fact {
        font-size: 14px;
      }
      .icon-btn {
        width: 44px;
        height: 44px;
        border-radius: 10px;
        border: 1px solid rgba(56, 225, 255, 0.3);
        background: rgba(56, 225, 255, 0.06);
        display: grid;
        place-items: center;
      }
      .tabs {
        display: flex;
        gap: 8px;
        overflow-x: auto;
        scrollbar-width: none;
        padding-bottom: 2px;
      }
      .tabs button {
        flex: none;
        padding: 0 14px;
        min-height: 44px;
        border-radius: 10px;
        border: 1px solid var(--hp-line-soft);
        background: rgba(7, 16, 28, 0.8);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
      }
      .tabs button.active {
        border-color: rgba(56, 225, 255, 0.7);
        color: var(--hp-cyan-soft);
        box-shadow: 0 0 12px rgba(56, 225, 255, 0.3);
      }
      .notice {
        padding: 24px;
        color: var(--hp-muted);
      }
      @media (max-width: 700px) {
        .fact.wide,
        .greet {
          display: none;
        }
      }
    `]}};K("home-panel",d0);export{d0 as HomePanel};
/*! Bundled license information:

leaflet/dist/leaflet-src.js:
  (* @preserve
   * Leaflet 1.9.4, a JS library for interactive maps. https://leafletjs.com
   * (c) 2010-2023 Vladimir Agafonkin, (c) 2010-2011 CloudMade
   *)

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
