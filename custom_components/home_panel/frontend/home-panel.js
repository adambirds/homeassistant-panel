var J6=Object.create;var Z7=Object.defineProperty;var X6=Object.getOwnPropertyDescriptor;var C8=Object.getOwnPropertyNames;var H8=Object.getPrototypeOf,V8=Object.prototype.hasOwnProperty;var L8=(a,t)=>()=>{try{return t||a((t={exports:{}}).exports,t),t.exports}catch(r){throw t=0,r}};var e8=(a,t,r,M)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of C8(t))!V8.call(a,o)&&o!==r&&Z7(a,o,{get:()=>t[o],enumerable:!(M=X6(t,o))||M.enumerable});return a};var t8=(a,t,r)=>(r=a!=null?J6(H8(a)):{},e8(t||!a||!a.__esModule?Z7(r,"default",{value:a,enumerable:!0}):r,a));var l9=L8((T5,d9)=>{(function(a,t){typeof T5=="object"&&typeof d9<"u"?t(T5):typeof define=="function"&&define.amd?define(["exports"],t):(a=typeof globalThis<"u"?globalThis:a||self,t(a.leaflet={}))})(T5,(function(a){"use strict";var t="1.9.4";function r(C){var H,V,e,i;for(V=1,e=arguments.length;V<e;V++){i=arguments[V];for(H in i)C[H]=i[H]}return C}var M=Object.create||(function(){function C(){}return function(H){return C.prototype=H,new C}})();function o(C,H){var V=Array.prototype.slice;if(C.bind)return C.bind.apply(C,V.call(arguments,1));var e=V.call(arguments,2);return function(){return C.apply(H,e.length?e.concat(V.call(arguments)):arguments)}}var A=0;function s(C){return"_leaflet_id"in C||(C._leaflet_id=++A),C._leaflet_id}function p(C,H,V){var e,i,n,d;return d=function(){e=!1,i&&(n.apply(V,i),i=!1)},n=function(){e?i=arguments:(C.apply(V,arguments),setTimeout(d,H),e=!0)},n}function u(C,H,V){var e=H[1],i=H[0],n=e-i;return C===e&&V?C:((C-i)%n+n)%n+i}function h(){return!1}function g(C,H){if(H===!1)return C;var V=Math.pow(10,H===void 0?6:H);return Math.round(C*V)/V}function S(C){return C.trim?C.trim():C.replace(/^\s+|\s+$/g,"")}function b(C){return S(C).split(/\s+/)}function T(C,H){Object.prototype.hasOwnProperty.call(C,"options")||(C.options=C.options?M(C.options):{});for(var V in H)C.options[V]=H[V];return C.options}function z1(C,H,V){var e=[];for(var i in C)e.push(encodeURIComponent(V?i.toUpperCase():i)+"="+encodeURIComponent(C[i]));return(!H||H.indexOf("?")===-1?"?":"&")+e.join("&")}var S9=/\{ *([\w_ -]+) *\}/g;function M0(C,H){return C.replace(S9,function(V,e){var i=H[e];if(i===void 0)throw new Error("No value provided for variable "+V);return typeof i=="function"&&(i=i(H)),i})}var p1=Array.isArray||function(C){return Object.prototype.toString.call(C)==="[object Array]"};function R5(C,H){for(var V=0;V<C.length;V++)if(C[V]===H)return V;return-1}var K2="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function E5(C){return window["webkit"+C]||window["moz"+C]||window["ms"+C]}var o0=0;function a0(C){var H=+new Date,V=Math.max(0,16-(H-o0));return o0=H+V,window.setTimeout(C,V)}var F5=window.requestAnimationFrame||E5("RequestAnimationFrame")||a0,n0=window.cancelAnimationFrame||E5("CancelAnimationFrame")||E5("CancelRequestAnimationFrame")||function(C){window.clearTimeout(C)};function e1(C,H,V){if(V&&F5===a0)C.call(H);else return F5.call(window,o(C,H))}function n1(C){C&&n0.call(window,C)}var g9={__proto__:null,extend:r,create:M,bind:o,get lastId(){return A},stamp:s,throttle:p,wrapNum:u,falseFn:h,formatNum:g,trim:S,splitWords:b,setOptions:T,getParamString:z1,template:M0,isArray:p1,indexOf:R5,emptyImageUrl:K2,requestFn:F5,cancelFn:n0,requestAnimFrame:e1,cancelAnimFrame:n1};function Z1(){}Z1.extend=function(C){var H=function(){T(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},V=H.__super__=this.prototype,e=M(V);e.constructor=H,H.prototype=e;for(var i in this)Object.prototype.hasOwnProperty.call(this,i)&&i!=="prototype"&&i!=="__super__"&&(H[i]=this[i]);return C.statics&&r(H,C.statics),C.includes&&(_9(C.includes),r.apply(null,[e].concat(C.includes))),r(e,C),delete e.statics,delete e.includes,e.options&&(e.options=V.options?M(V.options):{},r(e.options,C.options)),e._initHooks=[],e.callInitHooks=function(){if(!this._initHooksCalled){V.callInitHooks&&V.callInitHooks.call(this),this._initHooksCalled=!0;for(var n=0,d=e._initHooks.length;n<d;n++)e._initHooks[n].call(this)}},H},Z1.include=function(C){var H=this.prototype.options;return r(this.prototype,C),C.options&&(this.prototype.options=H,this.mergeOptions(C.options)),this},Z1.mergeOptions=function(C){return r(this.prototype.options,C),this},Z1.addInitHook=function(C){var H=Array.prototype.slice.call(arguments,1),V=typeof C=="function"?C:function(){this[C].apply(this,H)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(V),this};function _9(C){if(!(typeof L>"u"||!L||!L.Mixin)){C=p1(C)?C:[C];for(var H=0;H<C.length;H++)C[H]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var a1={on:function(C,H,V){if(typeof C=="object")for(var e in C)this._on(e,C[e],H);else{C=b(C);for(var i=0,n=C.length;i<n;i++)this._on(C[i],H,V)}return this},off:function(C,H,V){if(!arguments.length)delete this._events;else if(typeof C=="object")for(var e in C)this._off(e,C[e],H);else{C=b(C);for(var i=arguments.length===1,n=0,d=C.length;n<d;n++)i?this._off(C[n]):this._off(C[n],H,V)}return this},_on:function(C,H,V,e){if(typeof H!="function"){console.warn("wrong listener type: "+typeof H);return}if(this._listens(C,H,V)===!1){V===this&&(V=void 0);var i={fn:H,ctx:V};e&&(i.once=!0),this._events=this._events||{},this._events[C]=this._events[C]||[],this._events[C].push(i)}},_off:function(C,H,V){var e,i,n;if(this._events&&(e=this._events[C],!!e)){if(arguments.length===1){if(this._firingCount)for(i=0,n=e.length;i<n;i++)e[i].fn=h;delete this._events[C];return}if(typeof H!="function"){console.warn("wrong listener type: "+typeof H);return}var d=this._listens(C,H,V);if(d!==!1){var m=e[d];this._firingCount&&(m.fn=h,this._events[C]=e=e.slice()),e.splice(d,1)}}},fire:function(C,H,V){if(!this.listens(C,V))return this;var e=r({},H,{type:C,target:this,sourceTarget:H&&H.sourceTarget||this});if(this._events){var i=this._events[C];if(i){this._firingCount=this._firingCount+1||1;for(var n=0,d=i.length;n<d;n++){var m=i[n],v=m.fn;m.once&&this.off(C,v,m.ctx),v.call(m.ctx||this,e)}this._firingCount--}}return V&&this._propagateEvent(e),this},listens:function(C,H,V,e){typeof C!="string"&&console.warn('"string" type argument expected');var i=H;typeof H!="function"&&(e=!!H,i=void 0,V=void 0);var n=this._events&&this._events[C];if(n&&n.length&&this._listens(C,i,V)!==!1)return!0;if(e){for(var d in this._eventParents)if(this._eventParents[d].listens(C,H,V,e))return!0}return!1},_listens:function(C,H,V){if(!this._events)return!1;var e=this._events[C]||[];if(!H)return!!e.length;V===this&&(V=void 0);for(var i=0,n=e.length;i<n;i++)if(e[i].fn===H&&e[i].ctx===V)return i;return!1},once:function(C,H,V){if(typeof C=="object")for(var e in C)this._on(e,C[e],H,!0);else{C=b(C);for(var i=0,n=C.length;i<n;i++)this._on(C[i],H,V,!0)}return this},addEventParent:function(C){return this._eventParents=this._eventParents||{},this._eventParents[s(C)]=C,this},removeEventParent:function(C){return this._eventParents&&delete this._eventParents[s(C)],this},_propagateEvent:function(C){for(var H in this._eventParents)this._eventParents[H].fire(C.type,r({layer:C.target,propagatedFrom:C.target},C),!0)}};a1.addEventListener=a1.on,a1.removeEventListener=a1.clearAllEventListeners=a1.off,a1.addOneTimeEventListener=a1.once,a1.fireEvent=a1.fire,a1.hasEventListeners=a1.listens;var u2=Z1.extend(a1);function k(C,H,V){this.x=V?Math.round(C):C,this.y=V?Math.round(H):H}var A0=Math.trunc||function(C){return C>0?Math.floor(C):Math.ceil(C)};k.prototype={clone:function(){return new k(this.x,this.y)},add:function(C){return this.clone()._add(w(C))},_add:function(C){return this.x+=C.x,this.y+=C.y,this},subtract:function(C){return this.clone()._subtract(w(C))},_subtract:function(C){return this.x-=C.x,this.y-=C.y,this},divideBy:function(C){return this.clone()._divideBy(C)},_divideBy:function(C){return this.x/=C,this.y/=C,this},multiplyBy:function(C){return this.clone()._multiplyBy(C)},_multiplyBy:function(C){return this.x*=C,this.y*=C,this},scaleBy:function(C){return new k(this.x*C.x,this.y*C.y)},unscaleBy:function(C){return new k(this.x/C.x,this.y/C.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=A0(this.x),this.y=A0(this.y),this},distanceTo:function(C){C=w(C);var H=C.x-this.x,V=C.y-this.y;return Math.sqrt(H*H+V*V)},equals:function(C){return C=w(C),C.x===this.x&&C.y===this.y},contains:function(C){return C=w(C),Math.abs(C.x)<=Math.abs(this.x)&&Math.abs(C.y)<=Math.abs(this.y)},toString:function(){return"Point("+g(this.x)+", "+g(this.y)+")"}};function w(C,H,V){return C instanceof k?C:p1(C)?new k(C[0],C[1]):C==null?C:typeof C=="object"&&"x"in C&&"y"in C?new k(C.x,C.y):new k(C,H,V)}function K(C,H){if(C)for(var V=H?[C,H]:C,e=0,i=V.length;e<i;e++)this.extend(V[e])}K.prototype={extend:function(C){var H,V;if(!C)return this;if(C instanceof k||typeof C[0]=="number"||"x"in C)H=V=w(C);else if(C=t1(C),H=C.min,V=C.max,!H||!V)return this;return!this.min&&!this.max?(this.min=H.clone(),this.max=V.clone()):(this.min.x=Math.min(H.x,this.min.x),this.max.x=Math.max(V.x,this.max.x),this.min.y=Math.min(H.y,this.min.y),this.max.y=Math.max(V.y,this.max.y)),this},getCenter:function(C){return w((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,C)},getBottomLeft:function(){return w(this.min.x,this.max.y)},getTopRight:function(){return w(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(C){var H,V;return typeof C[0]=="number"||C instanceof k?C=w(C):C=t1(C),C instanceof K?(H=C.min,V=C.max):H=V=C,H.x>=this.min.x&&V.x<=this.max.x&&H.y>=this.min.y&&V.y<=this.max.y},intersects:function(C){C=t1(C);var H=this.min,V=this.max,e=C.min,i=C.max,n=i.x>=H.x&&e.x<=V.x,d=i.y>=H.y&&e.y<=V.y;return n&&d},overlaps:function(C){C=t1(C);var H=this.min,V=this.max,e=C.min,i=C.max,n=i.x>H.x&&e.x<V.x,d=i.y>H.y&&e.y<V.y;return n&&d},isValid:function(){return!!(this.min&&this.max)},pad:function(C){var H=this.min,V=this.max,e=Math.abs(H.x-V.x)*C,i=Math.abs(H.y-V.y)*C;return t1(w(H.x-e,H.y-i),w(V.x+e,V.y+i))},equals:function(C){return C?(C=t1(C),this.min.equals(C.getTopLeft())&&this.max.equals(C.getBottomRight())):!1}};function t1(C,H){return!C||C instanceof K?C:new K(C,H)}function r1(C,H){if(C)for(var V=H?[C,H]:C,e=0,i=V.length;e<i;e++)this.extend(V[e])}r1.prototype={extend:function(C){var H=this._southWest,V=this._northEast,e,i;if(C instanceof I)e=C,i=C;else if(C instanceof r1){if(e=C._southWest,i=C._northEast,!e||!i)return this}else return C?this.extend(E(C)||Y(C)):this;return!H&&!V?(this._southWest=new I(e.lat,e.lng),this._northEast=new I(i.lat,i.lng)):(H.lat=Math.min(e.lat,H.lat),H.lng=Math.min(e.lng,H.lng),V.lat=Math.max(i.lat,V.lat),V.lng=Math.max(i.lng,V.lng)),this},pad:function(C){var H=this._southWest,V=this._northEast,e=Math.abs(H.lat-V.lat)*C,i=Math.abs(H.lng-V.lng)*C;return new r1(new I(H.lat-e,H.lng-i),new I(V.lat+e,V.lng+i))},getCenter:function(){return new I((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new I(this.getNorth(),this.getWest())},getSouthEast:function(){return new I(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(C){typeof C[0]=="number"||C instanceof I||"lat"in C?C=E(C):C=Y(C);var H=this._southWest,V=this._northEast,e,i;return C instanceof r1?(e=C.getSouthWest(),i=C.getNorthEast()):e=i=C,e.lat>=H.lat&&i.lat<=V.lat&&e.lng>=H.lng&&i.lng<=V.lng},intersects:function(C){C=Y(C);var H=this._southWest,V=this._northEast,e=C.getSouthWest(),i=C.getNorthEast(),n=i.lat>=H.lat&&e.lat<=V.lat,d=i.lng>=H.lng&&e.lng<=V.lng;return n&&d},overlaps:function(C){C=Y(C);var H=this._southWest,V=this._northEast,e=C.getSouthWest(),i=C.getNorthEast(),n=i.lat>H.lat&&e.lat<V.lat,d=i.lng>H.lng&&e.lng<V.lng;return n&&d},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(C,H){return C?(C=Y(C),this._southWest.equals(C.getSouthWest(),H)&&this._northEast.equals(C.getNorthEast(),H)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function Y(C,H){return C instanceof r1?C:new r1(C,H)}function I(C,H,V){if(isNaN(C)||isNaN(H))throw new Error("Invalid LatLng object: ("+C+", "+H+")");this.lat=+C,this.lng=+H,V!==void 0&&(this.alt=+V)}I.prototype={equals:function(C,H){if(!C)return!1;C=E(C);var V=Math.max(Math.abs(this.lat-C.lat),Math.abs(this.lng-C.lng));return V<=(H===void 0?1e-9:H)},toString:function(C){return"LatLng("+g(this.lat,C)+", "+g(this.lng,C)+")"},distanceTo:function(C){return k1.distance(this,E(C))},wrap:function(){return k1.wrapLatLng(this)},toBounds:function(C){var H=180*C/40075017,V=H/Math.cos(Math.PI/180*this.lat);return Y([this.lat-H,this.lng-V],[this.lat+H,this.lng+V])},clone:function(){return new I(this.lat,this.lng,this.alt)}};function E(C,H,V){return C instanceof I?C:p1(C)&&typeof C[0]!="object"?C.length===3?new I(C[0],C[1],C[2]):C.length===2?new I(C[0],C[1]):null:C==null?C:typeof C=="object"&&"lat"in C?new I(C.lat,"lng"in C?C.lng:C.lon,C.alt):H===void 0?null:new I(C,H,V)}var f1={latLngToPoint:function(C,H){var V=this.projection.project(C),e=this.scale(H);return this.transformation._transform(V,e)},pointToLatLng:function(C,H){var V=this.scale(H),e=this.transformation.untransform(C,V);return this.projection.unproject(e)},project:function(C){return this.projection.project(C)},unproject:function(C){return this.projection.unproject(C)},scale:function(C){return 256*Math.pow(2,C)},zoom:function(C){return Math.log(C/256)/Math.LN2},getProjectedBounds:function(C){if(this.infinite)return null;var H=this.projection.bounds,V=this.scale(C),e=this.transformation.transform(H.min,V),i=this.transformation.transform(H.max,V);return new K(e,i)},infinite:!1,wrapLatLng:function(C){var H=this.wrapLng?u(C.lng,this.wrapLng,!0):C.lng,V=this.wrapLat?u(C.lat,this.wrapLat,!0):C.lat,e=C.alt;return new I(V,H,e)},wrapLatLngBounds:function(C){var H=C.getCenter(),V=this.wrapLatLng(H),e=H.lat-V.lat,i=H.lng-V.lng;if(e===0&&i===0)return C;var n=C.getSouthWest(),d=C.getNorthEast(),m=new I(n.lat-e,n.lng-i),v=new I(d.lat-e,d.lng-i);return new r1(m,v)}},k1=r({},f1,{wrapLng:[-180,180],R:6371e3,distance:function(C,H){var V=Math.PI/180,e=C.lat*V,i=H.lat*V,n=Math.sin((H.lat-C.lat)*V/2),d=Math.sin((H.lng-C.lng)*V/2),m=n*n+Math.cos(e)*Math.cos(i)*d*d,v=2*Math.atan2(Math.sqrt(m),Math.sqrt(1-m));return this.R*v}}),s0=6378137,$5={R:s0,MAX_LATITUDE:85.0511287798,project:function(C){var H=Math.PI/180,V=this.MAX_LATITUDE,e=Math.max(Math.min(V,C.lat),-V),i=Math.sin(e*H);return new k(this.R*C.lng*H,this.R*Math.log((1+i)/(1-i))/2)},unproject:function(C){var H=180/Math.PI;return new I((2*Math.atan(Math.exp(C.y/this.R))-Math.PI/2)*H,C.x*H/this.R)},bounds:(function(){var C=s0*Math.PI;return new K([-C,-C],[C,C])})()};function D5(C,H,V,e){if(p1(C)){this._a=C[0],this._b=C[1],this._c=C[2],this._d=C[3];return}this._a=C,this._b=H,this._c=V,this._d=e}D5.prototype={transform:function(C,H){return this._transform(C.clone(),H)},_transform:function(C,H){return H=H||1,C.x=H*(this._a*C.x+this._b),C.y=H*(this._c*C.y+this._d),C},untransform:function(C,H){return H=H||1,new k((C.x/H-this._b)/this._a,(C.y/H-this._d)/this._c)}};function x2(C,H,V,e){return new D5(C,H,V,e)}var z5=r({},k1,{code:"EPSG:3857",projection:$5,transformation:(function(){var C=.5/(Math.PI*$5.R);return x2(C,.5,-C,.5)})()}),O9=r({},z5,{code:"EPSG:900913"});function d0(C){return document.createElementNS("http://www.w3.org/2000/svg",C)}function l0(C,H){var V="",e,i,n,d,m,v;for(e=0,n=C.length;e<n;e++){for(m=C[e],i=0,d=m.length;i<d;i++)v=m[i],V+=(i?"L":"M")+v.x+" "+v.y;V+=H?_.svg?"z":"x":""}return V||"M0 0"}var N5=document.documentElement.style,q2="ActiveXObject"in window,y9=q2&&!document.addEventListener,p0="msLaunchUri"in navigator&&!("documentMode"in document),I5=u1("webkit"),m0=u1("android"),v0=u1("android 2")||u1("android 3"),b9=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),w9=m0&&u1("Google")&&b9<537&&!("AudioNode"in window),W5=!!window.opera,u0=!p0&&u1("chrome"),x0=u1("gecko")&&!I5&&!W5&&!q2,k9=!u0&&u1("safari"),c0=u1("phantom"),h0="OTransition"in N5,P9=navigator.platform.indexOf("Win")===0,Z0=q2&&"transition"in N5,U5="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!v0,f0="MozPerspective"in N5,T9=!window.L_DISABLE_3D&&(Z0||U5||f0)&&!h0&&!c0,c2=typeof orientation<"u"||u1("mobile"),B9=c2&&I5,R9=c2&&U5,S0=!window.PointerEvent&&window.MSPointerEvent,g0=!!(window.PointerEvent||S0),_0="ontouchstart"in window||!!window.TouchEvent,E9=!window.L_NO_TOUCH&&(_0||g0),F9=c2&&W5,$9=c2&&x0,D9=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,z9=(function(){var C=!1;try{var H=Object.defineProperty({},"passive",{get:function(){C=!0}});window.addEventListener("testPassiveEventSupport",h,H),window.removeEventListener("testPassiveEventSupport",h,H)}catch{}return C})(),N9=(function(){return!!document.createElement("canvas").getContext})(),G5=!!(document.createElementNS&&d0("svg").createSVGRect),I9=!!G5&&(function(){var C=document.createElement("div");return C.innerHTML="<svg/>",(C.firstChild&&C.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"})(),W9=!G5&&(function(){try{var C=document.createElement("div");C.innerHTML='<v:shape adj="1"/>';var H=C.firstChild;return H.style.behavior="url(#default#VML)",H&&typeof H.adj=="object"}catch{return!1}})(),U9=navigator.platform.indexOf("Mac")===0,G9=navigator.platform.indexOf("Linux")===0;function u1(C){return navigator.userAgent.toLowerCase().indexOf(C)>=0}var _={ie:q2,ielt9:y9,edge:p0,webkit:I5,android:m0,android23:v0,androidStock:w9,opera:W5,chrome:u0,gecko:x0,safari:k9,phantom:c0,opera12:h0,win:P9,ie3d:Z0,webkit3d:U5,gecko3d:f0,any3d:T9,mobile:c2,mobileWebkit:B9,mobileWebkit3d:R9,msPointer:S0,pointer:g0,touch:E9,touchNative:_0,mobileOpera:F9,mobileGecko:$9,retina:D9,passiveEvents:z9,canvas:N9,svg:G5,vml:W9,inlineSvg:I9,mac:U9,linux:G9},O0=_.msPointer?"MSPointerDown":"pointerdown",y0=_.msPointer?"MSPointerMove":"pointermove",b0=_.msPointer?"MSPointerUp":"pointerup",w0=_.msPointer?"MSPointerCancel":"pointercancel",Q5={touchstart:O0,touchmove:y0,touchend:b0,touchcancel:w0},k0={touchstart:J9,touchmove:j2,touchend:j2,touchcancel:j2},V2={},P0=!1;function Q9(C,H,V){return H==="touchstart"&&Y9(),k0[H]?(V=k0[H].bind(this,V),C.addEventListener(Q5[H],V,!1),V):(console.warn("wrong event specified:",H),h)}function K9(C,H,V){if(!Q5[H]){console.warn("wrong event specified:",H);return}C.removeEventListener(Q5[H],V,!1)}function q9(C){V2[C.pointerId]=C}function j9(C){V2[C.pointerId]&&(V2[C.pointerId]=C)}function T0(C){delete V2[C.pointerId]}function Y9(){P0||(document.addEventListener(O0,q9,!0),document.addEventListener(y0,j9,!0),document.addEventListener(b0,T0,!0),document.addEventListener(w0,T0,!0),P0=!0)}function j2(C,H){if(H.pointerType!==(H.MSPOINTER_TYPE_MOUSE||"mouse")){H.touches=[];for(var V in V2)H.touches.push(V2[V]);H.changedTouches=[H],C(H)}}function J9(C,H){H.MSPOINTER_TYPE_TOUCH&&H.pointerType===H.MSPOINTER_TYPE_TOUCH&&V1(H),j2(C,H)}function X9(C){var H={},V,e;for(e in C)V=C[e],H[e]=V&&V.bind?V.bind(C):V;return C=H,H.type="dblclick",H.detail=2,H.isTrusted=!1,H._simulated=!0,H}var C6=200;function H6(C,H){C.addEventListener("dblclick",H);var V=0,e;function i(n){if(n.detail!==1){e=n.detail;return}if(!(n.pointerType==="mouse"||n.sourceCapabilities&&!n.sourceCapabilities.firesTouchEvents)){var d=$0(n);if(!(d.some(function(v){return v instanceof HTMLLabelElement&&v.attributes.for})&&!d.some(function(v){return v instanceof HTMLInputElement||v instanceof HTMLSelectElement}))){var m=Date.now();m-V<=C6?(e++,e===2&&H(X9(n))):e=1,V=m}}}return C.addEventListener("click",i),{dblclick:H,simDblclick:i}}function V6(C,H){C.removeEventListener("dblclick",H.dblclick),C.removeEventListener("click",H.simDblclick)}var K5=X2(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),h2=X2(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),B0=h2==="webkitTransition"||h2==="OTransition"?h2+"End":"transitionend";function R0(C){return typeof C=="string"?document.getElementById(C):C}function Z2(C,H){var V=C.style[H]||C.currentStyle&&C.currentStyle[H];if((!V||V==="auto")&&document.defaultView){var e=document.defaultView.getComputedStyle(C,null);V=e?e[H]:null}return V==="auto"?null:V}function $(C,H,V){var e=document.createElement(C);return e.className=H||"",V&&V.appendChild(e),e}function q(C){var H=C.parentNode;H&&H.removeChild(C)}function Y2(C){for(;C.firstChild;)C.removeChild(C.firstChild)}function L2(C){var H=C.parentNode;H&&H.lastChild!==C&&H.appendChild(C)}function e2(C){var H=C.parentNode;H&&H.firstChild!==C&&H.insertBefore(C,H.firstChild)}function q5(C,H){if(C.classList!==void 0)return C.classList.contains(H);var V=J2(C);return V.length>0&&new RegExp("(^|\\s)"+H+"(\\s|$)").test(V)}function B(C,H){if(C.classList!==void 0)for(var V=b(H),e=0,i=V.length;e<i;e++)C.classList.add(V[e]);else if(!q5(C,H)){var n=J2(C);j5(C,(n?n+" ":"")+H)}}function j(C,H){C.classList!==void 0?C.classList.remove(H):j5(C,S((" "+J2(C)+" ").replace(" "+H+" "," ")))}function j5(C,H){C.className.baseVal===void 0?C.className=H:C.className.baseVal=H}function J2(C){return C.correspondingElement&&(C=C.correspondingElement),C.className.baseVal===void 0?C.className:C.className.baseVal}function A1(C,H){"opacity"in C.style?C.style.opacity=H:"filter"in C.style&&L6(C,H)}function L6(C,H){var V=!1,e="DXImageTransform.Microsoft.Alpha";try{V=C.filters.item(e)}catch{if(H===1)return}H=Math.round(H*100),V?(V.Enabled=H!==100,V.Opacity=H):C.style.filter+=" progid:"+e+"(opacity="+H+")"}function X2(C){for(var H=document.documentElement.style,V=0;V<C.length;V++)if(C[V]in H)return C[V];return!1}function N1(C,H,V){var e=H||new k(0,0);C.style[K5]=(_.ie3d?"translate("+e.x+"px,"+e.y+"px)":"translate3d("+e.x+"px,"+e.y+"px,0)")+(V?" scale("+V+")":"")}function J(C,H){C._leaflet_pos=H,_.any3d?N1(C,H):(C.style.left=H.x+"px",C.style.top=H.y+"px")}function I1(C){return C._leaflet_pos||new k(0,0)}var f2,S2,Y5;if("onselectstart"in document)f2=function(){P(window,"selectstart",V1)},S2=function(){G(window,"selectstart",V1)};else{var g2=X2(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);f2=function(){if(g2){var C=document.documentElement.style;Y5=C[g2],C[g2]="none"}},S2=function(){g2&&(document.documentElement.style[g2]=Y5,Y5=void 0)}}function J5(){P(window,"dragstart",V1)}function X5(){G(window,"dragstart",V1)}var C5,C3;function H3(C){for(;C.tabIndex===-1;)C=C.parentNode;C.style&&(H5(),C5=C,C3=C.style.outlineStyle,C.style.outlineStyle="none",P(window,"keydown",H5))}function H5(){C5&&(C5.style.outlineStyle=C3,C5=void 0,C3=void 0,G(window,"keydown",H5))}function E0(C){do C=C.parentNode;while((!C.offsetWidth||!C.offsetHeight)&&C!==document.body);return C}function V3(C){var H=C.getBoundingClientRect();return{x:H.width/C.offsetWidth||1,y:H.height/C.offsetHeight||1,boundingClientRect:H}}var e6={__proto__:null,TRANSFORM:K5,TRANSITION:h2,TRANSITION_END:B0,get:R0,getStyle:Z2,create:$,remove:q,empty:Y2,toFront:L2,toBack:e2,hasClass:q5,addClass:B,removeClass:j,setClass:j5,getClass:J2,setOpacity:A1,testProp:X2,setTransform:N1,setPosition:J,getPosition:I1,get disableTextSelection(){return f2},get enableTextSelection(){return S2},disableImageDrag:J5,enableImageDrag:X5,preventOutline:H3,restoreOutline:H5,getSizedParentNode:E0,getScale:V3};function P(C,H,V,e){if(H&&typeof H=="object")for(var i in H)e3(C,i,H[i],V);else{H=b(H);for(var n=0,d=H.length;n<d;n++)e3(C,H[n],V,e)}return this}var x1="_leaflet_events";function G(C,H,V,e){if(arguments.length===1)F0(C),delete C[x1];else if(H&&typeof H=="object")for(var i in H)t3(C,i,H[i],V);else if(H=b(H),arguments.length===2)F0(C,function(m){return R5(H,m)!==-1});else for(var n=0,d=H.length;n<d;n++)t3(C,H[n],V,e);return this}function F0(C,H){for(var V in C[x1]){var e=V.split(/\d/)[0];(!H||H(e))&&t3(C,e,null,null,V)}}var L3={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function e3(C,H,V,e){var i=H+s(V)+(e?"_"+s(e):"");if(C[x1]&&C[x1][i])return this;var n=function(m){return V.call(e||C,m||window.event)},d=n;!_.touchNative&&_.pointer&&H.indexOf("touch")===0?n=Q9(C,H,n):_.touch&&H==="dblclick"?n=H6(C,n):"addEventListener"in C?H==="touchstart"||H==="touchmove"||H==="wheel"||H==="mousewheel"?C.addEventListener(L3[H]||H,n,_.passiveEvents?{passive:!1}:!1):H==="mouseenter"||H==="mouseleave"?(n=function(m){m=m||window.event,i3(C,m)&&d(m)},C.addEventListener(L3[H],n,!1)):C.addEventListener(H,d,!1):C.attachEvent("on"+H,n),C[x1]=C[x1]||{},C[x1][i]=n}function t3(C,H,V,e,i){i=i||H+s(V)+(e?"_"+s(e):"");var n=C[x1]&&C[x1][i];if(!n)return this;!_.touchNative&&_.pointer&&H.indexOf("touch")===0?K9(C,H,n):_.touch&&H==="dblclick"?V6(C,n):"removeEventListener"in C?C.removeEventListener(L3[H]||H,n,!1):C.detachEvent("on"+H,n),C[x1][i]=null}function W1(C){return C.stopPropagation?C.stopPropagation():C.originalEvent?C.originalEvent._stopped=!0:C.cancelBubble=!0,this}function r3(C){return e3(C,"wheel",W1),this}function _2(C){return P(C,"mousedown touchstart dblclick contextmenu",W1),C._leaflet_disable_click=!0,this}function V1(C){return C.preventDefault?C.preventDefault():C.returnValue=!1,this}function U1(C){return V1(C),W1(C),this}function $0(C){if(C.composedPath)return C.composedPath();for(var H=[],V=C.target;V;)H.push(V),V=V.parentNode;return H}function D0(C,H){if(!H)return new k(C.clientX,C.clientY);var V=V3(H),e=V.boundingClientRect;return new k((C.clientX-e.left)/V.x-H.clientLeft,(C.clientY-e.top)/V.y-H.clientTop)}var t6=_.linux&&_.chrome?window.devicePixelRatio:_.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function z0(C){return _.edge?C.wheelDeltaY/2:C.deltaY&&C.deltaMode===0?-C.deltaY/t6:C.deltaY&&C.deltaMode===1?-C.deltaY*20:C.deltaY&&C.deltaMode===2?-C.deltaY*60:C.deltaX||C.deltaZ?0:C.wheelDelta?(C.wheelDeltaY||C.wheelDelta)/2:C.detail&&Math.abs(C.detail)<32765?-C.detail*20:C.detail?C.detail/-32765*60:0}function i3(C,H){var V=H.relatedTarget;if(!V)return!0;try{for(;V&&V!==C;)V=V.parentNode}catch{return!1}return V!==C}var r6={__proto__:null,on:P,off:G,stopPropagation:W1,disableScrollPropagation:r3,disableClickPropagation:_2,preventDefault:V1,stop:U1,getPropagationPath:$0,getMousePosition:D0,getWheelDelta:z0,isExternalTarget:i3,addListener:P,removeListener:G},N0=u2.extend({run:function(C,H,V,e){this.stop(),this._el=C,this._inProgress=!0,this._duration=V||.25,this._easeOutPower=1/Math.max(e||.5,.2),this._startPos=I1(C),this._offset=H.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=e1(this._animate,this),this._step()},_step:function(C){var H=+new Date-this._startTime,V=this._duration*1e3;H<V?this._runFrame(this._easeOut(H/V),C):(this._runFrame(1),this._complete())},_runFrame:function(C,H){var V=this._startPos.add(this._offset.multiplyBy(C));H&&V._round(),J(this._el,V),this.fire("step")},_complete:function(){n1(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(C){return 1-Math.pow(1-C,this._easeOutPower)}}),F=u2.extend({options:{crs:z5,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(C,H){H=T(this,H),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(C),this._initLayout(),this._onResize=o(this._onResize,this),this._initEvents(),H.maxBounds&&this.setMaxBounds(H.maxBounds),H.zoom!==void 0&&(this._zoom=this._limitZoom(H.zoom)),H.center&&H.zoom!==void 0&&this.setView(E(H.center),H.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=h2&&_.any3d&&!_.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),P(this._proxy,B0,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(C,H,V){if(H=H===void 0?this._zoom:this._limitZoom(H),C=this._limitCenter(E(C),H,this.options.maxBounds),V=V||{},this._stop(),this._loaded&&!V.reset&&V!==!0){V.animate!==void 0&&(V.zoom=r({animate:V.animate},V.zoom),V.pan=r({animate:V.animate,duration:V.duration},V.pan));var e=this._zoom!==H?this._tryAnimatedZoom&&this._tryAnimatedZoom(C,H,V.zoom):this._tryAnimatedPan(C,V.pan);if(e)return clearTimeout(this._sizeTimer),this}return this._resetView(C,H,V.pan&&V.pan.noMoveStart),this},setZoom:function(C,H){return this._loaded?this.setView(this.getCenter(),C,{zoom:H}):(this._zoom=C,this)},zoomIn:function(C,H){return C=C||(_.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+C,H)},zoomOut:function(C,H){return C=C||(_.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-C,H)},setZoomAround:function(C,H,V){var e=this.getZoomScale(H),i=this.getSize().divideBy(2),n=C instanceof k?C:this.latLngToContainerPoint(C),d=n.subtract(i).multiplyBy(1-1/e),m=this.containerPointToLatLng(i.add(d));return this.setView(m,H,{zoom:V})},_getBoundsCenterZoom:function(C,H){H=H||{},C=C.getBounds?C.getBounds():Y(C);var V=w(H.paddingTopLeft||H.padding||[0,0]),e=w(H.paddingBottomRight||H.padding||[0,0]),i=this.getBoundsZoom(C,!1,V.add(e));if(i=typeof H.maxZoom=="number"?Math.min(H.maxZoom,i):i,i===1/0)return{center:C.getCenter(),zoom:i};var n=e.subtract(V).divideBy(2),d=this.project(C.getSouthWest(),i),m=this.project(C.getNorthEast(),i),v=this.unproject(d.add(m).divideBy(2).add(n),i);return{center:v,zoom:i}},fitBounds:function(C,H){if(C=Y(C),!C.isValid())throw new Error("Bounds are not valid.");var V=this._getBoundsCenterZoom(C,H);return this.setView(V.center,V.zoom,H)},fitWorld:function(C){return this.fitBounds([[-90,-180],[90,180]],C)},panTo:function(C,H){return this.setView(C,this._zoom,{pan:H})},panBy:function(C,H){if(C=w(C).round(),H=H||{},!C.x&&!C.y)return this.fire("moveend");if(H.animate!==!0&&!this.getSize().contains(C))return this._resetView(this.unproject(this.project(this.getCenter()).add(C)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new N0,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),H.noMoveStart||this.fire("movestart"),H.animate!==!1){B(this._mapPane,"leaflet-pan-anim");var V=this._getMapPanePos().subtract(C).round();this._panAnim.run(this._mapPane,V,H.duration||.25,H.easeLinearity)}else this._rawPanBy(C),this.fire("move").fire("moveend");return this},flyTo:function(C,H,V){if(V=V||{},V.animate===!1||!_.any3d)return this.setView(C,H,V);this._stop();var e=this.project(this.getCenter()),i=this.project(C),n=this.getSize(),d=this._zoom;C=E(C),H=H===void 0?d:H;var m=Math.max(n.x,n.y),v=m*this.getZoomScale(d,H),x=i.distanceTo(e)||1,f=1.42,O=f*f;function R(X){var s5=X?-1:1,K6=X?v:m,q6=v*v-m*m+s5*O*O*x*x,j6=2*K6*O*x,v3=q6/j6,h7=Math.sqrt(v3*v3+1)-v3,Y6=h7<1e-9?-18:Math.log(h7);return Y6}function L1(X){return(Math.exp(X)-Math.exp(-X))/2}function C1(X){return(Math.exp(X)+Math.exp(-X))/2}function d1(X){return L1(X)/C1(X)}var i1=R(0);function a2(X){return m*(C1(i1)/C1(i1+f*X))}function W6(X){return m*(C1(i1)*d1(i1+f*X)-L1(i1))/O}function U6(X){return 1-Math.pow(1-X,1.5)}var G6=Date.now(),x7=(R(1)-i1)/f,Q6=V.duration?1e3*V.duration:1e3*x7*.8;function c7(){var X=(Date.now()-G6)/Q6,s5=U6(X)*x7;X<=1?(this._flyToFrame=e1(c7,this),this._move(this.unproject(e.add(i.subtract(e).multiplyBy(W6(s5)/x)),d),this.getScaleZoom(m/a2(s5),d),{flyTo:!0})):this._move(C,H)._moveEnd(!0)}return this._moveStart(!0,V.noMoveStart),c7.call(this),this},flyToBounds:function(C,H){var V=this._getBoundsCenterZoom(C,H);return this.flyTo(V.center,V.zoom,H)},setMaxBounds:function(C){return C=Y(C),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),C.isValid()?(this.options.maxBounds=C,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(C){var H=this.options.minZoom;return this.options.minZoom=C,this._loaded&&H!==C&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(C):this},setMaxZoom:function(C){var H=this.options.maxZoom;return this.options.maxZoom=C,this._loaded&&H!==C&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(C):this},panInsideBounds:function(C,H){this._enforcingBounds=!0;var V=this.getCenter(),e=this._limitCenter(V,this._zoom,Y(C));return V.equals(e)||this.panTo(e,H),this._enforcingBounds=!1,this},panInside:function(C,H){H=H||{};var V=w(H.paddingTopLeft||H.padding||[0,0]),e=w(H.paddingBottomRight||H.padding||[0,0]),i=this.project(this.getCenter()),n=this.project(C),d=this.getPixelBounds(),m=t1([d.min.add(V),d.max.subtract(e)]),v=m.getSize();if(!m.contains(n)){this._enforcingBounds=!0;var x=n.subtract(m.getCenter()),f=m.extend(n).getSize().subtract(v);i.x+=x.x<0?-f.x:f.x,i.y+=x.y<0?-f.y:f.y,this.panTo(this.unproject(i),H),this._enforcingBounds=!1}return this},invalidateSize:function(C){if(!this._loaded)return this;C=r({animate:!1,pan:!0},C===!0?{animate:!0}:C);var H=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var V=this.getSize(),e=H.divideBy(2).round(),i=V.divideBy(2).round(),n=e.subtract(i);return!n.x&&!n.y?this:(C.animate&&C.pan?this.panBy(n):(C.pan&&this._rawPanBy(n),this.fire("move"),C.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(o(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:H,newSize:V}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(C){if(C=this._locateOptions=r({timeout:1e4,watch:!1},C),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var H=o(this._handleGeolocationResponse,this),V=o(this._handleGeolocationError,this);return C.watch?this._locationWatchId=navigator.geolocation.watchPosition(H,V,C):navigator.geolocation.getCurrentPosition(H,V,C),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(C){if(this._container._leaflet_id){var H=C.code,V=C.message||(H===1?"permission denied":H===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:H,message:"Geolocation error: "+V+"."})}},_handleGeolocationResponse:function(C){if(this._container._leaflet_id){var H=C.coords.latitude,V=C.coords.longitude,e=new I(H,V),i=e.toBounds(C.coords.accuracy*2),n=this._locateOptions;if(n.setView){var d=this.getBoundsZoom(i);this.setView(e,n.maxZoom?Math.min(d,n.maxZoom):d)}var m={latlng:e,bounds:i,timestamp:C.timestamp};for(var v in C.coords)typeof C.coords[v]=="number"&&(m[v]=C.coords[v]);this.fire("locationfound",m)}},addHandler:function(C,H){if(!H)return this;var V=this[C]=new H(this);return this._handlers.push(V),this.options[C]&&V.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),q(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(n1(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var C;for(C in this._layers)this._layers[C].remove();for(C in this._panes)q(this._panes[C]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(C,H){var V="leaflet-pane"+(C?" leaflet-"+C.replace("Pane","")+"-pane":""),e=$("div",V,H||this._mapPane);return C&&(this._panes[C]=e),e},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var C=this.getPixelBounds(),H=this.unproject(C.getBottomLeft()),V=this.unproject(C.getTopRight());return new r1(H,V)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(C,H,V){C=Y(C),V=w(V||[0,0]);var e=this.getZoom()||0,i=this.getMinZoom(),n=this.getMaxZoom(),d=C.getNorthWest(),m=C.getSouthEast(),v=this.getSize().subtract(V),x=t1(this.project(m,e),this.project(d,e)).getSize(),f=_.any3d?this.options.zoomSnap:1,O=v.x/x.x,R=v.y/x.y,L1=H?Math.max(O,R):Math.min(O,R);return e=this.getScaleZoom(L1,e),f&&(e=Math.round(e/(f/100))*(f/100),e=H?Math.ceil(e/f)*f:Math.floor(e/f)*f),Math.max(i,Math.min(n,e))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new k(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(C,H){var V=this._getTopLeftPoint(C,H);return new K(V,V.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(C){return this.options.crs.getProjectedBounds(C===void 0?this.getZoom():C)},getPane:function(C){return typeof C=="string"?this._panes[C]:C},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(C,H){var V=this.options.crs;return H=H===void 0?this._zoom:H,V.scale(C)/V.scale(H)},getScaleZoom:function(C,H){var V=this.options.crs;H=H===void 0?this._zoom:H;var e=V.zoom(C*V.scale(H));return isNaN(e)?1/0:e},project:function(C,H){return H=H===void 0?this._zoom:H,this.options.crs.latLngToPoint(E(C),H)},unproject:function(C,H){return H=H===void 0?this._zoom:H,this.options.crs.pointToLatLng(w(C),H)},layerPointToLatLng:function(C){var H=w(C).add(this.getPixelOrigin());return this.unproject(H)},latLngToLayerPoint:function(C){var H=this.project(E(C))._round();return H._subtract(this.getPixelOrigin())},wrapLatLng:function(C){return this.options.crs.wrapLatLng(E(C))},wrapLatLngBounds:function(C){return this.options.crs.wrapLatLngBounds(Y(C))},distance:function(C,H){return this.options.crs.distance(E(C),E(H))},containerPointToLayerPoint:function(C){return w(C).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(C){return w(C).add(this._getMapPanePos())},containerPointToLatLng:function(C){var H=this.containerPointToLayerPoint(w(C));return this.layerPointToLatLng(H)},latLngToContainerPoint:function(C){return this.layerPointToContainerPoint(this.latLngToLayerPoint(E(C)))},mouseEventToContainerPoint:function(C){return D0(C,this._container)},mouseEventToLayerPoint:function(C){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(C))},mouseEventToLatLng:function(C){return this.layerPointToLatLng(this.mouseEventToLayerPoint(C))},_initContainer:function(C){var H=this._container=R0(C);if(H){if(H._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");P(H,"scroll",this._onScroll,this),this._containerId=s(H)},_initLayout:function(){var C=this._container;this._fadeAnimated=this.options.fadeAnimation&&_.any3d,B(C,"leaflet-container"+(_.touch?" leaflet-touch":"")+(_.retina?" leaflet-retina":"")+(_.ielt9?" leaflet-oldie":"")+(_.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var H=Z2(C,"position");H!=="absolute"&&H!=="relative"&&H!=="fixed"&&H!=="sticky"&&(C.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var C=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),J(this._mapPane,new k(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(B(C.markerPane,"leaflet-zoom-hide"),B(C.shadowPane,"leaflet-zoom-hide"))},_resetView:function(C,H,V){J(this._mapPane,new k(0,0));var e=!this._loaded;this._loaded=!0,H=this._limitZoom(H),this.fire("viewprereset");var i=this._zoom!==H;this._moveStart(i,V)._move(C,H)._moveEnd(i),this.fire("viewreset"),e&&this.fire("load")},_moveStart:function(C,H){return C&&this.fire("zoomstart"),H||this.fire("movestart"),this},_move:function(C,H,V,e){H===void 0&&(H=this._zoom);var i=this._zoom!==H;return this._zoom=H,this._lastCenter=C,this._pixelOrigin=this._getNewPixelOrigin(C),e?V&&V.pinch&&this.fire("zoom",V):((i||V&&V.pinch)&&this.fire("zoom",V),this.fire("move",V)),this},_moveEnd:function(C){return C&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return n1(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(C){J(this._mapPane,this._getMapPanePos().subtract(C))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(C){this._targets={},this._targets[s(this._container)]=this;var H=C?G:P;H(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&H(window,"resize",this._onResize,this),_.any3d&&this.options.transform3DLimit&&(C?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){n1(this._resizeRequest),this._resizeRequest=e1(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var C=this._getMapPanePos();Math.max(Math.abs(C.x),Math.abs(C.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(C,H){for(var V=[],e,i=H==="mouseout"||H==="mouseover",n=C.target||C.srcElement,d=!1;n;){if(e=this._targets[s(n)],e&&(H==="click"||H==="preclick")&&this._draggableMoved(e)){d=!0;break}if(e&&e.listens(H,!0)&&(i&&!i3(n,C)||(V.push(e),i))||n===this._container)break;n=n.parentNode}return!V.length&&!d&&!i&&this.listens(H,!0)&&(V=[this]),V},_isClickDisabled:function(C){for(;C&&C!==this._container;){if(C._leaflet_disable_click)return!0;C=C.parentNode}},_handleDOMEvent:function(C){var H=C.target||C.srcElement;if(!(!this._loaded||H._leaflet_disable_events||C.type==="click"&&this._isClickDisabled(H))){var V=C.type;V==="mousedown"&&H3(H),this._fireDOMEvent(C,V)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(C,H,V){if(C.type==="click"){var e=r({},C);e.type="preclick",this._fireDOMEvent(e,e.type,V)}var i=this._findEventTargets(C,H);if(V){for(var n=[],d=0;d<V.length;d++)V[d].listens(H,!0)&&n.push(V[d]);i=n.concat(i)}if(i.length){H==="contextmenu"&&V1(C);var m=i[0],v={originalEvent:C};if(C.type!=="keypress"&&C.type!=="keydown"&&C.type!=="keyup"){var x=m.getLatLng&&(!m._radius||m._radius<=10);v.containerPoint=x?this.latLngToContainerPoint(m.getLatLng()):this.mouseEventToContainerPoint(C),v.layerPoint=this.containerPointToLayerPoint(v.containerPoint),v.latlng=x?m.getLatLng():this.layerPointToLatLng(v.layerPoint)}for(d=0;d<i.length;d++)if(i[d].fire(H,v,!0),v.originalEvent._stopped||i[d].options.bubblingMouseEvents===!1&&R5(this._mouseEvents,H)!==-1)return}},_draggableMoved:function(C){return C=C.dragging&&C.dragging.enabled()?C:this,C.dragging&&C.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var C=0,H=this._handlers.length;C<H;C++)this._handlers[C].disable()},whenReady:function(C,H){return this._loaded?C.call(H||this,{target:this}):this.on("load",C,H),this},_getMapPanePos:function(){return I1(this._mapPane)||new k(0,0)},_moved:function(){var C=this._getMapPanePos();return C&&!C.equals([0,0])},_getTopLeftPoint:function(C,H){var V=C&&H!==void 0?this._getNewPixelOrigin(C,H):this.getPixelOrigin();return V.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(C,H){var V=this.getSize()._divideBy(2);return this.project(C,H)._subtract(V)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(C,H,V){var e=this._getNewPixelOrigin(V,H);return this.project(C,H)._subtract(e)},_latLngBoundsToNewLayerBounds:function(C,H,V){var e=this._getNewPixelOrigin(V,H);return t1([this.project(C.getSouthWest(),H)._subtract(e),this.project(C.getNorthWest(),H)._subtract(e),this.project(C.getSouthEast(),H)._subtract(e),this.project(C.getNorthEast(),H)._subtract(e)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(C){return this.latLngToLayerPoint(C).subtract(this._getCenterLayerPoint())},_limitCenter:function(C,H,V){if(!V)return C;var e=this.project(C,H),i=this.getSize().divideBy(2),n=new K(e.subtract(i),e.add(i)),d=this._getBoundsOffset(n,V,H);return Math.abs(d.x)<=1&&Math.abs(d.y)<=1?C:this.unproject(e.add(d),H)},_limitOffset:function(C,H){if(!H)return C;var V=this.getPixelBounds(),e=new K(V.min.add(C),V.max.add(C));return C.add(this._getBoundsOffset(e,H))},_getBoundsOffset:function(C,H,V){var e=t1(this.project(H.getNorthEast(),V),this.project(H.getSouthWest(),V)),i=e.min.subtract(C.min),n=e.max.subtract(C.max),d=this._rebound(i.x,-n.x),m=this._rebound(i.y,-n.y);return new k(d,m)},_rebound:function(C,H){return C+H>0?Math.round(C-H)/2:Math.max(0,Math.ceil(C))-Math.max(0,Math.floor(H))},_limitZoom:function(C){var H=this.getMinZoom(),V=this.getMaxZoom(),e=_.any3d?this.options.zoomSnap:1;return e&&(C=Math.round(C/e)*e),Math.max(H,Math.min(V,C))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){j(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(C,H){var V=this._getCenterOffset(C)._trunc();return(H&&H.animate)!==!0&&!this.getSize().contains(V)?!1:(this.panBy(V,H),!0)},_createAnimProxy:function(){var C=this._proxy=$("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(C),this.on("zoomanim",function(H){var V=K5,e=this._proxy.style[V];N1(this._proxy,this.project(H.center,H.zoom),this.getZoomScale(H.zoom,1)),e===this._proxy.style[V]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){q(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var C=this.getCenter(),H=this.getZoom();N1(this._proxy,this.project(C,H),this.getZoomScale(H,1))},_catchTransitionEnd:function(C){this._animatingZoom&&C.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(C,H,V){if(this._animatingZoom)return!0;if(V=V||{},!this._zoomAnimated||V.animate===!1||this._nothingToAnimate()||Math.abs(H-this._zoom)>this.options.zoomAnimationThreshold)return!1;var e=this.getZoomScale(H),i=this._getCenterOffset(C)._divideBy(1-1/e);return V.animate!==!0&&!this.getSize().contains(i)?!1:(e1(function(){this._moveStart(!0,V.noMoveStart||!1)._animateZoom(C,H,!0)},this),!0)},_animateZoom:function(C,H,V,e){this._mapPane&&(V&&(this._animatingZoom=!0,this._animateToCenter=C,this._animateToZoom=H,B(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:C,zoom:H,noUpdate:e}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(o(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&j(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function i6(C,H){return new F(C,H)}var m1=Z1.extend({options:{position:"topright"},initialize:function(C){T(this,C)},getPosition:function(){return this.options.position},setPosition:function(C){var H=this._map;return H&&H.removeControl(this),this.options.position=C,H&&H.addControl(this),this},getContainer:function(){return this._container},addTo:function(C){this.remove(),this._map=C;var H=this._container=this.onAdd(C),V=this.getPosition(),e=C._controlCorners[V];return B(H,"leaflet-control"),V.indexOf("bottom")!==-1?e.insertBefore(H,e.firstChild):e.appendChild(H),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(q(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(C){this._map&&C&&C.screenX>0&&C.screenY>0&&this._map.getContainer().focus()}}),O2=function(C){return new m1(C)};F.include({addControl:function(C){return C.addTo(this),this},removeControl:function(C){return C.remove(),this},_initControlPos:function(){var C=this._controlCorners={},H="leaflet-",V=this._controlContainer=$("div",H+"control-container",this._container);function e(i,n){var d=H+i+" "+H+n;C[i+n]=$("div",d,V)}e("top","left"),e("top","right"),e("bottom","left"),e("bottom","right")},_clearControlPos:function(){for(var C in this._controlCorners)q(this._controlCorners[C]);q(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var I0=m1.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(C,H,V,e){return V<e?-1:e<V?1:0}},initialize:function(C,H,V){T(this,V),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var e in C)this._addLayer(C[e],e);for(e in H)this._addLayer(H[e],e,!0)},onAdd:function(C){this._initLayout(),this._update(),this._map=C,C.on("zoomend",this._checkDisabledLayers,this);for(var H=0;H<this._layers.length;H++)this._layers[H].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(C){return m1.prototype.addTo.call(this,C),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var C=0;C<this._layers.length;C++)this._layers[C].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(C,H){return this._addLayer(C,H),this._map?this._update():this},addOverlay:function(C,H){return this._addLayer(C,H,!0),this._map?this._update():this},removeLayer:function(C){C.off("add remove",this._onLayerChange,this);var H=this._getLayer(s(C));return H&&this._layers.splice(this._layers.indexOf(H),1),this._map?this._update():this},expand:function(){B(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var C=this._map.getSize().y-(this._container.offsetTop+50);return C<this._section.clientHeight?(B(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=C+"px"):j(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return j(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var C="leaflet-control-layers",H=this._container=$("div",C),V=this.options.collapsed;H.setAttribute("aria-haspopup",!0),_2(H),r3(H);var e=this._section=$("section",C+"-list");V&&(this._map.on("click",this.collapse,this),P(H,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var i=this._layersLink=$("a",C+"-toggle",H);i.href="#",i.title="Layers",i.setAttribute("role","button"),P(i,{keydown:function(n){n.keyCode===13&&this._expandSafely()},click:function(n){V1(n),this._expandSafely()}},this),V||this.expand(),this._baseLayersList=$("div",C+"-base",e),this._separator=$("div",C+"-separator",e),this._overlaysList=$("div",C+"-overlays",e),H.appendChild(e)},_getLayer:function(C){for(var H=0;H<this._layers.length;H++)if(this._layers[H]&&s(this._layers[H].layer)===C)return this._layers[H]},_addLayer:function(C,H,V){this._map&&C.on("add remove",this._onLayerChange,this),this._layers.push({layer:C,name:H,overlay:V}),this.options.sortLayers&&this._layers.sort(o(function(e,i){return this.options.sortFunction(e.layer,i.layer,e.name,i.name)},this)),this.options.autoZIndex&&C.setZIndex&&(this._lastZIndex++,C.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;Y2(this._baseLayersList),Y2(this._overlaysList),this._layerControlInputs=[];var C,H,V,e,i=0;for(V=0;V<this._layers.length;V++)e=this._layers[V],this._addItem(e),H=H||e.overlay,C=C||!e.overlay,i+=e.overlay?0:1;return this.options.hideSingleBase&&(C=C&&i>1,this._baseLayersList.style.display=C?"":"none"),this._separator.style.display=H&&C?"":"none",this},_onLayerChange:function(C){this._handlingClick||this._update();var H=this._getLayer(s(C.target)),V=H.overlay?C.type==="add"?"overlayadd":"overlayremove":C.type==="add"?"baselayerchange":null;V&&this._map.fire(V,H)},_createRadioElement:function(C,H){var V='<input type="radio" class="leaflet-control-layers-selector" name="'+C+'"'+(H?' checked="checked"':"")+"/>",e=document.createElement("div");return e.innerHTML=V,e.firstChild},_addItem:function(C){var H=document.createElement("label"),V=this._map.hasLayer(C.layer),e;C.overlay?(e=document.createElement("input"),e.type="checkbox",e.className="leaflet-control-layers-selector",e.defaultChecked=V):e=this._createRadioElement("leaflet-base-layers_"+s(this),V),this._layerControlInputs.push(e),e.layerId=s(C.layer),P(e,"click",this._onInputClick,this);var i=document.createElement("span");i.innerHTML=" "+C.name;var n=document.createElement("span");H.appendChild(n),n.appendChild(e),n.appendChild(i);var d=C.overlay?this._overlaysList:this._baseLayersList;return d.appendChild(H),this._checkDisabledLayers(),H},_onInputClick:function(){if(!this._preventClick){var C=this._layerControlInputs,H,V,e=[],i=[];this._handlingClick=!0;for(var n=C.length-1;n>=0;n--)H=C[n],V=this._getLayer(H.layerId).layer,H.checked?e.push(V):H.checked||i.push(V);for(n=0;n<i.length;n++)this._map.hasLayer(i[n])&&this._map.removeLayer(i[n]);for(n=0;n<e.length;n++)this._map.hasLayer(e[n])||this._map.addLayer(e[n]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var C=this._layerControlInputs,H,V,e=this._map.getZoom(),i=C.length-1;i>=0;i--)H=C[i],V=this._getLayer(H.layerId).layer,H.disabled=V.options.minZoom!==void 0&&e<V.options.minZoom||V.options.maxZoom!==void 0&&e>V.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var C=this._section;this._preventClick=!0,P(C,"click",V1),this.expand();var H=this;setTimeout(function(){G(C,"click",V1),H._preventClick=!1})}}),M6=function(C,H,V){return new I0(C,H,V)},M3=m1.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(C){var H="leaflet-control-zoom",V=$("div",H+" leaflet-bar"),e=this.options;return this._zoomInButton=this._createButton(e.zoomInText,e.zoomInTitle,H+"-in",V,this._zoomIn),this._zoomOutButton=this._createButton(e.zoomOutText,e.zoomOutTitle,H+"-out",V,this._zoomOut),this._updateDisabled(),C.on("zoomend zoomlevelschange",this._updateDisabled,this),V},onRemove:function(C){C.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(C){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(C.shiftKey?3:1))},_zoomOut:function(C){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(C.shiftKey?3:1))},_createButton:function(C,H,V,e,i){var n=$("a",V,e);return n.innerHTML=C,n.href="#",n.title=H,n.setAttribute("role","button"),n.setAttribute("aria-label",H),_2(n),P(n,"click",U1),P(n,"click",i,this),P(n,"click",this._refocusOnMap,this),n},_updateDisabled:function(){var C=this._map,H="leaflet-disabled";j(this._zoomInButton,H),j(this._zoomOutButton,H),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||C._zoom===C.getMinZoom())&&(B(this._zoomOutButton,H),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||C._zoom===C.getMaxZoom())&&(B(this._zoomInButton,H),this._zoomInButton.setAttribute("aria-disabled","true"))}});F.mergeOptions({zoomControl:!0}),F.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new M3,this.addControl(this.zoomControl))});var o6=function(C){return new M3(C)},W0=m1.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(C){var H="leaflet-control-scale",V=$("div",H),e=this.options;return this._addScales(e,H+"-line",V),C.on(e.updateWhenIdle?"moveend":"move",this._update,this),C.whenReady(this._update,this),V},onRemove:function(C){C.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(C,H,V){C.metric&&(this._mScale=$("div",H,V)),C.imperial&&(this._iScale=$("div",H,V))},_update:function(){var C=this._map,H=C.getSize().y/2,V=C.distance(C.containerPointToLatLng([0,H]),C.containerPointToLatLng([this.options.maxWidth,H]));this._updateScales(V)},_updateScales:function(C){this.options.metric&&C&&this._updateMetric(C),this.options.imperial&&C&&this._updateImperial(C)},_updateMetric:function(C){var H=this._getRoundNum(C),V=H<1e3?H+" m":H/1e3+" km";this._updateScale(this._mScale,V,H/C)},_updateImperial:function(C){var H=C*3.2808399,V,e,i;H>5280?(V=H/5280,e=this._getRoundNum(V),this._updateScale(this._iScale,e+" mi",e/V)):(i=this._getRoundNum(H),this._updateScale(this._iScale,i+" ft",i/H))},_updateScale:function(C,H,V){C.style.width=Math.round(this.options.maxWidth*V)+"px",C.innerHTML=H},_getRoundNum:function(C){var H=Math.pow(10,(Math.floor(C)+"").length-1),V=C/H;return V=V>=10?10:V>=5?5:V>=3?3:V>=2?2:1,H*V}}),a6=function(C){return new W0(C)},n6='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',o3=m1.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(_.inlineSvg?n6+" ":"")+"Leaflet</a>"},initialize:function(C){T(this,C),this._attributions={}},onAdd:function(C){C.attributionControl=this,this._container=$("div","leaflet-control-attribution"),_2(this._container);for(var H in C._layers)C._layers[H].getAttribution&&this.addAttribution(C._layers[H].getAttribution());return this._update(),C.on("layeradd",this._addAttribution,this),this._container},onRemove:function(C){C.off("layeradd",this._addAttribution,this)},_addAttribution:function(C){C.layer.getAttribution&&(this.addAttribution(C.layer.getAttribution()),C.layer.once("remove",function(){this.removeAttribution(C.layer.getAttribution())},this))},setPrefix:function(C){return this.options.prefix=C,this._update(),this},addAttribution:function(C){return C?(this._attributions[C]||(this._attributions[C]=0),this._attributions[C]++,this._update(),this):this},removeAttribution:function(C){return C?(this._attributions[C]&&(this._attributions[C]--,this._update()),this):this},_update:function(){if(this._map){var C=[];for(var H in this._attributions)this._attributions[H]&&C.push(H);var V=[];this.options.prefix&&V.push(this.options.prefix),C.length&&V.push(C.join(", ")),this._container.innerHTML=V.join(' <span aria-hidden="true">|</span> ')}}});F.mergeOptions({attributionControl:!0}),F.addInitHook(function(){this.options.attributionControl&&new o3().addTo(this)});var A6=function(C){return new o3(C)};m1.Layers=I0,m1.Zoom=M3,m1.Scale=W0,m1.Attribution=o3,O2.layers=M6,O2.zoom=o6,O2.scale=a6,O2.attribution=A6;var c1=Z1.extend({initialize:function(C){this._map=C},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});c1.addTo=function(C,H){return C.addHandler(H,this),this};var s6={Events:a1},U0=_.touch?"touchstart mousedown":"mousedown",P1=u2.extend({options:{clickTolerance:3},initialize:function(C,H,V,e){T(this,e),this._element=C,this._dragStartTarget=H||C,this._preventOutline=V},enable:function(){this._enabled||(P(this._dragStartTarget,U0,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(P1._dragging===this&&this.finishDrag(!0),G(this._dragStartTarget,U0,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(C){if(this._enabled&&(this._moved=!1,!q5(this._element,"leaflet-zoom-anim"))){if(C.touches&&C.touches.length!==1){P1._dragging===this&&this.finishDrag();return}if(!(P1._dragging||C.shiftKey||C.which!==1&&C.button!==1&&!C.touches)&&(P1._dragging=this,this._preventOutline&&H3(this._element),J5(),f2(),!this._moving)){this.fire("down");var H=C.touches?C.touches[0]:C,V=E0(this._element);this._startPoint=new k(H.clientX,H.clientY),this._startPos=I1(this._element),this._parentScale=V3(V);var e=C.type==="mousedown";P(document,e?"mousemove":"touchmove",this._onMove,this),P(document,e?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(C){if(this._enabled){if(C.touches&&C.touches.length>1){this._moved=!0;return}var H=C.touches&&C.touches.length===1?C.touches[0]:C,V=new k(H.clientX,H.clientY)._subtract(this._startPoint);!V.x&&!V.y||Math.abs(V.x)+Math.abs(V.y)<this.options.clickTolerance||(V.x/=this._parentScale.x,V.y/=this._parentScale.y,V1(C),this._moved||(this.fire("dragstart"),this._moved=!0,B(document.body,"leaflet-dragging"),this._lastTarget=C.target||C.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),B(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(V),this._moving=!0,this._lastEvent=C,this._updatePosition())}},_updatePosition:function(){var C={originalEvent:this._lastEvent};this.fire("predrag",C),J(this._element,this._newPos),this.fire("drag",C)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(C){j(document.body,"leaflet-dragging"),this._lastTarget&&(j(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),G(document,"mousemove touchmove",this._onMove,this),G(document,"mouseup touchend touchcancel",this._onUp,this),X5(),S2();var H=this._moved&&this._moving;this._moving=!1,P1._dragging=!1,H&&this.fire("dragend",{noInertia:C,distance:this._newPos.distanceTo(this._startPos)})}});function G0(C,H,V){var e,i=[1,4,2,8],n,d,m,v,x,f,O,R;for(n=0,f=C.length;n<f;n++)C[n]._code=G1(C[n],H);for(m=0;m<4;m++){for(O=i[m],e=[],n=0,f=C.length,d=f-1;n<f;d=n++)v=C[n],x=C[d],v._code&O?x._code&O||(R=V5(x,v,O,H,V),R._code=G1(R,H),e.push(R)):(x._code&O&&(R=V5(x,v,O,H,V),R._code=G1(R,H),e.push(R)),e.push(v));C=e}return C}function Q0(C,H){var V,e,i,n,d,m,v,x,f;if(!C||C.length===0)throw new Error("latlngs not passed");s1(C)||(console.warn("latlngs are not flat! Only the first ring will be used"),C=C[0]);var O=E([0,0]),R=Y(C),L1=R.getNorthWest().distanceTo(R.getSouthWest())*R.getNorthEast().distanceTo(R.getNorthWest());L1<1700&&(O=a3(C));var C1=C.length,d1=[];for(V=0;V<C1;V++){var i1=E(C[V]);d1.push(H.project(E([i1.lat-O.lat,i1.lng-O.lng])))}for(m=v=x=0,V=0,e=C1-1;V<C1;e=V++)i=d1[V],n=d1[e],d=i.y*n.x-n.y*i.x,v+=(i.x+n.x)*d,x+=(i.y+n.y)*d,m+=d*3;m===0?f=d1[0]:f=[v/m,x/m];var a2=H.unproject(w(f));return E([a2.lat+O.lat,a2.lng+O.lng])}function a3(C){for(var H=0,V=0,e=0,i=0;i<C.length;i++){var n=E(C[i]);H+=n.lat,V+=n.lng,e++}return E([H/e,V/e])}var d6={__proto__:null,clipPolygon:G0,polygonCenter:Q0,centroid:a3};function K0(C,H){if(!H||!C.length)return C.slice();var V=H*H;return C=m6(C,V),C=p6(C,V),C}function q0(C,H,V){return Math.sqrt(y2(C,H,V,!0))}function l6(C,H,V){return y2(C,H,V)}function p6(C,H){var V=C.length,e=typeof Uint8Array<"u"?Uint8Array:Array,i=new e(V);i[0]=i[V-1]=1,n3(C,i,H,0,V-1);var n,d=[];for(n=0;n<V;n++)i[n]&&d.push(C[n]);return d}function n3(C,H,V,e,i){var n=0,d,m,v;for(m=e+1;m<=i-1;m++)v=y2(C[m],C[e],C[i],!0),v>n&&(d=m,n=v);n>V&&(H[d]=1,n3(C,H,V,e,d),n3(C,H,V,d,i))}function m6(C,H){for(var V=[C[0]],e=1,i=0,n=C.length;e<n;e++)v6(C[e],C[i])>H&&(V.push(C[e]),i=e);return i<n-1&&V.push(C[n-1]),V}var j0;function Y0(C,H,V,e,i){var n=e?j0:G1(C,V),d=G1(H,V),m,v,x;for(j0=d;;){if(!(n|d))return[C,H];if(n&d)return!1;m=n||d,v=V5(C,H,m,V,i),x=G1(v,V),m===n?(C=v,n=x):(H=v,d=x)}}function V5(C,H,V,e,i){var n=H.x-C.x,d=H.y-C.y,m=e.min,v=e.max,x,f;return V&8?(x=C.x+n*(v.y-C.y)/d,f=v.y):V&4?(x=C.x+n*(m.y-C.y)/d,f=m.y):V&2?(x=v.x,f=C.y+d*(v.x-C.x)/n):V&1&&(x=m.x,f=C.y+d*(m.x-C.x)/n),new k(x,f,i)}function G1(C,H){var V=0;return C.x<H.min.x?V|=1:C.x>H.max.x&&(V|=2),C.y<H.min.y?V|=4:C.y>H.max.y&&(V|=8),V}function v6(C,H){var V=H.x-C.x,e=H.y-C.y;return V*V+e*e}function y2(C,H,V,e){var i=H.x,n=H.y,d=V.x-i,m=V.y-n,v=d*d+m*m,x;return v>0&&(x=((C.x-i)*d+(C.y-n)*m)/v,x>1?(i=V.x,n=V.y):x>0&&(i+=d*x,n+=m*x)),d=C.x-i,m=C.y-n,e?d*d+m*m:new k(i,n)}function s1(C){return!p1(C[0])||typeof C[0][0]!="object"&&typeof C[0][0]<"u"}function J0(C){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),s1(C)}function X0(C,H){var V,e,i,n,d,m,v,x;if(!C||C.length===0)throw new Error("latlngs not passed");s1(C)||(console.warn("latlngs are not flat! Only the first ring will be used"),C=C[0]);var f=E([0,0]),O=Y(C),R=O.getNorthWest().distanceTo(O.getSouthWest())*O.getNorthEast().distanceTo(O.getNorthWest());R<1700&&(f=a3(C));var L1=C.length,C1=[];for(V=0;V<L1;V++){var d1=E(C[V]);C1.push(H.project(E([d1.lat-f.lat,d1.lng-f.lng])))}for(V=0,e=0;V<L1-1;V++)e+=C1[V].distanceTo(C1[V+1])/2;if(e===0)x=C1[0];else for(V=0,n=0;V<L1-1;V++)if(d=C1[V],m=C1[V+1],i=d.distanceTo(m),n+=i,n>e){v=(n-e)/i,x=[m.x-v*(m.x-d.x),m.y-v*(m.y-d.y)];break}var i1=H.unproject(w(x));return E([i1.lat+f.lat,i1.lng+f.lng])}var u6={__proto__:null,simplify:K0,pointToSegmentDistance:q0,closestPointOnSegment:l6,clipSegment:Y0,_getEdgeIntersection:V5,_getBitCode:G1,_sqClosestPointOnSegment:y2,isFlat:s1,_flat:J0,polylineCenter:X0},A3={project:function(C){return new k(C.lng,C.lat)},unproject:function(C){return new I(C.y,C.x)},bounds:new K([-180,-90],[180,90])},s3={R:6378137,R_MINOR:6356752314245179e-9,bounds:new K([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(C){var H=Math.PI/180,V=this.R,e=C.lat*H,i=this.R_MINOR/V,n=Math.sqrt(1-i*i),d=n*Math.sin(e),m=Math.tan(Math.PI/4-e/2)/Math.pow((1-d)/(1+d),n/2);return e=-V*Math.log(Math.max(m,1e-10)),new k(C.lng*H*V,e)},unproject:function(C){for(var H=180/Math.PI,V=this.R,e=this.R_MINOR/V,i=Math.sqrt(1-e*e),n=Math.exp(-C.y/V),d=Math.PI/2-2*Math.atan(n),m=0,v=.1,x;m<15&&Math.abs(v)>1e-7;m++)x=i*Math.sin(d),x=Math.pow((1-x)/(1+x),i/2),v=Math.PI/2-2*Math.atan(n*x)-d,d+=v;return new I(d*H,C.x*H/V)}},x6={__proto__:null,LonLat:A3,Mercator:s3,SphericalMercator:$5},c6=r({},k1,{code:"EPSG:3395",projection:s3,transformation:(function(){var C=.5/(Math.PI*s3.R);return x2(C,.5,-C,.5)})()}),C7=r({},k1,{code:"EPSG:4326",projection:A3,transformation:x2(1/180,1,-1/180,.5)}),h6=r({},f1,{projection:A3,transformation:x2(1,0,-1,0),scale:function(C){return Math.pow(2,C)},zoom:function(C){return Math.log(C)/Math.LN2},distance:function(C,H){var V=H.lng-C.lng,e=H.lat-C.lat;return Math.sqrt(V*V+e*e)},infinite:!0});f1.Earth=k1,f1.EPSG3395=c6,f1.EPSG3857=z5,f1.EPSG900913=O9,f1.EPSG4326=C7,f1.Simple=h6;var v1=u2.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(C){return C.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(C){return C&&C.removeLayer(this),this},getPane:function(C){return this._map.getPane(C?this.options[C]||C:this.options.pane)},addInteractiveTarget:function(C){return this._map._targets[s(C)]=this,this},removeInteractiveTarget:function(C){return delete this._map._targets[s(C)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(C){var H=C.target;if(H.hasLayer(this)){if(this._map=H,this._zoomAnimated=H._zoomAnimated,this.getEvents){var V=this.getEvents();H.on(V,this),this.once("remove",function(){H.off(V,this)},this)}this.onAdd(H),this.fire("add"),H.fire("layeradd",{layer:this})}}});F.include({addLayer:function(C){if(!C._layerAdd)throw new Error("The provided object is not a Layer.");var H=s(C);return this._layers[H]?this:(this._layers[H]=C,C._mapToAdd=this,C.beforeAdd&&C.beforeAdd(this),this.whenReady(C._layerAdd,C),this)},removeLayer:function(C){var H=s(C);return this._layers[H]?(this._loaded&&C.onRemove(this),delete this._layers[H],this._loaded&&(this.fire("layerremove",{layer:C}),C.fire("remove")),C._map=C._mapToAdd=null,this):this},hasLayer:function(C){return s(C)in this._layers},eachLayer:function(C,H){for(var V in this._layers)C.call(H,this._layers[V]);return this},_addLayers:function(C){C=C?p1(C)?C:[C]:[];for(var H=0,V=C.length;H<V;H++)this.addLayer(C[H])},_addZoomLimit:function(C){(!isNaN(C.options.maxZoom)||!isNaN(C.options.minZoom))&&(this._zoomBoundLayers[s(C)]=C,this._updateZoomLevels())},_removeZoomLimit:function(C){var H=s(C);this._zoomBoundLayers[H]&&(delete this._zoomBoundLayers[H],this._updateZoomLevels())},_updateZoomLevels:function(){var C=1/0,H=-1/0,V=this._getZoomSpan();for(var e in this._zoomBoundLayers){var i=this._zoomBoundLayers[e].options;C=i.minZoom===void 0?C:Math.min(C,i.minZoom),H=i.maxZoom===void 0?H:Math.max(H,i.maxZoom)}this._layersMaxZoom=H===-1/0?void 0:H,this._layersMinZoom=C===1/0?void 0:C,V!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var t2=v1.extend({initialize:function(C,H){T(this,H),this._layers={};var V,e;if(C)for(V=0,e=C.length;V<e;V++)this.addLayer(C[V])},addLayer:function(C){var H=this.getLayerId(C);return this._layers[H]=C,this._map&&this._map.addLayer(C),this},removeLayer:function(C){var H=C in this._layers?C:this.getLayerId(C);return this._map&&this._layers[H]&&this._map.removeLayer(this._layers[H]),delete this._layers[H],this},hasLayer:function(C){var H=typeof C=="number"?C:this.getLayerId(C);return H in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(C){var H=Array.prototype.slice.call(arguments,1),V,e;for(V in this._layers)e=this._layers[V],e[C]&&e[C].apply(e,H);return this},onAdd:function(C){this.eachLayer(C.addLayer,C)},onRemove:function(C){this.eachLayer(C.removeLayer,C)},eachLayer:function(C,H){for(var V in this._layers)C.call(H,this._layers[V]);return this},getLayer:function(C){return this._layers[C]},getLayers:function(){var C=[];return this.eachLayer(C.push,C),C},setZIndex:function(C){return this.invoke("setZIndex",C)},getLayerId:function(C){return s(C)}}),Z6=function(C,H){return new t2(C,H)},S1=t2.extend({addLayer:function(C){return this.hasLayer(C)?this:(C.addEventParent(this),t2.prototype.addLayer.call(this,C),this.fire("layeradd",{layer:C}))},removeLayer:function(C){return this.hasLayer(C)?(C in this._layers&&(C=this._layers[C]),C.removeEventParent(this),t2.prototype.removeLayer.call(this,C),this.fire("layerremove",{layer:C})):this},setStyle:function(C){return this.invoke("setStyle",C)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var C=new r1;for(var H in this._layers){var V=this._layers[H];C.extend(V.getBounds?V.getBounds():V.getLatLng())}return C}}),f6=function(C,H){return new S1(C,H)},r2=Z1.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(C){T(this,C)},createIcon:function(C){return this._createIcon("icon",C)},createShadow:function(C){return this._createIcon("shadow",C)},_createIcon:function(C,H){var V=this._getIconUrl(C);if(!V){if(C==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var e=this._createImg(V,H&&H.tagName==="IMG"?H:null);return this._setIconStyles(e,C),(this.options.crossOrigin||this.options.crossOrigin==="")&&(e.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),e},_setIconStyles:function(C,H){var V=this.options,e=V[H+"Size"];typeof e=="number"&&(e=[e,e]);var i=w(e),n=w(H==="shadow"&&V.shadowAnchor||V.iconAnchor||i&&i.divideBy(2,!0));C.className="leaflet-marker-"+H+" "+(V.className||""),n&&(C.style.marginLeft=-n.x+"px",C.style.marginTop=-n.y+"px"),i&&(C.style.width=i.x+"px",C.style.height=i.y+"px")},_createImg:function(C,H){return H=H||document.createElement("img"),H.src=C,H},_getIconUrl:function(C){return _.retina&&this.options[C+"RetinaUrl"]||this.options[C+"Url"]}});function S6(C){return new r2(C)}var b2=r2.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(C){return typeof b2.imagePath!="string"&&(b2.imagePath=this._detectIconPath()),(this.options.imagePath||b2.imagePath)+r2.prototype._getIconUrl.call(this,C)},_stripUrl:function(C){var H=function(V,e,i){var n=e.exec(V);return n&&n[i]};return C=H(C,/^url\((['"])?(.+)\1\)$/,2),C&&H(C,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var C=$("div","leaflet-default-icon-path",document.body),H=Z2(C,"background-image")||Z2(C,"backgroundImage");if(document.body.removeChild(C),H=this._stripUrl(H),H)return H;var V=document.querySelector('link[href$="leaflet.css"]');return V?V.href.substring(0,V.href.length-11-1):""}}),H7=c1.extend({initialize:function(C){this._marker=C},addHooks:function(){var C=this._marker._icon;this._draggable||(this._draggable=new P1(C,C,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),B(C,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&j(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(C){var H=this._marker,V=H._map,e=this._marker.options.autoPanSpeed,i=this._marker.options.autoPanPadding,n=I1(H._icon),d=V.getPixelBounds(),m=V.getPixelOrigin(),v=t1(d.min._subtract(m).add(i),d.max._subtract(m).subtract(i));if(!v.contains(n)){var x=w((Math.max(v.max.x,n.x)-v.max.x)/(d.max.x-v.max.x)-(Math.min(v.min.x,n.x)-v.min.x)/(d.min.x-v.min.x),(Math.max(v.max.y,n.y)-v.max.y)/(d.max.y-v.max.y)-(Math.min(v.min.y,n.y)-v.min.y)/(d.min.y-v.min.y)).multiplyBy(e);V.panBy(x,{animate:!1}),this._draggable._newPos._add(x),this._draggable._startPos._add(x),J(H._icon,this._draggable._newPos),this._onDrag(C),this._panRequest=e1(this._adjustPan.bind(this,C))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(C){this._marker.options.autoPan&&(n1(this._panRequest),this._panRequest=e1(this._adjustPan.bind(this,C)))},_onDrag:function(C){var H=this._marker,V=H._shadow,e=I1(H._icon),i=H._map.layerPointToLatLng(e);V&&J(V,e),H._latlng=i,C.latlng=i,C.oldLatLng=this._oldLatLng,H.fire("move",C).fire("drag",C)},_onDragEnd:function(C){n1(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",C)}}),L5=v1.extend({options:{icon:new b2,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(C,H){T(this,H),this._latlng=E(C)},onAdd:function(C){this._zoomAnimated=this._zoomAnimated&&C.options.markerZoomAnimation,this._zoomAnimated&&C.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(C){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&C.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(C){var H=this._latlng;return this._latlng=E(C),this.update(),this.fire("move",{oldLatLng:H,latlng:this._latlng})},setZIndexOffset:function(C){return this.options.zIndexOffset=C,this.update()},getIcon:function(){return this.options.icon},setIcon:function(C){return this.options.icon=C,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var C=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(C)}return this},_initIcon:function(){var C=this.options,H="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),V=C.icon.createIcon(this._icon),e=!1;V!==this._icon&&(this._icon&&this._removeIcon(),e=!0,C.title&&(V.title=C.title),V.tagName==="IMG"&&(V.alt=C.alt||"")),B(V,H),C.keyboard&&(V.tabIndex="0",V.setAttribute("role","button")),this._icon=V,C.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&P(V,"focus",this._panOnFocus,this);var i=C.icon.createShadow(this._shadow),n=!1;i!==this._shadow&&(this._removeShadow(),n=!0),i&&(B(i,H),i.alt=""),this._shadow=i,C.opacity<1&&this._updateOpacity(),e&&this.getPane().appendChild(this._icon),this._initInteraction(),i&&n&&this.getPane(C.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&G(this._icon,"focus",this._panOnFocus,this),q(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&q(this._shadow),this._shadow=null},_setPos:function(C){this._icon&&J(this._icon,C),this._shadow&&J(this._shadow,C),this._zIndex=C.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(C){this._icon&&(this._icon.style.zIndex=this._zIndex+C)},_animateZoom:function(C){var H=this._map._latLngToNewLayerPoint(this._latlng,C.zoom,C.center).round();this._setPos(H)},_initInteraction:function(){if(this.options.interactive&&(B(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),H7)){var C=this.options.draggable;this.dragging&&(C=this.dragging.enabled(),this.dragging.disable()),this.dragging=new H7(this),C&&this.dragging.enable()}},setOpacity:function(C){return this.options.opacity=C,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var C=this.options.opacity;this._icon&&A1(this._icon,C),this._shadow&&A1(this._shadow,C)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var C=this._map;if(C){var H=this.options.icon.options,V=H.iconSize?w(H.iconSize):w(0,0),e=H.iconAnchor?w(H.iconAnchor):w(0,0);C.panInside(this._latlng,{paddingTopLeft:e,paddingBottomRight:V.subtract(e)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function g6(C,H){return new L5(C,H)}var T1=v1.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(C){this._renderer=C.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(C){return T(this,C),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&C&&Object.prototype.hasOwnProperty.call(C,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),e5=T1.extend({options:{fill:!0,radius:10},initialize:function(C,H){T(this,H),this._latlng=E(C),this._radius=this.options.radius},setLatLng:function(C){var H=this._latlng;return this._latlng=E(C),this.redraw(),this.fire("move",{oldLatLng:H,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(C){return this.options.radius=this._radius=C,this.redraw()},getRadius:function(){return this._radius},setStyle:function(C){var H=C&&C.radius||this._radius;return T1.prototype.setStyle.call(this,C),this.setRadius(H),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var C=this._radius,H=this._radiusY||C,V=this._clickTolerance(),e=[C+V,H+V];this._pxBounds=new K(this._point.subtract(e),this._point.add(e))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(C){return C.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function _6(C,H){return new e5(C,H)}var d3=e5.extend({initialize:function(C,H,V){if(typeof H=="number"&&(H=r({},V,{radius:H})),T(this,H),this._latlng=E(C),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(C){return this._mRadius=C,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var C=[this._radius,this._radiusY||this._radius];return new r1(this._map.layerPointToLatLng(this._point.subtract(C)),this._map.layerPointToLatLng(this._point.add(C)))},setStyle:T1.prototype.setStyle,_project:function(){var C=this._latlng.lng,H=this._latlng.lat,V=this._map,e=V.options.crs;if(e.distance===k1.distance){var i=Math.PI/180,n=this._mRadius/k1.R/i,d=V.project([H+n,C]),m=V.project([H-n,C]),v=d.add(m).divideBy(2),x=V.unproject(v).lat,f=Math.acos((Math.cos(n*i)-Math.sin(H*i)*Math.sin(x*i))/(Math.cos(H*i)*Math.cos(x*i)))/i;(isNaN(f)||f===0)&&(f=n/Math.cos(Math.PI/180*H)),this._point=v.subtract(V.getPixelOrigin()),this._radius=isNaN(f)?0:v.x-V.project([x,C-f]).x,this._radiusY=v.y-d.y}else{var O=e.unproject(e.project(this._latlng).subtract([this._mRadius,0]));this._point=V.latLngToLayerPoint(this._latlng),this._radius=this._point.x-V.latLngToLayerPoint(O).x}this._updateBounds()}});function O6(C,H,V){return new d3(C,H,V)}var g1=T1.extend({options:{smoothFactor:1,noClip:!1},initialize:function(C,H){T(this,H),this._setLatLngs(C)},getLatLngs:function(){return this._latlngs},setLatLngs:function(C){return this._setLatLngs(C),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(C){for(var H=1/0,V=null,e=y2,i,n,d=0,m=this._parts.length;d<m;d++)for(var v=this._parts[d],x=1,f=v.length;x<f;x++){i=v[x-1],n=v[x];var O=e(C,i,n,!0);O<H&&(H=O,V=e(C,i,n))}return V&&(V.distance=Math.sqrt(H)),V},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return X0(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(C,H){return H=H||this._defaultShape(),C=E(C),H.push(C),this._bounds.extend(C),this.redraw()},_setLatLngs:function(C){this._bounds=new r1,this._latlngs=this._convertLatLngs(C)},_defaultShape:function(){return s1(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(C){for(var H=[],V=s1(C),e=0,i=C.length;e<i;e++)V?(H[e]=E(C[e]),this._bounds.extend(H[e])):H[e]=this._convertLatLngs(C[e]);return H},_project:function(){var C=new K;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,C),this._bounds.isValid()&&C.isValid()&&(this._rawPxBounds=C,this._updateBounds())},_updateBounds:function(){var C=this._clickTolerance(),H=new k(C,C);this._rawPxBounds&&(this._pxBounds=new K([this._rawPxBounds.min.subtract(H),this._rawPxBounds.max.add(H)]))},_projectLatlngs:function(C,H,V){var e=C[0]instanceof I,i=C.length,n,d;if(e){for(d=[],n=0;n<i;n++)d[n]=this._map.latLngToLayerPoint(C[n]),V.extend(d[n]);H.push(d)}else for(n=0;n<i;n++)this._projectLatlngs(C[n],H,V)},_clipPoints:function(){var C=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(C))){if(this.options.noClip){this._parts=this._rings;return}var H=this._parts,V,e,i,n,d,m,v;for(V=0,i=0,n=this._rings.length;V<n;V++)for(v=this._rings[V],e=0,d=v.length;e<d-1;e++)m=Y0(v[e],v[e+1],C,e,!0),m&&(H[i]=H[i]||[],H[i].push(m[0]),(m[1]!==v[e+1]||e===d-2)&&(H[i].push(m[1]),i++))}},_simplifyPoints:function(){for(var C=this._parts,H=this.options.smoothFactor,V=0,e=C.length;V<e;V++)C[V]=K0(C[V],H)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(C,H){var V,e,i,n,d,m,v=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(C))return!1;for(V=0,n=this._parts.length;V<n;V++)for(m=this._parts[V],e=0,d=m.length,i=d-1;e<d;i=e++)if(!(!H&&e===0)&&q0(C,m[i],m[e])<=v)return!0;return!1}});function y6(C,H){return new g1(C,H)}g1._flat=J0;var i2=g1.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return Q0(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(C){var H=g1.prototype._convertLatLngs.call(this,C),V=H.length;return V>=2&&H[0]instanceof I&&H[0].equals(H[V-1])&&H.pop(),H},_setLatLngs:function(C){g1.prototype._setLatLngs.call(this,C),s1(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return s1(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var C=this._renderer._bounds,H=this.options.weight,V=new k(H,H);if(C=new K(C.min.subtract(V),C.max.add(V)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(C))){if(this.options.noClip){this._parts=this._rings;return}for(var e=0,i=this._rings.length,n;e<i;e++)n=G0(this._rings[e],C,!0),n.length&&this._parts.push(n)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(C){var H=!1,V,e,i,n,d,m,v,x;if(!this._pxBounds||!this._pxBounds.contains(C))return!1;for(n=0,v=this._parts.length;n<v;n++)for(V=this._parts[n],d=0,x=V.length,m=x-1;d<x;m=d++)e=V[d],i=V[m],e.y>C.y!=i.y>C.y&&C.x<(i.x-e.x)*(C.y-e.y)/(i.y-e.y)+e.x&&(H=!H);return H||g1.prototype._containsPoint.call(this,C,!0)}});function b6(C,H){return new i2(C,H)}var _1=S1.extend({initialize:function(C,H){T(this,H),this._layers={},C&&this.addData(C)},addData:function(C){var H=p1(C)?C:C.features,V,e,i;if(H){for(V=0,e=H.length;V<e;V++)i=H[V],(i.geometries||i.geometry||i.features||i.coordinates)&&this.addData(i);return this}var n=this.options;if(n.filter&&!n.filter(C))return this;var d=t5(C,n);return d?(d.feature=M5(C),d.defaultOptions=d.options,this.resetStyle(d),n.onEachFeature&&n.onEachFeature(C,d),this.addLayer(d)):this},resetStyle:function(C){return C===void 0?this.eachLayer(this.resetStyle,this):(C.options=r({},C.defaultOptions),this._setLayerStyle(C,this.options.style),this)},setStyle:function(C){return this.eachLayer(function(H){this._setLayerStyle(H,C)},this)},_setLayerStyle:function(C,H){C.setStyle&&(typeof H=="function"&&(H=H(C.feature)),C.setStyle(H))}});function t5(C,H){var V=C.type==="Feature"?C.geometry:C,e=V?V.coordinates:null,i=[],n=H&&H.pointToLayer,d=H&&H.coordsToLatLng||l3,m,v,x,f;if(!e&&!V)return null;switch(V.type){case"Point":return m=d(e),V7(n,C,m,H);case"MultiPoint":for(x=0,f=e.length;x<f;x++)m=d(e[x]),i.push(V7(n,C,m,H));return new S1(i);case"LineString":case"MultiLineString":return v=r5(e,V.type==="LineString"?0:1,d),new g1(v,H);case"Polygon":case"MultiPolygon":return v=r5(e,V.type==="Polygon"?1:2,d),new i2(v,H);case"GeometryCollection":for(x=0,f=V.geometries.length;x<f;x++){var O=t5({geometry:V.geometries[x],type:"Feature",properties:C.properties},H);O&&i.push(O)}return new S1(i);case"FeatureCollection":for(x=0,f=V.features.length;x<f;x++){var R=t5(V.features[x],H);R&&i.push(R)}return new S1(i);default:throw new Error("Invalid GeoJSON object.")}}function V7(C,H,V,e){return C?C(H,V):new L5(V,e&&e.markersInheritOptions&&e)}function l3(C){return new I(C[1],C[0],C[2])}function r5(C,H,V){for(var e=[],i=0,n=C.length,d;i<n;i++)d=H?r5(C[i],H-1,V):(V||l3)(C[i]),e.push(d);return e}function p3(C,H){return C=E(C),C.alt!==void 0?[g(C.lng,H),g(C.lat,H),g(C.alt,H)]:[g(C.lng,H),g(C.lat,H)]}function i5(C,H,V,e){for(var i=[],n=0,d=C.length;n<d;n++)i.push(H?i5(C[n],s1(C[n])?0:H-1,V,e):p3(C[n],e));return!H&&V&&i.length>0&&i.push(i[0].slice()),i}function M2(C,H){return C.feature?r({},C.feature,{geometry:H}):M5(H)}function M5(C){return C.type==="Feature"||C.type==="FeatureCollection"?C:{type:"Feature",properties:{},geometry:C}}var m3={toGeoJSON:function(C){return M2(this,{type:"Point",coordinates:p3(this.getLatLng(),C)})}};L5.include(m3),d3.include(m3),e5.include(m3),g1.include({toGeoJSON:function(C){var H=!s1(this._latlngs),V=i5(this._latlngs,H?1:0,!1,C);return M2(this,{type:(H?"Multi":"")+"LineString",coordinates:V})}}),i2.include({toGeoJSON:function(C){var H=!s1(this._latlngs),V=H&&!s1(this._latlngs[0]),e=i5(this._latlngs,V?2:H?1:0,!0,C);return H||(e=[e]),M2(this,{type:(V?"Multi":"")+"Polygon",coordinates:e})}}),t2.include({toMultiPoint:function(C){var H=[];return this.eachLayer(function(V){H.push(V.toGeoJSON(C).geometry.coordinates)}),M2(this,{type:"MultiPoint",coordinates:H})},toGeoJSON:function(C){var H=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(H==="MultiPoint")return this.toMultiPoint(C);var V=H==="GeometryCollection",e=[];return this.eachLayer(function(i){if(i.toGeoJSON){var n=i.toGeoJSON(C);if(V)e.push(n.geometry);else{var d=M5(n);d.type==="FeatureCollection"?e.push.apply(e,d.features):e.push(d)}}}),V?M2(this,{geometries:e,type:"GeometryCollection"}):{type:"FeatureCollection",features:e}}});function L7(C,H){return new _1(C,H)}var w6=L7,o5=v1.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(C,H,V){this._url=C,this._bounds=Y(H),T(this,V)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(B(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){q(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(C){return this.options.opacity=C,this._image&&this._updateOpacity(),this},setStyle:function(C){return C.opacity&&this.setOpacity(C.opacity),this},bringToFront:function(){return this._map&&L2(this._image),this},bringToBack:function(){return this._map&&e2(this._image),this},setUrl:function(C){return this._url=C,this._image&&(this._image.src=C),this},setBounds:function(C){return this._bounds=Y(C),this._map&&this._reset(),this},getEvents:function(){var C={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(C.zoomanim=this._animateZoom),C},setZIndex:function(C){return this.options.zIndex=C,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var C=this._url.tagName==="IMG",H=this._image=C?this._url:$("img");if(B(H,"leaflet-image-layer"),this._zoomAnimated&&B(H,"leaflet-zoom-animated"),this.options.className&&B(H,this.options.className),H.onselectstart=h,H.onmousemove=h,H.onload=o(this.fire,this,"load"),H.onerror=o(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(H.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),C){this._url=H.src;return}H.src=this._url,H.alt=this.options.alt},_animateZoom:function(C){var H=this._map.getZoomScale(C.zoom),V=this._map._latLngBoundsToNewLayerBounds(this._bounds,C.zoom,C.center).min;N1(this._image,V,H)},_reset:function(){var C=this._image,H=new K(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),V=H.getSize();J(C,H.min),C.style.width=V.x+"px",C.style.height=V.y+"px"},_updateOpacity:function(){A1(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var C=this.options.errorOverlayUrl;C&&this._url!==C&&(this._url=C,this._image.src=C)},getCenter:function(){return this._bounds.getCenter()}}),k6=function(C,H,V){return new o5(C,H,V)},e7=o5.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var C=this._url.tagName==="VIDEO",H=this._image=C?this._url:$("video");if(B(H,"leaflet-image-layer"),this._zoomAnimated&&B(H,"leaflet-zoom-animated"),this.options.className&&B(H,this.options.className),H.onselectstart=h,H.onmousemove=h,H.onloadeddata=o(this.fire,this,"load"),C){for(var V=H.getElementsByTagName("source"),e=[],i=0;i<V.length;i++)e.push(V[i].src);this._url=V.length>0?e:[H.src];return}p1(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(H.style,"objectFit")&&(H.style.objectFit="fill"),H.autoplay=!!this.options.autoplay,H.loop=!!this.options.loop,H.muted=!!this.options.muted,H.playsInline=!!this.options.playsInline;for(var n=0;n<this._url.length;n++){var d=$("source");d.src=this._url[n],H.appendChild(d)}}});function P6(C,H,V){return new e7(C,H,V)}var t7=o5.extend({_initImage:function(){var C=this._image=this._url;B(C,"leaflet-image-layer"),this._zoomAnimated&&B(C,"leaflet-zoom-animated"),this.options.className&&B(C,this.options.className),C.onselectstart=h,C.onmousemove=h}});function T6(C,H,V){return new t7(C,H,V)}var h1=v1.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(C,H){C&&(C instanceof I||p1(C))?(this._latlng=E(C),T(this,H)):(T(this,C),this._source=H),this.options.content&&(this._content=this.options.content)},openOn:function(C){return C=arguments.length?C:this._source._map,C.hasLayer(this)||C.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(C){return this._map?this.close():(arguments.length?this._source=C:C=this._source,this._prepareOpen(),this.openOn(C._map)),this},onAdd:function(C){this._zoomAnimated=C._zoomAnimated,this._container||this._initLayout(),C._fadeAnimated&&A1(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),C._fadeAnimated&&A1(this._container,1),this.bringToFront(),this.options.interactive&&(B(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(C){C._fadeAnimated?(A1(this._container,0),this._removeTimeout=setTimeout(o(q,void 0,this._container),200)):q(this._container),this.options.interactive&&(j(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(C){return this._latlng=E(C),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(C){return this._content=C,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var C={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(C.zoomanim=this._animateZoom),C},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&L2(this._container),this},bringToBack:function(){return this._map&&e2(this._container),this},_prepareOpen:function(C){var H=this._source;if(!H._map)return!1;if(H instanceof S1){H=null;var V=this._source._layers;for(var e in V)if(V[e]._map){H=V[e];break}if(!H)return!1;this._source=H}if(!C)if(H.getCenter)C=H.getCenter();else if(H.getLatLng)C=H.getLatLng();else if(H.getBounds)C=H.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(C),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var C=this._contentNode,H=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof H=="string")C.innerHTML=H;else{for(;C.hasChildNodes();)C.removeChild(C.firstChild);C.appendChild(H)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var C=this._map.latLngToLayerPoint(this._latlng),H=w(this.options.offset),V=this._getAnchor();this._zoomAnimated?J(this._container,C.add(V)):H=H.add(C).add(V);var e=this._containerBottom=-H.y,i=this._containerLeft=-Math.round(this._containerWidth/2)+H.x;this._container.style.bottom=e+"px",this._container.style.left=i+"px"}},_getAnchor:function(){return[0,0]}});F.include({_initOverlay:function(C,H,V,e){var i=H;return i instanceof C||(i=new C(e).setContent(H)),V&&i.setLatLng(V),i}}),v1.include({_initOverlay:function(C,H,V,e){var i=V;return i instanceof C?(T(i,e),i._source=this):(i=H&&!e?H:new C(e,this),i.setContent(V)),i}});var a5=h1.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(C){return C=arguments.length?C:this._source._map,!C.hasLayer(this)&&C._popup&&C._popup.options.autoClose&&C.removeLayer(C._popup),C._popup=this,h1.prototype.openOn.call(this,C)},onAdd:function(C){h1.prototype.onAdd.call(this,C),C.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof T1||this._source.on("preclick",W1))},onRemove:function(C){h1.prototype.onRemove.call(this,C),C.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof T1||this._source.off("preclick",W1))},getEvents:function(){var C=h1.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(C.preclick=this.close),this.options.keepInView&&(C.moveend=this._adjustPan),C},_initLayout:function(){var C="leaflet-popup",H=this._container=$("div",C+" "+(this.options.className||"")+" leaflet-zoom-animated"),V=this._wrapper=$("div",C+"-content-wrapper",H);if(this._contentNode=$("div",C+"-content",V),_2(H),r3(this._contentNode),P(H,"contextmenu",W1),this._tipContainer=$("div",C+"-tip-container",H),this._tip=$("div",C+"-tip",this._tipContainer),this.options.closeButton){var e=this._closeButton=$("a",C+"-close-button",H);e.setAttribute("role","button"),e.setAttribute("aria-label","Close popup"),e.href="#close",e.innerHTML='<span aria-hidden="true">&#215;</span>',P(e,"click",function(i){V1(i),this.close()},this)}},_updateLayout:function(){var C=this._contentNode,H=C.style;H.width="",H.whiteSpace="nowrap";var V=C.offsetWidth;V=Math.min(V,this.options.maxWidth),V=Math.max(V,this.options.minWidth),H.width=V+1+"px",H.whiteSpace="",H.height="";var e=C.offsetHeight,i=this.options.maxHeight,n="leaflet-popup-scrolled";i&&e>i?(H.height=i+"px",B(C,n)):j(C,n),this._containerWidth=this._container.offsetWidth},_animateZoom:function(C){var H=this._map._latLngToNewLayerPoint(this._latlng,C.zoom,C.center),V=this._getAnchor();J(this._container,H.add(V))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var C=this._map,H=parseInt(Z2(this._container,"marginBottom"),10)||0,V=this._container.offsetHeight+H,e=this._containerWidth,i=new k(this._containerLeft,-V-this._containerBottom);i._add(I1(this._container));var n=C.layerPointToContainerPoint(i),d=w(this.options.autoPanPadding),m=w(this.options.autoPanPaddingTopLeft||d),v=w(this.options.autoPanPaddingBottomRight||d),x=C.getSize(),f=0,O=0;n.x+e+v.x>x.x&&(f=n.x+e-x.x+v.x),n.x-f-m.x<0&&(f=n.x-m.x),n.y+V+v.y>x.y&&(O=n.y+V-x.y+v.y),n.y-O-m.y<0&&(O=n.y-m.y),(f||O)&&(this.options.keepInView&&(this._autopanning=!0),C.fire("autopanstart").panBy([f,O]))}},_getAnchor:function(){return w(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),B6=function(C,H){return new a5(C,H)};F.mergeOptions({closePopupOnClick:!0}),F.include({openPopup:function(C,H,V){return this._initOverlay(a5,C,H,V).openOn(this),this},closePopup:function(C){return C=arguments.length?C:this._popup,C&&C.close(),this}}),v1.include({bindPopup:function(C,H){return this._popup=this._initOverlay(a5,this._popup,C,H),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(C){return this._popup&&(this instanceof S1||(this._popup._source=this),this._popup._prepareOpen(C||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(C){return this._popup&&this._popup.setContent(C),this},getPopup:function(){return this._popup},_openPopup:function(C){if(!(!this._popup||!this._map)){U1(C);var H=C.layer||C.target;if(this._popup._source===H&&!(H instanceof T1)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(C.latlng);return}this._popup._source=H,this.openPopup(C.latlng)}},_movePopup:function(C){this._popup.setLatLng(C.latlng)},_onKeyPress:function(C){C.originalEvent.keyCode===13&&this._openPopup(C)}});var n5=h1.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(C){h1.prototype.onAdd.call(this,C),this.setOpacity(this.options.opacity),C.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(C){h1.prototype.onRemove.call(this,C),C.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var C=h1.prototype.getEvents.call(this);return this.options.permanent||(C.preclick=this.close),C},_initLayout:function(){var C="leaflet-tooltip",H=C+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=$("div",H),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+s(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(C){var H,V,e=this._map,i=this._container,n=e.latLngToContainerPoint(e.getCenter()),d=e.layerPointToContainerPoint(C),m=this.options.direction,v=i.offsetWidth,x=i.offsetHeight,f=w(this.options.offset),O=this._getAnchor();m==="top"?(H=v/2,V=x):m==="bottom"?(H=v/2,V=0):m==="center"?(H=v/2,V=x/2):m==="right"?(H=0,V=x/2):m==="left"?(H=v,V=x/2):d.x<n.x?(m="right",H=0,V=x/2):(m="left",H=v+(f.x+O.x)*2,V=x/2),C=C.subtract(w(H,V,!0)).add(f).add(O),j(i,"leaflet-tooltip-right"),j(i,"leaflet-tooltip-left"),j(i,"leaflet-tooltip-top"),j(i,"leaflet-tooltip-bottom"),B(i,"leaflet-tooltip-"+m),J(i,C)},_updatePosition:function(){var C=this._map.latLngToLayerPoint(this._latlng);this._setPosition(C)},setOpacity:function(C){this.options.opacity=C,this._container&&A1(this._container,C)},_animateZoom:function(C){var H=this._map._latLngToNewLayerPoint(this._latlng,C.zoom,C.center);this._setPosition(H)},_getAnchor:function(){return w(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),R6=function(C,H){return new n5(C,H)};F.include({openTooltip:function(C,H,V){return this._initOverlay(n5,C,H,V).openOn(this),this},closeTooltip:function(C){return C.close(),this}}),v1.include({bindTooltip:function(C,H){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(n5,this._tooltip,C,H),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(C){if(!(!C&&this._tooltipHandlersAdded)){var H=C?"off":"on",V={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?V.add=this._openTooltip:(V.mouseover=this._openTooltip,V.mouseout=this.closeTooltip,V.click=this._openTooltip,this._map?this._addFocusListeners():V.add=this._addFocusListeners),this._tooltip.options.sticky&&(V.mousemove=this._moveTooltip),this[H](V),this._tooltipHandlersAdded=!C}},openTooltip:function(C){return this._tooltip&&(this instanceof S1||(this._tooltip._source=this),this._tooltip._prepareOpen(C)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(C){return this._tooltip&&this._tooltip.setContent(C),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(C){var H=typeof C.getElement=="function"&&C.getElement();H&&(P(H,"focus",function(){this._tooltip._source=C,this.openTooltip()},this),P(H,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(C){var H=typeof C.getElement=="function"&&C.getElement();H&&H.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(C){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var H=this;this._map.once("moveend",function(){H._openOnceFlag=!1,H._openTooltip(C)});return}this._tooltip._source=C.layer||C.target,this.openTooltip(this._tooltip.options.sticky?C.latlng:void 0)}},_moveTooltip:function(C){var H=C.latlng,V,e;this._tooltip.options.sticky&&C.originalEvent&&(V=this._map.mouseEventToContainerPoint(C.originalEvent),e=this._map.containerPointToLayerPoint(V),H=this._map.layerPointToLatLng(e)),this._tooltip.setLatLng(H)}});var r7=r2.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(C){var H=C&&C.tagName==="DIV"?C:document.createElement("div"),V=this.options;if(V.html instanceof Element?(Y2(H),H.appendChild(V.html)):H.innerHTML=V.html!==!1?V.html:"",V.bgPos){var e=w(V.bgPos);H.style.backgroundPosition=-e.x+"px "+-e.y+"px"}return this._setIconStyles(H,"icon"),H},createShadow:function(){return null}});function E6(C){return new r7(C)}r2.Default=b2;var w2=v1.extend({options:{tileSize:256,opacity:1,updateWhenIdle:_.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(C){T(this,C)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(C){C._addZoomLimit(this)},onRemove:function(C){this._removeAllTiles(),q(this._container),C._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(L2(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(e2(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(C){return this.options.opacity=C,this._updateOpacity(),this},setZIndex:function(C){return this.options.zIndex=C,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var C=this._clampZoom(this._map.getZoom());C!==this._tileZoom&&(this._tileZoom=C,this._updateLevels()),this._update()}return this},getEvents:function(){var C={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=p(this._onMoveEnd,this.options.updateInterval,this)),C.move=this._onMove),this._zoomAnimated&&(C.zoomanim=this._animateZoom),C},createTile:function(){return document.createElement("div")},getTileSize:function(){var C=this.options.tileSize;return C instanceof k?C:new k(C,C)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(C){for(var H=this.getPane().children,V=-C(-1/0,1/0),e=0,i=H.length,n;e<i;e++)n=H[e].style.zIndex,H[e]!==this._container&&n&&(V=C(V,+n));isFinite(V)&&(this.options.zIndex=V+C(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!_.ielt9){A1(this._container,this.options.opacity);var C=+new Date,H=!1,V=!1;for(var e in this._tiles){var i=this._tiles[e];if(!(!i.current||!i.loaded)){var n=Math.min(1,(C-i.loaded)/200);A1(i.el,n),n<1?H=!0:(i.active?V=!0:this._onOpaqueTile(i),i.active=!0)}}V&&!this._noPrune&&this._pruneTiles(),H&&(n1(this._fadeFrame),this._fadeFrame=e1(this._updateOpacity,this))}},_onOpaqueTile:h,_initContainer:function(){this._container||(this._container=$("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var C=this._tileZoom,H=this.options.maxZoom;if(C!==void 0){for(var V in this._levels)V=Number(V),this._levels[V].el.children.length||V===C?(this._levels[V].el.style.zIndex=H-Math.abs(C-V),this._onUpdateLevel(V)):(q(this._levels[V].el),this._removeTilesAtZoom(V),this._onRemoveLevel(V),delete this._levels[V]);var e=this._levels[C],i=this._map;return e||(e=this._levels[C]={},e.el=$("div","leaflet-tile-container leaflet-zoom-animated",this._container),e.el.style.zIndex=H,e.origin=i.project(i.unproject(i.getPixelOrigin()),C).round(),e.zoom=C,this._setZoomTransform(e,i.getCenter(),i.getZoom()),h(e.el.offsetWidth),this._onCreateLevel(e)),this._level=e,e}},_onUpdateLevel:h,_onRemoveLevel:h,_onCreateLevel:h,_pruneTiles:function(){if(this._map){var C,H,V=this._map.getZoom();if(V>this.options.maxZoom||V<this.options.minZoom){this._removeAllTiles();return}for(C in this._tiles)H=this._tiles[C],H.retain=H.current;for(C in this._tiles)if(H=this._tiles[C],H.current&&!H.active){var e=H.coords;this._retainParent(e.x,e.y,e.z,e.z-5)||this._retainChildren(e.x,e.y,e.z,e.z+2)}for(C in this._tiles)this._tiles[C].retain||this._removeTile(C)}},_removeTilesAtZoom:function(C){for(var H in this._tiles)this._tiles[H].coords.z===C&&this._removeTile(H)},_removeAllTiles:function(){for(var C in this._tiles)this._removeTile(C)},_invalidateAll:function(){for(var C in this._levels)q(this._levels[C].el),this._onRemoveLevel(Number(C)),delete this._levels[C];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(C,H,V,e){var i=Math.floor(C/2),n=Math.floor(H/2),d=V-1,m=new k(+i,+n);m.z=+d;var v=this._tileCoordsToKey(m),x=this._tiles[v];return x&&x.active?(x.retain=!0,!0):(x&&x.loaded&&(x.retain=!0),d>e?this._retainParent(i,n,d,e):!1)},_retainChildren:function(C,H,V,e){for(var i=2*C;i<2*C+2;i++)for(var n=2*H;n<2*H+2;n++){var d=new k(i,n);d.z=V+1;var m=this._tileCoordsToKey(d),v=this._tiles[m];if(v&&v.active){v.retain=!0;continue}else v&&v.loaded&&(v.retain=!0);V+1<e&&this._retainChildren(i,n,V+1,e)}},_resetView:function(C){var H=C&&(C.pinch||C.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),H,H)},_animateZoom:function(C){this._setView(C.center,C.zoom,!0,C.noUpdate)},_clampZoom:function(C){var H=this.options;return H.minNativeZoom!==void 0&&C<H.minNativeZoom?H.minNativeZoom:H.maxNativeZoom!==void 0&&H.maxNativeZoom<C?H.maxNativeZoom:C},_setView:function(C,H,V,e){var i=Math.round(H);this.options.maxZoom!==void 0&&i>this.options.maxZoom||this.options.minZoom!==void 0&&i<this.options.minZoom?i=void 0:i=this._clampZoom(i);var n=this.options.updateWhenZooming&&i!==this._tileZoom;(!e||n)&&(this._tileZoom=i,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),i!==void 0&&this._update(C),V||this._pruneTiles(),this._noPrune=!!V),this._setZoomTransforms(C,H)},_setZoomTransforms:function(C,H){for(var V in this._levels)this._setZoomTransform(this._levels[V],C,H)},_setZoomTransform:function(C,H,V){var e=this._map.getZoomScale(V,C.zoom),i=C.origin.multiplyBy(e).subtract(this._map._getNewPixelOrigin(H,V)).round();_.any3d?N1(C.el,i,e):J(C.el,i)},_resetGrid:function(){var C=this._map,H=C.options.crs,V=this._tileSize=this.getTileSize(),e=this._tileZoom,i=this._map.getPixelWorldBounds(this._tileZoom);i&&(this._globalTileRange=this._pxBoundsToTileRange(i)),this._wrapX=H.wrapLng&&!this.options.noWrap&&[Math.floor(C.project([0,H.wrapLng[0]],e).x/V.x),Math.ceil(C.project([0,H.wrapLng[1]],e).x/V.y)],this._wrapY=H.wrapLat&&!this.options.noWrap&&[Math.floor(C.project([H.wrapLat[0],0],e).y/V.x),Math.ceil(C.project([H.wrapLat[1],0],e).y/V.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(C){var H=this._map,V=H._animatingZoom?Math.max(H._animateToZoom,H.getZoom()):H.getZoom(),e=H.getZoomScale(V,this._tileZoom),i=H.project(C,this._tileZoom).floor(),n=H.getSize().divideBy(e*2);return new K(i.subtract(n),i.add(n))},_update:function(C){var H=this._map;if(H){var V=this._clampZoom(H.getZoom());if(C===void 0&&(C=H.getCenter()),this._tileZoom!==void 0){var e=this._getTiledPixelBounds(C),i=this._pxBoundsToTileRange(e),n=i.getCenter(),d=[],m=this.options.keepBuffer,v=new K(i.getBottomLeft().subtract([m,-m]),i.getTopRight().add([m,-m]));if(!(isFinite(i.min.x)&&isFinite(i.min.y)&&isFinite(i.max.x)&&isFinite(i.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var x in this._tiles){var f=this._tiles[x].coords;(f.z!==this._tileZoom||!v.contains(new k(f.x,f.y)))&&(this._tiles[x].current=!1)}if(Math.abs(V-this._tileZoom)>1){this._setView(C,V);return}for(var O=i.min.y;O<=i.max.y;O++)for(var R=i.min.x;R<=i.max.x;R++){var L1=new k(R,O);if(L1.z=this._tileZoom,!!this._isValidTile(L1)){var C1=this._tiles[this._tileCoordsToKey(L1)];C1?C1.current=!0:d.push(L1)}}if(d.sort(function(i1,a2){return i1.distanceTo(n)-a2.distanceTo(n)}),d.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var d1=document.createDocumentFragment();for(R=0;R<d.length;R++)this._addTile(d[R],d1);this._level.el.appendChild(d1)}}}},_isValidTile:function(C){var H=this._map.options.crs;if(!H.infinite){var V=this._globalTileRange;if(!H.wrapLng&&(C.x<V.min.x||C.x>V.max.x)||!H.wrapLat&&(C.y<V.min.y||C.y>V.max.y))return!1}if(!this.options.bounds)return!0;var e=this._tileCoordsToBounds(C);return Y(this.options.bounds).overlaps(e)},_keyToBounds:function(C){return this._tileCoordsToBounds(this._keyToTileCoords(C))},_tileCoordsToNwSe:function(C){var H=this._map,V=this.getTileSize(),e=C.scaleBy(V),i=e.add(V),n=H.unproject(e,C.z),d=H.unproject(i,C.z);return[n,d]},_tileCoordsToBounds:function(C){var H=this._tileCoordsToNwSe(C),V=new r1(H[0],H[1]);return this.options.noWrap||(V=this._map.wrapLatLngBounds(V)),V},_tileCoordsToKey:function(C){return C.x+":"+C.y+":"+C.z},_keyToTileCoords:function(C){var H=C.split(":"),V=new k(+H[0],+H[1]);return V.z=+H[2],V},_removeTile:function(C){var H=this._tiles[C];H&&(q(H.el),delete this._tiles[C],this.fire("tileunload",{tile:H.el,coords:this._keyToTileCoords(C)}))},_initTile:function(C){B(C,"leaflet-tile");var H=this.getTileSize();C.style.width=H.x+"px",C.style.height=H.y+"px",C.onselectstart=h,C.onmousemove=h,_.ielt9&&this.options.opacity<1&&A1(C,this.options.opacity)},_addTile:function(C,H){var V=this._getTilePos(C),e=this._tileCoordsToKey(C),i=this.createTile(this._wrapCoords(C),o(this._tileReady,this,C));this._initTile(i),this.createTile.length<2&&e1(o(this._tileReady,this,C,null,i)),J(i,V),this._tiles[e]={el:i,coords:C,current:!0},H.appendChild(i),this.fire("tileloadstart",{tile:i,coords:C})},_tileReady:function(C,H,V){H&&this.fire("tileerror",{error:H,tile:V,coords:C});var e=this._tileCoordsToKey(C);V=this._tiles[e],V&&(V.loaded=+new Date,this._map._fadeAnimated?(A1(V.el,0),n1(this._fadeFrame),this._fadeFrame=e1(this._updateOpacity,this)):(V.active=!0,this._pruneTiles()),H||(B(V.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:V.el,coords:C})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),_.ielt9||!this._map._fadeAnimated?e1(this._pruneTiles,this):setTimeout(o(this._pruneTiles,this),250)))},_getTilePos:function(C){return C.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(C){var H=new k(this._wrapX?u(C.x,this._wrapX):C.x,this._wrapY?u(C.y,this._wrapY):C.y);return H.z=C.z,H},_pxBoundsToTileRange:function(C){var H=this.getTileSize();return new K(C.min.unscaleBy(H).floor(),C.max.unscaleBy(H).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var C in this._tiles)if(!this._tiles[C].loaded)return!1;return!0}});function F6(C){return new w2(C)}var o2=w2.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(C,H){this._url=C,H=T(this,H),H.detectRetina&&_.retina&&H.maxZoom>0?(H.tileSize=Math.floor(H.tileSize/2),H.zoomReverse?(H.zoomOffset--,H.minZoom=Math.min(H.maxZoom,H.minZoom+1)):(H.zoomOffset++,H.maxZoom=Math.max(H.minZoom,H.maxZoom-1)),H.minZoom=Math.max(0,H.minZoom)):H.zoomReverse?H.minZoom=Math.min(H.maxZoom,H.minZoom):H.maxZoom=Math.max(H.minZoom,H.maxZoom),typeof H.subdomains=="string"&&(H.subdomains=H.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(C,H){return this._url===C&&H===void 0&&(H=!0),this._url=C,H||this.redraw(),this},createTile:function(C,H){var V=document.createElement("img");return P(V,"load",o(this._tileOnLoad,this,H,V)),P(V,"error",o(this._tileOnError,this,H,V)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(V.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(V.referrerPolicy=this.options.referrerPolicy),V.alt="",V.src=this.getTileUrl(C),V},getTileUrl:function(C){var H={r:_.retina?"@2x":"",s:this._getSubdomain(C),x:C.x,y:C.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var V=this._globalTileRange.max.y-C.y;this.options.tms&&(H.y=V),H["-y"]=V}return M0(this._url,r(H,this.options))},_tileOnLoad:function(C,H){_.ielt9?setTimeout(o(C,this,null,H),0):C(null,H)},_tileOnError:function(C,H,V){var e=this.options.errorTileUrl;e&&H.getAttribute("src")!==e&&(H.src=e),C(V,H)},_onTileRemove:function(C){C.tile.onload=null},_getZoomForUrl:function(){var C=this._tileZoom,H=this.options.maxZoom,V=this.options.zoomReverse,e=this.options.zoomOffset;return V&&(C=H-C),C+e},_getSubdomain:function(C){var H=Math.abs(C.x+C.y)%this.options.subdomains.length;return this.options.subdomains[H]},_abortLoading:function(){var C,H;for(C in this._tiles)if(this._tiles[C].coords.z!==this._tileZoom&&(H=this._tiles[C].el,H.onload=h,H.onerror=h,!H.complete)){H.src=K2;var V=this._tiles[C].coords;q(H),delete this._tiles[C],this.fire("tileabort",{tile:H,coords:V})}},_removeTile:function(C){var H=this._tiles[C];if(H)return H.el.setAttribute("src",K2),w2.prototype._removeTile.call(this,C)},_tileReady:function(C,H,V){if(!(!this._map||V&&V.getAttribute("src")===K2))return w2.prototype._tileReady.call(this,C,H,V)}});function i7(C,H){return new o2(C,H)}var M7=o2.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(C,H){this._url=C;var V=r({},this.defaultWmsParams);for(var e in H)e in this.options||(V[e]=H[e]);H=T(this,H);var i=H.detectRetina&&_.retina?2:1,n=this.getTileSize();V.width=n.x*i,V.height=n.y*i,this.wmsParams=V},onAdd:function(C){this._crs=this.options.crs||C.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var H=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[H]=this._crs.code,o2.prototype.onAdd.call(this,C)},getTileUrl:function(C){var H=this._tileCoordsToNwSe(C),V=this._crs,e=t1(V.project(H[0]),V.project(H[1])),i=e.min,n=e.max,d=(this._wmsVersion>=1.3&&this._crs===C7?[i.y,i.x,n.y,n.x]:[i.x,i.y,n.x,n.y]).join(","),m=o2.prototype.getTileUrl.call(this,C);return m+z1(this.wmsParams,m,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+d},setParams:function(C,H){return r(this.wmsParams,C),H||this.redraw(),this}});function $6(C,H){return new M7(C,H)}o2.WMS=M7,i7.wms=$6;var O1=v1.extend({options:{padding:.1},initialize:function(C){T(this,C),s(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),B(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var C={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(C.zoomanim=this._onAnimZoom),C},_onAnimZoom:function(C){this._updateTransform(C.center,C.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(C,H){var V=this._map.getZoomScale(H,this._zoom),e=this._map.getSize().multiplyBy(.5+this.options.padding),i=this._map.project(this._center,H),n=e.multiplyBy(-V).add(i).subtract(this._map._getNewPixelOrigin(C,H));_.any3d?N1(this._container,n,V):J(this._container,n)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var C in this._layers)this._layers[C]._reset()},_onZoomEnd:function(){for(var C in this._layers)this._layers[C]._project()},_updatePaths:function(){for(var C in this._layers)this._layers[C]._update()},_update:function(){var C=this.options.padding,H=this._map.getSize(),V=this._map.containerPointToLayerPoint(H.multiplyBy(-C)).round();this._bounds=new K(V,V.add(H.multiplyBy(1+C*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),o7=O1.extend({options:{tolerance:0},getEvents:function(){var C=O1.prototype.getEvents.call(this);return C.viewprereset=this._onViewPreReset,C},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){O1.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var C=this._container=document.createElement("canvas");P(C,"mousemove",this._onMouseMove,this),P(C,"click dblclick mousedown mouseup contextmenu",this._onClick,this),P(C,"mouseout",this._handleMouseOut,this),C._leaflet_disable_events=!0,this._ctx=C.getContext("2d")},_destroyContainer:function(){n1(this._redrawRequest),delete this._ctx,q(this._container),G(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var C;this._redrawBounds=null;for(var H in this._layers)C=this._layers[H],C._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){O1.prototype._update.call(this);var C=this._bounds,H=this._container,V=C.getSize(),e=_.retina?2:1;J(H,C.min),H.width=e*V.x,H.height=e*V.y,H.style.width=V.x+"px",H.style.height=V.y+"px",_.retina&&this._ctx.scale(2,2),this._ctx.translate(-C.min.x,-C.min.y),this.fire("update")}},_reset:function(){O1.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(C){this._updateDashArray(C),this._layers[s(C)]=C;var H=C._order={layer:C,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=H),this._drawLast=H,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(C){this._requestRedraw(C)},_removePath:function(C){var H=C._order,V=H.next,e=H.prev;V?V.prev=e:this._drawLast=e,e?e.next=V:this._drawFirst=V,delete C._order,delete this._layers[s(C)],this._requestRedraw(C)},_updatePath:function(C){this._extendRedrawBounds(C),C._project(),C._update(),this._requestRedraw(C)},_updateStyle:function(C){this._updateDashArray(C),this._requestRedraw(C)},_updateDashArray:function(C){if(typeof C.options.dashArray=="string"){var H=C.options.dashArray.split(/[, ]+/),V=[],e,i;for(i=0;i<H.length;i++){if(e=Number(H[i]),isNaN(e))return;V.push(e)}C.options._dashArray=V}else C.options._dashArray=C.options.dashArray},_requestRedraw:function(C){this._map&&(this._extendRedrawBounds(C),this._redrawRequest=this._redrawRequest||e1(this._redraw,this))},_extendRedrawBounds:function(C){if(C._pxBounds){var H=(C.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new K,this._redrawBounds.extend(C._pxBounds.min.subtract([H,H])),this._redrawBounds.extend(C._pxBounds.max.add([H,H]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var C=this._redrawBounds;if(C){var H=C.getSize();this._ctx.clearRect(C.min.x,C.min.y,H.x,H.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var C,H=this._redrawBounds;if(this._ctx.save(),H){var V=H.getSize();this._ctx.beginPath(),this._ctx.rect(H.min.x,H.min.y,V.x,V.y),this._ctx.clip()}this._drawing=!0;for(var e=this._drawFirst;e;e=e.next)C=e.layer,(!H||C._pxBounds&&C._pxBounds.intersects(H))&&C._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(C,H){if(this._drawing){var V,e,i,n,d=C._parts,m=d.length,v=this._ctx;if(m){for(v.beginPath(),V=0;V<m;V++){for(e=0,i=d[V].length;e<i;e++)n=d[V][e],v[e?"lineTo":"moveTo"](n.x,n.y);H&&v.closePath()}this._fillStroke(v,C)}}},_updateCircle:function(C){if(!(!this._drawing||C._empty())){var H=C._point,V=this._ctx,e=Math.max(Math.round(C._radius),1),i=(Math.max(Math.round(C._radiusY),1)||e)/e;i!==1&&(V.save(),V.scale(1,i)),V.beginPath(),V.arc(H.x,H.y/i,e,0,Math.PI*2,!1),i!==1&&V.restore(),this._fillStroke(V,C)}},_fillStroke:function(C,H){var V=H.options;V.fill&&(C.globalAlpha=V.fillOpacity,C.fillStyle=V.fillColor||V.color,C.fill(V.fillRule||"evenodd")),V.stroke&&V.weight!==0&&(C.setLineDash&&C.setLineDash(H.options&&H.options._dashArray||[]),C.globalAlpha=V.opacity,C.lineWidth=V.weight,C.strokeStyle=V.color,C.lineCap=V.lineCap,C.lineJoin=V.lineJoin,C.stroke())},_onClick:function(C){for(var H=this._map.mouseEventToLayerPoint(C),V,e,i=this._drawFirst;i;i=i.next)V=i.layer,V.options.interactive&&V._containsPoint(H)&&(!(C.type==="click"||C.type==="preclick")||!this._map._draggableMoved(V))&&(e=V);this._fireEvent(e?[e]:!1,C)},_onMouseMove:function(C){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var H=this._map.mouseEventToLayerPoint(C);this._handleMouseHover(C,H)}},_handleMouseOut:function(C){var H=this._hoveredLayer;H&&(j(this._container,"leaflet-interactive"),this._fireEvent([H],C,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(C,H){if(!this._mouseHoverThrottled){for(var V,e,i=this._drawFirst;i;i=i.next)V=i.layer,V.options.interactive&&V._containsPoint(H)&&(e=V);e!==this._hoveredLayer&&(this._handleMouseOut(C),e&&(B(this._container,"leaflet-interactive"),this._fireEvent([e],C,"mouseover"),this._hoveredLayer=e)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,C),this._mouseHoverThrottled=!0,setTimeout(o(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(C,H,V){this._map._fireDOMEvent(H,V||H.type,C)},_bringToFront:function(C){var H=C._order;if(H){var V=H.next,e=H.prev;if(V)V.prev=e;else return;e?e.next=V:V&&(this._drawFirst=V),H.prev=this._drawLast,this._drawLast.next=H,H.next=null,this._drawLast=H,this._requestRedraw(C)}},_bringToBack:function(C){var H=C._order;if(H){var V=H.next,e=H.prev;if(e)e.next=V;else return;V?V.prev=e:e&&(this._drawLast=e),H.prev=null,H.next=this._drawFirst,this._drawFirst.prev=H,this._drawFirst=H,this._requestRedraw(C)}}});function a7(C){return _.canvas?new o7(C):null}var k2=(function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(C){return document.createElement("<lvml:"+C+' class="lvml">')}}catch{}return function(C){return document.createElement("<"+C+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}})(),D6={_initContainer:function(){this._container=$("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(O1.prototype._update.call(this),this.fire("update"))},_initPath:function(C){var H=C._container=k2("shape");B(H,"leaflet-vml-shape "+(this.options.className||"")),H.coordsize="1 1",C._path=k2("path"),H.appendChild(C._path),this._updateStyle(C),this._layers[s(C)]=C},_addPath:function(C){var H=C._container;this._container.appendChild(H),C.options.interactive&&C.addInteractiveTarget(H)},_removePath:function(C){var H=C._container;q(H),C.removeInteractiveTarget(H),delete this._layers[s(C)]},_updateStyle:function(C){var H=C._stroke,V=C._fill,e=C.options,i=C._container;i.stroked=!!e.stroke,i.filled=!!e.fill,e.stroke?(H||(H=C._stroke=k2("stroke")),i.appendChild(H),H.weight=e.weight+"px",H.color=e.color,H.opacity=e.opacity,e.dashArray?H.dashStyle=p1(e.dashArray)?e.dashArray.join(" "):e.dashArray.replace(/( *, *)/g," "):H.dashStyle="",H.endcap=e.lineCap.replace("butt","flat"),H.joinstyle=e.lineJoin):H&&(i.removeChild(H),C._stroke=null),e.fill?(V||(V=C._fill=k2("fill")),i.appendChild(V),V.color=e.fillColor||e.color,V.opacity=e.fillOpacity):V&&(i.removeChild(V),C._fill=null)},_updateCircle:function(C){var H=C._point.round(),V=Math.round(C._radius),e=Math.round(C._radiusY||V);this._setPath(C,C._empty()?"M0 0":"AL "+H.x+","+H.y+" "+V+","+e+" 0,"+65535*360)},_setPath:function(C,H){C._path.v=H},_bringToFront:function(C){L2(C._container)},_bringToBack:function(C){e2(C._container)}},A5=_.vml?k2:d0,P2=O1.extend({_initContainer:function(){this._container=A5("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=A5("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){q(this._container),G(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){O1.prototype._update.call(this);var C=this._bounds,H=C.getSize(),V=this._container;(!this._svgSize||!this._svgSize.equals(H))&&(this._svgSize=H,V.setAttribute("width",H.x),V.setAttribute("height",H.y)),J(V,C.min),V.setAttribute("viewBox",[C.min.x,C.min.y,H.x,H.y].join(" ")),this.fire("update")}},_initPath:function(C){var H=C._path=A5("path");C.options.className&&B(H,C.options.className),C.options.interactive&&B(H,"leaflet-interactive"),this._updateStyle(C),this._layers[s(C)]=C},_addPath:function(C){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(C._path),C.addInteractiveTarget(C._path)},_removePath:function(C){q(C._path),C.removeInteractiveTarget(C._path),delete this._layers[s(C)]},_updatePath:function(C){C._project(),C._update()},_updateStyle:function(C){var H=C._path,V=C.options;H&&(V.stroke?(H.setAttribute("stroke",V.color),H.setAttribute("stroke-opacity",V.opacity),H.setAttribute("stroke-width",V.weight),H.setAttribute("stroke-linecap",V.lineCap),H.setAttribute("stroke-linejoin",V.lineJoin),V.dashArray?H.setAttribute("stroke-dasharray",V.dashArray):H.removeAttribute("stroke-dasharray"),V.dashOffset?H.setAttribute("stroke-dashoffset",V.dashOffset):H.removeAttribute("stroke-dashoffset")):H.setAttribute("stroke","none"),V.fill?(H.setAttribute("fill",V.fillColor||V.color),H.setAttribute("fill-opacity",V.fillOpacity),H.setAttribute("fill-rule",V.fillRule||"evenodd")):H.setAttribute("fill","none"))},_updatePoly:function(C,H){this._setPath(C,l0(C._parts,H))},_updateCircle:function(C){var H=C._point,V=Math.max(Math.round(C._radius),1),e=Math.max(Math.round(C._radiusY),1)||V,i="a"+V+","+e+" 0 1,0 ",n=C._empty()?"M0 0":"M"+(H.x-V)+","+H.y+i+V*2+",0 "+i+-V*2+",0 ";this._setPath(C,n)},_setPath:function(C,H){C._path.setAttribute("d",H)},_bringToFront:function(C){L2(C._path)},_bringToBack:function(C){e2(C._path)}});_.vml&&P2.include(D6);function n7(C){return _.svg||_.vml?new P2(C):null}F.include({getRenderer:function(C){var H=C.options.renderer||this._getPaneRenderer(C.options.pane)||this.options.renderer||this._renderer;return H||(H=this._renderer=this._createRenderer()),this.hasLayer(H)||this.addLayer(H),H},_getPaneRenderer:function(C){if(C==="overlayPane"||C===void 0)return!1;var H=this._paneRenderers[C];return H===void 0&&(H=this._createRenderer({pane:C}),this._paneRenderers[C]=H),H},_createRenderer:function(C){return this.options.preferCanvas&&a7(C)||n7(C)}});var A7=i2.extend({initialize:function(C,H){i2.prototype.initialize.call(this,this._boundsToLatLngs(C),H)},setBounds:function(C){return this.setLatLngs(this._boundsToLatLngs(C))},_boundsToLatLngs:function(C){return C=Y(C),[C.getSouthWest(),C.getNorthWest(),C.getNorthEast(),C.getSouthEast()]}});function z6(C,H){return new A7(C,H)}P2.create=A5,P2.pointsToPath=l0,_1.geometryToLayer=t5,_1.coordsToLatLng=l3,_1.coordsToLatLngs=r5,_1.latLngToCoords=p3,_1.latLngsToCoords=i5,_1.getFeature=M2,_1.asFeature=M5,F.mergeOptions({boxZoom:!0});var s7=c1.extend({initialize:function(C){this._map=C,this._container=C._container,this._pane=C._panes.overlayPane,this._resetStateTimeout=0,C.on("unload",this._destroy,this)},addHooks:function(){P(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){G(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){q(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(C){if(!C.shiftKey||C.which!==1&&C.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),f2(),J5(),this._startPoint=this._map.mouseEventToContainerPoint(C),P(document,{contextmenu:U1,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(C){this._moved||(this._moved=!0,this._box=$("div","leaflet-zoom-box",this._container),B(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(C);var H=new K(this._point,this._startPoint),V=H.getSize();J(this._box,H.min),this._box.style.width=V.x+"px",this._box.style.height=V.y+"px"},_finish:function(){this._moved&&(q(this._box),j(this._container,"leaflet-crosshair")),S2(),X5(),G(document,{contextmenu:U1,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(C){if(!(C.which!==1&&C.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(o(this._resetState,this),0);var H=new r1(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(H).fire("boxzoomend",{boxZoomBounds:H})}},_onKeyDown:function(C){C.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});F.addInitHook("addHandler","boxZoom",s7),F.mergeOptions({doubleClickZoom:!0});var d7=c1.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(C){var H=this._map,V=H.getZoom(),e=H.options.zoomDelta,i=C.originalEvent.shiftKey?V-e:V+e;H.options.doubleClickZoom==="center"?H.setZoom(i):H.setZoomAround(C.containerPoint,i)}});F.addInitHook("addHandler","doubleClickZoom",d7),F.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var l7=c1.extend({addHooks:function(){if(!this._draggable){var C=this._map;this._draggable=new P1(C._mapPane,C._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),C.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),C.on("zoomend",this._onZoomEnd,this),C.whenReady(this._onZoomEnd,this))}B(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){j(this._map._container,"leaflet-grab"),j(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var C=this._map;if(C._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var H=Y(this._map.options.maxBounds);this._offsetLimit=t1(this._map.latLngToContainerPoint(H.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(H.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;C.fire("movestart").fire("dragstart"),C.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(C){if(this._map.options.inertia){var H=this._lastTime=+new Date,V=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(V),this._times.push(H),this._prunePositions(H)}this._map.fire("move",C).fire("drag",C)},_prunePositions:function(C){for(;this._positions.length>1&&C-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var C=this._map.getSize().divideBy(2),H=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=H.subtract(C).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(C,H){return C-(C-H)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var C=this._draggable._newPos.subtract(this._draggable._startPos),H=this._offsetLimit;C.x<H.min.x&&(C.x=this._viscousLimit(C.x,H.min.x)),C.y<H.min.y&&(C.y=this._viscousLimit(C.y,H.min.y)),C.x>H.max.x&&(C.x=this._viscousLimit(C.x,H.max.x)),C.y>H.max.y&&(C.y=this._viscousLimit(C.y,H.max.y)),this._draggable._newPos=this._draggable._startPos.add(C)}},_onPreDragWrap:function(){var C=this._worldWidth,H=Math.round(C/2),V=this._initialWorldOffset,e=this._draggable._newPos.x,i=(e-H+V)%C+H-V,n=(e+H+V)%C-H-V,d=Math.abs(i+V)<Math.abs(n+V)?i:n;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=d},_onDragEnd:function(C){var H=this._map,V=H.options,e=!V.inertia||C.noInertia||this._times.length<2;if(H.fire("dragend",C),e)H.fire("moveend");else{this._prunePositions(+new Date);var i=this._lastPos.subtract(this._positions[0]),n=(this._lastTime-this._times[0])/1e3,d=V.easeLinearity,m=i.multiplyBy(d/n),v=m.distanceTo([0,0]),x=Math.min(V.inertiaMaxSpeed,v),f=m.multiplyBy(x/v),O=x/(V.inertiaDeceleration*d),R=f.multiplyBy(-O/2).round();!R.x&&!R.y?H.fire("moveend"):(R=H._limitOffset(R,H.options.maxBounds),e1(function(){H.panBy(R,{duration:O,easeLinearity:d,noMoveStart:!0,animate:!0})}))}}});F.addInitHook("addHandler","dragging",l7),F.mergeOptions({keyboard:!0,keyboardPanDelta:80});var p7=c1.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(C){this._map=C,this._setPanDelta(C.options.keyboardPanDelta),this._setZoomDelta(C.options.zoomDelta)},addHooks:function(){var C=this._map._container;C.tabIndex<=0&&(C.tabIndex="0"),P(C,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),G(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var C=document.body,H=document.documentElement,V=C.scrollTop||H.scrollTop,e=C.scrollLeft||H.scrollLeft;this._map._container.focus(),window.scrollTo(e,V)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(C){var H=this._panKeys={},V=this.keyCodes,e,i;for(e=0,i=V.left.length;e<i;e++)H[V.left[e]]=[-1*C,0];for(e=0,i=V.right.length;e<i;e++)H[V.right[e]]=[C,0];for(e=0,i=V.down.length;e<i;e++)H[V.down[e]]=[0,C];for(e=0,i=V.up.length;e<i;e++)H[V.up[e]]=[0,-1*C]},_setZoomDelta:function(C){var H=this._zoomKeys={},V=this.keyCodes,e,i;for(e=0,i=V.zoomIn.length;e<i;e++)H[V.zoomIn[e]]=C;for(e=0,i=V.zoomOut.length;e<i;e++)H[V.zoomOut[e]]=-C},_addHooks:function(){P(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){G(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(C){if(!(C.altKey||C.ctrlKey||C.metaKey)){var H=C.keyCode,V=this._map,e;if(H in this._panKeys){if(!V._panAnim||!V._panAnim._inProgress)if(e=this._panKeys[H],C.shiftKey&&(e=w(e).multiplyBy(3)),V.options.maxBounds&&(e=V._limitOffset(w(e),V.options.maxBounds)),V.options.worldCopyJump){var i=V.wrapLatLng(V.unproject(V.project(V.getCenter()).add(e)));V.panTo(i)}else V.panBy(e)}else if(H in this._zoomKeys)V.setZoom(V.getZoom()+(C.shiftKey?3:1)*this._zoomKeys[H]);else if(H===27&&V._popup&&V._popup.options.closeOnEscapeKey)V.closePopup();else return;U1(C)}}});F.addInitHook("addHandler","keyboard",p7),F.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var m7=c1.extend({addHooks:function(){P(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){G(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(C){var H=z0(C),V=this._map.options.wheelDebounceTime;this._delta+=H,this._lastMousePos=this._map.mouseEventToContainerPoint(C),this._startTime||(this._startTime=+new Date);var e=Math.max(V-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(o(this._performZoom,this),e),U1(C)},_performZoom:function(){var C=this._map,H=C.getZoom(),V=this._map.options.zoomSnap||0;C._stop();var e=this._delta/(this._map.options.wheelPxPerZoomLevel*4),i=4*Math.log(2/(1+Math.exp(-Math.abs(e))))/Math.LN2,n=V?Math.ceil(i/V)*V:i,d=C._limitZoom(H+(this._delta>0?n:-n))-H;this._delta=0,this._startTime=null,d&&(C.options.scrollWheelZoom==="center"?C.setZoom(H+d):C.setZoomAround(this._lastMousePos,H+d))}});F.addInitHook("addHandler","scrollWheelZoom",m7);var N6=600;F.mergeOptions({tapHold:_.touchNative&&_.safari&&_.mobile,tapTolerance:15});var v7=c1.extend({addHooks:function(){P(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){G(this._map._container,"touchstart",this._onDown,this)},_onDown:function(C){if(clearTimeout(this._holdTimeout),C.touches.length===1){var H=C.touches[0];this._startPos=this._newPos=new k(H.clientX,H.clientY),this._holdTimeout=setTimeout(o(function(){this._cancel(),this._isTapValid()&&(P(document,"touchend",V1),P(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",H))},this),N6),P(document,"touchend touchcancel contextmenu",this._cancel,this),P(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function C(){G(document,"touchend",V1),G(document,"touchend touchcancel",C)},_cancel:function(){clearTimeout(this._holdTimeout),G(document,"touchend touchcancel contextmenu",this._cancel,this),G(document,"touchmove",this._onMove,this)},_onMove:function(C){var H=C.touches[0];this._newPos=new k(H.clientX,H.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(C,H){var V=new MouseEvent(C,{bubbles:!0,cancelable:!0,view:window,screenX:H.screenX,screenY:H.screenY,clientX:H.clientX,clientY:H.clientY});V._simulated=!0,H.target.dispatchEvent(V)}});F.addInitHook("addHandler","tapHold",v7),F.mergeOptions({touchZoom:_.touch,bounceAtZoomLimits:!0});var u7=c1.extend({addHooks:function(){B(this._map._container,"leaflet-touch-zoom"),P(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){j(this._map._container,"leaflet-touch-zoom"),G(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(C){var H=this._map;if(!(!C.touches||C.touches.length!==2||H._animatingZoom||this._zooming)){var V=H.mouseEventToContainerPoint(C.touches[0]),e=H.mouseEventToContainerPoint(C.touches[1]);this._centerPoint=H.getSize()._divideBy(2),this._startLatLng=H.containerPointToLatLng(this._centerPoint),H.options.touchZoom!=="center"&&(this._pinchStartLatLng=H.containerPointToLatLng(V.add(e)._divideBy(2))),this._startDist=V.distanceTo(e),this._startZoom=H.getZoom(),this._moved=!1,this._zooming=!0,H._stop(),P(document,"touchmove",this._onTouchMove,this),P(document,"touchend touchcancel",this._onTouchEnd,this),V1(C)}},_onTouchMove:function(C){if(!(!C.touches||C.touches.length!==2||!this._zooming)){var H=this._map,V=H.mouseEventToContainerPoint(C.touches[0]),e=H.mouseEventToContainerPoint(C.touches[1]),i=V.distanceTo(e)/this._startDist;if(this._zoom=H.getScaleZoom(i,this._startZoom),!H.options.bounceAtZoomLimits&&(this._zoom<H.getMinZoom()&&i<1||this._zoom>H.getMaxZoom()&&i>1)&&(this._zoom=H._limitZoom(this._zoom)),H.options.touchZoom==="center"){if(this._center=this._startLatLng,i===1)return}else{var n=V._add(e)._divideBy(2)._subtract(this._centerPoint);if(i===1&&n.x===0&&n.y===0)return;this._center=H.unproject(H.project(this._pinchStartLatLng,this._zoom).subtract(n),this._zoom)}this._moved||(H._moveStart(!0,!1),this._moved=!0),n1(this._animRequest);var d=o(H._move,H,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=e1(d,this,!0),V1(C)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,n1(this._animRequest),G(document,"touchmove",this._onTouchMove,this),G(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});F.addInitHook("addHandler","touchZoom",u7),F.BoxZoom=s7,F.DoubleClickZoom=d7,F.Drag=l7,F.Keyboard=p7,F.ScrollWheelZoom=m7,F.TapHold=v7,F.TouchZoom=u7,a.Bounds=K,a.Browser=_,a.CRS=f1,a.Canvas=o7,a.Circle=d3,a.CircleMarker=e5,a.Class=Z1,a.Control=m1,a.DivIcon=r7,a.DivOverlay=h1,a.DomEvent=r6,a.DomUtil=e6,a.Draggable=P1,a.Evented=u2,a.FeatureGroup=S1,a.GeoJSON=_1,a.GridLayer=w2,a.Handler=c1,a.Icon=r2,a.ImageOverlay=o5,a.LatLng=I,a.LatLngBounds=r1,a.Layer=v1,a.LayerGroup=t2,a.LineUtil=u6,a.Map=F,a.Marker=L5,a.Mixin=s6,a.Path=T1,a.Point=k,a.PolyUtil=d6,a.Polygon=i2,a.Polyline=g1,a.Popup=a5,a.PosAnimation=N0,a.Projection=x6,a.Rectangle=A7,a.Renderer=O1,a.SVG=P2,a.SVGOverlay=t7,a.TileLayer=o2,a.Tooltip=n5,a.Transformation=D5,a.Util=g9,a.VideoOverlay=e7,a.bind=o,a.bounds=t1,a.canvas=a7,a.circle=O6,a.circleMarker=_6,a.control=O2,a.divIcon=E6,a.extend=r,a.featureGroup=f6,a.geoJSON=L7,a.geoJson=w6,a.gridLayer=F6,a.icon=S6,a.imageOverlay=k6,a.latLng=E,a.latLngBounds=Y,a.layerGroup=Z6,a.map=i6,a.marker=g6,a.point=w,a.polygon=b6,a.polyline=y6,a.popup=B6,a.rectangle=z6,a.setOptions=T,a.stamp=s,a.svg=n7,a.svgOverlay=T6,a.tileLayer=i7,a.tooltip=R6,a.transformation=x2,a.version=t,a.videoOverlay=P6;var I6=window.L;a.noConflict=function(){return window.L=I6,this},window.L=a}))});var f7="M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z";var S7="M12,4A4,4 0 0,1 16,8C16,9.95 14.6,11.58 12.75,11.93L8.07,7.25C8.42,5.4 10.05,4 12,4M12.28,14L18.28,20L20,21.72L18.73,23L15.73,20H4V18C4,16.16 6.5,14.61 9.87,14.14L2.78,7.05L4.05,5.78L12.28,14M20,18V19.18L15.14,14.32C18,14.93 20,16.35 20,18Z";var g7="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z";var d5="M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16";var _7="M20 21H4V10H6V19H18V10H20V21M3 3H21V9H3V3M9.5 11H14.5C14.78 11 15 11.22 15 11.5V13H9V11.5C9 11.22 9.22 11 9.5 11M5 5V7H19V5H5Z";var O7="M11,4H13V16L18.5,10.5L19.92,11.92L12,19.84L4.08,11.92L5.5,10.5L11,16V4Z";var y7="M13,20H11V8L5.5,13.5L4.08,12.08L12,4.16L19.92,12.08L18.5,13.5L13,8V20Z";var l5="M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z";var b7="M16,17H8V6H16M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z";var p5="M21,19V20H3V19L5,17V11C5,7.9 7.03,5.17 10,4.29C10,4.19 10,4.1 10,4A2,2 0 0,1 12,2A2,2 0 0,1 14,4C14,4.1 14,4.19 14,4.29C16.97,5.17 19,7.9 19,11V17L21,19M14,21A2,2 0 0,1 12,23A2,2 0 0,1 10,21M19.75,3.19L18.33,4.61C20.04,6.3 21,8.6 21,11H23C23,8.07 21.84,5.25 19.75,3.19M1,11H3C3,8.6 3.96,6.3 5.67,4.61L4.25,3.19C2.16,5.25 1,8.07 1,11Z";var T2="M9,10V12H7V10H9M13,10V12H11V10H13M17,10V12H15V10H17M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5C3.89,21 3,20.1 3,19V5A2,2 0 0,1 5,3H6V1H8V3H16V1H18V3H19M19,19V8H5V19H19M9,14V16H7V14H9M13,14V16H11V14H13M17,14V16H15V14H17Z";var m5="M6.03 12.03L8.03 15.5L5.5 18.68L2 12.62L6.03 12.03M17 18V15.29C17.88 14.9 18.5 14.03 18.5 13C18.5 12.43 18.3 11.9 17.97 11.5L19.94 10.35C20.95 9.76 21.3 8.47 20.71 7.46L19.33 5.06C18.74 4.05 17.45 3.7 16.44 4.28L8.31 9C7.36 9.53 7.03 10.75 7.58 11.71L9.08 14.31C9.63 15.26 10.86 15.59 11.81 15.04L13.69 13.96C13.94 14.55 14.41 15.03 15 15.29V18C15 19.1 15.9 20 17 20H22V18H17Z";var w7="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z",k7="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z";var P7="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var T7="M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z";var B1="M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z";var B7="M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z";var u3="M18,9H16V7H18M18,13H16V11H18M18,17H16V15H18M8,9H6V7H8M8,13H6V11H8M8,17H6V15H8M18,3V5H16V3H8V5H6V3H4V21H6V19H8V21H16V19H18V21H20V3H18Z";var x3="M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z";var R7="M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M12,4A6,6 0 0,0 6,10C6,13.31 8.69,16 12.1,16L11.22,13.77C10.95,13.29 11.11,12.68 11.59,12.4L12.45,11.9C12.93,11.63 13.54,11.79 13.82,12.27L15.74,14.69C17.12,13.59 18,11.9 18,10A6,6 0 0,0 12,4M12,9A1,1 0 0,1 13,10A1,1 0 0,1 12,11A1,1 0 0,1 11,10A1,1 0 0,1 12,9M7,18A1,1 0 0,0 6,19A1,1 0 0,0 7,20A1,1 0 0,0 8,19A1,1 0 0,0 7,18M12.09,13.27L14.58,19.58L17.17,18.08L12.95,12.77L12.09,13.27Z";var E7="M12 5.69L17 10.19V18H15V12H9V18H7V10.19L12 5.69M12 3L2 12H5V20H11V14H13V20H19V12H22";var c3="M4,1C2.89,1 2,1.89 2,3V7C2,8.11 2.89,9 4,9H1V11H13V9H10C11.11,9 12,8.11 12,7V3C12,1.89 11.11,1 10,1H4M4,3H10V7H4V3M14,13C12.89,13 12,13.89 12,15V19C12,20.11 12.89,21 14,21H11V23H23V21H20C21.11,21 22,20.11 22,19V15C22,13.89 21.11,13 20,13H14M3.88,13.46L2.46,14.88L4.59,17L2.46,19.12L3.88,20.54L6,18.41L8.12,20.54L9.54,19.12L7.41,17L9.54,14.88L8.12,13.46L6,15.59L3.88,13.46M14,15H20V19H14V15Z";var v5="M15 14V16A1 1 0 0 1 14 17H10A1 1 0 0 1 9 16V14A5 5 0 1 1 15 14M14 18H10V19A1 1 0 0 0 11 20H13A1 1 0 0 0 14 19M7 19V18H5V19A1 1 0 0 0 6 20H7.17A2.93 2.93 0 0 1 7 19M5 10A6.79 6.79 0 0 1 5.68 7A4 4 0 0 0 4 14.45V16A1 1 0 0 0 5 17H7V14.88A6.92 6.92 0 0 1 5 10M17 18V19A2.93 2.93 0 0 1 16.83 20H18A1 1 0 0 0 19 19V18M18.32 7A6.79 6.79 0 0 1 19 10A6.92 6.92 0 0 1 17 14.88V17H19A1 1 0 0 0 20 16V14.45A4 4 0 0 0 18.32 7Z";var F7="M7 19A2.93 2.93 0 0 0 7.17 20H6A1 1 0 0 1 5 19V18H7M10 19A1 1 0 0 0 11 20H13A1 1 0 0 0 14 19V18H10M4 16A1 1 0 0 0 5 17H7V14.88A6.92 6.92 0 0 1 5 10A6.79 6.79 0 0 1 5.68 7A4 4 0 0 0 4 14.45M17 19A2.93 2.93 0 0 1 16.83 20H18A1 1 0 0 0 19 19V18H17M17 10A5 5 0 0 1 15 14V16A1 1 0 0 1 14 17H10A1 1 0 0 1 9 16V14A5 5 0 1 1 17 10M15 10A3 3 0 1 0 11 12.82V15H13V12.82A3 3 0 0 0 15 10M18.32 7A6.79 6.79 0 0 1 19 10A6.92 6.92 0 0 1 17 14.88V17H19A1 1 0 0 0 20 16V14.45A4 4 0 0 0 18.32 7Z";var h3="M12,2C9.76,2 7.78,3.05 6.5,4.68L7.93,6.11C8.84,4.84 10.32,4 12,4A5,5 0 0,1 17,9C17,10.68 16.16,12.16 14.89,13.06L16.31,14.5C17.94,13.21 19,11.24 19,9A7,7 0 0,0 12,2M3.28,4L2,5.27L5.04,8.3C5,8.53 5,8.76 5,9C5,11.38 6.19,13.47 8,14.74V17A1,1 0 0,0 9,18H14.73L18.73,22L20,20.72L3.28,4M7.23,10.5L12.73,16H10V13.58C8.68,13 7.66,11.88 7.23,10.5M9,20V21A1,1 0 0,0 10,22H14A1,1 0 0,0 15,21V20H9Z",Z3="M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1H13M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63Z";var B2="M12,2A7,7 0 0,1 19,9C19,11.38 17.81,13.47 16,14.74V17A1,1 0 0,1 15,18H9A1,1 0 0,1 8,17V14.74C6.19,13.47 5,11.38 5,9A7,7 0 0,1 12,2M9,21V20H15V21A1,1 0 0,1 14,22H10A1,1 0 0,1 9,21M12,4A5,5 0 0,0 7,9C7,11.05 8.23,12.81 10,13.58V16H14V13.58C15.77,12.81 17,11.05 17,9A5,5 0 0,0 12,4Z";var $7="M11 15H6L13 1V9H18L11 23V15Z";var D7="M12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5M12,2A7,7 0 0,1 19,9C19,14.25 12,22 12,22C12,22 5,14.25 5,9A7,7 0 0,1 12,2M12,4A5,5 0 0,0 7,9C7,10 7,12 12,18.71C17,12 17,10 17,9A5,5 0 0,0 12,4Z";var z7="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";var N7="M19,13H5V11H19V13Z";var f3="M10,0.2C9,0.2 8.2,1 8.2,2C8.2,3 9,3.8 10,3.8C11,3.8 11.8,3 11.8,2C11.8,1 11,0.2 10,0.2M15.67,1A7.33,7.33 0 0,0 23,8.33V7A6,6 0 0,1 17,1H15.67M18.33,1C18.33,3.58 20.42,5.67 23,5.67V4.33C21.16,4.33 19.67,2.84 19.67,1H18.33M21,1A2,2 0 0,0 23,3V1H21M7.92,4.03C7.75,4.03 7.58,4.06 7.42,4.11L2,5.8V11H3.8V7.33L5.91,6.67L2,22H3.8L6.67,13.89L9,17V22H10.8V15.59L8.31,11.05L9.04,8.18L10.12,10H15V8.2H11.38L9.38,4.87C9.08,4.37 8.54,4.03 7.92,4.03Z";var I7="M20.54,5.23C20.83,5.57 21,6 21,6.5V19A2,2 0 0,1 19,21H5A2,2 0 0,1 3,19V6.5C3,6 3.17,5.57 3.46,5.23L4.84,3.55C5.12,3.21 5.53,3 6,3H18C18.47,3 18.88,3.21 19.15,3.55L20.54,5.23M5.12,5H18.87L17.93,4H5.93L5.12,5M12,9.5L6.5,15H10V17H14V15H17.5L12,9.5Z";var u5="M14,19H18V5H14M6,19H10V5H6V19Z";var n2="M8,5.14V19.14L19,12.14L8,5.14Z";var W7="M4 6H2V20C2 21.1 2.9 22 4 22H18V20H4V6M20 4V16H8V4H20M20 2H8C6.9 2 6 2.9 6 4V16C6 17.1 6.9 18 8 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2M12 14.5V5.5L18 10L12 14.5Z";var U7="M4,2C2.89,2 2,2.89 2,4V20C2,21.11 2.89,22 4,22H20C21.11,22 22,21.11 22,20V4C22,2.89 21.11,2 20,2H4M8.56,6H12.06L15.5,12L12.06,18H8.56L12,12L8.56,6Z";var G7="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var x5="M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13";var Q7="M4 2A2 2 0 0 0 2 4V20A2 2 0 0 0 4 22H20A2 2 0 0 0 22 20V4A2 2 0 0 0 20 2H4M4 4H20V20H4V4M11 7V11H13V7H11M6 14.75V17H9.5V14.75H6M14.5 14.75V17H18V14.75H14.5Z";var K7="M18,3H6V7H18M19,12A1,1 0 0,1 18,11A1,1 0 0,1 19,10A1,1 0 0,1 20,11A1,1 0 0,1 19,12M16,19H8V14H16M19,8H5A3,3 0 0,0 2,11V17H6V21H18V17H22V11A3,3 0 0,0 19,8Z";var q7="M20.2,5.9L21,5.1C19.6,3.7 17.8,3 16,3C14.2,3 12.4,3.7 11,5.1L11.8,5.9C13,4.8 14.5,4.2 16,4.2C17.5,4.2 19,4.8 20.2,5.9M19.3,6.7C18.4,5.8 17.2,5.3 16,5.3C14.8,5.3 13.6,5.8 12.7,6.7L13.5,7.5C14.2,6.8 15.1,6.5 16,6.5C16.9,6.5 17.8,6.8 18.5,7.5L19.3,6.7M19,13H17V9H15V13H5A2,2 0 0,0 3,15V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V15A2,2 0 0,0 19,13M8,18H6V16H8V18M11.5,18H9.5V16H11.5V18M15,18H13V16H15V18Z";var j7="M11,13H13V16H16V11H18L12,6L6,11H8V16H11V13M12,1L21,5V11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1Z",Y7="M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M11,14H13V17H16V12H18L12,7L6,12H8V17H11V14";var R2="M18,18H6V6H18V18Z";var J7="M8.16,3L6.75,4.41L9.34,7H4C2.89,7 2,7.89 2,9V19C2,20.11 2.89,21 4,21H20C21.11,21 22,20.11 22,19V9C22,7.89 21.11,7 20,7H14.66L17.25,4.41L15.84,3L12,6.84L8.16,3M4,9H17V19H4V9M19.5,9A1,1 0 0,1 20.5,10A1,1 0 0,1 19.5,11A1,1 0 0,1 18.5,10A1,1 0 0,1 19.5,9M19.5,12A1,1 0 0,1 20.5,13A1,1 0 0,1 19.5,14A1,1 0 0,1 18.5,13A1,1 0 0,1 19.5,12Z";var c5="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z";var X7="M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z";var C4="M19,5V7H15V5H19M9,5V11H5V5H9M19,13V19H15V13H19M9,17V19H5V17H9M21,3H13V9H21V3M11,3H3V13H11V3M21,11H13V21H21V11M11,15H3V21H11V15Z";var H4="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z";var V4="M14.83,11.17C16.39,12.73 16.39,15.27 14.83,16.83C13.27,18.39 10.73,18.39 9.17,16.83L14.83,11.17M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M7,4A1,1 0 0,0 6,5A1,1 0 0,0 7,6A1,1 0 0,0 8,5A1,1 0 0,0 7,4M10,4A1,1 0 0,0 9,5A1,1 0 0,0 10,6A1,1 0 0,0 11,5A1,1 0 0,0 10,4M12,8A6,6 0 0,0 6,14A6,6 0 0,0 12,20A6,6 0 0,0 18,14A6,6 0 0,0 12,8Z";var L4="M12,3.77L11.25,4.61C11.25,4.61 9.97,6.06 8.68,7.94C7.39,9.82 6,12.07 6,14.23A6,6 0 0,0 12,20.23A6,6 0 0,0 18,14.23C18,12.07 16.61,9.82 15.32,7.94C14.03,6.06 12.75,4.61 12.75,4.61L12,3.77M12,6.9C12.44,7.42 12.84,7.85 13.68,9.07C14.89,10.83 16,13.07 16,14.23C16,16.45 14.22,18.23 12,18.23C9.78,18.23 8,16.45 8,14.23C8,13.07 9.11,10.83 10.32,9.07C11.16,7.85 11.56,7.42 12,6.9Z",h5="M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z";var S3="M6,19A5,5 0 0,1 1,14A5,5 0 0,1 6,9C7,6.65 9.3,5 12,5C15.43,5 18.24,7.66 18.5,11.03L19,11A4,4 0 0,1 23,15A4,4 0 0,1 19,19H6M19,13H17V12A5,5 0 0,0 12,7C9.5,7 7.45,8.82 7.06,11.19C6.73,11.07 6.37,11 6,11A3,3 0 0,0 3,14A3,3 0 0,0 6,17H19A2,2 0 0,0 21,15A2,2 0 0,0 19,13Z";var e4="M3,15H13A1,1 0 0,1 14,16A1,1 0 0,1 13,17H3A1,1 0 0,1 2,16A1,1 0 0,1 3,15M16,15H21A1,1 0 0,1 22,16A1,1 0 0,1 21,17H16A1,1 0 0,1 15,16A1,1 0 0,1 16,15M1,12A5,5 0 0,1 6,7C7,4.65 9.3,3 12,3C15.43,3 18.24,5.66 18.5,9.03L19,9C21.19,9 22.97,10.76 23,13H21A2,2 0 0,0 19,11H17V10A5,5 0 0,0 12,5C9.5,5 7.45,6.82 7.06,9.19C6.73,9.07 6.37,9 6,9A3,3 0 0,0 3,12C3,12.35 3.06,12.69 3.17,13H1.1L1,12M3,19H5A1,1 0 0,1 6,20A1,1 0 0,1 5,21H3A1,1 0 0,1 2,20A1,1 0 0,1 3,19M8,19H21A1,1 0 0,1 22,20A1,1 0 0,1 21,21H8A1,1 0 0,1 7,20A1,1 0 0,1 8,19Z",t4="M6,14A1,1 0 0,1 7,15A1,1 0 0,1 6,16A5,5 0 0,1 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16H18A1,1 0 0,1 17,15A1,1 0 0,1 18,14H19A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11A3,3 0 0,0 6,14M10,18A2,2 0 0,1 12,20A2,2 0 0,1 10,22A2,2 0 0,1 8,20A2,2 0 0,1 10,18M14.5,16A1.5,1.5 0 0,1 16,17.5A1.5,1.5 0 0,1 14.5,19A1.5,1.5 0 0,1 13,17.5A1.5,1.5 0 0,1 14.5,16M10.5,12A1.5,1.5 0 0,1 12,13.5A1.5,1.5 0 0,1 10.5,15A1.5,1.5 0 0,1 9,13.5A1.5,1.5 0 0,1 10.5,12Z";var r4="M6,16A5,5 0 0,1 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16H18A1,1 0 0,1 17,15A1,1 0 0,1 18,14H19A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11A3,3 0 0,0 6,14H7A1,1 0 0,1 8,15A1,1 0 0,1 7,16H6M12,11H15L13,15H15L11.25,22L12,17H9.5L12,11Z",i4="M4.5,13.59C5,13.87 5.14,14.5 4.87,14.96C4.59,15.44 4,15.6 3.5,15.33V15.33C2,14.47 1,12.85 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16A1,1 0 0,1 18,15A1,1 0 0,1 19,14A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11C3,12.11 3.6,13.08 4.5,13.6V13.59M9.5,11H12.5L10.5,15H12.5L8.75,22L9.5,17H7L9.5,11M17.5,18.67C17.5,19.96 16.5,21 15.25,21C14,21 13,19.96 13,18.67C13,17.12 15.25,14.5 15.25,14.5C15.25,14.5 17.5,17.12 17.5,18.67Z";var M4="M17.75,4.09L15.22,6.03L16.13,9.09L13.5,7.28L10.87,9.09L11.78,6.03L9.25,4.09L12.44,4L13.5,1L14.56,4L17.75,4.09M21.25,11L19.61,12.25L20.2,14.23L18.5,13.06L16.8,14.23L17.39,12.25L15.75,11L17.81,10.95L18.5,9L19.19,10.95L21.25,11M18.97,15.95C19.8,15.87 20.69,17.05 20.16,17.8C19.84,18.25 19.5,18.67 19.08,19.07C15.17,23 8.84,23 4.94,19.07C1.03,15.17 1.03,8.83 4.94,4.93C5.34,4.53 5.76,4.17 6.21,3.85C6.96,3.32 8.14,4.21 8.06,5.04C7.79,7.9 8.75,10.87 10.95,13.06C13.14,15.26 16.1,16.22 18.97,15.95M17.33,17.97C14.5,17.81 11.7,16.64 9.53,14.5C7.36,12.31 6.2,9.5 6.04,6.68C3.23,9.82 3.34,14.64 6.35,17.66C9.37,20.67 14.19,20.78 17.33,17.97Z";var o4="M12.74,5.47C15.1,6.5 16.35,9.03 15.92,11.46C17.19,12.56 18,14.19 18,16V16.17C18.31,16.06 18.65,16 19,16A3,3 0 0,1 22,19A3,3 0 0,1 19,22H6A4,4 0 0,1 2,18A4,4 0 0,1 6,14H6.27C5,12.45 4.6,10.24 5.5,8.26C6.72,5.5 9.97,4.24 12.74,5.47M11.93,7.3C10.16,6.5 8.09,7.31 7.31,9.07C6.85,10.09 6.93,11.22 7.41,12.13C8.5,10.83 10.16,10 12,10C12.7,10 13.38,10.12 14,10.34C13.94,9.06 13.18,7.86 11.93,7.3M13.55,3.64C13,3.4 12.45,3.23 11.88,3.12L14.37,1.82L15.27,4.71C14.76,4.29 14.19,3.93 13.55,3.64M6.09,4.44C5.6,4.79 5.17,5.19 4.8,5.63L4.91,2.82L7.87,3.5C7.25,3.71 6.65,4.03 6.09,4.44M18,9.71C17.91,9.12 17.78,8.55 17.59,8L19.97,9.5L17.92,11.73C18.03,11.08 18.05,10.4 18,9.71M3.04,11.3C3.11,11.9 3.24,12.47 3.43,13L1.06,11.5L3.1,9.28C3,9.93 2.97,10.61 3.04,11.3M19,18H16V16A4,4 0 0,0 12,12A4,4 0 0,0 8,16H6A2,2 0 0,0 4,18A2,2 0 0,0 6,20H19A1,1 0 0,0 20,19A1,1 0 0,0 19,18Z";var a4="M12.75,4.47C15.1,5.5 16.35,8.03 15.92,10.46C17.19,11.56 18,13.19 18,15V15.17C18.31,15.06 18.65,15 19,15A3,3 0 0,1 22,18A3,3 0 0,1 19,21H17C17,21 16,21 16,20C16,19 17,19 17,19H19A1,1 0 0,0 20,18A1,1 0 0,0 19,17H16V15A4,4 0 0,0 12,11A4,4 0 0,0 8,15H6A2,2 0 0,0 4,17A2,2 0 0,0 6,19H7C7,19 8,19 8,20C8,21 7,21 7,21H6A4,4 0 0,1 2,17A4,4 0 0,1 6,13H6.27C5,11.45 4.6,9.24 5.5,7.25C6.72,4.5 9.97,3.24 12.75,4.47M11.93,6.3C10.16,5.5 8.09,6.31 7.31,8.07C6.85,9.09 6.93,10.22 7.41,11.13C8.5,9.83 10.16,9 12,9C12.7,9 13.38,9.12 14,9.34C13.94,8.06 13.18,6.86 11.93,6.3M13.55,2.63C13,2.4 12.45,2.23 11.88,2.12L14.37,0.82L15.27,3.71C14.76,3.29 14.19,2.93 13.55,2.63M6.09,3.44C5.6,3.79 5.17,4.19 4.8,4.63L4.91,1.82L7.87,2.5C7.25,2.71 6.65,3.03 6.09,3.44M18,8.71C17.91,8.12 17.78,7.55 17.59,7L19.97,8.5L17.92,10.73C18.03,10.08 18.05,9.4 18,8.71M3.04,10.3C3.11,10.9 3.25,11.47 3.43,12L1.06,10.5L3.1,8.28C3,8.93 2.97,9.61 3.04,10.3M12,18.91C12.59,19.82 13,20.63 13,21A1,1 0 0,1 12,22A1,1 0 0,1 11,21C11,20.63 11.41,19.82 12,18.91M12,15.62C12,15.62 9,19 9,21A3,3 0 0,0 12,24A3,3 0 0,0 15,21C15,19 12,15.62 12,15.62Z";var n4="M9,12C9.53,12.14 9.85,12.69 9.71,13.22L8.41,18.05C8.27,18.59 7.72,18.9 7.19,18.76C6.65,18.62 6.34,18.07 6.5,17.54L7.78,12.71C7.92,12.17 8.47,11.86 9,12M13,12C13.53,12.14 13.85,12.69 13.71,13.22L11.64,20.95C11.5,21.5 10.95,21.8 10.41,21.66C9.88,21.5 9.56,20.97 9.7,20.43L11.78,12.71C11.92,12.17 12.47,11.86 13,12M17,12C17.53,12.14 17.85,12.69 17.71,13.22L16.41,18.05C16.27,18.59 15.72,18.9 15.19,18.76C14.65,18.62 14.34,18.07 14.5,17.54L15.78,12.71C15.92,12.17 16.47,11.86 17,12M17,10V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11C3,12.11 3.6,13.08 4.5,13.6V13.59C5,13.87 5.14,14.5 4.87,14.96C4.59,15.43 4,15.6 3.5,15.32V15.33C2,14.47 1,12.85 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12C23,13.5 22.2,14.77 21,15.46V15.46C20.5,15.73 19.91,15.57 19.63,15.09C19.36,14.61 19.5,14 20,13.72V13.73C20.6,13.39 21,12.74 21,12A2,2 0 0,0 19,10H17Z",A4="M6,14.03A1,1 0 0,1 7,15.03C7,15.58 6.55,16.03 6,16.03C3.24,16.03 1,13.79 1,11.03C1,8.27 3.24,6.03 6,6.03C7,3.68 9.3,2.03 12,2.03C15.43,2.03 18.24,4.69 18.5,8.06L19,8.03A4,4 0 0,1 23,12.03C23,14.23 21.21,16.03 19,16.03H18C17.45,16.03 17,15.58 17,15.03C17,14.47 17.45,14.03 18,14.03H19A2,2 0 0,0 21,12.03A2,2 0 0,0 19,10.03H17V9.03C17,6.27 14.76,4.03 12,4.03C9.5,4.03 7.45,5.84 7.06,8.21C6.73,8.09 6.37,8.03 6,8.03A3,3 0 0,0 3,11.03A3,3 0 0,0 6,14.03M12,14.15C12.18,14.39 12.37,14.66 12.56,14.94C13,15.56 14,17.03 14,18C14,19.11 13.1,20 12,20A2,2 0 0,1 10,18C10,17.03 11,15.56 11.44,14.94C11.63,14.66 11.82,14.4 12,14.15M12,11.03L11.5,11.59C11.5,11.59 10.65,12.55 9.79,13.81C8.93,15.06 8,16.56 8,18A4,4 0 0,0 12,22A4,4 0 0,0 16,18C16,16.56 15.07,15.06 14.21,13.81C13.35,12.55 12.5,11.59 12.5,11.59",s4="M6,14A1,1 0 0,1 7,15A1,1 0 0,1 6,16A5,5 0 0,1 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16H18A1,1 0 0,1 17,15A1,1 0 0,1 18,14H19A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11A3,3 0 0,0 6,14M7.88,18.07L10.07,17.5L8.46,15.88C8.07,15.5 8.07,14.86 8.46,14.46C8.85,14.07 9.5,14.07 9.88,14.46L11.5,16.07L12.07,13.88C12.21,13.34 12.76,13.03 13.29,13.17C13.83,13.31 14.14,13.86 14,14.4L13.41,16.59L15.6,16C16.14,15.86 16.69,16.17 16.83,16.71C16.97,17.24 16.66,17.79 16.12,17.93L13.93,18.5L15.54,20.12C15.93,20.5 15.93,21.15 15.54,21.54C15.15,21.93 14.5,21.93 14.12,21.54L12.5,19.93L11.93,22.12C11.79,22.66 11.24,22.97 10.71,22.83C10.17,22.69 9.86,22.14 10,21.6L10.59,19.41L8.4,20C7.86,20.14 7.31,19.83 7.17,19.29C7.03,18.76 7.34,18.21 7.88,18.07Z";var d4="M18.5,18.67C18.5,19.96 17.5,21 16.25,21C15,21 14,19.96 14,18.67C14,17.12 16.25,14.5 16.25,14.5C16.25,14.5 18.5,17.12 18.5,18.67M4,17.36C3.86,16.82 4.18,16.25 4.73,16.11L7,15.5L5.33,13.86C4.93,13.46 4.93,12.81 5.33,12.4C5.73,12 6.4,12 6.79,12.4L8.45,14.05L9.04,11.8C9.18,11.24 9.75,10.92 10.29,11.07C10.85,11.21 11.17,11.78 11,12.33L10.42,14.58L12.67,14C13.22,13.83 13.79,14.15 13.93,14.71C14.08,15.25 13.76,15.82 13.2,15.96L10.95,16.55L12.6,18.21C13,18.6 13,19.27 12.6,19.67C12.2,20.07 11.54,20.07 11.15,19.67L9.5,18L8.89,20.27C8.75,20.83 8.18,21.14 7.64,21C7.08,20.86 6.77,20.29 6.91,19.74L7.5,17.5L5.26,18.09C4.71,18.23 4.14,17.92 4,17.36M1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16A1,1 0 0,1 18,15A1,1 0 0,1 19,14A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11C3,11.85 3.35,12.61 3.91,13.16C4.27,13.55 4.26,14.16 3.88,14.54C3.5,14.93 2.85,14.93 2.47,14.54C1.56,13.63 1,12.38 1,11Z",l4="M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,2L14.39,5.42C13.65,5.15 12.84,5 12,5C11.16,5 10.35,5.15 9.61,5.42L12,2M3.34,7L7.5,6.65C6.9,7.16 6.36,7.78 5.94,8.5C5.5,9.24 5.25,10 5.11,10.79L3.34,7M3.36,17L5.12,13.23C5.26,14 5.53,14.78 5.95,15.5C6.37,16.24 6.91,16.86 7.5,17.37L3.36,17M20.65,7L18.88,10.79C18.74,10 18.47,9.23 18.05,8.5C17.63,7.78 17.1,7.15 16.5,6.64L20.65,7M20.64,17L16.5,17.36C17.09,16.85 17.62,16.22 18.04,15.5C18.46,14.77 18.73,14 18.87,13.21L20.64,17M12,22L9.59,18.56C10.33,18.83 11.14,19 12,19C12.82,19 13.63,18.83 14.37,18.56L12,22Z";var E2="M4,10A1,1 0 0,1 3,9A1,1 0 0,1 4,8H12A2,2 0 0,0 14,6A2,2 0 0,0 12,4C11.45,4 10.95,4.22 10.59,4.59C10.2,5 9.56,5 9.17,4.59C8.78,4.2 8.78,3.56 9.17,3.17C9.9,2.45 10.9,2 12,2A4,4 0 0,1 16,6A4,4 0 0,1 12,10H4M19,12A1,1 0 0,0 20,11A1,1 0 0,0 19,10C18.72,10 18.47,10.11 18.29,10.29C17.9,10.68 17.27,10.68 16.88,10.29C16.5,9.9 16.5,9.27 16.88,8.88C17.42,8.34 18.17,8 19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14H5A1,1 0 0,1 4,13A1,1 0 0,1 5,12H19M18,18H4A1,1 0 0,1 3,17A1,1 0 0,1 4,16H18A3,3 0 0,1 21,19A3,3 0 0,1 18,22C17.17,22 16.42,21.66 15.88,21.12C15.5,20.73 15.5,20.1 15.88,19.71C16.27,19.32 16.9,19.32 17.29,19.71C17.47,19.89 17.72,20 18,20A1,1 0 0,0 19,19A1,1 0 0,0 18,18Z";var Z5=globalThis,f5=Z5.ShadowRoot&&(Z5.ShadyCSS===void 0||Z5.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,g3=Symbol(),p4=new WeakMap,F2=class{constructor(t,r,M){if(this._$cssResult$=!0,M!==g3)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=r}get styleSheet(){let t=this.o,r=this.t;if(f5&&t===void 0){let M=r!==void 0&&r.length===1;M&&(t=p4.get(r)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),M&&p4.set(r,t))}return t}toString(){return this.cssText}},S5=a=>new F2(typeof a=="string"?a:a+"",void 0,g3),W=(a,...t)=>{let r=a.length===1?a[0]:t.reduce((M,o,A)=>M+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+a[A+1],a[0]);return new F2(r,a,g3)},m4=(a,t)=>{if(f5)a.adoptedStyleSheets=t.map(r=>r instanceof CSSStyleSheet?r:r.styleSheet);else for(let r of t){let M=document.createElement("style"),o=Z5.litNonce;o!==void 0&&M.setAttribute("nonce",o),M.textContent=r.cssText,a.appendChild(M)}},_3=f5?a=>a:a=>a instanceof CSSStyleSheet?(t=>{let r="";for(let M of t.cssRules)r+=M.cssText;return S5(r)})(a):a;var{is:r8,defineProperty:i8,getOwnPropertyDescriptor:M8,getOwnPropertyNames:o8,getOwnPropertySymbols:a8,getPrototypeOf:n8}=Object,g5=globalThis,v4=g5.trustedTypes,A8=v4?v4.emptyScript:"",s8=g5.reactiveElementPolyfillSupport,$2=(a,t)=>a,O3={toAttribute(a,t){switch(t){case Boolean:a=a?A8:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,t){let r=a;switch(t){case Boolean:r=a!==null;break;case Number:r=a===null?null:Number(a);break;case Object:case Array:try{r=JSON.parse(a)}catch{r=null}}return r}},x4=(a,t)=>!r8(a,t),u4={attribute:!0,type:String,converter:O3,reflect:!1,useDefault:!1,hasChanged:x4};Symbol.metadata??=Symbol("metadata"),g5.litPropertyMetadata??=new WeakMap;var y1=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,r=u4){if(r.state&&(r.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((r=Object.create(r)).wrapped=!0),this.elementProperties.set(t,r),!r.noAccessor){let M=Symbol(),o=this.getPropertyDescriptor(t,M,r);o!==void 0&&i8(this.prototype,t,o)}}static getPropertyDescriptor(t,r,M){let{get:o,set:A}=M8(this.prototype,t)??{get(){return this[r]},set(s){this[r]=s}};return{get:o,set(s){let p=o?.call(this);A?.call(this,s),this.requestUpdate(t,p,M)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??u4}static _$Ei(){if(this.hasOwnProperty($2("elementProperties")))return;let t=n8(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty($2("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty($2("properties"))){let r=this.properties,M=[...o8(r),...a8(r)];for(let o of M)this.createProperty(o,r[o])}let t=this[Symbol.metadata];if(t!==null){let r=litPropertyMetadata.get(t);if(r!==void 0)for(let[M,o]of r)this.elementProperties.set(M,o)}this._$Eh=new Map;for(let[r,M]of this.elementProperties){let o=this._$Eu(r,M);o!==void 0&&this._$Eh.set(o,r)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let r=[];if(Array.isArray(t)){let M=new Set(t.flat(1/0).reverse());for(let o of M)r.unshift(_3(o))}else t!==void 0&&r.push(_3(t));return r}static _$Eu(t,r){let M=r.attribute;return M===!1?void 0:typeof M=="string"?M:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,r=this.constructor.elementProperties;for(let M of r.keys())this.hasOwnProperty(M)&&(t.set(M,this[M]),delete this[M]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return m4(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,r,M){this._$AK(t,M)}_$ET(t,r){let M=this.constructor.elementProperties.get(t),o=this.constructor._$Eu(t,M);if(o!==void 0&&M.reflect===!0){let A=(M.converter?.toAttribute!==void 0?M.converter:O3).toAttribute(r,M.type);this._$Em=t,A==null?this.removeAttribute(o):this.setAttribute(o,A),this._$Em=null}}_$AK(t,r){let M=this.constructor,o=M._$Eh.get(t);if(o!==void 0&&this._$Em!==o){let A=M.getPropertyOptions(o),s=typeof A.converter=="function"?{fromAttribute:A.converter}:A.converter?.fromAttribute!==void 0?A.converter:O3;this._$Em=o;let p=s.fromAttribute(r,A.type);this[o]=p??this._$Ej?.get(o)??p,this._$Em=null}}requestUpdate(t,r,M,o=!1,A){if(t!==void 0){let s=this.constructor;if(o===!1&&(A=this[t]),M??=s.getPropertyOptions(t),!((M.hasChanged??x4)(A,r)||M.useDefault&&M.reflect&&A===this._$Ej?.get(t)&&!this.hasAttribute(s._$Eu(t,M))))return;this.C(t,r,M)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,r,{useDefault:M,reflect:o,wrapped:A},s){M&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,s??r??this[t]),A!==!0||s!==void 0)||(this._$AL.has(t)||(this.hasUpdated||M||(r=void 0),this._$AL.set(t,r)),o===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(r){Promise.reject(r)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,A]of this._$Ep)this[o]=A;this._$Ep=void 0}let M=this.constructor.elementProperties;if(M.size>0)for(let[o,A]of M){let{wrapped:s}=A,p=this[o];s!==!0||this._$AL.has(o)||p===void 0||this.C(o,void 0,A,p)}}let t=!1,r=this._$AL;try{t=this.shouldUpdate(r),t?(this.willUpdate(r),this._$EO?.forEach(M=>M.hostUpdate?.()),this.update(r)):this._$EM()}catch(M){throw t=!1,this._$EM(),M}t&&this._$AE(r)}willUpdate(t){}_$AE(t){this._$EO?.forEach(r=>r.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(r=>this._$ET(r,this[r])),this._$EM()}updated(t){}firstUpdated(t){}};y1.elementStyles=[],y1.shadowRootOptions={mode:"open"},y1[$2("elementProperties")]=new Map,y1[$2("finalized")]=new Map,s8?.({ReactiveElement:y1}),(g5.reactiveElementVersions??=[]).push("2.1.2");var B3=globalThis,c4=a=>a,_5=B3.trustedTypes,h4=_5?_5.createPolicy("lit-html",{createHTML:a=>a}):void 0,O4="$lit$",R1=`lit$${Math.random().toFixed(9).slice(2)}$`,y4="?"+R1,d8=`<${y4}>`,q1=document,z2=()=>q1.createComment(""),N2=a=>a===null||typeof a!="object"&&typeof a!="function",R3=Array.isArray,l8=a=>R3(a)||typeof a?.[Symbol.iterator]=="function",y3=`[ 	
\f\r]`,D2=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Z4=/-->/g,f4=/>/g,Q1=RegExp(`>|${y3}(?:([^\\s"'>=/]+)(${y3}*=${y3}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),S4=/'/g,g4=/"/g,b4=/^(?:script|style|textarea|title)$/i,E3=a=>(t,...r)=>({_$litType$:a,strings:t,values:r}),l=E3(1),Y1=E3(2),X8=E3(3),j1=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),_4=new WeakMap,K1=q1.createTreeWalker(q1,129);function w4(a,t){if(!R3(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return h4!==void 0?h4.createHTML(t):t}var p8=(a,t)=>{let r=a.length-1,M=[],o,A=t===2?"<svg>":t===3?"<math>":"",s=D2;for(let p=0;p<r;p++){let u=a[p],h,g,S=-1,b=0;for(;b<u.length&&(s.lastIndex=b,g=s.exec(u),g!==null);)b=s.lastIndex,s===D2?g[1]==="!--"?s=Z4:g[1]!==void 0?s=f4:g[2]!==void 0?(b4.test(g[2])&&(o=RegExp("</"+g[2],"g")),s=Q1):g[3]!==void 0&&(s=Q1):s===Q1?g[0]===">"?(s=o??D2,S=-1):g[1]===void 0?S=-2:(S=s.lastIndex-g[2].length,h=g[1],s=g[3]===void 0?Q1:g[3]==='"'?g4:S4):s===g4||s===S4?s=Q1:s===Z4||s===f4?s=D2:(s=Q1,o=void 0);let T=s===Q1&&a[p+1].startsWith("/>")?" ":"";A+=s===D2?u+d8:S>=0?(M.push(h),u.slice(0,S)+O4+u.slice(S)+R1+T):u+R1+(S===-2?p:T)}return[w4(a,A+(a[r]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),M]},I2=class a{constructor({strings:t,_$litType$:r},M){let o;this.parts=[];let A=0,s=0,p=t.length-1,u=this.parts,[h,g]=p8(t,r);if(this.el=a.createElement(h,M),K1.currentNode=this.el.content,r===2||r===3){let S=this.el.content.firstChild;S.replaceWith(...S.childNodes)}for(;(o=K1.nextNode())!==null&&u.length<p;){if(o.nodeType===1){if(o.hasAttributes())for(let S of o.getAttributeNames())if(S.endsWith(O4)){let b=g[s++],T=o.getAttribute(S).split(R1),z1=/([.?@])?(.*)/.exec(b);u.push({type:1,index:A,name:z1[2],strings:T,ctor:z1[1]==="."?w3:z1[1]==="?"?k3:z1[1]==="@"?P3:s2}),o.removeAttribute(S)}else S.startsWith(R1)&&(u.push({type:6,index:A}),o.removeAttribute(S));if(b4.test(o.tagName)){let S=o.textContent.split(R1),b=S.length-1;if(b>0){o.textContent=_5?_5.emptyScript:"";for(let T=0;T<b;T++)o.append(S[T],z2()),K1.nextNode(),u.push({type:2,index:++A});o.append(S[b],z2())}}}else if(o.nodeType===8)if(o.data===y4)u.push({type:2,index:A});else{let S=-1;for(;(S=o.data.indexOf(R1,S+1))!==-1;)u.push({type:7,index:A}),S+=R1.length-1}A++}}static createElement(t,r){let M=q1.createElement("template");return M.innerHTML=t,M}};function A2(a,t,r=a,M){if(t===j1)return t;let o=M!==void 0?r._$Co?.[M]:r._$Cl,A=N2(t)?void 0:t._$litDirective$;return o?.constructor!==A&&(o?._$AO?.(!1),A===void 0?o=void 0:(o=new A(a),o._$AT(a,r,M)),M!==void 0?(r._$Co??=[])[M]=o:r._$Cl=o),o!==void 0&&(t=A2(a,o._$AS(a,t.values),o,M)),t}var b3=class{constructor(t,r){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=r}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:r},parts:M}=this._$AD,o=(t?.creationScope??q1).importNode(r,!0);K1.currentNode=o;let A=K1.nextNode(),s=0,p=0,u=M[0];for(;u!==void 0;){if(s===u.index){let h;u.type===2?h=new W2(A,A.nextSibling,this,t):u.type===1?h=new u.ctor(A,u.name,u.strings,this,t):u.type===6&&(h=new T3(A,this,t)),this._$AV.push(h),u=M[++p]}s!==u?.index&&(A=K1.nextNode(),s++)}return K1.currentNode=q1,o}p(t){let r=0;for(let M of this._$AV)M!==void 0&&(M.strings!==void 0?(M._$AI(t,M,r),r+=M.strings.length-2):M._$AI(t[r])),r++}},W2=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,r,M,o){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=t,this._$AB=r,this._$AM=M,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,r=this._$AM;return r!==void 0&&t?.nodeType===11&&(t=r.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,r=this){t=A2(this,t,r),N2(t)?t===c||t==null||t===""?(this._$AH!==c&&this._$AR(),this._$AH=c):t!==this._$AH&&t!==j1&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):l8(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==c&&N2(this._$AH)?this._$AA.nextSibling.data=t:this.T(q1.createTextNode(t)),this._$AH=t}$(t){let{values:r,_$litType$:M}=t,o=typeof M=="number"?this._$AC(t):(M.el===void 0&&(M.el=I2.createElement(w4(M.h,M.h[0]),this.options)),M);if(this._$AH?._$AD===o)this._$AH.p(r);else{let A=new b3(o,this),s=A.u(this.options);A.p(r),this.T(s),this._$AH=A}}_$AC(t){let r=_4.get(t.strings);return r===void 0&&_4.set(t.strings,r=new I2(t)),r}k(t){R3(this._$AH)||(this._$AH=[],this._$AR());let r=this._$AH,M,o=0;for(let A of t)o===r.length?r.push(M=new a(this.O(z2()),this.O(z2()),this,this.options)):M=r[o],M._$AI(A),o++;o<r.length&&(this._$AR(M&&M._$AB.nextSibling,o),r.length=o)}_$AR(t=this._$AA.nextSibling,r){for(this._$AP?.(!1,!0,r);t!==this._$AB;){let M=c4(t).nextSibling;c4(t).remove(),t=M}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},s2=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,r,M,o,A){this.type=1,this._$AH=c,this._$AN=void 0,this.element=t,this.name=r,this._$AM=o,this.options=A,M.length>2||M[0]!==""||M[1]!==""?(this._$AH=Array(M.length-1).fill(new String),this.strings=M):this._$AH=c}_$AI(t,r=this,M,o){let A=this.strings,s=!1;if(A===void 0)t=A2(this,t,r,0),s=!N2(t)||t!==this._$AH&&t!==j1,s&&(this._$AH=t);else{let p=t,u,h;for(t=A[0],u=0;u<A.length-1;u++)h=A2(this,p[M+u],r,u),h===j1&&(h=this._$AH[u]),s||=!N2(h)||h!==this._$AH[u],h===c?t=c:t!==c&&(t+=(h??"")+A[u+1]),this._$AH[u]=h}s&&!o&&this.j(t)}j(t){t===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},w3=class extends s2{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===c?void 0:t}},k3=class extends s2{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==c)}},P3=class extends s2{constructor(t,r,M,o,A){super(t,r,M,o,A),this.type=5}_$AI(t,r=this){if((t=A2(this,t,r,0)??c)===j1)return;let M=this._$AH,o=t===c&&M!==c||t.capture!==M.capture||t.once!==M.once||t.passive!==M.passive,A=t!==c&&(M===c||o);o&&this.element.removeEventListener(this.name,this,M),A&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},T3=class{constructor(t,r,M){this.element=t,this.type=6,this._$AN=void 0,this._$AM=r,this.options=M}get _$AU(){return this._$AM._$AU}_$AI(t){A2(this,t)}};var m8=B3.litHtmlPolyfillSupport;m8?.(I2,W2),(B3.litHtmlVersions??=[]).push("3.3.3");var k4=(a,t,r)=>{let M=r?.renderBefore??t,o=M._$litPart$;if(o===void 0){let A=r?.renderBefore??null;M._$litPart$=o=new W2(t.insertBefore(z2(),A),A,void 0,r??{})}return o._$AI(a),o};var F3=globalThis,z=class extends y1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=k4(r,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return j1}};z._$litElement$=!0,z.finalized=!0,F3.litElementHydrateSupport?.({LitElement:z});var v8=F3.litElementPolyfillSupport;v8?.({LitElement:z});(F3.litElementVersions??=[]).push("4.2.2");var P4="data:font/woff2;base64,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";var T4="data:font/woff2;base64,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";var B4="data:font/woff2;base64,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";var R4="home-panel-fonts";function E4(){if(document.getElementById(R4))return;let a=[[500,P4],[600,T4],[700,B4]].map(([r,M])=>`@font-face{font-family:"Rajdhani";font-style:normal;font-display:swap;font-weight:${r};src:url(${M}) format("woff2")}`).join(""),t=document.createElement("style");t.id=R4,t.textContent=a,document.head.append(t)}function H1(a,t){return a.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:t})}function $4(a,t){return a.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",timeZone:t})}function U2(a,t){return new Date(a).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:t})}function O5(a,t){return new Date(a).toLocaleDateString("en-GB",{weekday:"short",timeZone:t})}function D4(a,t){let r=Number(a.toLocaleTimeString("en-GB",{hour:"2-digit",hour12:!1,timeZone:t}));return r<5?"Good night":r<12?"Good morning":r<18?"Good afternoon":"Good evening"}function d2(a,t){let r=new Date(a),M=Math.round((t.getTime()-r.getTime())/1e3);if(!Number.isFinite(M))return"never";if(M<60)return"just now";let o=Math.round(M/60);if(o<60)return`${o} min ago`;let A=Math.round(o/60);if(A<24)return`${A} h ago`;let s=Math.round(A/24);return s<7?`${s} day${s===1?"":"s"} ago`:r.toLocaleDateString("en-GB",{day:"numeric",month:"short"})}function E1(a,t=1){return a===null?"\u2013":`${a.toFixed(t)}\xB0`}function z4(a){return["N","NE","E","SE","S","SW","W","NW"][Math.round((a%360+360)%360/45)%8]??"N"}var h8={"clear-night":"Clear",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunder","lightning-rainy":"Thunderstorms",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Sleet",sunny:"Sunny",windy:"Windy","windy-variant":"Windy"};function J1(a){return a?h8[a]??a:""}var F4=["B","KB","MB","GB","TB","PB"];function l2(a,t=1){if(!Number.isFinite(a)||a<=0)return"0 B";let r=Math.min(F4.length-1,Math.floor(Math.log(a)/Math.log(1024)));return`${(a/1024**r).toFixed(r===0?0:t)} ${F4[r]}`}function p2(a){return`${l2(a)}/s`}function $3(a){if(!Number.isFinite(a)||a<60)return"under a minute";let t=Math.round(a/60),r=Math.floor(t/60),M=Math.floor(r/24);return M>0?`${M} d ${r%24} h`:r>0?`${r} h ${t%60} min`:`${t} min`}function F1(a,t,r){let M=A=>A.toLocaleDateString("en-CA",{timeZone:r}),o=new Date(t);return o.setDate(t.getDate()+1),M(a)===M(t)?"Today":M(a)===M(o)?"Tomorrow":a.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",timeZone:r})}function N4(a,t,r){let M=Math.round((a.getTime()-t.getTime())/6e4);return M<=0?"now":M<60?`in ${M} min`:M<180?`in ${Math.floor(M/60)} h ${M%60} min`:`at ${H1(a,r)}`}var Z8={"clear-night":M4,cloudy:S3,exceptional:g7,fog:e4,hail:t4,lightning:r4,"lightning-rainy":i4,partlycloudy:o4,pouring:n4,rainy:A4,snowy:s4,"snowy-rainy":d4,sunny:l4,windy:E2,"windy-variant":E2};function X1(a){return a&&Z8[a]||S3}function Z(a,t=22,r){return r?Y1`<svg viewBox="0 0 24 24" width=${t} height=${t} role="img" aria-label=${r} fill="currentColor"><path d=${a}></path></svg>`:Y1`<svg viewBox="0 0 24 24" width=${t} height=${t} aria-hidden="true" fill="currentColor"><path d=${a}></path></svg>`}var Q=W`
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
`,M1=W`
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
`;var f8=new Set(["unavailable","unknown"]);function y(a,t){return a?.attributes[t]}function D(a){return y(a,"friendly_name")??a.entity_id}function N(a){return a.split(".",1)[0]??""}function U(a){return a!==void 0&&!f8.has(a.state)}function b1(a,t){let r=a.devices[t];return r?.name_by_user||r?.name||"Device"}function C2(a,t){let r=[];for(let M of Object.values(a.entities)){if(M?.device_id!==t)continue;let o=a.states[M.entity_id];o&&r.push(o)}return r.sort((M,o)=>M.entity_id.localeCompare(o.entity_id))}function m2(a,t,r){for(let M of r){let o=a.find(A=>N(A.entity_id)===t&&A.entity_id.endsWith(M));if(o)return o}}function D3(a,t){return Object.keys(a.states).filter(r=>N(r)===t).sort()}function l1(a,t){a.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}function I4(a,t){if(!t||!a.toLowerCase().startsWith(t.toLowerCase()))return a;let r=a.slice(t.length).trim();return r?r.charAt(0).toUpperCase()+r.slice(1):a}var W4=["_operation_state","_machine_state"],S8=new Set(["run","running","active","delayedstart","pause","paused"]),U4=new Set(["off","unknown","unavailable","absent","inactive","none",""]);function z3(a){let t=a.attributes.device_class;return typeof t=="string"?t:void 0}function G4(a){let t=new Set;for(let r of Object.values(a.entities))!r?.device_id||N(r.entity_id)!=="sensor"||W4.some(M=>r.entity_id.endsWith(M))&&t.add(r.device_id);return[...t].map(r=>g8(a,r)).sort((r,M)=>r.name.localeCompare(M.name))}function g8(a,t){let r=C2(a,t),M=r.filter(A=>N(A.entity_id)==="sensor"),o=M.filter(A=>z3(A)==="energy");return{deviceId:t,name:b1(a,t),state:m2(r,"sensor",W4),job:m2(r,"sensor",["_job_state"]),programme:m2(r,"select",["_active_programme","_selected_programme"]),progress:M.find(A=>A.entity_id.includes("progress")),finish:M.find(A=>/finish_time|completion_time/.test(A.entity_id)),door:m2(r,"sensor",["_door"]),temperature:M.find(A=>z3(A)==="temperature"),power:m2(r,"switch",["_power"]),energy:o.find(A=>A.entity_id.endsWith("_energy"))??o[0],powerUse:M.find(A=>z3(A)==="power"),stop:r.find(A=>N(A.entity_id)==="button"&&A.entity_id.includes("stop")),alerts:M.filter(A=>/nearly_empty|aborted|_error|_fault/.test(A.entity_id)&&!U4.has(A.state))}}function Q4(a){let t=a.state?.state.toLowerCase()??"",r=a.job?.state.toLowerCase()??"";return S8.has(t)||r!==""&&!U4.has(r)}function K4(a){if(!U(a.progress))return null;let t=Number.parseFloat(a.progress.state);return Number.isFinite(t)?Math.max(0,Math.min(100,t)):null}function q4(a,t){if(!U(a.finish))return null;let r=new Date(a.finish.state);return Number.isFinite(r.getTime())&&r>t?r:null}function j4(a){return Object.values(a.states).filter(t=>t!==void 0&&N(t.entity_id)==="sensor"&&y(t,"device_class")==="energy"&&y(t,"state_class")?.startsWith("total")===!0&&!/_saved$|_difference$|_power_energy$/.test(t.entity_id)).map(t=>t?.entity_id??"").sort()}function Y4(a){let t=new Map;for(let[r,M]of Object.entries(a))for(let o of M??[]){let A=Math.max(0,o.change??0),s=t.get(o.start)??{start:new Date(o.start),total:0,bySensor:{}};s.total+=A,s.bySensor[r]=(s.bySensor[r]??0)+A,t.set(o.start,s)}return[...t.values()].sort((r,M)=>r.start.getTime()-M.start.getTime())}function J4(a){let t=new Map;for(let r of a)for(let[M,o]of Object.entries(r.bySensor))t.set(M,(t.get(M)??0)+o);return[...t.entries()].sort((r,M)=>M[1]-r[1])}var X4=7,_8=30*6e4,O8=4e3,N3=class extends z{static{this.properties={hass:{attribute:!1},config:{attribute:!1},now:{attribute:!1},_energy:{state:!0},_energyError:{state:!0},_confirm:{state:!0}}}constructor(){super(),this.now=new Date,this._energyError=!1}connectedCallback(){super.connectedCallback(),this._loadEnergy(),this._timer=window.setInterval(()=>{this._loadEnergy()},_8)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer),window.clearTimeout(this._confirmTimer)}async _loadEnergy(){if(!this.hass)return;let t=j4(this.hass);if(t.length===0){this._energy=[];return}let r=new Date;r.setHours(0,0,0,0),r.setDate(r.getDate()-(X4-1));try{let M=await this.hass.callWS({type:"recorder/statistics_during_period",start_time:r.toISOString(),period:"day",statistic_ids:t,types:["change"],units:{energy:"kWh"}});this._energy=Y4(M),this._energyError=!1}catch(M){console.warn("home-panel: energy statistics",M),this._energyError=!0}}_state(t){return t?this.hass.formatEntityState?.(t)??t.state:"\u2013"}_stop(t){if(this._confirm!==t.entity_id){this._confirm=t.entity_id,window.clearTimeout(this._confirmTimer),this._confirmTimer=window.setTimeout(()=>{this._confirm=void 0},O8);return}this._confirm=void 0,this.hass.callService("button","press",{},{entity_id:t.entity_id})}_toggle(t){this.hass.callService("homeassistant","toggle",{},{entity_id:t.entity_id})}_appliance(t){let r=Q4(t),M=K4(t),o=q4(t,this.now),A=this.hass.config.time_zone,s=!U(t.state),p=[];t.door&&p.push(["Door",this._state(t.door)]),U(t.temperature)&&p.push(["Temperature",this._state(t.temperature)]),U(t.powerUse)&&p.push(["Using",this._state(t.powerUse)]),U(t.energy)&&p.push(["Energy to date",this._state(t.energy)]);let u=t.power?.state==="on";return l`<section class="panel card appliance ${r?"running":""}">
      <div class="row">
        <div class="grow">
          <h3 class="name">${t.name}</h3>
          <p class="muted small">${s?"Offline":this._state(t.state)}</p>
        </div>
        <span class="chip ${r?"warm":s?"bad":""}">${r?"Running":s?"Offline":"Idle"}</span>
      </div>
      ${r?l`<div class="run">
            ${U(t.programme)?l`<p class="stat">${this._state(t.programme)}</p>`:c}
            ${M!==null?l`<div class="meter warm"><div style="width:${M}%"></div></div>
                  <p class="small muted">${Math.round(M)} % done</p>`:c}
            ${o?l`<p class="small amber">Finishes ${N4(o,this.now,A)} (${H1(o,A)})</p>`:c}
          </div>`:c}
      ${t.alerts.length?l`<div class="alerts">
            ${t.alerts.map(h=>l`<span class="chip bad">${Z(d5,14)} ${D(h).replace(t.name,"").trim()}</span>`)}
          </div>`:c}
      ${p.length?l`<div class="facts">
            ${p.map(([h,g])=>l`<div class="tile"><p class="label">${h}</p><p class="stat">${g}</p></div>`)}
          </div>`:c}
      <div class="row actions">
        ${t.power?l`<button
              class="btn ${u?"on":""}"
              ?disabled=${!U(t.power)}
              aria-pressed=${u?"true":"false"}
              @click=${()=>t.power&&this._toggle(t.power)}
            >
              ${Z(x5,18)} ${u?"On":"Off"}
            </button>`:c}
        ${t.stop&&r?l`<button class="btn danger" @click=${()=>t.stop&&this._stop(t.stop)}>
              ${Z(R2,18)} ${this._confirm===t.stop.entity_id?"Tap again to stop":"Stop programme"}
            </button>`:c}
        <span class="spacer"></span>
        ${t.state?l`<button class="btn round" aria-label="More details" @click=${()=>t.state&&l1(this,t.state.entity_id)}>
              ${Z(B1,18)}
            </button>`:c}
      </div>
    </section>`}_energyChart(t){let r=Math.max(.1,...t.map(A=>A.total)),M=100/Math.max(1,t.length),o=this.hass.config.time_zone;return l`<div class="chart" role="img" aria-label="Energy use per day">
      <svg viewBox="0 0 100 60" preserveAspectRatio="none">
        ${t.map((A,s)=>{let p=A.total/r*52;return Y1`<rect x=${s*M+M*.2} y=${58-p} width=${M*.6} height=${Math.max(p,.5)} rx="1"></rect>`})}
      </svg>
      <div class="days" style="grid-template-columns: repeat(${t.length}, 1fr)">
        ${t.map(A=>l`<div><b>${A.total.toFixed(1)}</b><span class="muted">${O5(A.start.toISOString(),o)}</span></div>`)}
      </div>
    </div>`}_energyCard(){let t=this._energy,r=t?.reduce((o,A)=>o+A.total,0)??0,M=t?J4(t):[];return l`<section class="panel card">
      <div class="row">
        <h2 class="heading">Energy</h2>
        <span class="spacer"></span>
        <span class="label">Last ${X4} days</span>
      </div>
      ${this._energyError?l`<p class="empty">Couldn't load energy history.</p>`:t?t.length===0?l`<p class="empty">No devices report energy use yet.</p>`:l`<p class="row"><span class="amber">${Z($7,26)}</span><span class="big">${r.toFixed(1)}</span><span class="muted">kWh measured</span></p>
                ${this._energyChart(t)}
                <div class="list">
                  ${M.map(([o,A])=>{let s=this.hass.states[o],p=this.hass.entities[o]?.device_id,u=p?b1(this.hass,p):s?D(s):o;return l`<div class="item"><span class="grow ellipsis">${u}</span><b>${A.toFixed(2)} kWh</b></div>`})}
                </div>
                <p class="muted tiny">Only devices that measure their own use are counted.</p>`:l`<p class="empty">Loading…</p>`}
    </section>`}_othersCard(){let t=Object.values(this.hass.states).filter(s=>s!==void 0&&s.entity_id.includes("_cartridge")),r=Object.values(this.hass.states).find(s=>s!==void 0&&N(s.entity_id)==="sensor"&&/officejet|printer|laserjet|envy|deskjet/.test(s.entity_id)&&y(s,"device_class")==="enum"),M=new Set(this.config.heater_entities),o=Object.values(this.hass.states).filter(s=>s!==void 0&&N(s.entity_id)==="switch"&&!M.has(s.entity_id)&&!this.hass.entities[s.entity_id]?.entity_category&&(y(s,"device_class")==="outlet"||s.entity_id.includes("plug")));if(t.length===0&&o.length===0)return c;let A=s=>s.includes("cyan")?"#38e1ff":s.includes("magenta")?"#ff7eb6":s.includes("yellow")?"#f4e06d":"#c9dcef";return l`<section class="panel card">
      <h2 class="heading">Other devices</h2>
      ${t.length?l`<div class="item printer">
            <span class="cyan">${Z(K7,26)}</span>
            <div class="grow">
              <p class="stat">Printer</p>
              <p class="muted small">${r?this._state(r):""}</p>
              <div class="inks">
                ${t.map(s=>{let p=Number.parseFloat(s.state),u=Number.isFinite(p)&&p<=15;return l`<div class="ink" title=${D(s)}>
                    <div class="tank"><div style="height:${Number.isFinite(p)?p:0}%;background:${A(s.entity_id)}"></div></div>
                    <span class="tiny ${u?"red":"muted"}">${Number.isFinite(p)?`${p}%`:"\u2013"}</span>
                  </div>`})}
              </div>
            </div>
          </div>`:c}
      ${o.map(s=>{let p=s.state==="on";return l`<div class="item">
          <span class=${p?"cyan":"muted"}>${Z(Q7,24)}</span>
          <span class="grow">${D(s)}</span>
          <button class="btn ${p?"on":""}" ?disabled=${!U(s)} aria-pressed=${p?"true":"false"} @click=${()=>this._toggle(s)}>
            ${U(s)?p?"On":"Off":"Offline"}
          </button>
        </div>`})}
    </section>`}render(){let t=G4(this.hass);return l`
      ${t.length?l`<div class="appliances">${t.map(r=>this._appliance(r))}</div>`:l`<section class="panel empty-card">No connected appliances found. Appliances appear here when their integration reports an operation state (Home Connect, SmartThings and similar).</section>`}
      <div class="columns">${this._energyCard()} ${this._othersCard()}</div>
    `}static{this.styles=[Q,M1,W`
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
    `]}};customElements.define("hp-appliances-view",N3);function C9(a,t){return a.toLocaleDateString("en-CA",{timeZone:t})}function H9(a){if(a.dateTime)return new Date(a.dateTime);if(a.date){let[t,r,M]=a.date.split("-").map(Number);if(t&&r&&M)return new Date(t,r-1,M)}return null}function V9(a,t){let r=H9(t.start),M=H9(t.end);return!r||!M?null:{calendar:a,summary:t.summary||"Busy",location:t.location||null,start:r,end:M,allDay:t.start.dateTime===void 0}}function L9(a,t,r,M){let o=new Map,A=new Date(t);A.setHours(0,0,0,0);for(let s=0;s<r;s+=1){let p=new Date(A);p.setDate(A.getDate()+s);let u=C9(p,M);o.set(u,{key:u,date:p,events:[]})}for(let s of a){if(s.end<=t)continue;let p=new Date(Math.max(s.start.getTime(),A.getTime())),u=new Date(s.end.getTime()-1);for(let h=0;p<=u&&h<r;h+=1)o.get(C9(p,M))?.events.push(s),p.setDate(p.getDate()+1),p.setHours(0,0,0,0)}for(let s of o.values())s.events.sort((p,u)=>Number(u.allDay)-Number(p.allDay)||p.start.getTime()-u.start.getTime());return[...o.values()]}var I3=14,y8=15*6e4,W3=["#38e1ff","#ffb547","#b78cff","#3df5a0","#ff7eb6","#f4f1a6"],U3=class extends z{constructor(){super();this._key="";this.now=new Date,this._failed=[]}static{this.properties={hass:{attribute:!1},config:{attribute:!1},now:{attribute:!1},_events:{state:!0},_failed:{state:!0}}}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>{this._load()},y8)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer)}willUpdate(r){if(!r.has("config")&&!r.has("hass"))return;let M=this.config.calendar_entities.join(",");this.hass&&M!==this._key&&(this._key=M,this._load())}async _load(){let r=this.config.calendar_entities;if(r.length===0){this._events=[];return}let M=new Date;M.setHours(0,0,0,0);let o=new Date(M);o.setDate(M.getDate()+I3);let A=`start=${encodeURIComponent(M.toISOString())}&end=${encodeURIComponent(o.toISOString())}`,s=[],p=await Promise.all(r.map(async u=>{try{return(await this.hass.callApi("GET",`calendars/${u}?${A}`)).map(g=>V9(u,g)).filter(g=>g!==null)}catch(h){return console.warn(`home-panel: calendar ${u}`,h),s.push(u),[]}}));this._events=p.flat(),this._failed=s}_colour(r){let M=this.config.calendar_entities.indexOf(r);return W3[(M<0?0:M)%W3.length]??W3[0]}_calendarName(r){let M=this.hass.states[r];return M?D(M):r}_setup(){return l`<section class="panel empty-card">
      <p class="row"><span class="cyan">${Z(T2,26)}</span><b>Connect your iCloud calendar</b></p>
      <ol>
        <li>Create an app-specific password at account.apple.com → Sign-In and Security → App-Specific Passwords.</li>
        <li>In Home Assistant go to Settings → Devices & services → Add integration → <b>CalDAV</b>.</li>
        <li>Use the URL <b>https://caldav.icloud.com</b>, your Apple ID and the app-specific password.</li>
        <li>Open Home Panel's settings (Configure → Entities) and pick the calendars to show.</li>
      </ol>
    </section>`}_event(r,M){let o=this.hass.config.time_zone,A=r.start.toDateString()===M.toDateString(),s=r.allDay?"All day":A?`${H1(r.start,o)} \u2013 ${H1(r.end,o)}`:`Until ${H1(r.end,o)}`,p=!r.allDay&&r.end<this.now;return l`<div class="event ${p?"past":""}" style="--c:${this._colour(r.calendar)}">
      <span class="time small">${s}</span>
      <div class="grow">
        <p class="title">${r.summary}</p>
        ${r.location?l`<p class="muted tiny row">${Z(D7,13)} <span class="ellipsis">${r.location}</span></p>`:c}
      </div>
    </div>`}render(){if(this.config.calendar_entities.length===0)return this._setup();let r=this.hass.config.time_zone,o=(this._events?L9(this._events,this.now,I3,r):[]).filter(A=>A.events.length>0);return l`
      <section class="panel card">
        <div class="row">
          <span class="cyan">${Z(T2,26)}</span>
          <h2 class="heading">Calendar</h2>
          <span class="spacer"></span>
          ${this.config.calendar_entities.map(A=>l`<span class="chip" style="color:${this._colour(A)};border-color:${this._colour(A)}">${this._calendarName(A)}</span>`)}
        </div>
        ${this._failed.length?l`<p class="small amber">Couldn't load ${this._failed.map(A=>this._calendarName(A)).join(", ")}.</p>`:c}
      </section>
      ${this._events?o.length===0?l`<section class="panel empty-card">Nothing in the next ${I3} days.</section>`:l`<div class="days">
              ${o.map(A=>{let s=F1(A.date,this.now,r);return l`<section class="panel card day ${s==="Today"?"today":""}">
                  <h3 class="heading small-heading">${s}</h3>
                  <div class="list">${A.events.map(p=>this._event(p,A.date))}</div>
                </section>`})}
            </div>`:l`<section class="panel empty-card">Loading…</section>`}
    `}static{this.styles=[Q,M1,W`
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
    `]}};customElements.define("hp-calendar-view",U3);function e9(a){let t=[];for(let r of a){let M=Number.parseFloat(r.s);Number.isFinite(M)&&t.push({time:r.lu*1e3,value:M})}return t}function t9(a,t,r){let M=[...a].sort((p,u)=>p.time-u.time),o=[],A=0,s=null;for(let p=0;p<r;p+=1){let u=t+p*36e5,h=u+36e5;for(;A<M.length&&(M[A]?.time??1/0)<u;)s=M[A]?.value??s,A+=1;let g=[];for(;A<M.length&&(M[A]?.time??1/0)<h;){let S=M[A]?.value;S!==void 0&&g.push(S),A+=1}g.length>0?(o.push(g.reduce((S,b)=>S+b,0)/g.length),s=g[g.length-1]??s):o.push(s)}return o}function G3(a,t=.5){let r=a.flat().filter(A=>A!==null);if(r.length===0)return null;let M=Math.floor(Math.min(...r)-t),o=Math.ceil(Math.max(...r)+t);return[M,o===M?M+1:o]}function y5(a,t,r,[M,o]){let A=a.length>1?t/(a.length-1):0,s="",p=!1;return a.forEach((u,h)=>{if(u===null){p=!1;return}let g=h*A,S=r-(u-M)/(o-M)*r;s+=`${p?"L":"M"}${g.toFixed(1)},${S.toFixed(1)} `,p=!0}),s.trim()}function r9(a,t,r){if(!a)return"";let M=a.slice(1,a.indexOf(","));return`${a} L${t},${r} L${M},${r} Z`}function Q3(a){for(let t=a.length-1;t>=0;t-=1){let r=a[t];if(r!=null)return r}return null}function b5(a){if(!a)return null;let t=Number.parseFloat(a.state);return Number.isFinite(t)?t:null}function w5(a){return Array.isArray(a.attributes.entity_id)}function G2(a,t){let r=a.entities[t];return r?r.area_id?r.area_id:r.device_id?a.devices[r.device_id]?.area_id??null:null:null}function k5(a){let t=new Map;for(let M of Object.keys(a.states)){if(!M.startsWith("light."))continue;let o=a.entities[M];if(!o||o.hidden||o.entity_category)continue;let A=G2(a,M);A&&t.set(A,[...t.get(A)??[],M])}let r=[];for(let M of Object.values(a.areas)){if(!M)continue;let o=(t.get(M.area_id)??[]).sort(),A=M.temperature_entity_id?b5(a.states[M.temperature_entity_id]):null,s=M.humidity_entity_id?b5(a.states[M.humidity_entity_id]):null;if(o.length===0&&M.temperature_entity_id==null)continue;let p=M.floor_id?a.floors[M.floor_id]:void 0,u=o.filter(h=>{let g=a.states[h];return g?.state==="on"&&!w5(g)}).length;r.push({id:M.area_id,name:M.name,floor:p?.name??null,floorLevel:p?.level??Number.MAX_SAFE_INTEGER,temperature:A,humidity:s,lights:o,lightsOn:u})}return r.sort((M,o)=>M.floorLevel-o.floorLevel||M.name.localeCompare(o.name))}function K3(a){return Object.values(a.states).filter(t=>t!==void 0&&t.entity_id.startsWith("light.")&&t.state==="on"&&!w5(t)).length}function q3(a,t){return t.lights.some(r=>a.states[r]?.state==="on")}function $1(a){let t=a.filter(r=>r!==null);return t.length===0?null:t.reduce((r,M)=>r+M,0)/t.length}function v2(a){if(!a)return!1;if(a.entity_id.startsWith("climate.")){if(a.state==="off"||a.state==="unavailable")return!1;let t=a.attributes.hvac_action;return typeof t=="string"?t==="heating":a.state==="heat"}return a.state==="on"}var i9=24,b8=10*6e4,M9=["#ffb547","#38e1ff","#b78cff","#3df5a0","#ff7eb6","#f4f1a6"],w1=600,Q2=150,P5=60,j3=class extends z{constructor(){super();this._key="";this.lines=[],this.outdoor=null,this._indoor=[],this._outside=[],this._start=0,this._error=!1}static{this.properties={hass:{attribute:!1},lines:{attribute:!1},outdoor:{attribute:!1},_indoor:{state:!0},_outside:{state:!0},_start:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>{this._load()},b8)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer)}willUpdate(r){if(!r.has("lines")&&!r.has("outdoor")&&!r.has("hass"))return;let M=[...this.lines.map(o=>o.entityId),this.outdoor].join(",");this.hass&&M!==this._key&&(this._key=M,this._load())}async _load(){let r=this.hass;if(!r)return;let M=this.lines.map(s=>s.entityId);if(this.outdoor&&M.push(this.outdoor),M.length===0)return;let o=new Date;o.setMinutes(0,0,0),o.setHours(o.getHours()+1);let A=new Date(o.getTime()-i9*36e5);try{let s=await r.callWS({type:"history/history_during_period",start_time:A.toISOString(),end_time:new Date().toISOString(),entity_ids:M,minimal_response:!0,no_attributes:!0,significant_changes_only:!1}),p=u=>t9(e9(s[u]??[]),A.getTime(),i9);this._indoor=this.lines.map((u,h)=>({...u,colour:M9[h%M9.length]??"#38e1ff",series:p(u.entityId)})),this._outside=this.outdoor?p(this.outdoor):[],this._start=A.getTime(),this._error=!1}catch(s){this._error=!0,console.warn("home-panel: history",s)}}_hourLabels(){if(!this._start)return[];let r=this.hass?.config.time_zone;return[0,6,12,18].map(M=>new Date(this._start+M*36e5).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:r}))}_gap(){let r=$1(this._indoor.map(A=>Q3(A.series))),M=Q3(this._outside);if(r===null||M===null)return null;let o=r-M;return`Indoors is ${Math.abs(o).toFixed(1)}\xB0 ${o>=0?"warmer":"cooler"} than outside`}render(){if(this._error)return l`<p class="empty">Temperature history is unavailable.</p>`;let r=G3(this._indoor.map(A=>A.series),.3),M=G3([this._outside],.3),o=this._gap();return l`
      <div class="legend">
        ${this._indoor.map(A=>l`<span><i style="background:${A.colour}"></i>${A.name}</span>`)}
        ${this.outdoor?l`<span><i class="dashed"></i>Outside</span>`:c}
      </div>
      ${r?l`<p class="scale">Indoor · ${r[0]}–${r[1]} °C</p>
            <svg
              viewBox="0 0 ${w1} ${Q2}"
              preserveAspectRatio="none"
              class="indoor"
              role="img"
              aria-label="Indoor temperatures over the last 24 hours"
            >
              <g class="grid">
                <path d="M0 ${Q2/4}H${w1}M0 ${Q2/2}H${w1}M0 ${Q2*3/4}H${w1}"></path>
              </g>
              ${this._indoor.map((A,s)=>Y1`<path
                  d=${y5(A.series,w1,Q2,r)}
                  fill="none"
                  stroke=${A.colour}
                  stroke-width=${s===0?2.4:2}
                  vector-effect="non-scaling-stroke"
                  class=${s===0?"lead":""}
                ></path>`)}
            </svg>`:l`<p class="empty">Waiting for temperature readings…</p>`}
      ${this.outdoor?l`<div class="scale row">
              <span>Outside${M?` \xB7 ${M[0]}\u2013${M[1]} \xB0C`:""}</span>
              <span class="spacer"></span>
              ${o?l`<span>${o}</span>`:c}
            </div>
            ${M?l`<svg
                  viewBox="0 0 ${w1} ${P5}"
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
                    d=${r9(y5(this._outside,w1,P5,M),w1,P5)}
                    fill="url(#outside-fill)"
                  ></path>
                  <path
                    d=${y5(this._outside,w1,P5,M)}
                    fill="none"
                    stroke="#7dd3fc"
                    stroke-width="2"
                    stroke-dasharray="5 4"
                    vector-effect="non-scaling-stroke"
                  ></path>
                </svg>`:l`<p class="empty">Outside history starts building once the sensor has readings.</p>`}`:c}
      <div class="hours">
        ${this._hourLabels().map(A=>l`<span>${A}</span>`)}<span>Now</span>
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
    `]}};customElements.define("hp-temperature-chart",j3);function w8(a){return a===null?{label:"No sensor",tone:""}:a<16?{label:"Cold",tone:"cold"}:a<18?{label:"Chilly",tone:"cold"}:a<23?{label:"Comfortable",tone:"good"}:a<25?{label:"Warm",tone:"warm"}:{label:"Hot",tone:"hot"}}function k8(a){return a===null?"":a<35?"Dry":a>60?"Humid":"Good"}var Y3=class extends z{static{this.properties={hass:{attribute:!1},config:{attribute:!1},now:{attribute:!1}}}constructor(){super(),this.now=new Date}_heaters(){let t=new Set(this.config.heater_entities);for(let r of Object.keys(this.hass.states))N(r)==="climate"&&t.add(r);return[...t].map(r=>this.hass.states[r]).filter(r=>r!==void 0)}_setTarget(t,r){let M=y(t,"temperature");if(M===void 0)return;let o=y(t,"min_temp")??5,A=y(t,"max_temp")??35,s=Math.min(A,Math.max(o,Math.round((M+r)*10)/10));this.hass.callService("climate","set_temperature",{temperature:s},{entity_id:t.entity_id})}_togglePower(t){if(N(t.entity_id)!=="climate"){this.hass.callService("homeassistant","toggle",{},{entity_id:t.entity_id});return}let r=y(t,"hvac_modes")??[],M=t.state==="off"?r.find(o=>o==="heat")??r.find(o=>o!=="off"):"off";M&&this.hass.callService("climate","set_hvac_mode",{hvac_mode:M},{entity_id:t.entity_id})}_autoOff(t){let r=this.hass.entities[t.entity_id]?.device_id;if(!r)return null;let M=C2(this.hass,r),o=M.find(p=>p.entity_id.endsWith("_auto_off_at"));if(U(o)){let p=new Date(o.state);if(Number.isFinite(p.getTime())&&p>this.now)return`Turns off at ${H1(p,this.hass.config.time_zone)}`}let A=M.find(p=>p.entity_id.endsWith("_auto_off_enabled")),s=M.find(p=>p.entity_id.endsWith("_turn_off_in"));return A?.state==="on"&&U(s)?`Auto-off after ${s.state} min`:null}_summary(t,r){let M=$1(t.map(p=>p.temperature)),o=$1(t.map(p=>p.humidity)),A=this.config.outdoor_temperature_entity?b5(this.hass.states[this.config.outdoor_temperature_entity]):null,s=r.filter(v2);return l`<section class="panel card">
      <h2 class="heading">Climate</h2>
      <div class="facts">
        <div class="tile"><p class="label">Indoors</p><p class="big cyan">${E1(M)}</p></div>
        <div class="tile"><p class="label">Outside</p><p class="big">${E1(A)}</p></div>
        <div class="tile">
          <p class="label">Humidity</p>
          <p class="big">${o===null?"\u2013":`${Math.round(o)}%`}</p>
          <p class="muted tiny">${k8(o)}</p>
        </div>
        <div class="tile ${s.length?"hot-tile":""}">
          <p class="label">Heating</p>
          <p class="big ${s.length?"red":""}">${s.length?"On":"Off"}</p>
          <p class="muted tiny">${s.length?s.map(D).join(" \xB7 "):"All heaters idle"}</p>
        </div>
      </div>
    </section>`}_heater(t){let r=N(t.entity_id)==="climate",M=t.state==="unavailable",o=r?t.state!=="off"&&!M:t.state==="on",A=v2(t),s=y(t,"current_temperature"),p=y(t,"temperature"),u=y(t,"target_temp_step")??.5,h=r?null:this._autoOff(t);return l`<div class="heater ${A?"heating":o?"on":""}">
      <div class="row">
        <span class="flame">${Z(x3,26)}</span>
        <div class="grow">
          <p class="hname">${D(t)}</p>
          <p class="muted tiny">
            ${M?"Offline":A?"Heating":o?"On \xB7 idle":"Off"}${s!==void 0?` \xB7 room ${s}\xB0`:""}
          </p>
        </div>
        <button class="btn round" aria-label="More options" @click=${()=>l1(this,t.entity_id)}>
          ${Z(B1,18)}
        </button>
        <button
          class="btn round ${o?"on":""}"
          ?disabled=${M}
          aria-pressed=${o?"true":"false"}
          aria-label=${`${D(t)} ${o?"off":"on"}`}
          @click=${()=>this._togglePower(t)}
        >
          ${Z(x5,20)}
        </button>
      </div>
      ${r&&p!==void 0?l`<div class="target">
            <button class="btn round" ?disabled=${!o} aria-label="Lower target" @click=${()=>this._setTarget(t,-u)}>
              ${Z(N7,18)}
            </button>
            <div class="tvalue">
              <p class="label">Target</p>
              <p class="big ${o?"amber":"muted"}">${p}°</p>
            </div>
            <button class="btn round" ?disabled=${!o} aria-label="Raise target" @click=${()=>this._setTarget(t,u)}>
              ${Z(G7,18)}
            </button>
          </div>`:c}
      ${h?l`<p class="small amber">${h}</p>`:c}
    </div>`}_rooms(t,r){let M=o=>r.find(A=>G2(this.hass,A.entity_id)===o&&v2(A));return l`<section class="panel card">
      <h2 class="heading">Rooms</h2>
      <div class="grid" style="--min: 170px">
        ${t.filter(o=>o.temperature!==null||o.humidity!==null).map(o=>{let A=w8(o.temperature),s=M(o.id);return l`<div class="tile rtile ${A.tone}">
              <div class="row">
                <b class="grow">${o.name}</b>
                ${s?l`<span class="red" title="Heating">${Z(x3,16)}</span>`:c}
              </div>
              <p class="big">${Z(c5,20)}${E1(o.temperature)}</p>
              <p class="muted small">
                ${o.humidity!==null?l`${Z(h5,14)} ${Math.round(o.humidity)} % · `:c}<span class="tone">${A.label}</span>
              </p>
            </div>`})}
      </div>
    </section>`}render(){let t=k5(this.hass),r=this._heaters(),M=t.filter(o=>o.temperature!==null).map(o=>({entityId:this.hass.areas[o.id]?.temperature_entity_id??"",name:o.name}));return l`
      ${this._summary(t,r)}
      <div class="columns">
        <section class="panel card chart">
          <h2 class="heading">Last 24 hours</h2>
          <hp-temperature-chart .hass=${this.hass} .lines=${M} .outdoor=${this.config.outdoor_temperature_entity}></hp-temperature-chart>
        </section>
        <section class="panel card">
          <h2 class="heading">Heaters</h2>
          ${r.length?l`<div class="list">${r.map(o=>this._heater(o))}</div>`:l`<p class="empty">Choose heaters in the integration's settings.</p>`}
        </section>
      </div>
      ${this._rooms(t,r)}
    `}static{this.styles=[Q,M1,W`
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
    `]}};customElements.define("hp-climate-view",Y3);function o9(a){let t=new Map,r=A=>{let s=a.areas[A];if(!s)return;let p=t.get(A);return p||(p={id:A,name:s.name,bulbs:[]},t.set(A,p)),p};for(let A of Object.values(a.states)){if(!A)continue;let s=N(A.entity_id);if(s!=="light"&&s!=="select")continue;let p=a.entities[A.entity_id];if(!p||p.hidden||p.entity_category)continue;let u=G2(a,A.entity_id);if(!u)continue;if(s==="select"){if(A.entity_id.endsWith("_scene")){let g=r(u);g&&(g.scene=A)}continue}let h=r(u);h&&(w5(A)?h.group=A:h.bulbs.push(A))}let M=new Map;for(let A of t.values()){if(A.bulbs.length===0&&!A.group)continue;A.bulbs.sort((h,g)=>h.entity_id.localeCompare(g.entity_id));let s=a.areas[A.id]?.floor_id??null,p=s?a.floors[s]:void 0,u=M.get(s);u||(u={id:s,name:p?.name??"Other",level:p?.level??Number.MAX_SAFE_INTEGER,rooms:[]},M.set(s,u)),u.rooms.push(A)}let o=[...M.values()].sort((A,s)=>A.level-s.level);for(let A of o)A.rooms.sort((s,p)=>s.name.localeCompare(p.name));return o}function a9(a){if(a.state!=="on")return 0;let t=y(a,"brightness");return t===void 0?100:Math.round(t/255*100)}function n9(a){return(y(a,"supported_color_modes")??[]).some(r=>r!=="onoff")}function A9(a){let t=y(a,"rgb_color");return a.state!=="on"?"transparent":t&&t.length===3?`rgb(${t.join(",")})`:"#ffb547"}function J3(a){return a.bulbs.some(t=>t.state==="on")||a.group?.state==="on"}var X3=class extends z{static{this.properties={hass:{attribute:!1}}}_setAreas(t,r){t.length!==0&&this.hass.callService("light",r?"turn_on":"turn_off",{},{area_id:t})}_toggle(t){this.hass.callService("light","toggle",{},{entity_id:t.entity_id})}_brightness(t,r){let M=Number(r.target.value);if(M<=0){this.hass.callService("light","turn_off",{},{entity_id:t.entity_id});return}this.hass.callService("light","turn_on",{brightness_pct:M},{entity_id:t.entity_id})}_scene(t,r){this.hass.callService("select","select_option",{option:r},{entity_id:t.entity_id})}_bulb(t,r){let M=r.state==="on",o=r.state==="unavailable",A=a9(r);return l`<div class="bulb ${M?"on":""}" style="--glow:${A9(r)}">
      <button
        class="bulb-btn"
        ?disabled=${o}
        aria-pressed=${M?"true":"false"}
        aria-label=${`${D(r)} ${M?"on":"off"}`}
        @click=${()=>this._toggle(r)}
      >
        ${Z(M?Z3:o?h3:B2,22)}
      </button>
      <div class="grow">
        <div class="row between">
          <span class="ellipsis">${I4(D(r),t.name)}</span>
          <span class="muted tiny">${o?"Offline":M?`${A} %`:"Off"}</span>
        </div>
        ${n9(r)&&!o?l`<input
              type="range"
              min="0"
              max="100"
              step="5"
              .value=${String(A)}
              aria-label=${`${D(r)} brightness`}
              @change=${s=>this._brightness(r,s)}
            />`:c}
      </div>
    </div>`}_room(t){let r=J3(t),M=t.bulbs.filter(A=>A.state==="on").length,o=y(t.scene,"options")??[];return l`<section class="panel card room ${r?"lit":""}">
      <div class="row">
        <div class="grow">
          <h3 class="name">${t.name}</h3>
          <p class="muted small">
            ${t.bulbs.length?`${M} of ${t.bulbs.length} on`:r?"On":"Off"}
          </p>
        </div>
        ${t.group?l`<button class="btn round" aria-label="More options" @click=${()=>t.group&&l1(this,t.group.entity_id)}>
              ${Z(B1,18)}
            </button>`:c}
        <button
          class="btn ${r?"warm":""}"
          aria-pressed=${r?"true":"false"}
          @click=${()=>this._setAreas([t.id],!r)}
        >
          ${Z(v5,18)} ${r?"Turn off":"Turn on"}
        </button>
      </div>
      ${t.scene&&o.length?l`<div class="scenes" role="group" aria-label=${`${t.name} scenes`}>
            ${o.map(A=>l`<button
                class="scene ${t.scene?.state===A?"active":""}"
                @click=${()=>t.scene&&this._scene(t.scene,A)}
              >
                ${A}
              </button>`)}
          </div>`:c}
      <div class="bulbs">${t.bulbs.map(A=>this._bulb(t,A))}</div>
    </section>`}_floor(t){let r=t.rooms.map(o=>o.id),M=t.rooms.filter(J3).length;return l`<div class="floor">
      <div class="row floor-head">
        <h2 class="heading">${t.name}</h2>
        <span class="muted small">${M?`${M} room${M===1?"":"s"} lit`:"All off"}</span>
        <span class="spacer"></span>
        <button class="btn" @click=${()=>this._setAreas(r,!0)}>All on</button>
        <button class="btn" @click=${()=>this._setAreas(r,!1)}>All off</button>
      </div>
      <div class="rooms">${t.rooms.map(o=>this._room(o))}</div>
    </div>`}render(){let t=o9(this.hass),r=t.flatMap(A=>A.rooms.flatMap(s=>s.bulbs)),M=r.filter(A=>A.state==="on").length,o=t.flatMap(A=>A.rooms.map(s=>s.id));return t.length===0?l`<section class="panel empty-card">
        No lights are assigned to areas yet. Give each light an area in Settings → Devices & services and it will appear here.
      </section>`:l`
      <section class="panel card summary">
        <div class="row">
          <span class="glow-icon ${M?"lit":""}">${Z(M?Z3:B2,34)}</span>
          <div>
            <h2 class="heading">Lighting</h2>
            <p class="muted small">${M} of ${r.length} lights on</p>
          </div>
          <span class="spacer"></span>
          <button class="btn danger" ?disabled=${M===0} @click=${()=>this._setAreas(o,!1)}>
            ${Z(h3,18)} Everything off
          </button>
        </div>
      </section>
      ${t.map(A=>this._floor(A))}
    `}static{this.styles=[Q,M1,W`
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
    `]}};customElements.define("hp-lighting-view",X3);function C0(a){let t=new Map;for(let r of a.flat()){let M=`${r.title}|${r.subtitle}`,o=t.get(M);(!o||!o.has_file&&r.has_file)&&t.set(M,r)}return[...t.values()].sort((r,M)=>r.date.localeCompare(M.date))}var P8=6e4,s9={sonarr:"Sonarr",radarr:"Radarr",qbittorrent:"qBittorrent"},H0=class extends z{static{this.properties={hass:{attribute:!1},config:{attribute:!1},now:{attribute:!1},_servers:{state:!0},_error:{state:!0}}}constructor(){super(),this.now=new Date,this._error=!1}connectedCallback(){super.connectedCallback(),this._load(),this._timer=window.setInterval(()=>{document.visibilityState==="visible"&&this._load()},P8)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer)}async _load(){if(this.hass)try{let t=await this.hass.callWS({type:"home_panel/media"});this._servers=t.servers,this._error=!1}catch(t){console.warn("home-panel: media",t),this._error=!0}}_players(){return Object.values(this.hass.states).filter(t=>t!==void 0&&t.entity_id.startsWith("media_player.")&&(t.state==="playing"||t.state==="paused"))}_plexServers(){return Object.values(this.hass.states).filter(t=>t!==void 0&&t.entity_id.startsWith("sensor.")&&y(t,"unit_of_measurement")==="watching")}_nowPlaying(){let t=this._players(),r=this._plexServers();return l`<section class="panel card">
      <div class="row">
        <span class="amber">${Z(U7,24)}</span>
        <h2 class="heading">Now playing</h2>
        <span class="spacer"></span>
        ${r.map(M=>l`<span class="chip ${Number(M.state)>0?"warm":""}">
            ${D(M).replace(/\.adbtechltd\.co\.uk|\.[a-z0-9-]+\.[a-z]{2,}$/i,"")} · ${U(M)?`${M.state} watching`:"offline"}
          </span>`)}
      </div>
      ${t.length===0?l`<p class="empty">Nothing is playing.</p>`:l`<div class="playing">
            ${t.map(M=>{let o=y(M,"entity_picture"),A=y(M,"media_title")??"",s=y(M,"media_series_title"),p=y(M,"media_season"),u=y(M,"media_episode"),h=y(M,"media_duration"),g=y(M,"media_position"),S=y(M,"username"),b=h&&g!==void 0?Math.min(100,g/h*100):0,T=M.state==="paused";return l`<div class="np">
                ${o?l`<img src=${this.hass.hassUrl(o)} alt="" />`:l`<div class="poster-ph">${Z(u3,28)}</div>`}
                <div class="grow">
                  <p class="label amber">${T?"Paused":"Playing"} · ${D(M).replace(/^Plex \(|\)$/g,"")}${S?` \xB7 ${S}`:""}</p>
                  <p class="np-title">${s??A}</p>
                  ${s?l`<p class="muted small">${p!==void 0?`S${p} E${u??"?"} \xB7 `:""}${A}</p>`:c}
                  <div class="meter warm"><div style="width:${b}%"></div></div>
                  ${h?l`<p class="muted tiny">${$3(Math.max(0,h-(g??0)))} left</p>`:c}
                </div>
                <button
                  class="btn round"
                  aria-label=${T?"Play":"Pause"}
                  @click=${()=>this.hass.callService("media_player","media_play_pause",{},{entity_id:M.entity_id})}
                >
                  ${Z(T?n2:u5,20)}
                </button>
              </div>`})}
          </div>`}
    </section>`}_downloads(t){let r=t.filter(s=>s.kind==="qbittorrent"),M=t.filter(s=>s.role==="active"||s.kind==="qbittorrent").flatMap(s=>(s.queue??[]).map(p=>({...p,source:s9[s.kind]})));if(r.length===0&&M.length===0)return c;let o=r.reduce((s,p)=>s+(p.transfer?.download_speed??0),0),A=r.reduce((s,p)=>s+(p.transfer?.upload_speed??0),0);return l`<section class="panel card">
      <div class="row">
        <span class="cyan">${Z(B7,24)}</span>
        <h2 class="heading">Downloads</h2>
        <span class="spacer"></span>
        ${r.length?l`<span class="chip on">${Z(O7,14)} ${p2(o)}</span><span class="chip">${Z(y7,14)} ${p2(A)}</span>`:c}
      </div>
      ${M.length===0?l`<p class="empty">Nothing downloading.</p>`:l`<div class="list">
            ${M.map(s=>l`<div class="item dl">
                <div class="grow">
                  <div class="row">
                    <span class="grow ellipsis"><b>${s.title}</b>${s.detail?l` <span class="muted">${s.detail}</span>`:c}</span>
                    <span class="small">${s.progress.toFixed(0)}%</span>
                  </div>
                  <div class="meter"><div style="width:${s.progress}%"></div></div>
                  <p class="muted tiny">
                    ${s.source} · ${s.status||"queued"}${s.speed?` \xB7 ${p2(s.speed)}`:""}${s.eta_seconds?` \xB7 ${$3(s.eta_seconds)} left`:""}${s.size?` \xB7 ${l2(s.size)}`:""}
                  </p>
                </div>
              </div>`)}
          </div>`}
    </section>`}_releases(t,r,M){let o=this.hass.config.time_zone;return l`<section class="panel card">
      <div class="row">
        <span class="violet">${Z(r,24)}</span>
        <h2 class="heading">${t}</h2>
        <span class="spacer"></span>
        <span class="label">Next 14 days</span>
      </div>
      ${M.length===0?l`<p class="empty">Nothing due.</p>`:l`<div class="posters">
            ${M.map(A=>{let s=new Date(A.date),p=A.release==="TV";return l`<div class="release ${A.has_file?"got":""}">
                <div class="poster">
                  ${A.poster?l`<img src=${A.poster} alt="" loading="lazy" referrerpolicy="no-referrer" />`:l`<span>${Z(r,30)}</span>`}
                  ${A.has_file?l`<span class="got-badge" title="Downloaded">${Z(w7,18)}</span>`:c}
                </div>
                <p class="rtitle ellipsis" title=${A.title}>${A.title}</p>
                <p class="muted tiny ellipsis" title=${A.subtitle}>${A.subtitle}</p>
                <p class="tiny cyan">${F1(s,this.now,o)}${p?` \xB7 ${H1(s,o)}`:""}</p>
              </div>`})}
          </div>`}
    </section>`}_libraries(t){let r=t.filter(M=>M.library);return r.length===0?c:l`<section class="panel card">
      <div class="row"><span class="cyan">${Z(R7,24)}</span><h2 class="heading">Libraries</h2></div>
      <div class="grid" style="--min: 240px">
        ${r.map(M=>{let o=M.library;if(!o)return c;let A=M.kind==="sonarr";return l`<div class="tile lib">
            <div class="row">
              <b class="grow">${A?"TV":"Films"} · ${M.name}</b>
              <span class="chip ${M.role==="archive"?"":"on"}">${M.role==="archive"?"Archive":"Active"}</span>
            </div>
            <p><span class="big">${o.titles}</span> <span class="muted">${A?"series":"films"}</span></p>
            <p class="muted small">${o.files} ${A?"episodes":"downloaded"} · ${l2(o.size)}</p>
            ${o.storage.map(s=>{let p=s.total>0?(s.total-s.free)/s.total*100:0;return l`<div>
                <div class="meter ${p>90?"bad":p>75?"warm":""}"><div style="width:${p}%"></div></div>
                <p class="muted tiny">${l2(s.free)} free${s.total?` of ${l2(s.total)}`:""}</p>
              </div>`})}
          </div>`})}
      </div>
    </section>`}render(){let t=this._servers??[],r=t.filter(A=>!A.ok),M=C0(t.filter(A=>A.kind==="sonarr").map(A=>A.upcoming??[])),o=C0(t.filter(A=>A.kind==="radarr").map(A=>A.upcoming??[]));return l`
      ${this._nowPlaying()}
      ${r.length?l`<section class="panel card warn">
            ${r.map(A=>l`<p class="row small">${Z(d5,18)} ${s9[A.kind]} (${A.name}): ${A.error}</p>`)}
          </section>`:c}
      ${this._error?l`<section class="panel empty-card">Couldn't load media servers.</section>`:c}
      ${this._servers&&t.length===0?l`<section class="panel empty-card">
            Add the <b>Sonarr</b>, <b>Radarr</b> and <b>qBittorrent</b> integrations in Settings → Devices & services and they will appear here
            automatically. Servers on your home network are shown as archives.
          </section>`:c}
      ${!this._servers&&!this._error?l`<section class="panel empty-card">Loading media servers…</section>`:c}
      ${this._downloads(t)}
      ${t.some(A=>A.kind==="sonarr")?this._releases("Coming up \xB7 TV",J7,M):c}
      ${t.some(A=>A.kind==="radarr")?this._releases("Coming up \xB7 Films",u3,o):c}
      ${this._libraries(t)}
    `}static{this.styles=[Q,M1,W`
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
    `]}};customElements.define("hp-media-view",H0);var H2=t8(l9(),1);var p9=`/* required styles */\r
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
`;var m9="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas",B8=`${m9}/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}`,R8=`${m9}/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}`,E8="Map &copy; Esri, HERE, Garmin, &copy; OpenStreetMap contributors",F8=600,$8=1800,D8=5*6e4,V0=class extends z{constructor(){super();this._layers=[];this.compact=!1,this._index=0,this._playing=!0}static{this.properties={hass:{attribute:!1},compact:{type:Boolean},_radar:{state:!0},_index:{state:!0},_playing:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this._refresh=window.setInterval(()=>{this._load()},D8)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._refresh),window.clearTimeout(this._timer),this._resize?.disconnect(),this._map?.remove(),this._map=void 0,this._layers=[]}firstUpdated(){let r=this.renderRoot.querySelector(".map");if(!r||!this.hass)return;let M=[this.hass.config.latitude,this.hass.config.longitude];this._map=H2.default.map(r,{center:M,zoom:this.compact?7:8,minZoom:5,maxZoom:10,zoomControl:!this.compact,attributionControl:!0,scrollWheelZoom:!this.compact}),this._map.createPane("labels");let o=this._map.getPane("labels");o&&(o.style.zIndex="450",o.style.pointerEvents="none"),H2.default.tileLayer(B8,{attribution:E8,maxZoom:16,className:"base-tiles"}).addTo(this._map),H2.default.tileLayer(R8,{pane:"labels",maxZoom:16}).addTo(this._map),H2.default.circleMarker(M,{radius:6,color:"#38e1ff",weight:2,fillColor:"#38e1ff",fillOpacity:.9,className:"home-marker"}).addTo(this._map),H2.default.circle(M,{radius:4e3,color:"#38e1ff",weight:1,opacity:.45,fill:!1,interactive:!1}).addTo(this._map),this._resize=new ResizeObserver(()=>this._map?.invalidateSize()),this._resize.observe(r),this._load()}updated(r){(r.has("_index")||r.has("_radar"))&&this._showFrame(),(r.has("_playing")||r.has("_radar"))&&this._schedule()}async _load(){if(!(!this.hass||!this._map))try{let r=await this.hass.callWS({type:"home_panel/radar"});this._error=void 0,this._setFrames(r)}catch(r){this._error="Radar unavailable right now",console.warn("home-panel: radar",r)}}_setFrames(r){let M=this._map;if(M){for(let o of this._layers)o.remove();this._layers=r.frames.map(o=>H2.default.tileLayer(o.tile_url,{opacity:0,maxNativeZoom:r.max_zoom,maxZoom:10,attribution:r.attribution,className:"radar-frame"}).addTo(M)),this._radar=r,this._index=Math.max(r.frames.length-1,0)}}_showFrame(){this._layers.forEach((r,M)=>r.setOpacity(M===this._index?.75:0))}_schedule(){window.clearTimeout(this._timer);let r=this._layers.length;if(!this._playing||r<2)return;let M=this._index===r-1;this._timer=window.setTimeout(()=>{this._index=(this._index+1)%r},M?$8:F8)}_togglePlay(){this._playing=!this._playing}_seek(r){this._playing=!1,this._index=Number(r.target.value)}_frameLabel(){let r=this._radar?.frames[this._index];if(!r)return"";let M=new Date(r.time*1e3).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:this.hass?.config.time_zone});return this._index===(this._radar?.frames.length??0)-1?`${M} \xB7 latest`:M}render(){let r=this._radar?.frames.length??0;return l`
      <div class="wrap">
        <div class="map" role="img" aria-label="Rain radar map around home"></div>
        ${this._error?l`<p class="error">${this._error}</p>`:c}
      </div>
      <div class="controls">
        <button
          class="play"
          @click=${this._togglePlay}
          aria-label=${this._playing?"Pause radar loop":"Play radar loop"}
        >
          ${Z(this._playing?u5:n2,18)}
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
    `}static{this.styles=[S5(p9),Q,W`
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
    `]}};customElements.define("hp-radar-map",V0);var z8=1e4;function o1(a,t){return a?.attributes[t]}var L0=class extends z{static{this.properties={hass:{attribute:!1},config:{attribute:!1},hourly:{attribute:!1},nowcast:{attribute:!1},now:{attribute:!1},_cameraTick:{state:!0}}}constructor(){super(),this.hourly=[],this.now=new Date,this._cameraTick=0}connectedCallback(){super.connectedCallback(),this._cameraTimer=window.setInterval(()=>{document.visibilityState==="visible"&&(this._cameraTick+=1)},z8)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._cameraTimer)}_openWeather(){this.dispatchEvent(new CustomEvent("hp-navigate",{detail:"weather",bubbles:!0,composed:!0}))}async _toggleRoom(t){let r=q3(this.hass,t)?"turn_off":"turn_on";await this.hass.callService("light",r,{},{area_id:t.id})}async _toggleControl(t){let[r]=t.entity_id.split(".");if(r==="climate"){let M=o1(t,"hvac_modes")??[],o=t.state==="off"?M.find(A=>A==="heat")??M.find(A=>A!=="off"):"off";if(!o)return;await this.hass.callService("climate","set_hvac_mode",{hvac_mode:o},{entity_id:t.entity_id});return}await this.hass.callService("homeassistant","toggle",{},{entity_id:t.entity_id})}_state(t){return this.hass.formatEntityState?.(t)??t.state}_name(t){return o1(t,"friendly_name")??t.entity_id}_weatherCard(){let t=this.config.weather_entity?this.hass.states[this.config.weather_entity]:void 0,r=this.hass.config.time_zone,M=o1(t,"temperature"),o=o1(t,"apparent_temperature"),A=o1(t,"humidity"),s=o1(t,"wind_speed"),p=o1(t,"wind_speed_unit")??"km/h";return l`
      <section class="panel card weather">
        <div class="row">
          <h2 class="heading">Weather</h2>
          <span class="spacer"></span>
          <button class="link" @click=${this._openWeather}>Open ${Z(P7,16)}</button>
        </div>
        ${t?l`<div class="row now">
              <span class="cond">${Z(X1(t.state),54)}</span>
              <div>
                <p class="display big">${M??"\u2013"}<small> °C</small></p>
                <p class="muted small">
                  ${J1(t.state)}${o!==void 0?l` · feels like ${o}°`:c}
                </p>
              </div>
              <span class="spacer"></span>
              <p class="facts muted">
                Humidity <b>${A??"\u2013"} %</b><br />Wind <b>${s??"\u2013"} ${p}</b>
              </p>
            </div>`:l`<p class="empty">Choose a weather entity in the integration's settings.</p>`}
        ${this.nowcast?l`<p class="nowcast ${this.nowcast.raining_now?"wet":""}">${this.nowcast.summary}</p>`:c}
        <hp-radar-map compact .hass=${this.hass}></hp-radar-map>
        ${this.hourly.length?l`<div>
              <p class="label">Hourly forecast</p>
              <div class="hourly">
                ${this.hourly.slice(0,8).map(u=>l`<div>
                    <span class="muted">${U2(u.datetime,r)}</span>
                    ${Z(X1(u.condition),20)}
                    <b>${u.temperature!==void 0?Math.round(u.temperature):"\u2013"}°</b>
                    <span class="rain">${u.precipitation??0} mm</span>
                  </div>`)}
              </div>
            </div>`:c}
      </section>
    `}_liveCard(t){let r=$1(t.map(S=>S.temperature)),M=$1(t.map(S=>S.humidity)),A=this.config.heater_entities.map(S=>this.hass.states[S]).filter(S=>S!==void 0).filter(v2),s=t.filter(S=>S.temperature!==null),p=[...s].sort((S,b)=>(b.temperature??0)-(S.temperature??0))[0],u=[...s].sort((S,b)=>(S.temperature??0)-(b.temperature??0))[0],h=s.map(S=>({entityId:this.hass.areas[S.id]?.temperature_entity_id??"",name:S.name})),g=this.config.status_entities.map(S=>this.hass.states[S]).filter(S=>S!==void 0);return l`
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
            <g class="windows ${K3(this.hass)>0?"lit":""}"><rect x="258" y="212" width="18" height="14" rx="2"></rect><rect x="324" y="212" width="18" height="14" rx="2"></rect></g>
            <path class="ground" d="M120 270 H480"></path>
          </svg>
          <div class="ring top amber-ring">
            <div><p class="label">Lights</p><p class="display value amber">${K3(this.hass)} on</p></div>
          </div>
          <div class="ring left cyan-ring">
            <div>
              <p class="label">Indoor avg</p>
              <p class="display value cyan">${E1(r)}</p>
              ${M!==null?l`<p class="muted tiny">${Math.round(M)} % RH</p>`:c}
            </div>
          </div>
          <div class="ring right ${A.length?"hot-ring":"idle-ring"}">
            <div>
              <p class="label">Heating</p>
              <p class="display value ${A.length?"hot":""}">${A.length?"ON":"OFF"}</p>
              <p class="muted tiny">${A.length?A.map(S=>this._name(S)).join(" \xB7 "):"All heaters idle"}</p>
            </div>
          </div>
        </div>
        <div class="stats">
          ${p?l`<div class="tile"><p class="label">Warmest</p><p class="stat">${p.name} ${E1(p.temperature)}</p></div>`:c}
          ${u&&u!==p?l`<div class="tile"><p class="label">Coolest</p><p class="stat">${u.name} ${E1(u.temperature)}</p></div>`:c}
          ${g.map(S=>l`<div class="tile"><p class="label">${this._name(S)}</p><p class="stat">${this._state(S)}</p></div>`)}
        </div>
        <div class="tile chart">
          <p class="label bright">Temperature · 24 hours</p>
          <hp-temperature-chart .hass=${this.hass} .lines=${h} .outdoor=${this.config.outdoor_temperature_entity}></hp-temperature-chart>
        </div>
      </section>
    `}_doorCard(){let t=this.config.camera_entity?this.hass.states[this.config.camera_entity]:void 0,r=o1(t,"entity_picture"),M=this.config.doorbell_entity?this.hass.states[this.config.doorbell_entity]:void 0,o=this.config.motion_entity?this.hass.states[this.config.motion_entity]:void 0,A=s=>{if(!s)return"\u2013";let p=s.entity_id.startsWith("event.")?s.state:s.last_changed;return d2(p,this.now)};return!t&&!M?c:l`
      <section class="panel card">
        <div class="row"><h2 class="heading">Front door</h2><span class="spacer"></span><span class="label">${t?"Camera":""}</span></div>
        <div class="camera">
          ${r&&t?.state!=="unavailable"?l`<img src=${`${this.hass.hassUrl(r)}&t=${this._cameraTick}`} alt="Front door camera" />`:l`<span class="cam-empty">${Z(m5,36)}<span>Camera unavailable</span></span>`}
        </div>
        <div class="events">
          ${M?l`<div class="tile"><p class="label">Last ring</p><p class="stat">${A(M)}</p></div>`:c}
          ${o?l`<div class="tile"><p class="label">Motion</p><p class="stat">${A(o)}</p></div>`:c}
        </div>
      </section>
    `}_controlsCard(){let t=this.config.control_entities.map(r=>this.hass.states[r]).filter(r=>r!==void 0);return t.length===0?c:l`
      <section class="panel card">
        <h2 class="heading">Controls</h2>
        <div class="controls">
          ${t.map(r=>{let M=r.entity_id.startsWith("climate.")?r.state!=="off":r.state==="on",o=r.state==="unavailable",A=o1(r,"current_temperature");return l`<button
              class="control ${M?"on":""}"
              ?disabled=${o}
              aria-pressed=${M?"true":"false"}
              @click=${()=>this._toggleControl(r)}
            >
              <span class="cname">${this._name(r)}</span>
              <span class="badge">${o?"OFFLINE":M?"ON":"OFF"}</span>
              <span class="muted tiny">${A!==void 0?`Room ${A}\xB0`:this._state(r)}</span>
            </button>`})}
        </div>
      </section>
    `}_roomsCard(t){return l`
      <section class="panel card">
        <div class="row">
          <h2 class="heading">Rooms</h2>
          <span class="spacer"></span>
          <span class="label">Tap a room to switch its lights</span>
        </div>
        <div class="rooms">
          ${t.map(r=>{let M=q3(this.hass,r),o=r.temperature!==null&&r.temperature>=23,A=r.temperature!==null&&r.temperature<18;return l`<button
              class="room ${M?"lit":""}"
              ?disabled=${r.lights.length===0}
              aria-pressed=${M?"true":"false"}
              @click=${()=>this._toggleRoom(r)}
            >
              <span class="rtop"><b>${r.name}</b><span class="rl">${Z(M?v5:B2,18)}</span></span>
              <span class="display rtemp">${r.temperature!==null?l`${Z(c5,16)} ${r.temperature.toFixed(1)} °C`:"\u2014"}</span>
              <span class="muted small">${r.humidity!==null?l`${Z(h5,14)} ${Math.round(r.humidity)} %`:r.lights.length?`${r.lights.length} light${r.lights.length===1?"":"s"}`:""}</span>
              <span class="comfort ${o?"warm":A?"cold":""}">${r.temperature===null?M?"Lights on":"Lights off":o?"Warm":A?"Chilly":"Comfortable"}</span>
            </button>`})}
        </div>
      </section>
    `}_mediaCard(){let t=Object.values(this.hass.states).filter(r=>r!==void 0&&r.entity_id.startsWith("media_player.")&&(r.state==="playing"||r.state==="paused"));return t.length===0?c:l`
      <section class="panel card">
        <div class="row"><h2 class="heading">Now playing</h2></div>
        <div class="media">
          ${t.map(r=>{let M=o1(r,"entity_picture"),o=o1(r,"media_title")??"",A=o1(r,"media_series_title"),s=o1(r,"media_duration"),p=o1(r,"media_position"),u=s&&p!==void 0?Math.min(100,p/s*100):0;return l`<div class="now-playing">
              ${M?l`<img src=${this.hass.hassUrl(M)} alt="" />`:l`<div class="poster"></div>`}
              <div class="np-text">
                <p class="label amber">${r.state==="paused"?"Paused":"Playing"} · ${this._name(r)}</p>
                <p class="np-title">${A??o}</p>
                ${A?l`<p class="muted small">${o}</p>`:c}
                <div class="bar"><div style="width:${u}%"></div></div>
              </div>
            </div>`})}
        </div>
      </section>
    `}render(){let t=k5(this.hass);return l`
      <div class="top">
        ${this._weatherCard()} ${this._liveCard(t)}
        <div class="side">${this._doorCard()} ${this._controlsCard()}</div>
      </div>
      ${this._roomsCard(t)} ${this._mediaCard()}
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
    `]}};customElements.define("hp-overview",L0);var N8=3e3,v9=48,I8=4e3,e0=class extends z{constructor(){super();this._eventKey="";this.now=new Date,this._tick=0}static{this.properties={hass:{attribute:!1},config:{attribute:!1},now:{attribute:!1},_tick:{state:!0},_activity:{state:!0},_confirm:{state:!0}}}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>{document.visibilityState==="visible"&&(this._tick+=1)},N8)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer),window.clearTimeout(this._confirmTimer)}_eventIds(){return[this.config.doorbell_entity,this.config.motion_entity].filter(r=>!!r)}willUpdate(r){if(!r.has("hass")||!this.hass)return;let M=this._eventIds().map(o=>`${o}=${this.hass.states[o]?.state??""}`).join(",");M!==this._eventKey&&(this._eventKey=M,this._loadActivity())}async _loadActivity(){let r=this._eventIds();if(r.length===0){this._activity=[];return}let M=new Date(Date.now()-v9*36e5);try{let o=await this.hass.callWS({type:"logbook/get_events",start_time:M.toISOString(),entity_ids:r});this._activity=o.filter(A=>A.state!==void 0&&A.state!=="unavailable"&&A.state!=="unknown").map(A=>({kind:A.entity_id===this.config.doorbell_entity?"ring":"motion",when:new Date(A.when*1e3)})).sort((A,s)=>s.when.getTime()-A.when.getTime())}catch(o){console.warn("home-panel: activity",o),this._activity=[]}}_confirmThen(r,M){if(this._confirm!==r){this._confirm=r,window.clearTimeout(this._confirmTimer),this._confirmTimer=window.setTimeout(()=>{this._confirm=void 0},I8);return}this._confirm=void 0,M()}_call(r,M,o,A={}){this.hass.callService(r,M,A,{entity_id:o})}_volume(r){let M=y(r,"min")??0,o=y(r,"max")??100,A=y(r,"step")??1;return l`<label class="volume">
      <span class="row small">${Z(H4,16)} ${D(r)}<span class="spacer"></span><b>${r.state}</b></span>
      <input
        type="range"
        min=${M}
        max=${o}
        step=${A}
        .value=${r.state}
        ?disabled=${!U(r)}
        @change=${s=>this._call("number","set_value",r.entity_id,{value:Number(s.target.value)})}
      />
    </label>`}_camera(){let r=this.config.camera_entity?this.hass.states[this.config.camera_entity]:void 0;if(!r)return c;let M=y(r,"entity_picture"),o=this.hass.entities[r.entity_id]?.device_id,A=o?C2(this.hass,o):[],s=A.find(b=>y(b,"device_class")==="battery"),p=A.filter(b=>N(b.entity_id)==="switch"),u=A.filter(b=>N(b.entity_id)==="number"&&b.entity_id.includes("volume")),h=this.config.doorbell_entity?this.hass.states[this.config.doorbell_entity]:void 0,g=this.config.motion_entity?this.hass.states[this.config.motion_entity]:void 0,S=b=>b?d2(N(b.entity_id)==="event"?b.state:b.last_changed,this.now):"\u2013";return l`<section class="panel card camera-card">
      <div class="row">
        <h2 class="heading">${o?b1(this.hass,o):D(r)}</h2>
        <span class="spacer"></span>
        ${s?l`<span class="chip ${Number(s.state)<=20?"bad":""}">${Z(l5,14)} ${s.state}%</span>`:c}
      </div>
      <button class="camera" aria-label="Watch the live view" @click=${()=>l1(this,r.entity_id)}>
        ${M&&U(r)?l`<img src=${`${this.hass.hassUrl(M)}&t=${this._tick}`} alt="Front door camera snapshot" />
              <span class="live">${Z(n2,18)} Watch live</span>`:l`<span class="cam-empty">${Z(m5,40)}<span>Camera unavailable</span><span class="tiny">Re-authenticate the camera's integration if this persists.</span></span>`}
      </button>
      <div class="facts">
        <div class="tile"><p class="label">${Z(p5,14)} Last ring</p><p class="stat">${S(h)}</p></div>
        <div class="tile"><p class="label">${Z(f3,14)} Last motion</p><p class="stat">${S(g)}</p></div>
      </div>
      ${p.map(b=>{let T=b.state==="on";return l`<div class="item">
          <span class="grow">${D(b)}</span>
          <button class="btn ${T?"on":""}" ?disabled=${!U(b)} aria-pressed=${T?"true":"false"} @click=${()=>this._call("homeassistant","toggle",b.entity_id)}>
            ${T?"On":"Off"}
          </button>
        </div>`})}
      ${u.map(b=>this._volume(b))}
    </section>`}_activityCard(){let r=this.hass.config.time_zone,M=this._activity,o="";return l`<section class="panel card">
      <div class="row"><h2 class="heading">Activity</h2><span class="spacer"></span><span class="label">Last ${v9} hours</span></div>
      ${M?M.length===0?l`<p class="empty">No rings or motion.</p>`:l`<div class="list timeline">
              ${M.slice(0,40).map(A=>{let s=F1(A.when,this.now,r),p=s!==o?l`<p class="label day">${s}</p>`:c;return o=s,l`${p}<div class="item ${A.kind}">
                  <span class="dot">${Z(A.kind==="ring"?p5:f3,18)}</span>
                  <span class="grow">${A.kind==="ring"?"Doorbell rang":"Motion at the door"}</span>
                  <span class="muted small">${H1(A.when,r)}</span>
                </div>`})}
            </div>`:l`<p class="empty">Loading…</p>`}
    </section>`}_sirensCard(){let r=D3(this.hass,"siren").map(o=>this.hass.states[o]).filter(o=>o!==void 0);if(r.length===0)return c;let M=r.filter(o=>o.state==="on");return l`<section class="panel card">
      <div class="row">
        <h2 class="heading">Sirens</h2>
        <span class="spacer"></span>
        ${M.length?l`<button class="btn danger" @click=${()=>M.forEach(o=>this._call("siren","turn_off",o.entity_id))}>
              ${Z(R2,18)} Silence all
            </button>`:c}
      </div>
      <div class="list">
        ${r.map(o=>{let A=o.state==="on",s=`siren:${o.entity_id}`,p=this.hass.entities[o.entity_id]?.device_id,u=p?C2(this.hass,p).find(h=>N(h.entity_id)==="select"&&h.entity_id.includes("sound")):void 0;return l`<div class="item ${A?"sounding":""}">
            <span class=${A?"red":"muted"}>${Z(p5,22)}</span>
            <div class="grow">
              <p>${D(o)}</p>
              <p class="muted tiny">${U(o)?A?"Sounding":u?`Sound: ${u.state}`:"Quiet":"Offline"}</p>
            </div>
            ${A?l`<button class="btn danger" @click=${()=>this._call("siren","turn_off",o.entity_id)}>${Z(R2,18)} Stop</button>`:l`<button class="btn" ?disabled=${!U(o)} @click=${()=>this._confirmThen(s,()=>this._call("siren","turn_on",o.entity_id))}>
                  ${this._confirm===s?"Tap again to sound":"Test"}
                </button>`}
            <button class="btn round" aria-label="More options" @click=${()=>l1(this,o.entity_id)}>${Z(B1,18)}</button>
          </div>`})}
      </div>
    </section>`}_peopleCard(){let r=D3(this.hass,"person").map(o=>this.hass.states[o]).filter(o=>o!==void 0);if(r.length===0)return c;let M=r.filter(o=>o.state==="home").length;return l`<section class="panel card">
      <div class="row">
        <span class=${M?"green":"muted"}>${Z(j7,26)}</span>
        <h2 class="heading">People</h2>
        <span class="spacer"></span>
        <span class="muted small">${M?`${M} home`:"Nobody home"}</span>
      </div>
      <div class="people">
        ${r.map(o=>{let A=y(o,"entity_picture"),s=o.state==="home";return l`<div class="person ${s?"home":""}">
            ${A?l`<img src=${this.hass.hassUrl(A)} alt="" />`:l`<span class="avatar">${Z(s?f7:S7,28)}</span>`}
            <b>${D(o)}</b>
            <span class="muted tiny">${this.hass.formatEntityState?.(o)??o.state}</span>
          </div>`})}
      </div>
    </section>`}render(){return l`
      <div class="columns">
        ${this._camera()}
        <div class="stack">${this._peopleCard()} ${this._activityCard()}</div>
      </div>
      ${this._sirensCard()}
    `}static{this.styles=[Q,M1,W`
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
    `]}};customElements.define("hp-security-view",e0);var B5=20;function u9(a){let t=[];for(let r of Object.values(a.states)){if(!r||N(r.entity_id)!=="sensor"||y(r,"device_class")!=="battery")continue;let M=Number.parseFloat(r.state);if(!Number.isFinite(M))continue;let o=a.entities[r.entity_id]?.device_id;t.push({entity:r,name:o?b1(a,o):D(r),level:M})}return t.sort((r,M)=>r.level-M.level)}var W8=new Set(["update","button","event","scene","notify","image","tts","stt"]);function x9(a){let t=new Map;for(let M of Object.values(a.entities)){if(!M?.device_id||M.entity_category||M.hidden||W8.has(N(M.entity_id)))continue;let o=a.states[M.entity_id];if(!o)continue;let A=t.get(M.device_id)??{total:0,down:[]};A.total+=1,o.state==="unavailable"&&A.down.push(o.entity_id),t.set(M.device_id,A)}let r=[];for(let[M,o]of t)o.total>0&&o.down.length===o.total&&r.push({deviceId:M,name:b1(a,M),entities:o.down});return r.sort((M,o)=>M.name.localeCompare(o.name))}function c9(a){return Object.values(a.states).filter(t=>t!==void 0&&N(t.entity_id)==="update"&&t.state==="on").sort((t,r)=>D(t).localeCompare(D(r)))}var t0=class extends z{static{this.properties={hass:{attribute:!1},now:{attribute:!1}}}constructor(){super(),this.now=new Date}_sensor(t){return this.hass.states[t]}_updates(){let t=c9(this.hass);return l`<section class="panel card">
      <div class="row">
        <span class=${t.length?"amber":"green"}>${Z(I7,24)}</span>
        <h2 class="heading">Updates</h2>
        <span class="spacer"></span>
        <span class="chip ${t.length?"warm":"good"}">${t.length||"Up to date"}</span>
      </div>
      ${t.length===0?l`<p class="empty">Everything is up to date.</p>`:l`<div class="list">
            ${t.map(r=>l`<button class="item link" @click=${()=>l1(this,r.entity_id)}>
                <span class="grow ellipsis">${y(r,"title")||D(r)}</span>
                <span class="muted small">${y(r,"installed_version")??""} → <b class="amber">${y(r,"latest_version")??""}</b></span>
              </button>`)}
          </div>
          <p class="muted tiny">Tap an update to read its release notes and install it.</p>`}
    </section>`}_when(t){if(!U(t))return"\u2013";let r=new Date(t.state);if(!Number.isFinite(r.getTime()))return t.state;let M=this.hass.config.time_zone;return`${F1(r,this.now,M)} ${H1(r,M)}`}_backups(){let t=this._sensor("sensor.backup_last_successful_automatic_backup"),r=this._sensor("sensor.backup_next_scheduled_automatic_backup"),M=this._sensor("sensor.backup_last_successful_automatic_backup_size"),o=this._sensor("sensor.backup_backup_manager_state");if(!t&&!r)return c;let A=U(t)?new Date(t.state):null,s=!A||this.now.getTime()-A.getTime()>2*864e5,p=u=>u?this.hass.formatEntityState?.(u)??u.state:"\u2013";return l`<section class="panel card">
      <div class="row">
        <span class=${s?"red":"green"}>${Z(_7,24)}</span>
        <h2 class="heading">Backups</h2>
        <span class="spacer"></span>
        <span class="chip ${s?"bad":"good"}">${s?"Overdue":"OK"}</span>
      </div>
      <div class="facts">
        <div class="tile"><p class="label">Last backup</p><p class="stat">${A?d2(A.toISOString(),this.now):"Never"}</p></div>
        <div class="tile"><p class="label">Next</p><p class="stat">${this._when(r)}</p></div>
        <div class="tile"><p class="label">Size</p><p class="stat">${U(M)?`${Number(M.state).toFixed(0)} MiB`:"\u2013"}</p></div>
        <div class="tile"><p class="label">Status</p><p class="stat">${p(o)}</p></div>
      </div>
    </section>`}_network(){let t=Object.values(this.hass.states).find(A=>A!==void 0&&N(A.entity_id)==="binary_sensor"&&A.entity_id.includes("wan_status")),r=Object.values(this.hass.states).filter(A=>A!==void 0&&y(A,"device_class")==="data_rate"&&N(A.entity_id)==="sensor");if(!t&&r.length===0)return c;let M=t?.state==="on",o=A=>{let s=Number.parseFloat(A.state),p=y(A,"unit_of_measurement")??"",u={"B/s":1,"KiB/s":1024,"kB/s":1e3,"MiB/s":1024**2,"MB/s":1e3**2};return Number.isFinite(s)?s*(u[p]??1):0};return l`<section class="panel card">
      <div class="row">
        <span class=${M?"green":"red"}>${Z(q7,24)}</span>
        <h2 class="heading">Internet</h2>
        <span class="spacer"></span>
        ${t?l`<span class="chip ${M?"good":"bad"}">${M?"Connected":"Down"}</span>`:c}
      </div>
      <div class="facts">
        ${r.map(A=>l`<div class="tile">
            <p class="label">${D(A).replace(/^.*?(download|upload)/i,"$1")}</p>
            <p class="stat">${U(A)?p2(o(A)):"\u2013"}</p>
          </div>`)}
      </div>
    </section>`}_offline(){let t=x9(this.hass);return l`<section class="panel card">
      <div class="row">
        <span class=${t.length?"red":"green"}>${Z(t.length?c3:k7,24)}</span>
        <h2 class="heading">Devices</h2>
        <span class="spacer"></span>
        <span class="chip ${t.length?"bad":"good"}">${t.length?`${t.length} offline`:"All online"}</span>
      </div>
      ${t.length===0?l`<p class="empty">Every device is responding.</p>`:l`<div class="list">
            ${t.map(r=>l`<button class="item link" @click=${()=>r.entities[0]&&l1(this,r.entities[0])}>
                <span class="red">${Z(c3,18)}</span>
                <span class="grow ellipsis">${r.name}</span>
                <span class="muted tiny">${r.entities.length} entit${r.entities.length===1?"y":"ies"}</span>
              </button>`)}
          </div>`}
    </section>`}_batteries(){let t=u9(this.hass);if(t.length===0)return c;let r=t.filter(M=>M.level<=B5).length;return l`<section class="panel card">
      <div class="row">
        <span class=${r?"red":"green"}>${Z(r?b7:l5,24)}</span>
        <h2 class="heading">Batteries</h2>
        <span class="spacer"></span>
        <span class="chip ${r?"bad":"good"}">${r?`${r} low`:"All good"}</span>
      </div>
      <div class="list">
        ${t.map(M=>l`<div class="item">
            <div class="grow">
              <div class="row"><span class="grow ellipsis">${M.name}</span><b class=${M.level<=B5?"red":""}>${M.level}%</b></div>
              <div class="meter ${M.level<=B5?"bad":M.level<=40?"warm":""}"><div style="width:${M.level}%"></div></div>
            </div>
          </div>`)}
      </div>
    </section>`}render(){return l`
      <div class="columns">${this._updates()} ${this._backups()}</div>
      <div class="columns">${this._offline()} ${this._batteries()} ${this._network()}</div>
    `}static{this.styles=[Q,M1,W`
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
    `]}};customElements.define("hp-system-view",t0);function D1(a,t){return a?.attributes[t]}var r0=class extends z{static{this.properties={hass:{attribute:!1},config:{attribute:!1},hourly:{attribute:!1},daily:{attribute:!1},nowcast:{attribute:!1}}}constructor(){super(),this.hourly=[],this.daily=[]}_nowcastChart(t){let r=this.hass.config.time_zone,M=Math.max(1,...t.steps.map(o=>o.precipitation));return l`
      <div class="nowcast">
        ${t.steps.map((o,A)=>l`<div class="bar-col" title="${o.precipitation} mm">
            <div class="bar" style="height:${Math.max(2,o.precipitation/M*100)}%"></div>
            <span>${A%2===0?U2(o.time,r):""}</span>
          </div>`)}
      </div>
    `}_daily(){if(this.daily.length===0)return c;let t=this.daily.map(p=>p.templow??p.temperature??0),r=this.daily.map(p=>p.temperature??0),M=Math.min(...t),o=Math.max(...r),A=Math.max(1,o-M),s=this.hass.config.time_zone;return l`
      <section class="panel card">
        <h2 class="heading">Next 7 days</h2>
        <ul class="days">
          ${this.daily.slice(0,7).map((p,u)=>{let h=p.templow??p.temperature??0,g=p.temperature??h;return l`<li>
              <span class="day">${u===0?"Today":O5(p.datetime,s)}</span>
              <span class="dicon">${Z(X1(p.condition),22,J1(p.condition))}</span>
              <span class="low">${Math.round(h)}°</span>
              <span class="range">
                <span style="left:${(h-M)/A*100}%;right:${100-(g-M)/A*100}%"></span>
              </span>
              <span class="high">${Math.round(g)}°</span>
              <span class="pp">${p.precipitation?`${p.precipitation} mm`:""}</span>
            </li>`})}
        </ul>
      </section>
    `}render(){let t=this.config.weather_entity?this.hass.states[this.config.weather_entity]:void 0,r=this.hass.config.time_zone,M=D1(t,"wind_bearing");return l`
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
            ${t?l`<div class="row">
                    <span class="cond">${Z(X1(t.state),60)}</span>
                    <div>
                      <p class="display big">${D1(t,"temperature")??"\u2013"}<small> °C</small></p>
                      <p class="muted">${J1(t.state)}</p>
                    </div>
                  </div>
                  <div class="facts">
                    <div class="tile"><p class="label">Humidity</p><p class="stat">${D1(t,"humidity")??"\u2013"} %</p></div>
                    <div class="tile">
                      <p class="label">Wind</p>
                      <p class="stat">${Z(E2,16)} ${D1(t,"wind_speed")??"\u2013"} ${D1(t,"wind_speed_unit")??""}${M!==void 0?` ${z4(M)}`:""}</p>
                    </div>
                    <div class="tile"><p class="label">Pressure</p><p class="stat">${D1(t,"pressure")??"\u2013"} ${D1(t,"pressure_unit")??""}</p></div>
                    <div class="tile"><p class="label">Dew point</p><p class="stat">${D1(t,"dew_point")??"\u2013"}°</p></div>
                  </div>`:l`<p class="empty">Choose a weather entity in the integration's settings.</p>`}
          </section>
          <section class="panel card">
            <div class="row"><h2 class="heading">Rain · next 3 hours</h2>${Z(L4,18)}</div>
            ${this.nowcast?l`<p class="summary ${this.nowcast.raining_now?"wet":""}">${this.nowcast.summary}</p>
                  ${this._nowcastChart(this.nowcast)}`:l`<p class="empty">Loading the rain forecast…</p>`}
          </section>
        </div>
      </div>
      ${this.hourly.length?l`<section class="panel card">
            <h2 class="heading">Next 24 hours</h2>
            <div class="hours">
              ${this.hourly.slice(0,24).map(o=>l`<div>
                  <span class="muted">${U2(o.datetime,r)}</span>
                  ${Z(X1(o.condition),22)}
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
    `]}};customElements.define("hp-weather-view",r0);var f9=[{id:"overview",label:"Overview",icon:C4},{id:"lighting",label:"Lighting",icon:F7},{id:"climate",label:"Climate",icon:X7},{id:"appliances",label:"Appliances",icon:V4},{id:"security",label:"Security",icon:Y7},{id:"media",label:"Media",icon:W7},{id:"calendar",label:"Calendar",icon:T2},{id:"weather",label:"Weather",icon:a4},{id:"system",label:"System",icon:T7,admin:!0}],h9="home-panel:page";function Z9(a){return f9.some(t=>t.id===a)}var U8=15e3,G8=10*6e4,i0=class extends z{constructor(){super();this._unsubs=[];this._started=!1;this.narrow=!1;let r=window.localStorage.getItem(h9);this._page=Z9(r)?r:"overview",this._hourly=[],this._daily=[],this._now=new Date,E4()}static{this.properties={hass:{attribute:!1},narrow:{type:Boolean},_page:{state:!0},_config:{state:!0},_configError:{state:!0},_hourly:{state:!0},_daily:{state:!0},_nowcast:{state:!0},_now:{state:!0}}}connectedCallback(){super.connectedCallback(),this._clock=window.setInterval(()=>{this._now=new Date},U8),this._started&&this._start()}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._clock),this._stop()}willUpdate(r){r.has("hass")&&this.hass&&!this._started&&(this._started=!0,this._start())}updated(r){(r.has("_page")||r.has("narrow"))&&this.renderRoot.querySelector(".tabs .active")?.scrollIntoView({inline:"center",block:"nearest"})}_start(){this._loadConfig(),this._loadNowcast(),window.clearInterval(this._nowcastTimer),this._nowcastTimer=window.setInterval(()=>{this._loadNowcast()},G8)}_stop(){window.clearInterval(this._nowcastTimer);for(let r of this._unsubs)r.then(M=>M()).catch(()=>{});this._unsubs=[]}async _loadConfig(){if(this.hass)try{this._config=await this.hass.callWS({type:"home_panel/config"}),this._configError=void 0,this._subscribeForecasts()}catch(r){this._configError="Home Panel isn't set up. Add the Home Panel integration in Settings.",console.warn("home-panel: config",r)}}_subscribeForecasts(){let r=this.hass,M=this._config?.weather_entity;if(!(!r||!M))for(let o of["hourly","daily"])this._unsubs.push(r.connection.subscribeMessage(A=>{let s=A.forecast??[];o==="hourly"?this._hourly=s:this._daily=s},{type:"weather/subscribe_forecast",entity_id:M,forecast_type:o}).catch(A=>(console.warn(`home-panel: ${o} forecast`,A),()=>{})))}async _loadNowcast(){if(this.hass)try{this._nowcast=await this.hass.callWS({type:"home_panel/nowcast"})}catch(r){console.warn("home-panel: nowcast",r)}}_pages(){let r=this.hass?.user?.is_admin===!0;return f9.filter(M=>!M.admin||r)}_go(r){this._page=r,window.localStorage.setItem(h9,r),this.renderRoot.querySelector("main")?.scrollTo({top:0})}_onNavigate(r){Z9(r.detail)&&this._go(r.detail)}_toggleMenu(){this.dispatchEvent(new Event("hass-toggle-menu",{bubbles:!0,composed:!0}))}_unavailableCount(){if(!this.hass)return 0;let r=[...this._config?.heater_entities??[],...this._config?.control_entities??[],...this._config?.status_entities??[]];return new Set(r).size===0?0:[...new Set(r)].filter(M=>{let o=this.hass?.states[M]?.state;return o===void 0||o==="unavailable"}).length}_header(){let r=this.hass;if(!r)return c;let M=r.config.time_zone,o=this._config?.weather_entity?r.states[this._config.weather_entity]:void 0,A=r.user?.name?.split(" ")[0];return l`
      <header class="panel header">
        ${this.narrow?l`<button class="icon-btn" @click=${this._toggleMenu} aria-label="Open Home Assistant menu">${Z(z7)}</button>`:c}
        <span class="brand display">${this.narrow?H1(this._now,M):"HOME"}</span>
        <span class="muted greet">${D4(this._now,M)}${A?`, ${A}`:""}</span>
        <span class="spacer"></span>
        ${o?l`<span class="fact"><span class="label">Outside</span> ${o.attributes.temperature} °C · ${J1(o.state)}</span>
              <span class="fact wide"><span class="label">Humidity</span> ${o.attributes.humidity} %</span>
              <span class="fact wide"><span class="label">Wind</span> ${o.attributes.wind_speed} ${o.attributes.wind_speed_unit}</span>`:c}
      </header>
    `}_nav(){let r=this.hass?.config.time_zone,M=this._unavailableCount();return l`
      <nav class="panel nav" aria-label="Home Panel pages">
        <div class="logo">${Z(E7,40)}</div>
        ${this._pages().map(o=>l`<button
            class="nav-btn ${this._page===o.id?"active":""}"
            aria-current=${this._page===o.id?"page":"false"}
            @click=${()=>this._go(o.id)}
          >
            ${Z(o.icon,20)}<span>${o.label}</span>
          </button>`)}
        <span class="spacer"></span>
        <div class="clock">
          <p class="display time">${H1(this._now,r)}</p>
          <p class="muted date">${$4(this._now,r)}</p>
        </div>
        <div class="status">
          <span><b class="ok">●</b> Home Assistant connected</span>
          ${M?l`<span><b class="warn">●</b> ${M} panel device${M===1?"":"s"} offline</span>`:l`<span><b class="ok">●</b> All panel devices online</span>`}
        </div>
      </nav>
    `}_view(r){let M=this.hass;if(!M)return c;switch(this._pages().some(A=>A.id===this._page)?this._page:"overview"){case"lighting":return l`<hp-lighting-view .hass=${M}></hp-lighting-view>`;case"climate":return l`<hp-climate-view .hass=${M} .config=${r} .now=${this._now}></hp-climate-view>`;case"appliances":return l`<hp-appliances-view .hass=${M} .config=${r} .now=${this._now}></hp-appliances-view>`;case"security":return l`<hp-security-view .hass=${M} .config=${r} .now=${this._now}></hp-security-view>`;case"media":return l`<hp-media-view .hass=${M} .config=${r} .now=${this._now}></hp-media-view>`;case"calendar":return l`<hp-calendar-view .hass=${M} .config=${r} .now=${this._now}></hp-calendar-view>`;case"system":return l`<hp-system-view .hass=${M} .now=${this._now}></hp-system-view>`;case"weather":return l`<hp-weather-view
          .hass=${M}
          .config=${r}
          .hourly=${this._hourly}
          .daily=${this._daily}
          .nowcast=${this._nowcast}
        ></hp-weather-view>`;default:return l`<hp-overview
          .hass=${M}
          .config=${r}
          .hourly=${this._hourly}
          .nowcast=${this._nowcast}
          .now=${this._now}
          @hp-navigate=${this._onNavigate}
        ></hp-overview>`}}render(){if(!this.hass)return c;let r=this._configError?l`<section class="panel notice">${this._configError}</section>`:this._config?this._view(this._config):l`<section class="panel notice">Loading…</section>`;return l`
      <div class="layout ${this.narrow?"narrow":""}">
        ${this.narrow?c:this._nav()}
        <main>
          ${this._header()}
          ${this.narrow?l`<div class="tabs" role="tablist">
                ${this._pages().map(M=>l`<button
                    role="tab"
                    aria-selected=${this._page===M.id?"true":"false"}
                    class=${this._page===M.id?"active":""}
                    @click=${()=>this._go(M.id)}
                  >
                    ${Z(M.icon,18)} ${M.label}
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
    `]}};customElements.define("home-panel",i0);export{i0 as HomePanel};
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
