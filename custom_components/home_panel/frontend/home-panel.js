var o9=Object.create;var Z0=Object.defineProperty;var a9=Object.getOwnPropertyDescriptor;var n9=Object.getOwnPropertyNames;var A9=Object.getPrototypeOf,d9=Object.prototype.hasOwnProperty;var p9=(a,r)=>()=>{try{return r||a((r={exports:{}}).exports,r),r.exports}catch(M){throw r=0,M}};var l9=(a,r,M,o)=>{if(r&&typeof r=="object"||typeof r=="function")for(let n of n9(r))!d9.call(a,n)&&n!==M&&Z0(a,n,{get:()=>r[n],enumerable:!(o=a9(r,n))||o.enumerable});return a};var s9=(a,r,M)=>(M=a!=null?o9(A9(a)):{},l9(r||!a||!a.__esModule?Z0(M,"default",{value:a,enumerable:!0}):M,a));var Z7=p9((J2,h7)=>{(function(a,r){typeof J2=="object"&&typeof h7<"u"?r(J2):typeof define=="function"&&define.amd?define(["exports"],r):(a=typeof globalThis<"u"?globalThis:a||self,r(a.leaflet={}))})(J2,(function(a){"use strict";var r="1.9.4";function M(C){var H,V,e,t;for(V=1,e=arguments.length;V<e;V++){t=arguments[V];for(H in t)C[H]=t[H]}return C}var o=Object.create||(function(){function C(){}return function(H){return C.prototype=H,new C}})();function n(C,H){var V=Array.prototype.slice;if(C.bind)return C.bind.apply(C,V.call(arguments,1));var e=V.call(arguments,2);return function(){return C.apply(H,e.length?e.concat(V.call(arguments)):arguments)}}var l=0;function s(C){return"_leaflet_id"in C||(C._leaflet_id=++l),C._leaflet_id}function c(C,H,V){var e,t,i,A;return A=function(){e=!1,t&&(i.apply(V,t),t=!1)},i=function(){e?t=arguments:(C.apply(V,arguments),setTimeout(A,H),e=!0)},i}function x(C,H,V){var e=H[1],t=H[0],i=e-t;return C===e&&V?C:((C-t)%i+i)%i+t}function S(){return!1}function _(C,H){if(H===!1)return C;var V=Math.pow(10,H===void 0?6:H);return Math.round(C*V)/V}function h(C){return C.trim?C.trim():C.replace(/^\s+|\s+$/g,"")}function D(C){return h(C).split(/\s+/)}function B(C,H){Object.prototype.hasOwnProperty.call(C,"options")||(C.options=C.options?o(C.options):{});for(var V in H)C.options[V]=H[V];return C.options}function y1(C,H,V){var e=[];for(var t in C)e.push(encodeURIComponent(V?t.toUpperCase():t)+"="+encodeURIComponent(C[t]));return(!H||H.indexOf("?")===-1?"?":"&")+e.join("&")}var R7=/\{ *([\w_ -]+) *\}/g;function i3(C,H){return C.replace(R7,function(V,e){var t=H[e];if(t===void 0)throw new Error("No value provided for variable "+V);return typeof t=="function"&&(t=t(H)),t})}var i1=Array.isArray||function(C){return Object.prototype.toString.call(C)==="[object Array]"};function H5(C,H){for(var V=0;V<C.length;V++)if(C[V]===H)return V;return-1}var g2="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function V5(C){return window["webkit"+C]||window["moz"+C]||window["ms"+C]}var o3=0;function a3(C){var H=+new Date,V=Math.max(0,16-(H-o3));return o3=H+V,window.setTimeout(C,V)}var L5=window.requestAnimationFrame||V5("RequestAnimationFrame")||a3,n3=window.cancelAnimationFrame||V5("CancelAnimationFrame")||V5("CancelRequestAnimationFrame")||function(C){window.clearTimeout(C)};function Y(C,H,V){if(V&&L5===a3)C.call(H);else return L5.call(window,n(C,H))}function e1(C){C&&n3.call(window,C)}var F7={__proto__:null,extend:M,create:o,bind:n,get lastId(){return l},stamp:s,throttle:c,wrapNum:x,falseFn:S,formatNum:_,trim:h,splitWords:D,setOptions:B,getParamString:y1,template:i3,isArray:i1,indexOf:H5,emptyImageUrl:g2,requestFn:L5,cancelFn:n3,requestAnimFrame:Y,cancelAnimFrame:e1};function s1(){}s1.extend=function(C){var H=function(){B(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},V=H.__super__=this.prototype,e=o(V);e.constructor=H,H.prototype=e;for(var t in this)Object.prototype.hasOwnProperty.call(this,t)&&t!=="prototype"&&t!=="__super__"&&(H[t]=this[t]);return C.statics&&M(H,C.statics),C.includes&&(E7(C.includes),M.apply(null,[e].concat(C.includes))),M(e,C),delete e.statics,delete e.includes,e.options&&(e.options=V.options?o(V.options):{},M(e.options,C.options)),e._initHooks=[],e.callInitHooks=function(){if(!this._initHooksCalled){V.callInitHooks&&V.callInitHooks.call(this),this._initHooksCalled=!0;for(var i=0,A=e._initHooks.length;i<A;i++)e._initHooks[i].call(this)}},H},s1.include=function(C){var H=this.prototype.options;return M(this.prototype,C),C.options&&(this.prototype.options=H,this.mergeOptions(C.options)),this},s1.mergeOptions=function(C){return M(this.prototype.options,C),this},s1.addInitHook=function(C){var H=Array.prototype.slice.call(arguments,1),V=typeof C=="function"?C:function(){this[C].apply(this,H)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(V),this};function E7(C){if(!(typeof L>"u"||!L||!L.Mixin)){C=i1(C)?C:[C];for(var H=0;H<C.length;H++)C[H]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var V1={on:function(C,H,V){if(typeof C=="object")for(var e in C)this._on(e,C[e],H);else{C=D(C);for(var t=0,i=C.length;t<i;t++)this._on(C[t],H,V)}return this},off:function(C,H,V){if(!arguments.length)delete this._events;else if(typeof C=="object")for(var e in C)this._off(e,C[e],H);else{C=D(C);for(var t=arguments.length===1,i=0,A=C.length;i<A;i++)t?this._off(C[i]):this._off(C[i],H,V)}return this},_on:function(C,H,V,e){if(typeof H!="function"){console.warn("wrong listener type: "+typeof H);return}if(this._listens(C,H,V)===!1){V===this&&(V=void 0);var t={fn:H,ctx:V};e&&(t.once=!0),this._events=this._events||{},this._events[C]=this._events[C]||[],this._events[C].push(t)}},_off:function(C,H,V){var e,t,i;if(this._events&&(e=this._events[C],!!e)){if(arguments.length===1){if(this._firingCount)for(t=0,i=e.length;t<i;t++)e[t].fn=S;delete this._events[C];return}if(typeof H!="function"){console.warn("wrong listener type: "+typeof H);return}var A=this._listens(C,H,V);if(A!==!1){var d=e[A];this._firingCount&&(d.fn=S,this._events[C]=e=e.slice()),e.splice(A,1)}}},fire:function(C,H,V){if(!this.listens(C,V))return this;var e=M({},H,{type:C,target:this,sourceTarget:H&&H.sourceTarget||this});if(this._events){var t=this._events[C];if(t){this._firingCount=this._firingCount+1||1;for(var i=0,A=t.length;i<A;i++){var d=t[i],p=d.fn;d.once&&this.off(C,p,d.ctx),p.call(d.ctx||this,e)}this._firingCount--}}return V&&this._propagateEvent(e),this},listens:function(C,H,V,e){typeof C!="string"&&console.warn('"string" type argument expected');var t=H;typeof H!="function"&&(e=!!H,t=void 0,V=void 0);var i=this._events&&this._events[C];if(i&&i.length&&this._listens(C,t,V)!==!1)return!0;if(e){for(var A in this._eventParents)if(this._eventParents[A].listens(C,H,V,e))return!0}return!1},_listens:function(C,H,V){if(!this._events)return!1;var e=this._events[C]||[];if(!H)return!!e.length;V===this&&(V=void 0);for(var t=0,i=e.length;t<i;t++)if(e[t].fn===H&&e[t].ctx===V)return t;return!1},once:function(C,H,V){if(typeof C=="object")for(var e in C)this._on(e,C[e],H,!0);else{C=D(C);for(var t=0,i=C.length;t<i;t++)this._on(C[t],H,V,!0)}return this},addEventParent:function(C){return this._eventParents=this._eventParents||{},this._eventParents[s(C)]=C,this},removeEventParent:function(C){return this._eventParents&&delete this._eventParents[s(C)],this},_propagateEvent:function(C){for(var H in this._eventParents)this._eventParents[H].fire(C.type,M({layer:C.target,propagatedFrom:C.target},C),!0)}};V1.addEventListener=V1.on,V1.removeEventListener=V1.clearAllEventListeners=V1.off,V1.addOneTimeEventListener=V1.once,V1.fireEvent=V1.fire,V1.hasEventListeners=V1.listens;var X1=s1.extend(V1);function y(C,H,V){this.x=V?Math.round(C):C,this.y=V?Math.round(H):H}var A3=Math.trunc||function(C){return C>0?Math.floor(C):Math.ceil(C)};y.prototype={clone:function(){return new y(this.x,this.y)},add:function(C){return this.clone()._add(O(C))},_add:function(C){return this.x+=C.x,this.y+=C.y,this},subtract:function(C){return this.clone()._subtract(O(C))},_subtract:function(C){return this.x-=C.x,this.y-=C.y,this},divideBy:function(C){return this.clone()._divideBy(C)},_divideBy:function(C){return this.x/=C,this.y/=C,this},multiplyBy:function(C){return this.clone()._multiplyBy(C)},_multiplyBy:function(C){return this.x*=C,this.y*=C,this},scaleBy:function(C){return new y(this.x*C.x,this.y*C.y)},unscaleBy:function(C){return new y(this.x/C.x,this.y/C.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=A3(this.x),this.y=A3(this.y),this},distanceTo:function(C){C=O(C);var H=C.x-this.x,V=C.y-this.y;return Math.sqrt(H*H+V*V)},equals:function(C){return C=O(C),C.x===this.x&&C.y===this.y},contains:function(C){return C=O(C),Math.abs(C.x)<=Math.abs(this.x)&&Math.abs(C.y)<=Math.abs(this.y)},toString:function(){return"Point("+_(this.x)+", "+_(this.y)+")"}};function O(C,H,V){return C instanceof y?C:i1(C)?new y(C[0],C[1]):C==null?C:typeof C=="object"&&"x"in C&&"y"in C?new y(C.x,C.y):new y(C,H,V)}function z(C,H){if(C)for(var V=H?[C,H]:C,e=0,t=V.length;e<t;e++)this.extend(V[e])}z.prototype={extend:function(C){var H,V;if(!C)return this;if(C instanceof y||typeof C[0]=="number"||"x"in C)H=V=O(C);else if(C=J(C),H=C.min,V=C.max,!H||!V)return this;return!this.min&&!this.max?(this.min=H.clone(),this.max=V.clone()):(this.min.x=Math.min(H.x,this.min.x),this.max.x=Math.max(V.x,this.max.x),this.min.y=Math.min(H.y,this.min.y),this.max.y=Math.max(V.y,this.max.y)),this},getCenter:function(C){return O((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,C)},getBottomLeft:function(){return O(this.min.x,this.max.y)},getTopRight:function(){return O(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(C){var H,V;return typeof C[0]=="number"||C instanceof y?C=O(C):C=J(C),C instanceof z?(H=C.min,V=C.max):H=V=C,H.x>=this.min.x&&V.x<=this.max.x&&H.y>=this.min.y&&V.y<=this.max.y},intersects:function(C){C=J(C);var H=this.min,V=this.max,e=C.min,t=C.max,i=t.x>=H.x&&e.x<=V.x,A=t.y>=H.y&&e.y<=V.y;return i&&A},overlaps:function(C){C=J(C);var H=this.min,V=this.max,e=C.min,t=C.max,i=t.x>H.x&&e.x<V.x,A=t.y>H.y&&e.y<V.y;return i&&A},isValid:function(){return!!(this.min&&this.max)},pad:function(C){var H=this.min,V=this.max,e=Math.abs(H.x-V.x)*C,t=Math.abs(H.y-V.y)*C;return J(O(H.x-e,H.y-t),O(V.x+e,V.y+t))},equals:function(C){return C?(C=J(C),this.min.equals(C.getTopLeft())&&this.max.equals(C.getBottomRight())):!1}};function J(C,H){return!C||C instanceof z?C:new z(C,H)}function X(C,H){if(C)for(var V=H?[C,H]:C,e=0,t=V.length;e<t;e++)this.extend(V[e])}X.prototype={extend:function(C){var H=this._southWest,V=this._northEast,e,t;if(C instanceof F)e=C,t=C;else if(C instanceof X){if(e=C._southWest,t=C._northEast,!e||!t)return this}else return C?this.extend(P(C)||$(C)):this;return!H&&!V?(this._southWest=new F(e.lat,e.lng),this._northEast=new F(t.lat,t.lng)):(H.lat=Math.min(e.lat,H.lat),H.lng=Math.min(e.lng,H.lng),V.lat=Math.max(t.lat,V.lat),V.lng=Math.max(t.lng,V.lng)),this},pad:function(C){var H=this._southWest,V=this._northEast,e=Math.abs(H.lat-V.lat)*C,t=Math.abs(H.lng-V.lng)*C;return new X(new F(H.lat-e,H.lng-t),new F(V.lat+e,V.lng+t))},getCenter:function(){return new F((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new F(this.getNorth(),this.getWest())},getSouthEast:function(){return new F(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(C){typeof C[0]=="number"||C instanceof F||"lat"in C?C=P(C):C=$(C);var H=this._southWest,V=this._northEast,e,t;return C instanceof X?(e=C.getSouthWest(),t=C.getNorthEast()):e=t=C,e.lat>=H.lat&&t.lat<=V.lat&&e.lng>=H.lng&&t.lng<=V.lng},intersects:function(C){C=$(C);var H=this._southWest,V=this._northEast,e=C.getSouthWest(),t=C.getNorthEast(),i=t.lat>=H.lat&&e.lat<=V.lat,A=t.lng>=H.lng&&e.lng<=V.lng;return i&&A},overlaps:function(C){C=$(C);var H=this._southWest,V=this._northEast,e=C.getSouthWest(),t=C.getNorthEast(),i=t.lat>H.lat&&e.lat<V.lat,A=t.lng>H.lng&&e.lng<V.lng;return i&&A},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(C,H){return C?(C=$(C),this._southWest.equals(C.getSouthWest(),H)&&this._northEast.equals(C.getNorthEast(),H)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function $(C,H){return C instanceof X?C:new X(C,H)}function F(C,H,V){if(isNaN(C)||isNaN(H))throw new Error("Invalid LatLng object: ("+C+", "+H+")");this.lat=+C,this.lng=+H,V!==void 0&&(this.alt=+V)}F.prototype={equals:function(C,H){if(!C)return!1;C=P(C);var V=Math.max(Math.abs(this.lat-C.lat),Math.abs(this.lng-C.lng));return V<=(H===void 0?1e-9:H)},toString:function(C){return"LatLng("+_(this.lat,C)+", "+_(this.lng,C)+")"},distanceTo:function(C){return S1.distance(this,P(C))},wrap:function(){return S1.wrapLatLng(this)},toBounds:function(C){var H=180*C/40075017,V=H/Math.cos(Math.PI/180*this.lat);return $([this.lat-H,this.lng-V],[this.lat+H,this.lng+V])},clone:function(){return new F(this.lat,this.lng,this.alt)}};function P(C,H,V){return C instanceof F?C:i1(C)&&typeof C[0]!="object"?C.length===3?new F(C[0],C[1],C[2]):C.length===2?new F(C[0],C[1]):null:C==null?C:typeof C=="object"&&"lat"in C?new F(C.lat,"lng"in C?C.lng:C.lon,C.alt):H===void 0?null:new F(C,H,V)}var m1={latLngToPoint:function(C,H){var V=this.projection.project(C),e=this.scale(H);return this.transformation._transform(V,e)},pointToLatLng:function(C,H){var V=this.scale(H),e=this.transformation.untransform(C,V);return this.projection.unproject(e)},project:function(C){return this.projection.project(C)},unproject:function(C){return this.projection.unproject(C)},scale:function(C){return 256*Math.pow(2,C)},zoom:function(C){return Math.log(C/256)/Math.LN2},getProjectedBounds:function(C){if(this.infinite)return null;var H=this.projection.bounds,V=this.scale(C),e=this.transformation.transform(H.min,V),t=this.transformation.transform(H.max,V);return new z(e,t)},infinite:!1,wrapLatLng:function(C){var H=this.wrapLng?x(C.lng,this.wrapLng,!0):C.lng,V=this.wrapLat?x(C.lat,this.wrapLat,!0):C.lat,e=C.alt;return new F(V,H,e)},wrapLatLngBounds:function(C){var H=C.getCenter(),V=this.wrapLatLng(H),e=H.lat-V.lat,t=H.lng-V.lng;if(e===0&&t===0)return C;var i=C.getSouthWest(),A=C.getNorthEast(),d=new F(i.lat-e,i.lng-t),p=new F(A.lat-e,A.lng-t);return new X(d,p)}},S1=M({},m1,{wrapLng:[-180,180],R:6371e3,distance:function(C,H){var V=Math.PI/180,e=C.lat*V,t=H.lat*V,i=Math.sin((H.lat-C.lat)*V/2),A=Math.sin((H.lng-C.lng)*V/2),d=i*i+Math.cos(e)*Math.cos(t)*A*A,p=2*Math.atan2(Math.sqrt(d),Math.sqrt(1-d));return this.R*p}}),d3=6378137,e5={R:d3,MAX_LATITUDE:85.0511287798,project:function(C){var H=Math.PI/180,V=this.MAX_LATITUDE,e=Math.max(Math.min(V,C.lat),-V),t=Math.sin(e*H);return new y(this.R*C.lng*H,this.R*Math.log((1+t)/(1-t))/2)},unproject:function(C){var H=180/Math.PI;return new F((2*Math.atan(Math.exp(C.y/this.R))-Math.PI/2)*H,C.x*H/this.R)},bounds:(function(){var C=d3*Math.PI;return new z([-C,-C],[C,C])})()};function t5(C,H,V,e){if(i1(C)){this._a=C[0],this._b=C[1],this._c=C[2],this._d=C[3];return}this._a=C,this._b=H,this._c=V,this._d=e}t5.prototype={transform:function(C,H){return this._transform(C.clone(),H)},_transform:function(C,H){return H=H||1,C.x=H*(this._a*C.x+this._b),C.y=H*(this._c*C.y+this._d),C},untransform:function(C,H){return H=H||1,new y((C.x/H-this._b)/this._a,(C.y/H-this._d)/this._c)}};function C2(C,H,V,e){return new t5(C,H,V,e)}var r5=M({},S1,{code:"EPSG:3857",projection:e5,transformation:(function(){var C=.5/(Math.PI*e5.R);return C2(C,.5,-C,.5)})()}),D7=M({},r5,{code:"EPSG:900913"});function p3(C){return document.createElementNS("http://www.w3.org/2000/svg",C)}function l3(C,H){var V="",e,t,i,A,d,p;for(e=0,i=C.length;e<i;e++){for(d=C[e],t=0,A=d.length;t<A;t++)p=d[t],V+=(t?"L":"M")+p.x+" "+p.y;V+=H?Z.svg?"z":"x":""}return V||"M0 0"}var M5=document.documentElement.style,_2="ActiveXObject"in window,z7=_2&&!document.addEventListener,s3="msLaunchUri"in navigator&&!("documentMode"in document),i5=n1("webkit"),m3=n1("android"),v3=n1("android 2")||n1("android 3"),I7=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),N7=m3&&n1("Google")&&I7<537&&!("AudioNode"in window),o5=!!window.opera,x3=!s3&&n1("chrome"),u3=n1("gecko")&&!i5&&!o5&&!_2,W7=!x3&&n1("safari"),c3=n1("phantom"),h3="OTransition"in M5,$7=navigator.platform.indexOf("Win")===0,Z3=_2&&"transition"in M5,a5="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!v3,S3="MozPerspective"in M5,U7=!window.L_DISABLE_3D&&(Z3||a5||S3)&&!h3&&!c3,H2=typeof orientation<"u"||n1("mobile"),G7=H2&&i5,Q7=H2&&a5,f3=!window.PointerEvent&&window.MSPointerEvent,g3=!!(window.PointerEvent||f3),_3="ontouchstart"in window||!!window.TouchEvent,K7=!window.L_NO_TOUCH&&(_3||g3),q7=H2&&o5,j7=H2&&u3,Y7=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,J7=(function(){var C=!1;try{var H=Object.defineProperty({},"passive",{get:function(){C=!0}});window.addEventListener("testPassiveEventSupport",S,H),window.removeEventListener("testPassiveEventSupport",S,H)}catch{}return C})(),X7=(function(){return!!document.createElement("canvas").getContext})(),n5=!!(document.createElementNS&&p3("svg").createSVGRect),C4=!!n5&&(function(){var C=document.createElement("div");return C.innerHTML="<svg/>",(C.firstChild&&C.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"})(),H4=!n5&&(function(){try{var C=document.createElement("div");C.innerHTML='<v:shape adj="1"/>';var H=C.firstChild;return H.style.behavior="url(#default#VML)",H&&typeof H.adj=="object"}catch{return!1}})(),V4=navigator.platform.indexOf("Mac")===0,L4=navigator.platform.indexOf("Linux")===0;function n1(C){return navigator.userAgent.toLowerCase().indexOf(C)>=0}var Z={ie:_2,ielt9:z7,edge:s3,webkit:i5,android:m3,android23:v3,androidStock:N7,opera:o5,chrome:x3,gecko:u3,safari:W7,phantom:c3,opera12:h3,win:$7,ie3d:Z3,webkit3d:a5,gecko3d:S3,any3d:U7,mobile:H2,mobileWebkit:G7,mobileWebkit3d:Q7,msPointer:f3,pointer:g3,touch:K7,touchNative:_3,mobileOpera:q7,mobileGecko:j7,retina:Y7,passiveEvents:J7,canvas:X7,svg:n5,vml:H4,inlineSvg:C4,mac:V4,linux:L4},O3=Z.msPointer?"MSPointerDown":"pointerdown",y3=Z.msPointer?"MSPointerMove":"pointermove",w3=Z.msPointer?"MSPointerUp":"pointerup",b3=Z.msPointer?"MSPointerCancel":"pointercancel",A5={touchstart:O3,touchmove:y3,touchend:w3,touchcancel:b3},k3={touchstart:o4,touchmove:O2,touchend:O2,touchcancel:O2},N1={},P3=!1;function e4(C,H,V){return H==="touchstart"&&i4(),k3[H]?(V=k3[H].bind(this,V),C.addEventListener(A5[H],V,!1),V):(console.warn("wrong event specified:",H),S)}function t4(C,H,V){if(!A5[H]){console.warn("wrong event specified:",H);return}C.removeEventListener(A5[H],V,!1)}function r4(C){N1[C.pointerId]=C}function M4(C){N1[C.pointerId]&&(N1[C.pointerId]=C)}function T3(C){delete N1[C.pointerId]}function i4(){P3||(document.addEventListener(O3,r4,!0),document.addEventListener(y3,M4,!0),document.addEventListener(w3,T3,!0),document.addEventListener(b3,T3,!0),P3=!0)}function O2(C,H){if(H.pointerType!==(H.MSPOINTER_TYPE_MOUSE||"mouse")){H.touches=[];for(var V in N1)H.touches.push(N1[V]);H.changedTouches=[H],C(H)}}function o4(C,H){H.MSPOINTER_TYPE_TOUCH&&H.pointerType===H.MSPOINTER_TYPE_TOUCH&&K(H),O2(C,H)}function a4(C){var H={},V,e;for(e in C)V=C[e],H[e]=V&&V.bind?V.bind(C):V;return C=H,H.type="dblclick",H.detail=2,H.isTrusted=!1,H._simulated=!0,H}var n4=200;function A4(C,H){C.addEventListener("dblclick",H);var V=0,e;function t(i){if(i.detail!==1){e=i.detail;return}if(!(i.pointerType==="mouse"||i.sourceCapabilities&&!i.sourceCapabilities.firesTouchEvents)){var A=D3(i);if(!(A.some(function(p){return p instanceof HTMLLabelElement&&p.attributes.for})&&!A.some(function(p){return p instanceof HTMLInputElement||p instanceof HTMLSelectElement}))){var d=Date.now();d-V<=n4?(e++,e===2&&H(a4(i))):e=1,V=d}}}return C.addEventListener("click",t),{dblclick:H,simDblclick:t}}function d4(C,H){C.removeEventListener("dblclick",H.dblclick),C.removeEventListener("click",H.simDblclick)}var d5=b2(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),V2=b2(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),B3=V2==="webkitTransition"||V2==="OTransition"?V2+"End":"transitionend";function R3(C){return typeof C=="string"?document.getElementById(C):C}function L2(C,H){var V=C.style[H]||C.currentStyle&&C.currentStyle[H];if((!V||V==="auto")&&document.defaultView){var e=document.defaultView.getComputedStyle(C,null);V=e?e[H]:null}return V==="auto"?null:V}function R(C,H,V){var e=document.createElement(C);return e.className=H||"",V&&V.appendChild(e),e}function I(C){var H=C.parentNode;H&&H.removeChild(C)}function y2(C){for(;C.firstChild;)C.removeChild(C.firstChild)}function W1(C){var H=C.parentNode;H&&H.lastChild!==C&&H.appendChild(C)}function $1(C){var H=C.parentNode;H&&H.firstChild!==C&&H.insertBefore(C,H.firstChild)}function p5(C,H){if(C.classList!==void 0)return C.classList.contains(H);var V=w2(C);return V.length>0&&new RegExp("(^|\\s)"+H+"(\\s|$)").test(V)}function b(C,H){if(C.classList!==void 0)for(var V=D(H),e=0,t=V.length;e<t;e++)C.classList.add(V[e]);else if(!p5(C,H)){var i=w2(C);l5(C,(i?i+" ":"")+H)}}function N(C,H){C.classList!==void 0?C.classList.remove(H):l5(C,h((" "+w2(C)+" ").replace(" "+H+" "," ")))}function l5(C,H){C.className.baseVal===void 0?C.className=H:C.className.baseVal=H}function w2(C){return C.correspondingElement&&(C=C.correspondingElement),C.className.baseVal===void 0?C.className:C.className.baseVal}function t1(C,H){"opacity"in C.style?C.style.opacity=H:"filter"in C.style&&p4(C,H)}function p4(C,H){var V=!1,e="DXImageTransform.Microsoft.Alpha";try{V=C.filters.item(e)}catch{if(H===1)return}H=Math.round(H*100),V?(V.Enabled=H!==100,V.Opacity=H):C.style.filter+=" progid:"+e+"(opacity="+H+")"}function b2(C){for(var H=document.documentElement.style,V=0;V<C.length;V++)if(C[V]in H)return C[V];return!1}function w1(C,H,V){var e=H||new y(0,0);C.style[d5]=(Z.ie3d?"translate("+e.x+"px,"+e.y+"px)":"translate3d("+e.x+"px,"+e.y+"px,0)")+(V?" scale("+V+")":"")}function U(C,H){C._leaflet_pos=H,Z.any3d?w1(C,H):(C.style.left=H.x+"px",C.style.top=H.y+"px")}function b1(C){return C._leaflet_pos||new y(0,0)}var e2,t2,s5;if("onselectstart"in document)e2=function(){w(window,"selectstart",K)},t2=function(){E(window,"selectstart",K)};else{var r2=b2(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);e2=function(){if(r2){var C=document.documentElement.style;s5=C[r2],C[r2]="none"}},t2=function(){r2&&(document.documentElement.style[r2]=s5,s5=void 0)}}function m5(){w(window,"dragstart",K)}function v5(){E(window,"dragstart",K)}var k2,x5;function u5(C){for(;C.tabIndex===-1;)C=C.parentNode;C.style&&(P2(),k2=C,x5=C.style.outlineStyle,C.style.outlineStyle="none",w(window,"keydown",P2))}function P2(){k2&&(k2.style.outlineStyle=x5,k2=void 0,x5=void 0,E(window,"keydown",P2))}function F3(C){do C=C.parentNode;while((!C.offsetWidth||!C.offsetHeight)&&C!==document.body);return C}function c5(C){var H=C.getBoundingClientRect();return{x:H.width/C.offsetWidth||1,y:H.height/C.offsetHeight||1,boundingClientRect:H}}var l4={__proto__:null,TRANSFORM:d5,TRANSITION:V2,TRANSITION_END:B3,get:R3,getStyle:L2,create:R,remove:I,empty:y2,toFront:W1,toBack:$1,hasClass:p5,addClass:b,removeClass:N,setClass:l5,getClass:w2,setOpacity:t1,testProp:b2,setTransform:w1,setPosition:U,getPosition:b1,get disableTextSelection(){return e2},get enableTextSelection(){return t2},disableImageDrag:m5,enableImageDrag:v5,preventOutline:u5,restoreOutline:P2,getSizedParentNode:F3,getScale:c5};function w(C,H,V,e){if(H&&typeof H=="object")for(var t in H)Z5(C,t,H[t],V);else{H=D(H);for(var i=0,A=H.length;i<A;i++)Z5(C,H[i],V,e)}return this}var A1="_leaflet_events";function E(C,H,V,e){if(arguments.length===1)E3(C),delete C[A1];else if(H&&typeof H=="object")for(var t in H)S5(C,t,H[t],V);else if(H=D(H),arguments.length===2)E3(C,function(d){return H5(H,d)!==-1});else for(var i=0,A=H.length;i<A;i++)S5(C,H[i],V,e);return this}function E3(C,H){for(var V in C[A1]){var e=V.split(/\d/)[0];(!H||H(e))&&S5(C,e,null,null,V)}}var h5={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function Z5(C,H,V,e){var t=H+s(V)+(e?"_"+s(e):"");if(C[A1]&&C[A1][t])return this;var i=function(d){return V.call(e||C,d||window.event)},A=i;!Z.touchNative&&Z.pointer&&H.indexOf("touch")===0?i=e4(C,H,i):Z.touch&&H==="dblclick"?i=A4(C,i):"addEventListener"in C?H==="touchstart"||H==="touchmove"||H==="wheel"||H==="mousewheel"?C.addEventListener(h5[H]||H,i,Z.passiveEvents?{passive:!1}:!1):H==="mouseenter"||H==="mouseleave"?(i=function(d){d=d||window.event,g5(C,d)&&A(d)},C.addEventListener(h5[H],i,!1)):C.addEventListener(H,A,!1):C.attachEvent("on"+H,i),C[A1]=C[A1]||{},C[A1][t]=i}function S5(C,H,V,e,t){t=t||H+s(V)+(e?"_"+s(e):"");var i=C[A1]&&C[A1][t];if(!i)return this;!Z.touchNative&&Z.pointer&&H.indexOf("touch")===0?t4(C,H,i):Z.touch&&H==="dblclick"?d4(C,i):"removeEventListener"in C?C.removeEventListener(h5[H]||H,i,!1):C.detachEvent("on"+H,i),C[A1][t]=null}function k1(C){return C.stopPropagation?C.stopPropagation():C.originalEvent?C.originalEvent._stopped=!0:C.cancelBubble=!0,this}function f5(C){return Z5(C,"wheel",k1),this}function M2(C){return w(C,"mousedown touchstart dblclick contextmenu",k1),C._leaflet_disable_click=!0,this}function K(C){return C.preventDefault?C.preventDefault():C.returnValue=!1,this}function P1(C){return K(C),k1(C),this}function D3(C){if(C.composedPath)return C.composedPath();for(var H=[],V=C.target;V;)H.push(V),V=V.parentNode;return H}function z3(C,H){if(!H)return new y(C.clientX,C.clientY);var V=c5(H),e=V.boundingClientRect;return new y((C.clientX-e.left)/V.x-H.clientLeft,(C.clientY-e.top)/V.y-H.clientTop)}var s4=Z.linux&&Z.chrome?window.devicePixelRatio:Z.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function I3(C){return Z.edge?C.wheelDeltaY/2:C.deltaY&&C.deltaMode===0?-C.deltaY/s4:C.deltaY&&C.deltaMode===1?-C.deltaY*20:C.deltaY&&C.deltaMode===2?-C.deltaY*60:C.deltaX||C.deltaZ?0:C.wheelDelta?(C.wheelDeltaY||C.wheelDelta)/2:C.detail&&Math.abs(C.detail)<32765?-C.detail*20:C.detail?C.detail/-32765*60:0}function g5(C,H){var V=H.relatedTarget;if(!V)return!0;try{for(;V&&V!==C;)V=V.parentNode}catch{return!1}return V!==C}var m4={__proto__:null,on:w,off:E,stopPropagation:k1,disableScrollPropagation:f5,disableClickPropagation:M2,preventDefault:K,stop:P1,getPropagationPath:D3,getMousePosition:z3,getWheelDelta:I3,isExternalTarget:g5,addListener:w,removeListener:E},N3=X1.extend({run:function(C,H,V,e){this.stop(),this._el=C,this._inProgress=!0,this._duration=V||.25,this._easeOutPower=1/Math.max(e||.5,.2),this._startPos=b1(C),this._offset=H.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=Y(this._animate,this),this._step()},_step:function(C){var H=+new Date-this._startTime,V=this._duration*1e3;H<V?this._runFrame(this._easeOut(H/V),C):(this._runFrame(1),this._complete())},_runFrame:function(C,H){var V=this._startPos.add(this._offset.multiplyBy(C));H&&V._round(),U(this._el,V),this.fire("step")},_complete:function(){e1(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(C){return 1-Math.pow(1-C,this._easeOutPower)}}),T=X1.extend({options:{crs:r5,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(C,H){H=B(this,H),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(C),this._initLayout(),this._onResize=n(this._onResize,this),this._initEvents(),H.maxBounds&&this.setMaxBounds(H.maxBounds),H.zoom!==void 0&&(this._zoom=this._limitZoom(H.zoom)),H.center&&H.zoom!==void 0&&this.setView(P(H.center),H.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=V2&&Z.any3d&&!Z.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),w(this._proxy,B3,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(C,H,V){if(H=H===void 0?this._zoom:this._limitZoom(H),C=this._limitCenter(P(C),H,this.options.maxBounds),V=V||{},this._stop(),this._loaded&&!V.reset&&V!==!0){V.animate!==void 0&&(V.zoom=M({animate:V.animate},V.zoom),V.pan=M({animate:V.animate,duration:V.duration},V.pan));var e=this._zoom!==H?this._tryAnimatedZoom&&this._tryAnimatedZoom(C,H,V.zoom):this._tryAnimatedPan(C,V.pan);if(e)return clearTimeout(this._sizeTimer),this}return this._resetView(C,H,V.pan&&V.pan.noMoveStart),this},setZoom:function(C,H){return this._loaded?this.setView(this.getCenter(),C,{zoom:H}):(this._zoom=C,this)},zoomIn:function(C,H){return C=C||(Z.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+C,H)},zoomOut:function(C,H){return C=C||(Z.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-C,H)},setZoomAround:function(C,H,V){var e=this.getZoomScale(H),t=this.getSize().divideBy(2),i=C instanceof y?C:this.latLngToContainerPoint(C),A=i.subtract(t).multiplyBy(1-1/e),d=this.containerPointToLatLng(t.add(A));return this.setView(d,H,{zoom:V})},_getBoundsCenterZoom:function(C,H){H=H||{},C=C.getBounds?C.getBounds():$(C);var V=O(H.paddingTopLeft||H.padding||[0,0]),e=O(H.paddingBottomRight||H.padding||[0,0]),t=this.getBoundsZoom(C,!1,V.add(e));if(t=typeof H.maxZoom=="number"?Math.min(H.maxZoom,t):t,t===1/0)return{center:C.getCenter(),zoom:t};var i=e.subtract(V).divideBy(2),A=this.project(C.getSouthWest(),t),d=this.project(C.getNorthEast(),t),p=this.unproject(A.add(d).divideBy(2).add(i),t);return{center:p,zoom:t}},fitBounds:function(C,H){if(C=$(C),!C.isValid())throw new Error("Bounds are not valid.");var V=this._getBoundsCenterZoom(C,H);return this.setView(V.center,V.zoom,H)},fitWorld:function(C){return this.fitBounds([[-90,-180],[90,180]],C)},panTo:function(C,H){return this.setView(C,this._zoom,{pan:H})},panBy:function(C,H){if(C=O(C).round(),H=H||{},!C.x&&!C.y)return this.fire("moveend");if(H.animate!==!0&&!this.getSize().contains(C))return this._resetView(this.unproject(this.project(this.getCenter()).add(C)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new N3,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),H.noMoveStart||this.fire("movestart"),H.animate!==!1){b(this._mapPane,"leaflet-pan-anim");var V=this._getMapPanePos().subtract(C).round();this._panAnim.run(this._mapPane,V,H.duration||.25,H.easeLinearity)}else this._rawPanBy(C),this.fire("move").fire("moveend");return this},flyTo:function(C,H,V){if(V=V||{},V.animate===!1||!Z.any3d)return this.setView(C,H,V);this._stop();var e=this.project(this.getCenter()),t=this.project(C),i=this.getSize(),A=this._zoom;C=P(C),H=H===void 0?A:H;var d=Math.max(i.x,i.y),p=d*this.getZoomScale(A,H),m=t.distanceTo(e)||1,u=1.42,f=u*u;function k(G){var U2=G?-1:1,t9=G?p:d,r9=p*p-d*d+U2*f*f*m*m,M9=2*t9*f*m,F5=r9/M9,h0=Math.sqrt(F5*F5+1)-F5,i9=h0<1e-9?-18:Math.log(h0);return i9}function j(G){return(Math.exp(G)-Math.exp(-G))/2}function Q(G){return(Math.exp(G)+Math.exp(-G))/2}function M1(G){return j(G)/Q(G)}var C1=k(0);function j1(G){return d*(Q(C1)/Q(C1+u*G))}function H9(G){return d*(Q(C1)*M1(C1+u*G)-j(C1))/f}function V9(G){return 1-Math.pow(1-G,1.5)}var L9=Date.now(),u0=(k(1)-C1)/u,e9=V.duration?1e3*V.duration:1e3*u0*.8;function c0(){var G=(Date.now()-L9)/e9,U2=V9(G)*u0;G<=1?(this._flyToFrame=Y(c0,this),this._move(this.unproject(e.add(t.subtract(e).multiplyBy(H9(U2)/m)),A),this.getScaleZoom(d/j1(U2),A),{flyTo:!0})):this._move(C,H)._moveEnd(!0)}return this._moveStart(!0,V.noMoveStart),c0.call(this),this},flyToBounds:function(C,H){var V=this._getBoundsCenterZoom(C,H);return this.flyTo(V.center,V.zoom,H)},setMaxBounds:function(C){return C=$(C),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),C.isValid()?(this.options.maxBounds=C,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(C){var H=this.options.minZoom;return this.options.minZoom=C,this._loaded&&H!==C&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(C):this},setMaxZoom:function(C){var H=this.options.maxZoom;return this.options.maxZoom=C,this._loaded&&H!==C&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(C):this},panInsideBounds:function(C,H){this._enforcingBounds=!0;var V=this.getCenter(),e=this._limitCenter(V,this._zoom,$(C));return V.equals(e)||this.panTo(e,H),this._enforcingBounds=!1,this},panInside:function(C,H){H=H||{};var V=O(H.paddingTopLeft||H.padding||[0,0]),e=O(H.paddingBottomRight||H.padding||[0,0]),t=this.project(this.getCenter()),i=this.project(C),A=this.getPixelBounds(),d=J([A.min.add(V),A.max.subtract(e)]),p=d.getSize();if(!d.contains(i)){this._enforcingBounds=!0;var m=i.subtract(d.getCenter()),u=d.extend(i).getSize().subtract(p);t.x+=m.x<0?-u.x:u.x,t.y+=m.y<0?-u.y:u.y,this.panTo(this.unproject(t),H),this._enforcingBounds=!1}return this},invalidateSize:function(C){if(!this._loaded)return this;C=M({animate:!1,pan:!0},C===!0?{animate:!0}:C);var H=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var V=this.getSize(),e=H.divideBy(2).round(),t=V.divideBy(2).round(),i=e.subtract(t);return!i.x&&!i.y?this:(C.animate&&C.pan?this.panBy(i):(C.pan&&this._rawPanBy(i),this.fire("move"),C.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(n(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:H,newSize:V}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(C){if(C=this._locateOptions=M({timeout:1e4,watch:!1},C),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var H=n(this._handleGeolocationResponse,this),V=n(this._handleGeolocationError,this);return C.watch?this._locationWatchId=navigator.geolocation.watchPosition(H,V,C):navigator.geolocation.getCurrentPosition(H,V,C),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(C){if(this._container._leaflet_id){var H=C.code,V=C.message||(H===1?"permission denied":H===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:H,message:"Geolocation error: "+V+"."})}},_handleGeolocationResponse:function(C){if(this._container._leaflet_id){var H=C.coords.latitude,V=C.coords.longitude,e=new F(H,V),t=e.toBounds(C.coords.accuracy*2),i=this._locateOptions;if(i.setView){var A=this.getBoundsZoom(t);this.setView(e,i.maxZoom?Math.min(A,i.maxZoom):A)}var d={latlng:e,bounds:t,timestamp:C.timestamp};for(var p in C.coords)typeof C.coords[p]=="number"&&(d[p]=C.coords[p]);this.fire("locationfound",d)}},addHandler:function(C,H){if(!H)return this;var V=this[C]=new H(this);return this._handlers.push(V),this.options[C]&&V.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),I(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(e1(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var C;for(C in this._layers)this._layers[C].remove();for(C in this._panes)I(this._panes[C]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(C,H){var V="leaflet-pane"+(C?" leaflet-"+C.replace("Pane","")+"-pane":""),e=R("div",V,H||this._mapPane);return C&&(this._panes[C]=e),e},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var C=this.getPixelBounds(),H=this.unproject(C.getBottomLeft()),V=this.unproject(C.getTopRight());return new X(H,V)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(C,H,V){C=$(C),V=O(V||[0,0]);var e=this.getZoom()||0,t=this.getMinZoom(),i=this.getMaxZoom(),A=C.getNorthWest(),d=C.getSouthEast(),p=this.getSize().subtract(V),m=J(this.project(d,e),this.project(A,e)).getSize(),u=Z.any3d?this.options.zoomSnap:1,f=p.x/m.x,k=p.y/m.y,j=H?Math.max(f,k):Math.min(f,k);return e=this.getScaleZoom(j,e),u&&(e=Math.round(e/(u/100))*(u/100),e=H?Math.ceil(e/u)*u:Math.floor(e/u)*u),Math.max(t,Math.min(i,e))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new y(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(C,H){var V=this._getTopLeftPoint(C,H);return new z(V,V.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(C){return this.options.crs.getProjectedBounds(C===void 0?this.getZoom():C)},getPane:function(C){return typeof C=="string"?this._panes[C]:C},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(C,H){var V=this.options.crs;return H=H===void 0?this._zoom:H,V.scale(C)/V.scale(H)},getScaleZoom:function(C,H){var V=this.options.crs;H=H===void 0?this._zoom:H;var e=V.zoom(C*V.scale(H));return isNaN(e)?1/0:e},project:function(C,H){return H=H===void 0?this._zoom:H,this.options.crs.latLngToPoint(P(C),H)},unproject:function(C,H){return H=H===void 0?this._zoom:H,this.options.crs.pointToLatLng(O(C),H)},layerPointToLatLng:function(C){var H=O(C).add(this.getPixelOrigin());return this.unproject(H)},latLngToLayerPoint:function(C){var H=this.project(P(C))._round();return H._subtract(this.getPixelOrigin())},wrapLatLng:function(C){return this.options.crs.wrapLatLng(P(C))},wrapLatLngBounds:function(C){return this.options.crs.wrapLatLngBounds($(C))},distance:function(C,H){return this.options.crs.distance(P(C),P(H))},containerPointToLayerPoint:function(C){return O(C).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(C){return O(C).add(this._getMapPanePos())},containerPointToLatLng:function(C){var H=this.containerPointToLayerPoint(O(C));return this.layerPointToLatLng(H)},latLngToContainerPoint:function(C){return this.layerPointToContainerPoint(this.latLngToLayerPoint(P(C)))},mouseEventToContainerPoint:function(C){return z3(C,this._container)},mouseEventToLayerPoint:function(C){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(C))},mouseEventToLatLng:function(C){return this.layerPointToLatLng(this.mouseEventToLayerPoint(C))},_initContainer:function(C){var H=this._container=R3(C);if(H){if(H._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");w(H,"scroll",this._onScroll,this),this._containerId=s(H)},_initLayout:function(){var C=this._container;this._fadeAnimated=this.options.fadeAnimation&&Z.any3d,b(C,"leaflet-container"+(Z.touch?" leaflet-touch":"")+(Z.retina?" leaflet-retina":"")+(Z.ielt9?" leaflet-oldie":"")+(Z.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var H=L2(C,"position");H!=="absolute"&&H!=="relative"&&H!=="fixed"&&H!=="sticky"&&(C.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var C=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),U(this._mapPane,new y(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(b(C.markerPane,"leaflet-zoom-hide"),b(C.shadowPane,"leaflet-zoom-hide"))},_resetView:function(C,H,V){U(this._mapPane,new y(0,0));var e=!this._loaded;this._loaded=!0,H=this._limitZoom(H),this.fire("viewprereset");var t=this._zoom!==H;this._moveStart(t,V)._move(C,H)._moveEnd(t),this.fire("viewreset"),e&&this.fire("load")},_moveStart:function(C,H){return C&&this.fire("zoomstart"),H||this.fire("movestart"),this},_move:function(C,H,V,e){H===void 0&&(H=this._zoom);var t=this._zoom!==H;return this._zoom=H,this._lastCenter=C,this._pixelOrigin=this._getNewPixelOrigin(C),e?V&&V.pinch&&this.fire("zoom",V):((t||V&&V.pinch)&&this.fire("zoom",V),this.fire("move",V)),this},_moveEnd:function(C){return C&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return e1(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(C){U(this._mapPane,this._getMapPanePos().subtract(C))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(C){this._targets={},this._targets[s(this._container)]=this;var H=C?E:w;H(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&H(window,"resize",this._onResize,this),Z.any3d&&this.options.transform3DLimit&&(C?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){e1(this._resizeRequest),this._resizeRequest=Y(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var C=this._getMapPanePos();Math.max(Math.abs(C.x),Math.abs(C.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(C,H){for(var V=[],e,t=H==="mouseout"||H==="mouseover",i=C.target||C.srcElement,A=!1;i;){if(e=this._targets[s(i)],e&&(H==="click"||H==="preclick")&&this._draggableMoved(e)){A=!0;break}if(e&&e.listens(H,!0)&&(t&&!g5(i,C)||(V.push(e),t))||i===this._container)break;i=i.parentNode}return!V.length&&!A&&!t&&this.listens(H,!0)&&(V=[this]),V},_isClickDisabled:function(C){for(;C&&C!==this._container;){if(C._leaflet_disable_click)return!0;C=C.parentNode}},_handleDOMEvent:function(C){var H=C.target||C.srcElement;if(!(!this._loaded||H._leaflet_disable_events||C.type==="click"&&this._isClickDisabled(H))){var V=C.type;V==="mousedown"&&u5(H),this._fireDOMEvent(C,V)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(C,H,V){if(C.type==="click"){var e=M({},C);e.type="preclick",this._fireDOMEvent(e,e.type,V)}var t=this._findEventTargets(C,H);if(V){for(var i=[],A=0;A<V.length;A++)V[A].listens(H,!0)&&i.push(V[A]);t=i.concat(t)}if(t.length){H==="contextmenu"&&K(C);var d=t[0],p={originalEvent:C};if(C.type!=="keypress"&&C.type!=="keydown"&&C.type!=="keyup"){var m=d.getLatLng&&(!d._radius||d._radius<=10);p.containerPoint=m?this.latLngToContainerPoint(d.getLatLng()):this.mouseEventToContainerPoint(C),p.layerPoint=this.containerPointToLayerPoint(p.containerPoint),p.latlng=m?d.getLatLng():this.layerPointToLatLng(p.layerPoint)}for(A=0;A<t.length;A++)if(t[A].fire(H,p,!0),p.originalEvent._stopped||t[A].options.bubblingMouseEvents===!1&&H5(this._mouseEvents,H)!==-1)return}},_draggableMoved:function(C){return C=C.dragging&&C.dragging.enabled()?C:this,C.dragging&&C.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var C=0,H=this._handlers.length;C<H;C++)this._handlers[C].disable()},whenReady:function(C,H){return this._loaded?C.call(H||this,{target:this}):this.on("load",C,H),this},_getMapPanePos:function(){return b1(this._mapPane)||new y(0,0)},_moved:function(){var C=this._getMapPanePos();return C&&!C.equals([0,0])},_getTopLeftPoint:function(C,H){var V=C&&H!==void 0?this._getNewPixelOrigin(C,H):this.getPixelOrigin();return V.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(C,H){var V=this.getSize()._divideBy(2);return this.project(C,H)._subtract(V)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(C,H,V){var e=this._getNewPixelOrigin(V,H);return this.project(C,H)._subtract(e)},_latLngBoundsToNewLayerBounds:function(C,H,V){var e=this._getNewPixelOrigin(V,H);return J([this.project(C.getSouthWest(),H)._subtract(e),this.project(C.getNorthWest(),H)._subtract(e),this.project(C.getSouthEast(),H)._subtract(e),this.project(C.getNorthEast(),H)._subtract(e)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(C){return this.latLngToLayerPoint(C).subtract(this._getCenterLayerPoint())},_limitCenter:function(C,H,V){if(!V)return C;var e=this.project(C,H),t=this.getSize().divideBy(2),i=new z(e.subtract(t),e.add(t)),A=this._getBoundsOffset(i,V,H);return Math.abs(A.x)<=1&&Math.abs(A.y)<=1?C:this.unproject(e.add(A),H)},_limitOffset:function(C,H){if(!H)return C;var V=this.getPixelBounds(),e=new z(V.min.add(C),V.max.add(C));return C.add(this._getBoundsOffset(e,H))},_getBoundsOffset:function(C,H,V){var e=J(this.project(H.getNorthEast(),V),this.project(H.getSouthWest(),V)),t=e.min.subtract(C.min),i=e.max.subtract(C.max),A=this._rebound(t.x,-i.x),d=this._rebound(t.y,-i.y);return new y(A,d)},_rebound:function(C,H){return C+H>0?Math.round(C-H)/2:Math.max(0,Math.ceil(C))-Math.max(0,Math.floor(H))},_limitZoom:function(C){var H=this.getMinZoom(),V=this.getMaxZoom(),e=Z.any3d?this.options.zoomSnap:1;return e&&(C=Math.round(C/e)*e),Math.max(H,Math.min(V,C))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){N(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(C,H){var V=this._getCenterOffset(C)._trunc();return(H&&H.animate)!==!0&&!this.getSize().contains(V)?!1:(this.panBy(V,H),!0)},_createAnimProxy:function(){var C=this._proxy=R("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(C),this.on("zoomanim",function(H){var V=d5,e=this._proxy.style[V];w1(this._proxy,this.project(H.center,H.zoom),this.getZoomScale(H.zoom,1)),e===this._proxy.style[V]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){I(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var C=this.getCenter(),H=this.getZoom();w1(this._proxy,this.project(C,H),this.getZoomScale(H,1))},_catchTransitionEnd:function(C){this._animatingZoom&&C.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(C,H,V){if(this._animatingZoom)return!0;if(V=V||{},!this._zoomAnimated||V.animate===!1||this._nothingToAnimate()||Math.abs(H-this._zoom)>this.options.zoomAnimationThreshold)return!1;var e=this.getZoomScale(H),t=this._getCenterOffset(C)._divideBy(1-1/e);return V.animate!==!0&&!this.getSize().contains(t)?!1:(Y(function(){this._moveStart(!0,V.noMoveStart||!1)._animateZoom(C,H,!0)},this),!0)},_animateZoom:function(C,H,V,e){this._mapPane&&(V&&(this._animatingZoom=!0,this._animateToCenter=C,this._animateToZoom=H,b(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:C,zoom:H,noUpdate:e}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(n(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&N(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function v4(C,H){return new T(C,H)}var o1=s1.extend({options:{position:"topright"},initialize:function(C){B(this,C)},getPosition:function(){return this.options.position},setPosition:function(C){var H=this._map;return H&&H.removeControl(this),this.options.position=C,H&&H.addControl(this),this},getContainer:function(){return this._container},addTo:function(C){this.remove(),this._map=C;var H=this._container=this.onAdd(C),V=this.getPosition(),e=C._controlCorners[V];return b(H,"leaflet-control"),V.indexOf("bottom")!==-1?e.insertBefore(H,e.firstChild):e.appendChild(H),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(I(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(C){this._map&&C&&C.screenX>0&&C.screenY>0&&this._map.getContainer().focus()}}),i2=function(C){return new o1(C)};T.include({addControl:function(C){return C.addTo(this),this},removeControl:function(C){return C.remove(),this},_initControlPos:function(){var C=this._controlCorners={},H="leaflet-",V=this._controlContainer=R("div",H+"control-container",this._container);function e(t,i){var A=H+t+" "+H+i;C[t+i]=R("div",A,V)}e("top","left"),e("top","right"),e("bottom","left"),e("bottom","right")},_clearControlPos:function(){for(var C in this._controlCorners)I(this._controlCorners[C]);I(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var W3=o1.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(C,H,V,e){return V<e?-1:e<V?1:0}},initialize:function(C,H,V){B(this,V),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var e in C)this._addLayer(C[e],e);for(e in H)this._addLayer(H[e],e,!0)},onAdd:function(C){this._initLayout(),this._update(),this._map=C,C.on("zoomend",this._checkDisabledLayers,this);for(var H=0;H<this._layers.length;H++)this._layers[H].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(C){return o1.prototype.addTo.call(this,C),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var C=0;C<this._layers.length;C++)this._layers[C].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(C,H){return this._addLayer(C,H),this._map?this._update():this},addOverlay:function(C,H){return this._addLayer(C,H,!0),this._map?this._update():this},removeLayer:function(C){C.off("add remove",this._onLayerChange,this);var H=this._getLayer(s(C));return H&&this._layers.splice(this._layers.indexOf(H),1),this._map?this._update():this},expand:function(){b(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var C=this._map.getSize().y-(this._container.offsetTop+50);return C<this._section.clientHeight?(b(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=C+"px"):N(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return N(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var C="leaflet-control-layers",H=this._container=R("div",C),V=this.options.collapsed;H.setAttribute("aria-haspopup",!0),M2(H),f5(H);var e=this._section=R("section",C+"-list");V&&(this._map.on("click",this.collapse,this),w(H,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var t=this._layersLink=R("a",C+"-toggle",H);t.href="#",t.title="Layers",t.setAttribute("role","button"),w(t,{keydown:function(i){i.keyCode===13&&this._expandSafely()},click:function(i){K(i),this._expandSafely()}},this),V||this.expand(),this._baseLayersList=R("div",C+"-base",e),this._separator=R("div",C+"-separator",e),this._overlaysList=R("div",C+"-overlays",e),H.appendChild(e)},_getLayer:function(C){for(var H=0;H<this._layers.length;H++)if(this._layers[H]&&s(this._layers[H].layer)===C)return this._layers[H]},_addLayer:function(C,H,V){this._map&&C.on("add remove",this._onLayerChange,this),this._layers.push({layer:C,name:H,overlay:V}),this.options.sortLayers&&this._layers.sort(n(function(e,t){return this.options.sortFunction(e.layer,t.layer,e.name,t.name)},this)),this.options.autoZIndex&&C.setZIndex&&(this._lastZIndex++,C.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;y2(this._baseLayersList),y2(this._overlaysList),this._layerControlInputs=[];var C,H,V,e,t=0;for(V=0;V<this._layers.length;V++)e=this._layers[V],this._addItem(e),H=H||e.overlay,C=C||!e.overlay,t+=e.overlay?0:1;return this.options.hideSingleBase&&(C=C&&t>1,this._baseLayersList.style.display=C?"":"none"),this._separator.style.display=H&&C?"":"none",this},_onLayerChange:function(C){this._handlingClick||this._update();var H=this._getLayer(s(C.target)),V=H.overlay?C.type==="add"?"overlayadd":"overlayremove":C.type==="add"?"baselayerchange":null;V&&this._map.fire(V,H)},_createRadioElement:function(C,H){var V='<input type="radio" class="leaflet-control-layers-selector" name="'+C+'"'+(H?' checked="checked"':"")+"/>",e=document.createElement("div");return e.innerHTML=V,e.firstChild},_addItem:function(C){var H=document.createElement("label"),V=this._map.hasLayer(C.layer),e;C.overlay?(e=document.createElement("input"),e.type="checkbox",e.className="leaflet-control-layers-selector",e.defaultChecked=V):e=this._createRadioElement("leaflet-base-layers_"+s(this),V),this._layerControlInputs.push(e),e.layerId=s(C.layer),w(e,"click",this._onInputClick,this);var t=document.createElement("span");t.innerHTML=" "+C.name;var i=document.createElement("span");H.appendChild(i),i.appendChild(e),i.appendChild(t);var A=C.overlay?this._overlaysList:this._baseLayersList;return A.appendChild(H),this._checkDisabledLayers(),H},_onInputClick:function(){if(!this._preventClick){var C=this._layerControlInputs,H,V,e=[],t=[];this._handlingClick=!0;for(var i=C.length-1;i>=0;i--)H=C[i],V=this._getLayer(H.layerId).layer,H.checked?e.push(V):H.checked||t.push(V);for(i=0;i<t.length;i++)this._map.hasLayer(t[i])&&this._map.removeLayer(t[i]);for(i=0;i<e.length;i++)this._map.hasLayer(e[i])||this._map.addLayer(e[i]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var C=this._layerControlInputs,H,V,e=this._map.getZoom(),t=C.length-1;t>=0;t--)H=C[t],V=this._getLayer(H.layerId).layer,H.disabled=V.options.minZoom!==void 0&&e<V.options.minZoom||V.options.maxZoom!==void 0&&e>V.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var C=this._section;this._preventClick=!0,w(C,"click",K),this.expand();var H=this;setTimeout(function(){E(C,"click",K),H._preventClick=!1})}}),x4=function(C,H,V){return new W3(C,H,V)},_5=o1.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(C){var H="leaflet-control-zoom",V=R("div",H+" leaflet-bar"),e=this.options;return this._zoomInButton=this._createButton(e.zoomInText,e.zoomInTitle,H+"-in",V,this._zoomIn),this._zoomOutButton=this._createButton(e.zoomOutText,e.zoomOutTitle,H+"-out",V,this._zoomOut),this._updateDisabled(),C.on("zoomend zoomlevelschange",this._updateDisabled,this),V},onRemove:function(C){C.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(C){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(C.shiftKey?3:1))},_zoomOut:function(C){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(C.shiftKey?3:1))},_createButton:function(C,H,V,e,t){var i=R("a",V,e);return i.innerHTML=C,i.href="#",i.title=H,i.setAttribute("role","button"),i.setAttribute("aria-label",H),M2(i),w(i,"click",P1),w(i,"click",t,this),w(i,"click",this._refocusOnMap,this),i},_updateDisabled:function(){var C=this._map,H="leaflet-disabled";N(this._zoomInButton,H),N(this._zoomOutButton,H),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||C._zoom===C.getMinZoom())&&(b(this._zoomOutButton,H),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||C._zoom===C.getMaxZoom())&&(b(this._zoomInButton,H),this._zoomInButton.setAttribute("aria-disabled","true"))}});T.mergeOptions({zoomControl:!0}),T.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new _5,this.addControl(this.zoomControl))});var u4=function(C){return new _5(C)},$3=o1.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(C){var H="leaflet-control-scale",V=R("div",H),e=this.options;return this._addScales(e,H+"-line",V),C.on(e.updateWhenIdle?"moveend":"move",this._update,this),C.whenReady(this._update,this),V},onRemove:function(C){C.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(C,H,V){C.metric&&(this._mScale=R("div",H,V)),C.imperial&&(this._iScale=R("div",H,V))},_update:function(){var C=this._map,H=C.getSize().y/2,V=C.distance(C.containerPointToLatLng([0,H]),C.containerPointToLatLng([this.options.maxWidth,H]));this._updateScales(V)},_updateScales:function(C){this.options.metric&&C&&this._updateMetric(C),this.options.imperial&&C&&this._updateImperial(C)},_updateMetric:function(C){var H=this._getRoundNum(C),V=H<1e3?H+" m":H/1e3+" km";this._updateScale(this._mScale,V,H/C)},_updateImperial:function(C){var H=C*3.2808399,V,e,t;H>5280?(V=H/5280,e=this._getRoundNum(V),this._updateScale(this._iScale,e+" mi",e/V)):(t=this._getRoundNum(H),this._updateScale(this._iScale,t+" ft",t/H))},_updateScale:function(C,H,V){C.style.width=Math.round(this.options.maxWidth*V)+"px",C.innerHTML=H},_getRoundNum:function(C){var H=Math.pow(10,(Math.floor(C)+"").length-1),V=C/H;return V=V>=10?10:V>=5?5:V>=3?3:V>=2?2:1,H*V}}),c4=function(C){return new $3(C)},h4='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',O5=o1.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(Z.inlineSvg?h4+" ":"")+"Leaflet</a>"},initialize:function(C){B(this,C),this._attributions={}},onAdd:function(C){C.attributionControl=this,this._container=R("div","leaflet-control-attribution"),M2(this._container);for(var H in C._layers)C._layers[H].getAttribution&&this.addAttribution(C._layers[H].getAttribution());return this._update(),C.on("layeradd",this._addAttribution,this),this._container},onRemove:function(C){C.off("layeradd",this._addAttribution,this)},_addAttribution:function(C){C.layer.getAttribution&&(this.addAttribution(C.layer.getAttribution()),C.layer.once("remove",function(){this.removeAttribution(C.layer.getAttribution())},this))},setPrefix:function(C){return this.options.prefix=C,this._update(),this},addAttribution:function(C){return C?(this._attributions[C]||(this._attributions[C]=0),this._attributions[C]++,this._update(),this):this},removeAttribution:function(C){return C?(this._attributions[C]&&(this._attributions[C]--,this._update()),this):this},_update:function(){if(this._map){var C=[];for(var H in this._attributions)this._attributions[H]&&C.push(H);var V=[];this.options.prefix&&V.push(this.options.prefix),C.length&&V.push(C.join(", ")),this._container.innerHTML=V.join(' <span aria-hidden="true">|</span> ')}}});T.mergeOptions({attributionControl:!0}),T.addInitHook(function(){this.options.attributionControl&&new O5().addTo(this)});var Z4=function(C){return new O5(C)};o1.Layers=W3,o1.Zoom=_5,o1.Scale=$3,o1.Attribution=O5,i2.layers=x4,i2.zoom=u4,i2.scale=c4,i2.attribution=Z4;var d1=s1.extend({initialize:function(C){this._map=C},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});d1.addTo=function(C,H){return C.addHandler(H,this),this};var S4={Events:V1},U3=Z.touch?"touchstart mousedown":"mousedown",f1=X1.extend({options:{clickTolerance:3},initialize:function(C,H,V,e){B(this,e),this._element=C,this._dragStartTarget=H||C,this._preventOutline=V},enable:function(){this._enabled||(w(this._dragStartTarget,U3,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(f1._dragging===this&&this.finishDrag(!0),E(this._dragStartTarget,U3,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(C){if(this._enabled&&(this._moved=!1,!p5(this._element,"leaflet-zoom-anim"))){if(C.touches&&C.touches.length!==1){f1._dragging===this&&this.finishDrag();return}if(!(f1._dragging||C.shiftKey||C.which!==1&&C.button!==1&&!C.touches)&&(f1._dragging=this,this._preventOutline&&u5(this._element),m5(),e2(),!this._moving)){this.fire("down");var H=C.touches?C.touches[0]:C,V=F3(this._element);this._startPoint=new y(H.clientX,H.clientY),this._startPos=b1(this._element),this._parentScale=c5(V);var e=C.type==="mousedown";w(document,e?"mousemove":"touchmove",this._onMove,this),w(document,e?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(C){if(this._enabled){if(C.touches&&C.touches.length>1){this._moved=!0;return}var H=C.touches&&C.touches.length===1?C.touches[0]:C,V=new y(H.clientX,H.clientY)._subtract(this._startPoint);!V.x&&!V.y||Math.abs(V.x)+Math.abs(V.y)<this.options.clickTolerance||(V.x/=this._parentScale.x,V.y/=this._parentScale.y,K(C),this._moved||(this.fire("dragstart"),this._moved=!0,b(document.body,"leaflet-dragging"),this._lastTarget=C.target||C.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),b(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(V),this._moving=!0,this._lastEvent=C,this._updatePosition())}},_updatePosition:function(){var C={originalEvent:this._lastEvent};this.fire("predrag",C),U(this._element,this._newPos),this.fire("drag",C)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(C){N(document.body,"leaflet-dragging"),this._lastTarget&&(N(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),E(document,"mousemove touchmove",this._onMove,this),E(document,"mouseup touchend touchcancel",this._onUp,this),v5(),t2();var H=this._moved&&this._moving;this._moving=!1,f1._dragging=!1,H&&this.fire("dragend",{noInertia:C,distance:this._newPos.distanceTo(this._startPos)})}});function G3(C,H,V){var e,t=[1,4,2,8],i,A,d,p,m,u,f,k;for(i=0,u=C.length;i<u;i++)C[i]._code=T1(C[i],H);for(d=0;d<4;d++){for(f=t[d],e=[],i=0,u=C.length,A=u-1;i<u;A=i++)p=C[i],m=C[A],p._code&f?m._code&f||(k=T2(m,p,f,H,V),k._code=T1(k,H),e.push(k)):(m._code&f&&(k=T2(m,p,f,H,V),k._code=T1(k,H),e.push(k)),e.push(p));C=e}return C}function Q3(C,H){var V,e,t,i,A,d,p,m,u;if(!C||C.length===0)throw new Error("latlngs not passed");r1(C)||(console.warn("latlngs are not flat! Only the first ring will be used"),C=C[0]);var f=P([0,0]),k=$(C),j=k.getNorthWest().distanceTo(k.getSouthWest())*k.getNorthEast().distanceTo(k.getNorthWest());j<1700&&(f=y5(C));var Q=C.length,M1=[];for(V=0;V<Q;V++){var C1=P(C[V]);M1.push(H.project(P([C1.lat-f.lat,C1.lng-f.lng])))}for(d=p=m=0,V=0,e=Q-1;V<Q;e=V++)t=M1[V],i=M1[e],A=t.y*i.x-i.y*t.x,p+=(t.x+i.x)*A,m+=(t.y+i.y)*A,d+=A*3;d===0?u=M1[0]:u=[p/d,m/d];var j1=H.unproject(O(u));return P([j1.lat+f.lat,j1.lng+f.lng])}function y5(C){for(var H=0,V=0,e=0,t=0;t<C.length;t++){var i=P(C[t]);H+=i.lat,V+=i.lng,e++}return P([H/e,V/e])}var f4={__proto__:null,clipPolygon:G3,polygonCenter:Q3,centroid:y5};function K3(C,H){if(!H||!C.length)return C.slice();var V=H*H;return C=O4(C,V),C=_4(C,V),C}function q3(C,H,V){return Math.sqrt(o2(C,H,V,!0))}function g4(C,H,V){return o2(C,H,V)}function _4(C,H){var V=C.length,e=typeof Uint8Array<"u"?Uint8Array:Array,t=new e(V);t[0]=t[V-1]=1,w5(C,t,H,0,V-1);var i,A=[];for(i=0;i<V;i++)t[i]&&A.push(C[i]);return A}function w5(C,H,V,e,t){var i=0,A,d,p;for(d=e+1;d<=t-1;d++)p=o2(C[d],C[e],C[t],!0),p>i&&(A=d,i=p);i>V&&(H[A]=1,w5(C,H,V,e,A),w5(C,H,V,A,t))}function O4(C,H){for(var V=[C[0]],e=1,t=0,i=C.length;e<i;e++)y4(C[e],C[t])>H&&(V.push(C[e]),t=e);return t<i-1&&V.push(C[i-1]),V}var j3;function Y3(C,H,V,e,t){var i=e?j3:T1(C,V),A=T1(H,V),d,p,m;for(j3=A;;){if(!(i|A))return[C,H];if(i&A)return!1;d=i||A,p=T2(C,H,d,V,t),m=T1(p,V),d===i?(C=p,i=m):(H=p,A=m)}}function T2(C,H,V,e,t){var i=H.x-C.x,A=H.y-C.y,d=e.min,p=e.max,m,u;return V&8?(m=C.x+i*(p.y-C.y)/A,u=p.y):V&4?(m=C.x+i*(d.y-C.y)/A,u=d.y):V&2?(m=p.x,u=C.y+A*(p.x-C.x)/i):V&1&&(m=d.x,u=C.y+A*(d.x-C.x)/i),new y(m,u,t)}function T1(C,H){var V=0;return C.x<H.min.x?V|=1:C.x>H.max.x&&(V|=2),C.y<H.min.y?V|=4:C.y>H.max.y&&(V|=8),V}function y4(C,H){var V=H.x-C.x,e=H.y-C.y;return V*V+e*e}function o2(C,H,V,e){var t=H.x,i=H.y,A=V.x-t,d=V.y-i,p=A*A+d*d,m;return p>0&&(m=((C.x-t)*A+(C.y-i)*d)/p,m>1?(t=V.x,i=V.y):m>0&&(t+=A*m,i+=d*m)),A=C.x-t,d=C.y-i,e?A*A+d*d:new y(t,i)}function r1(C){return!i1(C[0])||typeof C[0][0]!="object"&&typeof C[0][0]<"u"}function J3(C){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),r1(C)}function X3(C,H){var V,e,t,i,A,d,p,m;if(!C||C.length===0)throw new Error("latlngs not passed");r1(C)||(console.warn("latlngs are not flat! Only the first ring will be used"),C=C[0]);var u=P([0,0]),f=$(C),k=f.getNorthWest().distanceTo(f.getSouthWest())*f.getNorthEast().distanceTo(f.getNorthWest());k<1700&&(u=y5(C));var j=C.length,Q=[];for(V=0;V<j;V++){var M1=P(C[V]);Q.push(H.project(P([M1.lat-u.lat,M1.lng-u.lng])))}for(V=0,e=0;V<j-1;V++)e+=Q[V].distanceTo(Q[V+1])/2;if(e===0)m=Q[0];else for(V=0,i=0;V<j-1;V++)if(A=Q[V],d=Q[V+1],t=A.distanceTo(d),i+=t,i>e){p=(i-e)/t,m=[d.x-p*(d.x-A.x),d.y-p*(d.y-A.y)];break}var C1=H.unproject(O(m));return P([C1.lat+u.lat,C1.lng+u.lng])}var w4={__proto__:null,simplify:K3,pointToSegmentDistance:q3,closestPointOnSegment:g4,clipSegment:Y3,_getEdgeIntersection:T2,_getBitCode:T1,_sqClosestPointOnSegment:o2,isFlat:r1,_flat:J3,polylineCenter:X3},b5={project:function(C){return new y(C.lng,C.lat)},unproject:function(C){return new F(C.y,C.x)},bounds:new z([-180,-90],[180,90])},k5={R:6378137,R_MINOR:6356752314245179e-9,bounds:new z([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(C){var H=Math.PI/180,V=this.R,e=C.lat*H,t=this.R_MINOR/V,i=Math.sqrt(1-t*t),A=i*Math.sin(e),d=Math.tan(Math.PI/4-e/2)/Math.pow((1-A)/(1+A),i/2);return e=-V*Math.log(Math.max(d,1e-10)),new y(C.lng*H*V,e)},unproject:function(C){for(var H=180/Math.PI,V=this.R,e=this.R_MINOR/V,t=Math.sqrt(1-e*e),i=Math.exp(-C.y/V),A=Math.PI/2-2*Math.atan(i),d=0,p=.1,m;d<15&&Math.abs(p)>1e-7;d++)m=t*Math.sin(A),m=Math.pow((1-m)/(1+m),t/2),p=Math.PI/2-2*Math.atan(i*m)-A,A+=p;return new F(A*H,C.x*H/V)}},b4={__proto__:null,LonLat:b5,Mercator:k5,SphericalMercator:e5},k4=M({},S1,{code:"EPSG:3395",projection:k5,transformation:(function(){var C=.5/(Math.PI*k5.R);return C2(C,.5,-C,.5)})()}),C0=M({},S1,{code:"EPSG:4326",projection:b5,transformation:C2(1/180,1,-1/180,.5)}),P4=M({},m1,{projection:b5,transformation:C2(1,0,-1,0),scale:function(C){return Math.pow(2,C)},zoom:function(C){return Math.log(C)/Math.LN2},distance:function(C,H){var V=H.lng-C.lng,e=H.lat-C.lat;return Math.sqrt(V*V+e*e)},infinite:!0});m1.Earth=S1,m1.EPSG3395=k4,m1.EPSG3857=r5,m1.EPSG900913=D7,m1.EPSG4326=C0,m1.Simple=P4;var a1=X1.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(C){return C.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(C){return C&&C.removeLayer(this),this},getPane:function(C){return this._map.getPane(C?this.options[C]||C:this.options.pane)},addInteractiveTarget:function(C){return this._map._targets[s(C)]=this,this},removeInteractiveTarget:function(C){return delete this._map._targets[s(C)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(C){var H=C.target;if(H.hasLayer(this)){if(this._map=H,this._zoomAnimated=H._zoomAnimated,this.getEvents){var V=this.getEvents();H.on(V,this),this.once("remove",function(){H.off(V,this)},this)}this.onAdd(H),this.fire("add"),H.fire("layeradd",{layer:this})}}});T.include({addLayer:function(C){if(!C._layerAdd)throw new Error("The provided object is not a Layer.");var H=s(C);return this._layers[H]?this:(this._layers[H]=C,C._mapToAdd=this,C.beforeAdd&&C.beforeAdd(this),this.whenReady(C._layerAdd,C),this)},removeLayer:function(C){var H=s(C);return this._layers[H]?(this._loaded&&C.onRemove(this),delete this._layers[H],this._loaded&&(this.fire("layerremove",{layer:C}),C.fire("remove")),C._map=C._mapToAdd=null,this):this},hasLayer:function(C){return s(C)in this._layers},eachLayer:function(C,H){for(var V in this._layers)C.call(H,this._layers[V]);return this},_addLayers:function(C){C=C?i1(C)?C:[C]:[];for(var H=0,V=C.length;H<V;H++)this.addLayer(C[H])},_addZoomLimit:function(C){(!isNaN(C.options.maxZoom)||!isNaN(C.options.minZoom))&&(this._zoomBoundLayers[s(C)]=C,this._updateZoomLevels())},_removeZoomLimit:function(C){var H=s(C);this._zoomBoundLayers[H]&&(delete this._zoomBoundLayers[H],this._updateZoomLevels())},_updateZoomLevels:function(){var C=1/0,H=-1/0,V=this._getZoomSpan();for(var e in this._zoomBoundLayers){var t=this._zoomBoundLayers[e].options;C=t.minZoom===void 0?C:Math.min(C,t.minZoom),H=t.maxZoom===void 0?H:Math.max(H,t.maxZoom)}this._layersMaxZoom=H===-1/0?void 0:H,this._layersMinZoom=C===1/0?void 0:C,V!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var U1=a1.extend({initialize:function(C,H){B(this,H),this._layers={};var V,e;if(C)for(V=0,e=C.length;V<e;V++)this.addLayer(C[V])},addLayer:function(C){var H=this.getLayerId(C);return this._layers[H]=C,this._map&&this._map.addLayer(C),this},removeLayer:function(C){var H=C in this._layers?C:this.getLayerId(C);return this._map&&this._layers[H]&&this._map.removeLayer(this._layers[H]),delete this._layers[H],this},hasLayer:function(C){var H=typeof C=="number"?C:this.getLayerId(C);return H in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(C){var H=Array.prototype.slice.call(arguments,1),V,e;for(V in this._layers)e=this._layers[V],e[C]&&e[C].apply(e,H);return this},onAdd:function(C){this.eachLayer(C.addLayer,C)},onRemove:function(C){this.eachLayer(C.removeLayer,C)},eachLayer:function(C,H){for(var V in this._layers)C.call(H,this._layers[V]);return this},getLayer:function(C){return this._layers[C]},getLayers:function(){var C=[];return this.eachLayer(C.push,C),C},setZIndex:function(C){return this.invoke("setZIndex",C)},getLayerId:function(C){return s(C)}}),T4=function(C,H){return new U1(C,H)},v1=U1.extend({addLayer:function(C){return this.hasLayer(C)?this:(C.addEventParent(this),U1.prototype.addLayer.call(this,C),this.fire("layeradd",{layer:C}))},removeLayer:function(C){return this.hasLayer(C)?(C in this._layers&&(C=this._layers[C]),C.removeEventParent(this),U1.prototype.removeLayer.call(this,C),this.fire("layerremove",{layer:C})):this},setStyle:function(C){return this.invoke("setStyle",C)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var C=new X;for(var H in this._layers){var V=this._layers[H];C.extend(V.getBounds?V.getBounds():V.getLatLng())}return C}}),B4=function(C,H){return new v1(C,H)},G1=s1.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(C){B(this,C)},createIcon:function(C){return this._createIcon("icon",C)},createShadow:function(C){return this._createIcon("shadow",C)},_createIcon:function(C,H){var V=this._getIconUrl(C);if(!V){if(C==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var e=this._createImg(V,H&&H.tagName==="IMG"?H:null);return this._setIconStyles(e,C),(this.options.crossOrigin||this.options.crossOrigin==="")&&(e.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),e},_setIconStyles:function(C,H){var V=this.options,e=V[H+"Size"];typeof e=="number"&&(e=[e,e]);var t=O(e),i=O(H==="shadow"&&V.shadowAnchor||V.iconAnchor||t&&t.divideBy(2,!0));C.className="leaflet-marker-"+H+" "+(V.className||""),i&&(C.style.marginLeft=-i.x+"px",C.style.marginTop=-i.y+"px"),t&&(C.style.width=t.x+"px",C.style.height=t.y+"px")},_createImg:function(C,H){return H=H||document.createElement("img"),H.src=C,H},_getIconUrl:function(C){return Z.retina&&this.options[C+"RetinaUrl"]||this.options[C+"Url"]}});function R4(C){return new G1(C)}var a2=G1.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(C){return typeof a2.imagePath!="string"&&(a2.imagePath=this._detectIconPath()),(this.options.imagePath||a2.imagePath)+G1.prototype._getIconUrl.call(this,C)},_stripUrl:function(C){var H=function(V,e,t){var i=e.exec(V);return i&&i[t]};return C=H(C,/^url\((['"])?(.+)\1\)$/,2),C&&H(C,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var C=R("div","leaflet-default-icon-path",document.body),H=L2(C,"background-image")||L2(C,"backgroundImage");if(document.body.removeChild(C),H=this._stripUrl(H),H)return H;var V=document.querySelector('link[href$="leaflet.css"]');return V?V.href.substring(0,V.href.length-11-1):""}}),H0=d1.extend({initialize:function(C){this._marker=C},addHooks:function(){var C=this._marker._icon;this._draggable||(this._draggable=new f1(C,C,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),b(C,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&N(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(C){var H=this._marker,V=H._map,e=this._marker.options.autoPanSpeed,t=this._marker.options.autoPanPadding,i=b1(H._icon),A=V.getPixelBounds(),d=V.getPixelOrigin(),p=J(A.min._subtract(d).add(t),A.max._subtract(d).subtract(t));if(!p.contains(i)){var m=O((Math.max(p.max.x,i.x)-p.max.x)/(A.max.x-p.max.x)-(Math.min(p.min.x,i.x)-p.min.x)/(A.min.x-p.min.x),(Math.max(p.max.y,i.y)-p.max.y)/(A.max.y-p.max.y)-(Math.min(p.min.y,i.y)-p.min.y)/(A.min.y-p.min.y)).multiplyBy(e);V.panBy(m,{animate:!1}),this._draggable._newPos._add(m),this._draggable._startPos._add(m),U(H._icon,this._draggable._newPos),this._onDrag(C),this._panRequest=Y(this._adjustPan.bind(this,C))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(C){this._marker.options.autoPan&&(e1(this._panRequest),this._panRequest=Y(this._adjustPan.bind(this,C)))},_onDrag:function(C){var H=this._marker,V=H._shadow,e=b1(H._icon),t=H._map.layerPointToLatLng(e);V&&U(V,e),H._latlng=t,C.latlng=t,C.oldLatLng=this._oldLatLng,H.fire("move",C).fire("drag",C)},_onDragEnd:function(C){e1(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",C)}}),B2=a1.extend({options:{icon:new a2,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(C,H){B(this,H),this._latlng=P(C)},onAdd:function(C){this._zoomAnimated=this._zoomAnimated&&C.options.markerZoomAnimation,this._zoomAnimated&&C.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(C){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&C.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(C){var H=this._latlng;return this._latlng=P(C),this.update(),this.fire("move",{oldLatLng:H,latlng:this._latlng})},setZIndexOffset:function(C){return this.options.zIndexOffset=C,this.update()},getIcon:function(){return this.options.icon},setIcon:function(C){return this.options.icon=C,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var C=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(C)}return this},_initIcon:function(){var C=this.options,H="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),V=C.icon.createIcon(this._icon),e=!1;V!==this._icon&&(this._icon&&this._removeIcon(),e=!0,C.title&&(V.title=C.title),V.tagName==="IMG"&&(V.alt=C.alt||"")),b(V,H),C.keyboard&&(V.tabIndex="0",V.setAttribute("role","button")),this._icon=V,C.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&w(V,"focus",this._panOnFocus,this);var t=C.icon.createShadow(this._shadow),i=!1;t!==this._shadow&&(this._removeShadow(),i=!0),t&&(b(t,H),t.alt=""),this._shadow=t,C.opacity<1&&this._updateOpacity(),e&&this.getPane().appendChild(this._icon),this._initInteraction(),t&&i&&this.getPane(C.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&E(this._icon,"focus",this._panOnFocus,this),I(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&I(this._shadow),this._shadow=null},_setPos:function(C){this._icon&&U(this._icon,C),this._shadow&&U(this._shadow,C),this._zIndex=C.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(C){this._icon&&(this._icon.style.zIndex=this._zIndex+C)},_animateZoom:function(C){var H=this._map._latLngToNewLayerPoint(this._latlng,C.zoom,C.center).round();this._setPos(H)},_initInteraction:function(){if(this.options.interactive&&(b(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),H0)){var C=this.options.draggable;this.dragging&&(C=this.dragging.enabled(),this.dragging.disable()),this.dragging=new H0(this),C&&this.dragging.enable()}},setOpacity:function(C){return this.options.opacity=C,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var C=this.options.opacity;this._icon&&t1(this._icon,C),this._shadow&&t1(this._shadow,C)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var C=this._map;if(C){var H=this.options.icon.options,V=H.iconSize?O(H.iconSize):O(0,0),e=H.iconAnchor?O(H.iconAnchor):O(0,0);C.panInside(this._latlng,{paddingTopLeft:e,paddingBottomRight:V.subtract(e)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function F4(C,H){return new B2(C,H)}var g1=a1.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(C){this._renderer=C.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(C){return B(this,C),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&C&&Object.prototype.hasOwnProperty.call(C,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),R2=g1.extend({options:{fill:!0,radius:10},initialize:function(C,H){B(this,H),this._latlng=P(C),this._radius=this.options.radius},setLatLng:function(C){var H=this._latlng;return this._latlng=P(C),this.redraw(),this.fire("move",{oldLatLng:H,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(C){return this.options.radius=this._radius=C,this.redraw()},getRadius:function(){return this._radius},setStyle:function(C){var H=C&&C.radius||this._radius;return g1.prototype.setStyle.call(this,C),this.setRadius(H),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var C=this._radius,H=this._radiusY||C,V=this._clickTolerance(),e=[C+V,H+V];this._pxBounds=new z(this._point.subtract(e),this._point.add(e))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(C){return C.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function E4(C,H){return new R2(C,H)}var P5=R2.extend({initialize:function(C,H,V){if(typeof H=="number"&&(H=M({},V,{radius:H})),B(this,H),this._latlng=P(C),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(C){return this._mRadius=C,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var C=[this._radius,this._radiusY||this._radius];return new X(this._map.layerPointToLatLng(this._point.subtract(C)),this._map.layerPointToLatLng(this._point.add(C)))},setStyle:g1.prototype.setStyle,_project:function(){var C=this._latlng.lng,H=this._latlng.lat,V=this._map,e=V.options.crs;if(e.distance===S1.distance){var t=Math.PI/180,i=this._mRadius/S1.R/t,A=V.project([H+i,C]),d=V.project([H-i,C]),p=A.add(d).divideBy(2),m=V.unproject(p).lat,u=Math.acos((Math.cos(i*t)-Math.sin(H*t)*Math.sin(m*t))/(Math.cos(H*t)*Math.cos(m*t)))/t;(isNaN(u)||u===0)&&(u=i/Math.cos(Math.PI/180*H)),this._point=p.subtract(V.getPixelOrigin()),this._radius=isNaN(u)?0:p.x-V.project([m,C-u]).x,this._radiusY=p.y-A.y}else{var f=e.unproject(e.project(this._latlng).subtract([this._mRadius,0]));this._point=V.latLngToLayerPoint(this._latlng),this._radius=this._point.x-V.latLngToLayerPoint(f).x}this._updateBounds()}});function D4(C,H,V){return new P5(C,H,V)}var x1=g1.extend({options:{smoothFactor:1,noClip:!1},initialize:function(C,H){B(this,H),this._setLatLngs(C)},getLatLngs:function(){return this._latlngs},setLatLngs:function(C){return this._setLatLngs(C),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(C){for(var H=1/0,V=null,e=o2,t,i,A=0,d=this._parts.length;A<d;A++)for(var p=this._parts[A],m=1,u=p.length;m<u;m++){t=p[m-1],i=p[m];var f=e(C,t,i,!0);f<H&&(H=f,V=e(C,t,i))}return V&&(V.distance=Math.sqrt(H)),V},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return X3(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(C,H){return H=H||this._defaultShape(),C=P(C),H.push(C),this._bounds.extend(C),this.redraw()},_setLatLngs:function(C){this._bounds=new X,this._latlngs=this._convertLatLngs(C)},_defaultShape:function(){return r1(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(C){for(var H=[],V=r1(C),e=0,t=C.length;e<t;e++)V?(H[e]=P(C[e]),this._bounds.extend(H[e])):H[e]=this._convertLatLngs(C[e]);return H},_project:function(){var C=new z;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,C),this._bounds.isValid()&&C.isValid()&&(this._rawPxBounds=C,this._updateBounds())},_updateBounds:function(){var C=this._clickTolerance(),H=new y(C,C);this._rawPxBounds&&(this._pxBounds=new z([this._rawPxBounds.min.subtract(H),this._rawPxBounds.max.add(H)]))},_projectLatlngs:function(C,H,V){var e=C[0]instanceof F,t=C.length,i,A;if(e){for(A=[],i=0;i<t;i++)A[i]=this._map.latLngToLayerPoint(C[i]),V.extend(A[i]);H.push(A)}else for(i=0;i<t;i++)this._projectLatlngs(C[i],H,V)},_clipPoints:function(){var C=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(C))){if(this.options.noClip){this._parts=this._rings;return}var H=this._parts,V,e,t,i,A,d,p;for(V=0,t=0,i=this._rings.length;V<i;V++)for(p=this._rings[V],e=0,A=p.length;e<A-1;e++)d=Y3(p[e],p[e+1],C,e,!0),d&&(H[t]=H[t]||[],H[t].push(d[0]),(d[1]!==p[e+1]||e===A-2)&&(H[t].push(d[1]),t++))}},_simplifyPoints:function(){for(var C=this._parts,H=this.options.smoothFactor,V=0,e=C.length;V<e;V++)C[V]=K3(C[V],H)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(C,H){var V,e,t,i,A,d,p=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(C))return!1;for(V=0,i=this._parts.length;V<i;V++)for(d=this._parts[V],e=0,A=d.length,t=A-1;e<A;t=e++)if(!(!H&&e===0)&&q3(C,d[t],d[e])<=p)return!0;return!1}});function z4(C,H){return new x1(C,H)}x1._flat=J3;var Q1=x1.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return Q3(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(C){var H=x1.prototype._convertLatLngs.call(this,C),V=H.length;return V>=2&&H[0]instanceof F&&H[0].equals(H[V-1])&&H.pop(),H},_setLatLngs:function(C){x1.prototype._setLatLngs.call(this,C),r1(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return r1(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var C=this._renderer._bounds,H=this.options.weight,V=new y(H,H);if(C=new z(C.min.subtract(V),C.max.add(V)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(C))){if(this.options.noClip){this._parts=this._rings;return}for(var e=0,t=this._rings.length,i;e<t;e++)i=G3(this._rings[e],C,!0),i.length&&this._parts.push(i)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(C){var H=!1,V,e,t,i,A,d,p,m;if(!this._pxBounds||!this._pxBounds.contains(C))return!1;for(i=0,p=this._parts.length;i<p;i++)for(V=this._parts[i],A=0,m=V.length,d=m-1;A<m;d=A++)e=V[A],t=V[d],e.y>C.y!=t.y>C.y&&C.x<(t.x-e.x)*(C.y-e.y)/(t.y-e.y)+e.x&&(H=!H);return H||x1.prototype._containsPoint.call(this,C,!0)}});function I4(C,H){return new Q1(C,H)}var u1=v1.extend({initialize:function(C,H){B(this,H),this._layers={},C&&this.addData(C)},addData:function(C){var H=i1(C)?C:C.features,V,e,t;if(H){for(V=0,e=H.length;V<e;V++)t=H[V],(t.geometries||t.geometry||t.features||t.coordinates)&&this.addData(t);return this}var i=this.options;if(i.filter&&!i.filter(C))return this;var A=F2(C,i);return A?(A.feature=z2(C),A.defaultOptions=A.options,this.resetStyle(A),i.onEachFeature&&i.onEachFeature(C,A),this.addLayer(A)):this},resetStyle:function(C){return C===void 0?this.eachLayer(this.resetStyle,this):(C.options=M({},C.defaultOptions),this._setLayerStyle(C,this.options.style),this)},setStyle:function(C){return this.eachLayer(function(H){this._setLayerStyle(H,C)},this)},_setLayerStyle:function(C,H){C.setStyle&&(typeof H=="function"&&(H=H(C.feature)),C.setStyle(H))}});function F2(C,H){var V=C.type==="Feature"?C.geometry:C,e=V?V.coordinates:null,t=[],i=H&&H.pointToLayer,A=H&&H.coordsToLatLng||T5,d,p,m,u;if(!e&&!V)return null;switch(V.type){case"Point":return d=A(e),V0(i,C,d,H);case"MultiPoint":for(m=0,u=e.length;m<u;m++)d=A(e[m]),t.push(V0(i,C,d,H));return new v1(t);case"LineString":case"MultiLineString":return p=E2(e,V.type==="LineString"?0:1,A),new x1(p,H);case"Polygon":case"MultiPolygon":return p=E2(e,V.type==="Polygon"?1:2,A),new Q1(p,H);case"GeometryCollection":for(m=0,u=V.geometries.length;m<u;m++){var f=F2({geometry:V.geometries[m],type:"Feature",properties:C.properties},H);f&&t.push(f)}return new v1(t);case"FeatureCollection":for(m=0,u=V.features.length;m<u;m++){var k=F2(V.features[m],H);k&&t.push(k)}return new v1(t);default:throw new Error("Invalid GeoJSON object.")}}function V0(C,H,V,e){return C?C(H,V):new B2(V,e&&e.markersInheritOptions&&e)}function T5(C){return new F(C[1],C[0],C[2])}function E2(C,H,V){for(var e=[],t=0,i=C.length,A;t<i;t++)A=H?E2(C[t],H-1,V):(V||T5)(C[t]),e.push(A);return e}function B5(C,H){return C=P(C),C.alt!==void 0?[_(C.lng,H),_(C.lat,H),_(C.alt,H)]:[_(C.lng,H),_(C.lat,H)]}function D2(C,H,V,e){for(var t=[],i=0,A=C.length;i<A;i++)t.push(H?D2(C[i],r1(C[i])?0:H-1,V,e):B5(C[i],e));return!H&&V&&t.length>0&&t.push(t[0].slice()),t}function K1(C,H){return C.feature?M({},C.feature,{geometry:H}):z2(H)}function z2(C){return C.type==="Feature"||C.type==="FeatureCollection"?C:{type:"Feature",properties:{},geometry:C}}var R5={toGeoJSON:function(C){return K1(this,{type:"Point",coordinates:B5(this.getLatLng(),C)})}};B2.include(R5),P5.include(R5),R2.include(R5),x1.include({toGeoJSON:function(C){var H=!r1(this._latlngs),V=D2(this._latlngs,H?1:0,!1,C);return K1(this,{type:(H?"Multi":"")+"LineString",coordinates:V})}}),Q1.include({toGeoJSON:function(C){var H=!r1(this._latlngs),V=H&&!r1(this._latlngs[0]),e=D2(this._latlngs,V?2:H?1:0,!0,C);return H||(e=[e]),K1(this,{type:(V?"Multi":"")+"Polygon",coordinates:e})}}),U1.include({toMultiPoint:function(C){var H=[];return this.eachLayer(function(V){H.push(V.toGeoJSON(C).geometry.coordinates)}),K1(this,{type:"MultiPoint",coordinates:H})},toGeoJSON:function(C){var H=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(H==="MultiPoint")return this.toMultiPoint(C);var V=H==="GeometryCollection",e=[];return this.eachLayer(function(t){if(t.toGeoJSON){var i=t.toGeoJSON(C);if(V)e.push(i.geometry);else{var A=z2(i);A.type==="FeatureCollection"?e.push.apply(e,A.features):e.push(A)}}}),V?K1(this,{geometries:e,type:"GeometryCollection"}):{type:"FeatureCollection",features:e}}});function L0(C,H){return new u1(C,H)}var N4=L0,I2=a1.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(C,H,V){this._url=C,this._bounds=$(H),B(this,V)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(b(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){I(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(C){return this.options.opacity=C,this._image&&this._updateOpacity(),this},setStyle:function(C){return C.opacity&&this.setOpacity(C.opacity),this},bringToFront:function(){return this._map&&W1(this._image),this},bringToBack:function(){return this._map&&$1(this._image),this},setUrl:function(C){return this._url=C,this._image&&(this._image.src=C),this},setBounds:function(C){return this._bounds=$(C),this._map&&this._reset(),this},getEvents:function(){var C={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(C.zoomanim=this._animateZoom),C},setZIndex:function(C){return this.options.zIndex=C,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var C=this._url.tagName==="IMG",H=this._image=C?this._url:R("img");if(b(H,"leaflet-image-layer"),this._zoomAnimated&&b(H,"leaflet-zoom-animated"),this.options.className&&b(H,this.options.className),H.onselectstart=S,H.onmousemove=S,H.onload=n(this.fire,this,"load"),H.onerror=n(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(H.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),C){this._url=H.src;return}H.src=this._url,H.alt=this.options.alt},_animateZoom:function(C){var H=this._map.getZoomScale(C.zoom),V=this._map._latLngBoundsToNewLayerBounds(this._bounds,C.zoom,C.center).min;w1(this._image,V,H)},_reset:function(){var C=this._image,H=new z(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),V=H.getSize();U(C,H.min),C.style.width=V.x+"px",C.style.height=V.y+"px"},_updateOpacity:function(){t1(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var C=this.options.errorOverlayUrl;C&&this._url!==C&&(this._url=C,this._image.src=C)},getCenter:function(){return this._bounds.getCenter()}}),W4=function(C,H,V){return new I2(C,H,V)},e0=I2.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var C=this._url.tagName==="VIDEO",H=this._image=C?this._url:R("video");if(b(H,"leaflet-image-layer"),this._zoomAnimated&&b(H,"leaflet-zoom-animated"),this.options.className&&b(H,this.options.className),H.onselectstart=S,H.onmousemove=S,H.onloadeddata=n(this.fire,this,"load"),C){for(var V=H.getElementsByTagName("source"),e=[],t=0;t<V.length;t++)e.push(V[t].src);this._url=V.length>0?e:[H.src];return}i1(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(H.style,"objectFit")&&(H.style.objectFit="fill"),H.autoplay=!!this.options.autoplay,H.loop=!!this.options.loop,H.muted=!!this.options.muted,H.playsInline=!!this.options.playsInline;for(var i=0;i<this._url.length;i++){var A=R("source");A.src=this._url[i],H.appendChild(A)}}});function $4(C,H,V){return new e0(C,H,V)}var t0=I2.extend({_initImage:function(){var C=this._image=this._url;b(C,"leaflet-image-layer"),this._zoomAnimated&&b(C,"leaflet-zoom-animated"),this.options.className&&b(C,this.options.className),C.onselectstart=S,C.onmousemove=S}});function U4(C,H,V){return new t0(C,H,V)}var p1=a1.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(C,H){C&&(C instanceof F||i1(C))?(this._latlng=P(C),B(this,H)):(B(this,C),this._source=H),this.options.content&&(this._content=this.options.content)},openOn:function(C){return C=arguments.length?C:this._source._map,C.hasLayer(this)||C.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(C){return this._map?this.close():(arguments.length?this._source=C:C=this._source,this._prepareOpen(),this.openOn(C._map)),this},onAdd:function(C){this._zoomAnimated=C._zoomAnimated,this._container||this._initLayout(),C._fadeAnimated&&t1(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),C._fadeAnimated&&t1(this._container,1),this.bringToFront(),this.options.interactive&&(b(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(C){C._fadeAnimated?(t1(this._container,0),this._removeTimeout=setTimeout(n(I,void 0,this._container),200)):I(this._container),this.options.interactive&&(N(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(C){return this._latlng=P(C),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(C){return this._content=C,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var C={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(C.zoomanim=this._animateZoom),C},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&W1(this._container),this},bringToBack:function(){return this._map&&$1(this._container),this},_prepareOpen:function(C){var H=this._source;if(!H._map)return!1;if(H instanceof v1){H=null;var V=this._source._layers;for(var e in V)if(V[e]._map){H=V[e];break}if(!H)return!1;this._source=H}if(!C)if(H.getCenter)C=H.getCenter();else if(H.getLatLng)C=H.getLatLng();else if(H.getBounds)C=H.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(C),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var C=this._contentNode,H=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof H=="string")C.innerHTML=H;else{for(;C.hasChildNodes();)C.removeChild(C.firstChild);C.appendChild(H)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var C=this._map.latLngToLayerPoint(this._latlng),H=O(this.options.offset),V=this._getAnchor();this._zoomAnimated?U(this._container,C.add(V)):H=H.add(C).add(V);var e=this._containerBottom=-H.y,t=this._containerLeft=-Math.round(this._containerWidth/2)+H.x;this._container.style.bottom=e+"px",this._container.style.left=t+"px"}},_getAnchor:function(){return[0,0]}});T.include({_initOverlay:function(C,H,V,e){var t=H;return t instanceof C||(t=new C(e).setContent(H)),V&&t.setLatLng(V),t}}),a1.include({_initOverlay:function(C,H,V,e){var t=V;return t instanceof C?(B(t,e),t._source=this):(t=H&&!e?H:new C(e,this),t.setContent(V)),t}});var N2=p1.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(C){return C=arguments.length?C:this._source._map,!C.hasLayer(this)&&C._popup&&C._popup.options.autoClose&&C.removeLayer(C._popup),C._popup=this,p1.prototype.openOn.call(this,C)},onAdd:function(C){p1.prototype.onAdd.call(this,C),C.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof g1||this._source.on("preclick",k1))},onRemove:function(C){p1.prototype.onRemove.call(this,C),C.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof g1||this._source.off("preclick",k1))},getEvents:function(){var C=p1.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(C.preclick=this.close),this.options.keepInView&&(C.moveend=this._adjustPan),C},_initLayout:function(){var C="leaflet-popup",H=this._container=R("div",C+" "+(this.options.className||"")+" leaflet-zoom-animated"),V=this._wrapper=R("div",C+"-content-wrapper",H);if(this._contentNode=R("div",C+"-content",V),M2(H),f5(this._contentNode),w(H,"contextmenu",k1),this._tipContainer=R("div",C+"-tip-container",H),this._tip=R("div",C+"-tip",this._tipContainer),this.options.closeButton){var e=this._closeButton=R("a",C+"-close-button",H);e.setAttribute("role","button"),e.setAttribute("aria-label","Close popup"),e.href="#close",e.innerHTML='<span aria-hidden="true">&#215;</span>',w(e,"click",function(t){K(t),this.close()},this)}},_updateLayout:function(){var C=this._contentNode,H=C.style;H.width="",H.whiteSpace="nowrap";var V=C.offsetWidth;V=Math.min(V,this.options.maxWidth),V=Math.max(V,this.options.minWidth),H.width=V+1+"px",H.whiteSpace="",H.height="";var e=C.offsetHeight,t=this.options.maxHeight,i="leaflet-popup-scrolled";t&&e>t?(H.height=t+"px",b(C,i)):N(C,i),this._containerWidth=this._container.offsetWidth},_animateZoom:function(C){var H=this._map._latLngToNewLayerPoint(this._latlng,C.zoom,C.center),V=this._getAnchor();U(this._container,H.add(V))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var C=this._map,H=parseInt(L2(this._container,"marginBottom"),10)||0,V=this._container.offsetHeight+H,e=this._containerWidth,t=new y(this._containerLeft,-V-this._containerBottom);t._add(b1(this._container));var i=C.layerPointToContainerPoint(t),A=O(this.options.autoPanPadding),d=O(this.options.autoPanPaddingTopLeft||A),p=O(this.options.autoPanPaddingBottomRight||A),m=C.getSize(),u=0,f=0;i.x+e+p.x>m.x&&(u=i.x+e-m.x+p.x),i.x-u-d.x<0&&(u=i.x-d.x),i.y+V+p.y>m.y&&(f=i.y+V-m.y+p.y),i.y-f-d.y<0&&(f=i.y-d.y),(u||f)&&(this.options.keepInView&&(this._autopanning=!0),C.fire("autopanstart").panBy([u,f]))}},_getAnchor:function(){return O(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),G4=function(C,H){return new N2(C,H)};T.mergeOptions({closePopupOnClick:!0}),T.include({openPopup:function(C,H,V){return this._initOverlay(N2,C,H,V).openOn(this),this},closePopup:function(C){return C=arguments.length?C:this._popup,C&&C.close(),this}}),a1.include({bindPopup:function(C,H){return this._popup=this._initOverlay(N2,this._popup,C,H),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(C){return this._popup&&(this instanceof v1||(this._popup._source=this),this._popup._prepareOpen(C||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(C){return this._popup&&this._popup.setContent(C),this},getPopup:function(){return this._popup},_openPopup:function(C){if(!(!this._popup||!this._map)){P1(C);var H=C.layer||C.target;if(this._popup._source===H&&!(H instanceof g1)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(C.latlng);return}this._popup._source=H,this.openPopup(C.latlng)}},_movePopup:function(C){this._popup.setLatLng(C.latlng)},_onKeyPress:function(C){C.originalEvent.keyCode===13&&this._openPopup(C)}});var W2=p1.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(C){p1.prototype.onAdd.call(this,C),this.setOpacity(this.options.opacity),C.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(C){p1.prototype.onRemove.call(this,C),C.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var C=p1.prototype.getEvents.call(this);return this.options.permanent||(C.preclick=this.close),C},_initLayout:function(){var C="leaflet-tooltip",H=C+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=R("div",H),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+s(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(C){var H,V,e=this._map,t=this._container,i=e.latLngToContainerPoint(e.getCenter()),A=e.layerPointToContainerPoint(C),d=this.options.direction,p=t.offsetWidth,m=t.offsetHeight,u=O(this.options.offset),f=this._getAnchor();d==="top"?(H=p/2,V=m):d==="bottom"?(H=p/2,V=0):d==="center"?(H=p/2,V=m/2):d==="right"?(H=0,V=m/2):d==="left"?(H=p,V=m/2):A.x<i.x?(d="right",H=0,V=m/2):(d="left",H=p+(u.x+f.x)*2,V=m/2),C=C.subtract(O(H,V,!0)).add(u).add(f),N(t,"leaflet-tooltip-right"),N(t,"leaflet-tooltip-left"),N(t,"leaflet-tooltip-top"),N(t,"leaflet-tooltip-bottom"),b(t,"leaflet-tooltip-"+d),U(t,C)},_updatePosition:function(){var C=this._map.latLngToLayerPoint(this._latlng);this._setPosition(C)},setOpacity:function(C){this.options.opacity=C,this._container&&t1(this._container,C)},_animateZoom:function(C){var H=this._map._latLngToNewLayerPoint(this._latlng,C.zoom,C.center);this._setPosition(H)},_getAnchor:function(){return O(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),Q4=function(C,H){return new W2(C,H)};T.include({openTooltip:function(C,H,V){return this._initOverlay(W2,C,H,V).openOn(this),this},closeTooltip:function(C){return C.close(),this}}),a1.include({bindTooltip:function(C,H){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(W2,this._tooltip,C,H),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(C){if(!(!C&&this._tooltipHandlersAdded)){var H=C?"off":"on",V={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?V.add=this._openTooltip:(V.mouseover=this._openTooltip,V.mouseout=this.closeTooltip,V.click=this._openTooltip,this._map?this._addFocusListeners():V.add=this._addFocusListeners),this._tooltip.options.sticky&&(V.mousemove=this._moveTooltip),this[H](V),this._tooltipHandlersAdded=!C}},openTooltip:function(C){return this._tooltip&&(this instanceof v1||(this._tooltip._source=this),this._tooltip._prepareOpen(C)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(C){return this._tooltip&&this._tooltip.setContent(C),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(C){var H=typeof C.getElement=="function"&&C.getElement();H&&(w(H,"focus",function(){this._tooltip._source=C,this.openTooltip()},this),w(H,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(C){var H=typeof C.getElement=="function"&&C.getElement();H&&H.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(C){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var H=this;this._map.once("moveend",function(){H._openOnceFlag=!1,H._openTooltip(C)});return}this._tooltip._source=C.layer||C.target,this.openTooltip(this._tooltip.options.sticky?C.latlng:void 0)}},_moveTooltip:function(C){var H=C.latlng,V,e;this._tooltip.options.sticky&&C.originalEvent&&(V=this._map.mouseEventToContainerPoint(C.originalEvent),e=this._map.containerPointToLayerPoint(V),H=this._map.layerPointToLatLng(e)),this._tooltip.setLatLng(H)}});var r0=G1.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(C){var H=C&&C.tagName==="DIV"?C:document.createElement("div"),V=this.options;if(V.html instanceof Element?(y2(H),H.appendChild(V.html)):H.innerHTML=V.html!==!1?V.html:"",V.bgPos){var e=O(V.bgPos);H.style.backgroundPosition=-e.x+"px "+-e.y+"px"}return this._setIconStyles(H,"icon"),H},createShadow:function(){return null}});function K4(C){return new r0(C)}G1.Default=a2;var n2=a1.extend({options:{tileSize:256,opacity:1,updateWhenIdle:Z.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(C){B(this,C)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(C){C._addZoomLimit(this)},onRemove:function(C){this._removeAllTiles(),I(this._container),C._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(W1(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&($1(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(C){return this.options.opacity=C,this._updateOpacity(),this},setZIndex:function(C){return this.options.zIndex=C,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var C=this._clampZoom(this._map.getZoom());C!==this._tileZoom&&(this._tileZoom=C,this._updateLevels()),this._update()}return this},getEvents:function(){var C={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=c(this._onMoveEnd,this.options.updateInterval,this)),C.move=this._onMove),this._zoomAnimated&&(C.zoomanim=this._animateZoom),C},createTile:function(){return document.createElement("div")},getTileSize:function(){var C=this.options.tileSize;return C instanceof y?C:new y(C,C)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(C){for(var H=this.getPane().children,V=-C(-1/0,1/0),e=0,t=H.length,i;e<t;e++)i=H[e].style.zIndex,H[e]!==this._container&&i&&(V=C(V,+i));isFinite(V)&&(this.options.zIndex=V+C(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!Z.ielt9){t1(this._container,this.options.opacity);var C=+new Date,H=!1,V=!1;for(var e in this._tiles){var t=this._tiles[e];if(!(!t.current||!t.loaded)){var i=Math.min(1,(C-t.loaded)/200);t1(t.el,i),i<1?H=!0:(t.active?V=!0:this._onOpaqueTile(t),t.active=!0)}}V&&!this._noPrune&&this._pruneTiles(),H&&(e1(this._fadeFrame),this._fadeFrame=Y(this._updateOpacity,this))}},_onOpaqueTile:S,_initContainer:function(){this._container||(this._container=R("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var C=this._tileZoom,H=this.options.maxZoom;if(C!==void 0){for(var V in this._levels)V=Number(V),this._levels[V].el.children.length||V===C?(this._levels[V].el.style.zIndex=H-Math.abs(C-V),this._onUpdateLevel(V)):(I(this._levels[V].el),this._removeTilesAtZoom(V),this._onRemoveLevel(V),delete this._levels[V]);var e=this._levels[C],t=this._map;return e||(e=this._levels[C]={},e.el=R("div","leaflet-tile-container leaflet-zoom-animated",this._container),e.el.style.zIndex=H,e.origin=t.project(t.unproject(t.getPixelOrigin()),C).round(),e.zoom=C,this._setZoomTransform(e,t.getCenter(),t.getZoom()),S(e.el.offsetWidth),this._onCreateLevel(e)),this._level=e,e}},_onUpdateLevel:S,_onRemoveLevel:S,_onCreateLevel:S,_pruneTiles:function(){if(this._map){var C,H,V=this._map.getZoom();if(V>this.options.maxZoom||V<this.options.minZoom){this._removeAllTiles();return}for(C in this._tiles)H=this._tiles[C],H.retain=H.current;for(C in this._tiles)if(H=this._tiles[C],H.current&&!H.active){var e=H.coords;this._retainParent(e.x,e.y,e.z,e.z-5)||this._retainChildren(e.x,e.y,e.z,e.z+2)}for(C in this._tiles)this._tiles[C].retain||this._removeTile(C)}},_removeTilesAtZoom:function(C){for(var H in this._tiles)this._tiles[H].coords.z===C&&this._removeTile(H)},_removeAllTiles:function(){for(var C in this._tiles)this._removeTile(C)},_invalidateAll:function(){for(var C in this._levels)I(this._levels[C].el),this._onRemoveLevel(Number(C)),delete this._levels[C];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(C,H,V,e){var t=Math.floor(C/2),i=Math.floor(H/2),A=V-1,d=new y(+t,+i);d.z=+A;var p=this._tileCoordsToKey(d),m=this._tiles[p];return m&&m.active?(m.retain=!0,!0):(m&&m.loaded&&(m.retain=!0),A>e?this._retainParent(t,i,A,e):!1)},_retainChildren:function(C,H,V,e){for(var t=2*C;t<2*C+2;t++)for(var i=2*H;i<2*H+2;i++){var A=new y(t,i);A.z=V+1;var d=this._tileCoordsToKey(A),p=this._tiles[d];if(p&&p.active){p.retain=!0;continue}else p&&p.loaded&&(p.retain=!0);V+1<e&&this._retainChildren(t,i,V+1,e)}},_resetView:function(C){var H=C&&(C.pinch||C.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),H,H)},_animateZoom:function(C){this._setView(C.center,C.zoom,!0,C.noUpdate)},_clampZoom:function(C){var H=this.options;return H.minNativeZoom!==void 0&&C<H.minNativeZoom?H.minNativeZoom:H.maxNativeZoom!==void 0&&H.maxNativeZoom<C?H.maxNativeZoom:C},_setView:function(C,H,V,e){var t=Math.round(H);this.options.maxZoom!==void 0&&t>this.options.maxZoom||this.options.minZoom!==void 0&&t<this.options.minZoom?t=void 0:t=this._clampZoom(t);var i=this.options.updateWhenZooming&&t!==this._tileZoom;(!e||i)&&(this._tileZoom=t,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),t!==void 0&&this._update(C),V||this._pruneTiles(),this._noPrune=!!V),this._setZoomTransforms(C,H)},_setZoomTransforms:function(C,H){for(var V in this._levels)this._setZoomTransform(this._levels[V],C,H)},_setZoomTransform:function(C,H,V){var e=this._map.getZoomScale(V,C.zoom),t=C.origin.multiplyBy(e).subtract(this._map._getNewPixelOrigin(H,V)).round();Z.any3d?w1(C.el,t,e):U(C.el,t)},_resetGrid:function(){var C=this._map,H=C.options.crs,V=this._tileSize=this.getTileSize(),e=this._tileZoom,t=this._map.getPixelWorldBounds(this._tileZoom);t&&(this._globalTileRange=this._pxBoundsToTileRange(t)),this._wrapX=H.wrapLng&&!this.options.noWrap&&[Math.floor(C.project([0,H.wrapLng[0]],e).x/V.x),Math.ceil(C.project([0,H.wrapLng[1]],e).x/V.y)],this._wrapY=H.wrapLat&&!this.options.noWrap&&[Math.floor(C.project([H.wrapLat[0],0],e).y/V.x),Math.ceil(C.project([H.wrapLat[1],0],e).y/V.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(C){var H=this._map,V=H._animatingZoom?Math.max(H._animateToZoom,H.getZoom()):H.getZoom(),e=H.getZoomScale(V,this._tileZoom),t=H.project(C,this._tileZoom).floor(),i=H.getSize().divideBy(e*2);return new z(t.subtract(i),t.add(i))},_update:function(C){var H=this._map;if(H){var V=this._clampZoom(H.getZoom());if(C===void 0&&(C=H.getCenter()),this._tileZoom!==void 0){var e=this._getTiledPixelBounds(C),t=this._pxBoundsToTileRange(e),i=t.getCenter(),A=[],d=this.options.keepBuffer,p=new z(t.getBottomLeft().subtract([d,-d]),t.getTopRight().add([d,-d]));if(!(isFinite(t.min.x)&&isFinite(t.min.y)&&isFinite(t.max.x)&&isFinite(t.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var m in this._tiles){var u=this._tiles[m].coords;(u.z!==this._tileZoom||!p.contains(new y(u.x,u.y)))&&(this._tiles[m].current=!1)}if(Math.abs(V-this._tileZoom)>1){this._setView(C,V);return}for(var f=t.min.y;f<=t.max.y;f++)for(var k=t.min.x;k<=t.max.x;k++){var j=new y(k,f);if(j.z=this._tileZoom,!!this._isValidTile(j)){var Q=this._tiles[this._tileCoordsToKey(j)];Q?Q.current=!0:A.push(j)}}if(A.sort(function(C1,j1){return C1.distanceTo(i)-j1.distanceTo(i)}),A.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var M1=document.createDocumentFragment();for(k=0;k<A.length;k++)this._addTile(A[k],M1);this._level.el.appendChild(M1)}}}},_isValidTile:function(C){var H=this._map.options.crs;if(!H.infinite){var V=this._globalTileRange;if(!H.wrapLng&&(C.x<V.min.x||C.x>V.max.x)||!H.wrapLat&&(C.y<V.min.y||C.y>V.max.y))return!1}if(!this.options.bounds)return!0;var e=this._tileCoordsToBounds(C);return $(this.options.bounds).overlaps(e)},_keyToBounds:function(C){return this._tileCoordsToBounds(this._keyToTileCoords(C))},_tileCoordsToNwSe:function(C){var H=this._map,V=this.getTileSize(),e=C.scaleBy(V),t=e.add(V),i=H.unproject(e,C.z),A=H.unproject(t,C.z);return[i,A]},_tileCoordsToBounds:function(C){var H=this._tileCoordsToNwSe(C),V=new X(H[0],H[1]);return this.options.noWrap||(V=this._map.wrapLatLngBounds(V)),V},_tileCoordsToKey:function(C){return C.x+":"+C.y+":"+C.z},_keyToTileCoords:function(C){var H=C.split(":"),V=new y(+H[0],+H[1]);return V.z=+H[2],V},_removeTile:function(C){var H=this._tiles[C];H&&(I(H.el),delete this._tiles[C],this.fire("tileunload",{tile:H.el,coords:this._keyToTileCoords(C)}))},_initTile:function(C){b(C,"leaflet-tile");var H=this.getTileSize();C.style.width=H.x+"px",C.style.height=H.y+"px",C.onselectstart=S,C.onmousemove=S,Z.ielt9&&this.options.opacity<1&&t1(C,this.options.opacity)},_addTile:function(C,H){var V=this._getTilePos(C),e=this._tileCoordsToKey(C),t=this.createTile(this._wrapCoords(C),n(this._tileReady,this,C));this._initTile(t),this.createTile.length<2&&Y(n(this._tileReady,this,C,null,t)),U(t,V),this._tiles[e]={el:t,coords:C,current:!0},H.appendChild(t),this.fire("tileloadstart",{tile:t,coords:C})},_tileReady:function(C,H,V){H&&this.fire("tileerror",{error:H,tile:V,coords:C});var e=this._tileCoordsToKey(C);V=this._tiles[e],V&&(V.loaded=+new Date,this._map._fadeAnimated?(t1(V.el,0),e1(this._fadeFrame),this._fadeFrame=Y(this._updateOpacity,this)):(V.active=!0,this._pruneTiles()),H||(b(V.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:V.el,coords:C})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),Z.ielt9||!this._map._fadeAnimated?Y(this._pruneTiles,this):setTimeout(n(this._pruneTiles,this),250)))},_getTilePos:function(C){return C.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(C){var H=new y(this._wrapX?x(C.x,this._wrapX):C.x,this._wrapY?x(C.y,this._wrapY):C.y);return H.z=C.z,H},_pxBoundsToTileRange:function(C){var H=this.getTileSize();return new z(C.min.unscaleBy(H).floor(),C.max.unscaleBy(H).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var C in this._tiles)if(!this._tiles[C].loaded)return!1;return!0}});function q4(C){return new n2(C)}var q1=n2.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(C,H){this._url=C,H=B(this,H),H.detectRetina&&Z.retina&&H.maxZoom>0?(H.tileSize=Math.floor(H.tileSize/2),H.zoomReverse?(H.zoomOffset--,H.minZoom=Math.min(H.maxZoom,H.minZoom+1)):(H.zoomOffset++,H.maxZoom=Math.max(H.minZoom,H.maxZoom-1)),H.minZoom=Math.max(0,H.minZoom)):H.zoomReverse?H.minZoom=Math.min(H.maxZoom,H.minZoom):H.maxZoom=Math.max(H.minZoom,H.maxZoom),typeof H.subdomains=="string"&&(H.subdomains=H.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(C,H){return this._url===C&&H===void 0&&(H=!0),this._url=C,H||this.redraw(),this},createTile:function(C,H){var V=document.createElement("img");return w(V,"load",n(this._tileOnLoad,this,H,V)),w(V,"error",n(this._tileOnError,this,H,V)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(V.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(V.referrerPolicy=this.options.referrerPolicy),V.alt="",V.src=this.getTileUrl(C),V},getTileUrl:function(C){var H={r:Z.retina?"@2x":"",s:this._getSubdomain(C),x:C.x,y:C.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var V=this._globalTileRange.max.y-C.y;this.options.tms&&(H.y=V),H["-y"]=V}return i3(this._url,M(H,this.options))},_tileOnLoad:function(C,H){Z.ielt9?setTimeout(n(C,this,null,H),0):C(null,H)},_tileOnError:function(C,H,V){var e=this.options.errorTileUrl;e&&H.getAttribute("src")!==e&&(H.src=e),C(V,H)},_onTileRemove:function(C){C.tile.onload=null},_getZoomForUrl:function(){var C=this._tileZoom,H=this.options.maxZoom,V=this.options.zoomReverse,e=this.options.zoomOffset;return V&&(C=H-C),C+e},_getSubdomain:function(C){var H=Math.abs(C.x+C.y)%this.options.subdomains.length;return this.options.subdomains[H]},_abortLoading:function(){var C,H;for(C in this._tiles)if(this._tiles[C].coords.z!==this._tileZoom&&(H=this._tiles[C].el,H.onload=S,H.onerror=S,!H.complete)){H.src=g2;var V=this._tiles[C].coords;I(H),delete this._tiles[C],this.fire("tileabort",{tile:H,coords:V})}},_removeTile:function(C){var H=this._tiles[C];if(H)return H.el.setAttribute("src",g2),n2.prototype._removeTile.call(this,C)},_tileReady:function(C,H,V){if(!(!this._map||V&&V.getAttribute("src")===g2))return n2.prototype._tileReady.call(this,C,H,V)}});function M0(C,H){return new q1(C,H)}var i0=q1.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(C,H){this._url=C;var V=M({},this.defaultWmsParams);for(var e in H)e in this.options||(V[e]=H[e]);H=B(this,H);var t=H.detectRetina&&Z.retina?2:1,i=this.getTileSize();V.width=i.x*t,V.height=i.y*t,this.wmsParams=V},onAdd:function(C){this._crs=this.options.crs||C.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var H=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[H]=this._crs.code,q1.prototype.onAdd.call(this,C)},getTileUrl:function(C){var H=this._tileCoordsToNwSe(C),V=this._crs,e=J(V.project(H[0]),V.project(H[1])),t=e.min,i=e.max,A=(this._wmsVersion>=1.3&&this._crs===C0?[t.y,t.x,i.y,i.x]:[t.x,t.y,i.x,i.y]).join(","),d=q1.prototype.getTileUrl.call(this,C);return d+y1(this.wmsParams,d,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+A},setParams:function(C,H){return M(this.wmsParams,C),H||this.redraw(),this}});function j4(C,H){return new i0(C,H)}q1.WMS=i0,M0.wms=j4;var c1=a1.extend({options:{padding:.1},initialize:function(C){B(this,C),s(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),b(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var C={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(C.zoomanim=this._onAnimZoom),C},_onAnimZoom:function(C){this._updateTransform(C.center,C.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(C,H){var V=this._map.getZoomScale(H,this._zoom),e=this._map.getSize().multiplyBy(.5+this.options.padding),t=this._map.project(this._center,H),i=e.multiplyBy(-V).add(t).subtract(this._map._getNewPixelOrigin(C,H));Z.any3d?w1(this._container,i,V):U(this._container,i)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var C in this._layers)this._layers[C]._reset()},_onZoomEnd:function(){for(var C in this._layers)this._layers[C]._project()},_updatePaths:function(){for(var C in this._layers)this._layers[C]._update()},_update:function(){var C=this.options.padding,H=this._map.getSize(),V=this._map.containerPointToLayerPoint(H.multiplyBy(-C)).round();this._bounds=new z(V,V.add(H.multiplyBy(1+C*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),o0=c1.extend({options:{tolerance:0},getEvents:function(){var C=c1.prototype.getEvents.call(this);return C.viewprereset=this._onViewPreReset,C},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){c1.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var C=this._container=document.createElement("canvas");w(C,"mousemove",this._onMouseMove,this),w(C,"click dblclick mousedown mouseup contextmenu",this._onClick,this),w(C,"mouseout",this._handleMouseOut,this),C._leaflet_disable_events=!0,this._ctx=C.getContext("2d")},_destroyContainer:function(){e1(this._redrawRequest),delete this._ctx,I(this._container),E(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var C;this._redrawBounds=null;for(var H in this._layers)C=this._layers[H],C._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){c1.prototype._update.call(this);var C=this._bounds,H=this._container,V=C.getSize(),e=Z.retina?2:1;U(H,C.min),H.width=e*V.x,H.height=e*V.y,H.style.width=V.x+"px",H.style.height=V.y+"px",Z.retina&&this._ctx.scale(2,2),this._ctx.translate(-C.min.x,-C.min.y),this.fire("update")}},_reset:function(){c1.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(C){this._updateDashArray(C),this._layers[s(C)]=C;var H=C._order={layer:C,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=H),this._drawLast=H,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(C){this._requestRedraw(C)},_removePath:function(C){var H=C._order,V=H.next,e=H.prev;V?V.prev=e:this._drawLast=e,e?e.next=V:this._drawFirst=V,delete C._order,delete this._layers[s(C)],this._requestRedraw(C)},_updatePath:function(C){this._extendRedrawBounds(C),C._project(),C._update(),this._requestRedraw(C)},_updateStyle:function(C){this._updateDashArray(C),this._requestRedraw(C)},_updateDashArray:function(C){if(typeof C.options.dashArray=="string"){var H=C.options.dashArray.split(/[, ]+/),V=[],e,t;for(t=0;t<H.length;t++){if(e=Number(H[t]),isNaN(e))return;V.push(e)}C.options._dashArray=V}else C.options._dashArray=C.options.dashArray},_requestRedraw:function(C){this._map&&(this._extendRedrawBounds(C),this._redrawRequest=this._redrawRequest||Y(this._redraw,this))},_extendRedrawBounds:function(C){if(C._pxBounds){var H=(C.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new z,this._redrawBounds.extend(C._pxBounds.min.subtract([H,H])),this._redrawBounds.extend(C._pxBounds.max.add([H,H]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var C=this._redrawBounds;if(C){var H=C.getSize();this._ctx.clearRect(C.min.x,C.min.y,H.x,H.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var C,H=this._redrawBounds;if(this._ctx.save(),H){var V=H.getSize();this._ctx.beginPath(),this._ctx.rect(H.min.x,H.min.y,V.x,V.y),this._ctx.clip()}this._drawing=!0;for(var e=this._drawFirst;e;e=e.next)C=e.layer,(!H||C._pxBounds&&C._pxBounds.intersects(H))&&C._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(C,H){if(this._drawing){var V,e,t,i,A=C._parts,d=A.length,p=this._ctx;if(d){for(p.beginPath(),V=0;V<d;V++){for(e=0,t=A[V].length;e<t;e++)i=A[V][e],p[e?"lineTo":"moveTo"](i.x,i.y);H&&p.closePath()}this._fillStroke(p,C)}}},_updateCircle:function(C){if(!(!this._drawing||C._empty())){var H=C._point,V=this._ctx,e=Math.max(Math.round(C._radius),1),t=(Math.max(Math.round(C._radiusY),1)||e)/e;t!==1&&(V.save(),V.scale(1,t)),V.beginPath(),V.arc(H.x,H.y/t,e,0,Math.PI*2,!1),t!==1&&V.restore(),this._fillStroke(V,C)}},_fillStroke:function(C,H){var V=H.options;V.fill&&(C.globalAlpha=V.fillOpacity,C.fillStyle=V.fillColor||V.color,C.fill(V.fillRule||"evenodd")),V.stroke&&V.weight!==0&&(C.setLineDash&&C.setLineDash(H.options&&H.options._dashArray||[]),C.globalAlpha=V.opacity,C.lineWidth=V.weight,C.strokeStyle=V.color,C.lineCap=V.lineCap,C.lineJoin=V.lineJoin,C.stroke())},_onClick:function(C){for(var H=this._map.mouseEventToLayerPoint(C),V,e,t=this._drawFirst;t;t=t.next)V=t.layer,V.options.interactive&&V._containsPoint(H)&&(!(C.type==="click"||C.type==="preclick")||!this._map._draggableMoved(V))&&(e=V);this._fireEvent(e?[e]:!1,C)},_onMouseMove:function(C){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var H=this._map.mouseEventToLayerPoint(C);this._handleMouseHover(C,H)}},_handleMouseOut:function(C){var H=this._hoveredLayer;H&&(N(this._container,"leaflet-interactive"),this._fireEvent([H],C,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(C,H){if(!this._mouseHoverThrottled){for(var V,e,t=this._drawFirst;t;t=t.next)V=t.layer,V.options.interactive&&V._containsPoint(H)&&(e=V);e!==this._hoveredLayer&&(this._handleMouseOut(C),e&&(b(this._container,"leaflet-interactive"),this._fireEvent([e],C,"mouseover"),this._hoveredLayer=e)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,C),this._mouseHoverThrottled=!0,setTimeout(n(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(C,H,V){this._map._fireDOMEvent(H,V||H.type,C)},_bringToFront:function(C){var H=C._order;if(H){var V=H.next,e=H.prev;if(V)V.prev=e;else return;e?e.next=V:V&&(this._drawFirst=V),H.prev=this._drawLast,this._drawLast.next=H,H.next=null,this._drawLast=H,this._requestRedraw(C)}},_bringToBack:function(C){var H=C._order;if(H){var V=H.next,e=H.prev;if(e)e.next=V;else return;V?V.prev=e:e&&(this._drawLast=e),H.prev=null,H.next=this._drawFirst,this._drawFirst.prev=H,this._drawFirst=H,this._requestRedraw(C)}}});function a0(C){return Z.canvas?new o0(C):null}var A2=(function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(C){return document.createElement("<lvml:"+C+' class="lvml">')}}catch{}return function(C){return document.createElement("<"+C+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}})(),Y4={_initContainer:function(){this._container=R("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(c1.prototype._update.call(this),this.fire("update"))},_initPath:function(C){var H=C._container=A2("shape");b(H,"leaflet-vml-shape "+(this.options.className||"")),H.coordsize="1 1",C._path=A2("path"),H.appendChild(C._path),this._updateStyle(C),this._layers[s(C)]=C},_addPath:function(C){var H=C._container;this._container.appendChild(H),C.options.interactive&&C.addInteractiveTarget(H)},_removePath:function(C){var H=C._container;I(H),C.removeInteractiveTarget(H),delete this._layers[s(C)]},_updateStyle:function(C){var H=C._stroke,V=C._fill,e=C.options,t=C._container;t.stroked=!!e.stroke,t.filled=!!e.fill,e.stroke?(H||(H=C._stroke=A2("stroke")),t.appendChild(H),H.weight=e.weight+"px",H.color=e.color,H.opacity=e.opacity,e.dashArray?H.dashStyle=i1(e.dashArray)?e.dashArray.join(" "):e.dashArray.replace(/( *, *)/g," "):H.dashStyle="",H.endcap=e.lineCap.replace("butt","flat"),H.joinstyle=e.lineJoin):H&&(t.removeChild(H),C._stroke=null),e.fill?(V||(V=C._fill=A2("fill")),t.appendChild(V),V.color=e.fillColor||e.color,V.opacity=e.fillOpacity):V&&(t.removeChild(V),C._fill=null)},_updateCircle:function(C){var H=C._point.round(),V=Math.round(C._radius),e=Math.round(C._radiusY||V);this._setPath(C,C._empty()?"M0 0":"AL "+H.x+","+H.y+" "+V+","+e+" 0,"+65535*360)},_setPath:function(C,H){C._path.v=H},_bringToFront:function(C){W1(C._container)},_bringToBack:function(C){$1(C._container)}},$2=Z.vml?A2:p3,d2=c1.extend({_initContainer:function(){this._container=$2("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=$2("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){I(this._container),E(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){c1.prototype._update.call(this);var C=this._bounds,H=C.getSize(),V=this._container;(!this._svgSize||!this._svgSize.equals(H))&&(this._svgSize=H,V.setAttribute("width",H.x),V.setAttribute("height",H.y)),U(V,C.min),V.setAttribute("viewBox",[C.min.x,C.min.y,H.x,H.y].join(" ")),this.fire("update")}},_initPath:function(C){var H=C._path=$2("path");C.options.className&&b(H,C.options.className),C.options.interactive&&b(H,"leaflet-interactive"),this._updateStyle(C),this._layers[s(C)]=C},_addPath:function(C){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(C._path),C.addInteractiveTarget(C._path)},_removePath:function(C){I(C._path),C.removeInteractiveTarget(C._path),delete this._layers[s(C)]},_updatePath:function(C){C._project(),C._update()},_updateStyle:function(C){var H=C._path,V=C.options;H&&(V.stroke?(H.setAttribute("stroke",V.color),H.setAttribute("stroke-opacity",V.opacity),H.setAttribute("stroke-width",V.weight),H.setAttribute("stroke-linecap",V.lineCap),H.setAttribute("stroke-linejoin",V.lineJoin),V.dashArray?H.setAttribute("stroke-dasharray",V.dashArray):H.removeAttribute("stroke-dasharray"),V.dashOffset?H.setAttribute("stroke-dashoffset",V.dashOffset):H.removeAttribute("stroke-dashoffset")):H.setAttribute("stroke","none"),V.fill?(H.setAttribute("fill",V.fillColor||V.color),H.setAttribute("fill-opacity",V.fillOpacity),H.setAttribute("fill-rule",V.fillRule||"evenodd")):H.setAttribute("fill","none"))},_updatePoly:function(C,H){this._setPath(C,l3(C._parts,H))},_updateCircle:function(C){var H=C._point,V=Math.max(Math.round(C._radius),1),e=Math.max(Math.round(C._radiusY),1)||V,t="a"+V+","+e+" 0 1,0 ",i=C._empty()?"M0 0":"M"+(H.x-V)+","+H.y+t+V*2+",0 "+t+-V*2+",0 ";this._setPath(C,i)},_setPath:function(C,H){C._path.setAttribute("d",H)},_bringToFront:function(C){W1(C._path)},_bringToBack:function(C){$1(C._path)}});Z.vml&&d2.include(Y4);function n0(C){return Z.svg||Z.vml?new d2(C):null}T.include({getRenderer:function(C){var H=C.options.renderer||this._getPaneRenderer(C.options.pane)||this.options.renderer||this._renderer;return H||(H=this._renderer=this._createRenderer()),this.hasLayer(H)||this.addLayer(H),H},_getPaneRenderer:function(C){if(C==="overlayPane"||C===void 0)return!1;var H=this._paneRenderers[C];return H===void 0&&(H=this._createRenderer({pane:C}),this._paneRenderers[C]=H),H},_createRenderer:function(C){return this.options.preferCanvas&&a0(C)||n0(C)}});var A0=Q1.extend({initialize:function(C,H){Q1.prototype.initialize.call(this,this._boundsToLatLngs(C),H)},setBounds:function(C){return this.setLatLngs(this._boundsToLatLngs(C))},_boundsToLatLngs:function(C){return C=$(C),[C.getSouthWest(),C.getNorthWest(),C.getNorthEast(),C.getSouthEast()]}});function J4(C,H){return new A0(C,H)}d2.create=$2,d2.pointsToPath=l3,u1.geometryToLayer=F2,u1.coordsToLatLng=T5,u1.coordsToLatLngs=E2,u1.latLngToCoords=B5,u1.latLngsToCoords=D2,u1.getFeature=K1,u1.asFeature=z2,T.mergeOptions({boxZoom:!0});var d0=d1.extend({initialize:function(C){this._map=C,this._container=C._container,this._pane=C._panes.overlayPane,this._resetStateTimeout=0,C.on("unload",this._destroy,this)},addHooks:function(){w(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){E(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){I(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(C){if(!C.shiftKey||C.which!==1&&C.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),e2(),m5(),this._startPoint=this._map.mouseEventToContainerPoint(C),w(document,{contextmenu:P1,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(C){this._moved||(this._moved=!0,this._box=R("div","leaflet-zoom-box",this._container),b(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(C);var H=new z(this._point,this._startPoint),V=H.getSize();U(this._box,H.min),this._box.style.width=V.x+"px",this._box.style.height=V.y+"px"},_finish:function(){this._moved&&(I(this._box),N(this._container,"leaflet-crosshair")),t2(),v5(),E(document,{contextmenu:P1,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(C){if(!(C.which!==1&&C.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(n(this._resetState,this),0);var H=new X(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(H).fire("boxzoomend",{boxZoomBounds:H})}},_onKeyDown:function(C){C.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});T.addInitHook("addHandler","boxZoom",d0),T.mergeOptions({doubleClickZoom:!0});var p0=d1.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(C){var H=this._map,V=H.getZoom(),e=H.options.zoomDelta,t=C.originalEvent.shiftKey?V-e:V+e;H.options.doubleClickZoom==="center"?H.setZoom(t):H.setZoomAround(C.containerPoint,t)}});T.addInitHook("addHandler","doubleClickZoom",p0),T.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var l0=d1.extend({addHooks:function(){if(!this._draggable){var C=this._map;this._draggable=new f1(C._mapPane,C._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),C.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),C.on("zoomend",this._onZoomEnd,this),C.whenReady(this._onZoomEnd,this))}b(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){N(this._map._container,"leaflet-grab"),N(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var C=this._map;if(C._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var H=$(this._map.options.maxBounds);this._offsetLimit=J(this._map.latLngToContainerPoint(H.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(H.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;C.fire("movestart").fire("dragstart"),C.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(C){if(this._map.options.inertia){var H=this._lastTime=+new Date,V=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(V),this._times.push(H),this._prunePositions(H)}this._map.fire("move",C).fire("drag",C)},_prunePositions:function(C){for(;this._positions.length>1&&C-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var C=this._map.getSize().divideBy(2),H=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=H.subtract(C).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(C,H){return C-(C-H)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var C=this._draggable._newPos.subtract(this._draggable._startPos),H=this._offsetLimit;C.x<H.min.x&&(C.x=this._viscousLimit(C.x,H.min.x)),C.y<H.min.y&&(C.y=this._viscousLimit(C.y,H.min.y)),C.x>H.max.x&&(C.x=this._viscousLimit(C.x,H.max.x)),C.y>H.max.y&&(C.y=this._viscousLimit(C.y,H.max.y)),this._draggable._newPos=this._draggable._startPos.add(C)}},_onPreDragWrap:function(){var C=this._worldWidth,H=Math.round(C/2),V=this._initialWorldOffset,e=this._draggable._newPos.x,t=(e-H+V)%C+H-V,i=(e+H+V)%C-H-V,A=Math.abs(t+V)<Math.abs(i+V)?t:i;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=A},_onDragEnd:function(C){var H=this._map,V=H.options,e=!V.inertia||C.noInertia||this._times.length<2;if(H.fire("dragend",C),e)H.fire("moveend");else{this._prunePositions(+new Date);var t=this._lastPos.subtract(this._positions[0]),i=(this._lastTime-this._times[0])/1e3,A=V.easeLinearity,d=t.multiplyBy(A/i),p=d.distanceTo([0,0]),m=Math.min(V.inertiaMaxSpeed,p),u=d.multiplyBy(m/p),f=m/(V.inertiaDeceleration*A),k=u.multiplyBy(-f/2).round();!k.x&&!k.y?H.fire("moveend"):(k=H._limitOffset(k,H.options.maxBounds),Y(function(){H.panBy(k,{duration:f,easeLinearity:A,noMoveStart:!0,animate:!0})}))}}});T.addInitHook("addHandler","dragging",l0),T.mergeOptions({keyboard:!0,keyboardPanDelta:80});var s0=d1.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(C){this._map=C,this._setPanDelta(C.options.keyboardPanDelta),this._setZoomDelta(C.options.zoomDelta)},addHooks:function(){var C=this._map._container;C.tabIndex<=0&&(C.tabIndex="0"),w(C,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),E(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var C=document.body,H=document.documentElement,V=C.scrollTop||H.scrollTop,e=C.scrollLeft||H.scrollLeft;this._map._container.focus(),window.scrollTo(e,V)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(C){var H=this._panKeys={},V=this.keyCodes,e,t;for(e=0,t=V.left.length;e<t;e++)H[V.left[e]]=[-1*C,0];for(e=0,t=V.right.length;e<t;e++)H[V.right[e]]=[C,0];for(e=0,t=V.down.length;e<t;e++)H[V.down[e]]=[0,C];for(e=0,t=V.up.length;e<t;e++)H[V.up[e]]=[0,-1*C]},_setZoomDelta:function(C){var H=this._zoomKeys={},V=this.keyCodes,e,t;for(e=0,t=V.zoomIn.length;e<t;e++)H[V.zoomIn[e]]=C;for(e=0,t=V.zoomOut.length;e<t;e++)H[V.zoomOut[e]]=-C},_addHooks:function(){w(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){E(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(C){if(!(C.altKey||C.ctrlKey||C.metaKey)){var H=C.keyCode,V=this._map,e;if(H in this._panKeys){if(!V._panAnim||!V._panAnim._inProgress)if(e=this._panKeys[H],C.shiftKey&&(e=O(e).multiplyBy(3)),V.options.maxBounds&&(e=V._limitOffset(O(e),V.options.maxBounds)),V.options.worldCopyJump){var t=V.wrapLatLng(V.unproject(V.project(V.getCenter()).add(e)));V.panTo(t)}else V.panBy(e)}else if(H in this._zoomKeys)V.setZoom(V.getZoom()+(C.shiftKey?3:1)*this._zoomKeys[H]);else if(H===27&&V._popup&&V._popup.options.closeOnEscapeKey)V.closePopup();else return;P1(C)}}});T.addInitHook("addHandler","keyboard",s0),T.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var m0=d1.extend({addHooks:function(){w(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){E(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(C){var H=I3(C),V=this._map.options.wheelDebounceTime;this._delta+=H,this._lastMousePos=this._map.mouseEventToContainerPoint(C),this._startTime||(this._startTime=+new Date);var e=Math.max(V-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(n(this._performZoom,this),e),P1(C)},_performZoom:function(){var C=this._map,H=C.getZoom(),V=this._map.options.zoomSnap||0;C._stop();var e=this._delta/(this._map.options.wheelPxPerZoomLevel*4),t=4*Math.log(2/(1+Math.exp(-Math.abs(e))))/Math.LN2,i=V?Math.ceil(t/V)*V:t,A=C._limitZoom(H+(this._delta>0?i:-i))-H;this._delta=0,this._startTime=null,A&&(C.options.scrollWheelZoom==="center"?C.setZoom(H+A):C.setZoomAround(this._lastMousePos,H+A))}});T.addInitHook("addHandler","scrollWheelZoom",m0);var X4=600;T.mergeOptions({tapHold:Z.touchNative&&Z.safari&&Z.mobile,tapTolerance:15});var v0=d1.extend({addHooks:function(){w(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){E(this._map._container,"touchstart",this._onDown,this)},_onDown:function(C){if(clearTimeout(this._holdTimeout),C.touches.length===1){var H=C.touches[0];this._startPos=this._newPos=new y(H.clientX,H.clientY),this._holdTimeout=setTimeout(n(function(){this._cancel(),this._isTapValid()&&(w(document,"touchend",K),w(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",H))},this),X4),w(document,"touchend touchcancel contextmenu",this._cancel,this),w(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function C(){E(document,"touchend",K),E(document,"touchend touchcancel",C)},_cancel:function(){clearTimeout(this._holdTimeout),E(document,"touchend touchcancel contextmenu",this._cancel,this),E(document,"touchmove",this._onMove,this)},_onMove:function(C){var H=C.touches[0];this._newPos=new y(H.clientX,H.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(C,H){var V=new MouseEvent(C,{bubbles:!0,cancelable:!0,view:window,screenX:H.screenX,screenY:H.screenY,clientX:H.clientX,clientY:H.clientY});V._simulated=!0,H.target.dispatchEvent(V)}});T.addInitHook("addHandler","tapHold",v0),T.mergeOptions({touchZoom:Z.touch,bounceAtZoomLimits:!0});var x0=d1.extend({addHooks:function(){b(this._map._container,"leaflet-touch-zoom"),w(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){N(this._map._container,"leaflet-touch-zoom"),E(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(C){var H=this._map;if(!(!C.touches||C.touches.length!==2||H._animatingZoom||this._zooming)){var V=H.mouseEventToContainerPoint(C.touches[0]),e=H.mouseEventToContainerPoint(C.touches[1]);this._centerPoint=H.getSize()._divideBy(2),this._startLatLng=H.containerPointToLatLng(this._centerPoint),H.options.touchZoom!=="center"&&(this._pinchStartLatLng=H.containerPointToLatLng(V.add(e)._divideBy(2))),this._startDist=V.distanceTo(e),this._startZoom=H.getZoom(),this._moved=!1,this._zooming=!0,H._stop(),w(document,"touchmove",this._onTouchMove,this),w(document,"touchend touchcancel",this._onTouchEnd,this),K(C)}},_onTouchMove:function(C){if(!(!C.touches||C.touches.length!==2||!this._zooming)){var H=this._map,V=H.mouseEventToContainerPoint(C.touches[0]),e=H.mouseEventToContainerPoint(C.touches[1]),t=V.distanceTo(e)/this._startDist;if(this._zoom=H.getScaleZoom(t,this._startZoom),!H.options.bounceAtZoomLimits&&(this._zoom<H.getMinZoom()&&t<1||this._zoom>H.getMaxZoom()&&t>1)&&(this._zoom=H._limitZoom(this._zoom)),H.options.touchZoom==="center"){if(this._center=this._startLatLng,t===1)return}else{var i=V._add(e)._divideBy(2)._subtract(this._centerPoint);if(t===1&&i.x===0&&i.y===0)return;this._center=H.unproject(H.project(this._pinchStartLatLng,this._zoom).subtract(i),this._zoom)}this._moved||(H._moveStart(!0,!1),this._moved=!0),e1(this._animRequest);var A=n(H._move,H,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=Y(A,this,!0),K(C)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,e1(this._animRequest),E(document,"touchmove",this._onTouchMove,this),E(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});T.addInitHook("addHandler","touchZoom",x0),T.BoxZoom=d0,T.DoubleClickZoom=p0,T.Drag=l0,T.Keyboard=s0,T.ScrollWheelZoom=m0,T.TapHold=v0,T.TouchZoom=x0,a.Bounds=z,a.Browser=Z,a.CRS=m1,a.Canvas=o0,a.Circle=P5,a.CircleMarker=R2,a.Class=s1,a.Control=o1,a.DivIcon=r0,a.DivOverlay=p1,a.DomEvent=m4,a.DomUtil=l4,a.Draggable=f1,a.Evented=X1,a.FeatureGroup=v1,a.GeoJSON=u1,a.GridLayer=n2,a.Handler=d1,a.Icon=G1,a.ImageOverlay=I2,a.LatLng=F,a.LatLngBounds=X,a.Layer=a1,a.LayerGroup=U1,a.LineUtil=w4,a.Map=T,a.Marker=B2,a.Mixin=S4,a.Path=g1,a.Point=y,a.PolyUtil=f4,a.Polygon=Q1,a.Polyline=x1,a.Popup=N2,a.PosAnimation=N3,a.Projection=b4,a.Rectangle=A0,a.Renderer=c1,a.SVG=d2,a.SVGOverlay=t0,a.TileLayer=q1,a.Tooltip=W2,a.Transformation=t5,a.Util=F7,a.VideoOverlay=e0,a.bind=n,a.bounds=J,a.canvas=a0,a.circle=D4,a.circleMarker=E4,a.control=i2,a.divIcon=K4,a.extend=M,a.featureGroup=B4,a.geoJSON=L0,a.geoJson=N4,a.gridLayer=q4,a.icon=R4,a.imageOverlay=W4,a.latLng=P,a.latLngBounds=$,a.layerGroup=T4,a.map=v4,a.marker=F4,a.point=O,a.polygon=I4,a.polyline=z4,a.popup=G4,a.rectangle=J4,a.setOptions=B,a.stamp=s,a.svg=n0,a.svgOverlay=U4,a.tileLayer=M0,a.tooltip=Q4,a.transformation=C2,a.version=r,a.videoOverlay=$4;var C9=window.L;a.noConflict=function(){return window.L=C9,this},window.L=a}))});var S0="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z";var f0="M6.03 12.03L8.03 15.5L5.5 18.68L2 12.62L6.03 12.03M17 18V15.29C17.88 14.9 18.5 14.03 18.5 13C18.5 12.43 18.3 11.9 17.97 11.5L19.94 10.35C20.95 9.76 21.3 8.47 20.71 7.46L19.33 5.06C18.74 4.05 17.45 3.7 16.44 4.28L8.31 9C7.36 9.53 7.03 10.75 7.58 11.71L9.08 14.31C9.63 15.26 10.86 15.59 11.81 15.04L13.69 13.96C13.94 14.55 14.41 15.03 15 15.29V18C15 19.1 15.9 20 17 20H22V18H17Z";var g0="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var _0="M12 5.69L17 10.19V18H15V12H9V18H7V10.19L12 5.69M12 3L2 12H5V20H11V14H13V20H19V12H22";var O0="M15 14V16A1 1 0 0 1 14 17H10A1 1 0 0 1 9 16V14A5 5 0 1 1 15 14M14 18H10V19A1 1 0 0 0 11 20H13A1 1 0 0 0 14 19M7 19V18H5V19A1 1 0 0 0 6 20H7.17A2.93 2.93 0 0 1 7 19M5 10A6.79 6.79 0 0 1 5.68 7A4 4 0 0 0 4 14.45V16A1 1 0 0 0 5 17H7V14.88A6.92 6.92 0 0 1 5 10M17 18V19A2.93 2.93 0 0 1 16.83 20H18A1 1 0 0 0 19 19V18M18.32 7A6.79 6.79 0 0 1 19 10A6.92 6.92 0 0 1 17 14.88V17H19A1 1 0 0 0 20 16V14.45A4 4 0 0 0 18.32 7Z";var y0="M12,2A7,7 0 0,1 19,9C19,11.38 17.81,13.47 16,14.74V17A1,1 0 0,1 15,18H9A1,1 0 0,1 8,17V14.74C6.19,13.47 5,11.38 5,9A7,7 0 0,1 12,2M9,21V20H15V21A1,1 0 0,1 14,22H10A1,1 0 0,1 9,21M12,4A5,5 0 0,0 7,9C7,11.05 8.23,12.81 10,13.58V16H14V13.58C15.77,12.81 17,11.05 17,9A5,5 0 0,0 12,4Z";var w0="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";var b0="M14,19H18V5H14M6,19H10V5H6V19Z";var k0="M8,5.14V19.14L19,12.14L8,5.14Z";var P0="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z";var T0="M19,5V7H15V5H19M9,5V11H5V5H9M19,13V19H15V13H19M9,17V19H5V17H9M21,3H13V9H21V3M11,3H3V13H11V3M21,11H13V21H21V11M11,15H3V21H11V15Z";var B0="M12,3.77L11.25,4.61C11.25,4.61 9.97,6.06 8.68,7.94C7.39,9.82 6,12.07 6,14.23A6,6 0 0,0 12,20.23A6,6 0 0,0 18,14.23C18,12.07 16.61,9.82 15.32,7.94C14.03,6.06 12.75,4.61 12.75,4.61L12,3.77M12,6.9C12.44,7.42 12.84,7.85 13.68,9.07C14.89,10.83 16,13.07 16,14.23C16,16.45 14.22,18.23 12,18.23C9.78,18.23 8,16.45 8,14.23C8,13.07 9.11,10.83 10.32,9.07C11.16,7.85 11.56,7.42 12,6.9Z",R0="M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z";var E5="M6,19A5,5 0 0,1 1,14A5,5 0 0,1 6,9C7,6.65 9.3,5 12,5C15.43,5 18.24,7.66 18.5,11.03L19,11A4,4 0 0,1 23,15A4,4 0 0,1 19,19H6M19,13H17V12A5,5 0 0,0 12,7C9.5,7 7.45,8.82 7.06,11.19C6.73,11.07 6.37,11 6,11A3,3 0 0,0 3,14A3,3 0 0,0 6,17H19A2,2 0 0,0 21,15A2,2 0 0,0 19,13Z";var F0="M3,15H13A1,1 0 0,1 14,16A1,1 0 0,1 13,17H3A1,1 0 0,1 2,16A1,1 0 0,1 3,15M16,15H21A1,1 0 0,1 22,16A1,1 0 0,1 21,17H16A1,1 0 0,1 15,16A1,1 0 0,1 16,15M1,12A5,5 0 0,1 6,7C7,4.65 9.3,3 12,3C15.43,3 18.24,5.66 18.5,9.03L19,9C21.19,9 22.97,10.76 23,13H21A2,2 0 0,0 19,11H17V10A5,5 0 0,0 12,5C9.5,5 7.45,6.82 7.06,9.19C6.73,9.07 6.37,9 6,9A3,3 0 0,0 3,12C3,12.35 3.06,12.69 3.17,13H1.1L1,12M3,19H5A1,1 0 0,1 6,20A1,1 0 0,1 5,21H3A1,1 0 0,1 2,20A1,1 0 0,1 3,19M8,19H21A1,1 0 0,1 22,20A1,1 0 0,1 21,21H8A1,1 0 0,1 7,20A1,1 0 0,1 8,19Z",E0="M6,14A1,1 0 0,1 7,15A1,1 0 0,1 6,16A5,5 0 0,1 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16H18A1,1 0 0,1 17,15A1,1 0 0,1 18,14H19A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11A3,3 0 0,0 6,14M10,18A2,2 0 0,1 12,20A2,2 0 0,1 10,22A2,2 0 0,1 8,20A2,2 0 0,1 10,18M14.5,16A1.5,1.5 0 0,1 16,17.5A1.5,1.5 0 0,1 14.5,19A1.5,1.5 0 0,1 13,17.5A1.5,1.5 0 0,1 14.5,16M10.5,12A1.5,1.5 0 0,1 12,13.5A1.5,1.5 0 0,1 10.5,15A1.5,1.5 0 0,1 9,13.5A1.5,1.5 0 0,1 10.5,12Z";var D0="M6,16A5,5 0 0,1 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16H18A1,1 0 0,1 17,15A1,1 0 0,1 18,14H19A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11A3,3 0 0,0 6,14H7A1,1 0 0,1 8,15A1,1 0 0,1 7,16H6M12,11H15L13,15H15L11.25,22L12,17H9.5L12,11Z",z0="M4.5,13.59C5,13.87 5.14,14.5 4.87,14.96C4.59,15.44 4,15.6 3.5,15.33V15.33C2,14.47 1,12.85 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16A1,1 0 0,1 18,15A1,1 0 0,1 19,14A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11C3,12.11 3.6,13.08 4.5,13.6V13.59M9.5,11H12.5L10.5,15H12.5L8.75,22L9.5,17H7L9.5,11M17.5,18.67C17.5,19.96 16.5,21 15.25,21C14,21 13,19.96 13,18.67C13,17.12 15.25,14.5 15.25,14.5C15.25,14.5 17.5,17.12 17.5,18.67Z";var I0="M17.75,4.09L15.22,6.03L16.13,9.09L13.5,7.28L10.87,9.09L11.78,6.03L9.25,4.09L12.44,4L13.5,1L14.56,4L17.75,4.09M21.25,11L19.61,12.25L20.2,14.23L18.5,13.06L16.8,14.23L17.39,12.25L15.75,11L17.81,10.95L18.5,9L19.19,10.95L21.25,11M18.97,15.95C19.8,15.87 20.69,17.05 20.16,17.8C19.84,18.25 19.5,18.67 19.08,19.07C15.17,23 8.84,23 4.94,19.07C1.03,15.17 1.03,8.83 4.94,4.93C5.34,4.53 5.76,4.17 6.21,3.85C6.96,3.32 8.14,4.21 8.06,5.04C7.79,7.9 8.75,10.87 10.95,13.06C13.14,15.26 16.1,16.22 18.97,15.95M17.33,17.97C14.5,17.81 11.7,16.64 9.53,14.5C7.36,12.31 6.2,9.5 6.04,6.68C3.23,9.82 3.34,14.64 6.35,17.66C9.37,20.67 14.19,20.78 17.33,17.97Z";var N0="M12.74,5.47C15.1,6.5 16.35,9.03 15.92,11.46C17.19,12.56 18,14.19 18,16V16.17C18.31,16.06 18.65,16 19,16A3,3 0 0,1 22,19A3,3 0 0,1 19,22H6A4,4 0 0,1 2,18A4,4 0 0,1 6,14H6.27C5,12.45 4.6,10.24 5.5,8.26C6.72,5.5 9.97,4.24 12.74,5.47M11.93,7.3C10.16,6.5 8.09,7.31 7.31,9.07C6.85,10.09 6.93,11.22 7.41,12.13C8.5,10.83 10.16,10 12,10C12.7,10 13.38,10.12 14,10.34C13.94,9.06 13.18,7.86 11.93,7.3M13.55,3.64C13,3.4 12.45,3.23 11.88,3.12L14.37,1.82L15.27,4.71C14.76,4.29 14.19,3.93 13.55,3.64M6.09,4.44C5.6,4.79 5.17,5.19 4.8,5.63L4.91,2.82L7.87,3.5C7.25,3.71 6.65,4.03 6.09,4.44M18,9.71C17.91,9.12 17.78,8.55 17.59,8L19.97,9.5L17.92,11.73C18.03,11.08 18.05,10.4 18,9.71M3.04,11.3C3.11,11.9 3.24,12.47 3.43,13L1.06,11.5L3.1,9.28C3,9.93 2.97,10.61 3.04,11.3M19,18H16V16A4,4 0 0,0 12,12A4,4 0 0,0 8,16H6A2,2 0 0,0 4,18A2,2 0 0,0 6,20H19A1,1 0 0,0 20,19A1,1 0 0,0 19,18Z";var W0="M12.75,4.47C15.1,5.5 16.35,8.03 15.92,10.46C17.19,11.56 18,13.19 18,15V15.17C18.31,15.06 18.65,15 19,15A3,3 0 0,1 22,18A3,3 0 0,1 19,21H17C17,21 16,21 16,20C16,19 17,19 17,19H19A1,1 0 0,0 20,18A1,1 0 0,0 19,17H16V15A4,4 0 0,0 12,11A4,4 0 0,0 8,15H6A2,2 0 0,0 4,17A2,2 0 0,0 6,19H7C7,19 8,19 8,20C8,21 7,21 7,21H6A4,4 0 0,1 2,17A4,4 0 0,1 6,13H6.27C5,11.45 4.6,9.24 5.5,7.25C6.72,4.5 9.97,3.24 12.75,4.47M11.93,6.3C10.16,5.5 8.09,6.31 7.31,8.07C6.85,9.09 6.93,10.22 7.41,11.13C8.5,9.83 10.16,9 12,9C12.7,9 13.38,9.12 14,9.34C13.94,8.06 13.18,6.86 11.93,6.3M13.55,2.63C13,2.4 12.45,2.23 11.88,2.12L14.37,0.82L15.27,3.71C14.76,3.29 14.19,2.93 13.55,2.63M6.09,3.44C5.6,3.79 5.17,4.19 4.8,4.63L4.91,1.82L7.87,2.5C7.25,2.71 6.65,3.03 6.09,3.44M18,8.71C17.91,8.12 17.78,7.55 17.59,7L19.97,8.5L17.92,10.73C18.03,10.08 18.05,9.4 18,8.71M3.04,10.3C3.11,10.9 3.25,11.47 3.43,12L1.06,10.5L3.1,8.28C3,8.93 2.97,9.61 3.04,10.3M12,18.91C12.59,19.82 13,20.63 13,21A1,1 0 0,1 12,22A1,1 0 0,1 11,21C11,20.63 11.41,19.82 12,18.91M12,15.62C12,15.62 9,19 9,21A3,3 0 0,0 12,24A3,3 0 0,0 15,21C15,19 12,15.62 12,15.62Z";var $0="M9,12C9.53,12.14 9.85,12.69 9.71,13.22L8.41,18.05C8.27,18.59 7.72,18.9 7.19,18.76C6.65,18.62 6.34,18.07 6.5,17.54L7.78,12.71C7.92,12.17 8.47,11.86 9,12M13,12C13.53,12.14 13.85,12.69 13.71,13.22L11.64,20.95C11.5,21.5 10.95,21.8 10.41,21.66C9.88,21.5 9.56,20.97 9.7,20.43L11.78,12.71C11.92,12.17 12.47,11.86 13,12M17,12C17.53,12.14 17.85,12.69 17.71,13.22L16.41,18.05C16.27,18.59 15.72,18.9 15.19,18.76C14.65,18.62 14.34,18.07 14.5,17.54L15.78,12.71C15.92,12.17 16.47,11.86 17,12M17,10V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11C3,12.11 3.6,13.08 4.5,13.6V13.59C5,13.87 5.14,14.5 4.87,14.96C4.59,15.43 4,15.6 3.5,15.32V15.33C2,14.47 1,12.85 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12C23,13.5 22.2,14.77 21,15.46V15.46C20.5,15.73 19.91,15.57 19.63,15.09C19.36,14.61 19.5,14 20,13.72V13.73C20.6,13.39 21,12.74 21,12A2,2 0 0,0 19,10H17Z",U0="M6,14.03A1,1 0 0,1 7,15.03C7,15.58 6.55,16.03 6,16.03C3.24,16.03 1,13.79 1,11.03C1,8.27 3.24,6.03 6,6.03C7,3.68 9.3,2.03 12,2.03C15.43,2.03 18.24,4.69 18.5,8.06L19,8.03A4,4 0 0,1 23,12.03C23,14.23 21.21,16.03 19,16.03H18C17.45,16.03 17,15.58 17,15.03C17,14.47 17.45,14.03 18,14.03H19A2,2 0 0,0 21,12.03A2,2 0 0,0 19,10.03H17V9.03C17,6.27 14.76,4.03 12,4.03C9.5,4.03 7.45,5.84 7.06,8.21C6.73,8.09 6.37,8.03 6,8.03A3,3 0 0,0 3,11.03A3,3 0 0,0 6,14.03M12,14.15C12.18,14.39 12.37,14.66 12.56,14.94C13,15.56 14,17.03 14,18C14,19.11 13.1,20 12,20A2,2 0 0,1 10,18C10,17.03 11,15.56 11.44,14.94C11.63,14.66 11.82,14.4 12,14.15M12,11.03L11.5,11.59C11.5,11.59 10.65,12.55 9.79,13.81C8.93,15.06 8,16.56 8,18A4,4 0 0,0 12,22A4,4 0 0,0 16,18C16,16.56 15.07,15.06 14.21,13.81C13.35,12.55 12.5,11.59 12.5,11.59",G0="M6,14A1,1 0 0,1 7,15A1,1 0 0,1 6,16A5,5 0 0,1 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16H18A1,1 0 0,1 17,15A1,1 0 0,1 18,14H19A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11A3,3 0 0,0 6,14M7.88,18.07L10.07,17.5L8.46,15.88C8.07,15.5 8.07,14.86 8.46,14.46C8.85,14.07 9.5,14.07 9.88,14.46L11.5,16.07L12.07,13.88C12.21,13.34 12.76,13.03 13.29,13.17C13.83,13.31 14.14,13.86 14,14.4L13.41,16.59L15.6,16C16.14,15.86 16.69,16.17 16.83,16.71C16.97,17.24 16.66,17.79 16.12,17.93L13.93,18.5L15.54,20.12C15.93,20.5 15.93,21.15 15.54,21.54C15.15,21.93 14.5,21.93 14.12,21.54L12.5,19.93L11.93,22.12C11.79,22.66 11.24,22.97 10.71,22.83C10.17,22.69 9.86,22.14 10,21.6L10.59,19.41L8.4,20C7.86,20.14 7.31,19.83 7.17,19.29C7.03,18.76 7.34,18.21 7.88,18.07Z";var Q0="M18.5,18.67C18.5,19.96 17.5,21 16.25,21C15,21 14,19.96 14,18.67C14,17.12 16.25,14.5 16.25,14.5C16.25,14.5 18.5,17.12 18.5,18.67M4,17.36C3.86,16.82 4.18,16.25 4.73,16.11L7,15.5L5.33,13.86C4.93,13.46 4.93,12.81 5.33,12.4C5.73,12 6.4,12 6.79,12.4L8.45,14.05L9.04,11.8C9.18,11.24 9.75,10.92 10.29,11.07C10.85,11.21 11.17,11.78 11,12.33L10.42,14.58L12.67,14C13.22,13.83 13.79,14.15 13.93,14.71C14.08,15.25 13.76,15.82 13.2,15.96L10.95,16.55L12.6,18.21C13,18.6 13,19.27 12.6,19.67C12.2,20.07 11.54,20.07 11.15,19.67L9.5,18L8.89,20.27C8.75,20.83 8.18,21.14 7.64,21C7.08,20.86 6.77,20.29 6.91,19.74L7.5,17.5L5.26,18.09C4.71,18.23 4.14,17.92 4,17.36M1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16A1,1 0 0,1 18,15A1,1 0 0,1 19,14A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11C3,11.85 3.35,12.61 3.91,13.16C4.27,13.55 4.26,14.16 3.88,14.54C3.5,14.93 2.85,14.93 2.47,14.54C1.56,13.63 1,12.38 1,11Z",K0="M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,2L14.39,5.42C13.65,5.15 12.84,5 12,5C11.16,5 10.35,5.15 9.61,5.42L12,2M3.34,7L7.5,6.65C6.9,7.16 6.36,7.78 5.94,8.5C5.5,9.24 5.25,10 5.11,10.79L3.34,7M3.36,17L5.12,13.23C5.26,14 5.53,14.78 5.95,15.5C6.37,16.24 6.91,16.86 7.5,17.37L3.36,17M20.65,7L18.88,10.79C18.74,10 18.47,9.23 18.05,8.5C17.63,7.78 17.1,7.15 16.5,6.64L20.65,7M20.64,17L16.5,17.36C17.09,16.85 17.62,16.22 18.04,15.5C18.46,14.77 18.73,14 18.87,13.21L20.64,17M12,22L9.59,18.56C10.33,18.83 11.14,19 12,19C12.82,19 13.63,18.83 14.37,18.56L12,22Z";var p2="M4,10A1,1 0 0,1 3,9A1,1 0 0,1 4,8H12A2,2 0 0,0 14,6A2,2 0 0,0 12,4C11.45,4 10.95,4.22 10.59,4.59C10.2,5 9.56,5 9.17,4.59C8.78,4.2 8.78,3.56 9.17,3.17C9.9,2.45 10.9,2 12,2A4,4 0 0,1 16,6A4,4 0 0,1 12,10H4M19,12A1,1 0 0,0 20,11A1,1 0 0,0 19,10C18.72,10 18.47,10.11 18.29,10.29C17.9,10.68 17.27,10.68 16.88,10.29C16.5,9.9 16.5,9.27 16.88,8.88C17.42,8.34 18.17,8 19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14H5A1,1 0 0,1 4,13A1,1 0 0,1 5,12H19M18,18H4A1,1 0 0,1 3,17A1,1 0 0,1 4,16H18A3,3 0 0,1 21,19A3,3 0 0,1 18,22C17.17,22 16.42,21.66 15.88,21.12C15.5,20.73 15.5,20.1 15.88,19.71C16.27,19.32 16.9,19.32 17.29,19.71C17.47,19.89 17.72,20 18,20A1,1 0 0,0 19,19A1,1 0 0,0 18,18Z";var G2=globalThis,Q2=G2.ShadowRoot&&(G2.ShadyCSS===void 0||G2.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,D5=Symbol(),q0=new WeakMap,l2=class{constructor(r,M,o){if(this._$cssResult$=!0,o!==D5)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=r,this.t=M}get styleSheet(){let r=this.o,M=this.t;if(Q2&&r===void 0){let o=M!==void 0&&M.length===1;o&&(r=q0.get(M)),r===void 0&&((this.o=r=new CSSStyleSheet).replaceSync(this.cssText),o&&q0.set(M,r))}return r}toString(){return this.cssText}},K2=a=>new l2(typeof a=="string"?a:a+"",void 0,D5),L1=(a,...r)=>{let M=a.length===1?a[0]:r.reduce((o,n,l)=>o+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+a[l+1],a[0]);return new l2(M,a,D5)},j0=(a,r)=>{if(Q2)a.adoptedStyleSheets=r.map(M=>M instanceof CSSStyleSheet?M:M.styleSheet);else for(let M of r){let o=document.createElement("style"),n=G2.litNonce;n!==void 0&&o.setAttribute("nonce",n),o.textContent=M.cssText,a.appendChild(o)}},z5=Q2?a=>a:a=>a instanceof CSSStyleSheet?(r=>{let M="";for(let o of r.cssRules)M+=o.cssText;return K2(M)})(a):a;var{is:m9,defineProperty:v9,getOwnPropertyDescriptor:x9,getOwnPropertyNames:u9,getOwnPropertySymbols:c9,getPrototypeOf:h9}=Object,q2=globalThis,Y0=q2.trustedTypes,Z9=Y0?Y0.emptyScript:"",S9=q2.reactiveElementPolyfillSupport,s2=(a,r)=>a,I5={toAttribute(a,r){switch(r){case Boolean:a=a?Z9:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,r){let M=a;switch(r){case Boolean:M=a!==null;break;case Number:M=a===null?null:Number(a);break;case Object:case Array:try{M=JSON.parse(a)}catch{M=null}}return M}},X0=(a,r)=>!m9(a,r),J0={attribute:!0,type:String,converter:I5,reflect:!1,useDefault:!1,hasChanged:X0};Symbol.metadata??=Symbol("metadata"),q2.litPropertyMetadata??=new WeakMap;var h1=class extends HTMLElement{static addInitializer(r){this._$Ei(),(this.l??=[]).push(r)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(r,M=J0){if(M.state&&(M.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(r)&&((M=Object.create(M)).wrapped=!0),this.elementProperties.set(r,M),!M.noAccessor){let o=Symbol(),n=this.getPropertyDescriptor(r,o,M);n!==void 0&&v9(this.prototype,r,n)}}static getPropertyDescriptor(r,M,o){let{get:n,set:l}=x9(this.prototype,r)??{get(){return this[M]},set(s){this[M]=s}};return{get:n,set(s){let c=n?.call(this);l?.call(this,s),this.requestUpdate(r,c,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(r){return this.elementProperties.get(r)??J0}static _$Ei(){if(this.hasOwnProperty(s2("elementProperties")))return;let r=h9(this);r.finalize(),r.l!==void 0&&(this.l=[...r.l]),this.elementProperties=new Map(r.elementProperties)}static finalize(){if(this.hasOwnProperty(s2("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(s2("properties"))){let M=this.properties,o=[...u9(M),...c9(M)];for(let n of o)this.createProperty(n,M[n])}let r=this[Symbol.metadata];if(r!==null){let M=litPropertyMetadata.get(r);if(M!==void 0)for(let[o,n]of M)this.elementProperties.set(o,n)}this._$Eh=new Map;for(let[M,o]of this.elementProperties){let n=this._$Eu(M,o);n!==void 0&&this._$Eh.set(n,M)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(r){let M=[];if(Array.isArray(r)){let o=new Set(r.flat(1/0).reverse());for(let n of o)M.unshift(z5(n))}else r!==void 0&&M.push(z5(r));return M}static _$Eu(r,M){let o=M.attribute;return o===!1?void 0:typeof o=="string"?o:typeof r=="string"?r.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(r=>this.enableUpdating=r),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(r=>r(this))}addController(r){(this._$EO??=new Set).add(r),this.renderRoot!==void 0&&this.isConnected&&r.hostConnected?.()}removeController(r){this._$EO?.delete(r)}_$E_(){let r=new Map,M=this.constructor.elementProperties;for(let o of M.keys())this.hasOwnProperty(o)&&(r.set(o,this[o]),delete this[o]);r.size>0&&(this._$Ep=r)}createRenderRoot(){let r=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return j0(r,this.constructor.elementStyles),r}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(r=>r.hostConnected?.())}enableUpdating(r){}disconnectedCallback(){this._$EO?.forEach(r=>r.hostDisconnected?.())}attributeChangedCallback(r,M,o){this._$AK(r,o)}_$ET(r,M){let o=this.constructor.elementProperties.get(r),n=this.constructor._$Eu(r,o);if(n!==void 0&&o.reflect===!0){let l=(o.converter?.toAttribute!==void 0?o.converter:I5).toAttribute(M,o.type);this._$Em=r,l==null?this.removeAttribute(n):this.setAttribute(n,l),this._$Em=null}}_$AK(r,M){let o=this.constructor,n=o._$Eh.get(r);if(n!==void 0&&this._$Em!==n){let l=o.getPropertyOptions(n),s=typeof l.converter=="function"?{fromAttribute:l.converter}:l.converter?.fromAttribute!==void 0?l.converter:I5;this._$Em=n;let c=s.fromAttribute(M,l.type);this[n]=c??this._$Ej?.get(n)??c,this._$Em=null}}requestUpdate(r,M,o,n=!1,l){if(r!==void 0){let s=this.constructor;if(n===!1&&(l=this[r]),o??=s.getPropertyOptions(r),!((o.hasChanged??X0)(l,M)||o.useDefault&&o.reflect&&l===this._$Ej?.get(r)&&!this.hasAttribute(s._$Eu(r,o))))return;this.C(r,M,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(r,M,{useDefault:o,reflect:n,wrapped:l},s){o&&!(this._$Ej??=new Map).has(r)&&(this._$Ej.set(r,s??M??this[r]),l!==!0||s!==void 0)||(this._$AL.has(r)||(this.hasUpdated||o||(M=void 0),this._$AL.set(r,M)),n===!0&&this._$Em!==r&&(this._$Eq??=new Set).add(r))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(M){Promise.reject(M)}let r=this.scheduleUpdate();return r!=null&&await r,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,l]of this._$Ep)this[n]=l;this._$Ep=void 0}let o=this.constructor.elementProperties;if(o.size>0)for(let[n,l]of o){let{wrapped:s}=l,c=this[n];s!==!0||this._$AL.has(n)||c===void 0||this.C(n,void 0,l,c)}}let r=!1,M=this._$AL;try{r=this.shouldUpdate(M),r?(this.willUpdate(M),this._$EO?.forEach(o=>o.hostUpdate?.()),this.update(M)):this._$EM()}catch(o){throw r=!1,this._$EM(),o}r&&this._$AE(M)}willUpdate(r){}_$AE(r){this._$EO?.forEach(M=>M.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(r)),this.updated(r)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(r){return!0}update(r){this._$Eq&&=this._$Eq.forEach(M=>this._$ET(M,this[M])),this._$EM()}updated(r){}firstUpdated(r){}};h1.elementStyles=[],h1.shadowRootOptions={mode:"open"},h1[s2("elementProperties")]=new Map,h1[s2("finalized")]=new Map,S9?.({ReactiveElement:h1}),(q2.reactiveElementVersions??=[]).push("2.1.2");var K5=globalThis,C7=a=>a,j2=K5.trustedTypes,H7=j2?j2.createPolicy("lit-html",{createHTML:a=>a}):void 0,M7="$lit$",_1=`lit$${Math.random().toFixed(9).slice(2)}$`,i7="?"+_1,f9=`<${i7}>`,F1=document,v2=()=>F1.createComment(""),x2=a=>a===null||typeof a!="object"&&typeof a!="function",q5=Array.isArray,g9=a=>q5(a)||typeof a?.[Symbol.iterator]=="function",N5=`[ 	
\f\r]`,m2=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,V7=/-->/g,L7=/>/g,B1=RegExp(`>|${N5}(?:([^\\s"'>=/]+)(${N5}*=${N5}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),e7=/'/g,t7=/"/g,o7=/^(?:script|style|textarea|title)$/i,j5=a=>(r,...M)=>({_$litType$:a,strings:r,values:M}),v=j5(1),h2=j5(2),X9=j5(3),E1=Symbol.for("lit-noChange"),g=Symbol.for("lit-nothing"),r7=new WeakMap,R1=F1.createTreeWalker(F1,129);function a7(a,r){if(!q5(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return H7!==void 0?H7.createHTML(r):r}var _9=(a,r)=>{let M=a.length-1,o=[],n,l=r===2?"<svg>":r===3?"<math>":"",s=m2;for(let c=0;c<M;c++){let x=a[c],S,_,h=-1,D=0;for(;D<x.length&&(s.lastIndex=D,_=s.exec(x),_!==null);)D=s.lastIndex,s===m2?_[1]==="!--"?s=V7:_[1]!==void 0?s=L7:_[2]!==void 0?(o7.test(_[2])&&(n=RegExp("</"+_[2],"g")),s=B1):_[3]!==void 0&&(s=B1):s===B1?_[0]===">"?(s=n??m2,h=-1):_[1]===void 0?h=-2:(h=s.lastIndex-_[2].length,S=_[1],s=_[3]===void 0?B1:_[3]==='"'?t7:e7):s===t7||s===e7?s=B1:s===V7||s===L7?s=m2:(s=B1,n=void 0);let B=s===B1&&a[c+1].startsWith("/>")?" ":"";l+=s===m2?x+f9:h>=0?(o.push(S),x.slice(0,h)+M7+x.slice(h)+_1+B):x+_1+(h===-2?c:B)}return[a7(a,l+(a[M]||"<?>")+(r===2?"</svg>":r===3?"</math>":"")),o]},u2=class a{constructor({strings:r,_$litType$:M},o){let n;this.parts=[];let l=0,s=0,c=r.length-1,x=this.parts,[S,_]=_9(r,M);if(this.el=a.createElement(S,o),R1.currentNode=this.el.content,M===2||M===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(n=R1.nextNode())!==null&&x.length<c;){if(n.nodeType===1){if(n.hasAttributes())for(let h of n.getAttributeNames())if(h.endsWith(M7)){let D=_[s++],B=n.getAttribute(h).split(_1),y1=/([.?@])?(.*)/.exec(D);x.push({type:1,index:l,name:y1[2],strings:B,ctor:y1[1]==="."?$5:y1[1]==="?"?U5:y1[1]==="@"?G5:J1}),n.removeAttribute(h)}else h.startsWith(_1)&&(x.push({type:6,index:l}),n.removeAttribute(h));if(o7.test(n.tagName)){let h=n.textContent.split(_1),D=h.length-1;if(D>0){n.textContent=j2?j2.emptyScript:"";for(let B=0;B<D;B++)n.append(h[B],v2()),R1.nextNode(),x.push({type:2,index:++l});n.append(h[D],v2())}}}else if(n.nodeType===8)if(n.data===i7)x.push({type:2,index:l});else{let h=-1;for(;(h=n.data.indexOf(_1,h+1))!==-1;)x.push({type:7,index:l}),h+=_1.length-1}l++}}static createElement(r,M){let o=F1.createElement("template");return o.innerHTML=r,o}};function Y1(a,r,M=a,o){if(r===E1)return r;let n=o!==void 0?M._$Co?.[o]:M._$Cl,l=x2(r)?void 0:r._$litDirective$;return n?.constructor!==l&&(n?._$AO?.(!1),l===void 0?n=void 0:(n=new l(a),n._$AT(a,M,o)),o!==void 0?(M._$Co??=[])[o]=n:M._$Cl=n),n!==void 0&&(r=Y1(a,n._$AS(a,r.values),n,o)),r}var W5=class{constructor(r,M){this._$AV=[],this._$AN=void 0,this._$AD=r,this._$AM=M}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(r){let{el:{content:M},parts:o}=this._$AD,n=(r?.creationScope??F1).importNode(M,!0);R1.currentNode=n;let l=R1.nextNode(),s=0,c=0,x=o[0];for(;x!==void 0;){if(s===x.index){let S;x.type===2?S=new c2(l,l.nextSibling,this,r):x.type===1?S=new x.ctor(l,x.name,x.strings,this,r):x.type===6&&(S=new Q5(l,this,r)),this._$AV.push(S),x=o[++c]}s!==x?.index&&(l=R1.nextNode(),s++)}return R1.currentNode=F1,n}p(r){let M=0;for(let o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(r,o,M),M+=o.strings.length-2):o._$AI(r[M])),M++}},c2=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(r,M,o,n){this.type=2,this._$AH=g,this._$AN=void 0,this._$AA=r,this._$AB=M,this._$AM=o,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let r=this._$AA.parentNode,M=this._$AM;return M!==void 0&&r?.nodeType===11&&(r=M.parentNode),r}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(r,M=this){r=Y1(this,r,M),x2(r)?r===g||r==null||r===""?(this._$AH!==g&&this._$AR(),this._$AH=g):r!==this._$AH&&r!==E1&&this._(r):r._$litType$!==void 0?this.$(r):r.nodeType!==void 0?this.T(r):g9(r)?this.k(r):this._(r)}O(r){return this._$AA.parentNode.insertBefore(r,this._$AB)}T(r){this._$AH!==r&&(this._$AR(),this._$AH=this.O(r))}_(r){this._$AH!==g&&x2(this._$AH)?this._$AA.nextSibling.data=r:this.T(F1.createTextNode(r)),this._$AH=r}$(r){let{values:M,_$litType$:o}=r,n=typeof o=="number"?this._$AC(r):(o.el===void 0&&(o.el=u2.createElement(a7(o.h,o.h[0]),this.options)),o);if(this._$AH?._$AD===n)this._$AH.p(M);else{let l=new W5(n,this),s=l.u(this.options);l.p(M),this.T(s),this._$AH=l}}_$AC(r){let M=r7.get(r.strings);return M===void 0&&r7.set(r.strings,M=new u2(r)),M}k(r){q5(this._$AH)||(this._$AH=[],this._$AR());let M=this._$AH,o,n=0;for(let l of r)n===M.length?M.push(o=new a(this.O(v2()),this.O(v2()),this,this.options)):o=M[n],o._$AI(l),n++;n<M.length&&(this._$AR(o&&o._$AB.nextSibling,n),M.length=n)}_$AR(r=this._$AA.nextSibling,M){for(this._$AP?.(!1,!0,M);r!==this._$AB;){let o=C7(r).nextSibling;C7(r).remove(),r=o}}setConnected(r){this._$AM===void 0&&(this._$Cv=r,this._$AP?.(r))}},J1=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(r,M,o,n,l){this.type=1,this._$AH=g,this._$AN=void 0,this.element=r,this.name=M,this._$AM=n,this.options=l,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=g}_$AI(r,M=this,o,n){let l=this.strings,s=!1;if(l===void 0)r=Y1(this,r,M,0),s=!x2(r)||r!==this._$AH&&r!==E1,s&&(this._$AH=r);else{let c=r,x,S;for(r=l[0],x=0;x<l.length-1;x++)S=Y1(this,c[o+x],M,x),S===E1&&(S=this._$AH[x]),s||=!x2(S)||S!==this._$AH[x],S===g?r=g:r!==g&&(r+=(S??"")+l[x+1]),this._$AH[x]=S}s&&!n&&this.j(r)}j(r){r===g?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,r??"")}},$5=class extends J1{constructor(){super(...arguments),this.type=3}j(r){this.element[this.name]=r===g?void 0:r}},U5=class extends J1{constructor(){super(...arguments),this.type=4}j(r){this.element.toggleAttribute(this.name,!!r&&r!==g)}},G5=class extends J1{constructor(r,M,o,n,l){super(r,M,o,n,l),this.type=5}_$AI(r,M=this){if((r=Y1(this,r,M,0)??g)===E1)return;let o=this._$AH,n=r===g&&o!==g||r.capture!==o.capture||r.once!==o.once||r.passive!==o.passive,l=r!==g&&(o===g||n);n&&this.element.removeEventListener(this.name,this,o),l&&this.element.addEventListener(this.name,this,r),this._$AH=r}handleEvent(r){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,r):this._$AH.handleEvent(r)}},Q5=class{constructor(r,M,o){this.element=r,this.type=6,this._$AN=void 0,this._$AM=M,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(r){Y1(this,r)}};var O9=K5.litHtmlPolyfillSupport;O9?.(u2,c2),(K5.litHtmlVersions??=[]).push("3.3.3");var n7=(a,r,M)=>{let o=M?.renderBefore??r,n=o._$litPart$;if(n===void 0){let l=M?.renderBefore??null;o._$litPart$=n=new c2(r.insertBefore(v2(),l),l,void 0,M??{})}return n._$AI(a),n};var Y5=globalThis,q=class extends h1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let r=super.createRenderRoot();return this.renderOptions.renderBefore??=r.firstChild,r}update(r){let M=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(r),this._$Do=n7(M,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return E1}};q._$litElement$=!0,q.finalized=!0,Y5.litElementHydrateSupport?.({LitElement:q});var y9=Y5.litElementPolyfillSupport;y9?.({LitElement:q});(Y5.litElementVersions??=[]).push("4.2.2");var A7="data:font/woff2;base64,d09GMgABAAAAADrsABEAAAAAkvQAADqNAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGhYbDBwYBmAAggQIZAmWcBEICoH0AIHYAguDIAABNgIkA4Y8BCAFhQ4Hg10MgREbLYI1bJvWD4PzIH4HyxPOSISwcQACanYeGagniu1D5P//npyMIZBnm2pmnSxMZoeRyUFG9UgaHXO5MDHuKuxCN3L5Se53rjNfMhdKma2HEw8FksbFJav7vBzIDM7PKOlS8TSefFq7dcwuZurlCxuP+g9xGmzl97O+0UUFqshhC8OG+XPLV1htWKYbFXwsAr6wrRZcHyXWFNEjfuQMbBv5k5y8RNQaZM/sE4ALESksD5LQEpSP+4owkQgOiFT+fp7f5qNivAf3PMTGIASTBxaCAiLKwwTrwcOekbO2ufqb24xF/81a/lpE6v7cfvTSZfzI5e/tRzfpk1e5K+JWIEDF8sWH6Q/LJgbPv3tdW8K+L4Qm6ch/pySfsafEGCxGYTRCT+ORDqZ06itJ6f+0UZHgQfbLfrNcpC1dm1UQAtpKJMXDWIIIj2xnny9JDQpYOSE/e15nOe+zwIQyyygTLJB3WUdoH0EJSZoqXNXcH5ZyT0RLSZaz73Ol3f3oSzNmEjhE5xxjhcAgszZw2lJt/E9bCjS9w2qe8g2kDZBhQzoygn5Qe2e7TumizKirntZAROrdN01quky4JAOwWblcQqnt5iKSNYJhH6FQ77rx6CakfgfOQS7TqHKFqm03L4nXKq1YIgjNaolrxewYKAWbM5QXENXnPh2mph0ZlqbDdKob2iHd2jDAqXf/r3TW9VfRM245azxvHmYTTMSbJ91DPG667Smld29Vlbq6q5TopgmSYwscEOMHEsPIMh6rJbxPwiHBpMCGlAQ4wkTY6MmwMdxSSLd9ezrt+T6H02Wh/7rp7kuabx89hqtJ7kRKA5H8au3NoiZwlsqn4tRyZwJICsv/N9OzywGkQyFPn44ha140f19dAUY2RmbBq82CCANr0v8f5sK1pxOtBYIHcq+pDbOG3dLe+yQUjC3ZSpcQLEA2rhje5lQv553DSuYqnN7pxpumVbE8uPkZ+TIvudJH68Bybq5ebhCXuF3reNHZDnn2ZeY81sdY25YNfXSwEax9CinZwmI9hkUO1n1YtoyDum5gBWR2frbfW48i6mjNp2uhO22ywy4HHHbcKW9pSlE/7c3e3sIRrcgpD3KdF/JJvhPtrkvq9n9F37otPrAF7UVH0ZlZhScsz72sZz3+v6Ex/Tc9mc5P56ax6eNptJFOdbyFNfz/6v+H/8CF3XbYbouPvGsh0b22Oz0nd+M0qa6E3j/au4HIqbP7/iDXRh0Kq8FZgFSC6Kq+nDcR/KVgzVeoL8K+AYinoaXA+i0iD9epXj8CF3t243iG9DSQaXVnTAd5T7rGWmJLnEuzBoHROxJYS84cGXACfs8U7kfdtfZ5q9fa+xmsWJM24IOdYLlWA+7mO3djRWZbVZ2w6wyWNQaeiAkvfO+CM6RfTwywzegTtVZh5/EKVpWjqhpSUBXiNk7ntDtyoAUKrU5AyZ1AKZ5KvLFWSYmjgFixOMky82hjw5PXFrJkrCL3NvJhEKn2+YshT5otCrcb4o6p9jSIxlvX++EtjFls7EDtK0HNuRoMHFCGLisFRF9bkWVnYuYjh9I7akDNHIe9W2EyyHC5jspkx2Y6mEGt+2DLz1q4wfLCH7LltFKQSC6FRrSSn7qCYmXBw1OzVuy5RqgHuUrVHGRbHAENbOYhFF2DS0yqXDs9fhmsEauztmZFkFntkp94qxyjGAYQd7kmIKB2iFdGyugRimQ6xgDGQcnCrTB58tPMWkakd0aUAlIpjvWDkEXR1PGkhaWcGwlf225Y3z80GDuqUvWTyIidHxqxPYeUesaCmtTB1Gf3iCJZpJWAXKfI8MUonIn068OBW72VRL0UMhzAAis9d1W67DCCgL+As/rjwgkz4KVJInFck6XTJzqFvoxdHgTGxKNFRzxtIUs8Iim9ik/6McLDp3c52erzpznzUh3TyEjNOTrJaJggixnkMIc8FlDAEopYgYc1lLCBMrZaKgOEHf2JKqiKAlQjCeqYQQNz8LGAJpbQwgraWEMHG+hiK9nDO1BGFATdI+MJGuKQDdQNukUvrLL6YBAY+FY3ANApDrgr1YLMVv3naTFWr+jQCxvTigNPWr42T45wKd6YHAMfNDUnrL3kKT5BCsMWbVmK7OW8/TPzRRby2GZmHadAiY6mLcR5/z5ynKF4WjrOmWOkWCAhe4HMzGoCRYsTfuCOupp+XaQjFULXzHpTFF/PLWUezTouQWQplEKZKtPi3GkaCVCmXcJZVo0opLgU4vni4LvFOXu9Gy7YZbBm9g43WFQ/xaUMkXz+mLTPPQouKSJOM2wuH4Exngg5q5PTYIppLBGnmIK97lAlAIWTdrVghIZtMj3oOHuNWAshU2Iiov+KpVaUcuMUziapaqga2SSWN5qhH9hRkdXEkQ6FFikXAlW7q2jER402yHDEX2KvhZoQxDQbT0KBUqzx8cOVQAl6g1K7bPWdK3NV0dgN+kZIAIf3dYjQOSK+9y1opO7M2AF0UeBWsb0XUGqR+zY9F5h1eLadAY74i3O98mNwGcTmnoCrkGqXMlz2lnZTNwoW7JOj6xgDx4PQEKqBO7wgcOXpfDbnjvbB+D/RiT9iAJlZXraUBWM97ljVUpzBoSOAzx0rG2KJx+goL+7M4rlqLIljLLJP/ZHL92o+g8zJWR3XrHOhcPOHbEtQoJ38FKkVzgfk5I3xuTVf7y7opkvwRYaE2GBMCbnIklAbhC2hFzkSZoNyJewiT8LVYL0TniLfhK9B+icgvCsyvo99PsxzB+jrY3HyQN8+ecjnhSx5No0sM6r8UBSFqqhsCRn0KK4wFMBUAEsB7FmEoxCuQngKe318O9P62MjwM11ePmzu+fw9yijrDRr8n6Bx9/1qaL4PeFX1llostBZ+dl96/WmUbD0SbMRrQSrVBSlqPdgzUsjKxfuzx3kkl+eVymjL+g8AXqpfyFfeEcL2APdqznNeroHYVk4JYLzcD8LmXZUSJwVeC2cZaPqMmQbOzJPDYcd3Ub1QCxbnV46Hqq2J5KGaSJUBXRtf7UsnEgyEJezcYGOONNOeU1yAnnLUS2Gu7mrP9jwSRWJSW7GmUgDvYa841ErU+dUS5gZZl1nu0F45PgCZhyVcjGNdHNYpolQxsiTBSDA+mDJ6g7Hr2jVzK3Otvp+DOaHBU7N6qSg46eChNjG7aB4dlXTEfEJGki5pX7eY+AVqC9KGjm04kAqAj4Fwqd3XpC7iKOBlfSQN5FZbpPiiKQuz1drMAvOETyvS3heLWO6PGKee5gJmRKUzWm5XFC6nbnReIPw1+HatcryYhSqlBpP7BE03VrCNSuJpF605mZMzB77Nixix/pzM4W/TfEymwTSqqirRNOM0fGAPWO5Xs3m81shJsElrTQFLo8AesNwvFHW19tQ+vip8iC9pNlvYZhsn1ko13mGgcOtZr0IkqVfdE6rUkrXZ3rqK+mEgVAE7Y0yNImfnhE2MVQaNTWg3fYwUF0SP7yzjB4eNiANjZUlMMn99Qz+vVL4wQ6LdCYfe/kudhn0WDHorn5sHG9QRUq+0fsBXG5PgXx2hvLI3DvnpZ3KuJO7NWMTcJNA/60q10gYs+gvSGkTPkPaqgMXY7jFk7VKIUqZnieRRFYhNWzKOQ/YbTCc3WerUrSvSBgHB5pE3n3PqvsZ8JyOKlksv4zp9HGijsOV2jv40DGGVFjEJtiaSLg6TEethXOdlP6PGN1i+bggW7MtRH+aiSJ1J9rNM/DGiHCBI4NiLRIcMq1QEw+n38BIKdbIrG+fInpY+NCJ/6sLW7T5PpvmaKM07KqC70vxrYI2gxOKDQKxNNDrb1yWbOOukTSk5Mvjwr4k3+FfH6l9WTyaGkrgidH1RujYdO6Wclzt8ubk4TjWTK7TuEucFB5h8iXkTXwoFUg2H0ZLrYsrQhHi6asSBjvOmgvSAcHBKZLvccO22EOfIj0epbJJe72Qk8GjmMePdsKu7XSzfLoViOXWFjgD1t9UWUMHWPFoYNi6lQCp3IE6jFCdYQ3n3q9d2dcg8XK6PRVyWCcUIPdrCmAVrDD0DLHnpqYnYBlqWwr4upYZQ6TA63jWNiHuVtQx0JhbokNwmvOorAC3i6i6EYRiTbdDGsjRBxTAKYQMV8GGLfjpMFI/QvciW4OoXZ32f9cBa5Klzt4CQy005hoyEFnWN1EaVP4RJp+es9yqGErZKuToPD/0OkbFOOOoJyt3vGJAFTdhPpr63A9gndeuWFGuiqYgZIQJiC1csiJRacSf46z5UOrRwTrkODT4snQXL8ALBXhkPxHsS4mSQ4t0d2ZfZQPIcpydz8V7y0q5xlzoD5JHWDi2ECG65+Ad2IBqpm1NO3ZMPqy3oNnSdL5IJE9SDQ27IuEcCRLtEk8yF/KZO9xifohJngN7ie5dw0kZHgeFYR3Cly+zAa9LrN9jCKAblYQn9tc48A/dV2VHYiDiXvJ8jJe47XQilJjxODt9huyjJxmTavL0Tsgp1fltMJM1h4BeNFHUJpPSPTzLptjVpnyaTFHT7ov3LMZmJYeXnF2xfXGXBm5HDk6Yxq4qTfVdMCVpvhPuZ44X9Ltp616AN+WkrcpvddMiPpxRMhqtOQuPUtrZ4dISm17/izk25hFcZwCPCLLec/4QlOr47v+yNzTyMBmOcRStb9mS8ouvuOffl1tV5cu73+JLPjzatG1oaLP0KbGh1v0xrgcCnSpYEA/yQ35+FY8YtH/QsY/BiElHgolaHYQI80w5fStpx/pAJzisiciDTiKToP1Z36146uBFwxnZkDT5f2vVmVBZ4ZmnZQ+gC5wyzo04L7z6tsEygNs6tL4WGsYI7IFAS0X6HstYaAx+jrpQTW/mYZSuJ+PSYwFm67cQ99K3eYVTtO5P2mCUuKX6a4tdt5Ty7v0/UIelTtMhM89GiYVu4RdjXoR1UB4SbBttEQLLe5jsfdVmm4ZmeM9pAaholchFNimi0/1Wq30L5pU7dnkqYbbdZv5AO0dNhLuBOcjTavv5wDAC/95KfN8eutZXdHafSmBlkZBZTaV41s3F5i4OxMdlQpdRflxR5fW1W8ZdK39pK+3ZSWAbHgiD9ignZPX7VElgwVoQ6/F0vfXU0bWZ8KumCt4YM+TH4HtQacyzBRSVkjaTPqJCsr0FAOX71xJK3PjSwFSYxF8kP40sJgkxokGYWOdCKkmIZUXEkiemygkXTFrn5u6M613m4ubzEgbhNUVOamC//83acgUMXK/As/bKh+hpsMya9FM+VWEFnjb5p2IcwtGyItFvpX+vRGRWjDBxbBymOcFrUuXp47QTnhgF1NO1SOzKj2acjBQMKj9lQ9SPdieYs1v2gI8WrSgOq7DCuLCQlXJ7VPvWgPJImadqOPCDVbv96KInSerVE5C69mgAq6WmCpRWGZ/y625ut7BEsahPUg40kDxMxwO0oi4aou7se9xBOhoepk/shApxa2LWjr0iCOiYcO4paoQYCfoL3KES++FCRoVL9gALN+tgfSzW+IECDhUoO+MBLSKwcMk2UImjVZjkPUbj6IcDf2xioihYWrctbsITJiFF3mVxNW85iloB8nR7ZtytS3lQlEi6Avj/y4dUC5kLVYbnTHl30Cill8KRuSCik+IShjFUrmw850ZnMAhRlqddeJVA9KJZcfCQuy6uSVjIL0L5bc4k1ZcCjSKuPXAJNK1suud09Y0sB8mVPc13nPB+h99Arc4kZsB2nFZFZcwlbtpbPvborj08tYx4mnNqPsmNJ27QUspAgGrqGOCUfKtBRY0giK2HVVZ55zbtT/5Vznf1ZWxkuIu0ZAtqTlCYdEy84VYxT/XgIvImZjlgPUPTChyBO5n9ai/6P/b8mc9ZsVa20sDoFUAF0VnIOqTmBCBI9zlkzZwLEIGIGQjEgK9/tgYTEMUByCIbjsBLjlpbHDiFrHgOIAWoTvy7PjtQmW5GCJBArW7pdqkHEK5CONqOR5KsiVGLyCQok4hfUWiGEFxvrw+LGtnF/2vyrJAC0f7o1zxQESIHAt6TYUFymVKqMEzKcCwxFaspqNfnbAJjVNnejpX4AASQQXuNoiyuUpMR4Md05z5if/HafuNOwM+pfr7DRcGPYmTAv2ZkwY/hoqiK0Y7J5SkdoxxTz5AfR/oWjYWlCtjLSuOLNESaT10pn5gfz2q88FVxu44zpmeBUXVFyIzUtff2GoxkuNjM9nJpDWXIpS1x8dtzh1GCqIJcKrPpCiiIQCUSkLZ9XZAuO3Z+U9hMBMkQcPvtQ4ueaDIsr/DMdVadxxIUNXIgCLtqgE1zJcVEEJK5PDFA6AxJywCWriLGttG2PncVGHCGSJZSsQi5kJGlxJOmCAGEa6NvngoJ2NwBCIYAg/UD3N5fPaZfl4svk5Tusrv8nzm8a7t4yo3m+w3Xmw/JZTccmbZk9U7jCwt5w+XzOhujLmf5rnDrqcpcFR1cOEYQIiKE1PEJC8NYMEyAiiOHh8tTECxfk+T4KL89wx9FDhOKRv5Poa7fSV0NIaJgJfgtmXj8sr+ZIfuWfY4tHK1CU54Q71VbBTUMhzdgYurDoyNljqDVZLeZSDwX0lVaq1OyYXlL0VwRxdEraX3gUQAMACRA+LT0gYHlJ+jsfD/topDa7nrZFEkAiIgpmkf9SMdJ64dw6TKbwA5C1x3ZAxN2qZJstyaDYSFQLhJiyCiZtpi0uCCjwLjdUyQiWleE2msow9EMkm/JlZLWNLn6wyH80CsEkXx8ff8+WF5t7fYy+PvuyAUkJyJ4Eap/K7Kh3kQJAA5BDQAQQvKvitExTdhY102yxUIWU1WIWip98CFNktDHtyg2WKwYLzTgY+sN9zA5DJWU3eak8BiBDcIJm6ndSlrxYhRn3Z9JCJa/jugIHCAfIBojizb0QnCu+aXDQtM5OO2i7ji4SOWhGTZuTpdXM4QnNlCXbpC+hgilBuYayZFHNlK1RVPxDBZXpTOGJqAtJHx5kaEsRU2bfnvRJQI5ymmZqdpqsFqraFf5KykIVkH84009Mh9D0km8GGlAYBaXlrHcs6JsnUuJcanPqxLM8Gc+1qcfNM5SvjOjqxpxq5RFCgtdK1AY4buKQANzYzLNS5jpXfqinWwC31Ld9NnViavM5N68FPR+R0yQJQBSAKLz5n35rmI/NLqFtUgASgcwMRII6v+wECU+1NV/F/Jt0pLF//qQt7SsX136aVWynnuqysnThXgN8gt2Xp8/KMdFUjjV1GCAWB1dH6Z3EfxLP2DrayzeWT2m3HwXkDVrJBzhOq2scZ/L3tUwc0p+s1xOZxE5XFM8hFaueL/X0O9T1xZeOXPmhfrPdZrSVvYdj13EsfJ3DprLZNuL411gm0wDwM4056uKigMKyuHRSO56DoWCGjRC7l9S+jDV4V8HQDQ6SKmqgGcU5M5aT1H5o2O48B9uOY89mZmwDwGv7Sb2GiOFkh4HkMaQArxb2JYaPH8E4XMWvEglLyGZVanh+lpuXwt+Co1ooEi2GICOtF8JE6Uq2RkdWdQ0g2SYfevtsN1ssKTiBrHbH8L9WuAOcqwKtHivf0Em3o3p19pAIPTRbLaZa6qX94tsqYuhCmrkL0SjvWbFL7aN7yuWeiZ6jn3AeMPu8I326zkhLWo5D5HvGZmNGYfh/SchAzO8pOAvyCb3Y6xaWcWOQbuMitjcg+dqlAAvftNF1WeoXt/hU30iu2usx+x7As07G2cC/lwy/b6iXtKjnesVZw3ShRKYLPExSKX6Skmj39UNswbGrgMnX0/Ymhl6Pm7CxuMeINuOfj+R3ZUxLCXgM76ap6bmHzdMSHckoFz6l8mamVKPK/Jc95flKL9Kzq/1ZH479CJhu2G4vZuzDOPZyajP6RdyPLygpdhSXSTKn+fjX+FEmXSyJov2/f/lhBhBIgQh+abGtuDIiPo1/LYOb6T1qJUkqz2qawpko5hcSQI7hiwiQAtG6HXURjslBurmHBPSQLdFOpXzQl3uXKarQz5e2VJyB9PvrFLxYRA5I2AMSEsURiv11+tC/LUDOrSd5iQSqDXNbEC5HOiRfFO5WI1NAIk8xr45EFiB7/Nm9/mR0eYJ7pmxv6pZQlcM9jlc+/xW791UXnP6i3CrZY1RluqsgdwWHvZzTEskjAR6N9IQxbhpO+QqF63KFnpvkOWe05xHIRqR8RvUbWwwQAVANEMObRd5nxwGKIGAmCK/XLAL4CmCHgD+9FcebcNwKIECylJ5obtuVs4LLlZ5R3LY71fkCrV3QyAxIM1EyoMpBjRMjvFbOfd7rk+DTq3Rd6RXB7Zp08xmjK7Su3gHAB9hOSviNXsydaW9Uqd300JJU1yVwSRCgGDedthsAD4eyGWD3Ba0PwPBlRcwFpiiJfBs7bFhhY8YZm5Z8Gy3CMmM3tYSHlkUTk8UdP9n8DqhaY2UIVqGEVQGPXIwnfTEI3bSmnGvalmHSWvvYP+RLYtOW9Zn6VP6W1D9Av0K36QomQQ82Mz+XgEAc0zP01wBSFMq7juMWO22i7RY86fz/DgLJgHBg2DYg5ADbMFzb/cZaHJNlUDnpkngwSkDkX6QEU7kKNLSET7Et/rDI232cABkQ+2i7hT0QvP4Nhi+lmSMMrSmdyfNIAJbRDxQ4VOb7tEWOnIbYrIIKGGOhwlWgxIdHTJrlwmuJ7GuRQ3/Sr7ziCY67+jtlzSPr/o/zyDSvfsT+8FWiw0PptXztr8Uly++VXf6/a7rdVTn/UBXM49r6dg9bZQ5x+h8mSVgocevFpLO8YJUySkuTIfvDzApSZpc8399otcFM2y/Z6W0rOXdVSrQTT1xnyv6mbWObdJY+9gkou6i1MRes5TLyT+VvjS3v+RrT61ErnFsmx5ocQ3Sjk+xP4ombsQj24NywcAQyd/uERPKVMgeinx8ECEWw3ZrspQqdGis9rpy1cPPJKQxLLd6eUfOnJsRLjckzIpgRta6Tahyzj7lJO8ZpTiAymzmYyOYIPxIxye9NQ7FyDxnMKUoqAyndl2Tw/0pETt/qOm2rHilBv/K+gjBByor7+tBHeiDnPiBRPCInDLvVD+vVCtDXoCorHl30Qcp9t9y1cjkZXazhdS19teDnLkKDuqpOs8tOt4Lac2PPT8tfL+clc7rqz7OXVHlk6wa5idyOgNT+XNdgrmX1p3qIQfp569mYCRIpPK0DN/3p3NIE5MXf8Hom+2cgQgHiCRDzF/3Wzn5+YurphPBhjytAIICL7AS5wNqzMn8BeULmcjLDdfbALEoznKZpzLMG1PNHPV8gUlFg+77fZpkvAxWejUeVflGdv7LHOv8L6b+ePNu3LzjxmAuHG0JkWXO6Q7THXXCukMi0ylf8FoPQDALFAMxE8cZAjlrusaCybDukB8R7lUgRWARpOXmmcdM2WpqAASRFyJHhqyC5xlzkGqce22pFE5fqdAjEgNam8KPjXkeDFycBIUaQtDNHEcakJRQ42HyZ2GiF3bajH5CYgP55oTZU4EsCDG8hCD+C2BQYktpHgD9BNPdi5aDFylcksFcmlOPJRGsP1kQQ/kD0ClMDN7Ufc8sw5PZ1PgMIBtiW9h1VFuaRIW/c8mDmhLTk/6/UcKXlp70hZ+Kd5CtDIFPDr/aq35OcRmVuOl/vQ1N68N2Ft6/Gq2bXQmVKTh2gKED1AFFoBzKPgvcH/H5Z5cvBRTiHF/2fHOT/Ra/Zk15ruqBjmmRax5bt6QIuhheXtJcUZ1sK9Tozpe/SV0OnI0rDocyD78wTY311S+feIgRwq2fV9XmIuccmN39ajg1xYqhz7k0edM7mbP/kbff4vT5cF87zDCKY5e8jpFeSwaIZg+0Ejml2itQIuaOi+ozslqyM+sysluyDoknKesV05TSFBsox6oZ9ar8A8Ad4TkvisTcxsbFVytgYv+2+VX47Jnme8jTyT3oi/k6+0XMXPyp6cCizbiGGqi+Q2NXDx/ZwVRGXM25oJUBIEJn4TEDsu6M6d7WKaZzJFaHypLoWwZ1QBPFJxmR94YwFzwjUWGHvKw7DZ3GwOFAsf6fC882A+9J/uiI3FQw2IUKAkH9QGc+ZnxvM44+MtCbuLbswR+zRZ1s29xYIiFtKs22+oGAQeZBrFu/mMgvb09g/Kb8PRathE1VL+FE2BNiKLJvEX8up+TpGMDYEL3bXEWVDuDiWsbtp3r0m3uvbG9fiYuh6ccog1AT0+6dlTIKrFYySCcclaGJKcxNIUJOheaKkt7VZ10Y0luvvBOaD4YLg/oDvFkwKSrKGczBfjBMYvFqwPie3Z8MIkh+5cPBCHaBoLqoHbjTaiQ6358f+J60PPC5MM0WmpQlFEmGkKDSfGxHtFx2OtkNYcAP6jhYY4nlzDHVdRC0CKaBXG/sS41wlLJW4Clflqys/e1oE/dctq8ujHzjYRxjr+L5CZlMKRtgWI0q1Ww0EV7vwc0KG3TPSpaqH9mTjqXWo08fqnPYMfr/Jqms5YujSXGf3yybIURxjoXi4klEwagWDoRZJoCllu2P7tfO7VYSQgvjhdjdhSKUtGhNzuAU31LIr21I2ZUVwXEx6dzXFcGdyxVxP3Y397Tc5bpuE+CaOeCFLGYVmULEXaSxDDXcRb6s1D3kBw+cAhCCYg+NXsZOGOgHwcFwGKARAhmOcMpSp7aaGn0fUZu7vDtLMw31e9VLd6jkjxZebHT4mEULjRt59SHRPLZaW6p1u0ru58dyZ3Ovmms4GMzrvCEfTgrvYKFRc2/d+j29QlvfFTUEaPpH6WA8f/MXaxpLEMzhqvbFsXx0RlbRhqa2tJ09MX3uiRavXunbH9BM7tWHsbLH1u4r2yzm1fvqOnW4//QY3tmmWeVH70mM3ty0L2SNBdAdnZTS1r9/249blwo2OUKN7u1rdRPN2qapf0tXEysfKmME2GapBoQ6h1NHmNnEHPfFjADHVSJncdxWDf22rEmxwqRtktc1l1G0Wx79s0rtlUJbxIrawXphqyYk1J89X0fZchq7Cse8x7nlF4hbY3TaM01y1i0JxHrKZg7VCkltVVNR/USq7rSBH3u9WPBDtIWooq9WsKcoWNpJGuc6MZ1N07rUh5NgYdVRutAJJ0Mv1Fu5QGRIeslpfJi7L0I4OVXM4oqFHjgI2NejHqwJRYfs7+k1aP1gW5r5jC4L6A76bPylIY4ngYO78/dzvU7VUo18dlFRlwHWJnMGcOuBqTnDVyA+3X0/M7saWn4NoagfrPnu11FfoS6zBvSkJjYnJBrExOVFrFBtm7zsbzdDn88YpfuMQvq2NMeXlmrwpS455tYdHlL1oY0xOW1/65rewvjKGd9cC/jilXN5vTTE9Accv4vKGcgxf5GD4Doeq3FI5UoJTpOOnLWFbUsFgD0EIPEwefsHZECobZs9IlqB075nJ14u5Tcy4prZoLqdufVF+NXmy0bzl8lo6Ct5UrB8oCqQwO0pLw7Vy9OR45Y7qRHQ1WV36EW/XNGWB70ZvHdUyyj14N8v+64P4Rj9Wl63EMrgEjNQye0s39EDe6UiC88Vk6v+bJYQt28aWvV/dVm4ZWvRixtqS3MyCkZuVJ3Zn5lXmf9b4YtaiCmtj57JMj4ayYlXU11EtTFEKLV+5LIyDucxxHj54jPzINzTCMFPwujKQXoyvtdvHkDz0Uwcvmx4zqneziuvW4jQKtC2O8LB9hv6GmLuQ0yFtMOAZXEa3erbPnYik/vZQUsFMtxOe2mAkQIAIIyABfLEk+RpdXOW5pvGRc78M3eC5Y/GptWt/owWnHtTouW7tb4Yq6MyTJ7+nUPTPYaNPniI9VRTnqc87h+ann9DYQ3qsEq5jmWAUak9l+kzkGBDDdk7ocXDZ86PqdkbA70kfUvZddzy0bIZkH9m/GnQ0c4GhdbNQ9j/tSEsipvGIfKmQXzWNpS+1XctD332zx7gpB7kqILJNeGX2T5/LGxWIfJZJV12quuR7hnGIGyarZT3q4WDPJqfn+4qEkDyLSstxVAodZgrHmEsQAhzTMfRXEXyKXxRLjYFGC28cx3MZOo1mcvEHFyhuBRXo19jY+tDgCVwedOxQeuA5DnyVWOSTpB4kVWJISVkWxvHw9ZfZwepS34F0rGC1qCI8EkAAsE0Kw1WCSp8u6f6JHyb5/CL6tE3lXj1UNHjNnprsd0NcEebB4V7hPGU08po3VUuCC6rg+2PCPTjDyNFa7rcB/ZBoiCUHpGge06sGMmJ+8xgx718OXyI/UPawhnvvGnx+SpNUGr3Q7W7+Cz+l2/UL7uHZPh0u8FGvdHoEZLHW+ucV7XBLfkc2JbBWytnRVo9JbnfbIvDI4CwL7B9FQR6R5rPVewU6Y/Vv29TTSY46Y08Un6bXZIA9buRvo5U2m2PpdWdpxp5BO5NK2ubfxgyg374JT3tCcewhjvlieMAPjMTbItz9ZmsU22X/uewv5+LbZ6lOfOPLY2WKf3rnB1tmvHjAsjFOegV6rJq76jLR+mm5tn+NwJbFogTMYV2iexPNmreJ1bfrDeR+cPcDjtWB5cjsSUB7pWB1R3tpM2JuO+kyNY72UmHl2vZKM5xv84csw7maPwRhVe+Th9W+fPkW+aMvIdA3Bgh9+Rr5lX6CcZ06LdmGkVOb4krPoLByQEPetc/lDR9fn4EAXx6rE0x5jphBBX01shadWdnF2BTjmb1TJ5PzvK8wCgczTtsb6KTVfyv2qd9s7/QflhdMGuhf5IU+PnCFrRnMbXFYHRyNOEzTMyyP9YxsoJ8Qhj4AbTIvdYTiyC8caBH9RihXgxOKVY/19QHslIiVY9t70maW84xEcwPWGC7BMq6Y4lBi4D8KB7y8MsDBL7m8VrQhEEELIDYQDD/DTCtU4xXOt3Xeq5tFA4kRBuIi1Q3gyiGH9kP0CmmZy2UuJBwdMq8WfcTtxY5oJwp0khCNqULmsi3C4TBQ4T5qePjEOPw8P+/XbVvINHRNmWdJ6LuWoauS4HaVjgN88Dqm698rhLjc/kN+39Anyoj8B931Xet3qJvLdhcQ8QkLod43TBerJoKpEbk6kKOEHt3/g73m2X0o+OF+xFsaAi7O34/LMg1NVaRx6JiqxNvpuGZ/EQF8iT5HAa2ozUE9QcJ7F/dcrafMgYC2RltmYw/3r0MXeIoEODu5/rD/w2LqLsOlSL02aC1dchWX0YjpwgXcn4andwzDBZGWYTsMVMYNBQPdNmT6CveBNoBW60iPR+aMsLvOY98WaeTbhiydDvaBCRi14494DkirEvdGJsrENnEDEYx6IwBshVmT0fK6xNsFDzxrFi8gGFTyDaDpnDRIuCSvt3iNtZMwMS3+UR8PM6hrRSt7AicF2qCKFRHzFc7SZE6jo7pdNIMI8Cnwt0rcmeegrhctXbEYDy/dkXhvqRH9MJ9hIJfiQMZZjf4IdiGicyhgzNkUgrMkd2Lczx5ZlfPSs7OSuzBPoTZhz9ceoEUUkrIdAjFQyyErsfVx5vVCrgd1q+htB2sUUk3jV/AFUVmRuwGogN7IofpkCCbHZDmfu7pIQl0RnBbYhd1JUO0CE/hYIgVJEewEOKTNdXLSgDu2oSmiVXbPyk1gDVC9pYC4JwAKlDuyoOoU3ghyvIMZE3aVXqY6WsikX+VJ4BqqLLpdGsYwpmK/KxQgSG5wJ14qSSpadXfCiueYmsz4xx8Sljo6ohWLaSLXTK7bpSMJSX3lnvUhkLhoG2kAG3PMWB9LfTWRxCpa2no9ncyanTkcMQJp47hBCBci6NP5N6BwxUQW1blCp4S8onyOiXMJkQUjTOEVVHzL+SrO1/6dtOgzjm+0p+bdVyIzPZW0vibZz5FTS5ztyB0it3D5NnYoTTxlO9+u0xbkTsjsJaP/9lf/webfSLJx8fagk9vTFm1VDP7vssFhwttmEUZVaEMB9RRV2NhA445HJ+1R96bDhLqnADqiLXUBl2ef50aGtsziwDYV0S7swd4W4c0NTCzIBQ4OYe9d0Ak9klldlqy5JgUpv9rDBKubegBbdEO0ove1m++IjypsvF0kC1PsCLdwwQF9UHWPKBuL+5FvjTmCXehAZ7zP0uKRzjf2toIhC53QRUxZiYd5uNKxXzSC3SlfCR/8VQRQZ0dEAvBnTRnKnn6AZGnyyTcI0jM2No7Wu/aKV80QhtHSQ8pTwSwOzLUUKcJkHK03RprdPwB+CdsFwLgncSeRMFfirUQBCvZMa3uuxogRWbLO5nCnMvMpor8CFebkvoELsKWUJBKQWLqOI4XhgoSwuLsI9e9w+rYq7nDDaMc+fNNi2BokUgMblV6gcd0dH8n4F4piBfS0z6wGKNlaaIQSb654tO1EmI9qQSuNStPpQYX0QV99iqYicX76L1zqriDc0JljaHAi+gwzlVWseIBm7JVBaRmFcYXDHSLzYKZ+QW8HncI9Us+HbUdkecSGG9H6jkxbV0DQFGpykLMXqw5CCr9yjaG3jkqXCFbR1aQKSnCV+SlRSIXUfJ5cYPByTJKSrUisQR3Xv7yyhsYJ65riBzM3ykJWcVp3ND14k/OVLG+ZDWRO8M4O3MplhRU5IEb3ZAfFcxtOAY01yS7EgS38MDgSemcUtiWJCntmdjKeMqyEq2MLjSha35bQDAC7sYhpmoTVpCHtHTMNk8XRck30fTm7ZV4W0VgP4pM8D84blZDEcTxl0pO3enssOW85UiM3uR+vRkQ5wrjdPAk7SwrxECsPr2Hm8jxLEC2tsovF7W7hF4+aIhQjOUOZziwnFOiOjSgB6TR+LSZMw/Gspg/9EDvzpJlxJ8EDcezl7sgHZxeaqTpipCKZrhCkqsLc1CT4Vxmq6LalNahZTadhLYMezDyOu0VpcMAcdwY++AMydZerZCVC4bo6OEjss5yadiWkyg3HzagYnqUGesBZSOLkN5LEzufkdaWMHYaCF/fK0lg8zlWPduXNjmcJZMyzO11QYg7zZgcMS1OTAdt2rr4k8EiyKAcbWCH1i6dawSmOZ1V9U7gL3Nj4jiZNrBqjH+Dds6+D2tRE152EmE3OEfjzMkAgJ9bt+EDD2KO2dr6OukkzugrDjF1/So58GtXLEJGWb9CR2WI4LQfa4iY0redvf8UHG+qDqFOqfVkQ5OaKzNFD74gniTp73VuqA9opD9cEEIQVBKwXXs6hNi1k/wVdxmt7osrdySKC4kA/cPi8zw9zVFbMmsleurJgZVaCLTnVMcOWuNEYOsxmqNjSLRTMVy2JX9lNq1B1WD73ObngyQM2A0LhG/dSlGUAQZHUaJ1k1qZSr1UXullLU88pyFSa3DKYTr2Be85saZgoW2nSNTat0MRTO7aBQnZ1OBWi8WcIrqFrsbyIL3WaNfGWCwunl10k3Ypeh7oRV85yFsGkCTNDu+wfI0VkRGgVeNn6TK5aghCNJYuz4waDH27pW2oCOnnQkupko8ghHT3ofZ30PVQtWsUOcTpot4ieDmva3RyvYyA/ihjdU9oW87kv4UxL9DIy/rtwj1FCF3P/5DAZhIztjSa3Ewv1TMalUkIiTpBQsebiKk/jYHZmJ8MsYXkouXjh5A44Ja7iVaY3AGOxB1LmJvkppv63LL0j+lyBCY/DzC22fV9KfLb6jwaFSPkJqtrq0FpedPMzbTK7FdONM/To7qkNfJeXDE2n/T7ZUntbmur9WL5bfTfpK9IQQpZ1mTl1u/6t5zmuz7REgoRWhcbv3PlA5gn+H4Aw+juHPLJle4OqgeUk1zBrpNoPHp2c85Jwy73PyJamfRuHGMu5vff3MgubuAlc2zJU3nZBs865KOqWcVrP1Xs0kaJcdUvZjwfoHEhOMLyC/46ph7FPCFQLZZRItoSzZCTnvE1DQme9kXUaK15Sy+QdfEI5m/7f3AT6gRIghaKf4d5IEF8eecQk8iQW78LBHLyoTITnsX/7yz/Y0BA54P8k6KDqEyjDT1OfbuLPHq1wBifObuNvqYxRsHSFt8tRxMVn1Xd7FR0i9YR836zd7VRHteNlUp5frt8VepJhZVwA6EwDjm9ISGW8L1ZCrdmpsdfhJ4HvPvPSGmrJIXR8DKSfT/gGjOdMheJqR+/Cx6JdCxTsjFoQ+IaCssr3BU1oBMpxMyqgV2VpHLiWWugFJ5EEF69T3b9iu7hwkHcqNqgfBC28x8LKvnuPqoHmiglz/BhjZ5unZCQ7XtLFc01NHjmHctRw7e61+2dsQjJfQtEHDe2t3ss+zkjxcYe+rjjVtVqnhQXEJOi96XSEHNE2G3VTGwjDKGeUkiMJDJNz24DOPpze6w1VKDy2T+OjfbvngZ8sDKKZbzYNOlq9EwDsUe8y6ACD88Mm50lT8b66RyzAUz9gKtrmQlUyYKpfsX0p0+6rReKecfzYlmmo+Ze5jjVszRn7ufLClxRjBdTEfCWuBVUVLN2prGGTBNOvx04wwX3zxVeH2rKBzo0K1bt7h9GvlElL6JZVCARr5RZ0q802DmbNxxHp1+M2fcO79MQV2gqmU7l1PWz9dL7aGqC8aqTUK455OA/MypaFFEFXQ9fBcISZAMeC1t5z5CxSWDZaoxJ0WXRBLNPSF0FbSaWxeTNFmPxgmJB2eCQFUxciUULRoKGlW8RangO4X2lypuoVr1d0fWtBhaHSW4bBdrVO/FFXGiZ+ps8v+Mijr6CQ5Koj0UkLSa3PdSO0SqeEI2ZEHMVHsD0bmOoiu3KrJ5RHnhsXqkoF8xnLMKZtgah2PQSmziIc4qFO8rayM2u0ElbVuRMNjZk0fwRjhJMhS67r8BpfTZn0Wa+RVCMxtzGh3Z1Tije/e1KTxtrZvcTQZqQgidRJkYjov3NS0jDf9fnhJw4EScC+2Rbk8BTcD1q8XiSy2AFgKVGSAEbPOikn9I18x1D5Ntp33CILw4OKnnhOVDjQkb2BX51sXXlghr5MGnm22undHc/Q2ELIX1613K8WENNolxUHHksMg05pdBnb8q6YKJHBZgl6iQKXPlXP1Hgf/lyjJeFXhyDpBOdAZ2ZjTkmL6yu3sqUJp/ZdrMCVL4sMqIsrPOumYGBNBwQK1ls1C1iEehFCRjVqr4CTaWmy7mhlWw6uej3K+ZoPpF8eIrPp79s5U6G4vV8TzsJLC7XAXBC7LKM3Me+AYytzc2glu39TtdTLt9qbBau+Lwha0U7kJTY5ezpvDyC2/Rk28JHWTL49ed4wtiPZsi2PFDnfrOOmYChd8nTuCWLGeuH8mA/ShG1XW53ThUvo3zKfFdqi5kRsduY8YCpQ/zeKMdbBPNpBBRWV21nFjyWV1LcgRr79X5axr3LBADMZt3Is4pZIMTkX0BMY7LJ+w0DDqi3grVjLn6p5KVdWnlk3PxikhSzzYuTSZ+bUvaKXVlmbMqiwidUT4W8soM3rFtFuZ83OmQcJTUsSqmdSQeHVdOer0/W1SYhI37xvbhXzX8WyguozK0YIi/YwNb6DjgviQ+SO8/HxXmQD0M+dCkNPgaOJxg37OhRkVmz+OL9bcybPW5PhkbYiw228fezlO2qv9zd8vs0rlgZVLTdnmj9dc9X32JL0Ho8rea9vWYtc+CMehbh1tLsnDAcsZrlKV4T11S5KMpAueXgPLkz84enCUYCFePQxA9JZFeP+stpaqFUoPHrY3+5J/p/eS1xtT99NCKx0o4d1u+s0rB2uvyoXHbYrbNXtLUOPWiFrvR+nv86mTL5tftsGsz5iGnF37qFW1XesAN52FVamxpdQQrXI2qledAUwyDlTYTi06LYUmlkWw9qGZrXSxxL9Kh3y4fETPdmOCySzHEQR26bFFnNf4n6ZX8vrcads2oZ9FCN0zzOYtqByrPBgWRAvPjoHyJKXkHoJCHqT8Ir5mmXT+L5rCeLLbopxdiA/6ueozn1+hesWMyckR+KCK7QqFtE5+1KGyg8x3Dg+iIeM+tPOmQrF9fvwXwkPIrIUTeBWokmI6843VYlO2ivY37BI5pAaaSUMzlmjcZkuLq+xrs7V3o3XCdh2BxIUe1tu4WsKqYH6mumlQfrgU0c3j3ynZLnyAIO2jyMXk38kEkyH5+lF/lVnmxhHsnubbahSjYgLTlVVpGS6SWXsC2IRSTxBvMzk8QfHk7Gt8hUX57Ke9XEEzC8nqZqTUyS8YKpZoyjETYqP2NeNusXQFlM1oclscqp9lGJhH4BD8YlDgnvaZlGlhQs3UevERq401KlMZQ7Y26YnefZNPpZjEqrOZ3L7QhOa91wwP8MPeNL3MqoS+UDKlTKYVns0j67lB8TBE4ruA/7z9r/dxerZshy+Wj3L28Z9GJdw3LJraKkMAjk4cCkg8Sf/JUDqgMP5P3Lpi7V+vb7IKzuiwV+QPBDYFei1b87caPHijjp6yqcZyEJ60Sepmt38gas7QveD00Ln367xs98LvW5pIYm1KMrzU3uNsrzSdzweee64G7xTbtXNhgM6txxV5fL6e8QmKuHu83z9ul83Mo1DW19SI0Kue+wrXsaGYvL/K/MicjPkGjJkZYS4azQP5IlLP5tHrAiWW3Dosc9Ldfab6GYTLTOStkWg39kP3U35soXb3yn3/ZIq3XISneS9omUgbzczNjwYIFTEzxD4DSF0+yY98VQQun885o/vsXjn29F/sfjoEF75K3ozUk9HH5Y5CsK/nBybfWhc/dtF5eS9p96pwwzm0vPrZ+Igll9YU0DdTWLz1gm9Iq6lUpykjYTqecMBuvoxG5sJjYjcyO9S1cOJSSPOQ9apX1IX7M+PI/1Nk6U8C060hKoHeT5NedIaIut25pqU/i6nQYIqk9dgVOVaQ+4j/EUN6EbwDJ2/SSuIoHPm2YIoM5JhwlEXI6sB0xEtM7vwGiU7//AfwQLrbHNe8suv5ImUrnVAm6ou96jTiZWVUvMvbd6gsjLn1+aX1hQiKzulLKe7I3ttmz7PKXIH5vQWJy97EgkofboOUKScV1lOyj7e3csnuwTkO4J8RBwlsXH5OYImR386N9HWn7gsG1yUmwt0aWPoN8w5SpsxaalhiBHTc8L4MBZ3iO8Y4+IkLrK6xkBBz+5wN4MIsp5U7dn03xJof/Baz+pS/lSQcvJKRVXi0PUQpfTXmhosEwmeSv4rJQdP0mqAX9Kp3JmeuS0bsF7T6/xKi2xhSv9DVjEbVh4i5NbZWbkZ80DuwJw9ZLTJZYxEQloYsMgTIqoS4Qh1esRTtLFSmzZrnZ/C0iUkTGOaNKnLJ24erbeE0zJUYxvuqdQxsk3xvzG/Q1oW938zF5kxFw/mo9JJsSl9J9Wi3HHScFjSSmdwnTTT7wpPmmWTBHPRXMdyq86nrkMyZfcpakzW5DE7Lb/CFLNFM9v9ZgNj5vKY5SpUpVmtRlXaNCFZ1KnVZKpWdnUm9zXb54YisRTixGgXa+UrqjNjbLORk+hUwxmd1jKRgpqGVqsqE9VxmfWze4sm1eKAVGYiP5EkXpIpamSlZfin6jQbuWabnhKJME3u2LEiiZBaiKgJTU7E0exQxiKVGDRjUax4ZDJbitZkWw2qb61VB1lFaHp5hoXvniw0szxalFCh2aAT+QNP5j67KDNduw4zPWM2sJhlssYmNrKZgESWtj6ySluTnmbHbBUx58uprdotZval6Jj1fpGa573Cndvy+q1U+CejVSRn96c5/b846jsuG00zjP/vw5edOeaaZ74FFlpksSU88Xnx5sOXH38BBAIFCRZCSERMIpSUTJhwESJFiSZHUlDaa8aVVAKVxEh5YJEkmdbzeyaIEqM06UwoZhkyZcmWI5eFVZ58BQoVodnYMRyKlShVplyFShNUhW2TPvMN+cECKyy1wxI39eq33CLn3LXTR/b4wmf2qlbjXbW+UudzX/rO177xrR/Vu+yCi/Zp8IdVxl1xVaOf/WqxZk0matWizQfaTdKx5JAo/tKfZrqfzPCOmWbpMttxH5prjnm6/eI3J12z3wHX3XEj0kGHHHXMeYcd8YmFdhl1xum4ZX7ve7bdSi+cqW3vjHrMGVcss/+/h96MnC+up3shk/1TSf9Q8Gj/MuTZxXA7AH/qeVXrRDUzuwcFrdzwSPrswdwHvzN0O1gPxrpPVeYmyk37827g+v/mBQVud7k37z4SzvjHg8Bk6m8yV41OfJS5wS1V8+n/LBMB";var d7="data:font/woff2;base64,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";var p7="data:font/woff2;base64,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";var l7="home-panel-fonts";function s7(){if(document.getElementById(l7))return;let a=[[500,A7],[600,d7],[700,p7]].map(([M,o])=>`@font-face{font-family:"Rajdhani";font-style:normal;font-display:swap;font-weight:${M};src:url(${o}) format("woff2")}`).join(""),r=document.createElement("style");r.id=l7,r.textContent=a,document.head.append(r)}function J5(a,r){return a.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:r})}function m7(a,r){return a.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",timeZone:r})}function Z2(a,r){return new Date(a).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:r})}function v7(a,r){return new Date(a).toLocaleDateString("en-GB",{weekday:"short",timeZone:r})}function x7(a,r){let M=Number(a.toLocaleTimeString("en-GB",{hour:"2-digit",hour12:!1,timeZone:r}));return M<5?"Good night":M<12?"Good morning":M<18?"Good afternoon":"Good evening"}function u7(a,r){let M=new Date(a),o=Math.round((r.getTime()-M.getTime())/1e3);if(!Number.isFinite(o))return"never";if(o<60)return"just now";let n=Math.round(o/60);if(n<60)return`${n} min ago`;let l=Math.round(n/60);if(l<24)return`${l} h ago`;let s=Math.round(l/24);return s<7?`${s} day${s===1?"":"s"} ago`:M.toLocaleDateString("en-GB",{day:"numeric",month:"short"})}function Y2(a,r=1){return a===null?"\u2013":`${a.toFixed(r)}\xB0`}function c7(a){return["N","NE","E","SE","S","SW","W","NW"][Math.round((a%360+360)%360/45)%8]??"N"}var P9={"clear-night":"Clear",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunder","lightning-rainy":"Thunderstorms",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Sleet",sunny:"Sunny",windy:"Windy","windy-variant":"Windy"};function D1(a){return a?P9[a]??a:""}var T9={"clear-night":I0,cloudy:E5,exceptional:S0,fog:F0,hail:E0,lightning:D0,"lightning-rainy":z0,partlycloudy:N0,pouring:$0,rainy:U0,snowy:G0,"snowy-rainy":Q0,sunny:K0,windy:p2,"windy-variant":p2};function z1(a){return a&&T9[a]||E5}function W(a,r=22,M){return M?h2`<svg viewBox="0 0 24 24" width=${r} height=${r} role="img" aria-label=${M} fill="currentColor"><path d=${a}></path></svg>`:h2`<svg viewBox="0 0 24 24" width=${r} height=${r} aria-hidden="true" fill="currentColor"><path d=${a}></path></svg>`}var l1=L1`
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
`;var I1=s9(Z7(),1);var S7=`/* required styles */\r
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
`;var f7="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas",R9=`${f7}/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}`,F9=`${f7}/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}`,E9="Map &copy; Esri, HERE, Garmin, &copy; OpenStreetMap contributors",D9=600,z9=1800,I9=5*6e4,X5=class extends q{constructor(){super();this._layers=[];this.compact=!1,this._index=0,this._playing=!0}static{this.properties={hass:{attribute:!1},compact:{type:Boolean},_radar:{state:!0},_index:{state:!0},_playing:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this._refresh=window.setInterval(()=>{this._load()},I9)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._refresh),window.clearTimeout(this._timer),this._resize?.disconnect(),this._map?.remove(),this._map=void 0,this._layers=[]}firstUpdated(){let M=this.renderRoot.querySelector(".map");if(!M||!this.hass)return;let o=[this.hass.config.latitude,this.hass.config.longitude];this._map=I1.default.map(M,{center:o,zoom:this.compact?7:8,minZoom:5,maxZoom:10,zoomControl:!this.compact,attributionControl:!0,scrollWheelZoom:!this.compact}),this._map.createPane("labels");let n=this._map.getPane("labels");n&&(n.style.zIndex="450",n.style.pointerEvents="none"),I1.default.tileLayer(R9,{attribution:E9,maxZoom:16,className:"base-tiles"}).addTo(this._map),I1.default.tileLayer(F9,{pane:"labels",maxZoom:16}).addTo(this._map),I1.default.circleMarker(o,{radius:6,color:"#38e1ff",weight:2,fillColor:"#38e1ff",fillOpacity:.9,className:"home-marker"}).addTo(this._map),I1.default.circle(o,{radius:4e3,color:"#38e1ff",weight:1,opacity:.45,fill:!1,interactive:!1}).addTo(this._map),this._resize=new ResizeObserver(()=>this._map?.invalidateSize()),this._resize.observe(M),this._load()}updated(M){(M.has("_index")||M.has("_radar"))&&this._showFrame(),(M.has("_playing")||M.has("_radar"))&&this._schedule()}async _load(){if(!(!this.hass||!this._map))try{let M=await this.hass.callWS({type:"home_panel/radar"});this._error=void 0,this._setFrames(M)}catch(M){this._error="Radar unavailable right now",console.warn("home-panel: radar",M)}}_setFrames(M){let o=this._map;if(o){for(let n of this._layers)n.remove();this._layers=M.frames.map(n=>I1.default.tileLayer(n.tile_url,{opacity:0,maxNativeZoom:M.max_zoom,maxZoom:10,attribution:M.attribution,className:"radar-frame"}).addTo(o)),this._radar=M,this._index=Math.max(M.frames.length-1,0)}}_showFrame(){this._layers.forEach((M,o)=>M.setOpacity(o===this._index?.75:0))}_schedule(){window.clearTimeout(this._timer);let M=this._layers.length;if(!this._playing||M<2)return;let o=this._index===M-1;this._timer=window.setTimeout(()=>{this._index=(this._index+1)%M},o?z9:D9)}_togglePlay(){this._playing=!this._playing}_seek(M){this._playing=!1,this._index=Number(M.target.value)}_frameLabel(){let M=this._radar?.frames[this._index];if(!M)return"";let o=new Date(M.time*1e3).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:this.hass?.config.time_zone});return this._index===(this._radar?.frames.length??0)-1?`${o} \xB7 latest`:o}render(){let M=this._radar?.frames.length??0;return v`
      <div class="wrap">
        <div class="map" role="img" aria-label="Rain radar map around home"></div>
        ${this._error?v`<p class="error">${this._error}</p>`:g}
      </div>
      <div class="controls">
        <button
          class="play"
          @click=${this._togglePlay}
          aria-label=${this._playing?"Pause radar loop":"Play radar loop"}
        >
          ${W(this._playing?b0:k0,18)}
        </button>
        <input
          type="range"
          min="0"
          max=${Math.max(M-1,0)}
          .value=${String(this._index)}
          @input=${this._seek}
          aria-label="Radar time"
        />
        <span class="time">${this._frameLabel()}</span>
      </div>
      <div class="legend" aria-hidden="true">
        Light<span class="scale"></span>Heavy
      </div>
    `}static{this.styles=[K2(S7),l1,L1`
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
    `]}};customElements.define("hp-radar-map",X5);function g7(a){let r=[];for(let M of a){let o=Number.parseFloat(M.s);Number.isFinite(o)&&r.push({time:M.lu*1e3,value:o})}return r}function _7(a,r,M){let o=[...a].sort((c,x)=>c.time-x.time),n=[],l=0,s=null;for(let c=0;c<M;c+=1){let x=r+c*36e5,S=x+36e5;for(;l<o.length&&(o[l]?.time??1/0)<x;)s=o[l]?.value??s,l+=1;let _=[];for(;l<o.length&&(o[l]?.time??1/0)<S;){let h=o[l]?.value;h!==void 0&&_.push(h),l+=1}_.length>0?(n.push(_.reduce((h,D)=>h+D,0)/_.length),s=_[_.length-1]??s):n.push(s)}return n}function C3(a,r=.5){let M=a.flat().filter(l=>l!==null);if(M.length===0)return null;let o=Math.floor(Math.min(...M)-r),n=Math.ceil(Math.max(...M)+r);return[o,n===o?o+1:n]}function X2(a,r,M,[o,n]){let l=a.length>1?r/(a.length-1):0,s="",c=!1;return a.forEach((x,S)=>{if(x===null){c=!1;return}let _=S*l,h=M-(x-o)/(n-o)*M;s+=`${c?"L":"M"}${_.toFixed(1)},${h.toFixed(1)} `,c=!0}),s.trim()}function O7(a,r,M){if(!a)return"";let o=a.slice(1,a.indexOf(","));return`${a} L${r},${M} L${o},${M} Z`}function H3(a){for(let r=a.length-1;r>=0;r-=1){let M=a[r];if(M!=null)return M}return null}function y7(a){if(!a)return null;let r=Number.parseFloat(a.state);return Number.isFinite(r)?r:null}function w7(a){return Array.isArray(a.attributes.entity_id)}function N9(a,r){let M=a.entities[r];return M?M.area_id?M.area_id:M.device_id?a.devices[M.device_id]?.area_id??null:null:null}function b7(a){let r=new Map;for(let o of Object.keys(a.states)){if(!o.startsWith("light."))continue;let n=a.entities[o];if(!n||n.hidden||n.entity_category)continue;let l=N9(a,o);l&&r.set(l,[...r.get(l)??[],o])}let M=[];for(let o of Object.values(a.areas)){if(!o)continue;let n=(r.get(o.area_id)??[]).sort(),l=o.temperature_entity_id?y7(a.states[o.temperature_entity_id]):null,s=o.humidity_entity_id?y7(a.states[o.humidity_entity_id]):null;if(n.length===0&&o.temperature_entity_id==null)continue;let c=o.floor_id?a.floors[o.floor_id]:void 0,x=n.filter(S=>{let _=a.states[S];return _?.state==="on"&&!w7(_)}).length;M.push({id:o.area_id,name:o.name,floor:c?.name??null,floorLevel:c?.level??Number.MAX_SAFE_INTEGER,temperature:l,humidity:s,lights:n,lightsOn:x})}return M.sort((o,n)=>o.floorLevel-n.floorLevel||o.name.localeCompare(n.name))}function V3(a){return Object.values(a.states).filter(r=>r!==void 0&&r.entity_id.startsWith("light.")&&r.state==="on"&&!w7(r)).length}function L3(a,r){return r.lights.some(M=>a.states[M]?.state==="on")}function S2(a){let r=a.filter(M=>M!==null);return r.length===0?null:r.reduce((M,o)=>M+o,0)/r.length}function k7(a){if(!a)return!1;if(a.entity_id.startsWith("climate.")){if(a.state==="off"||a.state==="unavailable")return!1;let r=a.attributes.hvac_action;return typeof r=="string"?r==="heating":a.state==="heat"}return a.state==="on"}var P7=24,W9=10*6e4,T7=["#ffb547","#38e1ff","#b78cff","#3df5a0","#ff7eb6","#f4f1a6"],Z1=600,f2=150,C5=60,e3=class extends q{constructor(){super();this._key="";this.lines=[],this.outdoor=null,this._indoor=[],this._outside=[],this._start=0,this._error=!1}static{this.properties={hass:{attribute:!1},lines:{attribute:!1},outdoor:{attribute:!1},_indoor:{state:!0},_outside:{state:!0},_start:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>{this._load()},W9)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer)}willUpdate(M){if(!M.has("lines")&&!M.has("outdoor")&&!M.has("hass"))return;let o=[...this.lines.map(n=>n.entityId),this.outdoor].join(",");this.hass&&o!==this._key&&(this._key=o,this._load())}async _load(){let M=this.hass;if(!M)return;let o=this.lines.map(s=>s.entityId);if(this.outdoor&&o.push(this.outdoor),o.length===0)return;let n=new Date;n.setMinutes(0,0,0),n.setHours(n.getHours()+1);let l=new Date(n.getTime()-P7*36e5);try{let s=await M.callWS({type:"history/history_during_period",start_time:l.toISOString(),end_time:new Date().toISOString(),entity_ids:o,minimal_response:!0,no_attributes:!0,significant_changes_only:!1}),c=x=>_7(g7(s[x]??[]),l.getTime(),P7);this._indoor=this.lines.map((x,S)=>({...x,colour:T7[S%T7.length]??"#38e1ff",series:c(x.entityId)})),this._outside=this.outdoor?c(this.outdoor):[],this._start=l.getTime(),this._error=!1}catch(s){this._error=!0,console.warn("home-panel: history",s)}}_hourLabels(){if(!this._start)return[];let M=this.hass?.config.time_zone;return[0,6,12,18].map(o=>new Date(this._start+o*36e5).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:M}))}_gap(){let M=S2(this._indoor.map(l=>H3(l.series))),o=H3(this._outside);if(M===null||o===null)return null;let n=M-o;return`Indoors is ${Math.abs(n).toFixed(1)}\xB0 ${n>=0?"warmer":"cooler"} than outside`}render(){if(this._error)return v`<p class="empty">Temperature history is unavailable.</p>`;let M=C3(this._indoor.map(l=>l.series),.3),o=C3([this._outside],.3),n=this._gap();return v`
      <div class="legend">
        ${this._indoor.map(l=>v`<span><i style="background:${l.colour}"></i>${l.name}</span>`)}
        ${this.outdoor?v`<span><i class="dashed"></i>Outside</span>`:g}
      </div>
      ${M?v`<p class="scale">Indoor · ${M[0]}–${M[1]} °C</p>
            <svg
              viewBox="0 0 ${Z1} ${f2}"
              preserveAspectRatio="none"
              class="indoor"
              role="img"
              aria-label="Indoor temperatures over the last 24 hours"
            >
              <g class="grid">
                <path d="M0 ${f2/4}H${Z1}M0 ${f2/2}H${Z1}M0 ${f2*3/4}H${Z1}"></path>
              </g>
              ${this._indoor.map((l,s)=>h2`<path
                  d=${X2(l.series,Z1,f2,M)}
                  fill="none"
                  stroke=${l.colour}
                  stroke-width=${s===0?2.4:2}
                  vector-effect="non-scaling-stroke"
                  class=${s===0?"lead":""}
                ></path>`)}
            </svg>`:v`<p class="empty">Waiting for temperature readings…</p>`}
      ${this.outdoor?v`<div class="scale row">
              <span>Outside${o?` \xB7 ${o[0]}\u2013${o[1]} \xB0C`:""}</span>
              <span class="spacer"></span>
              ${n?v`<span>${n}</span>`:g}
            </div>
            ${o?v`<svg
                  viewBox="0 0 ${Z1} ${C5}"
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
                    d=${O7(X2(this._outside,Z1,C5,o),Z1,C5)}
                    fill="url(#outside-fill)"
                  ></path>
                  <path
                    d=${X2(this._outside,Z1,C5,o)}
                    fill="none"
                    stroke="#7dd3fc"
                    stroke-width="2"
                    stroke-dasharray="5 4"
                    vector-effect="non-scaling-stroke"
                  ></path>
                </svg>`:v`<p class="empty">Outside history starts building once the sensor has readings.</p>`}`:g}
      <div class="hours">
        ${this._hourLabels().map(l=>v`<span>${l}</span>`)}<span>Now</span>
      </div>
    `}static{this.styles=[l1,L1`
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
    `]}};customElements.define("hp-temperature-chart",e3);var $9=1e4;function H1(a,r){return a?.attributes[r]}var t3=class extends q{static{this.properties={hass:{attribute:!1},config:{attribute:!1},hourly:{attribute:!1},nowcast:{attribute:!1},now:{attribute:!1},_cameraTick:{state:!0}}}constructor(){super(),this.hourly=[],this.now=new Date,this._cameraTick=0}connectedCallback(){super.connectedCallback(),this._cameraTimer=window.setInterval(()=>{document.visibilityState==="visible"&&(this._cameraTick+=1)},$9)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._cameraTimer)}_openWeather(){this.dispatchEvent(new CustomEvent("hp-navigate",{detail:"weather",bubbles:!0,composed:!0}))}async _toggleRoom(r){let M=L3(this.hass,r)?"turn_off":"turn_on";await this.hass.callService("light",M,{},{area_id:r.id})}async _toggleControl(r){let[M]=r.entity_id.split(".");if(M==="climate"){let o=H1(r,"hvac_modes")??[],n=r.state==="off"?o.find(l=>l==="heat")??o.find(l=>l!=="off"):"off";if(!n)return;await this.hass.callService("climate","set_hvac_mode",{hvac_mode:n},{entity_id:r.entity_id});return}await this.hass.callService("homeassistant","toggle",{},{entity_id:r.entity_id})}_state(r){return this.hass.formatEntityState?.(r)??r.state}_name(r){return H1(r,"friendly_name")??r.entity_id}_weatherCard(){let r=this.config.weather_entity?this.hass.states[this.config.weather_entity]:void 0,M=this.hass.config.time_zone,o=H1(r,"temperature"),n=H1(r,"apparent_temperature"),l=H1(r,"humidity"),s=H1(r,"wind_speed"),c=H1(r,"wind_speed_unit")??"km/h";return v`
      <section class="panel card weather">
        <div class="row">
          <h2 class="heading">Weather</h2>
          <span class="spacer"></span>
          <button class="link" @click=${this._openWeather}>Open ${W(g0,16)}</button>
        </div>
        ${r?v`<div class="row now">
              <span class="cond">${W(z1(r.state),54)}</span>
              <div>
                <p class="display big">${o??"\u2013"}<small> °C</small></p>
                <p class="muted small">
                  ${D1(r.state)}${n!==void 0?v` · feels like ${n}°`:g}
                </p>
              </div>
              <span class="spacer"></span>
              <p class="facts muted">
                Humidity <b>${l??"\u2013"} %</b><br />Wind <b>${s??"\u2013"} ${c}</b>
              </p>
            </div>`:v`<p class="empty">Choose a weather entity in the integration's settings.</p>`}
        ${this.nowcast?v`<p class="nowcast ${this.nowcast.raining_now?"wet":""}">${this.nowcast.summary}</p>`:g}
        <hp-radar-map compact .hass=${this.hass}></hp-radar-map>
        ${this.hourly.length?v`<div>
              <p class="label">Hourly forecast</p>
              <div class="hourly">
                ${this.hourly.slice(0,8).map(x=>v`<div>
                    <span class="muted">${Z2(x.datetime,M)}</span>
                    ${W(z1(x.condition),20)}
                    <b>${x.temperature!==void 0?Math.round(x.temperature):"\u2013"}°</b>
                    <span class="rain">${x.precipitation??0} mm</span>
                  </div>`)}
              </div>
            </div>`:g}
      </section>
    `}_liveCard(r){let M=S2(r.map(h=>h.temperature)),o=S2(r.map(h=>h.humidity)),l=this.config.heater_entities.map(h=>this.hass.states[h]).filter(h=>h!==void 0).filter(k7),s=r.filter(h=>h.temperature!==null),c=[...s].sort((h,D)=>(D.temperature??0)-(h.temperature??0))[0],x=[...s].sort((h,D)=>(h.temperature??0)-(D.temperature??0))[0],S=s.map(h=>({entityId:this.hass.areas[h.id]?.temperature_entity_id??"",name:h.name})),_=this.config.status_entities.map(h=>this.hass.states[h]).filter(h=>h!==void 0);return v`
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
            <g class="windows ${V3(this.hass)>0?"lit":""}"><rect x="258" y="212" width="18" height="14" rx="2"></rect><rect x="324" y="212" width="18" height="14" rx="2"></rect></g>
            <path class="ground" d="M120 270 H480"></path>
          </svg>
          <div class="ring top amber-ring">
            <div><p class="label">Lights</p><p class="display value amber">${V3(this.hass)} on</p></div>
          </div>
          <div class="ring left cyan-ring">
            <div>
              <p class="label">Indoor avg</p>
              <p class="display value cyan">${Y2(M)}</p>
              ${o!==null?v`<p class="muted tiny">${Math.round(o)} % RH</p>`:g}
            </div>
          </div>
          <div class="ring right ${l.length?"hot-ring":"idle-ring"}">
            <div>
              <p class="label">Heating</p>
              <p class="display value ${l.length?"hot":""}">${l.length?"ON":"OFF"}</p>
              <p class="muted tiny">${l.length?l.map(h=>this._name(h)).join(" \xB7 "):"All heaters idle"}</p>
            </div>
          </div>
        </div>
        <div class="stats">
          ${c?v`<div class="tile"><p class="label">Warmest</p><p class="stat">${c.name} ${Y2(c.temperature)}</p></div>`:g}
          ${x&&x!==c?v`<div class="tile"><p class="label">Coolest</p><p class="stat">${x.name} ${Y2(x.temperature)}</p></div>`:g}
          ${_.map(h=>v`<div class="tile"><p class="label">${this._name(h)}</p><p class="stat">${this._state(h)}</p></div>`)}
        </div>
        <div class="tile chart">
          <p class="label bright">Temperature · 24 hours</p>
          <hp-temperature-chart .hass=${this.hass} .lines=${S} .outdoor=${this.config.outdoor_temperature_entity}></hp-temperature-chart>
        </div>
      </section>
    `}_doorCard(){let r=this.config.camera_entity?this.hass.states[this.config.camera_entity]:void 0,M=H1(r,"entity_picture"),o=this.config.doorbell_entity?this.hass.states[this.config.doorbell_entity]:void 0,n=this.config.motion_entity?this.hass.states[this.config.motion_entity]:void 0,l=s=>{if(!s)return"\u2013";let c=s.entity_id.startsWith("event.")?s.state:s.last_changed;return u7(c,this.now)};return!r&&!o?g:v`
      <section class="panel card">
        <div class="row"><h2 class="heading">Front door</h2><span class="spacer"></span><span class="label">${r?"Camera":""}</span></div>
        <div class="camera">
          ${M&&r?.state!=="unavailable"?v`<img src=${`${this.hass.hassUrl(M)}&t=${this._cameraTick}`} alt="Front door camera" />`:v`<span class="cam-empty">${W(f0,36)}<span>Camera unavailable</span></span>`}
        </div>
        <div class="events">
          ${o?v`<div class="tile"><p class="label">Last ring</p><p class="stat">${l(o)}</p></div>`:g}
          ${n?v`<div class="tile"><p class="label">Motion</p><p class="stat">${l(n)}</p></div>`:g}
        </div>
      </section>
    `}_controlsCard(){let r=this.config.control_entities.map(M=>this.hass.states[M]).filter(M=>M!==void 0);return r.length===0?g:v`
      <section class="panel card">
        <h2 class="heading">Controls</h2>
        <div class="controls">
          ${r.map(M=>{let o=M.entity_id.startsWith("climate.")?M.state!=="off":M.state==="on",n=M.state==="unavailable",l=H1(M,"current_temperature");return v`<button
              class="control ${o?"on":""}"
              ?disabled=${n}
              aria-pressed=${o?"true":"false"}
              @click=${()=>this._toggleControl(M)}
            >
              <span class="cname">${this._name(M)}</span>
              <span class="badge">${n?"OFFLINE":o?"ON":"OFF"}</span>
              <span class="muted tiny">${l!==void 0?`Room ${l}\xB0`:this._state(M)}</span>
            </button>`})}
        </div>
      </section>
    `}_roomsCard(r){return v`
      <section class="panel card">
        <div class="row">
          <h2 class="heading">Rooms</h2>
          <span class="spacer"></span>
          <span class="label">Tap a room to switch its lights</span>
        </div>
        <div class="rooms">
          ${r.map(M=>{let o=L3(this.hass,M),n=M.temperature!==null&&M.temperature>=23,l=M.temperature!==null&&M.temperature<18;return v`<button
              class="room ${o?"lit":""}"
              ?disabled=${M.lights.length===0}
              aria-pressed=${o?"true":"false"}
              @click=${()=>this._toggleRoom(M)}
            >
              <span class="rtop"><b>${M.name}</b><span class="rl">${W(o?O0:y0,18)}</span></span>
              <span class="display rtemp">${M.temperature!==null?v`${W(P0,16)} ${M.temperature.toFixed(1)} °C`:"\u2014"}</span>
              <span class="muted small">${M.humidity!==null?v`${W(R0,14)} ${Math.round(M.humidity)} %`:M.lights.length?`${M.lights.length} light${M.lights.length===1?"":"s"}`:""}</span>
              <span class="comfort ${n?"warm":l?"cold":""}">${M.temperature===null?o?"Lights on":"Lights off":n?"Warm":l?"Chilly":"Comfortable"}</span>
            </button>`})}
        </div>
      </section>
    `}_mediaCard(){let r=Object.values(this.hass.states).filter(M=>M!==void 0&&M.entity_id.startsWith("media_player.")&&(M.state==="playing"||M.state==="paused"));return r.length===0?g:v`
      <section class="panel card">
        <div class="row"><h2 class="heading">Now playing</h2></div>
        <div class="media">
          ${r.map(M=>{let o=H1(M,"entity_picture"),n=H1(M,"media_title")??"",l=H1(M,"media_series_title"),s=H1(M,"media_duration"),c=H1(M,"media_position"),x=s&&c!==void 0?Math.min(100,c/s*100):0;return v`<div class="now-playing">
              ${o?v`<img src=${this.hass.hassUrl(o)} alt="" />`:v`<div class="poster"></div>`}
              <div class="np-text">
                <p class="label amber">${M.state==="paused"?"Paused":"Playing"} · ${this._name(M)}</p>
                <p class="np-title">${l??n}</p>
                ${l?v`<p class="muted small">${n}</p>`:g}
                <div class="bar"><div style="width:${x}%"></div></div>
              </div>
            </div>`})}
        </div>
      </section>
    `}render(){let r=b7(this.hass);return v`
      <div class="top">
        ${this._weatherCard()} ${this._liveCard(r)}
        <div class="side">${this._doorCard()} ${this._controlsCard()}</div>
      </div>
      ${this._roomsCard(r)} ${this._mediaCard()}
    `}static{this.styles=[l1,L1`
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
    `]}};customElements.define("hp-overview",t3);function O1(a,r){return a?.attributes[r]}var r3=class extends q{static{this.properties={hass:{attribute:!1},config:{attribute:!1},hourly:{attribute:!1},daily:{attribute:!1},nowcast:{attribute:!1}}}constructor(){super(),this.hourly=[],this.daily=[]}_nowcastChart(r){let M=this.hass.config.time_zone,o=Math.max(1,...r.steps.map(n=>n.precipitation));return v`
      <div class="nowcast">
        ${r.steps.map((n,l)=>v`<div class="bar-col" title="${n.precipitation} mm">
            <div class="bar" style="height:${Math.max(2,n.precipitation/o*100)}%"></div>
            <span>${l%2===0?Z2(n.time,M):""}</span>
          </div>`)}
      </div>
    `}_daily(){if(this.daily.length===0)return g;let r=this.daily.map(c=>c.templow??c.temperature??0),M=this.daily.map(c=>c.temperature??0),o=Math.min(...r),n=Math.max(...M),l=Math.max(1,n-o),s=this.hass.config.time_zone;return v`
      <section class="panel card">
        <h2 class="heading">Next 7 days</h2>
        <ul class="days">
          ${this.daily.slice(0,7).map((c,x)=>{let S=c.templow??c.temperature??0,_=c.temperature??S;return v`<li>
              <span class="day">${x===0?"Today":v7(c.datetime,s)}</span>
              <span class="dicon">${W(z1(c.condition),22,D1(c.condition))}</span>
              <span class="low">${Math.round(S)}°</span>
              <span class="range">
                <span style="left:${(S-o)/l*100}%;right:${100-(_-o)/l*100}%"></span>
              </span>
              <span class="high">${Math.round(_)}°</span>
              <span class="pp">${c.precipitation?`${c.precipitation} mm`:""}</span>
            </li>`})}
        </ul>
      </section>
    `}render(){let r=this.config.weather_entity?this.hass.states[this.config.weather_entity]:void 0,M=this.hass.config.time_zone,o=O1(r,"wind_bearing");return v`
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
            ${r?v`<div class="row">
                    <span class="cond">${W(z1(r.state),60)}</span>
                    <div>
                      <p class="display big">${O1(r,"temperature")??"\u2013"}<small> °C</small></p>
                      <p class="muted">${D1(r.state)}</p>
                    </div>
                  </div>
                  <div class="facts">
                    <div class="tile"><p class="label">Humidity</p><p class="stat">${O1(r,"humidity")??"\u2013"} %</p></div>
                    <div class="tile">
                      <p class="label">Wind</p>
                      <p class="stat">${W(p2,16)} ${O1(r,"wind_speed")??"\u2013"} ${O1(r,"wind_speed_unit")??""}${o!==void 0?` ${c7(o)}`:""}</p>
                    </div>
                    <div class="tile"><p class="label">Pressure</p><p class="stat">${O1(r,"pressure")??"\u2013"} ${O1(r,"pressure_unit")??""}</p></div>
                    <div class="tile"><p class="label">Dew point</p><p class="stat">${O1(r,"dew_point")??"\u2013"}°</p></div>
                  </div>`:v`<p class="empty">Choose a weather entity in the integration's settings.</p>`}
          </section>
          <section class="panel card">
            <div class="row"><h2 class="heading">Rain · next 3 hours</h2>${W(B0,18)}</div>
            ${this.nowcast?v`<p class="summary ${this.nowcast.raining_now?"wet":""}">${this.nowcast.summary}</p>
                  ${this._nowcastChart(this.nowcast)}`:v`<p class="empty">Loading the rain forecast…</p>`}
          </section>
        </div>
      </div>
      ${this.hourly.length?v`<section class="panel card">
            <h2 class="heading">Next 24 hours</h2>
            <div class="hours">
              ${this.hourly.slice(0,24).map(n=>v`<div>
                  <span class="muted">${Z2(n.datetime,M)}</span>
                  ${W(z1(n.condition),22)}
                  <b>${n.temperature!==void 0?Math.round(n.temperature):"\u2013"}°</b>
                  <span class="rain">${n.precipitation??0} mm</span>
                </div>`)}
            </div>
          </section>`:g}
      ${this._daily()}
    `}static{this.styles=[l1,L1`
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
    `]}};customElements.define("hp-weather-view",r3);var B7=[{id:"overview",label:"Overview",icon:T0},{id:"weather",label:"Weather",icon:W0}],U9=15e3,G9=10*6e4,M3=class extends q{constructor(){super();this._unsubs=[];this._started=!1;this.narrow=!1,this._page="overview",this._hourly=[],this._daily=[],this._now=new Date,s7()}static{this.properties={hass:{attribute:!1},narrow:{type:Boolean},_page:{state:!0},_config:{state:!0},_configError:{state:!0},_hourly:{state:!0},_daily:{state:!0},_nowcast:{state:!0},_now:{state:!0}}}connectedCallback(){super.connectedCallback(),this._clock=window.setInterval(()=>{this._now=new Date},U9),this._started&&this._start()}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._clock),this._stop()}willUpdate(M){M.has("hass")&&this.hass&&!this._started&&(this._started=!0,this._start())}_start(){this._loadConfig(),this._loadNowcast(),window.clearInterval(this._nowcastTimer),this._nowcastTimer=window.setInterval(()=>{this._loadNowcast()},G9)}_stop(){window.clearInterval(this._nowcastTimer);for(let M of this._unsubs)M.then(o=>o()).catch(()=>{});this._unsubs=[]}async _loadConfig(){if(this.hass)try{this._config=await this.hass.callWS({type:"home_panel/config"}),this._configError=void 0,this._subscribeForecasts()}catch(M){this._configError="Home Panel isn't set up. Add the Home Panel integration in Settings.",console.warn("home-panel: config",M)}}_subscribeForecasts(){let M=this.hass,o=this._config?.weather_entity;if(!(!M||!o))for(let n of["hourly","daily"])this._unsubs.push(M.connection.subscribeMessage(l=>{let s=l.forecast??[];n==="hourly"?this._hourly=s:this._daily=s},{type:"weather/subscribe_forecast",entity_id:o,forecast_type:n}).catch(l=>(console.warn(`home-panel: ${n} forecast`,l),()=>{})))}async _loadNowcast(){if(this.hass)try{this._nowcast=await this.hass.callWS({type:"home_panel/nowcast"})}catch(M){console.warn("home-panel: nowcast",M)}}_go(M){this._page=M,this.renderRoot.querySelector("main")?.scrollTo({top:0})}_onNavigate(M){this._go(M.detail)}_toggleMenu(){this.dispatchEvent(new Event("hass-toggle-menu",{bubbles:!0,composed:!0}))}_unavailableCount(){if(!this.hass)return 0;let M=[...this._config?.heater_entities??[],...this._config?.control_entities??[],...this._config?.status_entities??[]];return new Set(M).size===0?0:[...new Set(M)].filter(o=>{let n=this.hass?.states[o]?.state;return n===void 0||n==="unavailable"}).length}_header(){let M=this.hass;if(!M)return g;let o=M.config.time_zone,n=this._config?.weather_entity?M.states[this._config.weather_entity]:void 0,l=M.user?.name?.split(" ")[0];return v`
      <header class="panel header">
        ${this.narrow?v`<button class="icon-btn" @click=${this._toggleMenu} aria-label="Open Home Assistant menu">${W(w0)}</button>`:g}
        <span class="brand display">${this.narrow?J5(this._now,o):"HOME"}</span>
        <span class="muted greet">${x7(this._now,o)}${l?`, ${l}`:""}</span>
        <span class="spacer"></span>
        ${n?v`<span class="fact"><span class="label">Outside</span> ${n.attributes.temperature} °C · ${D1(n.state)}</span>
              <span class="fact wide"><span class="label">Humidity</span> ${n.attributes.humidity} %</span>
              <span class="fact wide"><span class="label">Wind</span> ${n.attributes.wind_speed} ${n.attributes.wind_speed_unit}</span>`:g}
      </header>
    `}_nav(){let M=this.hass?.config.time_zone,o=this._unavailableCount();return v`
      <nav class="panel nav" aria-label="Home Panel pages">
        <div class="logo">${W(_0,40)}</div>
        ${B7.map(n=>v`<button
            class="nav-btn ${this._page===n.id?"active":""}"
            aria-current=${this._page===n.id?"page":"false"}
            @click=${()=>this._go(n.id)}
          >
            ${W(n.icon,20)}<span>${n.label}</span>
          </button>`)}
        <span class="spacer"></span>
        <div class="clock">
          <p class="display time">${J5(this._now,M)}</p>
          <p class="muted date">${m7(this._now,M)}</p>
        </div>
        <div class="status">
          <span><b class="ok">●</b> Home Assistant connected</span>
          ${o?v`<span><b class="warn">●</b> ${o} panel device${o===1?"":"s"} offline</span>`:v`<span><b class="ok">●</b> All panel devices online</span>`}
        </div>
      </nav>
    `}render(){if(!this.hass)return g;let M;return this._configError?M=v`<section class="panel notice">${this._configError}</section>`:this._config?this._page==="weather"?M=v`<hp-weather-view
        .hass=${this.hass}
        .config=${this._config}
        .hourly=${this._hourly}
        .daily=${this._daily}
        .nowcast=${this._nowcast}
      ></hp-weather-view>`:M=v`<hp-overview
        .hass=${this.hass}
        .config=${this._config}
        .hourly=${this._hourly}
        .nowcast=${this._nowcast}
        .now=${this._now}
        @hp-navigate=${this._onNavigate}
      ></hp-overview>`:M=v`<section class="panel notice">Loading…</section>`,v`
      <div class="layout ${this.narrow?"narrow":""}">
        ${this.narrow?g:this._nav()}
        <main>
          ${this._header()}
          ${this.narrow?v`<div class="tabs" role="tablist">
                ${B7.map(o=>v`<button
                    role="tab"
                    aria-selected=${this._page===o.id?"true":"false"}
                    class=${this._page===o.id?"active":""}
                    @click=${()=>this._go(o.id)}
                  >
                    ${W(o.icon,18)} ${o.label}
                  </button>`)}
              </div>`:g}
          ${M}
        </main>
      </div>
    `}static{this.styles=[l1,L1`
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
      }
      .tabs button {
        flex: 1;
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
    `]}};customElements.define("home-panel",M3);export{M3 as HomePanel};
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
