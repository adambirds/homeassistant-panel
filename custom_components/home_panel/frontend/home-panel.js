var kC=Object.create;var L4=Object.defineProperty;var PC=Object.getOwnPropertyDescriptor;var TC=Object.getOwnPropertyNames;var BC=Object.getPrototypeOf,$C=Object.prototype.hasOwnProperty;var RC=(M,e)=>()=>{try{return e||M((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var EC=(M,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let o of TC(e))!$C.call(M,o)&&o!==t&&L4(M,o,{get:()=>e[o],enumerable:!(i=PC(e,o))||i.enumerable});return M};var FC=(M,e,t)=>(t=M!=null?kC(BC(M)):{},EC(e||!M||!M.__esModule?L4(t,"default",{value:M,enumerable:!0}):t,M));var E6=RC((L3,R6)=>{(function(M,e){typeof L3=="object"&&typeof R6<"u"?e(L3):typeof define=="function"&&define.amd?define(["exports"],e):(M=typeof globalThis<"u"?globalThis:M||self,e(M.leaflet={}))})(L3,(function(M){"use strict";var e="1.9.4";function t(C){var H,V,r,a;for(V=1,r=arguments.length;V<r;V++){a=arguments[V];for(H in a)C[H]=a[H]}return C}var i=Object.create||(function(){function C(){}return function(H){return C.prototype=H,new C}})();function o(C,H){var V=Array.prototype.slice;if(C.bind)return C.bind.apply(C,V.call(arguments,1));var r=V.call(arguments,2);return function(){return C.apply(H,r.length?r.concat(V.call(arguments)):arguments)}}var n=0;function d(C){return"_leaflet_id"in C||(C._leaflet_id=++n),C._leaflet_id}function l(C,H,V){var r,a,s,p;return p=function(){r=!1,a&&(s.apply(V,a),a=!1)},s=function(){r?a=arguments:(C.apply(V,arguments),setTimeout(p,H),r=!0)},s}function m(C,H,V){var r=H[1],a=H[0],s=r-a;return C===r&&V?C:((C-a)%s+s)%s+a}function x(){return!1}function Z(C,H){if(H===!1)return C;var V=Math.pow(10,H===void 0?6:H);return Math.round(C*V)/V}function S(C){return C.trim?C.trim():C.replace(/^\s+|\s+$/g,"")}function w(C){return S(C).split(/\s+/)}function _(C,H){Object.prototype.hasOwnProperty.call(C,"options")||(C.options=C.options?i(C.options):{});for(var V in H)C.options[V]=H[V];return C.options}function L1(C,H,V){var r=[];for(var a in C)r.push(encodeURIComponent(V?a.toUpperCase():a)+"="+encodeURIComponent(C[a]));return(!H||H.indexOf("?")===-1?"?":"&")+r.join("&")}var Y1=/\{ *([\w_ -]+) *\}/g;function I0(C,H){return C.replace(Y1,function(V,r){var a=H[r];if(a===void 0)throw new Error("No value provided for variable "+V);return typeof a=="function"&&(a=a(H)),a})}var u1=Array.isArray||function(C){return Object.prototype.toString.call(C)==="[object Array]"};function M3(C,H){for(var V=0;V<C.length;V++)if(C[V]===H)return V;return-1}var A5="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function o3(C){return window["webkit"+C]||window["moz"+C]||window["ms"+C]}var z0=0;function W0(C){var H=+new Date,V=Math.max(0,16-(H-z0));return z0=H+V,window.setTimeout(C,V)}var a3=window.requestAnimationFrame||o3("RequestAnimationFrame")||W0,U0=window.cancelAnimationFrame||o3("CancelAnimationFrame")||o3("CancelRequestAnimationFrame")||function(C){window.clearTimeout(C)};function M1(C,H,V){if(V&&a3===W0)C.call(H);else return a3.call(window,o(C,H))}function A1(C){C&&U0.call(window,C)}var r8={__proto__:null,extend:t,create:i,bind:o,get lastId(){return n},stamp:d,throttle:l,wrapNum:m,falseFn:x,formatNum:Z,trim:S,splitWords:w,setOptions:_,getParamString:L1,template:I0,isArray:u1,indexOf:M3,emptyImageUrl:A5,requestFn:a3,cancelFn:U0,requestAnimFrame:M1,cancelAnimFrame:A1};function k1(){}k1.extend=function(C){var H=function(){_(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},V=H.__super__=this.prototype,r=i(V);r.constructor=H,H.prototype=r;for(var a in this)Object.prototype.hasOwnProperty.call(this,a)&&a!=="prototype"&&a!=="__super__"&&(H[a]=this[a]);return C.statics&&t(H,C.statics),C.includes&&(i8(C.includes),t.apply(null,[r].concat(C.includes))),t(r,C),delete r.statics,delete r.includes,r.options&&(r.options=V.options?i(V.options):{},t(r.options,C.options)),r._initHooks=[],r.callInitHooks=function(){if(!this._initHooksCalled){V.callInitHooks&&V.callInitHooks.call(this),this._initHooksCalled=!0;for(var s=0,p=r._initHooks.length;s<p;s++)r._initHooks[s].call(this)}},H},k1.include=function(C){var H=this.prototype.options;return t(this.prototype,C),C.options&&(this.prototype.options=H,this.mergeOptions(C.options)),this},k1.mergeOptions=function(C){return t(this.prototype.options,C),this},k1.addInitHook=function(C){var H=Array.prototype.slice.call(arguments,1),V=typeof C=="function"?C:function(){this[C].apply(this,H)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(V),this};function i8(C){if(!(typeof L>"u"||!L||!L.Mixin)){C=u1(C)?C:[C];for(var H=0;H<C.length;H++)C[H]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var d1={on:function(C,H,V){if(typeof C=="object")for(var r in C)this._on(r,C[r],H);else{C=w(C);for(var a=0,s=C.length;a<s;a++)this._on(C[a],H,V)}return this},off:function(C,H,V){if(!arguments.length)delete this._events;else if(typeof C=="object")for(var r in C)this._off(r,C[r],H);else{C=w(C);for(var a=arguments.length===1,s=0,p=C.length;s<p;s++)a?this._off(C[s]):this._off(C[s],H,V)}return this},_on:function(C,H,V,r){if(typeof H!="function"){console.warn("wrong listener type: "+typeof H);return}if(this._listens(C,H,V)===!1){V===this&&(V=void 0);var a={fn:H,ctx:V};r&&(a.once=!0),this._events=this._events||{},this._events[C]=this._events[C]||[],this._events[C].push(a)}},_off:function(C,H,V){var r,a,s;if(this._events&&(r=this._events[C],!!r)){if(arguments.length===1){if(this._firingCount)for(a=0,s=r.length;a<s;a++)r[a].fn=x;delete this._events[C];return}if(typeof H!="function"){console.warn("wrong listener type: "+typeof H);return}var p=this._listens(C,H,V);if(p!==!1){var c=r[p];this._firingCount&&(c.fn=x,this._events[C]=r=r.slice()),r.splice(p,1)}}},fire:function(C,H,V){if(!this.listens(C,V))return this;var r=t({},H,{type:C,target:this,sourceTarget:H&&H.sourceTarget||this});if(this._events){var a=this._events[C];if(a){this._firingCount=this._firingCount+1||1;for(var s=0,p=a.length;s<p;s++){var c=a[s],u=c.fn;c.once&&this.off(C,u,c.ctx),u.call(c.ctx||this,r)}this._firingCount--}}return V&&this._propagateEvent(r),this},listens:function(C,H,V,r){typeof C!="string"&&console.warn('"string" type argument expected');var a=H;typeof H!="function"&&(r=!!H,a=void 0,V=void 0);var s=this._events&&this._events[C];if(s&&s.length&&this._listens(C,a,V)!==!1)return!0;if(r){for(var p in this._eventParents)if(this._eventParents[p].listens(C,H,V,r))return!0}return!1},_listens:function(C,H,V){if(!this._events)return!1;var r=this._events[C]||[];if(!H)return!!r.length;V===this&&(V=void 0);for(var a=0,s=r.length;a<s;a++)if(r[a].fn===H&&r[a].ctx===V)return a;return!1},once:function(C,H,V){if(typeof C=="object")for(var r in C)this._on(r,C[r],H,!0);else{C=w(C);for(var a=0,s=C.length;a<s;a++)this._on(C[a],H,V,!0)}return this},addEventParent:function(C){return this._eventParents=this._eventParents||{},this._eventParents[d(C)]=C,this},removeEventParent:function(C){return this._eventParents&&delete this._eventParents[d(C)],this},_propagateEvent:function(C){for(var H in this._eventParents)this._eventParents[H].fire(C.type,t({layer:C.target,propagatedFrom:C.target},C),!0)}};d1.addEventListener=d1.on,d1.removeEventListener=d1.clearAllEventListeners=d1.off,d1.addOneTimeEventListener=d1.once,d1.fireEvent=d1.fire,d1.hasEventListeners=d1.listens;var b2=k1.extend(d1);function P(C,H,V){this.x=V?Math.round(C):C,this.y=V?Math.round(H):H}var G0=Math.trunc||function(C){return C>0?Math.floor(C):Math.ceil(C)};P.prototype={clone:function(){return new P(this.x,this.y)},add:function(C){return this.clone()._add(k(C))},_add:function(C){return this.x+=C.x,this.y+=C.y,this},subtract:function(C){return this.clone()._subtract(k(C))},_subtract:function(C){return this.x-=C.x,this.y-=C.y,this},divideBy:function(C){return this.clone()._divideBy(C)},_divideBy:function(C){return this.x/=C,this.y/=C,this},multiplyBy:function(C){return this.clone()._multiplyBy(C)},_multiplyBy:function(C){return this.x*=C,this.y*=C,this},scaleBy:function(C){return new P(this.x*C.x,this.y*C.y)},unscaleBy:function(C){return new P(this.x/C.x,this.y/C.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=G0(this.x),this.y=G0(this.y),this},distanceTo:function(C){C=k(C);var H=C.x-this.x,V=C.y-this.y;return Math.sqrt(H*H+V*V)},equals:function(C){return C=k(C),C.x===this.x&&C.y===this.y},contains:function(C){return C=k(C),Math.abs(C.x)<=Math.abs(this.x)&&Math.abs(C.y)<=Math.abs(this.y)},toString:function(){return"Point("+Z(this.x)+", "+Z(this.y)+")"}};function k(C,H,V){return C instanceof P?C:u1(C)?new P(C[0],C[1]):C==null?C:typeof C=="object"&&"x"in C&&"y"in C?new P(C.x,C.y):new P(C,H,V)}function j(C,H){if(C)for(var V=H?[C,H]:C,r=0,a=V.length;r<a;r++)this.extend(V[r])}j.prototype={extend:function(C){var H,V;if(!C)return this;if(C instanceof P||typeof C[0]=="number"||"x"in C)H=V=k(C);else if(C=o1(C),H=C.min,V=C.max,!H||!V)return this;return!this.min&&!this.max?(this.min=H.clone(),this.max=V.clone()):(this.min.x=Math.min(H.x,this.min.x),this.max.x=Math.max(V.x,this.max.x),this.min.y=Math.min(H.y,this.min.y),this.max.y=Math.max(V.y,this.max.y)),this},getCenter:function(C){return k((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,C)},getBottomLeft:function(){return k(this.min.x,this.max.y)},getTopRight:function(){return k(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(C){var H,V;return typeof C[0]=="number"||C instanceof P?C=k(C):C=o1(C),C instanceof j?(H=C.min,V=C.max):H=V=C,H.x>=this.min.x&&V.x<=this.max.x&&H.y>=this.min.y&&V.y<=this.max.y},intersects:function(C){C=o1(C);var H=this.min,V=this.max,r=C.min,a=C.max,s=a.x>=H.x&&r.x<=V.x,p=a.y>=H.y&&r.y<=V.y;return s&&p},overlaps:function(C){C=o1(C);var H=this.min,V=this.max,r=C.min,a=C.max,s=a.x>H.x&&r.x<V.x,p=a.y>H.y&&r.y<V.y;return s&&p},isValid:function(){return!!(this.min&&this.max)},pad:function(C){var H=this.min,V=this.max,r=Math.abs(H.x-V.x)*C,a=Math.abs(H.y-V.y)*C;return o1(k(H.x-r,H.y-a),k(V.x+r,V.y+a))},equals:function(C){return C?(C=o1(C),this.min.equals(C.getTopLeft())&&this.max.equals(C.getBottomRight())):!1}};function o1(C,H){return!C||C instanceof j?C:new j(C,H)}function a1(C,H){if(C)for(var V=H?[C,H]:C,r=0,a=V.length;r<a;r++)this.extend(V[r])}a1.prototype={extend:function(C){var H=this._southWest,V=this._northEast,r,a;if(C instanceof Q)r=C,a=C;else if(C instanceof a1){if(r=C._southWest,a=C._northEast,!r||!a)return this}else return C?this.extend(N(C)||C1(C)):this;return!H&&!V?(this._southWest=new Q(r.lat,r.lng),this._northEast=new Q(a.lat,a.lng)):(H.lat=Math.min(r.lat,H.lat),H.lng=Math.min(r.lng,H.lng),V.lat=Math.max(a.lat,V.lat),V.lng=Math.max(a.lng,V.lng)),this},pad:function(C){var H=this._southWest,V=this._northEast,r=Math.abs(H.lat-V.lat)*C,a=Math.abs(H.lng-V.lng)*C;return new a1(new Q(H.lat-r,H.lng-a),new Q(V.lat+r,V.lng+a))},getCenter:function(){return new Q((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new Q(this.getNorth(),this.getWest())},getSouthEast:function(){return new Q(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(C){typeof C[0]=="number"||C instanceof Q||"lat"in C?C=N(C):C=C1(C);var H=this._southWest,V=this._northEast,r,a;return C instanceof a1?(r=C.getSouthWest(),a=C.getNorthEast()):r=a=C,r.lat>=H.lat&&a.lat<=V.lat&&r.lng>=H.lng&&a.lng<=V.lng},intersects:function(C){C=C1(C);var H=this._southWest,V=this._northEast,r=C.getSouthWest(),a=C.getNorthEast(),s=a.lat>=H.lat&&r.lat<=V.lat,p=a.lng>=H.lng&&r.lng<=V.lng;return s&&p},overlaps:function(C){C=C1(C);var H=this._southWest,V=this._northEast,r=C.getSouthWest(),a=C.getNorthEast(),s=a.lat>H.lat&&r.lat<V.lat,p=a.lng>H.lng&&r.lng<V.lng;return s&&p},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(C,H){return C?(C=C1(C),this._southWest.equals(C.getSouthWest(),H)&&this._northEast.equals(C.getNorthEast(),H)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function C1(C,H){return C instanceof a1?C:new a1(C,H)}function Q(C,H,V){if(isNaN(C)||isNaN(H))throw new Error("Invalid LatLng object: ("+C+", "+H+")");this.lat=+C,this.lng=+H,V!==void 0&&(this.alt=+V)}Q.prototype={equals:function(C,H){if(!C)return!1;C=N(C);var V=Math.max(Math.abs(this.lat-C.lat),Math.abs(this.lng-C.lng));return V<=(H===void 0?1e-9:H)},toString:function(C){return"LatLng("+Z(this.lat,C)+", "+Z(this.lng,C)+")"},distanceTo:function(C){return I1.distance(this,N(C))},wrap:function(){return I1.wrapLatLng(this)},toBounds:function(C){var H=180*C/40075017,V=H/Math.cos(Math.PI/180*this.lat);return C1([this.lat-H,this.lng-V],[this.lat+H,this.lng+V])},clone:function(){return new Q(this.lat,this.lng,this.alt)}};function N(C,H,V){return C instanceof Q?C:u1(C)&&typeof C[0]!="object"?C.length===3?new Q(C[0],C[1],C[2]):C.length===2?new Q(C[0],C[1]):null:C==null?C:typeof C=="object"&&"lat"in C?new Q(C.lat,"lng"in C?C.lng:C.lon,C.alt):H===void 0?null:new Q(C,H,V)}var P1={latLngToPoint:function(C,H){var V=this.projection.project(C),r=this.scale(H);return this.transformation._transform(V,r)},pointToLatLng:function(C,H){var V=this.scale(H),r=this.transformation.untransform(C,V);return this.projection.unproject(r)},project:function(C){return this.projection.project(C)},unproject:function(C){return this.projection.unproject(C)},scale:function(C){return 256*Math.pow(2,C)},zoom:function(C){return Math.log(C/256)/Math.LN2},getProjectedBounds:function(C){if(this.infinite)return null;var H=this.projection.bounds,V=this.scale(C),r=this.transformation.transform(H.min,V),a=this.transformation.transform(H.max,V);return new j(r,a)},infinite:!1,wrapLatLng:function(C){var H=this.wrapLng?m(C.lng,this.wrapLng,!0):C.lng,V=this.wrapLat?m(C.lat,this.wrapLat,!0):C.lat,r=C.alt;return new Q(V,H,r)},wrapLatLngBounds:function(C){var H=C.getCenter(),V=this.wrapLatLng(H),r=H.lat-V.lat,a=H.lng-V.lng;if(r===0&&a===0)return C;var s=C.getSouthWest(),p=C.getNorthEast(),c=new Q(s.lat-r,s.lng-a),u=new Q(p.lat-r,p.lng-a);return new a1(c,u)}},I1=t({},P1,{wrapLng:[-180,180],R:6371e3,distance:function(C,H){var V=Math.PI/180,r=C.lat*V,a=H.lat*V,s=Math.sin((H.lat-C.lat)*V/2),p=Math.sin((H.lng-C.lng)*V/2),c=s*s+Math.cos(r)*Math.cos(a)*p*p,u=2*Math.atan2(Math.sqrt(c),Math.sqrt(1-c));return this.R*u}}),Q0=6378137,n3={R:Q0,MAX_LATITUDE:85.0511287798,project:function(C){var H=Math.PI/180,V=this.MAX_LATITUDE,r=Math.max(Math.min(V,C.lat),-V),a=Math.sin(r*H);return new P(this.R*C.lng*H,this.R*Math.log((1+a)/(1-a))/2)},unproject:function(C){var H=180/Math.PI;return new Q((2*Math.atan(Math.exp(C.y/this.R))-Math.PI/2)*H,C.x*H/this.R)},bounds:(function(){var C=Q0*Math.PI;return new j([-C,-C],[C,C])})()};function s3(C,H,V,r){if(u1(C)){this._a=C[0],this._b=C[1],this._c=C[2],this._d=C[3];return}this._a=C,this._b=H,this._c=V,this._d=r}s3.prototype={transform:function(C,H){return this._transform(C.clone(),H)},_transform:function(C,H){return H=H||1,C.x=H*(this._a*C.x+this._b),C.y=H*(this._c*C.y+this._d),C},untransform:function(C,H){return H=H||1,new P((C.x/H-this._b)/this._a,(C.y/H-this._d)/this._c)}};function O2(C,H,V,r){return new s3(C,H,V,r)}var d3=t({},I1,{code:"EPSG:3857",projection:n3,transformation:(function(){var C=.5/(Math.PI*n3.R);return O2(C,.5,-C,.5)})()}),M8=t({},d3,{code:"EPSG:900913"});function K0(C){return document.createElementNS("http://www.w3.org/2000/svg",C)}function j0(C,H){var V="",r,a,s,p,c,u;for(r=0,s=C.length;r<s;r++){for(c=C[r],a=0,p=c.length;a<p;a++)u=c[a],V+=(a?"L":"M")+u.x+" "+u.y;V+=H?b.svg?"z":"x":""}return V||"M0 0"}var A3=document.documentElement.style,l5="ActiveXObject"in window,o8=l5&&!document.addEventListener,q0="msLaunchUri"in navigator&&!("documentMode"in document),l3=g1("webkit"),Y0=g1("android"),J0=g1("android 2")||g1("android 3"),a8=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),n8=Y0&&g1("Google")&&a8<537&&!("AudioNode"in window),p3=!!window.opera,X0=!q0&&g1("chrome"),C7=g1("gecko")&&!l3&&!p3&&!l5,s8=!X0&&g1("safari"),H7=g1("phantom"),V7="OTransition"in A3,d8=navigator.platform.indexOf("Win")===0,L7=l5&&"transition"in A3,m3="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!J0,e7="MozPerspective"in A3,A8=!window.L_DISABLE_3D&&(L7||m3||e7)&&!V7&&!H7,w2=typeof orientation<"u"||g1("mobile"),l8=w2&&l3,p8=w2&&m3,t7=!window.PointerEvent&&window.MSPointerEvent,r7=!!(window.PointerEvent||t7),i7="ontouchstart"in window||!!window.TouchEvent,m8=!window.L_NO_TOUCH&&(i7||r7),v8=w2&&p3,c8=w2&&C7,u8=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,x8=(function(){var C=!1;try{var H=Object.defineProperty({},"passive",{get:function(){C=!0}});window.addEventListener("testPassiveEventSupport",x,H),window.removeEventListener("testPassiveEventSupport",x,H)}catch{}return C})(),h8=(function(){return!!document.createElement("canvas").getContext})(),v3=!!(document.createElementNS&&K0("svg").createSVGRect),Z8=!!v3&&(function(){var C=document.createElement("div");return C.innerHTML="<svg/>",(C.firstChild&&C.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"})(),f8=!v3&&(function(){try{var C=document.createElement("div");C.innerHTML='<v:shape adj="1"/>';var H=C.firstChild;return H.style.behavior="url(#default#VML)",H&&typeof H.adj=="object"}catch{return!1}})(),S8=navigator.platform.indexOf("Mac")===0,g8=navigator.platform.indexOf("Linux")===0;function g1(C){return navigator.userAgent.toLowerCase().indexOf(C)>=0}var b={ie:l5,ielt9:o8,edge:q0,webkit:l3,android:Y0,android23:J0,androidStock:n8,opera:p3,chrome:X0,gecko:C7,safari:s8,phantom:H7,opera12:V7,win:d8,ie3d:L7,webkit3d:m3,gecko3d:e7,any3d:A8,mobile:w2,mobileWebkit:l8,mobileWebkit3d:p8,msPointer:t7,pointer:r7,touch:m8,touchNative:i7,mobileOpera:v8,mobileGecko:c8,retina:u8,passiveEvents:x8,canvas:h8,svg:v3,vml:f8,inlineSvg:Z8,mac:S8,linux:g8},M7=b.msPointer?"MSPointerDown":"pointerdown",o7=b.msPointer?"MSPointerMove":"pointermove",a7=b.msPointer?"MSPointerUp":"pointerup",n7=b.msPointer?"MSPointerCancel":"pointercancel",c3={touchstart:M7,touchmove:o7,touchend:a7,touchcancel:n7},s7={touchstart:k8,touchmove:p5,touchend:p5,touchcancel:p5},n2={},d7=!1;function _8(C,H,V){return H==="touchstart"&&w8(),s7[H]?(V=s7[H].bind(this,V),C.addEventListener(c3[H],V,!1),V):(console.warn("wrong event specified:",H),x)}function y8(C,H,V){if(!c3[H]){console.warn("wrong event specified:",H);return}C.removeEventListener(c3[H],V,!1)}function b8(C){n2[C.pointerId]=C}function O8(C){n2[C.pointerId]&&(n2[C.pointerId]=C)}function A7(C){delete n2[C.pointerId]}function w8(){d7||(document.addEventListener(M7,b8,!0),document.addEventListener(o7,O8,!0),document.addEventListener(a7,A7,!0),document.addEventListener(n7,A7,!0),d7=!0)}function p5(C,H){if(H.pointerType!==(H.MSPOINTER_TYPE_MOUSE||"mouse")){H.touches=[];for(var V in n2)H.touches.push(n2[V]);H.changedTouches=[H],C(H)}}function k8(C,H){H.MSPOINTER_TYPE_TOUCH&&H.pointerType===H.MSPOINTER_TYPE_TOUCH&&t1(H),p5(C,H)}function P8(C){var H={},V,r;for(r in C)V=C[r],H[r]=V&&V.bind?V.bind(C):V;return C=H,H.type="dblclick",H.detail=2,H.isTrusted=!1,H._simulated=!0,H}var T8=200;function B8(C,H){C.addEventListener("dblclick",H);var V=0,r;function a(s){if(s.detail!==1){r=s.detail;return}if(!(s.pointerType==="mouse"||s.sourceCapabilities&&!s.sourceCapabilities.firesTouchEvents)){var p=c7(s);if(!(p.some(function(u){return u instanceof HTMLLabelElement&&u.attributes.for})&&!p.some(function(u){return u instanceof HTMLInputElement||u instanceof HTMLSelectElement}))){var c=Date.now();c-V<=T8?(r++,r===2&&H(P8(s))):r=1,V=c}}}return C.addEventListener("click",a),{dblclick:H,simDblclick:a}}function $8(C,H){C.removeEventListener("dblclick",H.dblclick),C.removeEventListener("click",H.simDblclick)}var u3=c5(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),k2=c5(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),l7=k2==="webkitTransition"||k2==="OTransition"?k2+"End":"transitionend";function p7(C){return typeof C=="string"?document.getElementById(C):C}function P2(C,H){var V=C.style[H]||C.currentStyle&&C.currentStyle[H];if((!V||V==="auto")&&document.defaultView){var r=document.defaultView.getComputedStyle(C,null);V=r?r[H]:null}return V==="auto"?null:V}function W(C,H,V){var r=document.createElement(C);return r.className=H||"",V&&V.appendChild(r),r}function q(C){var H=C.parentNode;H&&H.removeChild(C)}function m5(C){for(;C.firstChild;)C.removeChild(C.firstChild)}function s2(C){var H=C.parentNode;H&&H.lastChild!==C&&H.appendChild(C)}function d2(C){var H=C.parentNode;H&&H.firstChild!==C&&H.insertBefore(C,H.firstChild)}function x3(C,H){if(C.classList!==void 0)return C.classList.contains(H);var V=v5(C);return V.length>0&&new RegExp("(^|\\s)"+H+"(\\s|$)").test(V)}function B(C,H){if(C.classList!==void 0)for(var V=w(H),r=0,a=V.length;r<a;r++)C.classList.add(V[r]);else if(!x3(C,H)){var s=v5(C);h3(C,(s?s+" ":"")+H)}}function X(C,H){C.classList!==void 0?C.classList.remove(H):h3(C,S((" "+v5(C)+" ").replace(" "+H+" "," ")))}function h3(C,H){C.className.baseVal===void 0?C.className=H:C.className.baseVal=H}function v5(C){return C.correspondingElement&&(C=C.correspondingElement),C.className.baseVal===void 0?C.className:C.className.baseVal}function l1(C,H){"opacity"in C.style?C.style.opacity=H:"filter"in C.style&&R8(C,H)}function R8(C,H){var V=!1,r="DXImageTransform.Microsoft.Alpha";try{V=C.filters.item(r)}catch{if(H===1)return}H=Math.round(H*100),V?(V.Enabled=H!==100,V.Opacity=H):C.style.filter+=" progid:"+r+"(opacity="+H+")"}function c5(C){for(var H=document.documentElement.style,V=0;V<C.length;V++)if(C[V]in H)return C[V];return!1}function J1(C,H,V){var r=H||new P(0,0);C.style[u3]=(b.ie3d?"translate("+r.x+"px,"+r.y+"px)":"translate3d("+r.x+"px,"+r.y+"px,0)")+(V?" scale("+V+")":"")}function H1(C,H){C._leaflet_pos=H,b.any3d?J1(C,H):(C.style.left=H.x+"px",C.style.top=H.y+"px")}function X1(C){return C._leaflet_pos||new P(0,0)}var T2,B2,Z3;if("onselectstart"in document)T2=function(){T(window,"selectstart",t1)},B2=function(){K(window,"selectstart",t1)};else{var $2=c5(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);T2=function(){if($2){var C=document.documentElement.style;Z3=C[$2],C[$2]="none"}},B2=function(){$2&&(document.documentElement.style[$2]=Z3,Z3=void 0)}}function f3(){T(window,"dragstart",t1)}function S3(){K(window,"dragstart",t1)}var u5,g3;function _3(C){for(;C.tabIndex===-1;)C=C.parentNode;C.style&&(x5(),u5=C,g3=C.style.outlineStyle,C.style.outlineStyle="none",T(window,"keydown",x5))}function x5(){u5&&(u5.style.outlineStyle=g3,u5=void 0,g3=void 0,K(window,"keydown",x5))}function m7(C){do C=C.parentNode;while((!C.offsetWidth||!C.offsetHeight)&&C!==document.body);return C}function y3(C){var H=C.getBoundingClientRect();return{x:H.width/C.offsetWidth||1,y:H.height/C.offsetHeight||1,boundingClientRect:H}}var E8={__proto__:null,TRANSFORM:u3,TRANSITION:k2,TRANSITION_END:l7,get:p7,getStyle:P2,create:W,remove:q,empty:m5,toFront:s2,toBack:d2,hasClass:x3,addClass:B,removeClass:X,setClass:h3,getClass:v5,setOpacity:l1,testProp:c5,setTransform:J1,setPosition:H1,getPosition:X1,get disableTextSelection(){return T2},get enableTextSelection(){return B2},disableImageDrag:f3,enableImageDrag:S3,preventOutline:_3,restoreOutline:x5,getSizedParentNode:m7,getScale:y3};function T(C,H,V,r){if(H&&typeof H=="object")for(var a in H)O3(C,a,H[a],V);else{H=w(H);for(var s=0,p=H.length;s<p;s++)O3(C,H[s],V,r)}return this}var _1="_leaflet_events";function K(C,H,V,r){if(arguments.length===1)v7(C),delete C[_1];else if(H&&typeof H=="object")for(var a in H)w3(C,a,H[a],V);else if(H=w(H),arguments.length===2)v7(C,function(c){return M3(H,c)!==-1});else for(var s=0,p=H.length;s<p;s++)w3(C,H[s],V,r);return this}function v7(C,H){for(var V in C[_1]){var r=V.split(/\d/)[0];(!H||H(r))&&w3(C,r,null,null,V)}}var b3={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function O3(C,H,V,r){var a=H+d(V)+(r?"_"+d(r):"");if(C[_1]&&C[_1][a])return this;var s=function(c){return V.call(r||C,c||window.event)},p=s;!b.touchNative&&b.pointer&&H.indexOf("touch")===0?s=_8(C,H,s):b.touch&&H==="dblclick"?s=B8(C,s):"addEventListener"in C?H==="touchstart"||H==="touchmove"||H==="wheel"||H==="mousewheel"?C.addEventListener(b3[H]||H,s,b.passiveEvents?{passive:!1}:!1):H==="mouseenter"||H==="mouseleave"?(s=function(c){c=c||window.event,P3(C,c)&&p(c)},C.addEventListener(b3[H],s,!1)):C.addEventListener(H,p,!1):C.attachEvent("on"+H,s),C[_1]=C[_1]||{},C[_1][a]=s}function w3(C,H,V,r,a){a=a||H+d(V)+(r?"_"+d(r):"");var s=C[_1]&&C[_1][a];if(!s)return this;!b.touchNative&&b.pointer&&H.indexOf("touch")===0?y8(C,H,s):b.touch&&H==="dblclick"?$8(C,s):"removeEventListener"in C?C.removeEventListener(b3[H]||H,s,!1):C.detachEvent("on"+H,s),C[_1][a]=null}function C2(C){return C.stopPropagation?C.stopPropagation():C.originalEvent?C.originalEvent._stopped=!0:C.cancelBubble=!0,this}function k3(C){return O3(C,"wheel",C2),this}function R2(C){return T(C,"mousedown touchstart dblclick contextmenu",C2),C._leaflet_disable_click=!0,this}function t1(C){return C.preventDefault?C.preventDefault():C.returnValue=!1,this}function H2(C){return t1(C),C2(C),this}function c7(C){if(C.composedPath)return C.composedPath();for(var H=[],V=C.target;V;)H.push(V),V=V.parentNode;return H}function u7(C,H){if(!H)return new P(C.clientX,C.clientY);var V=y3(H),r=V.boundingClientRect;return new P((C.clientX-r.left)/V.x-H.clientLeft,(C.clientY-r.top)/V.y-H.clientTop)}var F8=b.linux&&b.chrome?window.devicePixelRatio:b.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function x7(C){return b.edge?C.wheelDeltaY/2:C.deltaY&&C.deltaMode===0?-C.deltaY/F8:C.deltaY&&C.deltaMode===1?-C.deltaY*20:C.deltaY&&C.deltaMode===2?-C.deltaY*60:C.deltaX||C.deltaZ?0:C.wheelDelta?(C.wheelDeltaY||C.wheelDelta)/2:C.detail&&Math.abs(C.detail)<32765?-C.detail*20:C.detail?C.detail/-32765*60:0}function P3(C,H){var V=H.relatedTarget;if(!V)return!0;try{for(;V&&V!==C;)V=V.parentNode}catch{return!1}return V!==C}var D8={__proto__:null,on:T,off:K,stopPropagation:C2,disableScrollPropagation:k3,disableClickPropagation:R2,preventDefault:t1,stop:H2,getPropagationPath:c7,getMousePosition:u7,getWheelDelta:x7,isExternalTarget:P3,addListener:T,removeListener:K},h7=b2.extend({run:function(C,H,V,r){this.stop(),this._el=C,this._inProgress=!0,this._duration=V||.25,this._easeOutPower=1/Math.max(r||.5,.2),this._startPos=X1(C),this._offset=H.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=M1(this._animate,this),this._step()},_step:function(C){var H=+new Date-this._startTime,V=this._duration*1e3;H<V?this._runFrame(this._easeOut(H/V),C):(this._runFrame(1),this._complete())},_runFrame:function(C,H){var V=this._startPos.add(this._offset.multiplyBy(C));H&&V._round(),H1(this._el,V),this.fire("step")},_complete:function(){A1(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(C){return 1-Math.pow(1-C,this._easeOutPower)}}),I=b2.extend({options:{crs:d3,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(C,H){H=_(this,H),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(C),this._initLayout(),this._onResize=o(this._onResize,this),this._initEvents(),H.maxBounds&&this.setMaxBounds(H.maxBounds),H.zoom!==void 0&&(this._zoom=this._limitZoom(H.zoom)),H.center&&H.zoom!==void 0&&this.setView(N(H.center),H.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=k2&&b.any3d&&!b.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),T(this._proxy,l7,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(C,H,V){if(H=H===void 0?this._zoom:this._limitZoom(H),C=this._limitCenter(N(C),H,this.options.maxBounds),V=V||{},this._stop(),this._loaded&&!V.reset&&V!==!0){V.animate!==void 0&&(V.zoom=t({animate:V.animate},V.zoom),V.pan=t({animate:V.animate,duration:V.duration},V.pan));var r=this._zoom!==H?this._tryAnimatedZoom&&this._tryAnimatedZoom(C,H,V.zoom):this._tryAnimatedPan(C,V.pan);if(r)return clearTimeout(this._sizeTimer),this}return this._resetView(C,H,V.pan&&V.pan.noMoveStart),this},setZoom:function(C,H){return this._loaded?this.setView(this.getCenter(),C,{zoom:H}):(this._zoom=C,this)},zoomIn:function(C,H){return C=C||(b.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+C,H)},zoomOut:function(C,H){return C=C||(b.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-C,H)},setZoomAround:function(C,H,V){var r=this.getZoomScale(H),a=this.getSize().divideBy(2),s=C instanceof P?C:this.latLngToContainerPoint(C),p=s.subtract(a).multiplyBy(1-1/r),c=this.containerPointToLatLng(a.add(p));return this.setView(c,H,{zoom:V})},_getBoundsCenterZoom:function(C,H){H=H||{},C=C.getBounds?C.getBounds():C1(C);var V=k(H.paddingTopLeft||H.padding||[0,0]),r=k(H.paddingBottomRight||H.padding||[0,0]),a=this.getBoundsZoom(C,!1,V.add(r));if(a=typeof H.maxZoom=="number"?Math.min(H.maxZoom,a):a,a===1/0)return{center:C.getCenter(),zoom:a};var s=r.subtract(V).divideBy(2),p=this.project(C.getSouthWest(),a),c=this.project(C.getNorthEast(),a),u=this.unproject(p.add(c).divideBy(2).add(s),a);return{center:u,zoom:a}},fitBounds:function(C,H){if(C=C1(C),!C.isValid())throw new Error("Bounds are not valid.");var V=this._getBoundsCenterZoom(C,H);return this.setView(V.center,V.zoom,H)},fitWorld:function(C){return this.fitBounds([[-90,-180],[90,180]],C)},panTo:function(C,H){return this.setView(C,this._zoom,{pan:H})},panBy:function(C,H){if(C=k(C).round(),H=H||{},!C.x&&!C.y)return this.fire("moveend");if(H.animate!==!0&&!this.getSize().contains(C))return this._resetView(this.unproject(this.project(this.getCenter()).add(C)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new h7,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),H.noMoveStart||this.fire("movestart"),H.animate!==!1){B(this._mapPane,"leaflet-pan-anim");var V=this._getMapPanePos().subtract(C).round();this._panAnim.run(this._mapPane,V,H.duration||.25,H.easeLinearity)}else this._rawPanBy(C),this.fire("move").fire("moveend");return this},flyTo:function(C,H,V){if(V=V||{},V.animate===!1||!b.any3d)return this.setView(C,H,V);this._stop();var r=this.project(this.getCenter()),a=this.project(C),s=this.getSize(),p=this._zoom;C=N(C),H=H===void 0?p:H;var c=Math.max(s.x,s.y),u=c*this.getZoomScale(p,H),f=a.distanceTo(r)||1,g=1.42,O=g*g;function $(V1){var P5=V1?-1:1,yC=V1?u:c,bC=u*u-c*c+P5*O*O*f*f,OC=2*yC*O*f,W3=bC/OC,V4=Math.sqrt(W3*W3+1)-W3,wC=V4<1e-9?-18:Math.log(V4);return wC}function r1(V1){return(Math.exp(V1)-Math.exp(-V1))/2}function e1(V1){return(Math.exp(V1)+Math.exp(-V1))/2}function m1(V1){return r1(V1)/e1(V1)}var n1=$(0);function c2(V1){return c*(e1(n1)/e1(n1+g*V1))}function fC(V1){return c*(e1(n1)*m1(n1+g*V1)-r1(n1))/O}function SC(V1){return 1-Math.pow(1-V1,1.5)}var gC=Date.now(),C4=($(1)-n1)/g,_C=V.duration?1e3*V.duration:1e3*C4*.8;function H4(){var V1=(Date.now()-gC)/_C,P5=SC(V1)*C4;V1<=1?(this._flyToFrame=M1(H4,this),this._move(this.unproject(r.add(a.subtract(r).multiplyBy(fC(P5)/f)),p),this.getScaleZoom(c/c2(P5),p),{flyTo:!0})):this._move(C,H)._moveEnd(!0)}return this._moveStart(!0,V.noMoveStart),H4.call(this),this},flyToBounds:function(C,H){var V=this._getBoundsCenterZoom(C,H);return this.flyTo(V.center,V.zoom,H)},setMaxBounds:function(C){return C=C1(C),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),C.isValid()?(this.options.maxBounds=C,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(C){var H=this.options.minZoom;return this.options.minZoom=C,this._loaded&&H!==C&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(C):this},setMaxZoom:function(C){var H=this.options.maxZoom;return this.options.maxZoom=C,this._loaded&&H!==C&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(C):this},panInsideBounds:function(C,H){this._enforcingBounds=!0;var V=this.getCenter(),r=this._limitCenter(V,this._zoom,C1(C));return V.equals(r)||this.panTo(r,H),this._enforcingBounds=!1,this},panInside:function(C,H){H=H||{};var V=k(H.paddingTopLeft||H.padding||[0,0]),r=k(H.paddingBottomRight||H.padding||[0,0]),a=this.project(this.getCenter()),s=this.project(C),p=this.getPixelBounds(),c=o1([p.min.add(V),p.max.subtract(r)]),u=c.getSize();if(!c.contains(s)){this._enforcingBounds=!0;var f=s.subtract(c.getCenter()),g=c.extend(s).getSize().subtract(u);a.x+=f.x<0?-g.x:g.x,a.y+=f.y<0?-g.y:g.y,this.panTo(this.unproject(a),H),this._enforcingBounds=!1}return this},invalidateSize:function(C){if(!this._loaded)return this;C=t({animate:!1,pan:!0},C===!0?{animate:!0}:C);var H=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var V=this.getSize(),r=H.divideBy(2).round(),a=V.divideBy(2).round(),s=r.subtract(a);return!s.x&&!s.y?this:(C.animate&&C.pan?this.panBy(s):(C.pan&&this._rawPanBy(s),this.fire("move"),C.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(o(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:H,newSize:V}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(C){if(C=this._locateOptions=t({timeout:1e4,watch:!1},C),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var H=o(this._handleGeolocationResponse,this),V=o(this._handleGeolocationError,this);return C.watch?this._locationWatchId=navigator.geolocation.watchPosition(H,V,C):navigator.geolocation.getCurrentPosition(H,V,C),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(C){if(this._container._leaflet_id){var H=C.code,V=C.message||(H===1?"permission denied":H===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:H,message:"Geolocation error: "+V+"."})}},_handleGeolocationResponse:function(C){if(this._container._leaflet_id){var H=C.coords.latitude,V=C.coords.longitude,r=new Q(H,V),a=r.toBounds(C.coords.accuracy*2),s=this._locateOptions;if(s.setView){var p=this.getBoundsZoom(a);this.setView(r,s.maxZoom?Math.min(p,s.maxZoom):p)}var c={latlng:r,bounds:a,timestamp:C.timestamp};for(var u in C.coords)typeof C.coords[u]=="number"&&(c[u]=C.coords[u]);this.fire("locationfound",c)}},addHandler:function(C,H){if(!H)return this;var V=this[C]=new H(this);return this._handlers.push(V),this.options[C]&&V.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),q(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(A1(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var C;for(C in this._layers)this._layers[C].remove();for(C in this._panes)q(this._panes[C]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(C,H){var V="leaflet-pane"+(C?" leaflet-"+C.replace("Pane","")+"-pane":""),r=W("div",V,H||this._mapPane);return C&&(this._panes[C]=r),r},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var C=this.getPixelBounds(),H=this.unproject(C.getBottomLeft()),V=this.unproject(C.getTopRight());return new a1(H,V)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(C,H,V){C=C1(C),V=k(V||[0,0]);var r=this.getZoom()||0,a=this.getMinZoom(),s=this.getMaxZoom(),p=C.getNorthWest(),c=C.getSouthEast(),u=this.getSize().subtract(V),f=o1(this.project(c,r),this.project(p,r)).getSize(),g=b.any3d?this.options.zoomSnap:1,O=u.x/f.x,$=u.y/f.y,r1=H?Math.max(O,$):Math.min(O,$);return r=this.getScaleZoom(r1,r),g&&(r=Math.round(r/(g/100))*(g/100),r=H?Math.ceil(r/g)*g:Math.floor(r/g)*g),Math.max(a,Math.min(s,r))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new P(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(C,H){var V=this._getTopLeftPoint(C,H);return new j(V,V.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(C){return this.options.crs.getProjectedBounds(C===void 0?this.getZoom():C)},getPane:function(C){return typeof C=="string"?this._panes[C]:C},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(C,H){var V=this.options.crs;return H=H===void 0?this._zoom:H,V.scale(C)/V.scale(H)},getScaleZoom:function(C,H){var V=this.options.crs;H=H===void 0?this._zoom:H;var r=V.zoom(C*V.scale(H));return isNaN(r)?1/0:r},project:function(C,H){return H=H===void 0?this._zoom:H,this.options.crs.latLngToPoint(N(C),H)},unproject:function(C,H){return H=H===void 0?this._zoom:H,this.options.crs.pointToLatLng(k(C),H)},layerPointToLatLng:function(C){var H=k(C).add(this.getPixelOrigin());return this.unproject(H)},latLngToLayerPoint:function(C){var H=this.project(N(C))._round();return H._subtract(this.getPixelOrigin())},wrapLatLng:function(C){return this.options.crs.wrapLatLng(N(C))},wrapLatLngBounds:function(C){return this.options.crs.wrapLatLngBounds(C1(C))},distance:function(C,H){return this.options.crs.distance(N(C),N(H))},containerPointToLayerPoint:function(C){return k(C).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(C){return k(C).add(this._getMapPanePos())},containerPointToLatLng:function(C){var H=this.containerPointToLayerPoint(k(C));return this.layerPointToLatLng(H)},latLngToContainerPoint:function(C){return this.layerPointToContainerPoint(this.latLngToLayerPoint(N(C)))},mouseEventToContainerPoint:function(C){return u7(C,this._container)},mouseEventToLayerPoint:function(C){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(C))},mouseEventToLatLng:function(C){return this.layerPointToLatLng(this.mouseEventToLayerPoint(C))},_initContainer:function(C){var H=this._container=p7(C);if(H){if(H._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");T(H,"scroll",this._onScroll,this),this._containerId=d(H)},_initLayout:function(){var C=this._container;this._fadeAnimated=this.options.fadeAnimation&&b.any3d,B(C,"leaflet-container"+(b.touch?" leaflet-touch":"")+(b.retina?" leaflet-retina":"")+(b.ielt9?" leaflet-oldie":"")+(b.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var H=P2(C,"position");H!=="absolute"&&H!=="relative"&&H!=="fixed"&&H!=="sticky"&&(C.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var C=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),H1(this._mapPane,new P(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(B(C.markerPane,"leaflet-zoom-hide"),B(C.shadowPane,"leaflet-zoom-hide"))},_resetView:function(C,H,V){H1(this._mapPane,new P(0,0));var r=!this._loaded;this._loaded=!0,H=this._limitZoom(H),this.fire("viewprereset");var a=this._zoom!==H;this._moveStart(a,V)._move(C,H)._moveEnd(a),this.fire("viewreset"),r&&this.fire("load")},_moveStart:function(C,H){return C&&this.fire("zoomstart"),H||this.fire("movestart"),this},_move:function(C,H,V,r){H===void 0&&(H=this._zoom);var a=this._zoom!==H;return this._zoom=H,this._lastCenter=C,this._pixelOrigin=this._getNewPixelOrigin(C),r?V&&V.pinch&&this.fire("zoom",V):((a||V&&V.pinch)&&this.fire("zoom",V),this.fire("move",V)),this},_moveEnd:function(C){return C&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return A1(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(C){H1(this._mapPane,this._getMapPanePos().subtract(C))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(C){this._targets={},this._targets[d(this._container)]=this;var H=C?K:T;H(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&H(window,"resize",this._onResize,this),b.any3d&&this.options.transform3DLimit&&(C?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){A1(this._resizeRequest),this._resizeRequest=M1(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var C=this._getMapPanePos();Math.max(Math.abs(C.x),Math.abs(C.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(C,H){for(var V=[],r,a=H==="mouseout"||H==="mouseover",s=C.target||C.srcElement,p=!1;s;){if(r=this._targets[d(s)],r&&(H==="click"||H==="preclick")&&this._draggableMoved(r)){p=!0;break}if(r&&r.listens(H,!0)&&(a&&!P3(s,C)||(V.push(r),a))||s===this._container)break;s=s.parentNode}return!V.length&&!p&&!a&&this.listens(H,!0)&&(V=[this]),V},_isClickDisabled:function(C){for(;C&&C!==this._container;){if(C._leaflet_disable_click)return!0;C=C.parentNode}},_handleDOMEvent:function(C){var H=C.target||C.srcElement;if(!(!this._loaded||H._leaflet_disable_events||C.type==="click"&&this._isClickDisabled(H))){var V=C.type;V==="mousedown"&&_3(H),this._fireDOMEvent(C,V)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(C,H,V){if(C.type==="click"){var r=t({},C);r.type="preclick",this._fireDOMEvent(r,r.type,V)}var a=this._findEventTargets(C,H);if(V){for(var s=[],p=0;p<V.length;p++)V[p].listens(H,!0)&&s.push(V[p]);a=s.concat(a)}if(a.length){H==="contextmenu"&&t1(C);var c=a[0],u={originalEvent:C};if(C.type!=="keypress"&&C.type!=="keydown"&&C.type!=="keyup"){var f=c.getLatLng&&(!c._radius||c._radius<=10);u.containerPoint=f?this.latLngToContainerPoint(c.getLatLng()):this.mouseEventToContainerPoint(C),u.layerPoint=this.containerPointToLayerPoint(u.containerPoint),u.latlng=f?c.getLatLng():this.layerPointToLatLng(u.layerPoint)}for(p=0;p<a.length;p++)if(a[p].fire(H,u,!0),u.originalEvent._stopped||a[p].options.bubblingMouseEvents===!1&&M3(this._mouseEvents,H)!==-1)return}},_draggableMoved:function(C){return C=C.dragging&&C.dragging.enabled()?C:this,C.dragging&&C.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var C=0,H=this._handlers.length;C<H;C++)this._handlers[C].disable()},whenReady:function(C,H){return this._loaded?C.call(H||this,{target:this}):this.on("load",C,H),this},_getMapPanePos:function(){return X1(this._mapPane)||new P(0,0)},_moved:function(){var C=this._getMapPanePos();return C&&!C.equals([0,0])},_getTopLeftPoint:function(C,H){var V=C&&H!==void 0?this._getNewPixelOrigin(C,H):this.getPixelOrigin();return V.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(C,H){var V=this.getSize()._divideBy(2);return this.project(C,H)._subtract(V)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(C,H,V){var r=this._getNewPixelOrigin(V,H);return this.project(C,H)._subtract(r)},_latLngBoundsToNewLayerBounds:function(C,H,V){var r=this._getNewPixelOrigin(V,H);return o1([this.project(C.getSouthWest(),H)._subtract(r),this.project(C.getNorthWest(),H)._subtract(r),this.project(C.getSouthEast(),H)._subtract(r),this.project(C.getNorthEast(),H)._subtract(r)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(C){return this.latLngToLayerPoint(C).subtract(this._getCenterLayerPoint())},_limitCenter:function(C,H,V){if(!V)return C;var r=this.project(C,H),a=this.getSize().divideBy(2),s=new j(r.subtract(a),r.add(a)),p=this._getBoundsOffset(s,V,H);return Math.abs(p.x)<=1&&Math.abs(p.y)<=1?C:this.unproject(r.add(p),H)},_limitOffset:function(C,H){if(!H)return C;var V=this.getPixelBounds(),r=new j(V.min.add(C),V.max.add(C));return C.add(this._getBoundsOffset(r,H))},_getBoundsOffset:function(C,H,V){var r=o1(this.project(H.getNorthEast(),V),this.project(H.getSouthWest(),V)),a=r.min.subtract(C.min),s=r.max.subtract(C.max),p=this._rebound(a.x,-s.x),c=this._rebound(a.y,-s.y);return new P(p,c)},_rebound:function(C,H){return C+H>0?Math.round(C-H)/2:Math.max(0,Math.ceil(C))-Math.max(0,Math.floor(H))},_limitZoom:function(C){var H=this.getMinZoom(),V=this.getMaxZoom(),r=b.any3d?this.options.zoomSnap:1;return r&&(C=Math.round(C/r)*r),Math.max(H,Math.min(V,C))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){X(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(C,H){var V=this._getCenterOffset(C)._trunc();return(H&&H.animate)!==!0&&!this.getSize().contains(V)?!1:(this.panBy(V,H),!0)},_createAnimProxy:function(){var C=this._proxy=W("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(C),this.on("zoomanim",function(H){var V=u3,r=this._proxy.style[V];J1(this._proxy,this.project(H.center,H.zoom),this.getZoomScale(H.zoom,1)),r===this._proxy.style[V]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){q(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var C=this.getCenter(),H=this.getZoom();J1(this._proxy,this.project(C,H),this.getZoomScale(H,1))},_catchTransitionEnd:function(C){this._animatingZoom&&C.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(C,H,V){if(this._animatingZoom)return!0;if(V=V||{},!this._zoomAnimated||V.animate===!1||this._nothingToAnimate()||Math.abs(H-this._zoom)>this.options.zoomAnimationThreshold)return!1;var r=this.getZoomScale(H),a=this._getCenterOffset(C)._divideBy(1-1/r);return V.animate!==!0&&!this.getSize().contains(a)?!1:(M1(function(){this._moveStart(!0,V.noMoveStart||!1)._animateZoom(C,H,!0)},this),!0)},_animateZoom:function(C,H,V,r){this._mapPane&&(V&&(this._animatingZoom=!0,this._animateToCenter=C,this._animateToZoom=H,B(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:C,zoom:H,noUpdate:r}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(o(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&X(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function N8(C,H){return new I(C,H)}var x1=k1.extend({options:{position:"topright"},initialize:function(C){_(this,C)},getPosition:function(){return this.options.position},setPosition:function(C){var H=this._map;return H&&H.removeControl(this),this.options.position=C,H&&H.addControl(this),this},getContainer:function(){return this._container},addTo:function(C){this.remove(),this._map=C;var H=this._container=this.onAdd(C),V=this.getPosition(),r=C._controlCorners[V];return B(H,"leaflet-control"),V.indexOf("bottom")!==-1?r.insertBefore(H,r.firstChild):r.appendChild(H),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(q(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(C){this._map&&C&&C.screenX>0&&C.screenY>0&&this._map.getContainer().focus()}}),E2=function(C){return new x1(C)};I.include({addControl:function(C){return C.addTo(this),this},removeControl:function(C){return C.remove(),this},_initControlPos:function(){var C=this._controlCorners={},H="leaflet-",V=this._controlContainer=W("div",H+"control-container",this._container);function r(a,s){var p=H+a+" "+H+s;C[a+s]=W("div",p,V)}r("top","left"),r("top","right"),r("bottom","left"),r("bottom","right")},_clearControlPos:function(){for(var C in this._controlCorners)q(this._controlCorners[C]);q(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var Z7=x1.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(C,H,V,r){return V<r?-1:r<V?1:0}},initialize:function(C,H,V){_(this,V),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var r in C)this._addLayer(C[r],r);for(r in H)this._addLayer(H[r],r,!0)},onAdd:function(C){this._initLayout(),this._update(),this._map=C,C.on("zoomend",this._checkDisabledLayers,this);for(var H=0;H<this._layers.length;H++)this._layers[H].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(C){return x1.prototype.addTo.call(this,C),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var C=0;C<this._layers.length;C++)this._layers[C].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(C,H){return this._addLayer(C,H),this._map?this._update():this},addOverlay:function(C,H){return this._addLayer(C,H,!0),this._map?this._update():this},removeLayer:function(C){C.off("add remove",this._onLayerChange,this);var H=this._getLayer(d(C));return H&&this._layers.splice(this._layers.indexOf(H),1),this._map?this._update():this},expand:function(){B(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var C=this._map.getSize().y-(this._container.offsetTop+50);return C<this._section.clientHeight?(B(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=C+"px"):X(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return X(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var C="leaflet-control-layers",H=this._container=W("div",C),V=this.options.collapsed;H.setAttribute("aria-haspopup",!0),R2(H),k3(H);var r=this._section=W("section",C+"-list");V&&(this._map.on("click",this.collapse,this),T(H,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var a=this._layersLink=W("a",C+"-toggle",H);a.href="#",a.title="Layers",a.setAttribute("role","button"),T(a,{keydown:function(s){s.keyCode===13&&this._expandSafely()},click:function(s){t1(s),this._expandSafely()}},this),V||this.expand(),this._baseLayersList=W("div",C+"-base",r),this._separator=W("div",C+"-separator",r),this._overlaysList=W("div",C+"-overlays",r),H.appendChild(r)},_getLayer:function(C){for(var H=0;H<this._layers.length;H++)if(this._layers[H]&&d(this._layers[H].layer)===C)return this._layers[H]},_addLayer:function(C,H,V){this._map&&C.on("add remove",this._onLayerChange,this),this._layers.push({layer:C,name:H,overlay:V}),this.options.sortLayers&&this._layers.sort(o(function(r,a){return this.options.sortFunction(r.layer,a.layer,r.name,a.name)},this)),this.options.autoZIndex&&C.setZIndex&&(this._lastZIndex++,C.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;m5(this._baseLayersList),m5(this._overlaysList),this._layerControlInputs=[];var C,H,V,r,a=0;for(V=0;V<this._layers.length;V++)r=this._layers[V],this._addItem(r),H=H||r.overlay,C=C||!r.overlay,a+=r.overlay?0:1;return this.options.hideSingleBase&&(C=C&&a>1,this._baseLayersList.style.display=C?"":"none"),this._separator.style.display=H&&C?"":"none",this},_onLayerChange:function(C){this._handlingClick||this._update();var H=this._getLayer(d(C.target)),V=H.overlay?C.type==="add"?"overlayadd":"overlayremove":C.type==="add"?"baselayerchange":null;V&&this._map.fire(V,H)},_createRadioElement:function(C,H){var V='<input type="radio" class="leaflet-control-layers-selector" name="'+C+'"'+(H?' checked="checked"':"")+"/>",r=document.createElement("div");return r.innerHTML=V,r.firstChild},_addItem:function(C){var H=document.createElement("label"),V=this._map.hasLayer(C.layer),r;C.overlay?(r=document.createElement("input"),r.type="checkbox",r.className="leaflet-control-layers-selector",r.defaultChecked=V):r=this._createRadioElement("leaflet-base-layers_"+d(this),V),this._layerControlInputs.push(r),r.layerId=d(C.layer),T(r,"click",this._onInputClick,this);var a=document.createElement("span");a.innerHTML=" "+C.name;var s=document.createElement("span");H.appendChild(s),s.appendChild(r),s.appendChild(a);var p=C.overlay?this._overlaysList:this._baseLayersList;return p.appendChild(H),this._checkDisabledLayers(),H},_onInputClick:function(){if(!this._preventClick){var C=this._layerControlInputs,H,V,r=[],a=[];this._handlingClick=!0;for(var s=C.length-1;s>=0;s--)H=C[s],V=this._getLayer(H.layerId).layer,H.checked?r.push(V):H.checked||a.push(V);for(s=0;s<a.length;s++)this._map.hasLayer(a[s])&&this._map.removeLayer(a[s]);for(s=0;s<r.length;s++)this._map.hasLayer(r[s])||this._map.addLayer(r[s]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var C=this._layerControlInputs,H,V,r=this._map.getZoom(),a=C.length-1;a>=0;a--)H=C[a],V=this._getLayer(H.layerId).layer,H.disabled=V.options.minZoom!==void 0&&r<V.options.minZoom||V.options.maxZoom!==void 0&&r>V.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var C=this._section;this._preventClick=!0,T(C,"click",t1),this.expand();var H=this;setTimeout(function(){K(C,"click",t1),H._preventClick=!1})}}),I8=function(C,H,V){return new Z7(C,H,V)},T3=x1.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(C){var H="leaflet-control-zoom",V=W("div",H+" leaflet-bar"),r=this.options;return this._zoomInButton=this._createButton(r.zoomInText,r.zoomInTitle,H+"-in",V,this._zoomIn),this._zoomOutButton=this._createButton(r.zoomOutText,r.zoomOutTitle,H+"-out",V,this._zoomOut),this._updateDisabled(),C.on("zoomend zoomlevelschange",this._updateDisabled,this),V},onRemove:function(C){C.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(C){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(C.shiftKey?3:1))},_zoomOut:function(C){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(C.shiftKey?3:1))},_createButton:function(C,H,V,r,a){var s=W("a",V,r);return s.innerHTML=C,s.href="#",s.title=H,s.setAttribute("role","button"),s.setAttribute("aria-label",H),R2(s),T(s,"click",H2),T(s,"click",a,this),T(s,"click",this._refocusOnMap,this),s},_updateDisabled:function(){var C=this._map,H="leaflet-disabled";X(this._zoomInButton,H),X(this._zoomOutButton,H),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||C._zoom===C.getMinZoom())&&(B(this._zoomOutButton,H),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||C._zoom===C.getMaxZoom())&&(B(this._zoomInButton,H),this._zoomInButton.setAttribute("aria-disabled","true"))}});I.mergeOptions({zoomControl:!0}),I.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new T3,this.addControl(this.zoomControl))});var z8=function(C){return new T3(C)},f7=x1.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(C){var H="leaflet-control-scale",V=W("div",H),r=this.options;return this._addScales(r,H+"-line",V),C.on(r.updateWhenIdle?"moveend":"move",this._update,this),C.whenReady(this._update,this),V},onRemove:function(C){C.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(C,H,V){C.metric&&(this._mScale=W("div",H,V)),C.imperial&&(this._iScale=W("div",H,V))},_update:function(){var C=this._map,H=C.getSize().y/2,V=C.distance(C.containerPointToLatLng([0,H]),C.containerPointToLatLng([this.options.maxWidth,H]));this._updateScales(V)},_updateScales:function(C){this.options.metric&&C&&this._updateMetric(C),this.options.imperial&&C&&this._updateImperial(C)},_updateMetric:function(C){var H=this._getRoundNum(C),V=H<1e3?H+" m":H/1e3+" km";this._updateScale(this._mScale,V,H/C)},_updateImperial:function(C){var H=C*3.2808399,V,r,a;H>5280?(V=H/5280,r=this._getRoundNum(V),this._updateScale(this._iScale,r+" mi",r/V)):(a=this._getRoundNum(H),this._updateScale(this._iScale,a+" ft",a/H))},_updateScale:function(C,H,V){C.style.width=Math.round(this.options.maxWidth*V)+"px",C.innerHTML=H},_getRoundNum:function(C){var H=Math.pow(10,(Math.floor(C)+"").length-1),V=C/H;return V=V>=10?10:V>=5?5:V>=3?3:V>=2?2:1,H*V}}),W8=function(C){return new f7(C)},U8='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',B3=x1.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(b.inlineSvg?U8+" ":"")+"Leaflet</a>"},initialize:function(C){_(this,C),this._attributions={}},onAdd:function(C){C.attributionControl=this,this._container=W("div","leaflet-control-attribution"),R2(this._container);for(var H in C._layers)C._layers[H].getAttribution&&this.addAttribution(C._layers[H].getAttribution());return this._update(),C.on("layeradd",this._addAttribution,this),this._container},onRemove:function(C){C.off("layeradd",this._addAttribution,this)},_addAttribution:function(C){C.layer.getAttribution&&(this.addAttribution(C.layer.getAttribution()),C.layer.once("remove",function(){this.removeAttribution(C.layer.getAttribution())},this))},setPrefix:function(C){return this.options.prefix=C,this._update(),this},addAttribution:function(C){return C?(this._attributions[C]||(this._attributions[C]=0),this._attributions[C]++,this._update(),this):this},removeAttribution:function(C){return C?(this._attributions[C]&&(this._attributions[C]--,this._update()),this):this},_update:function(){if(this._map){var C=[];for(var H in this._attributions)this._attributions[H]&&C.push(H);var V=[];this.options.prefix&&V.push(this.options.prefix),C.length&&V.push(C.join(", ")),this._container.innerHTML=V.join(' <span aria-hidden="true">|</span> ')}}});I.mergeOptions({attributionControl:!0}),I.addInitHook(function(){this.options.attributionControl&&new B3().addTo(this)});var G8=function(C){return new B3(C)};x1.Layers=Z7,x1.Zoom=T3,x1.Scale=f7,x1.Attribution=B3,E2.layers=I8,E2.zoom=z8,E2.scale=W8,E2.attribution=G8;var y1=k1.extend({initialize:function(C){this._map=C},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});y1.addTo=function(C,H){return C.addHandler(H,this),this};var Q8={Events:d1},S7=b.touch?"touchstart mousedown":"mousedown",z1=b2.extend({options:{clickTolerance:3},initialize:function(C,H,V,r){_(this,r),this._element=C,this._dragStartTarget=H||C,this._preventOutline=V},enable:function(){this._enabled||(T(this._dragStartTarget,S7,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(z1._dragging===this&&this.finishDrag(!0),K(this._dragStartTarget,S7,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(C){if(this._enabled&&(this._moved=!1,!x3(this._element,"leaflet-zoom-anim"))){if(C.touches&&C.touches.length!==1){z1._dragging===this&&this.finishDrag();return}if(!(z1._dragging||C.shiftKey||C.which!==1&&C.button!==1&&!C.touches)&&(z1._dragging=this,this._preventOutline&&_3(this._element),f3(),T2(),!this._moving)){this.fire("down");var H=C.touches?C.touches[0]:C,V=m7(this._element);this._startPoint=new P(H.clientX,H.clientY),this._startPos=X1(this._element),this._parentScale=y3(V);var r=C.type==="mousedown";T(document,r?"mousemove":"touchmove",this._onMove,this),T(document,r?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(C){if(this._enabled){if(C.touches&&C.touches.length>1){this._moved=!0;return}var H=C.touches&&C.touches.length===1?C.touches[0]:C,V=new P(H.clientX,H.clientY)._subtract(this._startPoint);!V.x&&!V.y||Math.abs(V.x)+Math.abs(V.y)<this.options.clickTolerance||(V.x/=this._parentScale.x,V.y/=this._parentScale.y,t1(C),this._moved||(this.fire("dragstart"),this._moved=!0,B(document.body,"leaflet-dragging"),this._lastTarget=C.target||C.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),B(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(V),this._moving=!0,this._lastEvent=C,this._updatePosition())}},_updatePosition:function(){var C={originalEvent:this._lastEvent};this.fire("predrag",C),H1(this._element,this._newPos),this.fire("drag",C)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(C){X(document.body,"leaflet-dragging"),this._lastTarget&&(X(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),K(document,"mousemove touchmove",this._onMove,this),K(document,"mouseup touchend touchcancel",this._onUp,this),S3(),B2();var H=this._moved&&this._moving;this._moving=!1,z1._dragging=!1,H&&this.fire("dragend",{noInertia:C,distance:this._newPos.distanceTo(this._startPos)})}});function g7(C,H,V){var r,a=[1,4,2,8],s,p,c,u,f,g,O,$;for(s=0,g=C.length;s<g;s++)C[s]._code=V2(C[s],H);for(c=0;c<4;c++){for(O=a[c],r=[],s=0,g=C.length,p=g-1;s<g;p=s++)u=C[s],f=C[p],u._code&O?f._code&O||($=h5(f,u,O,H,V),$._code=V2($,H),r.push($)):(f._code&O&&($=h5(f,u,O,H,V),$._code=V2($,H),r.push($)),r.push(u));C=r}return C}function _7(C,H){var V,r,a,s,p,c,u,f,g;if(!C||C.length===0)throw new Error("latlngs not passed");p1(C)||(console.warn("latlngs are not flat! Only the first ring will be used"),C=C[0]);var O=N([0,0]),$=C1(C),r1=$.getNorthWest().distanceTo($.getSouthWest())*$.getNorthEast().distanceTo($.getNorthWest());r1<1700&&(O=$3(C));var e1=C.length,m1=[];for(V=0;V<e1;V++){var n1=N(C[V]);m1.push(H.project(N([n1.lat-O.lat,n1.lng-O.lng])))}for(c=u=f=0,V=0,r=e1-1;V<e1;r=V++)a=m1[V],s=m1[r],p=a.y*s.x-s.y*a.x,u+=(a.x+s.x)*p,f+=(a.y+s.y)*p,c+=p*3;c===0?g=m1[0]:g=[u/c,f/c];var c2=H.unproject(k(g));return N([c2.lat+O.lat,c2.lng+O.lng])}function $3(C){for(var H=0,V=0,r=0,a=0;a<C.length;a++){var s=N(C[a]);H+=s.lat,V+=s.lng,r++}return N([H/r,V/r])}var K8={__proto__:null,clipPolygon:g7,polygonCenter:_7,centroid:$3};function y7(C,H){if(!H||!C.length)return C.slice();var V=H*H;return C=Y8(C,V),C=q8(C,V),C}function b7(C,H,V){return Math.sqrt(F2(C,H,V,!0))}function j8(C,H,V){return F2(C,H,V)}function q8(C,H){var V=C.length,r=typeof Uint8Array<"u"?Uint8Array:Array,a=new r(V);a[0]=a[V-1]=1,R3(C,a,H,0,V-1);var s,p=[];for(s=0;s<V;s++)a[s]&&p.push(C[s]);return p}function R3(C,H,V,r,a){var s=0,p,c,u;for(c=r+1;c<=a-1;c++)u=F2(C[c],C[r],C[a],!0),u>s&&(p=c,s=u);s>V&&(H[p]=1,R3(C,H,V,r,p),R3(C,H,V,p,a))}function Y8(C,H){for(var V=[C[0]],r=1,a=0,s=C.length;r<s;r++)J8(C[r],C[a])>H&&(V.push(C[r]),a=r);return a<s-1&&V.push(C[s-1]),V}var O7;function w7(C,H,V,r,a){var s=r?O7:V2(C,V),p=V2(H,V),c,u,f;for(O7=p;;){if(!(s|p))return[C,H];if(s&p)return!1;c=s||p,u=h5(C,H,c,V,a),f=V2(u,V),c===s?(C=u,s=f):(H=u,p=f)}}function h5(C,H,V,r,a){var s=H.x-C.x,p=H.y-C.y,c=r.min,u=r.max,f,g;return V&8?(f=C.x+s*(u.y-C.y)/p,g=u.y):V&4?(f=C.x+s*(c.y-C.y)/p,g=c.y):V&2?(f=u.x,g=C.y+p*(u.x-C.x)/s):V&1&&(f=c.x,g=C.y+p*(c.x-C.x)/s),new P(f,g,a)}function V2(C,H){var V=0;return C.x<H.min.x?V|=1:C.x>H.max.x&&(V|=2),C.y<H.min.y?V|=4:C.y>H.max.y&&(V|=8),V}function J8(C,H){var V=H.x-C.x,r=H.y-C.y;return V*V+r*r}function F2(C,H,V,r){var a=H.x,s=H.y,p=V.x-a,c=V.y-s,u=p*p+c*c,f;return u>0&&(f=((C.x-a)*p+(C.y-s)*c)/u,f>1?(a=V.x,s=V.y):f>0&&(a+=p*f,s+=c*f)),p=C.x-a,c=C.y-s,r?p*p+c*c:new P(a,s)}function p1(C){return!u1(C[0])||typeof C[0][0]!="object"&&typeof C[0][0]<"u"}function k7(C){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),p1(C)}function P7(C,H){var V,r,a,s,p,c,u,f;if(!C||C.length===0)throw new Error("latlngs not passed");p1(C)||(console.warn("latlngs are not flat! Only the first ring will be used"),C=C[0]);var g=N([0,0]),O=C1(C),$=O.getNorthWest().distanceTo(O.getSouthWest())*O.getNorthEast().distanceTo(O.getNorthWest());$<1700&&(g=$3(C));var r1=C.length,e1=[];for(V=0;V<r1;V++){var m1=N(C[V]);e1.push(H.project(N([m1.lat-g.lat,m1.lng-g.lng])))}for(V=0,r=0;V<r1-1;V++)r+=e1[V].distanceTo(e1[V+1])/2;if(r===0)f=e1[0];else for(V=0,s=0;V<r1-1;V++)if(p=e1[V],c=e1[V+1],a=p.distanceTo(c),s+=a,s>r){u=(s-r)/a,f=[c.x-u*(c.x-p.x),c.y-u*(c.y-p.y)];break}var n1=H.unproject(k(f));return N([n1.lat+g.lat,n1.lng+g.lng])}var X8={__proto__:null,simplify:y7,pointToSegmentDistance:b7,closestPointOnSegment:j8,clipSegment:w7,_getEdgeIntersection:h5,_getBitCode:V2,_sqClosestPointOnSegment:F2,isFlat:p1,_flat:k7,polylineCenter:P7},E3={project:function(C){return new P(C.lng,C.lat)},unproject:function(C){return new Q(C.y,C.x)},bounds:new j([-180,-90],[180,90])},F3={R:6378137,R_MINOR:6356752314245179e-9,bounds:new j([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(C){var H=Math.PI/180,V=this.R,r=C.lat*H,a=this.R_MINOR/V,s=Math.sqrt(1-a*a),p=s*Math.sin(r),c=Math.tan(Math.PI/4-r/2)/Math.pow((1-p)/(1+p),s/2);return r=-V*Math.log(Math.max(c,1e-10)),new P(C.lng*H*V,r)},unproject:function(C){for(var H=180/Math.PI,V=this.R,r=this.R_MINOR/V,a=Math.sqrt(1-r*r),s=Math.exp(-C.y/V),p=Math.PI/2-2*Math.atan(s),c=0,u=.1,f;c<15&&Math.abs(u)>1e-7;c++)f=a*Math.sin(p),f=Math.pow((1-f)/(1+f),a/2),u=Math.PI/2-2*Math.atan(s*f)-p,p+=u;return new Q(p*H,C.x*H/V)}},CC={__proto__:null,LonLat:E3,Mercator:F3,SphericalMercator:n3},HC=t({},I1,{code:"EPSG:3395",projection:F3,transformation:(function(){var C=.5/(Math.PI*F3.R);return O2(C,.5,-C,.5)})()}),T7=t({},I1,{code:"EPSG:4326",projection:E3,transformation:O2(1/180,1,-1/180,.5)}),VC=t({},P1,{projection:E3,transformation:O2(1,0,-1,0),scale:function(C){return Math.pow(2,C)},zoom:function(C){return Math.log(C)/Math.LN2},distance:function(C,H){var V=H.lng-C.lng,r=H.lat-C.lat;return Math.sqrt(V*V+r*r)},infinite:!0});P1.Earth=I1,P1.EPSG3395=HC,P1.EPSG3857=d3,P1.EPSG900913=M8,P1.EPSG4326=T7,P1.Simple=VC;var h1=b2.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(C){return C.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(C){return C&&C.removeLayer(this),this},getPane:function(C){return this._map.getPane(C?this.options[C]||C:this.options.pane)},addInteractiveTarget:function(C){return this._map._targets[d(C)]=this,this},removeInteractiveTarget:function(C){return delete this._map._targets[d(C)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(C){var H=C.target;if(H.hasLayer(this)){if(this._map=H,this._zoomAnimated=H._zoomAnimated,this.getEvents){var V=this.getEvents();H.on(V,this),this.once("remove",function(){H.off(V,this)},this)}this.onAdd(H),this.fire("add"),H.fire("layeradd",{layer:this})}}});I.include({addLayer:function(C){if(!C._layerAdd)throw new Error("The provided object is not a Layer.");var H=d(C);return this._layers[H]?this:(this._layers[H]=C,C._mapToAdd=this,C.beforeAdd&&C.beforeAdd(this),this.whenReady(C._layerAdd,C),this)},removeLayer:function(C){var H=d(C);return this._layers[H]?(this._loaded&&C.onRemove(this),delete this._layers[H],this._loaded&&(this.fire("layerremove",{layer:C}),C.fire("remove")),C._map=C._mapToAdd=null,this):this},hasLayer:function(C){return d(C)in this._layers},eachLayer:function(C,H){for(var V in this._layers)C.call(H,this._layers[V]);return this},_addLayers:function(C){C=C?u1(C)?C:[C]:[];for(var H=0,V=C.length;H<V;H++)this.addLayer(C[H])},_addZoomLimit:function(C){(!isNaN(C.options.maxZoom)||!isNaN(C.options.minZoom))&&(this._zoomBoundLayers[d(C)]=C,this._updateZoomLevels())},_removeZoomLimit:function(C){var H=d(C);this._zoomBoundLayers[H]&&(delete this._zoomBoundLayers[H],this._updateZoomLevels())},_updateZoomLevels:function(){var C=1/0,H=-1/0,V=this._getZoomSpan();for(var r in this._zoomBoundLayers){var a=this._zoomBoundLayers[r].options;C=a.minZoom===void 0?C:Math.min(C,a.minZoom),H=a.maxZoom===void 0?H:Math.max(H,a.maxZoom)}this._layersMaxZoom=H===-1/0?void 0:H,this._layersMinZoom=C===1/0?void 0:C,V!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var A2=h1.extend({initialize:function(C,H){_(this,H),this._layers={};var V,r;if(C)for(V=0,r=C.length;V<r;V++)this.addLayer(C[V])},addLayer:function(C){var H=this.getLayerId(C);return this._layers[H]=C,this._map&&this._map.addLayer(C),this},removeLayer:function(C){var H=C in this._layers?C:this.getLayerId(C);return this._map&&this._layers[H]&&this._map.removeLayer(this._layers[H]),delete this._layers[H],this},hasLayer:function(C){var H=typeof C=="number"?C:this.getLayerId(C);return H in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(C){var H=Array.prototype.slice.call(arguments,1),V,r;for(V in this._layers)r=this._layers[V],r[C]&&r[C].apply(r,H);return this},onAdd:function(C){this.eachLayer(C.addLayer,C)},onRemove:function(C){this.eachLayer(C.removeLayer,C)},eachLayer:function(C,H){for(var V in this._layers)C.call(H,this._layers[V]);return this},getLayer:function(C){return this._layers[C]},getLayers:function(){var C=[];return this.eachLayer(C.push,C),C},setZIndex:function(C){return this.invoke("setZIndex",C)},getLayerId:function(C){return d(C)}}),LC=function(C,H){return new A2(C,H)},T1=A2.extend({addLayer:function(C){return this.hasLayer(C)?this:(C.addEventParent(this),A2.prototype.addLayer.call(this,C),this.fire("layeradd",{layer:C}))},removeLayer:function(C){return this.hasLayer(C)?(C in this._layers&&(C=this._layers[C]),C.removeEventParent(this),A2.prototype.removeLayer.call(this,C),this.fire("layerremove",{layer:C})):this},setStyle:function(C){return this.invoke("setStyle",C)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var C=new a1;for(var H in this._layers){var V=this._layers[H];C.extend(V.getBounds?V.getBounds():V.getLatLng())}return C}}),eC=function(C,H){return new T1(C,H)},l2=k1.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(C){_(this,C)},createIcon:function(C){return this._createIcon("icon",C)},createShadow:function(C){return this._createIcon("shadow",C)},_createIcon:function(C,H){var V=this._getIconUrl(C);if(!V){if(C==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var r=this._createImg(V,H&&H.tagName==="IMG"?H:null);return this._setIconStyles(r,C),(this.options.crossOrigin||this.options.crossOrigin==="")&&(r.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),r},_setIconStyles:function(C,H){var V=this.options,r=V[H+"Size"];typeof r=="number"&&(r=[r,r]);var a=k(r),s=k(H==="shadow"&&V.shadowAnchor||V.iconAnchor||a&&a.divideBy(2,!0));C.className="leaflet-marker-"+H+" "+(V.className||""),s&&(C.style.marginLeft=-s.x+"px",C.style.marginTop=-s.y+"px"),a&&(C.style.width=a.x+"px",C.style.height=a.y+"px")},_createImg:function(C,H){return H=H||document.createElement("img"),H.src=C,H},_getIconUrl:function(C){return b.retina&&this.options[C+"RetinaUrl"]||this.options[C+"Url"]}});function tC(C){return new l2(C)}var D2=l2.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(C){return typeof D2.imagePath!="string"&&(D2.imagePath=this._detectIconPath()),(this.options.imagePath||D2.imagePath)+l2.prototype._getIconUrl.call(this,C)},_stripUrl:function(C){var H=function(V,r,a){var s=r.exec(V);return s&&s[a]};return C=H(C,/^url\((['"])?(.+)\1\)$/,2),C&&H(C,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var C=W("div","leaflet-default-icon-path",document.body),H=P2(C,"background-image")||P2(C,"backgroundImage");if(document.body.removeChild(C),H=this._stripUrl(H),H)return H;var V=document.querySelector('link[href$="leaflet.css"]');return V?V.href.substring(0,V.href.length-11-1):""}}),B7=y1.extend({initialize:function(C){this._marker=C},addHooks:function(){var C=this._marker._icon;this._draggable||(this._draggable=new z1(C,C,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),B(C,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&X(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(C){var H=this._marker,V=H._map,r=this._marker.options.autoPanSpeed,a=this._marker.options.autoPanPadding,s=X1(H._icon),p=V.getPixelBounds(),c=V.getPixelOrigin(),u=o1(p.min._subtract(c).add(a),p.max._subtract(c).subtract(a));if(!u.contains(s)){var f=k((Math.max(u.max.x,s.x)-u.max.x)/(p.max.x-u.max.x)-(Math.min(u.min.x,s.x)-u.min.x)/(p.min.x-u.min.x),(Math.max(u.max.y,s.y)-u.max.y)/(p.max.y-u.max.y)-(Math.min(u.min.y,s.y)-u.min.y)/(p.min.y-u.min.y)).multiplyBy(r);V.panBy(f,{animate:!1}),this._draggable._newPos._add(f),this._draggable._startPos._add(f),H1(H._icon,this._draggable._newPos),this._onDrag(C),this._panRequest=M1(this._adjustPan.bind(this,C))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(C){this._marker.options.autoPan&&(A1(this._panRequest),this._panRequest=M1(this._adjustPan.bind(this,C)))},_onDrag:function(C){var H=this._marker,V=H._shadow,r=X1(H._icon),a=H._map.layerPointToLatLng(r);V&&H1(V,r),H._latlng=a,C.latlng=a,C.oldLatLng=this._oldLatLng,H.fire("move",C).fire("drag",C)},_onDragEnd:function(C){A1(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",C)}}),Z5=h1.extend({options:{icon:new D2,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(C,H){_(this,H),this._latlng=N(C)},onAdd:function(C){this._zoomAnimated=this._zoomAnimated&&C.options.markerZoomAnimation,this._zoomAnimated&&C.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(C){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&C.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(C){var H=this._latlng;return this._latlng=N(C),this.update(),this.fire("move",{oldLatLng:H,latlng:this._latlng})},setZIndexOffset:function(C){return this.options.zIndexOffset=C,this.update()},getIcon:function(){return this.options.icon},setIcon:function(C){return this.options.icon=C,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var C=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(C)}return this},_initIcon:function(){var C=this.options,H="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),V=C.icon.createIcon(this._icon),r=!1;V!==this._icon&&(this._icon&&this._removeIcon(),r=!0,C.title&&(V.title=C.title),V.tagName==="IMG"&&(V.alt=C.alt||"")),B(V,H),C.keyboard&&(V.tabIndex="0",V.setAttribute("role","button")),this._icon=V,C.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&T(V,"focus",this._panOnFocus,this);var a=C.icon.createShadow(this._shadow),s=!1;a!==this._shadow&&(this._removeShadow(),s=!0),a&&(B(a,H),a.alt=""),this._shadow=a,C.opacity<1&&this._updateOpacity(),r&&this.getPane().appendChild(this._icon),this._initInteraction(),a&&s&&this.getPane(C.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&K(this._icon,"focus",this._panOnFocus,this),q(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&q(this._shadow),this._shadow=null},_setPos:function(C){this._icon&&H1(this._icon,C),this._shadow&&H1(this._shadow,C),this._zIndex=C.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(C){this._icon&&(this._icon.style.zIndex=this._zIndex+C)},_animateZoom:function(C){var H=this._map._latLngToNewLayerPoint(this._latlng,C.zoom,C.center).round();this._setPos(H)},_initInteraction:function(){if(this.options.interactive&&(B(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),B7)){var C=this.options.draggable;this.dragging&&(C=this.dragging.enabled(),this.dragging.disable()),this.dragging=new B7(this),C&&this.dragging.enable()}},setOpacity:function(C){return this.options.opacity=C,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var C=this.options.opacity;this._icon&&l1(this._icon,C),this._shadow&&l1(this._shadow,C)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var C=this._map;if(C){var H=this.options.icon.options,V=H.iconSize?k(H.iconSize):k(0,0),r=H.iconAnchor?k(H.iconAnchor):k(0,0);C.panInside(this._latlng,{paddingTopLeft:r,paddingBottomRight:V.subtract(r)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function rC(C,H){return new Z5(C,H)}var W1=h1.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(C){this._renderer=C.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(C){return _(this,C),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&C&&Object.prototype.hasOwnProperty.call(C,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),f5=W1.extend({options:{fill:!0,radius:10},initialize:function(C,H){_(this,H),this._latlng=N(C),this._radius=this.options.radius},setLatLng:function(C){var H=this._latlng;return this._latlng=N(C),this.redraw(),this.fire("move",{oldLatLng:H,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(C){return this.options.radius=this._radius=C,this.redraw()},getRadius:function(){return this._radius},setStyle:function(C){var H=C&&C.radius||this._radius;return W1.prototype.setStyle.call(this,C),this.setRadius(H),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var C=this._radius,H=this._radiusY||C,V=this._clickTolerance(),r=[C+V,H+V];this._pxBounds=new j(this._point.subtract(r),this._point.add(r))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(C){return C.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function iC(C,H){return new f5(C,H)}var D3=f5.extend({initialize:function(C,H,V){if(typeof H=="number"&&(H=t({},V,{radius:H})),_(this,H),this._latlng=N(C),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(C){return this._mRadius=C,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var C=[this._radius,this._radiusY||this._radius];return new a1(this._map.layerPointToLatLng(this._point.subtract(C)),this._map.layerPointToLatLng(this._point.add(C)))},setStyle:W1.prototype.setStyle,_project:function(){var C=this._latlng.lng,H=this._latlng.lat,V=this._map,r=V.options.crs;if(r.distance===I1.distance){var a=Math.PI/180,s=this._mRadius/I1.R/a,p=V.project([H+s,C]),c=V.project([H-s,C]),u=p.add(c).divideBy(2),f=V.unproject(u).lat,g=Math.acos((Math.cos(s*a)-Math.sin(H*a)*Math.sin(f*a))/(Math.cos(H*a)*Math.cos(f*a)))/a;(isNaN(g)||g===0)&&(g=s/Math.cos(Math.PI/180*H)),this._point=u.subtract(V.getPixelOrigin()),this._radius=isNaN(g)?0:u.x-V.project([f,C-g]).x,this._radiusY=u.y-p.y}else{var O=r.unproject(r.project(this._latlng).subtract([this._mRadius,0]));this._point=V.latLngToLayerPoint(this._latlng),this._radius=this._point.x-V.latLngToLayerPoint(O).x}this._updateBounds()}});function MC(C,H,V){return new D3(C,H,V)}var B1=W1.extend({options:{smoothFactor:1,noClip:!1},initialize:function(C,H){_(this,H),this._setLatLngs(C)},getLatLngs:function(){return this._latlngs},setLatLngs:function(C){return this._setLatLngs(C),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(C){for(var H=1/0,V=null,r=F2,a,s,p=0,c=this._parts.length;p<c;p++)for(var u=this._parts[p],f=1,g=u.length;f<g;f++){a=u[f-1],s=u[f];var O=r(C,a,s,!0);O<H&&(H=O,V=r(C,a,s))}return V&&(V.distance=Math.sqrt(H)),V},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return P7(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(C,H){return H=H||this._defaultShape(),C=N(C),H.push(C),this._bounds.extend(C),this.redraw()},_setLatLngs:function(C){this._bounds=new a1,this._latlngs=this._convertLatLngs(C)},_defaultShape:function(){return p1(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(C){for(var H=[],V=p1(C),r=0,a=C.length;r<a;r++)V?(H[r]=N(C[r]),this._bounds.extend(H[r])):H[r]=this._convertLatLngs(C[r]);return H},_project:function(){var C=new j;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,C),this._bounds.isValid()&&C.isValid()&&(this._rawPxBounds=C,this._updateBounds())},_updateBounds:function(){var C=this._clickTolerance(),H=new P(C,C);this._rawPxBounds&&(this._pxBounds=new j([this._rawPxBounds.min.subtract(H),this._rawPxBounds.max.add(H)]))},_projectLatlngs:function(C,H,V){var r=C[0]instanceof Q,a=C.length,s,p;if(r){for(p=[],s=0;s<a;s++)p[s]=this._map.latLngToLayerPoint(C[s]),V.extend(p[s]);H.push(p)}else for(s=0;s<a;s++)this._projectLatlngs(C[s],H,V)},_clipPoints:function(){var C=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(C))){if(this.options.noClip){this._parts=this._rings;return}var H=this._parts,V,r,a,s,p,c,u;for(V=0,a=0,s=this._rings.length;V<s;V++)for(u=this._rings[V],r=0,p=u.length;r<p-1;r++)c=w7(u[r],u[r+1],C,r,!0),c&&(H[a]=H[a]||[],H[a].push(c[0]),(c[1]!==u[r+1]||r===p-2)&&(H[a].push(c[1]),a++))}},_simplifyPoints:function(){for(var C=this._parts,H=this.options.smoothFactor,V=0,r=C.length;V<r;V++)C[V]=y7(C[V],H)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(C,H){var V,r,a,s,p,c,u=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(C))return!1;for(V=0,s=this._parts.length;V<s;V++)for(c=this._parts[V],r=0,p=c.length,a=p-1;r<p;a=r++)if(!(!H&&r===0)&&b7(C,c[a],c[r])<=u)return!0;return!1}});function oC(C,H){return new B1(C,H)}B1._flat=k7;var p2=B1.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return _7(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(C){var H=B1.prototype._convertLatLngs.call(this,C),V=H.length;return V>=2&&H[0]instanceof Q&&H[0].equals(H[V-1])&&H.pop(),H},_setLatLngs:function(C){B1.prototype._setLatLngs.call(this,C),p1(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return p1(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var C=this._renderer._bounds,H=this.options.weight,V=new P(H,H);if(C=new j(C.min.subtract(V),C.max.add(V)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(C))){if(this.options.noClip){this._parts=this._rings;return}for(var r=0,a=this._rings.length,s;r<a;r++)s=g7(this._rings[r],C,!0),s.length&&this._parts.push(s)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(C){var H=!1,V,r,a,s,p,c,u,f;if(!this._pxBounds||!this._pxBounds.contains(C))return!1;for(s=0,u=this._parts.length;s<u;s++)for(V=this._parts[s],p=0,f=V.length,c=f-1;p<f;c=p++)r=V[p],a=V[c],r.y>C.y!=a.y>C.y&&C.x<(a.x-r.x)*(C.y-r.y)/(a.y-r.y)+r.x&&(H=!H);return H||B1.prototype._containsPoint.call(this,C,!0)}});function aC(C,H){return new p2(C,H)}var $1=T1.extend({initialize:function(C,H){_(this,H),this._layers={},C&&this.addData(C)},addData:function(C){var H=u1(C)?C:C.features,V,r,a;if(H){for(V=0,r=H.length;V<r;V++)a=H[V],(a.geometries||a.geometry||a.features||a.coordinates)&&this.addData(a);return this}var s=this.options;if(s.filter&&!s.filter(C))return this;var p=S5(C,s);return p?(p.feature=y5(C),p.defaultOptions=p.options,this.resetStyle(p),s.onEachFeature&&s.onEachFeature(C,p),this.addLayer(p)):this},resetStyle:function(C){return C===void 0?this.eachLayer(this.resetStyle,this):(C.options=t({},C.defaultOptions),this._setLayerStyle(C,this.options.style),this)},setStyle:function(C){return this.eachLayer(function(H){this._setLayerStyle(H,C)},this)},_setLayerStyle:function(C,H){C.setStyle&&(typeof H=="function"&&(H=H(C.feature)),C.setStyle(H))}});function S5(C,H){var V=C.type==="Feature"?C.geometry:C,r=V?V.coordinates:null,a=[],s=H&&H.pointToLayer,p=H&&H.coordsToLatLng||N3,c,u,f,g;if(!r&&!V)return null;switch(V.type){case"Point":return c=p(r),$7(s,C,c,H);case"MultiPoint":for(f=0,g=r.length;f<g;f++)c=p(r[f]),a.push($7(s,C,c,H));return new T1(a);case"LineString":case"MultiLineString":return u=g5(r,V.type==="LineString"?0:1,p),new B1(u,H);case"Polygon":case"MultiPolygon":return u=g5(r,V.type==="Polygon"?1:2,p),new p2(u,H);case"GeometryCollection":for(f=0,g=V.geometries.length;f<g;f++){var O=S5({geometry:V.geometries[f],type:"Feature",properties:C.properties},H);O&&a.push(O)}return new T1(a);case"FeatureCollection":for(f=0,g=V.features.length;f<g;f++){var $=S5(V.features[f],H);$&&a.push($)}return new T1(a);default:throw new Error("Invalid GeoJSON object.")}}function $7(C,H,V,r){return C?C(H,V):new Z5(V,r&&r.markersInheritOptions&&r)}function N3(C){return new Q(C[1],C[0],C[2])}function g5(C,H,V){for(var r=[],a=0,s=C.length,p;a<s;a++)p=H?g5(C[a],H-1,V):(V||N3)(C[a]),r.push(p);return r}function I3(C,H){return C=N(C),C.alt!==void 0?[Z(C.lng,H),Z(C.lat,H),Z(C.alt,H)]:[Z(C.lng,H),Z(C.lat,H)]}function _5(C,H,V,r){for(var a=[],s=0,p=C.length;s<p;s++)a.push(H?_5(C[s],p1(C[s])?0:H-1,V,r):I3(C[s],r));return!H&&V&&a.length>0&&a.push(a[0].slice()),a}function m2(C,H){return C.feature?t({},C.feature,{geometry:H}):y5(H)}function y5(C){return C.type==="Feature"||C.type==="FeatureCollection"?C:{type:"Feature",properties:{},geometry:C}}var z3={toGeoJSON:function(C){return m2(this,{type:"Point",coordinates:I3(this.getLatLng(),C)})}};Z5.include(z3),D3.include(z3),f5.include(z3),B1.include({toGeoJSON:function(C){var H=!p1(this._latlngs),V=_5(this._latlngs,H?1:0,!1,C);return m2(this,{type:(H?"Multi":"")+"LineString",coordinates:V})}}),p2.include({toGeoJSON:function(C){var H=!p1(this._latlngs),V=H&&!p1(this._latlngs[0]),r=_5(this._latlngs,V?2:H?1:0,!0,C);return H||(r=[r]),m2(this,{type:(V?"Multi":"")+"Polygon",coordinates:r})}}),A2.include({toMultiPoint:function(C){var H=[];return this.eachLayer(function(V){H.push(V.toGeoJSON(C).geometry.coordinates)}),m2(this,{type:"MultiPoint",coordinates:H})},toGeoJSON:function(C){var H=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(H==="MultiPoint")return this.toMultiPoint(C);var V=H==="GeometryCollection",r=[];return this.eachLayer(function(a){if(a.toGeoJSON){var s=a.toGeoJSON(C);if(V)r.push(s.geometry);else{var p=y5(s);p.type==="FeatureCollection"?r.push.apply(r,p.features):r.push(p)}}}),V?m2(this,{geometries:r,type:"GeometryCollection"}):{type:"FeatureCollection",features:r}}});function R7(C,H){return new $1(C,H)}var nC=R7,b5=h1.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(C,H,V){this._url=C,this._bounds=C1(H),_(this,V)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(B(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){q(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(C){return this.options.opacity=C,this._image&&this._updateOpacity(),this},setStyle:function(C){return C.opacity&&this.setOpacity(C.opacity),this},bringToFront:function(){return this._map&&s2(this._image),this},bringToBack:function(){return this._map&&d2(this._image),this},setUrl:function(C){return this._url=C,this._image&&(this._image.src=C),this},setBounds:function(C){return this._bounds=C1(C),this._map&&this._reset(),this},getEvents:function(){var C={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(C.zoomanim=this._animateZoom),C},setZIndex:function(C){return this.options.zIndex=C,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var C=this._url.tagName==="IMG",H=this._image=C?this._url:W("img");if(B(H,"leaflet-image-layer"),this._zoomAnimated&&B(H,"leaflet-zoom-animated"),this.options.className&&B(H,this.options.className),H.onselectstart=x,H.onmousemove=x,H.onload=o(this.fire,this,"load"),H.onerror=o(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(H.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),C){this._url=H.src;return}H.src=this._url,H.alt=this.options.alt},_animateZoom:function(C){var H=this._map.getZoomScale(C.zoom),V=this._map._latLngBoundsToNewLayerBounds(this._bounds,C.zoom,C.center).min;J1(this._image,V,H)},_reset:function(){var C=this._image,H=new j(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),V=H.getSize();H1(C,H.min),C.style.width=V.x+"px",C.style.height=V.y+"px"},_updateOpacity:function(){l1(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var C=this.options.errorOverlayUrl;C&&this._url!==C&&(this._url=C,this._image.src=C)},getCenter:function(){return this._bounds.getCenter()}}),sC=function(C,H,V){return new b5(C,H,V)},E7=b5.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var C=this._url.tagName==="VIDEO",H=this._image=C?this._url:W("video");if(B(H,"leaflet-image-layer"),this._zoomAnimated&&B(H,"leaflet-zoom-animated"),this.options.className&&B(H,this.options.className),H.onselectstart=x,H.onmousemove=x,H.onloadeddata=o(this.fire,this,"load"),C){for(var V=H.getElementsByTagName("source"),r=[],a=0;a<V.length;a++)r.push(V[a].src);this._url=V.length>0?r:[H.src];return}u1(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(H.style,"objectFit")&&(H.style.objectFit="fill"),H.autoplay=!!this.options.autoplay,H.loop=!!this.options.loop,H.muted=!!this.options.muted,H.playsInline=!!this.options.playsInline;for(var s=0;s<this._url.length;s++){var p=W("source");p.src=this._url[s],H.appendChild(p)}}});function dC(C,H,V){return new E7(C,H,V)}var F7=b5.extend({_initImage:function(){var C=this._image=this._url;B(C,"leaflet-image-layer"),this._zoomAnimated&&B(C,"leaflet-zoom-animated"),this.options.className&&B(C,this.options.className),C.onselectstart=x,C.onmousemove=x}});function AC(C,H,V){return new F7(C,H,V)}var b1=h1.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(C,H){C&&(C instanceof Q||u1(C))?(this._latlng=N(C),_(this,H)):(_(this,C),this._source=H),this.options.content&&(this._content=this.options.content)},openOn:function(C){return C=arguments.length?C:this._source._map,C.hasLayer(this)||C.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(C){return this._map?this.close():(arguments.length?this._source=C:C=this._source,this._prepareOpen(),this.openOn(C._map)),this},onAdd:function(C){this._zoomAnimated=C._zoomAnimated,this._container||this._initLayout(),C._fadeAnimated&&l1(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),C._fadeAnimated&&l1(this._container,1),this.bringToFront(),this.options.interactive&&(B(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(C){C._fadeAnimated?(l1(this._container,0),this._removeTimeout=setTimeout(o(q,void 0,this._container),200)):q(this._container),this.options.interactive&&(X(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(C){return this._latlng=N(C),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(C){return this._content=C,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var C={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(C.zoomanim=this._animateZoom),C},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&s2(this._container),this},bringToBack:function(){return this._map&&d2(this._container),this},_prepareOpen:function(C){var H=this._source;if(!H._map)return!1;if(H instanceof T1){H=null;var V=this._source._layers;for(var r in V)if(V[r]._map){H=V[r];break}if(!H)return!1;this._source=H}if(!C)if(H.getCenter)C=H.getCenter();else if(H.getLatLng)C=H.getLatLng();else if(H.getBounds)C=H.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(C),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var C=this._contentNode,H=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof H=="string")C.innerHTML=H;else{for(;C.hasChildNodes();)C.removeChild(C.firstChild);C.appendChild(H)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var C=this._map.latLngToLayerPoint(this._latlng),H=k(this.options.offset),V=this._getAnchor();this._zoomAnimated?H1(this._container,C.add(V)):H=H.add(C).add(V);var r=this._containerBottom=-H.y,a=this._containerLeft=-Math.round(this._containerWidth/2)+H.x;this._container.style.bottom=r+"px",this._container.style.left=a+"px"}},_getAnchor:function(){return[0,0]}});I.include({_initOverlay:function(C,H,V,r){var a=H;return a instanceof C||(a=new C(r).setContent(H)),V&&a.setLatLng(V),a}}),h1.include({_initOverlay:function(C,H,V,r){var a=V;return a instanceof C?(_(a,r),a._source=this):(a=H&&!r?H:new C(r,this),a.setContent(V)),a}});var O5=b1.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(C){return C=arguments.length?C:this._source._map,!C.hasLayer(this)&&C._popup&&C._popup.options.autoClose&&C.removeLayer(C._popup),C._popup=this,b1.prototype.openOn.call(this,C)},onAdd:function(C){b1.prototype.onAdd.call(this,C),C.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof W1||this._source.on("preclick",C2))},onRemove:function(C){b1.prototype.onRemove.call(this,C),C.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof W1||this._source.off("preclick",C2))},getEvents:function(){var C=b1.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(C.preclick=this.close),this.options.keepInView&&(C.moveend=this._adjustPan),C},_initLayout:function(){var C="leaflet-popup",H=this._container=W("div",C+" "+(this.options.className||"")+" leaflet-zoom-animated"),V=this._wrapper=W("div",C+"-content-wrapper",H);if(this._contentNode=W("div",C+"-content",V),R2(H),k3(this._contentNode),T(H,"contextmenu",C2),this._tipContainer=W("div",C+"-tip-container",H),this._tip=W("div",C+"-tip",this._tipContainer),this.options.closeButton){var r=this._closeButton=W("a",C+"-close-button",H);r.setAttribute("role","button"),r.setAttribute("aria-label","Close popup"),r.href="#close",r.innerHTML='<span aria-hidden="true">&#215;</span>',T(r,"click",function(a){t1(a),this.close()},this)}},_updateLayout:function(){var C=this._contentNode,H=C.style;H.width="",H.whiteSpace="nowrap";var V=C.offsetWidth;V=Math.min(V,this.options.maxWidth),V=Math.max(V,this.options.minWidth),H.width=V+1+"px",H.whiteSpace="",H.height="";var r=C.offsetHeight,a=this.options.maxHeight,s="leaflet-popup-scrolled";a&&r>a?(H.height=a+"px",B(C,s)):X(C,s),this._containerWidth=this._container.offsetWidth},_animateZoom:function(C){var H=this._map._latLngToNewLayerPoint(this._latlng,C.zoom,C.center),V=this._getAnchor();H1(this._container,H.add(V))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var C=this._map,H=parseInt(P2(this._container,"marginBottom"),10)||0,V=this._container.offsetHeight+H,r=this._containerWidth,a=new P(this._containerLeft,-V-this._containerBottom);a._add(X1(this._container));var s=C.layerPointToContainerPoint(a),p=k(this.options.autoPanPadding),c=k(this.options.autoPanPaddingTopLeft||p),u=k(this.options.autoPanPaddingBottomRight||p),f=C.getSize(),g=0,O=0;s.x+r+u.x>f.x&&(g=s.x+r-f.x+u.x),s.x-g-c.x<0&&(g=s.x-c.x),s.y+V+u.y>f.y&&(O=s.y+V-f.y+u.y),s.y-O-c.y<0&&(O=s.y-c.y),(g||O)&&(this.options.keepInView&&(this._autopanning=!0),C.fire("autopanstart").panBy([g,O]))}},_getAnchor:function(){return k(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),lC=function(C,H){return new O5(C,H)};I.mergeOptions({closePopupOnClick:!0}),I.include({openPopup:function(C,H,V){return this._initOverlay(O5,C,H,V).openOn(this),this},closePopup:function(C){return C=arguments.length?C:this._popup,C&&C.close(),this}}),h1.include({bindPopup:function(C,H){return this._popup=this._initOverlay(O5,this._popup,C,H),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(C){return this._popup&&(this instanceof T1||(this._popup._source=this),this._popup._prepareOpen(C||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(C){return this._popup&&this._popup.setContent(C),this},getPopup:function(){return this._popup},_openPopup:function(C){if(!(!this._popup||!this._map)){H2(C);var H=C.layer||C.target;if(this._popup._source===H&&!(H instanceof W1)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(C.latlng);return}this._popup._source=H,this.openPopup(C.latlng)}},_movePopup:function(C){this._popup.setLatLng(C.latlng)},_onKeyPress:function(C){C.originalEvent.keyCode===13&&this._openPopup(C)}});var w5=b1.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(C){b1.prototype.onAdd.call(this,C),this.setOpacity(this.options.opacity),C.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(C){b1.prototype.onRemove.call(this,C),C.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var C=b1.prototype.getEvents.call(this);return this.options.permanent||(C.preclick=this.close),C},_initLayout:function(){var C="leaflet-tooltip",H=C+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=W("div",H),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+d(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(C){var H,V,r=this._map,a=this._container,s=r.latLngToContainerPoint(r.getCenter()),p=r.layerPointToContainerPoint(C),c=this.options.direction,u=a.offsetWidth,f=a.offsetHeight,g=k(this.options.offset),O=this._getAnchor();c==="top"?(H=u/2,V=f):c==="bottom"?(H=u/2,V=0):c==="center"?(H=u/2,V=f/2):c==="right"?(H=0,V=f/2):c==="left"?(H=u,V=f/2):p.x<s.x?(c="right",H=0,V=f/2):(c="left",H=u+(g.x+O.x)*2,V=f/2),C=C.subtract(k(H,V,!0)).add(g).add(O),X(a,"leaflet-tooltip-right"),X(a,"leaflet-tooltip-left"),X(a,"leaflet-tooltip-top"),X(a,"leaflet-tooltip-bottom"),B(a,"leaflet-tooltip-"+c),H1(a,C)},_updatePosition:function(){var C=this._map.latLngToLayerPoint(this._latlng);this._setPosition(C)},setOpacity:function(C){this.options.opacity=C,this._container&&l1(this._container,C)},_animateZoom:function(C){var H=this._map._latLngToNewLayerPoint(this._latlng,C.zoom,C.center);this._setPosition(H)},_getAnchor:function(){return k(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),pC=function(C,H){return new w5(C,H)};I.include({openTooltip:function(C,H,V){return this._initOverlay(w5,C,H,V).openOn(this),this},closeTooltip:function(C){return C.close(),this}}),h1.include({bindTooltip:function(C,H){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(w5,this._tooltip,C,H),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(C){if(!(!C&&this._tooltipHandlersAdded)){var H=C?"off":"on",V={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?V.add=this._openTooltip:(V.mouseover=this._openTooltip,V.mouseout=this.closeTooltip,V.click=this._openTooltip,this._map?this._addFocusListeners():V.add=this._addFocusListeners),this._tooltip.options.sticky&&(V.mousemove=this._moveTooltip),this[H](V),this._tooltipHandlersAdded=!C}},openTooltip:function(C){return this._tooltip&&(this instanceof T1||(this._tooltip._source=this),this._tooltip._prepareOpen(C)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(C){return this._tooltip&&this._tooltip.setContent(C),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(C){var H=typeof C.getElement=="function"&&C.getElement();H&&(T(H,"focus",function(){this._tooltip._source=C,this.openTooltip()},this),T(H,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(C){var H=typeof C.getElement=="function"&&C.getElement();H&&H.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(C){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var H=this;this._map.once("moveend",function(){H._openOnceFlag=!1,H._openTooltip(C)});return}this._tooltip._source=C.layer||C.target,this.openTooltip(this._tooltip.options.sticky?C.latlng:void 0)}},_moveTooltip:function(C){var H=C.latlng,V,r;this._tooltip.options.sticky&&C.originalEvent&&(V=this._map.mouseEventToContainerPoint(C.originalEvent),r=this._map.containerPointToLayerPoint(V),H=this._map.layerPointToLatLng(r)),this._tooltip.setLatLng(H)}});var D7=l2.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(C){var H=C&&C.tagName==="DIV"?C:document.createElement("div"),V=this.options;if(V.html instanceof Element?(m5(H),H.appendChild(V.html)):H.innerHTML=V.html!==!1?V.html:"",V.bgPos){var r=k(V.bgPos);H.style.backgroundPosition=-r.x+"px "+-r.y+"px"}return this._setIconStyles(H,"icon"),H},createShadow:function(){return null}});function mC(C){return new D7(C)}l2.Default=D2;var N2=h1.extend({options:{tileSize:256,opacity:1,updateWhenIdle:b.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(C){_(this,C)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(C){C._addZoomLimit(this)},onRemove:function(C){this._removeAllTiles(),q(this._container),C._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(s2(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(d2(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(C){return this.options.opacity=C,this._updateOpacity(),this},setZIndex:function(C){return this.options.zIndex=C,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var C=this._clampZoom(this._map.getZoom());C!==this._tileZoom&&(this._tileZoom=C,this._updateLevels()),this._update()}return this},getEvents:function(){var C={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=l(this._onMoveEnd,this.options.updateInterval,this)),C.move=this._onMove),this._zoomAnimated&&(C.zoomanim=this._animateZoom),C},createTile:function(){return document.createElement("div")},getTileSize:function(){var C=this.options.tileSize;return C instanceof P?C:new P(C,C)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(C){for(var H=this.getPane().children,V=-C(-1/0,1/0),r=0,a=H.length,s;r<a;r++)s=H[r].style.zIndex,H[r]!==this._container&&s&&(V=C(V,+s));isFinite(V)&&(this.options.zIndex=V+C(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!b.ielt9){l1(this._container,this.options.opacity);var C=+new Date,H=!1,V=!1;for(var r in this._tiles){var a=this._tiles[r];if(!(!a.current||!a.loaded)){var s=Math.min(1,(C-a.loaded)/200);l1(a.el,s),s<1?H=!0:(a.active?V=!0:this._onOpaqueTile(a),a.active=!0)}}V&&!this._noPrune&&this._pruneTiles(),H&&(A1(this._fadeFrame),this._fadeFrame=M1(this._updateOpacity,this))}},_onOpaqueTile:x,_initContainer:function(){this._container||(this._container=W("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var C=this._tileZoom,H=this.options.maxZoom;if(C!==void 0){for(var V in this._levels)V=Number(V),this._levels[V].el.children.length||V===C?(this._levels[V].el.style.zIndex=H-Math.abs(C-V),this._onUpdateLevel(V)):(q(this._levels[V].el),this._removeTilesAtZoom(V),this._onRemoveLevel(V),delete this._levels[V]);var r=this._levels[C],a=this._map;return r||(r=this._levels[C]={},r.el=W("div","leaflet-tile-container leaflet-zoom-animated",this._container),r.el.style.zIndex=H,r.origin=a.project(a.unproject(a.getPixelOrigin()),C).round(),r.zoom=C,this._setZoomTransform(r,a.getCenter(),a.getZoom()),x(r.el.offsetWidth),this._onCreateLevel(r)),this._level=r,r}},_onUpdateLevel:x,_onRemoveLevel:x,_onCreateLevel:x,_pruneTiles:function(){if(this._map){var C,H,V=this._map.getZoom();if(V>this.options.maxZoom||V<this.options.minZoom){this._removeAllTiles();return}for(C in this._tiles)H=this._tiles[C],H.retain=H.current;for(C in this._tiles)if(H=this._tiles[C],H.current&&!H.active){var r=H.coords;this._retainParent(r.x,r.y,r.z,r.z-5)||this._retainChildren(r.x,r.y,r.z,r.z+2)}for(C in this._tiles)this._tiles[C].retain||this._removeTile(C)}},_removeTilesAtZoom:function(C){for(var H in this._tiles)this._tiles[H].coords.z===C&&this._removeTile(H)},_removeAllTiles:function(){for(var C in this._tiles)this._removeTile(C)},_invalidateAll:function(){for(var C in this._levels)q(this._levels[C].el),this._onRemoveLevel(Number(C)),delete this._levels[C];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(C,H,V,r){var a=Math.floor(C/2),s=Math.floor(H/2),p=V-1,c=new P(+a,+s);c.z=+p;var u=this._tileCoordsToKey(c),f=this._tiles[u];return f&&f.active?(f.retain=!0,!0):(f&&f.loaded&&(f.retain=!0),p>r?this._retainParent(a,s,p,r):!1)},_retainChildren:function(C,H,V,r){for(var a=2*C;a<2*C+2;a++)for(var s=2*H;s<2*H+2;s++){var p=new P(a,s);p.z=V+1;var c=this._tileCoordsToKey(p),u=this._tiles[c];if(u&&u.active){u.retain=!0;continue}else u&&u.loaded&&(u.retain=!0);V+1<r&&this._retainChildren(a,s,V+1,r)}},_resetView:function(C){var H=C&&(C.pinch||C.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),H,H)},_animateZoom:function(C){this._setView(C.center,C.zoom,!0,C.noUpdate)},_clampZoom:function(C){var H=this.options;return H.minNativeZoom!==void 0&&C<H.minNativeZoom?H.minNativeZoom:H.maxNativeZoom!==void 0&&H.maxNativeZoom<C?H.maxNativeZoom:C},_setView:function(C,H,V,r){var a=Math.round(H);this.options.maxZoom!==void 0&&a>this.options.maxZoom||this.options.minZoom!==void 0&&a<this.options.minZoom?a=void 0:a=this._clampZoom(a);var s=this.options.updateWhenZooming&&a!==this._tileZoom;(!r||s)&&(this._tileZoom=a,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),a!==void 0&&this._update(C),V||this._pruneTiles(),this._noPrune=!!V),this._setZoomTransforms(C,H)},_setZoomTransforms:function(C,H){for(var V in this._levels)this._setZoomTransform(this._levels[V],C,H)},_setZoomTransform:function(C,H,V){var r=this._map.getZoomScale(V,C.zoom),a=C.origin.multiplyBy(r).subtract(this._map._getNewPixelOrigin(H,V)).round();b.any3d?J1(C.el,a,r):H1(C.el,a)},_resetGrid:function(){var C=this._map,H=C.options.crs,V=this._tileSize=this.getTileSize(),r=this._tileZoom,a=this._map.getPixelWorldBounds(this._tileZoom);a&&(this._globalTileRange=this._pxBoundsToTileRange(a)),this._wrapX=H.wrapLng&&!this.options.noWrap&&[Math.floor(C.project([0,H.wrapLng[0]],r).x/V.x),Math.ceil(C.project([0,H.wrapLng[1]],r).x/V.y)],this._wrapY=H.wrapLat&&!this.options.noWrap&&[Math.floor(C.project([H.wrapLat[0],0],r).y/V.x),Math.ceil(C.project([H.wrapLat[1],0],r).y/V.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(C){var H=this._map,V=H._animatingZoom?Math.max(H._animateToZoom,H.getZoom()):H.getZoom(),r=H.getZoomScale(V,this._tileZoom),a=H.project(C,this._tileZoom).floor(),s=H.getSize().divideBy(r*2);return new j(a.subtract(s),a.add(s))},_update:function(C){var H=this._map;if(H){var V=this._clampZoom(H.getZoom());if(C===void 0&&(C=H.getCenter()),this._tileZoom!==void 0){var r=this._getTiledPixelBounds(C),a=this._pxBoundsToTileRange(r),s=a.getCenter(),p=[],c=this.options.keepBuffer,u=new j(a.getBottomLeft().subtract([c,-c]),a.getTopRight().add([c,-c]));if(!(isFinite(a.min.x)&&isFinite(a.min.y)&&isFinite(a.max.x)&&isFinite(a.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var f in this._tiles){var g=this._tiles[f].coords;(g.z!==this._tileZoom||!u.contains(new P(g.x,g.y)))&&(this._tiles[f].current=!1)}if(Math.abs(V-this._tileZoom)>1){this._setView(C,V);return}for(var O=a.min.y;O<=a.max.y;O++)for(var $=a.min.x;$<=a.max.x;$++){var r1=new P($,O);if(r1.z=this._tileZoom,!!this._isValidTile(r1)){var e1=this._tiles[this._tileCoordsToKey(r1)];e1?e1.current=!0:p.push(r1)}}if(p.sort(function(n1,c2){return n1.distanceTo(s)-c2.distanceTo(s)}),p.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var m1=document.createDocumentFragment();for($=0;$<p.length;$++)this._addTile(p[$],m1);this._level.el.appendChild(m1)}}}},_isValidTile:function(C){var H=this._map.options.crs;if(!H.infinite){var V=this._globalTileRange;if(!H.wrapLng&&(C.x<V.min.x||C.x>V.max.x)||!H.wrapLat&&(C.y<V.min.y||C.y>V.max.y))return!1}if(!this.options.bounds)return!0;var r=this._tileCoordsToBounds(C);return C1(this.options.bounds).overlaps(r)},_keyToBounds:function(C){return this._tileCoordsToBounds(this._keyToTileCoords(C))},_tileCoordsToNwSe:function(C){var H=this._map,V=this.getTileSize(),r=C.scaleBy(V),a=r.add(V),s=H.unproject(r,C.z),p=H.unproject(a,C.z);return[s,p]},_tileCoordsToBounds:function(C){var H=this._tileCoordsToNwSe(C),V=new a1(H[0],H[1]);return this.options.noWrap||(V=this._map.wrapLatLngBounds(V)),V},_tileCoordsToKey:function(C){return C.x+":"+C.y+":"+C.z},_keyToTileCoords:function(C){var H=C.split(":"),V=new P(+H[0],+H[1]);return V.z=+H[2],V},_removeTile:function(C){var H=this._tiles[C];H&&(q(H.el),delete this._tiles[C],this.fire("tileunload",{tile:H.el,coords:this._keyToTileCoords(C)}))},_initTile:function(C){B(C,"leaflet-tile");var H=this.getTileSize();C.style.width=H.x+"px",C.style.height=H.y+"px",C.onselectstart=x,C.onmousemove=x,b.ielt9&&this.options.opacity<1&&l1(C,this.options.opacity)},_addTile:function(C,H){var V=this._getTilePos(C),r=this._tileCoordsToKey(C),a=this.createTile(this._wrapCoords(C),o(this._tileReady,this,C));this._initTile(a),this.createTile.length<2&&M1(o(this._tileReady,this,C,null,a)),H1(a,V),this._tiles[r]={el:a,coords:C,current:!0},H.appendChild(a),this.fire("tileloadstart",{tile:a,coords:C})},_tileReady:function(C,H,V){H&&this.fire("tileerror",{error:H,tile:V,coords:C});var r=this._tileCoordsToKey(C);V=this._tiles[r],V&&(V.loaded=+new Date,this._map._fadeAnimated?(l1(V.el,0),A1(this._fadeFrame),this._fadeFrame=M1(this._updateOpacity,this)):(V.active=!0,this._pruneTiles()),H||(B(V.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:V.el,coords:C})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),b.ielt9||!this._map._fadeAnimated?M1(this._pruneTiles,this):setTimeout(o(this._pruneTiles,this),250)))},_getTilePos:function(C){return C.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(C){var H=new P(this._wrapX?m(C.x,this._wrapX):C.x,this._wrapY?m(C.y,this._wrapY):C.y);return H.z=C.z,H},_pxBoundsToTileRange:function(C){var H=this.getTileSize();return new j(C.min.unscaleBy(H).floor(),C.max.unscaleBy(H).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var C in this._tiles)if(!this._tiles[C].loaded)return!1;return!0}});function vC(C){return new N2(C)}var v2=N2.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(C,H){this._url=C,H=_(this,H),H.detectRetina&&b.retina&&H.maxZoom>0?(H.tileSize=Math.floor(H.tileSize/2),H.zoomReverse?(H.zoomOffset--,H.minZoom=Math.min(H.maxZoom,H.minZoom+1)):(H.zoomOffset++,H.maxZoom=Math.max(H.minZoom,H.maxZoom-1)),H.minZoom=Math.max(0,H.minZoom)):H.zoomReverse?H.minZoom=Math.min(H.maxZoom,H.minZoom):H.maxZoom=Math.max(H.minZoom,H.maxZoom),typeof H.subdomains=="string"&&(H.subdomains=H.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(C,H){return this._url===C&&H===void 0&&(H=!0),this._url=C,H||this.redraw(),this},createTile:function(C,H){var V=document.createElement("img");return T(V,"load",o(this._tileOnLoad,this,H,V)),T(V,"error",o(this._tileOnError,this,H,V)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(V.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(V.referrerPolicy=this.options.referrerPolicy),V.alt="",V.src=this.getTileUrl(C),V},getTileUrl:function(C){var H={r:b.retina?"@2x":"",s:this._getSubdomain(C),x:C.x,y:C.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var V=this._globalTileRange.max.y-C.y;this.options.tms&&(H.y=V),H["-y"]=V}return I0(this._url,t(H,this.options))},_tileOnLoad:function(C,H){b.ielt9?setTimeout(o(C,this,null,H),0):C(null,H)},_tileOnError:function(C,H,V){var r=this.options.errorTileUrl;r&&H.getAttribute("src")!==r&&(H.src=r),C(V,H)},_onTileRemove:function(C){C.tile.onload=null},_getZoomForUrl:function(){var C=this._tileZoom,H=this.options.maxZoom,V=this.options.zoomReverse,r=this.options.zoomOffset;return V&&(C=H-C),C+r},_getSubdomain:function(C){var H=Math.abs(C.x+C.y)%this.options.subdomains.length;return this.options.subdomains[H]},_abortLoading:function(){var C,H;for(C in this._tiles)if(this._tiles[C].coords.z!==this._tileZoom&&(H=this._tiles[C].el,H.onload=x,H.onerror=x,!H.complete)){H.src=A5;var V=this._tiles[C].coords;q(H),delete this._tiles[C],this.fire("tileabort",{tile:H,coords:V})}},_removeTile:function(C){var H=this._tiles[C];if(H)return H.el.setAttribute("src",A5),N2.prototype._removeTile.call(this,C)},_tileReady:function(C,H,V){if(!(!this._map||V&&V.getAttribute("src")===A5))return N2.prototype._tileReady.call(this,C,H,V)}});function N7(C,H){return new v2(C,H)}var I7=v2.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(C,H){this._url=C;var V=t({},this.defaultWmsParams);for(var r in H)r in this.options||(V[r]=H[r]);H=_(this,H);var a=H.detectRetina&&b.retina?2:1,s=this.getTileSize();V.width=s.x*a,V.height=s.y*a,this.wmsParams=V},onAdd:function(C){this._crs=this.options.crs||C.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var H=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[H]=this._crs.code,v2.prototype.onAdd.call(this,C)},getTileUrl:function(C){var H=this._tileCoordsToNwSe(C),V=this._crs,r=o1(V.project(H[0]),V.project(H[1])),a=r.min,s=r.max,p=(this._wmsVersion>=1.3&&this._crs===T7?[a.y,a.x,s.y,s.x]:[a.x,a.y,s.x,s.y]).join(","),c=v2.prototype.getTileUrl.call(this,C);return c+L1(this.wmsParams,c,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+p},setParams:function(C,H){return t(this.wmsParams,C),H||this.redraw(),this}});function cC(C,H){return new I7(C,H)}v2.WMS=I7,N7.wms=cC;var R1=h1.extend({options:{padding:.1},initialize:function(C){_(this,C),d(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),B(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var C={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(C.zoomanim=this._onAnimZoom),C},_onAnimZoom:function(C){this._updateTransform(C.center,C.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(C,H){var V=this._map.getZoomScale(H,this._zoom),r=this._map.getSize().multiplyBy(.5+this.options.padding),a=this._map.project(this._center,H),s=r.multiplyBy(-V).add(a).subtract(this._map._getNewPixelOrigin(C,H));b.any3d?J1(this._container,s,V):H1(this._container,s)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var C in this._layers)this._layers[C]._reset()},_onZoomEnd:function(){for(var C in this._layers)this._layers[C]._project()},_updatePaths:function(){for(var C in this._layers)this._layers[C]._update()},_update:function(){var C=this.options.padding,H=this._map.getSize(),V=this._map.containerPointToLayerPoint(H.multiplyBy(-C)).round();this._bounds=new j(V,V.add(H.multiplyBy(1+C*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),z7=R1.extend({options:{tolerance:0},getEvents:function(){var C=R1.prototype.getEvents.call(this);return C.viewprereset=this._onViewPreReset,C},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){R1.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var C=this._container=document.createElement("canvas");T(C,"mousemove",this._onMouseMove,this),T(C,"click dblclick mousedown mouseup contextmenu",this._onClick,this),T(C,"mouseout",this._handleMouseOut,this),C._leaflet_disable_events=!0,this._ctx=C.getContext("2d")},_destroyContainer:function(){A1(this._redrawRequest),delete this._ctx,q(this._container),K(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var C;this._redrawBounds=null;for(var H in this._layers)C=this._layers[H],C._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){R1.prototype._update.call(this);var C=this._bounds,H=this._container,V=C.getSize(),r=b.retina?2:1;H1(H,C.min),H.width=r*V.x,H.height=r*V.y,H.style.width=V.x+"px",H.style.height=V.y+"px",b.retina&&this._ctx.scale(2,2),this._ctx.translate(-C.min.x,-C.min.y),this.fire("update")}},_reset:function(){R1.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(C){this._updateDashArray(C),this._layers[d(C)]=C;var H=C._order={layer:C,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=H),this._drawLast=H,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(C){this._requestRedraw(C)},_removePath:function(C){var H=C._order,V=H.next,r=H.prev;V?V.prev=r:this._drawLast=r,r?r.next=V:this._drawFirst=V,delete C._order,delete this._layers[d(C)],this._requestRedraw(C)},_updatePath:function(C){this._extendRedrawBounds(C),C._project(),C._update(),this._requestRedraw(C)},_updateStyle:function(C){this._updateDashArray(C),this._requestRedraw(C)},_updateDashArray:function(C){if(typeof C.options.dashArray=="string"){var H=C.options.dashArray.split(/[, ]+/),V=[],r,a;for(a=0;a<H.length;a++){if(r=Number(H[a]),isNaN(r))return;V.push(r)}C.options._dashArray=V}else C.options._dashArray=C.options.dashArray},_requestRedraw:function(C){this._map&&(this._extendRedrawBounds(C),this._redrawRequest=this._redrawRequest||M1(this._redraw,this))},_extendRedrawBounds:function(C){if(C._pxBounds){var H=(C.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new j,this._redrawBounds.extend(C._pxBounds.min.subtract([H,H])),this._redrawBounds.extend(C._pxBounds.max.add([H,H]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var C=this._redrawBounds;if(C){var H=C.getSize();this._ctx.clearRect(C.min.x,C.min.y,H.x,H.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var C,H=this._redrawBounds;if(this._ctx.save(),H){var V=H.getSize();this._ctx.beginPath(),this._ctx.rect(H.min.x,H.min.y,V.x,V.y),this._ctx.clip()}this._drawing=!0;for(var r=this._drawFirst;r;r=r.next)C=r.layer,(!H||C._pxBounds&&C._pxBounds.intersects(H))&&C._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(C,H){if(this._drawing){var V,r,a,s,p=C._parts,c=p.length,u=this._ctx;if(c){for(u.beginPath(),V=0;V<c;V++){for(r=0,a=p[V].length;r<a;r++)s=p[V][r],u[r?"lineTo":"moveTo"](s.x,s.y);H&&u.closePath()}this._fillStroke(u,C)}}},_updateCircle:function(C){if(!(!this._drawing||C._empty())){var H=C._point,V=this._ctx,r=Math.max(Math.round(C._radius),1),a=(Math.max(Math.round(C._radiusY),1)||r)/r;a!==1&&(V.save(),V.scale(1,a)),V.beginPath(),V.arc(H.x,H.y/a,r,0,Math.PI*2,!1),a!==1&&V.restore(),this._fillStroke(V,C)}},_fillStroke:function(C,H){var V=H.options;V.fill&&(C.globalAlpha=V.fillOpacity,C.fillStyle=V.fillColor||V.color,C.fill(V.fillRule||"evenodd")),V.stroke&&V.weight!==0&&(C.setLineDash&&C.setLineDash(H.options&&H.options._dashArray||[]),C.globalAlpha=V.opacity,C.lineWidth=V.weight,C.strokeStyle=V.color,C.lineCap=V.lineCap,C.lineJoin=V.lineJoin,C.stroke())},_onClick:function(C){for(var H=this._map.mouseEventToLayerPoint(C),V,r,a=this._drawFirst;a;a=a.next)V=a.layer,V.options.interactive&&V._containsPoint(H)&&(!(C.type==="click"||C.type==="preclick")||!this._map._draggableMoved(V))&&(r=V);this._fireEvent(r?[r]:!1,C)},_onMouseMove:function(C){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var H=this._map.mouseEventToLayerPoint(C);this._handleMouseHover(C,H)}},_handleMouseOut:function(C){var H=this._hoveredLayer;H&&(X(this._container,"leaflet-interactive"),this._fireEvent([H],C,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(C,H){if(!this._mouseHoverThrottled){for(var V,r,a=this._drawFirst;a;a=a.next)V=a.layer,V.options.interactive&&V._containsPoint(H)&&(r=V);r!==this._hoveredLayer&&(this._handleMouseOut(C),r&&(B(this._container,"leaflet-interactive"),this._fireEvent([r],C,"mouseover"),this._hoveredLayer=r)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,C),this._mouseHoverThrottled=!0,setTimeout(o(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(C,H,V){this._map._fireDOMEvent(H,V||H.type,C)},_bringToFront:function(C){var H=C._order;if(H){var V=H.next,r=H.prev;if(V)V.prev=r;else return;r?r.next=V:V&&(this._drawFirst=V),H.prev=this._drawLast,this._drawLast.next=H,H.next=null,this._drawLast=H,this._requestRedraw(C)}},_bringToBack:function(C){var H=C._order;if(H){var V=H.next,r=H.prev;if(r)r.next=V;else return;V?V.prev=r:r&&(this._drawLast=r),H.prev=null,H.next=this._drawFirst,this._drawFirst.prev=H,this._drawFirst=H,this._requestRedraw(C)}}});function W7(C){return b.canvas?new z7(C):null}var I2=(function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(C){return document.createElement("<lvml:"+C+' class="lvml">')}}catch{}return function(C){return document.createElement("<"+C+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}})(),uC={_initContainer:function(){this._container=W("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(R1.prototype._update.call(this),this.fire("update"))},_initPath:function(C){var H=C._container=I2("shape");B(H,"leaflet-vml-shape "+(this.options.className||"")),H.coordsize="1 1",C._path=I2("path"),H.appendChild(C._path),this._updateStyle(C),this._layers[d(C)]=C},_addPath:function(C){var H=C._container;this._container.appendChild(H),C.options.interactive&&C.addInteractiveTarget(H)},_removePath:function(C){var H=C._container;q(H),C.removeInteractiveTarget(H),delete this._layers[d(C)]},_updateStyle:function(C){var H=C._stroke,V=C._fill,r=C.options,a=C._container;a.stroked=!!r.stroke,a.filled=!!r.fill,r.stroke?(H||(H=C._stroke=I2("stroke")),a.appendChild(H),H.weight=r.weight+"px",H.color=r.color,H.opacity=r.opacity,r.dashArray?H.dashStyle=u1(r.dashArray)?r.dashArray.join(" "):r.dashArray.replace(/( *, *)/g," "):H.dashStyle="",H.endcap=r.lineCap.replace("butt","flat"),H.joinstyle=r.lineJoin):H&&(a.removeChild(H),C._stroke=null),r.fill?(V||(V=C._fill=I2("fill")),a.appendChild(V),V.color=r.fillColor||r.color,V.opacity=r.fillOpacity):V&&(a.removeChild(V),C._fill=null)},_updateCircle:function(C){var H=C._point.round(),V=Math.round(C._radius),r=Math.round(C._radiusY||V);this._setPath(C,C._empty()?"M0 0":"AL "+H.x+","+H.y+" "+V+","+r+" 0,"+65535*360)},_setPath:function(C,H){C._path.v=H},_bringToFront:function(C){s2(C._container)},_bringToBack:function(C){d2(C._container)}},k5=b.vml?I2:K0,z2=R1.extend({_initContainer:function(){this._container=k5("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=k5("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){q(this._container),K(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){R1.prototype._update.call(this);var C=this._bounds,H=C.getSize(),V=this._container;(!this._svgSize||!this._svgSize.equals(H))&&(this._svgSize=H,V.setAttribute("width",H.x),V.setAttribute("height",H.y)),H1(V,C.min),V.setAttribute("viewBox",[C.min.x,C.min.y,H.x,H.y].join(" ")),this.fire("update")}},_initPath:function(C){var H=C._path=k5("path");C.options.className&&B(H,C.options.className),C.options.interactive&&B(H,"leaflet-interactive"),this._updateStyle(C),this._layers[d(C)]=C},_addPath:function(C){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(C._path),C.addInteractiveTarget(C._path)},_removePath:function(C){q(C._path),C.removeInteractiveTarget(C._path),delete this._layers[d(C)]},_updatePath:function(C){C._project(),C._update()},_updateStyle:function(C){var H=C._path,V=C.options;H&&(V.stroke?(H.setAttribute("stroke",V.color),H.setAttribute("stroke-opacity",V.opacity),H.setAttribute("stroke-width",V.weight),H.setAttribute("stroke-linecap",V.lineCap),H.setAttribute("stroke-linejoin",V.lineJoin),V.dashArray?H.setAttribute("stroke-dasharray",V.dashArray):H.removeAttribute("stroke-dasharray"),V.dashOffset?H.setAttribute("stroke-dashoffset",V.dashOffset):H.removeAttribute("stroke-dashoffset")):H.setAttribute("stroke","none"),V.fill?(H.setAttribute("fill",V.fillColor||V.color),H.setAttribute("fill-opacity",V.fillOpacity),H.setAttribute("fill-rule",V.fillRule||"evenodd")):H.setAttribute("fill","none"))},_updatePoly:function(C,H){this._setPath(C,j0(C._parts,H))},_updateCircle:function(C){var H=C._point,V=Math.max(Math.round(C._radius),1),r=Math.max(Math.round(C._radiusY),1)||V,a="a"+V+","+r+" 0 1,0 ",s=C._empty()?"M0 0":"M"+(H.x-V)+","+H.y+a+V*2+",0 "+a+-V*2+",0 ";this._setPath(C,s)},_setPath:function(C,H){C._path.setAttribute("d",H)},_bringToFront:function(C){s2(C._path)},_bringToBack:function(C){d2(C._path)}});b.vml&&z2.include(uC);function U7(C){return b.svg||b.vml?new z2(C):null}I.include({getRenderer:function(C){var H=C.options.renderer||this._getPaneRenderer(C.options.pane)||this.options.renderer||this._renderer;return H||(H=this._renderer=this._createRenderer()),this.hasLayer(H)||this.addLayer(H),H},_getPaneRenderer:function(C){if(C==="overlayPane"||C===void 0)return!1;var H=this._paneRenderers[C];return H===void 0&&(H=this._createRenderer({pane:C}),this._paneRenderers[C]=H),H},_createRenderer:function(C){return this.options.preferCanvas&&W7(C)||U7(C)}});var G7=p2.extend({initialize:function(C,H){p2.prototype.initialize.call(this,this._boundsToLatLngs(C),H)},setBounds:function(C){return this.setLatLngs(this._boundsToLatLngs(C))},_boundsToLatLngs:function(C){return C=C1(C),[C.getSouthWest(),C.getNorthWest(),C.getNorthEast(),C.getSouthEast()]}});function xC(C,H){return new G7(C,H)}z2.create=k5,z2.pointsToPath=j0,$1.geometryToLayer=S5,$1.coordsToLatLng=N3,$1.coordsToLatLngs=g5,$1.latLngToCoords=I3,$1.latLngsToCoords=_5,$1.getFeature=m2,$1.asFeature=y5,I.mergeOptions({boxZoom:!0});var Q7=y1.extend({initialize:function(C){this._map=C,this._container=C._container,this._pane=C._panes.overlayPane,this._resetStateTimeout=0,C.on("unload",this._destroy,this)},addHooks:function(){T(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){K(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){q(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(C){if(!C.shiftKey||C.which!==1&&C.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),T2(),f3(),this._startPoint=this._map.mouseEventToContainerPoint(C),T(document,{contextmenu:H2,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(C){this._moved||(this._moved=!0,this._box=W("div","leaflet-zoom-box",this._container),B(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(C);var H=new j(this._point,this._startPoint),V=H.getSize();H1(this._box,H.min),this._box.style.width=V.x+"px",this._box.style.height=V.y+"px"},_finish:function(){this._moved&&(q(this._box),X(this._container,"leaflet-crosshair")),B2(),S3(),K(document,{contextmenu:H2,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(C){if(!(C.which!==1&&C.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(o(this._resetState,this),0);var H=new a1(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(H).fire("boxzoomend",{boxZoomBounds:H})}},_onKeyDown:function(C){C.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});I.addInitHook("addHandler","boxZoom",Q7),I.mergeOptions({doubleClickZoom:!0});var K7=y1.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(C){var H=this._map,V=H.getZoom(),r=H.options.zoomDelta,a=C.originalEvent.shiftKey?V-r:V+r;H.options.doubleClickZoom==="center"?H.setZoom(a):H.setZoomAround(C.containerPoint,a)}});I.addInitHook("addHandler","doubleClickZoom",K7),I.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var j7=y1.extend({addHooks:function(){if(!this._draggable){var C=this._map;this._draggable=new z1(C._mapPane,C._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),C.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),C.on("zoomend",this._onZoomEnd,this),C.whenReady(this._onZoomEnd,this))}B(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){X(this._map._container,"leaflet-grab"),X(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var C=this._map;if(C._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var H=C1(this._map.options.maxBounds);this._offsetLimit=o1(this._map.latLngToContainerPoint(H.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(H.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;C.fire("movestart").fire("dragstart"),C.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(C){if(this._map.options.inertia){var H=this._lastTime=+new Date,V=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(V),this._times.push(H),this._prunePositions(H)}this._map.fire("move",C).fire("drag",C)},_prunePositions:function(C){for(;this._positions.length>1&&C-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var C=this._map.getSize().divideBy(2),H=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=H.subtract(C).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(C,H){return C-(C-H)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var C=this._draggable._newPos.subtract(this._draggable._startPos),H=this._offsetLimit;C.x<H.min.x&&(C.x=this._viscousLimit(C.x,H.min.x)),C.y<H.min.y&&(C.y=this._viscousLimit(C.y,H.min.y)),C.x>H.max.x&&(C.x=this._viscousLimit(C.x,H.max.x)),C.y>H.max.y&&(C.y=this._viscousLimit(C.y,H.max.y)),this._draggable._newPos=this._draggable._startPos.add(C)}},_onPreDragWrap:function(){var C=this._worldWidth,H=Math.round(C/2),V=this._initialWorldOffset,r=this._draggable._newPos.x,a=(r-H+V)%C+H-V,s=(r+H+V)%C-H-V,p=Math.abs(a+V)<Math.abs(s+V)?a:s;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=p},_onDragEnd:function(C){var H=this._map,V=H.options,r=!V.inertia||C.noInertia||this._times.length<2;if(H.fire("dragend",C),r)H.fire("moveend");else{this._prunePositions(+new Date);var a=this._lastPos.subtract(this._positions[0]),s=(this._lastTime-this._times[0])/1e3,p=V.easeLinearity,c=a.multiplyBy(p/s),u=c.distanceTo([0,0]),f=Math.min(V.inertiaMaxSpeed,u),g=c.multiplyBy(f/u),O=f/(V.inertiaDeceleration*p),$=g.multiplyBy(-O/2).round();!$.x&&!$.y?H.fire("moveend"):($=H._limitOffset($,H.options.maxBounds),M1(function(){H.panBy($,{duration:O,easeLinearity:p,noMoveStart:!0,animate:!0})}))}}});I.addInitHook("addHandler","dragging",j7),I.mergeOptions({keyboard:!0,keyboardPanDelta:80});var q7=y1.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(C){this._map=C,this._setPanDelta(C.options.keyboardPanDelta),this._setZoomDelta(C.options.zoomDelta)},addHooks:function(){var C=this._map._container;C.tabIndex<=0&&(C.tabIndex="0"),T(C,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),K(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var C=document.body,H=document.documentElement,V=C.scrollTop||H.scrollTop,r=C.scrollLeft||H.scrollLeft;this._map._container.focus(),window.scrollTo(r,V)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(C){var H=this._panKeys={},V=this.keyCodes,r,a;for(r=0,a=V.left.length;r<a;r++)H[V.left[r]]=[-1*C,0];for(r=0,a=V.right.length;r<a;r++)H[V.right[r]]=[C,0];for(r=0,a=V.down.length;r<a;r++)H[V.down[r]]=[0,C];for(r=0,a=V.up.length;r<a;r++)H[V.up[r]]=[0,-1*C]},_setZoomDelta:function(C){var H=this._zoomKeys={},V=this.keyCodes,r,a;for(r=0,a=V.zoomIn.length;r<a;r++)H[V.zoomIn[r]]=C;for(r=0,a=V.zoomOut.length;r<a;r++)H[V.zoomOut[r]]=-C},_addHooks:function(){T(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){K(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(C){if(!(C.altKey||C.ctrlKey||C.metaKey)){var H=C.keyCode,V=this._map,r;if(H in this._panKeys){if(!V._panAnim||!V._panAnim._inProgress)if(r=this._panKeys[H],C.shiftKey&&(r=k(r).multiplyBy(3)),V.options.maxBounds&&(r=V._limitOffset(k(r),V.options.maxBounds)),V.options.worldCopyJump){var a=V.wrapLatLng(V.unproject(V.project(V.getCenter()).add(r)));V.panTo(a)}else V.panBy(r)}else if(H in this._zoomKeys)V.setZoom(V.getZoom()+(C.shiftKey?3:1)*this._zoomKeys[H]);else if(H===27&&V._popup&&V._popup.options.closeOnEscapeKey)V.closePopup();else return;H2(C)}}});I.addInitHook("addHandler","keyboard",q7),I.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var Y7=y1.extend({addHooks:function(){T(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){K(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(C){var H=x7(C),V=this._map.options.wheelDebounceTime;this._delta+=H,this._lastMousePos=this._map.mouseEventToContainerPoint(C),this._startTime||(this._startTime=+new Date);var r=Math.max(V-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(o(this._performZoom,this),r),H2(C)},_performZoom:function(){var C=this._map,H=C.getZoom(),V=this._map.options.zoomSnap||0;C._stop();var r=this._delta/(this._map.options.wheelPxPerZoomLevel*4),a=4*Math.log(2/(1+Math.exp(-Math.abs(r))))/Math.LN2,s=V?Math.ceil(a/V)*V:a,p=C._limitZoom(H+(this._delta>0?s:-s))-H;this._delta=0,this._startTime=null,p&&(C.options.scrollWheelZoom==="center"?C.setZoom(H+p):C.setZoomAround(this._lastMousePos,H+p))}});I.addInitHook("addHandler","scrollWheelZoom",Y7);var hC=600;I.mergeOptions({tapHold:b.touchNative&&b.safari&&b.mobile,tapTolerance:15});var J7=y1.extend({addHooks:function(){T(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){K(this._map._container,"touchstart",this._onDown,this)},_onDown:function(C){if(clearTimeout(this._holdTimeout),C.touches.length===1){var H=C.touches[0];this._startPos=this._newPos=new P(H.clientX,H.clientY),this._holdTimeout=setTimeout(o(function(){this._cancel(),this._isTapValid()&&(T(document,"touchend",t1),T(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",H))},this),hC),T(document,"touchend touchcancel contextmenu",this._cancel,this),T(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function C(){K(document,"touchend",t1),K(document,"touchend touchcancel",C)},_cancel:function(){clearTimeout(this._holdTimeout),K(document,"touchend touchcancel contextmenu",this._cancel,this),K(document,"touchmove",this._onMove,this)},_onMove:function(C){var H=C.touches[0];this._newPos=new P(H.clientX,H.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(C,H){var V=new MouseEvent(C,{bubbles:!0,cancelable:!0,view:window,screenX:H.screenX,screenY:H.screenY,clientX:H.clientX,clientY:H.clientY});V._simulated=!0,H.target.dispatchEvent(V)}});I.addInitHook("addHandler","tapHold",J7),I.mergeOptions({touchZoom:b.touch,bounceAtZoomLimits:!0});var X7=y1.extend({addHooks:function(){B(this._map._container,"leaflet-touch-zoom"),T(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){X(this._map._container,"leaflet-touch-zoom"),K(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(C){var H=this._map;if(!(!C.touches||C.touches.length!==2||H._animatingZoom||this._zooming)){var V=H.mouseEventToContainerPoint(C.touches[0]),r=H.mouseEventToContainerPoint(C.touches[1]);this._centerPoint=H.getSize()._divideBy(2),this._startLatLng=H.containerPointToLatLng(this._centerPoint),H.options.touchZoom!=="center"&&(this._pinchStartLatLng=H.containerPointToLatLng(V.add(r)._divideBy(2))),this._startDist=V.distanceTo(r),this._startZoom=H.getZoom(),this._moved=!1,this._zooming=!0,H._stop(),T(document,"touchmove",this._onTouchMove,this),T(document,"touchend touchcancel",this._onTouchEnd,this),t1(C)}},_onTouchMove:function(C){if(!(!C.touches||C.touches.length!==2||!this._zooming)){var H=this._map,V=H.mouseEventToContainerPoint(C.touches[0]),r=H.mouseEventToContainerPoint(C.touches[1]),a=V.distanceTo(r)/this._startDist;if(this._zoom=H.getScaleZoom(a,this._startZoom),!H.options.bounceAtZoomLimits&&(this._zoom<H.getMinZoom()&&a<1||this._zoom>H.getMaxZoom()&&a>1)&&(this._zoom=H._limitZoom(this._zoom)),H.options.touchZoom==="center"){if(this._center=this._startLatLng,a===1)return}else{var s=V._add(r)._divideBy(2)._subtract(this._centerPoint);if(a===1&&s.x===0&&s.y===0)return;this._center=H.unproject(H.project(this._pinchStartLatLng,this._zoom).subtract(s),this._zoom)}this._moved||(H._moveStart(!0,!1),this._moved=!0),A1(this._animRequest);var p=o(H._move,H,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=M1(p,this,!0),t1(C)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,A1(this._animRequest),K(document,"touchmove",this._onTouchMove,this),K(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});I.addInitHook("addHandler","touchZoom",X7),I.BoxZoom=Q7,I.DoubleClickZoom=K7,I.Drag=j7,I.Keyboard=q7,I.ScrollWheelZoom=Y7,I.TapHold=J7,I.TouchZoom=X7,M.Bounds=j,M.Browser=b,M.CRS=P1,M.Canvas=z7,M.Circle=D3,M.CircleMarker=f5,M.Class=k1,M.Control=x1,M.DivIcon=D7,M.DivOverlay=b1,M.DomEvent=D8,M.DomUtil=E8,M.Draggable=z1,M.Evented=b2,M.FeatureGroup=T1,M.GeoJSON=$1,M.GridLayer=N2,M.Handler=y1,M.Icon=l2,M.ImageOverlay=b5,M.LatLng=Q,M.LatLngBounds=a1,M.Layer=h1,M.LayerGroup=A2,M.LineUtil=X8,M.Map=I,M.Marker=Z5,M.Mixin=Q8,M.Path=W1,M.Point=P,M.PolyUtil=K8,M.Polygon=p2,M.Polyline=B1,M.Popup=O5,M.PosAnimation=h7,M.Projection=CC,M.Rectangle=G7,M.Renderer=R1,M.SVG=z2,M.SVGOverlay=F7,M.TileLayer=v2,M.Tooltip=w5,M.Transformation=s3,M.Util=r8,M.VideoOverlay=E7,M.bind=o,M.bounds=o1,M.canvas=W7,M.circle=MC,M.circleMarker=iC,M.control=E2,M.divIcon=mC,M.extend=t,M.featureGroup=eC,M.geoJSON=R7,M.geoJson=nC,M.gridLayer=vC,M.icon=tC,M.imageOverlay=sC,M.latLng=N,M.latLngBounds=C1,M.layerGroup=LC,M.map=N8,M.marker=rC,M.point=k,M.polygon=aC,M.polyline=oC,M.popup=lC,M.rectangle=xC,M.setOptions=_,M.stamp=d,M.svg=U7,M.svgOverlay=AC,M.tileLayer=N7,M.tooltip=pC,M.transformation=O2,M.version=e,M.videoOverlay=dC;var ZC=window.L;M.noConflict=function(){return window.L=ZC,this},window.L=M}))});var e4="M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z";var t4="M12,4A4,4 0 0,1 16,8C16,9.95 14.6,11.58 12.75,11.93L8.07,7.25C8.42,5.4 10.05,4 12,4M12.28,14L18.28,20L20,21.72L18.73,23L15.73,20H4V18C4,16.16 6.5,14.61 9.87,14.14L2.78,7.05L4.05,5.78L12.28,14M20,18V19.18L15.14,14.32C18,14.93 20,16.35 20,18Z";var W2="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z";var r4="M8.27,3L3,8.27V15.73L8.27,21H15.73C17.5,19.24 21,15.73 21,15.73V8.27L15.73,3M9.1,5H14.9L19,9.1V14.9L14.9,19H9.1L5,14.9V9.1M11,15H13V17H11V15M11,7H13V13H11V7";var T5="M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16";var i4="M20 21H4V10H6V19H18V10H20V21M3 3H21V9H3V3M9.5 11H14.5C14.78 11 15 11.22 15 11.5V13H9V11.5C9 11.22 9.22 11 9.5 11M5 5V7H19V5H5Z";var M4="M11,4H13V16L18.5,10.5L19.92,11.92L12,19.84L4.08,11.92L5.5,10.5L11,16V4Z";var o4="M13,20H11V8L5.5,13.5L4.08,12.08L12,4.16L19.92,12.08L18.5,13.5L13,8V20Z";var u2="M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z";var a4="M16,17H8V6H16M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z";var n4="M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.66C6,21.4 6.6,22 7.33,22H16.66C17.4,22 18,21.4 18,20.67V5.33C18,4.6 17.4,4 16.67,4M11,20V14.5H9L13,7V12.5H15";var B5="M21,19V20H3V19L5,17V11C5,7.9 7.03,5.17 10,4.29C10,4.19 10,4.1 10,4A2,2 0 0,1 12,2A2,2 0 0,1 14,4C14,4.1 14,4.19 14,4.29C16.97,5.17 19,7.9 19,11V17L21,19M14,21A2,2 0 0,1 12,23A2,2 0 0,1 10,21M19.75,3.19L18.33,4.61C20.04,6.3 21,8.6 21,11H23C23,8.07 21.84,5.25 19.75,3.19M1,11H3C3,8.6 3.96,6.3 5.67,4.61L4.25,3.19C2.16,5.25 1,8.07 1,11Z";var U2="M9,10V12H7V10H9M13,10V12H11V10H13M17,10V12H15V10H17M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5C3.89,21 3,20.1 3,19V5A2,2 0 0,1 5,3H6V1H8V3H16V1H18V3H19M19,19V8H5V19H19M9,14V16H7V14H9M13,14V16H11V14H13M17,14V16H15V14H17Z";var $5="M6.03 12.03L8.03 15.5L5.5 18.68L2 12.62L6.03 12.03M17 18V15.29C17.88 14.9 18.5 14.03 18.5 13C18.5 12.43 18.3 11.9 17.97 11.5L19.94 10.35C20.95 9.76 21.3 8.47 20.71 7.46L19.33 5.06C18.74 4.05 17.45 3.7 16.44 4.28L8.31 9C7.36 9.53 7.03 10.75 7.58 11.71L9.08 14.31C9.63 15.26 10.86 15.59 11.81 15.04L13.69 13.96C13.94 14.55 14.41 15.03 15 15.29V18C15 19.1 15.9 20 17 20H22V18H17Z";var s4="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z";var G2="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z",d4="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z";var A4="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z";var l4="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z";var R5="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var p4="M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z";var m4="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var v4="M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z";var c4="M18,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V4A2,2 0 0,0 18,2M10,4A1,1 0 0,1 11,5A1,1 0 0,1 10,6A1,1 0 0,1 9,5A1,1 0 0,1 10,4M7,4A1,1 0 0,1 8,5A1,1 0 0,1 7,6A1,1 0 0,1 6,5A1,1 0 0,1 7,4M18,20H6V8H18V20M14.67,15.33C14.69,16.03 14.41,16.71 13.91,17.21C12.86,18.26 11.15,18.27 10.09,17.21C9.59,16.71 9.31,16.03 9.33,15.33C9.4,14.62 9.63,13.94 10,13.33C10.37,12.5 10.81,11.73 11.33,11L12,10C13.79,12.59 14.67,14.36 14.67,15.33";var u4="M21.81 10.25C21.75 10.21 21.25 9.82 20.17 9.82C19.89 9.82 19.61 9.85 19.33 9.9C19.12 8.5 17.95 7.79 17.9 7.76L17.61 7.59L17.43 7.86C17.19 8.22 17 8.63 16.92 9.05C16.72 9.85 16.84 10.61 17.25 11.26C16.76 11.54 15.96 11.61 15.79 11.61H2.62C2.28 11.61 2 11.89 2 12.24C2 13.39 2.18 14.54 2.58 15.62C3.03 16.81 3.71 17.69 4.58 18.23C5.56 18.83 7.17 19.17 9 19.17C9.79 19.17 10.61 19.1 11.42 18.95C12.54 18.75 13.62 18.36 14.61 17.79C15.43 17.32 16.16 16.72 16.78 16C17.83 14.83 18.45 13.5 18.9 12.35H19.09C20.23 12.35 20.94 11.89 21.33 11.5C21.59 11.26 21.78 10.97 21.92 10.63L22 10.39L21.81 10.25M3.85 11.24H5.61C5.69 11.24 5.77 11.17 5.77 11.08V9.5C5.77 9.42 5.7 9.34 5.61 9.34H3.85C3.76 9.34 3.69 9.41 3.69 9.5V11.08C3.7 11.17 3.76 11.24 3.85 11.24M6.28 11.24H8.04C8.12 11.24 8.2 11.17 8.2 11.08V9.5C8.2 9.42 8.13 9.34 8.04 9.34H6.28C6.19 9.34 6.12 9.41 6.12 9.5V11.08C6.13 11.17 6.19 11.24 6.28 11.24M8.75 11.24H10.5C10.6 11.24 10.67 11.17 10.67 11.08V9.5C10.67 9.42 10.61 9.34 10.5 9.34H8.75C8.67 9.34 8.6 9.41 8.6 9.5V11.08C8.6 11.17 8.66 11.24 8.75 11.24M11.19 11.24H12.96C13.04 11.24 13.11 11.17 13.11 11.08V9.5C13.11 9.42 13.05 9.34 12.96 9.34H11.19C11.11 9.34 11.04 9.41 11.04 9.5V11.08C11.04 11.17 11.11 11.24 11.19 11.24M6.28 9H8.04C8.12 9 8.2 8.91 8.2 8.82V7.25C8.2 7.16 8.13 7.09 8.04 7.09H6.28C6.19 7.09 6.12 7.15 6.12 7.25V8.82C6.13 8.91 6.19 9 6.28 9M8.75 9H10.5C10.6 9 10.67 8.91 10.67 8.82V7.25C10.67 7.16 10.61 7.09 10.5 7.09H8.75C8.67 7.09 8.6 7.15 8.6 7.25V8.82C8.6 8.91 8.66 9 8.75 9M11.19 9H12.96C13.04 9 13.11 8.91 13.11 8.82V7.25C13.11 7.16 13.04 7.09 12.96 7.09H11.19C11.11 7.09 11.04 7.15 11.04 7.25V8.82C11.04 8.91 11.11 9 11.19 9M11.19 6.72H12.96C13.04 6.72 13.11 6.65 13.11 6.56V5C13.11 4.9 13.04 4.83 12.96 4.83H11.19C11.11 4.83 11.04 4.89 11.04 5V6.56C11.04 6.64 11.11 6.72 11.19 6.72M13.65 11.24H15.41C15.5 11.24 15.57 11.17 15.57 11.08V9.5C15.57 9.42 15.5 9.34 15.41 9.34H13.65C13.57 9.34 13.5 9.41 13.5 9.5V11.08C13.5 11.17 13.57 11.24 13.65 11.24";var O1="M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z";var x4="M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z";var x2="M18,9H16V7H18M18,13H16V11H18M18,17H16V15H18M8,9H6V7H8M8,13H6V11H8M8,17H6V15H8M18,3V5H16V3H8V5H6V3H4V21H6V19H8V21H16V19H18V21H20V3H18Z";var U3="M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z";var h4="M9,21V22H7V21A2,2 0 0,1 5,19V4A2,2 0 0,1 7,2H17A2,2 0 0,1 19,4V19A2,2 0 0,1 17,21V22H15V21H9M7,4V9H17V4H7M7,19H17V11H7V19M8,12H10V15H8V12M8,6H10V8H8V6Z";var Z4="M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M12,4A6,6 0 0,0 6,10C6,13.31 8.69,16 12.1,16L11.22,13.77C10.95,13.29 11.11,12.68 11.59,12.4L12.45,11.9C12.93,11.63 13.54,11.79 13.82,12.27L15.74,14.69C17.12,13.59 18,11.9 18,10A6,6 0 0,0 12,4M12,9A1,1 0 0,1 13,10A1,1 0 0,1 12,11A1,1 0 0,1 11,10A1,1 0 0,1 12,9M7,18A1,1 0 0,0 6,19A1,1 0 0,0 7,20A1,1 0 0,0 8,19A1,1 0 0,0 7,18M12.09,13.27L14.58,19.58L17.17,18.08L12.95,12.77L12.09,13.27Z";var f4="M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3";var S4="M15 13L11 17V14H2V12H11V9L15 13M5 20V16H7V18H17V10.19L12 5.69L7.21 10H4.22L12 3L22 12H19V20H5Z";var g4="M12 5.69L17 10.19V18H15V12H9V18H7V10.19L12 5.69M12 3L2 12H5V20H11V14H13V20H19V12H22";var _4="M12.67 13.67C12.2 14.13 11.63 14.5 11 14.73V23H8V21H5V18H8V14.72C6.26 14.1 5 12.46 5 10.5C5 8 7 6 9.5 6C9.54 6 9.57 6 9.6 6C9.13 6.95 8.92 8 9.03 9.08C8.44 9.28 8 9.84 8 10.5C8 11.33 8.67 12 9.5 12C9.73 12 9.95 11.94 10.15 11.85C10.79 12.69 11.67 13.32 12.67 13.67M20.73 19.44L17.97 20.6L17.19 18.76L14.43 19.93L13.26 17.16L16.03 16L14.76 13C12.91 13.08 11.11 12.05 10.35 10.25C9.39 7.96 10.47 5.32 12.76 4.35C13 4.25 13.26 4.18 13.5 4.12C12.84 2.87 11.5 2 10 2C7.79 2 6 3.79 6 6C6 6.08 6 6.16 6 6.24C5.7 6.5 5.4 6.82 5.15 7.15C5.06 6.78 5 6.4 5 6C5 3.24 7.24 1 10 1S15 3.24 15 6C15 7.42 14.4 8.67 13.45 9.57C13.87 10 14.5 10.13 15.08 9.88C15.85 9.56 16.2 8.68 15.88 7.92C15.85 7.83 15.8 7.74 15.74 7.66C15.9 7.13 16 6.58 16 6C16 5.37 15.9 4.76 15.72 4.19C17 4.55 18.1 5.44 18.65 6.76C19.41 8.56 18.89 10.57 17.5 11.81L20.73 19.44M13 8.6C13.37 8.19 13.65 7.71 13.82 7.18C13.28 7.45 12.97 8 13 8.6Z";var y4="M4,1C2.89,1 2,1.89 2,3V7C2,8.11 2.89,9 4,9H1V11H13V9H10C11.11,9 12,8.11 12,7V3C12,1.89 11.11,1 10,1H4M4,3H10V7H4V3M3,13V18L3,20H10V18H5V13H3M14,13C12.89,13 12,13.89 12,15V19C12,20.11 12.89,21 14,21H11V23H23V21H20C21.11,21 22,20.11 22,19V15C22,13.89 21.11,13 20,13H14M14,15H20V19H14V15Z",G3="M4,1C2.89,1 2,1.89 2,3V7C2,8.11 2.89,9 4,9H1V11H13V9H10C11.11,9 12,8.11 12,7V3C12,1.89 11.11,1 10,1H4M4,3H10V7H4V3M14,13C12.89,13 12,13.89 12,15V19C12,20.11 12.89,21 14,21H11V23H23V21H20C21.11,21 22,20.11 22,19V15C22,13.89 21.11,13 20,13H14M3.88,13.46L2.46,14.88L4.59,17L2.46,19.12L3.88,20.54L6,18.41L8.12,20.54L9.54,19.12L7.41,17L9.54,14.88L8.12,13.46L6,15.59L3.88,13.46M14,15H20V19H14V15Z";var E5="M15 14V16A1 1 0 0 1 14 17H10A1 1 0 0 1 9 16V14A5 5 0 1 1 15 14M14 18H10V19A1 1 0 0 0 11 20H13A1 1 0 0 0 14 19M7 19V18H5V19A1 1 0 0 0 6 20H7.17A2.93 2.93 0 0 1 7 19M5 10A6.79 6.79 0 0 1 5.68 7A4 4 0 0 0 4 14.45V16A1 1 0 0 0 5 17H7V14.88A6.92 6.92 0 0 1 5 10M17 18V19A2.93 2.93 0 0 1 16.83 20H18A1 1 0 0 0 19 19V18M18.32 7A6.79 6.79 0 0 1 19 10A6.92 6.92 0 0 1 17 14.88V17H19A1 1 0 0 0 20 16V14.45A4 4 0 0 0 18.32 7Z";var b4="M7 19A2.93 2.93 0 0 0 7.17 20H6A1 1 0 0 1 5 19V18H7M10 19A1 1 0 0 0 11 20H13A1 1 0 0 0 14 19V18H10M4 16A1 1 0 0 0 5 17H7V14.88A6.92 6.92 0 0 1 5 10A6.79 6.79 0 0 1 5.68 7A4 4 0 0 0 4 14.45M17 19A2.93 2.93 0 0 1 16.83 20H18A1 1 0 0 0 19 19V18H17M17 10A5 5 0 0 1 15 14V16A1 1 0 0 1 14 17H10A1 1 0 0 1 9 16V14A5 5 0 1 1 17 10M15 10A3 3 0 1 0 11 12.82V15H13V12.82A3 3 0 0 0 15 10M18.32 7A6.79 6.79 0 0 1 19 10A6.92 6.92 0 0 1 17 14.88V17H19A1 1 0 0 0 20 16V14.45A4 4 0 0 0 18.32 7Z";var Q3="M12,2C9.76,2 7.78,3.05 6.5,4.68L7.93,6.11C8.84,4.84 10.32,4 12,4A5,5 0 0,1 17,9C17,10.68 16.16,12.16 14.89,13.06L16.31,14.5C17.94,13.21 19,11.24 19,9A7,7 0 0,0 12,2M3.28,4L2,5.27L5.04,8.3C5,8.53 5,8.76 5,9C5,11.38 6.19,13.47 8,14.74V17A1,1 0 0,0 9,18H14.73L18.73,22L20,20.72L3.28,4M7.23,10.5L12.73,16H10V13.58C8.68,13 7.66,11.88 7.23,10.5M9,20V21A1,1 0 0,0 10,22H14A1,1 0 0,0 15,21V20H9Z",K3="M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1H13M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63Z";var Q2="M12,2A7,7 0 0,1 19,9C19,11.38 17.81,13.47 16,14.74V17A1,1 0 0,1 15,18H9A1,1 0 0,1 8,17V14.74C6.19,13.47 5,11.38 5,9A7,7 0 0,1 12,2M9,21V20H15V21A1,1 0 0,1 14,22H10A1,1 0 0,1 9,21M12,4A5,5 0 0,0 7,9C7,11.05 8.23,12.81 10,13.58V16H14V13.58C15.77,12.81 17,11.05 17,9A5,5 0 0,0 12,4Z";var O4="M11 15H6L13 1V9H18L11 23V15Z";var w4="M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z";var k4="M12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5M12,2A7,7 0 0,1 19,9C19,14.25 12,22 12,22C12,22 5,14.25 5,9A7,7 0 0,1 12,2M12,4A5,5 0 0,0 7,9C7,10 7,12 12,18.71C17,12 17,10 17,9A5,5 0 0,0 12,4Z";var P4="M12 4C14.2 4 16 5.8 16 8C16 10.1 13.9 13.5 12 15.9C10.1 13.4 8 10.1 8 8C8 5.8 9.8 4 12 4M12 2C8.7 2 6 4.7 6 8C6 12.5 12 19 12 19S18 12.4 18 8C18 4.7 15.3 2 12 2M12 6C10.9 6 10 6.9 10 8S10.9 10 12 10 14 9.1 14 8 13.1 6 12 6M20 19C20 21.2 16.4 23 12 23S4 21.2 4 19C4 17.7 5.2 16.6 7.1 15.8L7.7 16.7C6.7 17.2 6 17.8 6 18.5C6 19.9 8.7 21 12 21S18 19.9 18 18.5C18 17.8 17.3 17.2 16.2 16.7L16.8 15.8C18.8 16.6 20 17.7 20 19Z";var T4="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";var B4="M19,13H5V11H19V13Z";var j3="M10,0.2C9,0.2 8.2,1 8.2,2C8.2,3 9,3.8 10,3.8C11,3.8 11.8,3 11.8,2C11.8,1 11,0.2 10,0.2M15.67,1A7.33,7.33 0 0,0 23,8.33V7A6,6 0 0,1 17,1H15.67M18.33,1C18.33,3.58 20.42,5.67 23,5.67V4.33C21.16,4.33 19.67,2.84 19.67,1H18.33M21,1A2,2 0 0,0 23,3V1H21M7.92,4.03C7.75,4.03 7.58,4.06 7.42,4.11L2,5.8V11H3.8V7.33L5.91,6.67L2,22H3.8L6.67,13.89L9,17V22H10.8V15.59L8.31,11.05L9.04,8.18L10.12,10H15V8.2H11.38L9.38,4.87C9.08,4.37 8.54,4.03 7.92,4.03Z";var $4="M20.54,5.23C20.83,5.57 21,6 21,6.5V19A2,2 0 0,1 19,21H5A2,2 0 0,1 3,19V6.5C3,6 3.17,5.57 3.46,5.23L4.84,3.55C5.12,3.21 5.53,3 6,3H18C18.47,3 18.88,3.21 19.15,3.55L20.54,5.23M5.12,5H18.87L17.93,4H5.93L5.12,5M12,9.5L6.5,15H10V17H14V15H17.5L12,9.5Z";var R4="M21,16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V7.5C3,7.12 3.21,6.79 3.53,6.62L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.79,6.79 21,7.12 21,7.5V16.5M12,4.15L10.11,5.22L16,8.61L17.96,7.5L12,4.15M6.04,7.5L12,10.85L13.96,9.75L8.08,6.35L6.04,7.5M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V9.21L13,12.58V19.29L19,15.91Z";var U1="M14,19H18V5H14M6,19H10V5H6V19Z";var Z1="M8,5.14V19.14L19,12.14L8,5.14Z";var E4="M4 6H2V20C2 21.1 2.9 22 4 22H18V20H4V6M20 4V16H8V4H20M20 2H8C6.9 2 6 2.9 6 4V16C6 17.1 6.9 18 8 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2M12 14.5V5.5L18 10L12 14.5Z";var F4="M4,2C2.89,2 2,2.89 2,4V20C2,21.11 2.89,22 4,22H20C21.11,22 22,21.11 22,20V4C22,2.89 21.11,2 20,2H4M8.56,6H12.06L15.5,12L12.06,18H8.56L12,12L8.56,6Z";var L2="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var K2="M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13";var D4="M16 7V3H14V7H10V3H8V7C7 7 6 8 6 9V14.5L9.5 18V21H14.5V18L18 14.5V9C18 8 17 7 16 7M16 13.67L13.09 16.59L12.67 17H11.33L10.92 16.59L8 13.67V9.09C8 9.06 8.06 9 8.09 9H15.92C15.95 9 16 9.06 16 9.09V13.67Z";var N4="M4 2A2 2 0 0 0 2 4V20A2 2 0 0 0 4 22H20A2 2 0 0 0 22 20V4A2 2 0 0 0 20 2H4M4 4H20V20H4V4M11 7V11H13V7H11M6 14.75V17H9.5V14.75H6M14.5 14.75V17H18V14.75H14.5Z";var I4="M18,3H6V7H18M19,12A1,1 0 0,1 18,11A1,1 0 0,1 19,10A1,1 0 0,1 20,11A1,1 0 0,1 19,12M16,19H8V14H16M19,8H5A3,3 0 0,0 2,11V17H6V21H18V17H22V11A3,3 0 0,0 19,8Z";var j2="M12,2C14.65,2 17.19,3.06 19.07,4.93L17.65,6.35C16.15,4.85 14.12,4 12,4C9.88,4 7.84,4.84 6.35,6.35L4.93,4.93C6.81,3.06 9.35,2 12,2M3.66,6.5L5.11,7.94C4.39,9.17 4,10.57 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,10.57 19.61,9.17 18.88,7.94L20.34,6.5C21.42,8.12 22,10.04 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12C2,10.04 2.58,8.12 3.66,6.5M12,6A6,6 0 0,1 18,12C18,13.59 17.37,15.12 16.24,16.24L14.83,14.83C14.08,15.58 13.06,16 12,16C10.94,16 9.92,15.58 9.17,14.83L7.76,16.24C6.63,15.12 6,13.59 6,12A6,6 0 0,1 12,6M12,8A1,1 0 0,0 11,9A1,1 0 0,0 12,10A1,1 0 0,0 13,9A1,1 0 0,0 12,8Z";var z4="M20.2,5.9L21,5.1C19.6,3.7 17.8,3 16,3C14.2,3 12.4,3.7 11,5.1L11.8,5.9C13,4.8 14.5,4.2 16,4.2C17.5,4.2 19,4.8 20.2,5.9M19.3,6.7C18.4,5.8 17.2,5.3 16,5.3C14.8,5.3 13.6,5.8 12.7,6.7L13.5,7.5C14.2,6.8 15.1,6.5 16,6.5C16.9,6.5 17.8,6.8 18.5,7.5L19.3,6.7M19,13H17V9H15V13H5A2,2 0 0,0 3,15V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V15A2,2 0 0,0 19,13M8,18H6V16H8V18M11.5,18H9.5V16H11.5V18M15,18H13V16H15V18Z";var q2="M13,19H14A1,1 0 0,1 15,20H22V22H15A1,1 0 0,1 14,23H10A1,1 0 0,1 9,22H2V20H9A1,1 0 0,1 10,19H11V17H4A1,1 0 0,1 3,16V12A1,1 0 0,1 4,11H20A1,1 0 0,1 21,12V16A1,1 0 0,1 20,17H13V19M4,3H20A1,1 0 0,1 21,4V8A1,1 0 0,1 20,9H4A1,1 0 0,1 3,8V4A1,1 0 0,1 4,3M9,7H10V5H9V7M9,15H10V13H9V15M5,5V7H7V5H5M5,13V15H7V13H5Z";var W4="M11,13H13V16H16V11H18L12,6L6,11H8V16H11V13M12,1L21,5V11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1Z",U4="M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M11,14H13V17H16V12H18L12,7L6,12H8V17H11V14";var E1="M18,18H6V6H18V18Z";var G4="M6,14H8L11,17H9L6,14M4,4H5V3A1,1 0 0,1 6,2H10A1,1 0 0,1 11,3V4H13V3A1,1 0 0,1 14,2H18A1,1 0 0,1 19,3V4H20A2,2 0 0,1 22,6V19A2,2 0 0,1 20,21V22H17V21H7V22H4V21A2,2 0 0,1 2,19V6A2,2 0 0,1 4,4M18,7A1,1 0 0,1 19,8A1,1 0 0,1 18,9A1,1 0 0,1 17,8A1,1 0 0,1 18,7M14,7A1,1 0 0,1 15,8A1,1 0 0,1 14,9A1,1 0 0,1 13,8A1,1 0 0,1 14,7M20,6H4V10H20V6M4,19H20V12H4V19M6,7A1,1 0 0,1 7,8A1,1 0 0,1 6,9A1,1 0 0,1 5,8A1,1 0 0,1 6,7M13,14H15L18,17H16L13,14Z";var F5="M8.16,3L6.75,4.41L9.34,7H4C2.89,7 2,7.89 2,9V19C2,20.11 2.89,21 4,21H20C21.11,21 22,20.11 22,19V9C22,7.89 21.11,7 20,7H14.66L17.25,4.41L15.84,3L12,6.84L8.16,3M4,9H17V19H4V9M19.5,9A1,1 0 0,1 20.5,10A1,1 0 0,1 19.5,11A1,1 0 0,1 18.5,10A1,1 0 0,1 19.5,9M19.5,12A1,1 0 0,1 20.5,13A1,1 0 0,1 19.5,14A1,1 0 0,1 18.5,13A1,1 0 0,1 19.5,12Z";var D5="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z";var Q4="M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z";var K4="M9,3V4H4V6H5V19A2,2 0 0,0 7,21H17A2,2 0 0,0 19,19V6H20V4H15V3H9M7,6H17V19H7V6M9,8V17H11V8H9M13,8V17H15V8H13Z";var j4="M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M7,4A1,1 0 0,0 6,5A1,1 0 0,0 7,6A1,1 0 0,0 8,5A1,1 0 0,0 7,4M10,4A1,1 0 0,0 9,5A1,1 0 0,0 10,6A1,1 0 0,0 11,5A1,1 0 0,0 10,4M12,8A6,6 0 0,0 6,14A6,6 0 0,0 12,20A6,6 0 0,0 18,14A6,6 0 0,0 12,8M8.11,10.5H10C9.76,11.88 10,12.67 10.58,13.29C11.68,14.36 12.16,15.71 11.89,17.5H10C10.24,16.12 10,15.33 9.42,14.71C8.32,13.64 7.85,12.29 8.11,10.5M12.11,10.5H14C13.76,11.88 14,12.67 14.58,13.29C15.68,14.36 16.16,15.71 15.89,17.5H14C14.24,16.12 14,15.33 13.42,14.71C12.32,13.64 11.85,12.29 12.11,10.5Z";var q4="M19,5V7H15V5H19M9,5V11H5V5H9M19,13V19H15V13H19M9,17V19H5V17H9M21,3H13V9H21V3M11,3H3V13H11V3M21,11H13V21H21V11M11,15H3V21H11V15Z";var Y4="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z";var N5="M14.83,11.17C16.39,12.73 16.39,15.27 14.83,16.83C13.27,18.39 10.73,18.39 9.17,16.83L14.83,11.17M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M7,4A1,1 0 0,0 6,5A1,1 0 0,0 7,6A1,1 0 0,0 8,5A1,1 0 0,0 7,4M10,4A1,1 0 0,0 9,5A1,1 0 0,0 10,6A1,1 0 0,0 11,5A1,1 0 0,0 10,4M12,8A6,6 0 0,0 6,14A6,6 0 0,0 12,20A6,6 0 0,0 18,14A6,6 0 0,0 12,8Z";var J4="M12,3.77L11.25,4.61C11.25,4.61 9.97,6.06 8.68,7.94C7.39,9.82 6,12.07 6,14.23A6,6 0 0,0 12,20.23A6,6 0 0,0 18,14.23C18,12.07 16.61,9.82 15.32,7.94C14.03,6.06 12.75,4.61 12.75,4.61L12,3.77M12,6.9C12.44,7.42 12.84,7.85 13.68,9.07C14.89,10.83 16,13.07 16,14.23C16,16.45 14.22,18.23 12,18.23C9.78,18.23 8,16.45 8,14.23C8,13.07 9.11,10.83 10.32,9.07C11.16,7.85 11.56,7.42 12,6.9Z",I5="M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z";var q3="M6,19A5,5 0 0,1 1,14A5,5 0 0,1 6,9C7,6.65 9.3,5 12,5C15.43,5 18.24,7.66 18.5,11.03L19,11A4,4 0 0,1 23,15A4,4 0 0,1 19,19H6M19,13H17V12A5,5 0 0,0 12,7C9.5,7 7.45,8.82 7.06,11.19C6.73,11.07 6.37,11 6,11A3,3 0 0,0 3,14A3,3 0 0,0 6,17H19A2,2 0 0,0 21,15A2,2 0 0,0 19,13Z";var X4="M3,15H13A1,1 0 0,1 14,16A1,1 0 0,1 13,17H3A1,1 0 0,1 2,16A1,1 0 0,1 3,15M16,15H21A1,1 0 0,1 22,16A1,1 0 0,1 21,17H16A1,1 0 0,1 15,16A1,1 0 0,1 16,15M1,12A5,5 0 0,1 6,7C7,4.65 9.3,3 12,3C15.43,3 18.24,5.66 18.5,9.03L19,9C21.19,9 22.97,10.76 23,13H21A2,2 0 0,0 19,11H17V10A5,5 0 0,0 12,5C9.5,5 7.45,6.82 7.06,9.19C6.73,9.07 6.37,9 6,9A3,3 0 0,0 3,12C3,12.35 3.06,12.69 3.17,13H1.1L1,12M3,19H5A1,1 0 0,1 6,20A1,1 0 0,1 5,21H3A1,1 0 0,1 2,20A1,1 0 0,1 3,19M8,19H21A1,1 0 0,1 22,20A1,1 0 0,1 21,21H8A1,1 0 0,1 7,20A1,1 0 0,1 8,19Z",C9="M6,14A1,1 0 0,1 7,15A1,1 0 0,1 6,16A5,5 0 0,1 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16H18A1,1 0 0,1 17,15A1,1 0 0,1 18,14H19A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11A3,3 0 0,0 6,14M10,18A2,2 0 0,1 12,20A2,2 0 0,1 10,22A2,2 0 0,1 8,20A2,2 0 0,1 10,18M14.5,16A1.5,1.5 0 0,1 16,17.5A1.5,1.5 0 0,1 14.5,19A1.5,1.5 0 0,1 13,17.5A1.5,1.5 0 0,1 14.5,16M10.5,12A1.5,1.5 0 0,1 12,13.5A1.5,1.5 0 0,1 10.5,15A1.5,1.5 0 0,1 9,13.5A1.5,1.5 0 0,1 10.5,12Z";var H9="M6,16A5,5 0 0,1 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16H18A1,1 0 0,1 17,15A1,1 0 0,1 18,14H19A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11A3,3 0 0,0 6,14H7A1,1 0 0,1 8,15A1,1 0 0,1 7,16H6M12,11H15L13,15H15L11.25,22L12,17H9.5L12,11Z",V9="M4.5,13.59C5,13.87 5.14,14.5 4.87,14.96C4.59,15.44 4,15.6 3.5,15.33V15.33C2,14.47 1,12.85 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16A1,1 0 0,1 18,15A1,1 0 0,1 19,14A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11C3,12.11 3.6,13.08 4.5,13.6V13.59M9.5,11H12.5L10.5,15H12.5L8.75,22L9.5,17H7L9.5,11M17.5,18.67C17.5,19.96 16.5,21 15.25,21C14,21 13,19.96 13,18.67C13,17.12 15.25,14.5 15.25,14.5C15.25,14.5 17.5,17.12 17.5,18.67Z";var L9="M17.75,4.09L15.22,6.03L16.13,9.09L13.5,7.28L10.87,9.09L11.78,6.03L9.25,4.09L12.44,4L13.5,1L14.56,4L17.75,4.09M21.25,11L19.61,12.25L20.2,14.23L18.5,13.06L16.8,14.23L17.39,12.25L15.75,11L17.81,10.95L18.5,9L19.19,10.95L21.25,11M18.97,15.95C19.8,15.87 20.69,17.05 20.16,17.8C19.84,18.25 19.5,18.67 19.08,19.07C15.17,23 8.84,23 4.94,19.07C1.03,15.17 1.03,8.83 4.94,4.93C5.34,4.53 5.76,4.17 6.21,3.85C6.96,3.32 8.14,4.21 8.06,5.04C7.79,7.9 8.75,10.87 10.95,13.06C13.14,15.26 16.1,16.22 18.97,15.95M17.33,17.97C14.5,17.81 11.7,16.64 9.53,14.5C7.36,12.31 6.2,9.5 6.04,6.68C3.23,9.82 3.34,14.64 6.35,17.66C9.37,20.67 14.19,20.78 17.33,17.97Z";var e9="M12.74,5.47C15.1,6.5 16.35,9.03 15.92,11.46C17.19,12.56 18,14.19 18,16V16.17C18.31,16.06 18.65,16 19,16A3,3 0 0,1 22,19A3,3 0 0,1 19,22H6A4,4 0 0,1 2,18A4,4 0 0,1 6,14H6.27C5,12.45 4.6,10.24 5.5,8.26C6.72,5.5 9.97,4.24 12.74,5.47M11.93,7.3C10.16,6.5 8.09,7.31 7.31,9.07C6.85,10.09 6.93,11.22 7.41,12.13C8.5,10.83 10.16,10 12,10C12.7,10 13.38,10.12 14,10.34C13.94,9.06 13.18,7.86 11.93,7.3M13.55,3.64C13,3.4 12.45,3.23 11.88,3.12L14.37,1.82L15.27,4.71C14.76,4.29 14.19,3.93 13.55,3.64M6.09,4.44C5.6,4.79 5.17,5.19 4.8,5.63L4.91,2.82L7.87,3.5C7.25,3.71 6.65,4.03 6.09,4.44M18,9.71C17.91,9.12 17.78,8.55 17.59,8L19.97,9.5L17.92,11.73C18.03,11.08 18.05,10.4 18,9.71M3.04,11.3C3.11,11.9 3.24,12.47 3.43,13L1.06,11.5L3.1,9.28C3,9.93 2.97,10.61 3.04,11.3M19,18H16V16A4,4 0 0,0 12,12A4,4 0 0,0 8,16H6A2,2 0 0,0 4,18A2,2 0 0,0 6,20H19A1,1 0 0,0 20,19A1,1 0 0,0 19,18Z";var t9="M12.75,4.47C15.1,5.5 16.35,8.03 15.92,10.46C17.19,11.56 18,13.19 18,15V15.17C18.31,15.06 18.65,15 19,15A3,3 0 0,1 22,18A3,3 0 0,1 19,21H17C17,21 16,21 16,20C16,19 17,19 17,19H19A1,1 0 0,0 20,18A1,1 0 0,0 19,17H16V15A4,4 0 0,0 12,11A4,4 0 0,0 8,15H6A2,2 0 0,0 4,17A2,2 0 0,0 6,19H7C7,19 8,19 8,20C8,21 7,21 7,21H6A4,4 0 0,1 2,17A4,4 0 0,1 6,13H6.27C5,11.45 4.6,9.24 5.5,7.25C6.72,4.5 9.97,3.24 12.75,4.47M11.93,6.3C10.16,5.5 8.09,6.31 7.31,8.07C6.85,9.09 6.93,10.22 7.41,11.13C8.5,9.83 10.16,9 12,9C12.7,9 13.38,9.12 14,9.34C13.94,8.06 13.18,6.86 11.93,6.3M13.55,2.63C13,2.4 12.45,2.23 11.88,2.12L14.37,0.82L15.27,3.71C14.76,3.29 14.19,2.93 13.55,2.63M6.09,3.44C5.6,3.79 5.17,4.19 4.8,4.63L4.91,1.82L7.87,2.5C7.25,2.71 6.65,3.03 6.09,3.44M18,8.71C17.91,8.12 17.78,7.55 17.59,7L19.97,8.5L17.92,10.73C18.03,10.08 18.05,9.4 18,8.71M3.04,10.3C3.11,10.9 3.25,11.47 3.43,12L1.06,10.5L3.1,8.28C3,8.93 2.97,9.61 3.04,10.3M12,18.91C12.59,19.82 13,20.63 13,21A1,1 0 0,1 12,22A1,1 0 0,1 11,21C11,20.63 11.41,19.82 12,18.91M12,15.62C12,15.62 9,19 9,21A3,3 0 0,0 12,24A3,3 0 0,0 15,21C15,19 12,15.62 12,15.62Z";var r9="M9,12C9.53,12.14 9.85,12.69 9.71,13.22L8.41,18.05C8.27,18.59 7.72,18.9 7.19,18.76C6.65,18.62 6.34,18.07 6.5,17.54L7.78,12.71C7.92,12.17 8.47,11.86 9,12M13,12C13.53,12.14 13.85,12.69 13.71,13.22L11.64,20.95C11.5,21.5 10.95,21.8 10.41,21.66C9.88,21.5 9.56,20.97 9.7,20.43L11.78,12.71C11.92,12.17 12.47,11.86 13,12M17,12C17.53,12.14 17.85,12.69 17.71,13.22L16.41,18.05C16.27,18.59 15.72,18.9 15.19,18.76C14.65,18.62 14.34,18.07 14.5,17.54L15.78,12.71C15.92,12.17 16.47,11.86 17,12M17,10V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11C3,12.11 3.6,13.08 4.5,13.6V13.59C5,13.87 5.14,14.5 4.87,14.96C4.59,15.43 4,15.6 3.5,15.32V15.33C2,14.47 1,12.85 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12C23,13.5 22.2,14.77 21,15.46V15.46C20.5,15.73 19.91,15.57 19.63,15.09C19.36,14.61 19.5,14 20,13.72V13.73C20.6,13.39 21,12.74 21,12A2,2 0 0,0 19,10H17Z",i9="M6,14.03A1,1 0 0,1 7,15.03C7,15.58 6.55,16.03 6,16.03C3.24,16.03 1,13.79 1,11.03C1,8.27 3.24,6.03 6,6.03C7,3.68 9.3,2.03 12,2.03C15.43,2.03 18.24,4.69 18.5,8.06L19,8.03A4,4 0 0,1 23,12.03C23,14.23 21.21,16.03 19,16.03H18C17.45,16.03 17,15.58 17,15.03C17,14.47 17.45,14.03 18,14.03H19A2,2 0 0,0 21,12.03A2,2 0 0,0 19,10.03H17V9.03C17,6.27 14.76,4.03 12,4.03C9.5,4.03 7.45,5.84 7.06,8.21C6.73,8.09 6.37,8.03 6,8.03A3,3 0 0,0 3,11.03A3,3 0 0,0 6,14.03M12,14.15C12.18,14.39 12.37,14.66 12.56,14.94C13,15.56 14,17.03 14,18C14,19.11 13.1,20 12,20A2,2 0 0,1 10,18C10,17.03 11,15.56 11.44,14.94C11.63,14.66 11.82,14.4 12,14.15M12,11.03L11.5,11.59C11.5,11.59 10.65,12.55 9.79,13.81C8.93,15.06 8,16.56 8,18A4,4 0 0,0 12,22A4,4 0 0,0 16,18C16,16.56 15.07,15.06 14.21,13.81C13.35,12.55 12.5,11.59 12.5,11.59",M9="M6,14A1,1 0 0,1 7,15A1,1 0 0,1 6,16A5,5 0 0,1 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16H18A1,1 0 0,1 17,15A1,1 0 0,1 18,14H19A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11A3,3 0 0,0 6,14M7.88,18.07L10.07,17.5L8.46,15.88C8.07,15.5 8.07,14.86 8.46,14.46C8.85,14.07 9.5,14.07 9.88,14.46L11.5,16.07L12.07,13.88C12.21,13.34 12.76,13.03 13.29,13.17C13.83,13.31 14.14,13.86 14,14.4L13.41,16.59L15.6,16C16.14,15.86 16.69,16.17 16.83,16.71C16.97,17.24 16.66,17.79 16.12,17.93L13.93,18.5L15.54,20.12C15.93,20.5 15.93,21.15 15.54,21.54C15.15,21.93 14.5,21.93 14.12,21.54L12.5,19.93L11.93,22.12C11.79,22.66 11.24,22.97 10.71,22.83C10.17,22.69 9.86,22.14 10,21.6L10.59,19.41L8.4,20C7.86,20.14 7.31,19.83 7.17,19.29C7.03,18.76 7.34,18.21 7.88,18.07Z";var o9="M18.5,18.67C18.5,19.96 17.5,21 16.25,21C15,21 14,19.96 14,18.67C14,17.12 16.25,14.5 16.25,14.5C16.25,14.5 18.5,17.12 18.5,18.67M4,17.36C3.86,16.82 4.18,16.25 4.73,16.11L7,15.5L5.33,13.86C4.93,13.46 4.93,12.81 5.33,12.4C5.73,12 6.4,12 6.79,12.4L8.45,14.05L9.04,11.8C9.18,11.24 9.75,10.92 10.29,11.07C10.85,11.21 11.17,11.78 11,12.33L10.42,14.58L12.67,14C13.22,13.83 13.79,14.15 13.93,14.71C14.08,15.25 13.76,15.82 13.2,15.96L10.95,16.55L12.6,18.21C13,18.6 13,19.27 12.6,19.67C12.2,20.07 11.54,20.07 11.15,19.67L9.5,18L8.89,20.27C8.75,20.83 8.18,21.14 7.64,21C7.08,20.86 6.77,20.29 6.91,19.74L7.5,17.5L5.26,18.09C4.71,18.23 4.14,17.92 4,17.36M1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16A1,1 0 0,1 18,15A1,1 0 0,1 19,14A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11C3,11.85 3.35,12.61 3.91,13.16C4.27,13.55 4.26,14.16 3.88,14.54C3.5,14.93 2.85,14.93 2.47,14.54C1.56,13.63 1,12.38 1,11Z",a9="M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,2L14.39,5.42C13.65,5.15 12.84,5 12,5C11.16,5 10.35,5.15 9.61,5.42L12,2M3.34,7L7.5,6.65C6.9,7.16 6.36,7.78 5.94,8.5C5.5,9.24 5.25,10 5.11,10.79L3.34,7M3.36,17L5.12,13.23C5.26,14 5.53,14.78 5.95,15.5C6.37,16.24 6.91,16.86 7.5,17.37L3.36,17M20.65,7L18.88,10.79C18.74,10 18.47,9.23 18.05,8.5C17.63,7.78 17.1,7.15 16.5,6.64L20.65,7M20.64,17L16.5,17.36C17.09,16.85 17.62,16.22 18.04,15.5C18.46,14.77 18.73,14 18.87,13.21L20.64,17M12,22L9.59,18.56C10.33,18.83 11.14,19 12,19C12.82,19 13.63,18.83 14.37,18.56L12,22Z";var Y2="M4,10A1,1 0 0,1 3,9A1,1 0 0,1 4,8H12A2,2 0 0,0 14,6A2,2 0 0,0 12,4C11.45,4 10.95,4.22 10.59,4.59C10.2,5 9.56,5 9.17,4.59C8.78,4.2 8.78,3.56 9.17,3.17C9.9,2.45 10.9,2 12,2A4,4 0 0,1 16,6A4,4 0 0,1 12,10H4M19,12A1,1 0 0,0 20,11A1,1 0 0,0 19,10C18.72,10 18.47,10.11 18.29,10.29C17.9,10.68 17.27,10.68 16.88,10.29C16.5,9.9 16.5,9.27 16.88,8.88C17.42,8.34 18.17,8 19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14H5A1,1 0 0,1 4,13A1,1 0 0,1 5,12H19M18,18H4A1,1 0 0,1 3,17A1,1 0 0,1 4,16H18A3,3 0 0,1 21,19A3,3 0 0,1 18,22C17.17,22 16.42,21.66 15.88,21.12C15.5,20.73 15.5,20.1 15.88,19.71C16.27,19.32 16.9,19.32 17.29,19.71C17.47,19.89 17.72,20 18,20A1,1 0 0,0 19,19A1,1 0 0,0 18,18Z";var n9="M12,21L15.6,16.2C14.6,15.45 13.35,15 12,15C10.65,15 9.4,15.45 8.4,16.2L12,21M12,3C7.95,3 4.21,4.34 1.2,6.6L3,9C5.5,7.12 8.62,6 12,6C15.38,6 18.5,7.12 21,9L22.8,6.6C19.79,4.34 16.05,3 12,3M12,9C9.3,9 6.81,9.89 4.8,11.4L6.6,13.8C8.1,12.67 9.97,12 12,12C14.03,12 15.9,12.67 17.4,13.8L19.2,11.4C17.19,9.89 14.7,9 12,9Z";var z5=globalThis,W5=z5.ShadowRoot&&(z5.ShadyCSS===void 0||z5.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Y3=Symbol(),s9=new WeakMap,J2=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==Y3)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(W5&&e===void 0){let i=t!==void 0&&t.length===1;i&&(e=s9.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&s9.set(t,e))}return e}toString(){return this.cssText}},U5=M=>new J2(typeof M=="string"?M:M+"",void 0,Y3),F=(M,...e)=>{let t=M.length===1?M[0]:e.reduce((i,o,n)=>i+(d=>{if(d._$cssResult$===!0)return d.cssText;if(typeof d=="number")return d;throw Error("Value passed to 'css' function must be a 'css' function result: "+d+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+M[n+1],M[0]);return new J2(t,M,Y3)},d9=(M,e)=>{if(W5)M.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let i=document.createElement("style"),o=z5.litNonce;o!==void 0&&i.setAttribute("nonce",o),i.textContent=t.cssText,M.appendChild(i)}},J3=W5?M=>M:M=>M instanceof CSSStyleSheet?(e=>{let t="";for(let i of e.cssRules)t+=i.cssText;return U5(t)})(M):M;var{is:DC,defineProperty:NC,getOwnPropertyDescriptor:IC,getOwnPropertyNames:zC,getOwnPropertySymbols:WC,getPrototypeOf:UC}=Object,G5=globalThis,A9=G5.trustedTypes,GC=A9?A9.emptyScript:"",QC=G5.reactiveElementPolyfillSupport,X2=(M,e)=>M,X3={toAttribute(M,e){switch(e){case Boolean:M=M?GC:null;break;case Object:case Array:M=M==null?M:JSON.stringify(M)}return M},fromAttribute(M,e){let t=M;switch(e){case Boolean:t=M!==null;break;case Number:t=M===null?null:Number(M);break;case Object:case Array:try{t=JSON.parse(M)}catch{t=null}}return t}},p9=(M,e)=>!DC(M,e),l9={attribute:!0,type:String,converter:X3,reflect:!1,useDefault:!1,hasChanged:p9};Symbol.metadata??=Symbol("metadata"),G5.litPropertyMetadata??=new WeakMap;var F1=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=l9){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let i=Symbol(),o=this.getPropertyDescriptor(e,i,t);o!==void 0&&NC(this.prototype,e,o)}}static getPropertyDescriptor(e,t,i){let{get:o,set:n}=IC(this.prototype,e)??{get(){return this[t]},set(d){this[t]=d}};return{get:o,set(d){let l=o?.call(this);n?.call(this,d),this.requestUpdate(e,l,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??l9}static _$Ei(){if(this.hasOwnProperty(X2("elementProperties")))return;let e=UC(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(X2("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(X2("properties"))){let t=this.properties,i=[...zC(t),...WC(t)];for(let o of i)this.createProperty(o,t[o])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[i,o]of t)this.elementProperties.set(i,o)}this._$Eh=new Map;for(let[t,i]of this.elementProperties){let o=this._$Eu(t,i);o!==void 0&&this._$Eh.set(o,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let i=new Set(e.flat(1/0).reverse());for(let o of i)t.unshift(J3(o))}else e!==void 0&&t.push(J3(e));return t}static _$Eu(e,t){let i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return d9(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){let i=this.constructor.elementProperties.get(e),o=this.constructor._$Eu(e,i);if(o!==void 0&&i.reflect===!0){let n=(i.converter?.toAttribute!==void 0?i.converter:X3).toAttribute(t,i.type);this._$Em=e,n==null?this.removeAttribute(o):this.setAttribute(o,n),this._$Em=null}}_$AK(e,t){let i=this.constructor,o=i._$Eh.get(e);if(o!==void 0&&this._$Em!==o){let n=i.getPropertyOptions(o),d=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:X3;this._$Em=o;let l=d.fromAttribute(t,n.type);this[o]=l??this._$Ej?.get(o)??l,this._$Em=null}}requestUpdate(e,t,i,o=!1,n){if(e!==void 0){let d=this.constructor;if(o===!1&&(n=this[e]),i??=d.getPropertyOptions(e),!((i.hasChanged??p9)(n,t)||i.useDefault&&i.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(d._$Eu(e,i))))return;this.C(e,t,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:o,wrapped:n},d){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,d??t??this[e]),n!==!0||d!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),o===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,n]of this._$Ep)this[o]=n;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[o,n]of i){let{wrapped:d}=n,l=this[o];d!==!0||this._$AL.has(o)||l===void 0||this.C(o,void 0,n,l)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(t)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};F1.elementStyles=[],F1.shadowRootOptions={mode:"open"},F1[X2("elementProperties")]=new Map,F1[X2("finalized")]=new Map,QC?.({ReactiveElement:F1}),(G5.reactiveElementVersions??=[]).push("2.1.2");var r0=globalThis,m9=M=>M,Q5=r0.trustedTypes,v9=Q5?Q5.createPolicy("lit-html",{createHTML:M=>M}):void 0,f9="$lit$",G1=`lit$${Math.random().toFixed(9).slice(2)}$`,S9="?"+G1,KC=`<${S9}>`,r2=document,H5=()=>r2.createComment(""),V5=M=>M===null||typeof M!="object"&&typeof M!="function",i0=Array.isArray,jC=M=>i0(M)||typeof M?.[Symbol.iterator]=="function",C0=`[ 	
\f\r]`,C5=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,c9=/-->/g,u9=/>/g,e2=RegExp(`>|${C0}(?:([^\\s"'>=/]+)(${C0}*=${C0}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),x9=/'/g,h9=/"/g,g9=/^(?:script|style|textarea|title)$/i,M0=M=>(e,...t)=>({_$litType$:M,strings:e,values:t}),A=M0(1),t5=M0(2),oV=M0(3),i2=Symbol.for("lit-noChange"),v=Symbol.for("lit-nothing"),Z9=new WeakMap,t2=r2.createTreeWalker(r2,129);function _9(M,e){if(!i0(M)||!M.hasOwnProperty("raw"))throw Error("invalid template strings array");return v9!==void 0?v9.createHTML(e):e}var qC=(M,e)=>{let t=M.length-1,i=[],o,n=e===2?"<svg>":e===3?"<math>":"",d=C5;for(let l=0;l<t;l++){let m=M[l],x,Z,S=-1,w=0;for(;w<m.length&&(d.lastIndex=w,Z=d.exec(m),Z!==null);)w=d.lastIndex,d===C5?Z[1]==="!--"?d=c9:Z[1]!==void 0?d=u9:Z[2]!==void 0?(g9.test(Z[2])&&(o=RegExp("</"+Z[2],"g")),d=e2):Z[3]!==void 0&&(d=e2):d===e2?Z[0]===">"?(d=o??C5,S=-1):Z[1]===void 0?S=-2:(S=d.lastIndex-Z[2].length,x=Z[1],d=Z[3]===void 0?e2:Z[3]==='"'?h9:x9):d===h9||d===x9?d=e2:d===c9||d===u9?d=C5:(d=e2,o=void 0);let _=d===e2&&M[l+1].startsWith("/>")?" ":"";n+=d===C5?m+KC:S>=0?(i.push(x),m.slice(0,S)+f9+m.slice(S)+G1+_):m+G1+(S===-2?l:_)}return[_9(M,n+(M[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]},L5=class M{constructor({strings:e,_$litType$:t},i){let o;this.parts=[];let n=0,d=0,l=e.length-1,m=this.parts,[x,Z]=qC(e,t);if(this.el=M.createElement(x,i),t2.currentNode=this.el.content,t===2||t===3){let S=this.el.content.firstChild;S.replaceWith(...S.childNodes)}for(;(o=t2.nextNode())!==null&&m.length<l;){if(o.nodeType===1){if(o.hasAttributes())for(let S of o.getAttributeNames())if(S.endsWith(f9)){let w=Z[d++],_=o.getAttribute(S).split(G1),L1=/([.?@])?(.*)/.exec(w);m.push({type:1,index:n,name:L1[2],strings:_,ctor:L1[1]==="."?V0:L1[1]==="?"?L0:L1[1]==="@"?e0:Z2}),o.removeAttribute(S)}else S.startsWith(G1)&&(m.push({type:6,index:n}),o.removeAttribute(S));if(g9.test(o.tagName)){let S=o.textContent.split(G1),w=S.length-1;if(w>0){o.textContent=Q5?Q5.emptyScript:"";for(let _=0;_<w;_++)o.append(S[_],H5()),t2.nextNode(),m.push({type:2,index:++n});o.append(S[w],H5())}}}else if(o.nodeType===8)if(o.data===S9)m.push({type:2,index:n});else{let S=-1;for(;(S=o.data.indexOf(G1,S+1))!==-1;)m.push({type:7,index:n}),S+=G1.length-1}n++}}static createElement(e,t){let i=r2.createElement("template");return i.innerHTML=e,i}};function h2(M,e,t=M,i){if(e===i2)return e;let o=i!==void 0?t._$Co?.[i]:t._$Cl,n=V5(e)?void 0:e._$litDirective$;return o?.constructor!==n&&(o?._$AO?.(!1),n===void 0?o=void 0:(o=new n(M),o._$AT(M,t,i)),i!==void 0?(t._$Co??=[])[i]=o:t._$Cl=o),o!==void 0&&(e=h2(M,o._$AS(M,e.values),o,i)),e}var H0=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:i}=this._$AD,o=(e?.creationScope??r2).importNode(t,!0);t2.currentNode=o;let n=t2.nextNode(),d=0,l=0,m=i[0];for(;m!==void 0;){if(d===m.index){let x;m.type===2?x=new e5(n,n.nextSibling,this,e):m.type===1?x=new m.ctor(n,m.name,m.strings,this,e):m.type===6&&(x=new t0(n,this,e)),this._$AV.push(x),m=i[++l]}d!==m?.index&&(n=t2.nextNode(),d++)}return t2.currentNode=r2,o}p(e){let t=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}},e5=class M{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,o){this.type=2,this._$AH=v,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=h2(this,e,t),V5(e)?e===v||e==null||e===""?(this._$AH!==v&&this._$AR(),this._$AH=v):e!==this._$AH&&e!==i2&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):jC(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==v&&V5(this._$AH)?this._$AA.nextSibling.data=e:this.T(r2.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:i}=e,o=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=L5.createElement(_9(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===o)this._$AH.p(t);else{let n=new H0(o,this),d=n.u(this.options);n.p(t),this.T(d),this._$AH=n}}_$AC(e){let t=Z9.get(e.strings);return t===void 0&&Z9.set(e.strings,t=new L5(e)),t}k(e){i0(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,i,o=0;for(let n of e)o===t.length?t.push(i=new M(this.O(H5()),this.O(H5()),this,this.options)):i=t[o],i._$AI(n),o++;o<t.length&&(this._$AR(i&&i._$AB.nextSibling,o),t.length=o)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let i=m9(e).nextSibling;m9(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},Z2=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,o,n){this.type=1,this._$AH=v,this._$AN=void 0,this.element=e,this.name=t,this._$AM=o,this.options=n,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=v}_$AI(e,t=this,i,o){let n=this.strings,d=!1;if(n===void 0)e=h2(this,e,t,0),d=!V5(e)||e!==this._$AH&&e!==i2,d&&(this._$AH=e);else{let l=e,m,x;for(e=n[0],m=0;m<n.length-1;m++)x=h2(this,l[i+m],t,m),x===i2&&(x=this._$AH[m]),d||=!V5(x)||x!==this._$AH[m],x===v?e=v:e!==v&&(e+=(x??"")+n[m+1]),this._$AH[m]=x}d&&!o&&this.j(e)}j(e){e===v?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},V0=class extends Z2{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===v?void 0:e}},L0=class extends Z2{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==v)}},e0=class extends Z2{constructor(e,t,i,o,n){super(e,t,i,o,n),this.type=5}_$AI(e,t=this){if((e=h2(this,e,t,0)??v)===i2)return;let i=this._$AH,o=e===v&&i!==v||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,n=e!==v&&(i===v||o);o&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},t0=class{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){h2(this,e)}};var YC=r0.litHtmlPolyfillSupport;YC?.(L5,e5),(r0.litHtmlVersions??=[]).push("3.3.3");var y9=(M,e,t)=>{let i=t?.renderBefore??e,o=i._$litPart$;if(o===void 0){let n=t?.renderBefore??null;i._$litPart$=o=new e5(e.insertBefore(H5(),n),n,void 0,t??{})}return o._$AI(M),o};var o0=globalThis,R=class extends F1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=y9(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return i2}};R._$litElement$=!0,R.finalized=!0,o0.litElementHydrateSupport?.({LitElement:R});var JC=o0.litElementPolyfillSupport;JC?.({LitElement:R});(o0.litElementVersions??=[]).push("4.2.2");var b9="data:font/woff2;base64,d09GMgABAAAAADrsABEAAAAAkvQAADqNAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGhYbDBwYBmAAggQIZAmWcBEICoH0AIHYAguDIAABNgIkA4Y8BCAFhQ4Hg10MgREbLYI1bJvWD4PzIH4HyxPOSISwcQACanYeGagniu1D5P//npyMIZBnm2pmnSxMZoeRyUFG9UgaHXO5MDHuKuxCN3L5Se53rjNfMhdKma2HEw8FksbFJav7vBzIDM7PKOlS8TSefFq7dcwuZurlCxuP+g9xGmzl97O+0UUFqshhC8OG+XPLV1htWKYbFXwsAr6wrRZcHyXWFNEjfuQMbBv5k5y8RNQaZM/sE4ALESksD5LQEpSP+4owkQgOiFT+fp7f5qNivAf3PMTGIASTBxaCAiLKwwTrwcOekbO2ufqb24xF/81a/lpE6v7cfvTSZfzI5e/tRzfpk1e5K+JWIEDF8sWH6Q/LJgbPv3tdW8K+L4Qm6ch/pySfsafEGCxGYTRCT+ORDqZ06itJ6f+0UZHgQfbLfrNcpC1dm1UQAtpKJMXDWIIIj2xnny9JDQpYOSE/e15nOe+zwIQyyygTLJB3WUdoH0EJSZoqXNXcH5ZyT0RLSZaz73Ol3f3oSzNmEjhE5xxjhcAgszZw2lJt/E9bCjS9w2qe8g2kDZBhQzoygn5Qe2e7TumizKirntZAROrdN01quky4JAOwWblcQqnt5iKSNYJhH6FQ77rx6CakfgfOQS7TqHKFqm03L4nXKq1YIgjNaolrxewYKAWbM5QXENXnPh2mph0ZlqbDdKob2iHd2jDAqXf/r3TW9VfRM245azxvHmYTTMSbJ91DPG667Smld29Vlbq6q5TopgmSYwscEOMHEsPIMh6rJbxPwiHBpMCGlAQ4wkTY6MmwMdxSSLd9ezrt+T6H02Wh/7rp7kuabx89hqtJ7kRKA5H8au3NoiZwlsqn4tRyZwJICsv/N9OzywGkQyFPn44ha140f19dAUY2RmbBq82CCANr0v8f5sK1pxOtBYIHcq+pDbOG3dLe+yQUjC3ZSpcQLEA2rhje5lQv553DSuYqnN7pxpumVbE8uPkZ+TIvudJH68Bybq5ebhCXuF3reNHZDnn2ZeY81sdY25YNfXSwEax9CinZwmI9hkUO1n1YtoyDum5gBWR2frbfW48i6mjNp2uhO22ywy4HHHbcKW9pSlE/7c3e3sIRrcgpD3KdF/JJvhPtrkvq9n9F37otPrAF7UVH0ZlZhScsz72sZz3+v6Ex/Tc9mc5P56ax6eNptJFOdbyFNfz/6v+H/8CF3XbYbouPvGsh0b22Oz0nd+M0qa6E3j/au4HIqbP7/iDXRh0Kq8FZgFSC6Kq+nDcR/KVgzVeoL8K+AYinoaXA+i0iD9epXj8CF3t243iG9DSQaXVnTAd5T7rGWmJLnEuzBoHROxJYS84cGXACfs8U7kfdtfZ5q9fa+xmsWJM24IOdYLlWA+7mO3djRWZbVZ2w6wyWNQaeiAkvfO+CM6RfTwywzegTtVZh5/EKVpWjqhpSUBXiNk7ntDtyoAUKrU5AyZ1AKZ5KvLFWSYmjgFixOMky82hjw5PXFrJkrCL3NvJhEKn2+YshT5otCrcb4o6p9jSIxlvX++EtjFls7EDtK0HNuRoMHFCGLisFRF9bkWVnYuYjh9I7akDNHIe9W2EyyHC5jspkx2Y6mEGt+2DLz1q4wfLCH7LltFKQSC6FRrSSn7qCYmXBw1OzVuy5RqgHuUrVHGRbHAENbOYhFF2DS0yqXDs9fhmsEauztmZFkFntkp94qxyjGAYQd7kmIKB2iFdGyugRimQ6xgDGQcnCrTB58tPMWkakd0aUAlIpjvWDkEXR1PGkhaWcGwlf225Y3z80GDuqUvWTyIidHxqxPYeUesaCmtTB1Gf3iCJZpJWAXKfI8MUonIn068OBW72VRL0UMhzAAis9d1W67DCCgL+As/rjwgkz4KVJInFck6XTJzqFvoxdHgTGxKNFRzxtIUs8Iim9ik/6McLDp3c52erzpznzUh3TyEjNOTrJaJggixnkMIc8FlDAEopYgYc1lLCBMrZaKgOEHf2JKqiKAlQjCeqYQQNz8LGAJpbQwgraWEMHG+hiK9nDO1BGFATdI+MJGuKQDdQNukUvrLL6YBAY+FY3ANApDrgr1YLMVv3naTFWr+jQCxvTigNPWr42T45wKd6YHAMfNDUnrL3kKT5BCsMWbVmK7OW8/TPzRRby2GZmHadAiY6mLcR5/z5ynKF4WjrOmWOkWCAhe4HMzGoCRYsTfuCOupp+XaQjFULXzHpTFF/PLWUezTouQWQplEKZKtPi3GkaCVCmXcJZVo0opLgU4vni4LvFOXu9Gy7YZbBm9g43WFQ/xaUMkXz+mLTPPQouKSJOM2wuH4Exngg5q5PTYIppLBGnmIK97lAlAIWTdrVghIZtMj3oOHuNWAshU2Iiov+KpVaUcuMUziapaqga2SSWN5qhH9hRkdXEkQ6FFikXAlW7q2jER402yHDEX2KvhZoQxDQbT0KBUqzx8cOVQAl6g1K7bPWdK3NV0dgN+kZIAIf3dYjQOSK+9y1opO7M2AF0UeBWsb0XUGqR+zY9F5h1eLadAY74i3O98mNwGcTmnoCrkGqXMlz2lnZTNwoW7JOj6xgDx4PQEKqBO7wgcOXpfDbnjvbB+D/RiT9iAJlZXraUBWM97ljVUpzBoSOAzx0rG2KJx+goL+7M4rlqLIljLLJP/ZHL92o+g8zJWR3XrHOhcPOHbEtQoJ38FKkVzgfk5I3xuTVf7y7opkvwRYaE2GBMCbnIklAbhC2hFzkSZoNyJewiT8LVYL0TniLfhK9B+icgvCsyvo99PsxzB+jrY3HyQN8+ecjnhSx5No0sM6r8UBSFqqhsCRn0KK4wFMBUAEsB7FmEoxCuQngKe318O9P62MjwM11ePmzu+fw9yijrDRr8n6Bx9/1qaL4PeFX1llostBZ+dl96/WmUbD0SbMRrQSrVBSlqPdgzUsjKxfuzx3kkl+eVymjL+g8AXqpfyFfeEcL2APdqznNeroHYVk4JYLzcD8LmXZUSJwVeC2cZaPqMmQbOzJPDYcd3Ub1QCxbnV46Hqq2J5KGaSJUBXRtf7UsnEgyEJezcYGOONNOeU1yAnnLUS2Gu7mrP9jwSRWJSW7GmUgDvYa841ErU+dUS5gZZl1nu0F45PgCZhyVcjGNdHNYpolQxsiTBSDA+mDJ6g7Hr2jVzK3Otvp+DOaHBU7N6qSg46eChNjG7aB4dlXTEfEJGki5pX7eY+AVqC9KGjm04kAqAj4Fwqd3XpC7iKOBlfSQN5FZbpPiiKQuz1drMAvOETyvS3heLWO6PGKee5gJmRKUzWm5XFC6nbnReIPw1+HatcryYhSqlBpP7BE03VrCNSuJpF605mZMzB77Nixix/pzM4W/TfEymwTSqqirRNOM0fGAPWO5Xs3m81shJsElrTQFLo8AesNwvFHW19tQ+vip8iC9pNlvYZhsn1ko13mGgcOtZr0IkqVfdE6rUkrXZ3rqK+mEgVAE7Y0yNImfnhE2MVQaNTWg3fYwUF0SP7yzjB4eNiANjZUlMMn99Qz+vVL4wQ6LdCYfe/kudhn0WDHorn5sHG9QRUq+0fsBXG5PgXx2hvLI3DvnpZ3KuJO7NWMTcJNA/60q10gYs+gvSGkTPkPaqgMXY7jFk7VKIUqZnieRRFYhNWzKOQ/YbTCc3WerUrSvSBgHB5pE3n3PqvsZ8JyOKlksv4zp9HGijsOV2jv40DGGVFjEJtiaSLg6TEethXOdlP6PGN1i+bggW7MtRH+aiSJ1J9rNM/DGiHCBI4NiLRIcMq1QEw+n38BIKdbIrG+fInpY+NCJ/6sLW7T5PpvmaKM07KqC70vxrYI2gxOKDQKxNNDrb1yWbOOukTSk5Mvjwr4k3+FfH6l9WTyaGkrgidH1RujYdO6Wclzt8ubk4TjWTK7TuEucFB5h8iXkTXwoFUg2H0ZLrYsrQhHi6asSBjvOmgvSAcHBKZLvccO22EOfIj0epbJJe72Qk8GjmMePdsKu7XSzfLoViOXWFjgD1t9UWUMHWPFoYNi6lQCp3IE6jFCdYQ3n3q9d2dcg8XK6PRVyWCcUIPdrCmAVrDD0DLHnpqYnYBlqWwr4upYZQ6TA63jWNiHuVtQx0JhbokNwmvOorAC3i6i6EYRiTbdDGsjRBxTAKYQMV8GGLfjpMFI/QvciW4OoXZ32f9cBa5Klzt4CQy005hoyEFnWN1EaVP4RJp+es9yqGErZKuToPD/0OkbFOOOoJyt3vGJAFTdhPpr63A9gndeuWFGuiqYgZIQJiC1csiJRacSf46z5UOrRwTrkODT4snQXL8ALBXhkPxHsS4mSQ4t0d2ZfZQPIcpydz8V7y0q5xlzoD5JHWDi2ECG65+Ad2IBqpm1NO3ZMPqy3oNnSdL5IJE9SDQ27IuEcCRLtEk8yF/KZO9xifohJngN7ie5dw0kZHgeFYR3Cly+zAa9LrN9jCKAblYQn9tc48A/dV2VHYiDiXvJ8jJe47XQilJjxODt9huyjJxmTavL0Tsgp1fltMJM1h4BeNFHUJpPSPTzLptjVpnyaTFHT7ov3LMZmJYeXnF2xfXGXBm5HDk6Yxq4qTfVdMCVpvhPuZ44X9Ltp616AN+WkrcpvddMiPpxRMhqtOQuPUtrZ4dISm17/izk25hFcZwCPCLLec/4QlOr47v+yNzTyMBmOcRStb9mS8ouvuOffl1tV5cu73+JLPjzatG1oaLP0KbGh1v0xrgcCnSpYEA/yQ35+FY8YtH/QsY/BiElHgolaHYQI80w5fStpx/pAJzisiciDTiKToP1Z36146uBFwxnZkDT5f2vVmVBZ4ZmnZQ+gC5wyzo04L7z6tsEygNs6tL4WGsYI7IFAS0X6HstYaAx+jrpQTW/mYZSuJ+PSYwFm67cQ99K3eYVTtO5P2mCUuKX6a4tdt5Ty7v0/UIelTtMhM89GiYVu4RdjXoR1UB4SbBttEQLLe5jsfdVmm4ZmeM9pAaholchFNimi0/1Wq30L5pU7dnkqYbbdZv5AO0dNhLuBOcjTavv5wDAC/95KfN8eutZXdHafSmBlkZBZTaV41s3F5i4OxMdlQpdRflxR5fW1W8ZdK39pK+3ZSWAbHgiD9ignZPX7VElgwVoQ6/F0vfXU0bWZ8KumCt4YM+TH4HtQacyzBRSVkjaTPqJCsr0FAOX71xJK3PjSwFSYxF8kP40sJgkxokGYWOdCKkmIZUXEkiemygkXTFrn5u6M613m4ubzEgbhNUVOamC//83acgUMXK/As/bKh+hpsMya9FM+VWEFnjb5p2IcwtGyItFvpX+vRGRWjDBxbBymOcFrUuXp47QTnhgF1NO1SOzKj2acjBQMKj9lQ9SPdieYs1v2gI8WrSgOq7DCuLCQlXJ7VPvWgPJImadqOPCDVbv96KInSerVE5C69mgAq6WmCpRWGZ/y625ut7BEsahPUg40kDxMxwO0oi4aou7se9xBOhoepk/shApxa2LWjr0iCOiYcO4paoQYCfoL3KES++FCRoVL9gALN+tgfSzW+IECDhUoO+MBLSKwcMk2UImjVZjkPUbj6IcDf2xioihYWrctbsITJiFF3mVxNW85iloB8nR7ZtytS3lQlEi6Avj/y4dUC5kLVYbnTHl30Cill8KRuSCik+IShjFUrmw850ZnMAhRlqddeJVA9KJZcfCQuy6uSVjIL0L5bc4k1ZcCjSKuPXAJNK1suud09Y0sB8mVPc13nPB+h99Arc4kZsB2nFZFZcwlbtpbPvborj08tYx4mnNqPsmNJ27QUspAgGrqGOCUfKtBRY0giK2HVVZ55zbtT/5Vznf1ZWxkuIu0ZAtqTlCYdEy84VYxT/XgIvImZjlgPUPTChyBO5n9ai/6P/b8mc9ZsVa20sDoFUAF0VnIOqTmBCBI9zlkzZwLEIGIGQjEgK9/tgYTEMUByCIbjsBLjlpbHDiFrHgOIAWoTvy7PjtQmW5GCJBArW7pdqkHEK5CONqOR5KsiVGLyCQok4hfUWiGEFxvrw+LGtnF/2vyrJAC0f7o1zxQESIHAt6TYUFymVKqMEzKcCwxFaspqNfnbAJjVNnejpX4AASQQXuNoiyuUpMR4Md05z5if/HafuNOwM+pfr7DRcGPYmTAv2ZkwY/hoqiK0Y7J5SkdoxxTz5AfR/oWjYWlCtjLSuOLNESaT10pn5gfz2q88FVxu44zpmeBUXVFyIzUtff2GoxkuNjM9nJpDWXIpS1x8dtzh1GCqIJcKrPpCiiIQCUSkLZ9XZAuO3Z+U9hMBMkQcPvtQ4ueaDIsr/DMdVadxxIUNXIgCLtqgE1zJcVEEJK5PDFA6AxJywCWriLGttG2PncVGHCGSJZSsQi5kJGlxJOmCAGEa6NvngoJ2NwBCIYAg/UD3N5fPaZfl4svk5Tusrv8nzm8a7t4yo3m+w3Xmw/JZTccmbZk9U7jCwt5w+XzOhujLmf5rnDrqcpcFR1cOEYQIiKE1PEJC8NYMEyAiiOHh8tTECxfk+T4KL89wx9FDhOKRv5Poa7fSV0NIaJgJfgtmXj8sr+ZIfuWfY4tHK1CU54Q71VbBTUMhzdgYurDoyNljqDVZLeZSDwX0lVaq1OyYXlL0VwRxdEraX3gUQAMACRA+LT0gYHlJ+jsfD/topDa7nrZFEkAiIgpmkf9SMdJ64dw6TKbwA5C1x3ZAxN2qZJstyaDYSFQLhJiyCiZtpi0uCCjwLjdUyQiWleE2msow9EMkm/JlZLWNLn6wyH80CsEkXx8ff8+WF5t7fYy+PvuyAUkJyJ4Eap/K7Kh3kQJAA5BDQAQQvKvitExTdhY102yxUIWU1WIWip98CFNktDHtyg2WKwYLzTgY+sN9zA5DJWU3eak8BiBDcIJm6ndSlrxYhRn3Z9JCJa/jugIHCAfIBojizb0QnCu+aXDQtM5OO2i7ji4SOWhGTZuTpdXM4QnNlCXbpC+hgilBuYayZFHNlK1RVPxDBZXpTOGJqAtJHx5kaEsRU2bfnvRJQI5ymmZqdpqsFqraFf5KykIVkH84009Mh9D0km8GGlAYBaXlrHcs6JsnUuJcanPqxLM8Gc+1qcfNM5SvjOjqxpxq5RFCgtdK1AY4buKQANzYzLNS5jpXfqinWwC31Ld9NnViavM5N68FPR+R0yQJQBSAKLz5n35rmI/NLqFtUgASgcwMRII6v+wECU+1NV/F/Jt0pLF//qQt7SsX136aVWynnuqysnThXgN8gt2Xp8/KMdFUjjV1GCAWB1dH6Z3EfxLP2DrayzeWT2m3HwXkDVrJBzhOq2scZ/L3tUwc0p+s1xOZxE5XFM8hFaueL/X0O9T1xZeOXPmhfrPdZrSVvYdj13EsfJ3DprLZNuL411gm0wDwM4056uKigMKyuHRSO56DoWCGjRC7l9S+jDV4V8HQDQ6SKmqgGcU5M5aT1H5o2O48B9uOY89mZmwDwGv7Sb2GiOFkh4HkMaQArxb2JYaPH8E4XMWvEglLyGZVanh+lpuXwt+Co1ooEi2GICOtF8JE6Uq2RkdWdQ0g2SYfevtsN1ssKTiBrHbH8L9WuAOcqwKtHivf0Em3o3p19pAIPTRbLaZa6qX94tsqYuhCmrkL0SjvWbFL7aN7yuWeiZ6jn3AeMPu8I326zkhLWo5D5HvGZmNGYfh/SchAzO8pOAvyCb3Y6xaWcWOQbuMitjcg+dqlAAvftNF1WeoXt/hU30iu2usx+x7As07G2cC/lwy/b6iXtKjnesVZw3ShRKYLPExSKX6Skmj39UNswbGrgMnX0/Ymhl6Pm7CxuMeINuOfj+R3ZUxLCXgM76ap6bmHzdMSHckoFz6l8mamVKPK/Jc95flKL9Kzq/1ZH479CJhu2G4vZuzDOPZyajP6RdyPLygpdhSXSTKn+fjX+FEmXSyJov2/f/lhBhBIgQh+abGtuDIiPo1/LYOb6T1qJUkqz2qawpko5hcSQI7hiwiQAtG6HXURjslBurmHBPSQLdFOpXzQl3uXKarQz5e2VJyB9PvrFLxYRA5I2AMSEsURiv11+tC/LUDOrSd5iQSqDXNbEC5HOiRfFO5WI1NAIk8xr45EFiB7/Nm9/mR0eYJ7pmxv6pZQlcM9jlc+/xW791UXnP6i3CrZY1RluqsgdwWHvZzTEskjAR6N9IQxbhpO+QqF63KFnpvkOWe05xHIRqR8RvUbWwwQAVANEMObRd5nxwGKIGAmCK/XLAL4CmCHgD+9FcebcNwKIECylJ5obtuVs4LLlZ5R3LY71fkCrV3QyAxIM1EyoMpBjRMjvFbOfd7rk+DTq3Rd6RXB7Zp08xmjK7Su3gHAB9hOSviNXsydaW9Uqd300JJU1yVwSRCgGDedthsAD4eyGWD3Ba0PwPBlRcwFpiiJfBs7bFhhY8YZm5Z8Gy3CMmM3tYSHlkUTk8UdP9n8DqhaY2UIVqGEVQGPXIwnfTEI3bSmnGvalmHSWvvYP+RLYtOW9Zn6VP6W1D9Av0K36QomQQ82Mz+XgEAc0zP01wBSFMq7juMWO22i7RY86fz/DgLJgHBg2DYg5ADbMFzb/cZaHJNlUDnpkngwSkDkX6QEU7kKNLSET7Et/rDI232cABkQ+2i7hT0QvP4Nhi+lmSMMrSmdyfNIAJbRDxQ4VOb7tEWOnIbYrIIKGGOhwlWgxIdHTJrlwmuJ7GuRQ3/Sr7ziCY67+jtlzSPr/o/zyDSvfsT+8FWiw0PptXztr8Uly++VXf6/a7rdVTn/UBXM49r6dg9bZQ5x+h8mSVgocevFpLO8YJUySkuTIfvDzApSZpc8399otcFM2y/Z6W0rOXdVSrQTT1xnyv6mbWObdJY+9gkou6i1MRes5TLyT+VvjS3v+RrT61ErnFsmx5ocQ3Sjk+xP4ombsQj24NywcAQyd/uERPKVMgeinx8ECEWw3ZrspQqdGis9rpy1cPPJKQxLLd6eUfOnJsRLjckzIpgRta6Tahyzj7lJO8ZpTiAymzmYyOYIPxIxye9NQ7FyDxnMKUoqAyndl2Tw/0pETt/qOm2rHilBv/K+gjBByor7+tBHeiDnPiBRPCInDLvVD+vVCtDXoCorHl30Qcp9t9y1cjkZXazhdS19teDnLkKDuqpOs8tOt4Lac2PPT8tfL+clc7rqz7OXVHlk6wa5idyOgNT+XNdgrmX1p3qIQfp569mYCRIpPK0DN/3p3NIE5MXf8Hom+2cgQgHiCRDzF/3Wzn5+YurphPBhjytAIICL7AS5wNqzMn8BeULmcjLDdfbALEoznKZpzLMG1PNHPV8gUlFg+77fZpkvAxWejUeVflGdv7LHOv8L6b+ePNu3LzjxmAuHG0JkWXO6Q7THXXCukMi0ylf8FoPQDALFAMxE8cZAjlrusaCybDukB8R7lUgRWARpOXmmcdM2WpqAASRFyJHhqyC5xlzkGqce22pFE5fqdAjEgNam8KPjXkeDFycBIUaQtDNHEcakJRQ42HyZ2GiF3bajH5CYgP55oTZU4EsCDG8hCD+C2BQYktpHgD9BNPdi5aDFylcksFcmlOPJRGsP1kQQ/kD0ClMDN7Ufc8sw5PZ1PgMIBtiW9h1VFuaRIW/c8mDmhLTk/6/UcKXlp70hZ+Kd5CtDIFPDr/aq35OcRmVuOl/vQ1N68N2Ft6/Gq2bXQmVKTh2gKED1AFFoBzKPgvcH/H5Z5cvBRTiHF/2fHOT/Ra/Zk15ruqBjmmRax5bt6QIuhheXtJcUZ1sK9Tozpe/SV0OnI0rDocyD78wTY311S+feIgRwq2fV9XmIuccmN39ajg1xYqhz7k0edM7mbP/kbff4vT5cF87zDCKY5e8jpFeSwaIZg+0Ejml2itQIuaOi+ozslqyM+sysluyDoknKesV05TSFBsox6oZ9ar8A8Ad4TkvisTcxsbFVytgYv+2+VX47Jnme8jTyT3oi/k6+0XMXPyp6cCizbiGGqi+Q2NXDx/ZwVRGXM25oJUBIEJn4TEDsu6M6d7WKaZzJFaHypLoWwZ1QBPFJxmR94YwFzwjUWGHvKw7DZ3GwOFAsf6fC882A+9J/uiI3FQw2IUKAkH9QGc+ZnxvM44+MtCbuLbswR+zRZ1s29xYIiFtKs22+oGAQeZBrFu/mMgvb09g/Kb8PRathE1VL+FE2BNiKLJvEX8up+TpGMDYEL3bXEWVDuDiWsbtp3r0m3uvbG9fiYuh6ccog1AT0+6dlTIKrFYySCcclaGJKcxNIUJOheaKkt7VZ10Y0luvvBOaD4YLg/oDvFkwKSrKGczBfjBMYvFqwPie3Z8MIkh+5cPBCHaBoLqoHbjTaiQ6358f+J60PPC5MM0WmpQlFEmGkKDSfGxHtFx2OtkNYcAP6jhYY4nlzDHVdRC0CKaBXG/sS41wlLJW4Clflqys/e1oE/dctq8ujHzjYRxjr+L5CZlMKRtgWI0q1Ww0EV7vwc0KG3TPSpaqH9mTjqXWo08fqnPYMfr/Jqms5YujSXGf3yybIURxjoXi4klEwagWDoRZJoCllu2P7tfO7VYSQgvjhdjdhSKUtGhNzuAU31LIr21I2ZUVwXEx6dzXFcGdyxVxP3Y397Tc5bpuE+CaOeCFLGYVmULEXaSxDDXcRb6s1D3kBw+cAhCCYg+NXsZOGOgHwcFwGKARAhmOcMpSp7aaGn0fUZu7vDtLMw31e9VLd6jkjxZebHT4mEULjRt59SHRPLZaW6p1u0ru58dyZ3Ovmms4GMzrvCEfTgrvYKFRc2/d+j29QlvfFTUEaPpH6WA8f/MXaxpLEMzhqvbFsXx0RlbRhqa2tJ09MX3uiRavXunbH9BM7tWHsbLH1u4r2yzm1fvqOnW4//QY3tmmWeVH70mM3ty0L2SNBdAdnZTS1r9/249blwo2OUKN7u1rdRPN2qapf0tXEysfKmME2GapBoQ6h1NHmNnEHPfFjADHVSJncdxWDf22rEmxwqRtktc1l1G0Wx79s0rtlUJbxIrawXphqyYk1J89X0fZchq7Cse8x7nlF4hbY3TaM01y1i0JxHrKZg7VCkltVVNR/USq7rSBH3u9WPBDtIWooq9WsKcoWNpJGuc6MZ1N07rUh5NgYdVRutAJJ0Mv1Fu5QGRIeslpfJi7L0I4OVXM4oqFHjgI2NejHqwJRYfs7+k1aP1gW5r5jC4L6A76bPylIY4ngYO78/dzvU7VUo18dlFRlwHWJnMGcOuBqTnDVyA+3X0/M7saWn4NoagfrPnu11FfoS6zBvSkJjYnJBrExOVFrFBtm7zsbzdDn88YpfuMQvq2NMeXlmrwpS455tYdHlL1oY0xOW1/65rewvjKGd9cC/jilXN5vTTE9Accv4vKGcgxf5GD4Doeq3FI5UoJTpOOnLWFbUsFgD0EIPEwefsHZECobZs9IlqB075nJ14u5Tcy4prZoLqdufVF+NXmy0bzl8lo6Ct5UrB8oCqQwO0pLw7Vy9OR45Y7qRHQ1WV36EW/XNGWB70ZvHdUyyj14N8v+64P4Rj9Wl63EMrgEjNQye0s39EDe6UiC88Vk6v+bJYQt28aWvV/dVm4ZWvRixtqS3MyCkZuVJ3Zn5lXmf9b4YtaiCmtj57JMj4ayYlXU11EtTFEKLV+5LIyDucxxHj54jPzINzTCMFPwujKQXoyvtdvHkDz0Uwcvmx4zqneziuvW4jQKtC2O8LB9hv6GmLuQ0yFtMOAZXEa3erbPnYik/vZQUsFMtxOe2mAkQIAIIyABfLEk+RpdXOW5pvGRc78M3eC5Y/GptWt/owWnHtTouW7tb4Yq6MyTJ7+nUPTPYaNPniI9VRTnqc87h+ann9DYQ3qsEq5jmWAUak9l+kzkGBDDdk7ocXDZ86PqdkbA70kfUvZddzy0bIZkH9m/GnQ0c4GhdbNQ9j/tSEsipvGIfKmQXzWNpS+1XctD332zx7gpB7kqILJNeGX2T5/LGxWIfJZJV12quuR7hnGIGyarZT3q4WDPJqfn+4qEkDyLSstxVAodZgrHmEsQAhzTMfRXEXyKXxRLjYFGC28cx3MZOo1mcvEHFyhuBRXo19jY+tDgCVwedOxQeuA5DnyVWOSTpB4kVWJISVkWxvHw9ZfZwepS34F0rGC1qCI8EkAAsE0Kw1WCSp8u6f6JHyb5/CL6tE3lXj1UNHjNnprsd0NcEebB4V7hPGU08po3VUuCC6rg+2PCPTjDyNFa7rcB/ZBoiCUHpGge06sGMmJ+8xgx718OXyI/UPawhnvvGnx+SpNUGr3Q7W7+Cz+l2/UL7uHZPh0u8FGvdHoEZLHW+ucV7XBLfkc2JbBWytnRVo9JbnfbIvDI4CwL7B9FQR6R5rPVewU6Y/Vv29TTSY46Y08Un6bXZIA9buRvo5U2m2PpdWdpxp5BO5NK2ubfxgyg374JT3tCcewhjvlieMAPjMTbItz9ZmsU22X/uewv5+LbZ6lOfOPLY2WKf3rnB1tmvHjAsjFOegV6rJq76jLR+mm5tn+NwJbFogTMYV2iexPNmreJ1bfrDeR+cPcDjtWB5cjsSUB7pWB1R3tpM2JuO+kyNY72UmHl2vZKM5xv84csw7maPwRhVe+Th9W+fPkW+aMvIdA3Bgh9+Rr5lX6CcZ06LdmGkVOb4krPoLByQEPetc/lDR9fn4EAXx6rE0x5jphBBX01shadWdnF2BTjmb1TJ5PzvK8wCgczTtsb6KTVfyv2qd9s7/QflhdMGuhf5IU+PnCFrRnMbXFYHRyNOEzTMyyP9YxsoJ8Qhj4AbTIvdYTiyC8caBH9RihXgxOKVY/19QHslIiVY9t70maW84xEcwPWGC7BMq6Y4lBi4D8KB7y8MsDBL7m8VrQhEEELIDYQDD/DTCtU4xXOt3Xeq5tFA4kRBuIi1Q3gyiGH9kP0CmmZy2UuJBwdMq8WfcTtxY5oJwp0khCNqULmsi3C4TBQ4T5qePjEOPw8P+/XbVvINHRNmWdJ6LuWoauS4HaVjgN88Dqm698rhLjc/kN+39Anyoj8B931Xet3qJvLdhcQ8QkLod43TBerJoKpEbk6kKOEHt3/g73m2X0o+OF+xFsaAi7O34/LMg1NVaRx6JiqxNvpuGZ/EQF8iT5HAa2ozUE9QcJ7F/dcrafMgYC2RltmYw/3r0MXeIoEODu5/rD/w2LqLsOlSL02aC1dchWX0YjpwgXcn4andwzDBZGWYTsMVMYNBQPdNmT6CveBNoBW60iPR+aMsLvOY98WaeTbhiydDvaBCRi14494DkirEvdGJsrENnEDEYx6IwBshVmT0fK6xNsFDzxrFi8gGFTyDaDpnDRIuCSvt3iNtZMwMS3+UR8PM6hrRSt7AicF2qCKFRHzFc7SZE6jo7pdNIMI8Cnwt0rcmeegrhctXbEYDy/dkXhvqRH9MJ9hIJfiQMZZjf4IdiGicyhgzNkUgrMkd2Lczx5ZlfPSs7OSuzBPoTZhz9ceoEUUkrIdAjFQyyErsfVx5vVCrgd1q+htB2sUUk3jV/AFUVmRuwGogN7IofpkCCbHZDmfu7pIQl0RnBbYhd1JUO0CE/hYIgVJEewEOKTNdXLSgDu2oSmiVXbPyk1gDVC9pYC4JwAKlDuyoOoU3ghyvIMZE3aVXqY6WsikX+VJ4BqqLLpdGsYwpmK/KxQgSG5wJ14qSSpadXfCiueYmsz4xx8Sljo6ohWLaSLXTK7bpSMJSX3lnvUhkLhoG2kAG3PMWB9LfTWRxCpa2no9ncyanTkcMQJp47hBCBci6NP5N6BwxUQW1blCp4S8onyOiXMJkQUjTOEVVHzL+SrO1/6dtOgzjm+0p+bdVyIzPZW0vibZz5FTS5ztyB0it3D5NnYoTTxlO9+u0xbkTsjsJaP/9lf/webfSLJx8fagk9vTFm1VDP7vssFhwttmEUZVaEMB9RRV2NhA445HJ+1R96bDhLqnADqiLXUBl2ef50aGtsziwDYV0S7swd4W4c0NTCzIBQ4OYe9d0Ak9klldlqy5JgUpv9rDBKubegBbdEO0ove1m++IjypsvF0kC1PsCLdwwQF9UHWPKBuL+5FvjTmCXehAZ7zP0uKRzjf2toIhC53QRUxZiYd5uNKxXzSC3SlfCR/8VQRQZ0dEAvBnTRnKnn6AZGnyyTcI0jM2No7Wu/aKV80QhtHSQ8pTwSwOzLUUKcJkHK03RprdPwB+CdsFwLgncSeRMFfirUQBCvZMa3uuxogRWbLO5nCnMvMpor8CFebkvoELsKWUJBKQWLqOI4XhgoSwuLsI9e9w+rYq7nDDaMc+fNNi2BokUgMblV6gcd0dH8n4F4piBfS0z6wGKNlaaIQSb654tO1EmI9qQSuNStPpQYX0QV99iqYicX76L1zqriDc0JljaHAi+gwzlVWseIBm7JVBaRmFcYXDHSLzYKZ+QW8HncI9Us+HbUdkecSGG9H6jkxbV0DQFGpykLMXqw5CCr9yjaG3jkqXCFbR1aQKSnCV+SlRSIXUfJ5cYPByTJKSrUisQR3Xv7yyhsYJ65riBzM3ykJWcVp3ND14k/OVLG+ZDWRO8M4O3MplhRU5IEb3ZAfFcxtOAY01yS7EgS38MDgSemcUtiWJCntmdjKeMqyEq2MLjSha35bQDAC7sYhpmoTVpCHtHTMNk8XRck30fTm7ZV4W0VgP4pM8D84blZDEcTxl0pO3enssOW85UiM3uR+vRkQ5wrjdPAk7SwrxECsPr2Hm8jxLEC2tsovF7W7hF4+aIhQjOUOZziwnFOiOjSgB6TR+LSZMw/Gspg/9EDvzpJlxJ8EDcezl7sgHZxeaqTpipCKZrhCkqsLc1CT4Vxmq6LalNahZTadhLYMezDyOu0VpcMAcdwY++AMydZerZCVC4bo6OEjss5yadiWkyg3HzagYnqUGesBZSOLkN5LEzufkdaWMHYaCF/fK0lg8zlWPduXNjmcJZMyzO11QYg7zZgcMS1OTAdt2rr4k8EiyKAcbWCH1i6dawSmOZ1V9U7gL3Nj4jiZNrBqjH+Dds6+D2tRE152EmE3OEfjzMkAgJ9bt+EDD2KO2dr6OukkzugrDjF1/So58GtXLEJGWb9CR2WI4LQfa4iY0redvf8UHG+qDqFOqfVkQ5OaKzNFD74gniTp73VuqA9opD9cEEIQVBKwXXs6hNi1k/wVdxmt7osrdySKC4kA/cPi8zw9zVFbMmsleurJgZVaCLTnVMcOWuNEYOsxmqNjSLRTMVy2JX9lNq1B1WD73ObngyQM2A0LhG/dSlGUAQZHUaJ1k1qZSr1UXullLU88pyFSa3DKYTr2Be85saZgoW2nSNTat0MRTO7aBQnZ1OBWi8WcIrqFrsbyIL3WaNfGWCwunl10k3Ypeh7oRV85yFsGkCTNDu+wfI0VkRGgVeNn6TK5aghCNJYuz4waDH27pW2oCOnnQkupko8ghHT3ofZ30PVQtWsUOcTpot4ieDmva3RyvYyA/ihjdU9oW87kv4UxL9DIy/rtwj1FCF3P/5DAZhIztjSa3Ewv1TMalUkIiTpBQsebiKk/jYHZmJ8MsYXkouXjh5A44Ja7iVaY3AGOxB1LmJvkppv63LL0j+lyBCY/DzC22fV9KfLb6jwaFSPkJqtrq0FpedPMzbTK7FdONM/To7qkNfJeXDE2n/T7ZUntbmur9WL5bfTfpK9IQQpZ1mTl1u/6t5zmuz7REgoRWhcbv3PlA5gn+H4Aw+juHPLJle4OqgeUk1zBrpNoPHp2c85Jwy73PyJamfRuHGMu5vff3MgubuAlc2zJU3nZBs865KOqWcVrP1Xs0kaJcdUvZjwfoHEhOMLyC/46ph7FPCFQLZZRItoSzZCTnvE1DQme9kXUaK15Sy+QdfEI5m/7f3AT6gRIghaKf4d5IEF8eecQk8iQW78LBHLyoTITnsX/7yz/Y0BA54P8k6KDqEyjDT1OfbuLPHq1wBifObuNvqYxRsHSFt8tRxMVn1Xd7FR0i9YR836zd7VRHteNlUp5frt8VepJhZVwA6EwDjm9ISGW8L1ZCrdmpsdfhJ4HvPvPSGmrJIXR8DKSfT/gGjOdMheJqR+/Cx6JdCxTsjFoQ+IaCssr3BU1oBMpxMyqgV2VpHLiWWugFJ5EEF69T3b9iu7hwkHcqNqgfBC28x8LKvnuPqoHmiglz/BhjZ5unZCQ7XtLFc01NHjmHctRw7e61+2dsQjJfQtEHDe2t3ss+zkjxcYe+rjjVtVqnhQXEJOi96XSEHNE2G3VTGwjDKGeUkiMJDJNz24DOPpze6w1VKDy2T+OjfbvngZ8sDKKZbzYNOlq9EwDsUe8y6ACD88Mm50lT8b66RyzAUz9gKtrmQlUyYKpfsX0p0+6rReKecfzYlmmo+Ze5jjVszRn7ufLClxRjBdTEfCWuBVUVLN2prGGTBNOvx04wwX3zxVeH2rKBzo0K1bt7h9GvlElL6JZVCARr5RZ0q802DmbNxxHp1+M2fcO79MQV2gqmU7l1PWz9dL7aGqC8aqTUK455OA/MypaFFEFXQ9fBcISZAMeC1t5z5CxSWDZaoxJ0WXRBLNPSF0FbSaWxeTNFmPxgmJB2eCQFUxciUULRoKGlW8RangO4X2lypuoVr1d0fWtBhaHSW4bBdrVO/FFXGiZ+ps8v+Mijr6CQ5Koj0UkLSa3PdSO0SqeEI2ZEHMVHsD0bmOoiu3KrJ5RHnhsXqkoF8xnLMKZtgah2PQSmziIc4qFO8rayM2u0ElbVuRMNjZk0fwRjhJMhS67r8BpfTZn0Wa+RVCMxtzGh3Z1Tije/e1KTxtrZvcTQZqQgidRJkYjov3NS0jDf9fnhJw4EScC+2Rbk8BTcD1q8XiSy2AFgKVGSAEbPOikn9I18x1D5Ntp33CILw4OKnnhOVDjQkb2BX51sXXlghr5MGnm22undHc/Q2ELIX1613K8WENNolxUHHksMg05pdBnb8q6YKJHBZgl6iQKXPlXP1Hgf/lyjJeFXhyDpBOdAZ2ZjTkmL6yu3sqUJp/ZdrMCVL4sMqIsrPOumYGBNBwQK1ls1C1iEehFCRjVqr4CTaWmy7mhlWw6uej3K+ZoPpF8eIrPp79s5U6G4vV8TzsJLC7XAXBC7LKM3Me+AYytzc2glu39TtdTLt9qbBau+Lwha0U7kJTY5ezpvDyC2/Rk28JHWTL49ed4wtiPZsi2PFDnfrOOmYChd8nTuCWLGeuH8mA/ShG1XW53ThUvo3zKfFdqi5kRsduY8YCpQ/zeKMdbBPNpBBRWV21nFjyWV1LcgRr79X5axr3LBADMZt3Is4pZIMTkX0BMY7LJ+w0DDqi3grVjLn6p5KVdWnlk3PxikhSzzYuTSZ+bUvaKXVlmbMqiwidUT4W8soM3rFtFuZ83OmQcJTUsSqmdSQeHVdOer0/W1SYhI37xvbhXzX8WyguozK0YIi/YwNb6DjgviQ+SO8/HxXmQD0M+dCkNPgaOJxg37OhRkVmz+OL9bcybPW5PhkbYiw228fezlO2qv9zd8vs0rlgZVLTdnmj9dc9X32JL0Ho8rea9vWYtc+CMehbh1tLsnDAcsZrlKV4T11S5KMpAueXgPLkz84enCUYCFePQxA9JZFeP+stpaqFUoPHrY3+5J/p/eS1xtT99NCKx0o4d1u+s0rB2uvyoXHbYrbNXtLUOPWiFrvR+nv86mTL5tftsGsz5iGnF37qFW1XesAN52FVamxpdQQrXI2qledAUwyDlTYTi06LYUmlkWw9qGZrXSxxL9Kh3y4fETPdmOCySzHEQR26bFFnNf4n6ZX8vrcads2oZ9FCN0zzOYtqByrPBgWRAvPjoHyJKXkHoJCHqT8Ir5mmXT+L5rCeLLbopxdiA/6ueozn1+hesWMyckR+KCK7QqFtE5+1KGyg8x3Dg+iIeM+tPOmQrF9fvwXwkPIrIUTeBWokmI6843VYlO2ivY37BI5pAaaSUMzlmjcZkuLq+xrs7V3o3XCdh2BxIUe1tu4WsKqYH6mumlQfrgU0c3j3ynZLnyAIO2jyMXk38kEkyH5+lF/lVnmxhHsnubbahSjYgLTlVVpGS6SWXsC2IRSTxBvMzk8QfHk7Gt8hUX57Ke9XEEzC8nqZqTUyS8YKpZoyjETYqP2NeNusXQFlM1oclscqp9lGJhH4BD8YlDgnvaZlGlhQs3UevERq401KlMZQ7Y26YnefZNPpZjEqrOZ3L7QhOa91wwP8MPeNL3MqoS+UDKlTKYVns0j67lB8TBE4ruA/7z9r/dxerZshy+Wj3L28Z9GJdw3LJraKkMAjk4cCkg8Sf/JUDqgMP5P3Lpi7V+vb7IKzuiwV+QPBDYFei1b87caPHijjp6yqcZyEJ60Sepmt38gas7QveD00Ln367xs98LvW5pIYm1KMrzU3uNsrzSdzweee64G7xTbtXNhgM6txxV5fL6e8QmKuHu83z9ul83Mo1DW19SI0Kue+wrXsaGYvL/K/MicjPkGjJkZYS4azQP5IlLP5tHrAiWW3Dosc9Ldfab6GYTLTOStkWg39kP3U35soXb3yn3/ZIq3XISneS9omUgbzczNjwYIFTEzxD4DSF0+yY98VQQun885o/vsXjn29F/sfjoEF75K3ozUk9HH5Y5CsK/nBybfWhc/dtF5eS9p96pwwzm0vPrZ+Igll9YU0DdTWLz1gm9Iq6lUpykjYTqecMBuvoxG5sJjYjcyO9S1cOJSSPOQ9apX1IX7M+PI/1Nk6U8C060hKoHeT5NedIaIut25pqU/i6nQYIqk9dgVOVaQ+4j/EUN6EbwDJ2/SSuIoHPm2YIoM5JhwlEXI6sB0xEtM7vwGiU7//AfwQLrbHNe8suv5ImUrnVAm6ou96jTiZWVUvMvbd6gsjLn1+aX1hQiKzulLKe7I3ttmz7PKXIH5vQWJy97EgkofboOUKScV1lOyj7e3csnuwTkO4J8RBwlsXH5OYImR386N9HWn7gsG1yUmwt0aWPoN8w5SpsxaalhiBHTc8L4MBZ3iO8Y4+IkLrK6xkBBz+5wN4MIsp5U7dn03xJof/Baz+pS/lSQcvJKRVXi0PUQpfTXmhosEwmeSv4rJQdP0mqAX9Kp3JmeuS0bsF7T6/xKi2xhSv9DVjEbVh4i5NbZWbkZ80DuwJw9ZLTJZYxEQloYsMgTIqoS4Qh1esRTtLFSmzZrnZ/C0iUkTGOaNKnLJ24erbeE0zJUYxvuqdQxsk3xvzG/Q1oW938zF5kxFw/mo9JJsSl9J9Wi3HHScFjSSmdwnTTT7wpPmmWTBHPRXMdyq86nrkMyZfcpakzW5DE7Lb/CFLNFM9v9ZgNj5vKY5SpUpVmtRlXaNCFZ1KnVZKpWdnUm9zXb54YisRTixGgXa+UrqjNjbLORk+hUwxmd1jKRgpqGVqsqE9VxmfWze4sm1eKAVGYiP5EkXpIpamSlZfin6jQbuWabnhKJME3u2LEiiZBaiKgJTU7E0exQxiKVGDRjUax4ZDJbitZkWw2qb61VB1lFaHp5hoXvniw0szxalFCh2aAT+QNP5j67KDNduw4zPWM2sJhlssYmNrKZgESWtj6ySluTnmbHbBUx58uprdotZval6Jj1fpGa573Cndvy+q1U+CejVSRn96c5/b846jsuG00zjP/vw5edOeaaZ74FFlpksSU88Xnx5sOXH38BBAIFCRZCSERMIpSUTJhwESJFiSZHUlDaa8aVVAKVxEh5YJEkmdbzeyaIEqM06UwoZhkyZcmWI5eFVZ58BQoVodnYMRyKlShVplyFShNUhW2TPvMN+cECKyy1wxI39eq33CLn3LXTR/b4wmf2qlbjXbW+UudzX/rO177xrR/Vu+yCi/Zp8IdVxl1xVaOf/WqxZk0matWizQfaTdKx5JAo/tKfZrqfzPCOmWbpMttxH5prjnm6/eI3J12z3wHX3XEj0kGHHHXMeYcd8YmFdhl1xum4ZX7ve7bdSi+cqW3vjHrMGVcss/+/h96MnC+up3shk/1TSf9Q8Gj/MuTZxXA7AH/qeVXrRDUzuwcFrdzwSPrswdwHvzN0O1gPxrpPVeYmyk37827g+v/mBQVud7k37z4SzvjHg8Bk6m8yV41OfJS5wS1V8+n/LBMB";var O9="data:font/woff2;base64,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";var w9="data:font/woff2;base64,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";var k9="home-panel-fonts";function P9(){if(document.getElementById(k9))return;let M=[[500,b9],[600,O9],[700,w9]].map(([t,i])=>`@font-face{font-family:"Rajdhani";font-style:normal;font-display:swap;font-weight:${t};src:url(${i}) format("woff2")}`).join(""),e=document.createElement("style");e.id=k9,e.textContent=M,document.head.append(e)}function Y(M,e){return M.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:e})}function B9(M,e){return M.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",timeZone:e})}function r5(M,e){return new Date(M).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:e})}function $9(M,e){return new Date(M).toLocaleDateString("en-GB",{weekday:"short",timeZone:e})}function R9(M,e){let t=Number(M.toLocaleTimeString("en-GB",{hour:"2-digit",hour12:!1,timeZone:e}));return t<5?"Good night":t<12?"Good morning":t<18?"Good afternoon":"Good evening"}function v1(M,e){let t=new Date(M),i=Math.round((e.getTime()-t.getTime())/1e3);if(!Number.isFinite(i))return"never";if(i<60)return"just now";let o=Math.round(i/60);if(o<60)return`${o} min ago`;let n=Math.round(o/60);if(n<24)return`${n} h ago`;let d=Math.round(n/24);return d<7?`${d} day${d===1?"":"s"} ago`:t.toLocaleDateString("en-GB",{day:"numeric",month:"short"})}function Q1(M,e=1){return M===null?"\u2013":`${M.toFixed(e)}\xB0`}function E9(M){return["N","NE","E","SE","S","SW","W","NW"][Math.round((M%360+360)%360/45)%8]??"N"}var VH={"clear-night":"Clear",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunder","lightning-rainy":"Thunderstorms",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Sleet",sunny:"Sunny",windy:"Windy","windy-variant":"Windy"};function M2(M){return M?VH[M]??M:""}var T9=["B","KB","MB","GB","TB","PB"];function w1(M,e=1){if(!Number.isFinite(M)||M<=0)return"0 B";let t=Math.min(T9.length-1,Math.floor(Math.log(M)/Math.log(1024)));return`${(M/1024**t).toFixed(t===0?0:e)} ${T9[t]}`}function f2(M){return`${w1(M)}/s`}function i5(M){if(!Number.isFinite(M)||M<60)return"under a minute";let e=Math.round(M/60),t=Math.floor(e/60),i=Math.floor(t/24);return i>0?`${i} d ${t%24} h`:t>0?`${t} h ${e%60} min`:`${e} min`}function S2(M,e,t){let i=n=>n.toLocaleDateString("en-CA",{timeZone:t}),o=new Date(e);return o.setDate(e.getDate()+1),i(M)===i(e)?"Today":i(M)===i(o)?"Tomorrow":M.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",timeZone:t})}function F9(M,e,t){let i=Math.round((M.getTime()-e.getTime())/6e4);return i<=0?"now":i<60?`in ${i} min`:i<180?`in ${Math.floor(i/60)} h ${i%60} min`:`at ${Y(M,t)}`}var LH={"clear-night":L9,cloudy:q3,exceptional:W2,fog:X4,hail:C9,lightning:H9,"lightning-rainy":V9,partlycloudy:e9,pouring:r9,rainy:i9,snowy:M9,"snowy-rainy":o9,sunny:a9,windy:Y2,"windy-variant":Y2};function o2(M){return M&&LH[M]||q3}function h(M,e=22,t){return t?t5`<svg viewBox="0 0 24 24" width=${e} height=${e} role="img" aria-label=${t} fill="currentColor"><path d=${M}></path></svg>`:t5`<svg viewBox="0 0 24 24" width=${e} height=${e} aria-hidden="true" fill="currentColor"><path d=${M}></path></svg>`}var U=F`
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
`,J=F`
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
`;var eH=new Set(["unavailable","unknown"]);function y(M,e){return M?.attributes[e]}function z(M){return y(M,"friendly_name")??M.entity_id}function E(M){return M.split(".",1)[0]??""}function D(M){return M!==void 0&&!eH.has(M.state)}function f1(M,e){let t=M.devices[e];return t?.name_by_user||t?.name||"Device"}function S1(M,e){let t=[];for(let i of Object.values(M.entities)){if(i?.device_id!==e)continue;let o=M.states[i.entity_id];o&&t.push(o)}return t.sort((i,o)=>i.entity_id.localeCompare(o.entity_id))}function g2(M,e,t){for(let i of t){let o=M.find(n=>E(n.entity_id)===e&&n.entity_id.endsWith(i));if(o)return o}}function a0(M,e){return Object.keys(M.states).filter(t=>E(t)===e).sort()}function i1(M,e){M.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}function K5(M,e){if(!e||!M.toLowerCase().startsWith(e.toLowerCase()))return M;let t=M.slice(e.length).trim();return t?t.charAt(0).toUpperCase()+t.slice(1):M}var D9=["_operation_state","_machine_state"],tH=new Set(["run","running","active","delayedstart","pause","paused"]),N9=new Set(["off","unknown","unavailable","absent","inactive","none",""]),I9=new Set(["finish","finished","end","ready"]);function n0(M){let e=M.attributes.device_class;return typeof e=="string"?e:void 0}function z9(M){let e=new Set;for(let t of Object.values(M.entities))!t?.device_id||E(t.entity_id)!=="sensor"||D9.some(i=>t.entity_id.endsWith(i))&&e.add(t.device_id);return[...e].map(t=>rH(M,t)).sort((t,i)=>t.name.localeCompare(i.name))}function rH(M,e){let t=S1(M,e),i=t.filter(n=>E(n.entity_id)==="sensor"),o=i.filter(n=>n0(n)==="energy");return{deviceId:e,name:f1(M,e),state:g2(t,"sensor",D9),job:g2(t,"sensor",["_job_state"]),programme:g2(t,"select",["_active_programme","_selected_programme"]),progress:i.find(n=>n.entity_id.includes("progress")),finish:i.find(n=>/finish_time|completion_time/.test(n.entity_id)),door:g2(t,"sensor",["_door"]),temperature:i.find(n=>n0(n)==="temperature"),power:g2(t,"switch",["_power"]),energy:o.find(n=>n.entity_id.endsWith("_energy"))??o[0],powerUse:i.find(n=>n0(n)==="power"),stop:t.find(n=>E(n.entity_id)==="button"&&n.entity_id.includes("stop")),alerts:i.filter(n=>/nearly_empty|aborted|_error|_fault/.test(n.entity_id)&&!N9.has(n.state))}}function W9(M){let e=`${M.name} ${M.state?.entity_id??""}`.toLowerCase();return e.includes("dishwasher")?"dishwasher":/dryer|drier/.test(e)?"dryer":e.includes("wash")?"washer":/oven|hob|cooker|stove/.test(e)?"oven":/fridge|freezer|refrigerator/.test(e)?"fridge":"other"}function U9(M){return I9.has(M.job?.state.toLowerCase()??"")}function G9(M){let e=M.state?.state.toLowerCase()??"",t=M.job?.state.toLowerCase()??"";return I9.has(t)?!1:tH.has(e)||t!==""&&!N9.has(t)}function Q9(M){if(!D(M.progress))return null;let e=Number.parseFloat(M.progress.state);return Number.isFinite(e)?Math.max(0,Math.min(100,e)):null}function K9(M,e){if(!D(M.finish))return null;let t=new Date(M.finish.state);return Number.isFinite(t.getTime())&&t>e?t:null}function G(M,e){customElements.get(M)||customElements.define(M,e)}function j9(M){return Object.values(M.states).filter(e=>e!==void 0&&E(e.entity_id)==="sensor"&&y(e,"device_class")==="energy"&&y(e,"state_class")?.startsWith("total")===!0&&!/_saved$|_difference$|_power_energy$/.test(e.entity_id)).map(e=>e?.entity_id??"").sort()}function q9(M){let e=new Map;for(let[t,i]of Object.entries(M))for(let o of i??[]){let n=Math.max(0,o.change??0),d=e.get(o.start)??{start:new Date(o.start),total:0,bySensor:{}};d.total+=n,d.bySensor[t]=(d.bySensor[t]??0)+n,e.set(o.start,d)}return[...e.values()].sort((t,i)=>t.start.getTime()-i.start.getTime())}function Y9(M){let e=new Map;for(let t of M)for(let[i,o]of Object.entries(t.bySensor))e.set(i,(e.get(i)??0)+o);return[...e.entries()].sort((t,i)=>i[1]-t[1])}var s0={table_00:{"5B":"Cotton","5C":"Synthetics","5D":"Daily Wash","5E":"Spin","5F":"Rinse+Spin",60:"Eco Drum Clean",61:"Air Refresh",63:"Drying",66:"15' Quick Wash",BA:"Drain/Spin",D0:"Cotton",D1:"eCotton",D2:"Synthetics",D3:"Delicates",D4:"Rinse+Spin",D5:"Eco Drum Clean",D6:"Bedding",D7:"Outdoor",D8:"Wool",D9:"Dark Garment",DA:"Super Eco Wash",DB:"Super Speed",DC:"15' Quick Wash"},table_02:{"02":"Powerbubble+","0F":"Clean Wash",10:"Spin for Dry",11:"Thin Bedding",14:"Undergarment",16:"Blouses",18:"Soft Bubble",19:"AI Optimal Wash","1A":"Shirts","1B":"Cotton","1C":"Eco 40-60","1D":"Super Speed","1E":"15' Quick Wash","1F":"Intense Cold",20:"Hygiene Steam",21:"Colours",22:"Wool",23:"Outdoor",24:"Bedding",25:"Synthetics",26:"Delicates",27:"Rinse+Spin",28:"Drain/Spin",29:"Drum Clean+","2A":"Denim","2B":"AI Wash","2C":"Stain Away","2D":"Silent Wash","2E":"Baby Care","2F":"Activewear",30:"Cloudy Day",31:"Sportswear",32:"Shirts",33:"Towels",34:"Daily Wash",35:"eCotton",36:"Wash+Dry",37:"Air Wash",38:"Cotton Dry",39:"Synthetics Dry","3A":"Drum Clean","3E":"Bubble Wash+","3F":"Deep Softener",66:"Denim","8F":"Intense Cold",96:"Less Microfibre"}};function J9(M,e){let t=M.devices[e];return(t?.manufacturer??"").startsWith("Samsung")&&(t?.model??"").startsWith("DA_WM")}function c1(M,e,t){return M[e]?.[t]}function D1(M){return typeof M=="string"?M:typeof M=="number"?String(M):null}function iH(M){return Array.isArray(M)?M.map(D1).filter(e=>e!==null):[]}function d0(M){return typeof M=="number"&&Number.isFinite(M)?M:M&&typeof M=="object"&&"value"in M?d0(M.value):typeof M=="string"&&M.trim()!==""&&Number.isFinite(Number(M))?Number(M):null}function X9(M){let e=D1(M)?.trim();if(!e)return null;let t=/(?:course_)?([0-9a-z]+)$/i.exec(e);return t?.[1]?`Course_${t[1].toUpperCase()}`:null}function MH(M,e){let t=c1(M,"custom.supportedOptions","referenceTable")??c1(M,"samsungce.washerCycle","referenceTable"),i=D1(t&&typeof t=="object"&&"id"in t?t.id:t),o=/^(table_\d+)_/i.exec(D1(e)??"")?.[1];return(i??o??"").toLowerCase()}function oH(M){let e=M.map(i=>i.replace("Course_","")),t=Object.keys(s0).filter(i=>e.every(o=>o in(s0[i]??{})));return t.length===1?t[0]??"":""}function aH(M,e){let t=M.replace("Course_","");return s0[e]?.[t]??`Cycle ${t}`}function nH(M){if(!Array.isArray(M))return[];let e=[];for(let t of M){let i=t&&typeof t=="object"&&"cycle"in t?t.cycle:t,o=X9(i);o&&!e.includes(o)&&e.push(o)}return e}function M5(M){let e=M.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/_/g," ").toLowerCase();return e.charAt(0).toUpperCase()+e.slice(1)}function sH(M){return/^\d+$/.test(M)?`${M} rpm`:M5(M)}function dH(M){return/^\d+$/.test(M)?`${M}\xB0C`:M5(M)}function AH(M){return/^\d+$/.test(M)?`${M} ${M==="1"?"rinse":"rinses"}`:M5(M)}var lH=[{key:"temperature",label:"Temperature",capability:"custom.washerWaterTemperature",attribute:"washerWaterTemperature",supported:"supportedWasherWaterTemperature",command:"setWasherWaterTemperature",format:dH},{key:"spin",label:"Spin",capability:"custom.washerSpinLevel",attribute:"washerSpinLevel",supported:"supportedWasherSpinLevel",command:"setWasherSpinLevel",format:sH},{key:"rinse",label:"Rinses",capability:"custom.washerRinseCycles",attribute:"washerRinseCycles",supported:"supportedWasherRinseCycles",command:"setWasherRinseCycles",format:AH},{key:"soil",label:"Soil level",capability:"custom.washerSoilLevel",attribute:"washerSoilLevel",supported:"supportedWasherSoilLevel",command:"setWasherSoilLevel",format:M5},{key:"detergent",label:"Detergent",capability:"samsungce.autoDispenseDetergent",attribute:"amount",supported:"supportedAmount",command:"setAmount",format:M5}];function C6(M){let e=c1(M,"samsungce.washerCycle","washerCycle"),t=nH(c1(M,"samsungce.washerCycle","supportedCycles")),i=X9(e);i&&!t.includes(i)&&t.unshift(i);let o=MH(M,e)||oH(t),n=[];for(let m of lH){let x=iH(c1(M,m.capability,m.supported));!M[m.capability]||x.length===0||n.push({key:m.key,label:m.label,capability:m.capability,command:m.command,value:D1(c1(M,m.capability,m.attribute)),choices:x.map(Z=>({value:Z,label:m.format(Z)}))})}let d=D1(c1(M,"samsungce.washerBubbleSoak","status")),l=d0(c1(M,"samsungce.washerDelayEnd","remainingTime"));return{remote:D1(c1(M,"remoteControlStatus","remoteControlEnabled"))==="true",machine:D1(c1(M,"washerOperatingState","machineState"))??"",job:D1(c1(M,"washerOperatingState","washerJobState"))??"",cycle:i,cycles:t.map(m=>({value:m,label:aH(m,o)})),settings:n,bubbleSoak:d===null?null:d==="on",delaySupported:!!M["samsungce.washerDelayEnd"],delayRemaining:l!==null&&l>0?l:null,delayMinimum:d0(c1(M,"samsungce.washerDelayEnd","minimumReservableTime"))??0,samsungStart:!!M["samsungce.washerOperatingState"]}}function H6(M){return M.job==="finish"?"stopped":M.machine==="run"?"running":M.machine==="pause"?"paused":"stopped"}function V6(M,e){let t=/^(\d{1,2}):(\d{2})$/.exec(M);if(!t)return null;let i=new Date(e);return i.setHours(Number(t[1]),Number(t[2]),0,0),i<=e&&i.setDate(i.getDate()+1),Math.floor((i.getTime()-e.getTime())/3e5)*5}function L6(M,e){let t=Math.max(e.delayMinimum,5);return M<t?`Too soon: this cycle needs at least ${j5(t)}`:M>1440?"Delay End only reaches 24 hours ahead":null}function j5(M){let e=Math.floor(M/60),t=M%60;return e===0?`${t} min`:t===0?`${e} h`:`${e} h ${t} min`}function e6(M,e){let t=[];return e!==null&&t.push({capability:"samsungce.washerDelayEnd",command:"setDelayTime",arguments:[e]}),t.push(M.samsungStart||e!==null?{capability:"samsungce.washerOperatingState",command:"start",arguments:[]}:{capability:"washerOperatingState",command:"setMachineState",arguments:["run"]}),t}function q5(M){return{capability:"washerOperatingState",command:"setMachineState",arguments:[M]}}function t6(M){return{capability:"samsungce.washerCycle",command:"setWasherCycle",arguments:[M]}}function r6(M,e){return{capability:M.capability,command:M.command,arguments:[e]}}function i6(M){return{capability:"samsungce.washerBubbleSoak",command:M?"on":"off",arguments:[]}}var pH=15e3,mH=2500,vH=4e3,A0=class extends R{static{this.properties={hass:{attribute:!1},deviceId:{attribute:!1},_washer:{state:!0},_error:{state:!0},_busy:{state:!0},_finish:{state:!0},_confirmStop:{state:!0}}}constructor(){super(),this._busy=!1,this._finish="",this._confirmStop=!1}connectedCallback(){super.connectedCallback(),this._load(),this._timer=window.setInterval(()=>{this._load()},pH)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer),window.clearTimeout(this._confirmTimer)}async _load(){if(!(!this.hass||!this.deviceId))try{let e=await this.hass.callWS({type:"home_panel/appliance/status",device_id:this.deviceId});this._washer=C6(e.status),this._busy||(this._error=void 0)}catch(e){console.warn("home-panel: washer status",e),this._error="Couldn't reach SmartThings"}}async _send(e){this._busy=!0,this._error=void 0;try{for(let t of e)await this.hass.callWS({type:"home_panel/appliance/command",device_id:this.deviceId,...t})}catch(t){let i=t&&typeof t=="object"&&"message"in t?String(t.message):"";this._error=i||"The washer refused that"}finally{await new Promise(t=>window.setTimeout(t,mH)),await this._load(),this._busy=!1}}_stop(){if(!this._confirmStop){this._confirmStop=!0,window.clearTimeout(this._confirmTimer),this._confirmTimer=window.setTimeout(()=>{this._confirmStop=!1},vH);return}this._confirmStop=!1,this._send([q5("stop")])}_start(e,t){this._finish="",this._send(e6(e,t))}_setting(e){let i=!this._washer?.remote||this._busy;return A`<label class="field">
      <span class="label">${e.label}</span>
      <select
        ?disabled=${i}
        @change=${o=>{this._send([r6(e,o.target.value)])}}
      >
        ${e.value===null?A`<option selected disabled value="">–</option>`:v}
        ${e.choices.map(o=>A`<option value=${o.value} ?selected=${o.value===e.value}>${o.label}</option>`)}
      </select>
    </label>`}render(){let e=this._washer;if(!e)return A`<p class="small muted">${this._error??"Loading controls\u2026"}</p>`;let t=this.hass.config.time_zone,i=new Date,o=H6(e),n=o==="stopped",d=o==="running",l=o==="paused",m=!e.remote||this._busy,x=this._finish?V6(this._finish,i):null,Z=x===null?null:L6(x,e),S=x===null?null:new Date(i.getTime()+x*6e4),w=e.delayRemaining!==null&&!d;return A`
      ${e.remote?v:A`<p class="notice">Smart Control is off. Press <b>Smart Control</b> on the washer to control it from here.</p>`}
      ${w&&e.delayRemaining!==null?A`<p class="small amber">
            Delay End set: finishes ${Y(new Date(i.getTime()+e.delayRemaining*6e4),t)}
            (in ${j5(e.delayRemaining)})
          </p>`:v}
      <div class="grid">
        ${e.cycles.length?A`<label class="field wide">
              <span class="label">Cycle</span>
              <select
                ?disabled=${m||!n}
                title=${n?"":"Stop the washer to change cycle"}
                @change=${_=>{this._send([t6(_.target.value)])}}
              >
                ${e.cycle===null?A`<option selected disabled value="">–</option>`:v}
                ${e.cycles.map(_=>A`<option value=${_.value} ?selected=${_.value===e.cycle}>${_.label}</option>`)}
              </select>
            </label>`:v}
        ${e.settings.map(_=>this._setting(_))}
        ${e.bubbleSoak===null?v:A`<label class="field">
              <span class="label">Bubble Soak</span>
              <button
                class="btn ${e.bubbleSoak?"on":""}"
                ?disabled=${m}
                aria-pressed=${e.bubbleSoak?"true":"false"}
                @click=${()=>{this._send([i6(!e.bubbleSoak)])}}
              >
                ${e.bubbleSoak?"On":"Off"}
              </button>
            </label>`}
        ${e.delaySupported&&n?A`<label class="field">
              <span class="label">Finish by</span>
              <input
                type="time"
                step="300"
                .value=${this._finish}
                ?disabled=${m}
                @change=${_=>{this._finish=_.target.value}}
              />
            </label>`:v}
      </div>
      ${S&&n?A`<p class="small ${Z?"red":"muted"}">
            ${Z??`Will finish at ${Y(S,t)}, in ${j5(x??0)}`}
          </p>`:v}
      ${this._error?A`<p class="small red">${this._error}</p>`:v}
      <div class="row buttons">
        ${n&&!w?A`<button
              class="btn warm"
              ?disabled=${m||!!Z}
              @click=${()=>this._start(e,Z?null:x)}
            >
              ${h(Z1,18)} ${x!==null&&!Z?"Start with Delay End":"Start"}
            </button>`:v}
        ${d?A`<button class="btn" ?disabled=${m} @click=${()=>{this._send([q5("pause")])}}>
              ${h(U1,18)} Pause
            </button>`:v}
        ${l?A`<button class="btn warm" ?disabled=${m} @click=${()=>{this._send([q5("run")])}}>
              ${h(Z1,18)} Resume
            </button>`:v}
        ${d||l||w?A`<button class="btn danger" ?disabled=${m} @click=${()=>this._stop()}>
              ${h(E1,18)} ${this._confirmStop?"Tap again to stop":w?"Cancel":"Stop"}
            </button>`:v}
        ${this._busy?A`<span class="small muted">Sending…</span>`:v}
      </div>
    `}static{this.styles=[U,J,F`
      :host {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .notice {
        font-size: 13px;
        padding: 8px 10px;
        border-radius: 10px;
        border: 1px solid rgba(255, 181, 71, 0.5);
        background: rgba(255, 181, 71, 0.08);
        color: #ffe2b0;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
        gap: 8px;
      }
      .field {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
      }
      .field.wide {
        grid-column: 1 / -1;
      }
      .label {
        font-size: 11px;
        letter-spacing: 1px;
        text-transform: uppercase;
        color: var(--hp-muted);
      }
      select,
      input[type="time"] {
        min-height: 40px;
        width: 100%;
        padding: 0 10px;
        border-radius: 10px;
        border: 1px solid rgba(56, 225, 255, 0.35);
        background: rgba(56, 225, 255, 0.06);
        color: inherit;
        font: inherit;
        font-size: 14px;
        color-scheme: dark;
      }
      select:disabled,
      input:disabled {
        opacity: 0.5;
      }
      option {
        background: #0b1622;
      }
      .buttons {
        flex-wrap: wrap;
        gap: 8px;
      }
    `]}};G("hp-washer-controls",A0);var M6=7,cH=30*6e4,uH=4e3,l0=40,o6=2*Math.PI*l0,xH={dishwasher:c4,oven:G4,washer:N5,dryer:j4,fridge:h4,other:D4},hH=[[/cyan/,"#38e1ff","Cyan"],[/magenta/,"#ff7eb6","Magenta"],[/yellow/,"#f4e06d","Yellow"],[/black|photo/,"#c9dcef","Black"]],p0=class extends R{static{this.properties={hass:{attribute:!1},config:{attribute:!1},now:{attribute:!1},_energy:{state:!0},_energyError:{state:!0},_confirm:{state:!0}}}constructor(){super(),this.now=new Date,this._energyError=!1}connectedCallback(){super.connectedCallback(),this._loadEnergy(),this._timer=window.setInterval(()=>{this._loadEnergy()},cH)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer),window.clearTimeout(this._confirmTimer)}async _loadEnergy(){if(!this.hass)return;let e=j9(this.hass);if(e.length===0){this._energy=[];return}let t=new Date;t.setHours(0,0,0,0),t.setDate(t.getDate()-(M6-1));try{let i=await this.hass.callWS({type:"recorder/statistics_during_period",start_time:t.toISOString(),period:"day",statistic_ids:e,types:["change"],units:{energy:"kWh"}});this._energy=q9(i),this._energyError=!1}catch(i){console.warn("home-panel: energy statistics",i),this._energyError=!0}}_state(e){return e?this.hass.formatEntityState?.(e)??e.state:"\u2013"}_stop(e){if(this._confirm!==e.entity_id){this._confirm=e.entity_id,window.clearTimeout(this._confirmTimer),this._confirmTimer=window.setTimeout(()=>{this._confirm=void 0},uH);return}this._confirm=void 0,this.hass.callService("button","press",{},{entity_id:e.entity_id})}_toggle(e){this.hass.callService("homeassistant","toggle",{},{entity_id:e.entity_id})}_phase(e){return D(e.state)?U9(e)?"finished":G9(e)?"running":"idle":"offline"}_status(e,t){return t==="offline"?"Offline":t==="finished"?"Programme finished":t==="running"&&D(e.job)?this._state(e.job):this._state(e.state)}_ring(e,t){let i=Q9(e),o=t==="finished"?100:t==="running"?i??0:0,n=t==="finished"?h(s4,34):t==="running"&&i!==null?A`<span class="percent">${Math.round(i)}<small>%</small></span>`:h(xH[W9(e)],34);return A`<div class="ring ${t}">
      <svg class="dial" viewBox="0 0 100 100" aria-hidden="true">
        <circle class="track" cx="50" cy="50" r=${l0}></circle>
        <circle
          class="fill"
          cx="50"
          cy="50"
          r=${l0}
          stroke-dasharray=${o6}
          stroke-dashoffset=${o6*(1-o/100)}
        ></circle>
      </svg>
      <span class="centre">${n}</span>
    </div>`}_appliance(e){let t=this._phase(e),i=t==="running"?K9(e,this.now):null,o=this.hass.config.time_zone,n=[];t==="running"&&D(e.programme)&&n.push(["Programme",this._state(e.programme)]),e.door&&n.push(["Door",this._state(e.door)]),D(e.temperature)&&n.push(["Temperature",this._state(e.temperature)]),D(e.powerUse)&&n.push(["Using",this._state(e.powerUse)]),D(e.energy)&&n.push(["Energy to date",this._state(e.energy)]);let d=e.power?.state==="on",l=J9(this.hass,e.deviceId),m={running:"Running",finished:"Finished",idle:"Idle",offline:"Offline"}[t],x={running:"warm",finished:"good",idle:"",offline:"bad"}[t];return A`<section class="panel appliance ${t} ${l?"wide":""}">
      <div class="status">
        <div class="summary">
          ${this._ring(e,t)}
          <div class="grow">
            <div class="row top">
              <h3 class="name">${e.name}</h3>
              <span class="spacer"></span>
              <span class="chip ${x}">${m}</span>
            </div>
            <p class="state">${this._status(e,t)}</p>
            ${i?A`<p class="small amber">Finishes ${F9(i,this.now,o)} · ${Y(i,o)}</p>`:t==="finished"?A`<p class="small green">Ready to empty</p>`:v}
          </div>
        </div>
        ${e.alerts.length?A`<div class="alerts">
              ${e.alerts.map(Z=>A`<span class="chip bad">${h(T5,14)} ${z(Z).replace(e.name,"").trim()}</span>`)}
            </div>`:v}
        ${n.length?A`<dl class="facts">
              ${n.map(([Z,S])=>A`<div><dt class="label">${Z}</dt><dd>${S}</dd></div>`)}
            </dl>`:v}
        <div class="row actions">
          ${e.power?A`<button
                class="btn ${d?"on":""}"
                ?disabled=${!D(e.power)}
                aria-pressed=${d?"true":"false"}
                @click=${()=>e.power&&this._toggle(e.power)}
              >
                ${h(K2,18)} ${d?"On":"Off"}
              </button>`:v}
          ${e.stop&&t==="running"?A`<button class="btn danger" @click=${()=>e.stop&&this._stop(e.stop)}>
                ${h(E1,18)} ${this._confirm===e.stop.entity_id?"Tap again to stop":"Stop programme"}
              </button>`:v}
          <span class="spacer"></span>
          ${e.state?A`<button
                class="btn round"
                aria-label="More details"
                @click=${()=>e.state&&i1(this,e.state.entity_id)}
              >
                ${h(O1,18)}
              </button>`:v}
        </div>
      </div>
      ${l?A`<div class="controls">
            <p class="label">Programme</p>
            <hp-washer-controls .hass=${this.hass} .deviceId=${e.deviceId}></hp-washer-controls>
          </div>`:v}
    </section>`}_energyCard(){let e=this._energy,t=this.hass.config.time_zone;return A`<section class="panel card energy">
      <div class="row">
        <span class="amber">${h(O4,22)}</span>
        <h2 class="heading">Energy</h2>
        <span class="spacer"></span>
        <span class="label">Last ${M6} days</span>
      </div>
      ${this._energyError?A`<p class="empty">Couldn't load energy history.</p>`:e?e.length===0?A`<p class="empty">No devices report energy use yet.</p>`:this._energyBody(e,t):A`<p class="empty">Loading…</p>`}
    </section>`}_energyBody(e,t){let i=e.reduce((Z,S)=>Z+S.total,0),o=e.find(Z=>Z.start.toDateString()===this.now.toDateString()),n=e.reduce((Z,S)=>S.total>Z.total?S:Z,e[0]),d=Math.max(.1,n.total),l=Y9(e),m=Z=>Z.toLocaleDateString("en-GB",{weekday:"short",timeZone:t}),x=[["Total",i.toFixed(1),"kWh"],["Today",(o?.total??0).toFixed(1),"kWh"],["Daily average",(i/e.length).toFixed(1),"kWh"],["Busiest",m(n.start),`${n.total.toFixed(1)} kWh`]];return A`
      <div class="tiles">
        ${x.map(([Z,S,w])=>A`<div class="tile">
            <p class="label">${Z}</p>
            <p><span class="figure">${S}</span> <span class="muted small">${w}</span></p>
          </div>`)}
      </div>
      <div class="bars" role="img" aria-label="Energy use per day">
        ${e.map(Z=>{let S=Z===o;return A`<div class="bar ${S?"today":""}">
            <span class="value">${Z.total>=.05?Z.total.toFixed(1):""}</span>
            <div class="column"><div style="height:${Math.max(Z.total/d*100,2)}%"></div></div>
            <span class="day">${S?"Today":m(Z.start)}</span>
          </div>`})}
      </div>
      <div class="list">
        ${l.map(([Z,S])=>{let w=this.hass.states[Z],_=this.hass.entities[Z]?.device_id,L1=_?f1(this.hass,_):w?z(w):Z,Y1=i>0?S/i*100:0;return A`<div class="share">
            <div class="row">
              <span class="grow ellipsis">${L1}</span>
              <span class="muted small">${Math.round(Y1)}%</span>
              <b>${S.toFixed(2)} kWh</b>
            </div>
            <div class="meter warm"><div style="width:${Y1}%"></div></div>
          </div>`})}
      </div>
      <p class="muted tiny">Only devices that measure their own use are counted.</p>
    `}_othersCard(){let e=Object.values(this.hass.states).filter(d=>d!==void 0&&d.entity_id.includes("_cartridge")),t=Object.values(this.hass.states).find(d=>d!==void 0&&E(d.entity_id)==="sensor"&&/officejet|printer|laserjet|envy|deskjet/.test(d.entity_id)&&y(d,"device_class")==="enum"),i=new Set(this.config.heater_entities),o=Object.values(this.hass.states).filter(d=>d!==void 0&&E(d.entity_id)==="switch"&&!i.has(d.entity_id)&&!this.hass.entities[d.entity_id]?.entity_category&&(y(d,"device_class")==="outlet"||d.entity_id.includes("plug")));if(e.length===0&&o.length===0)return v;let n=d=>{let l=hH.find(([m])=>m.test(d));return l?[l[1],l[2]]:["#c9dcef","Ink"]};return A`<section class="panel card others">
      <h2 class="heading">Other devices</h2>
      ${e.length?A`<div class="device">
            <div class="row">
              <span class="cyan">${h(I4,24)}</span>
              <span class="grow"><b>Printer</b></span>
              ${t?A`<span class="chip">${this._state(t)}</span>`:v}
            </div>
            <div class="inks">
              ${e.map(d=>{let l=Number.parseFloat(d.state),m=Number.isFinite(l),x=m&&l<=15,[Z,S]=n(d.entity_id);return A`<div class="ink" title=${z(d)}>
                  <span class="small">${S}</span>
                  <div class="meter"><div style="width:${m?l:0}%;background:${Z};box-shadow:0 0 8px ${Z}"></div></div>
                  <span class="small ${x?"red":"muted"}">${m?`${l}%`:"\u2013"}</span>
                </div>`})}
            </div>
          </div>`:v}
      ${o.map(d=>{let l=d.state==="on";return A`<div class="device row">
          <span class=${l?"cyan":"muted"}>${h(N4,24)}</span>
          <span class="grow ellipsis">${z(d)}</span>
          <button
            class="btn ${l?"on":""}"
            ?disabled=${!D(d)}
            aria-pressed=${l?"true":"false"}
            @click=${()=>this._toggle(d)}
          >
            ${h(K2,16)} ${D(d)?l?"On":"Off":"Offline"}
          </button>
        </div>`})}
    </section>`}render(){let e={running:0,finished:1,idle:2,offline:3},t=z9(this.hass).sort((i,o)=>e[this._phase(i)]-e[this._phase(o)]||i.name.localeCompare(o.name));return A`
      ${t.length?A`<div class="appliances">${t.map(i=>this._appliance(i))}</div>`:A`<section class="panel empty-card">
            No connected appliances found. Appliances appear here when their integration reports an operation state
            (Home Connect, SmartThings and similar).
          </section>`}
      <div class="lower">${this._energyCard()} ${this._othersCard()}</div>
    `}static{this.styles=[U,J,F`
      .grow {
        flex: 1;
        min-width: 0;
      }
      .appliances {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
        gap: 14px;
        align-items: stretch;
      }
      @media (min-width: 1300px) {
        .appliance.wide {
          grid-column: span 2;
        }
      }
      .appliance {
        padding: 18px;
        display: grid;
        gap: 18px;
        min-width: 0;
        transition: border-color 0.3s, box-shadow 0.3s;
      }
      .appliance.wide {
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      }
      .appliance.running {
        border-color: rgba(255, 181, 71, 0.55);
        box-shadow: 0 0 22px rgba(255, 181, 71, 0.16), inset 0 0 28px rgba(255, 181, 71, 0.06);
      }
      .appliance.finished {
        border-color: rgba(61, 245, 160, 0.45);
        box-shadow: 0 0 22px rgba(61, 245, 160, 0.12), inset 0 0 28px rgba(61, 245, 160, 0.05);
      }
      .appliance.offline {
        opacity: 0.6;
      }
      .status {
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-width: 0;
      }
      .summary {
        display: flex;
        gap: 16px;
        align-items: center;
      }
      .top {
        gap: 8px;
        align-items: flex-start;
      }
      .name {
        font-size: 19px;
        font-weight: 600;
      }
      .state {
        margin-top: 4px;
        font-size: 14px;
        color: var(--hp-muted);
      }
      .ring {
        position: relative;
        width: 92px;
        height: 92px;
        flex: none;
        --ring: rgba(56, 225, 255, 0.55);
        color: var(--hp-muted);
      }
      .ring.running {
        --ring: var(--hp-amber);
        color: var(--hp-amber);
      }
      .ring.finished {
        --ring: var(--hp-green);
        color: var(--hp-green);
      }
      .ring .dial {
        width: 100%;
        height: 100%;
        transform: rotate(-90deg);
      }
      .ring circle {
        fill: none;
        stroke-width: 7;
      }
      .ring .track {
        stroke: rgba(56, 225, 255, 0.1);
      }
      .ring .fill {
        stroke: var(--ring);
        stroke-linecap: round;
        filter: drop-shadow(0 0 4px var(--ring));
        transition: stroke-dashoffset 0.6s;
      }
      .centre {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
      }
      .percent {
        font-family: var(--hp-display);
        font-size: 26px;
        font-weight: 600;
      }
      .percent small {
        font-size: 13px;
      }
      .alerts {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .facts {
        margin: 0;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
        gap: 8px;
      }
      .facts div {
        border: 1px solid var(--hp-line-soft);
        border-radius: 10px;
        padding: 8px 12px;
        background: rgba(7, 16, 28, 0.6);
      }
      .facts dd {
        margin: 2px 0 0;
        font-size: 15px;
        font-weight: 600;
      }
      .actions {
        flex-wrap: wrap;
        margin-top: auto;
      }
      .controls {
        display: flex;
        flex-direction: column;
        gap: 10px;
        min-width: 0;
        padding-left: 18px;
        border-left: 1px solid var(--hp-line-soft);
      }
      @media (max-width: 1299px) {
        .controls {
          padding-left: 0;
          border-left: none;
          padding-top: 14px;
          border-top: 1px solid var(--hp-line-soft);
        }
      }
      .lower {
        display: grid;
        grid-template-columns: minmax(0, 2fr) minmax(300px, 1fr);
        gap: 14px;
        align-items: start;
      }
      @media (max-width: 1100px) {
        .lower {
          grid-template-columns: minmax(0, 1fr);
        }
      }
      .tiles {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
        gap: 8px;
      }
      .figure {
        font-family: var(--hp-display);
        font-size: 26px;
        font-weight: 600;
      }
      .bars {
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: minmax(0, 1fr);
        gap: 10px;
        height: 170px;
        padding-top: 4px;
      }
      .bar {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        min-width: 0;
      }
      .column {
        flex: 1;
        width: 100%;
        max-width: 56px;
        display: flex;
        align-items: flex-end;
        border-radius: 8px;
        background: rgba(56, 225, 255, 0.05);
      }
      .column div {
        width: 100%;
        border-radius: 8px;
        background: linear-gradient(180deg, var(--hp-amber), #c77d1a);
        box-shadow: 0 0 12px rgba(255, 181, 71, 0.35);
        transition: height 0.4s;
      }
      .bar.today .column div {
        background: linear-gradient(180deg, var(--hp-cyan), #1aa6c9);
        box-shadow: 0 0 12px rgba(56, 225, 255, 0.4);
      }
      .value {
        font-size: 12px;
        font-weight: 600;
        min-height: 16px;
      }
      .day {
        font-size: 11px;
        color: var(--hp-muted);
      }
      .bar.today .day {
        color: var(--hp-cyan);
      }
      .share {
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 10px 12px;
        border-radius: 10px;
        border: 1px solid var(--hp-line-soft);
        background: rgba(7, 16, 28, 0.6);
      }
      .device {
        padding: 12px;
        border-radius: 10px;
        border: 1px solid var(--hp-line-soft);
        background: rgba(7, 16, 28, 0.6);
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .device.row {
        flex-direction: row;
      }
      .inks {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .ink {
        display: grid;
        grid-template-columns: 64px 1fr 40px;
        align-items: center;
        gap: 10px;
      }
      .ink .meter {
        height: 8px;
      }
      .ink span:last-child {
        text-align: right;
      }
    `]}};G("hp-appliances-view",p0);function Y5(M,e){return M.toLocaleDateString("en-CA",{timeZone:e})}function a6(M){if(M.dateTime)return new Date(M.dateTime);if(M.date){let[e,t,i]=M.date.split("-").map(Number);if(e&&t&&i)return new Date(e,t-1,i)}return null}function d6(M,e){let t=a6(e.start),i=a6(e.end);return!t||!i?null:{calendar:M,summary:e.summary||"Busy",location:e.location||null,start:t,end:i,allDay:e.start.dateTime===void 0}}function A6(M,e,t,i){let o=new Map,n=new Date(e);n.setHours(0,0,0,0);for(let d=0;d<t;d+=1){let l=new Date(n);l.setDate(n.getDate()+d);let m=Y5(l,i);o.set(m,{key:m,date:l,events:[]})}for(let d of M){if(d.end<=e)continue;let l=new Date(Math.max(d.start.getTime(),n.getTime())),m=new Date(d.end.getTime()-1);for(let x=0;l<=m&&x<t;x+=1)o.get(Y5(l,i))?.events.push(d),l.setDate(l.getDate()+1),l.setHours(0,0,0,0)}for(let d of o.values())d.events.sort((l,m)=>Number(m.allDay)-Number(l.allDay)||l.start.getTime()-m.start.getTime());return[...o.values()]}function o5(M){let e=t=>String(t).padStart(2,"0");return`${M.getFullYear()}-${e(M.getMonth()+1)}-${e(M.getDate())}`}function K1(M,e){return M.getFullYear()===e.getFullYear()&&M.getMonth()===e.getMonth()&&M.getDate()===e.getDate()}function l6(M,e){let i=(new Date(M,e,1).getDay()+6)%7;return Array.from({length:42},(o,n)=>new Date(M,e,1-i+n))}var n6=/^\d{4}-\d{2}-\d{2}$/,s6=/^\d{2}:\d{2}$/;function ZH(M){let[e,t,i]=M.split("-").map(Number);return o5(new Date(e??0,(t??1)-1,(i??1)+1))}function p6(M){let e=M.summary.trim();if(!e)return{ok:!1,error:"Give the event a title"};if(!M.calendar)return{ok:!1,error:"Pick a calendar"};let t=M.endDate||M.startDate;if(!n6.test(M.startDate)||!n6.test(t))return{ok:!1,error:"Pick a date"};let i={summary:e};if(M.allDay){if(t<M.startDate)return{ok:!1,error:"The end date is before the start"};i.start_date=M.startDate,i.end_date=ZH(t)}else{if(!s6.test(M.startTime)||!s6.test(M.endTime))return{ok:!1,error:"Pick a start and end time"};let o=`${M.startDate} ${M.startTime}:00`,n=`${t} ${M.endTime}:00`;if(n<=o)return{ok:!1,error:"The event must end after it starts"};i.start_date_time=o,i.end_date_time=n}return M.location.trim()&&(i.location=M.location.trim()),M.description.trim()&&(i.description=M.description.trim()),{ok:!0,entityId:M.calendar,data:i}}function m6(M,e){let t=K1(M,e)?Math.min(e.getHours()+1,23):9,i=o=>String(o).padStart(2,"0");return{start:`${i(t)}:00`,end:t===23?"23:59":`${i(t+1)}:00`}}var fH=15*6e4,m0=["#38e1ff","#ffb547","#b78cff","#3df5a0","#ff7eb6","#f4f1a6"],SH=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],v6=3,gH=60,_H=1,v0=class extends R{constructor(){super();this._key="";this._request=0;this.now=new Date;let t=new Date;t.setHours(0,0,0,0),this._selected=t,this._month=new Date(t.getFullYear(),t.getMonth(),1),this._failed=[],this._saving=!1}static{this.properties={hass:{attribute:!1},config:{attribute:!1},now:{attribute:!1},_month:{state:!0},_selected:{state:!0},_events:{state:!0},_failed:{state:!0},_form:{state:!0},_formError:{state:!0},_saving:{state:!0}}}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>{this._load()},fH)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer)}willUpdate(t){if(!t.has("config")&&!t.has("hass")&&!t.has("_month"))return;let i=`${this.config.calendar_entities.join(",")}|${o5(this._month)}`;this.hass&&i!==this._key&&(this._key=i,this._load())}_grid(){return l6(this._month.getFullYear(),this._month.getMonth())}async _load(){let t=this.config.calendar_entities;if(t.length===0){this._events=[];return}let i=this._grid(),o=i[0],n=new Date(i[i.length-1]);n.setDate(n.getDate()+1);let d=`start=${encodeURIComponent(o.toISOString())}&end=${encodeURIComponent(n.toISOString())}`,l=++this._request,m=[],x=await Promise.all(t.map(async Z=>{try{return(await this.hass.callApi("GET",`calendars/${Z}?${d}`)).map(w=>d6(Z,w)).filter(w=>w!==null)}catch(S){return console.warn(`home-panel: calendar ${Z}`,S),m.push(Z),[]}}));l===this._request&&(this._events=x.flat(),this._failed=m)}_colour(t){let i=this.config.calendar_entities.indexOf(t);return m0[(i<0?0:i)%m0.length]??m0[0]}_calendarName(t){let i=this.hass.states[t];return i?z(i):t}_writable(){return this.config.calendar_entities.filter(t=>{let i=this.hass.states[t]?.attributes.supported_features;return typeof i=="number"&&(i&_H)!==0})}_showMonth(t,i){let o=new Date(t,i,1);o.getTime()!==this._month.getTime()&&(this._month=o,this._events=void 0)}_shift(t){this._showMonth(this._month.getFullYear(),this._month.getMonth()+t)}_today(){let t=new Date;t.setHours(0,0,0,0),this._select(t)}_select(t){this._selected=t,this._showMonth(t.getFullYear(),t.getMonth())}_openForm(t){let i=this._writable(),o=m6(t,new Date);this._formError=void 0,this._form={calendar:i[0]??"",summary:"",allDay:!1,startDate:o5(t),startTime:o.start,endDate:o5(t),endTime:o.end,location:"",description:""}}_edit(t){if(!this._form)return;let i={...this._form,...t};t.startDate&&i.endDate<t.startDate&&(i.endDate=t.startDate),this._form=i}async _save(){if(!this._form||this._saving)return;let t=p6(this._form);if(!t.ok){this._formError=t.error;return}this._saving=!0,this._formError=void 0;try{await this.hass.callService("calendar","create_event",t.data,{entity_id:t.entityId});let[i=0,o=1,n=1]=this._form.startDate.split("-").map(Number);this._form=void 0,this._select(new Date(i,o-1,n)),await this._load()}catch(i){let o=i&&typeof i=="object"&&"message"in i?String(i.message):"";this._formError=o||"The calendar refused that event"}finally{this._saving=!1}}_touchStart(t){this._touchX=t.touches[0]?.clientX}_touchEnd(t){let i=this._touchX,o=t.changedTouches[0]?.clientX;this._touchX=void 0,!(i===void 0||o===void 0)&&Math.abs(o-i)>=gH&&this._shift(o<i?1:-1)}_setup(){return A`<section class="panel empty-card">
      <p class="row"><span class="cyan">${h(U2,26)}</span><b>Connect your iCloud calendar</b></p>
      <ol>
        <li>Create an app-specific password at account.apple.com → Sign-In and Security → App-Specific Passwords.</li>
        <li>In Home Assistant go to Settings → Devices & services → Add integration → <b>CalDAV</b>.</li>
        <li>Use the URL <b>https://caldav.icloud.com</b>, your Apple ID and the app-specific password.</li>
        <li>Open Home Panel's settings (Configure → Entities) and pick the calendars to show.</li>
      </ol>
    </section>`}_time(t,i){let o=this.hass.config.time_zone;if(t.allDay)return"All day";let n=K1(t.start,i),d=K1(new Date(t.end.getTime()-1),i);return n&&d?`${Y(t.start,o)} \u2013 ${Y(t.end,o)}`:n?`From ${Y(t.start,o)}`:d?`Until ${Y(t.end,o)}`:"All day"}_cell(t,i){let o=this.hass.config.time_zone,n=t.getMonth()!==this._month.getMonth(),d=K1(t,this.now),l=K1(t,this._selected),m=i.length-v6,x=t.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"});return A`<button
      class="cell ${n?"outside":""} ${d?"today":""} ${l?"selected":""}"
      aria-label="${x}, ${i.length} ${i.length===1?"event":"events"}"
      aria-pressed=${l?"true":"false"}
      @click=${()=>this._select(t)}
      @dblclick=${()=>this._writable().length&&this._openForm(t)}
    >
      <span class="date">${t.getDate()}</span>
      <span class="pills">
        ${i.slice(0,v6).map(Z=>A`<span class="pill ${Z.allDay?"allday":""}" style="--c:${this._colour(Z.calendar)}">
            ${Z.allDay||!K1(Z.start,t)?v:A`<span class="pill-time">${Y(Z.start,o)}</span>`}
            <span class="ellipsis">${Z.summary}</span>
          </span>`)}
        ${m>0?A`<span class="more">+${m} more</span>`:v}
      </span>
    </button>`}_dayPanel(t){let i=this._writable(),o=d=>!d.allDay&&d.end<this.now,n=K1(this._selected,this.now)?"Today":this._selected.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"});return A`<section class="panel card day-panel">
      <div class="row">
        <h3 class="heading">${n}</h3>
        <span class="spacer"></span>
        ${i.length?A`<button class="btn round" aria-label="Add an event on this day" @click=${()=>this._openForm(this._selected)}>
              ${h(L2,20)}
            </button>`:v}
      </div>
      ${this._events?t.length===0?A`<p class="empty">Nothing planned.</p>`:A`<div class="list">
              ${t.map(d=>A`<div class="event ${o(d)?"past":""}" style="--c:${this._colour(d.calendar)}">
                  <span class="time small">${this._time(d,this._selected)}</span>
                  <div class="grow">
                    <p class="title">${d.summary}</p>
                    ${d.location?A`<p class="muted tiny where">${h(k4,13)} <span>${d.location}</span></p>`:v}
                    ${this.config.calendar_entities.length>1?A`<p class="tiny" style="color:var(--c)">${this._calendarName(d.calendar)}</p>`:v}
                  </div>
                </div>`)}
            </div>`:A`<p class="empty">Loading…</p>`}
    </section>`}_dialog(t){let i=this._writable(),o=d=>d.target.value,n=()=>{this._form=void 0};return A`<div class="backdrop" @click=${d=>d.target===d.currentTarget&&n()}>
      <form
        class="panel dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="new-event"
        @submit=${d=>{d.preventDefault(),this._save()}}
        @keydown=${d=>d.key==="Escape"&&n()}
      >
        <div class="row">
          <h2 class="heading" id="new-event">New event</h2>
          <span class="spacer"></span>
          <button type="button" class="btn round" aria-label="Close" @click=${n}>${h(m4,18)}</button>
        </div>
        <label class="field">
          <span class="label">Title</span>
          <input type="text" autofocus .value=${t.summary} @input=${d=>this._edit({summary:o(d)})} />
        </label>
        ${i.length>1?A`<label class="field">
              <span class="label">Calendar</span>
              <select @change=${d=>this._edit({calendar:o(d)})}>
                ${i.map(d=>A`<option value=${d} ?selected=${d===t.calendar}>${this._calendarName(d)}</option>`)}
              </select>
            </label>`:v}
        <label class="toggle">
          <input type="checkbox" .checked=${t.allDay} @change=${d=>this._edit({allDay:d.target.checked})} />
          <span>All day</span>
        </label>
        <div class="pair">
          <label class="field">
            <span class="label">Starts</span>
            <input type="date" .value=${t.startDate} @change=${d=>this._edit({startDate:o(d)})} />
          </label>
          ${t.allDay?v:A`<label class="field">
                <span class="label">At</span>
                <input type="time" step="300" .value=${t.startTime} @change=${d=>this._edit({startTime:o(d)})} />
              </label>`}
        </div>
        <div class="pair">
          <label class="field">
            <span class="label">Ends</span>
            <input type="date" .value=${t.endDate} min=${t.startDate} @change=${d=>this._edit({endDate:o(d)})} />
          </label>
          ${t.allDay?v:A`<label class="field">
                <span class="label">At</span>
                <input type="time" step="300" .value=${t.endTime} @change=${d=>this._edit({endTime:o(d)})} />
              </label>`}
        </div>
        <label class="field">
          <span class="label">Location</span>
          <input type="text" .value=${t.location} @input=${d=>this._edit({location:o(d)})} />
        </label>
        <label class="field">
          <span class="label">Notes</span>
          <textarea rows="3" .value=${t.description} @input=${d=>this._edit({description:o(d)})}></textarea>
        </label>
        ${this._formError?A`<p class="small red">${this._formError}</p>`:v}
        <div class="row">
          <span class="spacer"></span>
          <button type="button" class="btn" @click=${n}>Cancel</button>
          <button type="submit" class="btn on" ?disabled=${this._saving}>${this._saving?"Saving\u2026":"Add event"}</button>
        </div>
      </form>
    </div>`}render(){if(this.config.calendar_entities.length===0)return this._setup();let t=this.hass.config.time_zone,i=this._grid(),o=this._events?A6(this._events,i[0],i.length,t):[],n=new Map(o.map(x=>[x.key,x.events])),d=x=>n.get(Y5(x,t))??[],l=this._month.toLocaleDateString("en-GB",{month:"long",year:"numeric"}),m=this._writable();return A`
      <section class="panel card header">
        <div class="row">
          <span class="cyan">${h(U2,26)}</span>
          <h2 class="heading month">${l}</h2>
          <div class="nav">
            <button class="btn round" aria-label="Previous month" @click=${()=>this._shift(-1)}>${h(l4,20)}</button>
            <button class="btn" @click=${()=>this._today()}>Today</button>
            <button class="btn round" aria-label="Next month" @click=${()=>this._shift(1)}>${h(R5,20)}</button>
          </div>
          <span class="spacer"></span>
          ${this.config.calendar_entities.map(x=>A`<span class="chip" style="color:${this._colour(x)};border-color:${this._colour(x)}">${this._calendarName(x)}</span>`)}
          ${m.length?A`<button class="btn on" @click=${()=>this._openForm(this._selected)}>${h(L2,18)} Add event</button>`:v}
        </div>
        ${this._failed.length?A`<p class="small amber">Couldn't load ${this._failed.map(x=>this._calendarName(x)).join(", ")}.</p>`:v}
      </section>
      <div class="layout">
        <section
          class="panel month-card ${this._events?"":"loading"}"
          @touchstart=${x=>this._touchStart(x)}
          @touchend=${x=>this._touchEnd(x)}
        >
          <div class="weekdays">${SH.map(x=>A`<span class="label">${x}</span>`)}</div>
          <div class="cells">${i.map(x=>this._cell(x,d(x)))}</div>
        </section>
        ${this._dayPanel(d(this._selected))}
      </div>
      ${this._form?this._dialog(this._form):v}
    `}static{this.styles=[U,J,F`
      .grow {
        flex: 1;
        min-width: 0;
      }
      .header .row {
        flex-wrap: wrap;
      }
      .month {
        min-width: 210px;
      }
      .nav {
        display: flex;
        gap: 6px;
      }
      .layout {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 360px;
        gap: 14px;
        align-items: start;
      }
      @media (max-width: 1100px) {
        .layout {
          grid-template-columns: minmax(0, 1fr);
        }
      }
      .month-card {
        padding: 12px;
        transition: opacity 0.2s;
      }
      .month-card.loading {
        opacity: 0.55;
      }
      .weekdays,
      .cells {
        display: grid;
        grid-template-columns: repeat(7, minmax(0, 1fr));
        gap: 6px;
      }
      .weekdays {
        padding: 0 4px 8px;
      }
      .cell {
        all: unset;
        box-sizing: border-box;
        cursor: pointer;
        min-height: 118px;
        padding: 8px;
        border-radius: 10px;
        border: 1px solid var(--hp-line-soft);
        background: rgba(7, 16, 28, 0.55);
        display: flex;
        flex-direction: column;
        gap: 6px;
        min-width: 0;
        transition: border-color 0.15s, background 0.15s;
      }
      .cell:hover {
        background: rgba(56, 225, 255, 0.06);
      }
      .cell:focus-visible {
        outline: 2px solid var(--hp-cyan);
      }
      .cell.outside {
        opacity: 0.4;
      }
      .cell.selected {
        border-color: rgba(56, 225, 255, 0.75);
        box-shadow: 0 0 16px rgba(56, 225, 255, 0.22);
      }
      .date {
        font-family: var(--hp-display);
        font-weight: 600;
        font-size: 16px;
        width: 28px;
        height: 28px;
        display: grid;
        place-items: center;
        border-radius: 50%;
      }
      .cell.today .date {
        background: var(--hp-cyan);
        color: #04080f;
        box-shadow: 0 0 12px rgba(56, 225, 255, 0.7);
      }
      .pills {
        display: flex;
        flex-direction: column;
        gap: 3px;
        min-width: 0;
      }
      .pill {
        display: flex;
        gap: 5px;
        align-items: center;
        font-size: 11.5px;
        line-height: 1.5;
        padding: 0 6px;
        border-radius: 5px;
        border-left: 3px solid var(--c);
        background: rgba(56, 225, 255, 0.05);
        min-width: 0;
      }
      .pill.allday {
        background: color-mix(in srgb, var(--c) 22%, transparent);
      }
      .pill-time {
        color: var(--c);
        flex: none;
      }
      .more {
        font-size: 11px;
        color: var(--hp-muted);
        padding-left: 6px;
      }
      @media (max-width: 700px) {
        .cell {
          min-height: 64px;
          padding: 4px;
        }
        .pill-time,
        .pill .ellipsis {
          display: none;
        }
        .pills {
          flex-direction: row;
          flex-wrap: wrap;
        }
        .pill {
          width: 8px;
          height: 8px;
          padding: 0;
          border: none;
          border-radius: 50%;
          background: var(--c);
        }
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
        width: 92px;
        flex: none;
        color: var(--c);
      }
      .title {
        font-weight: 600;
        font-size: 14px;
      }
      .where {
        display: flex;
        gap: 4px;
        align-items: flex-start;
        margin-top: 2px;
      }
      .backdrop {
        position: fixed;
        inset: 0;
        z-index: 10;
        background: rgba(2, 6, 12, 0.7);
        backdrop-filter: blur(4px);
        display: grid;
        place-items: center;
        padding: 16px;
      }
      .dialog {
        width: min(460px, 100%);
        max-height: calc(100vh - 32px);
        overflow-y: auto;
        padding: 18px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        background: #0a1726;
        box-shadow: 0 0 40px rgba(56, 225, 255, 0.2);
      }
      .field {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
        flex: 1;
      }
      .pair {
        display: flex;
        gap: 10px;
      }
      .toggle {
        display: flex;
        gap: 8px;
        align-items: center;
        font-size: 14px;
      }
      .toggle input {
        width: 18px;
        height: 18px;
        accent-color: var(--hp-cyan);
      }
      input[type="text"],
      input[type="date"],
      input[type="time"],
      select,
      textarea {
        box-sizing: border-box;
        min-height: 40px;
        width: 100%;
        padding: 8px 10px;
        border-radius: 10px;
        border: 1px solid rgba(56, 225, 255, 0.35);
        background: rgba(56, 225, 255, 0.06);
        color: inherit;
        font: inherit;
        font-size: 14px;
        color-scheme: dark;
      }
      textarea {
        resize: vertical;
      }
      option {
        background: #0b1622;
      }
    `]}};G("hp-calendar-view",v0);var yH=new Set(["cleaning","paused","returning","docked","idle","error"]),bH={cleaning:"Cleaning",paused:"Paused",returning:"Heading home",docked:"On the dock",idle:"Stopped",error:"Needs help",offline:"Offline"};function c6(M){return bH[M]}function OH(M){return D(M)?yH.has(M.state)?M.state:"idle":"offline"}function wH(M,e){let t=K5(z(M),e);return t.replace(/^clean\s+/i,"").trim()||t}function c0(M){return M?.state==="on"}function _2(M,e,t){return M.find(i=>E(i.entity_id)===e&&i.entity_id.endsWith(t))}function kH(M,e){let t=M.entities[e.entity_id]?.device_id,i=t?S1(M,t):[],o=t?f1(M,t):z(e),n=y(e,"error_text"),d=y(e,"error_code"),l=i.find(S=>E(S.entity_id)==="sensor"&&y(S,"device_class")==="battery"),m=y(e,"battery_level")??(D(l)?Number(l.state):void 0),x=_2(i,"sensor","_wifi_signal")??_2(i,"sensor","_rssi"),Z=i.filter(S=>E(S.entity_id)==="button"&&/_clean_/.test(S.entity_id)).map(S=>({name:wH(S,o),button:S.entity_id})).sort((S,w)=>S.name.localeCompare(w.name));return{entity:e,name:o,activity:OH(e),battery:Number.isFinite(m)?m:void 0,charging:y(e,"is_charging")??c0(_2(i,"binary_sensor","_charging")),emptyingBin:y(e,"is_evacuating")??c0(_2(i,"binary_sensor","_emptying_bin")),error:d&&n&&n!=="No error"?n:void 0,warning:c0(_2(i,"binary_sensor","_warning")),fanSpeed:y(e,"fan_speed"),fanSpeeds:y(e,"fan_speed_list")??[],cleanMode:_2(i,"select","_clean_mode"),rooms:Z,floorPlan:i.find(S=>E(S.entity_id)==="image"),wifi:D(x)?Number(x.state):void 0}}function u6(M){return Object.values(M.states).filter(e=>e!==void 0&&E(e.entity_id)==="vacuum").sort((e,t)=>e.entity_id.localeCompare(t.entity_id)).map(e=>kH(M,e))}function x6(M){return M>=-55?"Strong":M>=-67?"Good":M>=-75?"Fair":"Weak"}var PH={eco:"Eco",normal:"Normal",max:"Max"};function TH(M){return PH[M]??M.charAt(0).toUpperCase()+M.slice(1)}var u0=class extends R{static{this.properties={hass:{attribute:!1},_sent:{state:!0}}}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._sentTimer)}_vacuum(e,t,i={}){this.hass.callService("vacuum",t,i,{entity_id:e.entity.entity_id})}_room(e){this.hass.callService("button","press",{},{entity_id:e}),this._sent=e,window.clearTimeout(this._sentTimer),this._sentTimer=window.setTimeout(()=>{this._sent=void 0},4e3)}_controls(e){let t=e.activity!=="offline",i=e.activity==="cleaning"||e.activity==="returning",o=e.activity==="paused";return A`<div class="controls">
      ${i?A`<button class="btn warm" @click=${()=>this._vacuum(e,"pause")}>${h(U1,20)} Pause</button>`:A`<button class="btn on" ?disabled=${!t} @click=${()=>this._vacuum(e,"start")}>
            ${h(Z1,20)} ${o?"Resume":"Clean everywhere"}
          </button>`}
      ${i||o?A`<button class="btn" @click=${()=>this._vacuum(e,"stop")}>${h(E1,20)} Stop</button>`:v}
      <button
        class="btn"
        ?disabled=${!t||e.activity==="docked"||e.activity==="returning"}
        @click=${()=>this._vacuum(e,"return_to_base")}
      >
        ${h(S4,20)} Dock
      </button>
      <button class="btn" ?disabled=${!t} @click=${()=>this._vacuum(e,"locate")}>
        ${h(P4,20)} Find
      </button>
    </div>`}_settings(e){let t=e.activity!=="offline",i=e.cleanMode,o=i?y(i,"options")??[]:[];return A`
      ${e.fanSpeeds.length?A`<div class="setting">
            <p class="label">Suction</p>
            <div class="chips">
              ${e.fanSpeeds.map(n=>A`<button
                  class="chip ${n===e.fanSpeed?"on":""}"
                  aria-pressed=${n===e.fanSpeed?"true":"false"}
                  ?disabled=${!t}
                  @click=${()=>this._vacuum(e,"set_fan_speed",{fan_speed:n})}
                >
                  ${TH(n)}
                </button>`)}
            </div>
          </div>`:v}
      ${i&&o.length?A`<div class="setting">
            <p class="label">Room cleans</p>
            <div class="chips">
              ${o.map(n=>A`<button
                  class="chip ${n===i.state?"on":""}"
                  aria-pressed=${n===i.state?"true":"false"}
                  ?disabled=${!D(i)}
                  @click=${()=>{this.hass.callService("select","select_option",{option:n},{entity_id:i.entity_id})}}
                >
                  ${n==="Matrix"?"Matrix (two passes)":n==="Normal"?"Single pass":n}
                </button>`)}
            </div>
          </div>`:v}
    `}_status(e){let t=e.battery,i=t!==void 0&&t<=20;return A`<section class="panel card main ${e.activity}">
      <div class="row">
        <h2 class="heading">${e.name}</h2>
        <span class="spacer"></span>
        <button class="btn round" aria-label="More options" @click=${()=>i1(this,e.entity.entity_id)}>
          ${h(O1,18)}
        </button>
      </div>
      <div class="hero">
        <span class="robot">${h(j2,64)}</span>
        <div>
          <p class="display state">${c6(e.activity)}</p>
          <p class="muted small">
            ${e.emptyingBin?"Emptying its bin":e.charging?"Charging":e.activity==="docked"?"Ready to go":""}
          </p>
        </div>
      </div>
      ${e.error?A`<p class="chip bad alert">${h(W2,16)} ${e.error}</p>`:e.warning?A`<p class="chip warm alert">${h(W2,16)} Check the vacuum in the Shark app</p>`:v}
      <div class="facts">
        <div class="tile">
          <p class="label">${h(e.charging?n4:u2,14)} Battery</p>
          <p class="stat">${t!==void 0?`${t}%`:"\u2013"}</p>
          ${t!==void 0?A`<div class="meter ${i?"bad":""}"><div style="width:${Math.max(0,Math.min(100,t))}%"></div></div>`:v}
        </div>
        <div class="tile">
          <p class="label">${h(n9,14)} Wi-Fi</p>
          <p class="stat">${e.wifi!==void 0?x6(e.wifi):"\u2013"}</p>
          ${e.wifi!==void 0?A`<p class="muted tiny">${e.wifi} dBm</p>`:v}
        </div>
        <div class="tile">
          <p class="label">${h(K4,14)} Bin</p>
          <p class="stat">${e.emptyingBin?"Emptying":"OK"}</p>
        </div>
      </div>
      ${this._controls(e)} ${this._settings(e)}
    </section>`}_rooms(e){let t=e.activity!=="offline";return A`<section class="panel card">
      <div class="row"><h2 class="heading">Rooms</h2></div>
      ${e.rooms.length===0?A`<p class="empty">No rooms yet. Draw them on the map in the SharkClean app.</p>`:A`<div class="rooms">
            ${e.rooms.map(i=>A`<button class="room" ?disabled=${!t} @click=${()=>this._room(i.button)}>
                <b>${i.name}</b>
                <span class="muted tiny">${this._sent===i.button?"Sent":"Tap to clean"}</span>
              </button>`)}
          </div>`}
      ${e.rooms.length===1?A`<p class="muted tiny">The map is one big room. Split it in the SharkClean app to clean rooms on their own.</p>`:v}
    </section>`}_plan(e){let t=e.floorPlan,i=t?y(t,"entity_picture"):void 0;return!t||!i||!D(t)?v:A`<section class="panel card">
      <div class="row"><h2 class="heading">Floor plan</h2></div>
      <button class="plan" aria-label="Open the floor plan" @click=${()=>i1(this,t.entity_id)}>
        <img src=${this.hass.hassUrl(i)} alt=${`${e.name} floor plan`} />
      </button>
    </section>`}render(){let e=u6(this.hass);return e.length===0?A`<section class="panel card empty-card">
        ${h(j2,40)}
        <p>No robot vacuums yet.</p>
        <p class="muted small">Add your vacuum's integration to Home Assistant and it will show up here.</p>
      </section>`:A`${e.map(t=>A`<div class="columns">
        ${this._status(t)}
        <div class="stack">${this._rooms(t)} ${this._plan(t)}</div>
      </div>`)}`}static{this.styles=[U,J,F`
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
    `]}};G("hp-cleaning-view",u0);function h6(M){let e=[];for(let t of M){let i=Number.parseFloat(t.s);Number.isFinite(i)&&e.push({time:t.lu*1e3,value:i})}return e}function Z6(M,e,t){let i=[...M].sort((l,m)=>l.time-m.time),o=[],n=0,d=null;for(let l=0;l<t;l+=1){let m=e+l*36e5,x=m+36e5;for(;n<i.length&&(i[n]?.time??1/0)<m;)d=i[n]?.value??d,n+=1;let Z=[];for(;n<i.length&&(i[n]?.time??1/0)<x;){let S=i[n]?.value;S!==void 0&&Z.push(S),n+=1}Z.length>0?(o.push(Z.reduce((S,w)=>S+w,0)/Z.length),d=Z[Z.length-1]??d):o.push(d)}return o}function x0(M,e=.5){let t=M.flat().filter(n=>n!==null);if(t.length===0)return null;let i=Math.floor(Math.min(...t)-e),o=Math.ceil(Math.max(...t)+e);return[i,o===i?i+1:o]}function J5(M,e,t,[i,o]){let n=M.length>1?e/(M.length-1):0,d="",l=!1;return M.forEach((m,x)=>{if(m===null){l=!1;return}let Z=x*n,S=t-(m-i)/(o-i)*t;d+=`${l?"L":"M"}${Z.toFixed(1)},${S.toFixed(1)} `,l=!0}),d.trim()}function f6(M,e,t){if(!M)return"";let i=M.slice(1,M.indexOf(","));return`${M} L${e},${t} L${i},${t} Z`}function h0(M){for(let e=M.length-1;e>=0;e-=1){let t=M[e];if(t!=null)return t}return null}function X5(M){if(!M)return null;let e=Number.parseFloat(M.state);return Number.isFinite(e)?e:null}function C3(M){return Array.isArray(M.attributes.entity_id)}function a5(M,e){let t=M.entities[e];return t?t.area_id?t.area_id:t.device_id?M.devices[t.device_id]?.area_id??null:null:null}function H3(M){let e=new Map;for(let i of Object.keys(M.states)){if(!i.startsWith("light."))continue;let o=M.entities[i];if(!o||o.hidden||o.entity_category)continue;let n=a5(M,i);n&&e.set(n,[...e.get(n)??[],i])}let t=[];for(let i of Object.values(M.areas)){if(!i)continue;let o=(e.get(i.area_id)??[]).sort(),n=i.temperature_entity_id?X5(M.states[i.temperature_entity_id]):null,d=i.humidity_entity_id?X5(M.states[i.humidity_entity_id]):null;if(o.length===0&&i.temperature_entity_id==null)continue;let l=i.floor_id?M.floors[i.floor_id]:void 0,m=o.filter(x=>{let Z=M.states[x];return Z?.state==="on"&&!C3(Z)}).length;t.push({id:i.area_id,name:i.name,floor:l?.name??null,floorLevel:l?.level??Number.MAX_SAFE_INTEGER,temperature:n,humidity:d,lights:o,lightsOn:m})}return t.sort((i,o)=>i.floorLevel-o.floorLevel||i.name.localeCompare(o.name))}function Z0(M){return Object.values(M.states).filter(e=>e!==void 0&&e.entity_id.startsWith("light.")&&e.state==="on"&&!C3(e)).length}function f0(M,e){return e.lights.some(t=>M.states[t]?.state==="on")}function j1(M){let e=M.filter(t=>t!==null);return e.length===0?null:e.reduce((t,i)=>t+i,0)/e.length}function y2(M){if(!M)return!1;if(M.entity_id.startsWith("climate.")){if(M.state==="off"||M.state==="unavailable")return!1;let e=M.attributes.hvac_action;return typeof e=="string"?e==="heating":M.state==="heat"}return M.state==="on"}var S6=24,BH=10*6e4,g6=["#ffb547","#38e1ff","#b78cff","#3df5a0","#ff7eb6","#f4f1a6"],N1=600,n5=150,V3=60,S0=class extends R{constructor(){super();this._key="";this.lines=[],this.outdoor=null,this._indoor=[],this._outside=[],this._start=0,this._error=!1}static{this.properties={hass:{attribute:!1},lines:{attribute:!1},outdoor:{attribute:!1},_indoor:{state:!0},_outside:{state:!0},_start:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>{this._load()},BH)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer)}willUpdate(t){if(!t.has("lines")&&!t.has("outdoor")&&!t.has("hass"))return;let i=[...this.lines.map(o=>o.entityId),this.outdoor].join(",");this.hass&&i!==this._key&&(this._key=i,this._load())}async _load(){let t=this.hass;if(!t)return;let i=this.lines.map(d=>d.entityId);if(this.outdoor&&i.push(this.outdoor),i.length===0)return;let o=new Date;o.setMinutes(0,0,0),o.setHours(o.getHours()+1);let n=new Date(o.getTime()-S6*36e5);try{let d=await t.callWS({type:"history/history_during_period",start_time:n.toISOString(),end_time:new Date().toISOString(),entity_ids:i,minimal_response:!0,no_attributes:!0,significant_changes_only:!1}),l=m=>Z6(h6(d[m]??[]),n.getTime(),S6);this._indoor=this.lines.map((m,x)=>({...m,colour:g6[x%g6.length]??"#38e1ff",series:l(m.entityId)})),this._outside=this.outdoor?l(this.outdoor):[],this._start=n.getTime(),this._error=!1}catch(d){this._error=!0,console.warn("home-panel: history",d)}}_hourLabels(){if(!this._start)return[];let t=this.hass?.config.time_zone;return[0,6,12,18].map(i=>new Date(this._start+i*36e5).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:t}))}_gap(){let t=j1(this._indoor.map(n=>h0(n.series))),i=h0(this._outside);if(t===null||i===null)return null;let o=t-i;return`Indoors is ${Math.abs(o).toFixed(1)}\xB0 ${o>=0?"warmer":"cooler"} than outside`}render(){if(this._error)return A`<p class="empty">Temperature history is unavailable.</p>`;let t=x0(this._indoor.map(n=>n.series),.3),i=x0([this._outside],.3),o=this._gap();return A`
      <div class="legend">
        ${this._indoor.map(n=>A`<span><i style="background:${n.colour}"></i>${n.name}</span>`)}
        ${this.outdoor?A`<span><i class="dashed"></i>Outside</span>`:v}
      </div>
      ${t?A`<p class="scale">Indoor · ${t[0]}–${t[1]} °C</p>
            <svg
              viewBox="0 0 ${N1} ${n5}"
              preserveAspectRatio="none"
              class="indoor"
              role="img"
              aria-label="Indoor temperatures over the last 24 hours"
            >
              <g class="grid">
                <path d="M0 ${n5/4}H${N1}M0 ${n5/2}H${N1}M0 ${n5*3/4}H${N1}"></path>
              </g>
              ${this._indoor.map((n,d)=>t5`<path
                  d=${J5(n.series,N1,n5,t)}
                  fill="none"
                  stroke=${n.colour}
                  stroke-width=${d===0?2.4:2}
                  vector-effect="non-scaling-stroke"
                  class=${d===0?"lead":""}
                ></path>`)}
            </svg>`:A`<p class="empty">Waiting for temperature readings…</p>`}
      ${this.outdoor?A`<div class="scale row">
              <span>Outside${i?` \xB7 ${i[0]}\u2013${i[1]} \xB0C`:""}</span>
              <span class="spacer"></span>
              ${o?A`<span>${o}</span>`:v}
            </div>
            ${i?A`<svg
                  viewBox="0 0 ${N1} ${V3}"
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
                    d=${f6(J5(this._outside,N1,V3,i),N1,V3)}
                    fill="url(#outside-fill)"
                  ></path>
                  <path
                    d=${J5(this._outside,N1,V3,i)}
                    fill="none"
                    stroke="#7dd3fc"
                    stroke-width="2"
                    stroke-dasharray="5 4"
                    vector-effect="non-scaling-stroke"
                  ></path>
                </svg>`:A`<p class="empty">Outside history starts building once the sensor has readings.</p>`}`:v}
      <div class="hours">
        ${this._hourLabels().map(n=>A`<span>${n}</span>`)}<span>Now</span>
      </div>
    `}static{this.styles=[U,F`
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
    `]}};G("hp-temperature-chart",S0);function $H(M){return M===null?{label:"No sensor",tone:""}:M<16?{label:"Cold",tone:"cold"}:M<18?{label:"Chilly",tone:"cold"}:M<23?{label:"Comfortable",tone:"good"}:M<25?{label:"Warm",tone:"warm"}:{label:"Hot",tone:"hot"}}function RH(M){return M===null?"":M<35?"Dry":M>60?"Humid":"Good"}var g0=class extends R{static{this.properties={hass:{attribute:!1},config:{attribute:!1},now:{attribute:!1}}}constructor(){super(),this.now=new Date}_heaters(){let e=new Set(this.config.heater_entities);for(let t of Object.keys(this.hass.states))E(t)==="climate"&&e.add(t);return[...e].map(t=>this.hass.states[t]).filter(t=>t!==void 0)}_setTarget(e,t){let i=y(e,"temperature");if(i===void 0)return;let o=y(e,"min_temp")??5,n=y(e,"max_temp")??35,d=Math.min(n,Math.max(o,Math.round((i+t)*10)/10));this.hass.callService("climate","set_temperature",{temperature:d},{entity_id:e.entity_id})}_togglePower(e){if(E(e.entity_id)!=="climate"){this.hass.callService("homeassistant","toggle",{},{entity_id:e.entity_id});return}let t=y(e,"hvac_modes")??[],i=e.state==="off"?t.find(o=>o==="heat")??t.find(o=>o!=="off"):"off";i&&this.hass.callService("climate","set_hvac_mode",{hvac_mode:i},{entity_id:e.entity_id})}_autoOff(e){let t=this.hass.entities[e.entity_id]?.device_id;if(!t)return null;let i=S1(this.hass,t),o=i.find(l=>l.entity_id.endsWith("_auto_off_at"));if(D(o)){let l=new Date(o.state);if(Number.isFinite(l.getTime())&&l>this.now)return`Turns off at ${Y(l,this.hass.config.time_zone)}`}let n=i.find(l=>l.entity_id.endsWith("_auto_off_enabled")),d=i.find(l=>l.entity_id.endsWith("_turn_off_in"));return n?.state==="on"&&D(d)?`Auto-off after ${d.state} min`:null}_summary(e,t){let i=j1(e.map(l=>l.temperature)),o=j1(e.map(l=>l.humidity)),n=this.config.outdoor_temperature_entity?X5(this.hass.states[this.config.outdoor_temperature_entity]):null,d=t.filter(y2);return A`<section class="panel card">
      <h2 class="heading">Climate</h2>
      <div class="facts">
        <div class="tile"><p class="label">Indoors</p><p class="big cyan">${Q1(i)}</p></div>
        <div class="tile"><p class="label">Outside</p><p class="big">${Q1(n)}</p></div>
        <div class="tile">
          <p class="label">Humidity</p>
          <p class="big">${o===null?"\u2013":`${Math.round(o)}%`}</p>
          <p class="muted tiny">${RH(o)}</p>
        </div>
        <div class="tile ${d.length?"hot-tile":""}">
          <p class="label">Heating</p>
          <p class="big ${d.length?"red":""}">${d.length?"On":"Off"}</p>
          <p class="muted tiny">${d.length?d.map(z).join(" \xB7 "):"All heaters idle"}</p>
        </div>
      </div>
    </section>`}_heater(e){let t=E(e.entity_id)==="climate",i=e.state==="unavailable",o=t?e.state!=="off"&&!i:e.state==="on",n=y2(e),d=y(e,"current_temperature"),l=y(e,"temperature"),m=y(e,"target_temp_step")??.5,x=t?null:this._autoOff(e);return A`<div class="heater ${n?"heating":o?"on":""}">
      <div class="row">
        <span class="flame">${h(U3,26)}</span>
        <div class="grow">
          <p class="hname">${z(e)}</p>
          <p class="muted tiny">
            ${i?"Offline":n?"Heating":o?"On \xB7 idle":"Off"}${d!==void 0?` \xB7 room ${d}\xB0`:""}
          </p>
        </div>
        <button class="btn round" aria-label="More options" @click=${()=>i1(this,e.entity_id)}>
          ${h(O1,18)}
        </button>
        <button
          class="btn round ${o?"on":""}"
          ?disabled=${i}
          aria-pressed=${o?"true":"false"}
          aria-label=${`${z(e)} ${o?"off":"on"}`}
          @click=${()=>this._togglePower(e)}
        >
          ${h(K2,20)}
        </button>
      </div>
      ${t&&l!==void 0?A`<div class="target">
            <button class="btn round" ?disabled=${!o} aria-label="Lower target" @click=${()=>this._setTarget(e,-m)}>
              ${h(B4,18)}
            </button>
            <div class="tvalue">
              <p class="label">Target</p>
              <p class="big ${o?"amber":"muted"}">${l}°</p>
            </div>
            <button class="btn round" ?disabled=${!o} aria-label="Raise target" @click=${()=>this._setTarget(e,m)}>
              ${h(L2,18)}
            </button>
          </div>`:v}
      ${x?A`<p class="small amber">${x}</p>`:v}
    </div>`}_rooms(e,t){let i=o=>t.find(n=>a5(this.hass,n.entity_id)===o&&y2(n));return A`<section class="panel card">
      <h2 class="heading">Rooms</h2>
      <div class="grid" style="--min: 170px">
        ${e.filter(o=>o.temperature!==null||o.humidity!==null).map(o=>{let n=$H(o.temperature),d=i(o.id);return A`<div class="tile rtile ${n.tone}">
              <div class="row">
                <b class="grow">${o.name}</b>
                ${d?A`<span class="red" title="Heating">${h(U3,16)}</span>`:v}
              </div>
              <p class="big">${h(D5,20)}${Q1(o.temperature)}</p>
              <p class="muted small">
                ${o.humidity!==null?A`${h(I5,14)} ${Math.round(o.humidity)} % · `:v}<span class="tone">${n.label}</span>
              </p>
            </div>`})}
      </div>
    </section>`}render(){let e=H3(this.hass),t=this._heaters(),i=e.filter(o=>o.temperature!==null).map(o=>({entityId:this.hass.areas[o.id]?.temperature_entity_id??"",name:o.name}));return A`
      ${this._summary(e,t)}
      <div class="columns">
        <section class="panel card chart">
          <h2 class="heading">Last 24 hours</h2>
          <hp-temperature-chart .hass=${this.hass} .lines=${i} .outdoor=${this.config.outdoor_temperature_entity}></hp-temperature-chart>
        </section>
        <section class="panel card">
          <h2 class="heading">Heaters</h2>
          ${t.length?A`<div class="list">${t.map(o=>this._heater(o))}</div>`:A`<p class="empty">Choose heaters in the integration's settings.</p>`}
        </section>
      </div>
      ${this._rooms(e,t)}
    `}static{this.styles=[U,J,F`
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
    `]}};G("hp-climate-view",g0);function _6(M){let e=new Map,t=n=>{let d=M.areas[n];if(!d)return;let l=e.get(n);return l||(l={id:n,name:d.name,bulbs:[]},e.set(n,l)),l};for(let n of Object.values(M.states)){if(!n)continue;let d=E(n.entity_id);if(d!=="light"&&d!=="select")continue;let l=M.entities[n.entity_id];if(!l||l.hidden||l.entity_category)continue;let m=a5(M,n.entity_id);if(!m)continue;if(d==="select"){if(n.entity_id.endsWith("_scene")){let Z=t(m);Z&&(Z.scene=n)}continue}let x=t(m);x&&(C3(n)?x.group=n:x.bulbs.push(n))}let i=new Map;for(let n of e.values()){if(n.bulbs.length===0&&!n.group)continue;n.bulbs.sort((x,Z)=>x.entity_id.localeCompare(Z.entity_id));let d=M.areas[n.id]?.floor_id??null,l=d?M.floors[d]:void 0,m=i.get(d);m||(m={id:d,name:l?.name??"Other",level:l?.level??Number.MAX_SAFE_INTEGER,rooms:[]},i.set(d,m)),m.rooms.push(n)}let o=[...i.values()].sort((n,d)=>n.level-d.level);for(let n of o)n.rooms.sort((d,l)=>d.name.localeCompare(l.name));return o}function y6(M){if(M.state!=="on")return 0;let e=y(M,"brightness");return e===void 0?100:Math.round(e/255*100)}function b6(M){return(y(M,"supported_color_modes")??[]).some(t=>t!=="onoff")}function O6(M){let e=y(M,"rgb_color");return M.state!=="on"?"transparent":e&&e.length===3?`rgb(${e.join(",")})`:"#ffb547"}function _0(M){return M.bulbs.some(e=>e.state==="on")||M.group?.state==="on"}var y0=class extends R{static{this.properties={hass:{attribute:!1}}}_setAreas(e,t){e.length!==0&&this.hass.callService("light",t?"turn_on":"turn_off",{},{area_id:e})}_toggle(e){this.hass.callService("light","toggle",{},{entity_id:e.entity_id})}_brightness(e,t){let i=Number(t.target.value);if(i<=0){this.hass.callService("light","turn_off",{},{entity_id:e.entity_id});return}this.hass.callService("light","turn_on",{brightness_pct:i},{entity_id:e.entity_id})}_scene(e,t){this.hass.callService("select","select_option",{option:t},{entity_id:e.entity_id})}_bulb(e,t){let i=t.state==="on",o=t.state==="unavailable",n=y6(t);return A`<div class="bulb ${i?"on":""}" style="--glow:${O6(t)}">
      <button
        class="bulb-btn"
        ?disabled=${o}
        aria-pressed=${i?"true":"false"}
        aria-label=${`${z(t)} ${i?"on":"off"}`}
        @click=${()=>this._toggle(t)}
      >
        ${h(i?K3:o?Q3:Q2,22)}
      </button>
      <div class="grow">
        <div class="row between">
          <span class="ellipsis">${K5(z(t),e.name)}</span>
          <span class="muted tiny">${o?"Offline":i?`${n} %`:"Off"}</span>
        </div>
        ${b6(t)&&!o?A`<input
              type="range"
              min="0"
              max="100"
              step="5"
              .value=${String(n)}
              aria-label=${`${z(t)} brightness`}
              @change=${d=>this._brightness(t,d)}
            />`:v}
      </div>
    </div>`}_room(e){let t=_0(e),i=e.bulbs.filter(n=>n.state==="on").length,o=y(e.scene,"options")??[];return A`<section class="panel card room ${t?"lit":""}">
      <div class="row">
        <div class="grow">
          <h3 class="name">${e.name}</h3>
          <p class="muted small">
            ${e.bulbs.length?`${i} of ${e.bulbs.length} on`:t?"On":"Off"}
          </p>
        </div>
        ${e.group?A`<button class="btn round" aria-label="More options" @click=${()=>e.group&&i1(this,e.group.entity_id)}>
              ${h(O1,18)}
            </button>`:v}
        <button
          class="btn ${t?"warm":""}"
          aria-pressed=${t?"true":"false"}
          @click=${()=>this._setAreas([e.id],!t)}
        >
          ${h(E5,18)} ${t?"Turn off":"Turn on"}
        </button>
      </div>
      ${e.scene&&o.length?A`<div class="scenes" role="group" aria-label=${`${e.name} scenes`}>
            ${o.map(n=>A`<button
                class="scene ${e.scene?.state===n?"active":""}"
                @click=${()=>e.scene&&this._scene(e.scene,n)}
              >
                ${n}
              </button>`)}
          </div>`:v}
      <div class="bulbs">${e.bulbs.map(n=>this._bulb(e,n))}</div>
    </section>`}_floor(e){let t=e.rooms.map(o=>o.id),i=e.rooms.filter(_0).length;return A`<div class="floor">
      <div class="row floor-head">
        <h2 class="heading">${e.name}</h2>
        <span class="muted small">${i?`${i} room${i===1?"":"s"} lit`:"All off"}</span>
        <span class="spacer"></span>
        <button class="btn" @click=${()=>this._setAreas(t,!0)}>All on</button>
        <button class="btn" @click=${()=>this._setAreas(t,!1)}>All off</button>
      </div>
      <div class="rooms">${e.rooms.map(o=>this._room(o))}</div>
    </div>`}render(){let e=_6(this.hass),t=e.flatMap(n=>n.rooms.flatMap(d=>d.bulbs)),i=t.filter(n=>n.state==="on").length,o=e.flatMap(n=>n.rooms.map(d=>d.id));return e.length===0?A`<section class="panel empty-card">
        No lights are assigned to areas yet. Give each light an area in Settings → Devices & services and it will appear here.
      </section>`:A`
      <section class="panel card summary">
        <div class="row">
          <span class="glow-icon ${i?"lit":""}">${h(i?K3:Q2,34)}</span>
          <div>
            <h2 class="heading">Lighting</h2>
            <p class="muted small">${i} of ${t.length} lights on</p>
          </div>
          <span class="spacer"></span>
          <button class="btn danger" ?disabled=${i===0} @click=${()=>this._setAreas(o,!1)}>
            ${h(Q3,18)} Everything off
          </button>
        </div>
      </section>
      ${e.map(n=>this._floor(n))}
    `}static{this.styles=[U,J,F`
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
    `]}};G("hp-lighting-view",y0);function b0(M){let e=new Map;for(let t of M.flat()){let i=`${t.title}|${t.subtitle}`,o=e.get(i);(!o||!o.has_file&&t.has_file)&&e.set(i,t)}return[...e.values()].sort((t,i)=>t.date.localeCompare(i.date))}function w6(M){return M.on_remote&&M.on_local?"On remote and at home":M.on_remote?"On remote":M.on_local?"At home":null}function k6(M){let e=[];return M.some(t=>t.kind==="radarr"&&t.role==="active")&&e.push("movie"),M.some(t=>t.kind==="sonarr"&&t.role==="active")&&e.push("series"),e}var EH=20;function P6(M){let e=new Map;for(let t of M.flat()){let i=`${t.title}|${t.subtitle}`,o=e.get(i);(!o||t.event==="imported"&&o.event!=="imported"||t.event===o.event&&t.date>o.date)&&e.set(i,t)}return[...e.values()].sort((t,i)=>i.date.localeCompare(t.date)).slice(0,EH)}var FH=6e4,DH=1e4;function T6(M){return M.some(e=>(e.queue?.length??0)>0)?DH:FH}var O0=class extends R{static{this.properties={hass:{attribute:!1},kinds:{attribute:!1},_kind:{state:!0},_query:{state:!0},_results:{state:!0},_searching:{state:!0},_error:{state:!0},_adds:{state:!0}}}constructor(){super(),this.kinds=[],this._kind="movie",this._query="",this._searching=!1,this._adds={}}willUpdate(){this.kinds.length&&!this.kinds.includes(this._kind)&&(this._kind=this.kinds[0]??"movie")}_setKind(e){e!==this._kind&&(this._kind=e,this._results=void 0,this._adds={},this._query.trim()&&this._search())}async _search(){let e=this._query.trim();if(!(!e||this._searching)){this._searching=!0,this._error=void 0;try{let t=await this.hass.callWS({type:"home_panel/media/search",media:this._kind,query:e});this._results=t.results,this._adds={}}catch(t){this._error=B6(t)||"Search failed"}finally{this._searching=!1}}}async _add(e){this._adds={...this._adds,[e.id]:"adding"};try{await this.hass.callWS({type:"home_panel/media/add",media:this._kind,title_id:e.id}),this._adds={...this._adds,[e.id]:"added"}}catch(t){this._adds={...this._adds,[e.id]:B6(t)||"Couldn't add it"}}}_result(e){let t=w6(e),i=this._adds[e.id],o=this._kind==="movie"?x2:F5,n;return t?n=A`<span class="chip good">${h(G2,14)} ${t}</span>`:i==="added"?n=A`<span class="chip warm">Added · searching</span>`:i==="adding"?n=A`<button class="btn" disabled>Adding…</button>`:n=A`<button class="btn warm" @click=${()=>{this._add(e)}}>${h(L2,16)} Add</button>
        ${i?A`<p class="tiny red">${i}</p>`:v}`,A`<div class="result">
      <div class="poster">
        ${e.poster?A`<img src=${e.poster} alt="" loading="lazy" referrerpolicy="no-referrer" />`:A`<span>${h(o,30)}</span>`}
      </div>
      <div class="info">
        <p class="rtitle">${e.title}${e.year?A` <span class="muted">(${e.year})</span>`:v}</p>
        ${e.overview?A`<p class="muted tiny overview">${e.overview}</p>`:v}
        <div class="action">${n}</div>
      </div>
    </div>`}render(){return this.kinds.length?A`<section class="panel card">
      <div class="row">
        <span class="cyan">${h(w4,24)}</span>
        <h2 class="heading">Find something to watch</h2>
      </div>
      <form
        class="row search"
        @submit=${e=>{e.preventDefault(),this._search()}}
      >
        ${this.kinds.length>1?A`<div class="toggle" role="group" aria-label="Search for">
              ${this.kinds.map(e=>A`<button
                  type="button"
                  class="btn ${e===this._kind?"on":""}"
                  aria-pressed=${e===this._kind?"true":"false"}
                  @click=${()=>this._setKind(e)}
                >
                  ${e==="movie"?"Films":"TV"}
                </button>`)}
            </div>`:v}
        <input
          type="search"
          placeholder=${this._kind==="movie"?"Film title":"Series title"}
          .value=${this._query}
          maxlength="100"
          @input=${e=>{this._query=e.target.value}}
        />
        <button class="btn" type="submit" ?disabled=${this._searching||!this._query.trim()}>
          ${this._searching?"Searching\u2026":"Search"}
        </button>
      </form>
      ${this._error?A`<p class="small red">${this._error}</p>`:v}
      ${this._results?this._results.length?A`<div class="results">${this._results.map(e=>this._result(e))}</div>`:A`<p class="empty">Nothing found.</p>`:v}
    </section>`:v}static{this.styles=[U,J,F`
      :host {
        display: contents;
      }
      .search {
        gap: 8px;
        flex-wrap: wrap;
        margin-top: 10px;
      }
      .toggle {
        display: flex;
        gap: 6px;
      }
      input[type="search"] {
        flex: 1;
        min-width: 160px;
        min-height: 40px;
        padding: 0 12px;
        border-radius: 10px;
        border: 1px solid rgba(56, 225, 255, 0.35);
        background: rgba(56, 225, 255, 0.06);
        color: inherit;
        font: inherit;
        font-size: 14px;
      }
      .results {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 10px;
        margin-top: 12px;
      }
      .result {
        display: flex;
        gap: 10px;
        padding: 8px;
        border-radius: 12px;
        border: 1px solid var(--hp-line-soft);
      }
      .poster {
        flex: none;
        width: 64px;
        height: 96px;
        border-radius: 8px;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(56, 225, 255, 0.06);
        color: var(--hp-muted);
      }
      .poster img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .info {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
      }
      .rtitle {
        font-weight: 600;
      }
      .overview {
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .action {
        margin-top: auto;
      }
    `]}};function B6(M){return M&&typeof M=="object"&&"message"in M?String(M.message):""}G("hp-media-search",O0);var $6={sonarr:"Sonarr",radarr:"Radarr",qbittorrent:"qBittorrent"},w0=class extends R{constructor(){super();this._loading=!1;this._again=!1;this.now=new Date,this._error=!1}static{this.properties={hass:{attribute:!1},config:{attribute:!1},now:{attribute:!1},_servers:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this._load(),this._subscribe()}willUpdate(){this._subscribe()}_subscribe(){this._unsubscribe||!this.hass||!this.isConnected||(this._unsubscribe=this.hass.connection.subscribeMessage(()=>{this._load()},{type:"home_panel/media/subscribe"}).catch(t=>(console.warn("home-panel: media updates",t),()=>{})))}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._timer),this._unsubscribe?.then(t=>t()),this._unsubscribe=void 0}_schedule(){window.clearTimeout(this._timer),this.isConnected&&(this._timer=window.setTimeout(()=>{document.visibilityState==="visible"?this._load():this._schedule()},T6(this._servers??[])))}async _load(){if(this.hass){if(this._loading){this._again=!0;return}this._loading=!0;try{let t=await this.hass.callWS({type:"home_panel/media"});this._servers=t.servers,this._error=!1}catch(t){console.warn("home-panel: media",t),this._error=!0}finally{this._loading=!1}if(this._again){this._again=!1,this._load();return}this._schedule()}}_recent(t){return t.length===0?v:A`<section class="panel card">
      <div class="row">
        <span class="cyan">${h(f4,24)}</span>
        <h2 class="heading">Recently added</h2>
        <span class="spacer"></span>
        <span class="label">Last 24 hours</span>
      </div>
      <div class="posters">
        ${t.map(i=>A`<div class="release ${i.event==="imported"?"got":""}">
            <div class="poster">
              ${i.poster?A`<img src=${i.poster} alt="" loading="lazy" referrerpolicy="no-referrer" />`:A`<span>${h(x2,30)}</span>`}
              ${i.event==="imported"?A`<span class="got-badge" title="Ready to watch">${h(G2,18)}</span>`:v}
            </div>
            <p class="rtitle ellipsis" title=${i.title}>${i.title}</p>
            <p class="muted tiny ellipsis" title=${i.subtitle}>${i.subtitle}</p>
            <p class="tiny ${i.event==="imported"?"green":"cyan"}">
              ${i.event==="imported"?"Ready":"Downloading"} · ${v1(i.date,this.now)}
            </p>
          </div>`)}
      </div>
    </section>`}_players(){return Object.values(this.hass.states).filter(t=>t!==void 0&&t.entity_id.startsWith("media_player.")&&(t.state==="playing"||t.state==="paused"))}_plexServers(){return Object.values(this.hass.states).filter(t=>t!==void 0&&t.entity_id.startsWith("sensor.")&&y(t,"unit_of_measurement")==="watching")}_nowPlaying(){let t=this._players(),i=this._plexServers();return A`<section class="panel card">
      <div class="row">
        <span class="amber">${h(F4,24)}</span>
        <h2 class="heading">Now playing</h2>
        <span class="spacer"></span>
        ${i.map(o=>A`<span class="chip ${Number(o.state)>0?"warm":""}">
            ${z(o).replace(/(\.[a-z0-9-]+)+$/i,"")} · ${D(o)?`${o.state} watching`:"offline"}
          </span>`)}
      </div>
      ${t.length===0?A`<p class="empty">Nothing is playing.</p>`:A`<div class="playing">
            ${t.map(o=>{let n=y(o,"entity_picture"),d=y(o,"media_title")??"",l=y(o,"media_series_title"),m=y(o,"media_season"),x=y(o,"media_episode"),Z=y(o,"media_duration"),S=y(o,"media_position"),w=y(o,"username"),_=Z&&S!==void 0?Math.min(100,S/Z*100):0,L1=o.state==="paused";return A`<div class="np">
                ${n?A`<img src=${this.hass.hassUrl(n)} alt="" />`:A`<div class="poster-ph">${h(x2,28)}</div>`}
                <div class="grow">
                  <p class="label amber">${L1?"Paused":"Playing"} · ${z(o).replace(/^Plex \(|\)$/g,"")}${w?` \xB7 ${w}`:""}</p>
                  <p class="np-title">${l??d}</p>
                  ${l?A`<p class="muted small">${m!==void 0?`S${m} E${x??"?"} \xB7 `:""}${d}</p>`:v}
                  <div class="meter warm"><div style="width:${_}%"></div></div>
                  ${Z?A`<p class="muted tiny">${i5(Math.max(0,Z-(S??0)))} left</p>`:v}
                </div>
                <button
                  class="btn round"
                  aria-label=${L1?"Play":"Pause"}
                  @click=${()=>this.hass.callService("media_player","media_play_pause",{},{entity_id:o.entity_id})}
                >
                  ${h(L1?Z1:U1,20)}
                </button>
              </div>`})}
          </div>`}
    </section>`}_downloads(t){let i=t.filter(l=>l.kind==="qbittorrent"),o=t.filter(l=>l.role==="active"||l.kind==="qbittorrent").flatMap(l=>(l.queue??[]).map(m=>({...m,source:$6[l.kind]})));if(i.length===0&&o.length===0)return v;let n=i.reduce((l,m)=>l+(m.transfer?.download_speed??0),0),d=i.reduce((l,m)=>l+(m.transfer?.upload_speed??0),0);return A`<section class="panel card">
      <div class="row">
        <span class="cyan">${h(x4,24)}</span>
        <h2 class="heading">Downloads</h2>
        <span class="spacer"></span>
        ${i.length?A`<span class="chip on">${h(M4,14)} ${f2(n)}</span><span class="chip">${h(o4,14)} ${f2(d)}</span>`:v}
      </div>
      ${o.length===0?A`<p class="empty">Nothing downloading.</p>`:A`<div class="list">
            ${o.map(l=>A`<div class="item dl">
                <div class="grow">
                  <div class="row">
                    <span class="grow ellipsis"><b>${l.title}</b>${l.detail?A` <span class="muted">${l.detail}</span>`:v}</span>
                    <span class="small">${l.progress.toFixed(0)}%</span>
                  </div>
                  <div class="meter"><div style="width:${l.progress}%"></div></div>
                  <p class="muted tiny">
                    ${l.source} · ${l.status||"queued"}${l.speed?` \xB7 ${f2(l.speed)}`:""}${l.eta_seconds?` \xB7 ${i5(l.eta_seconds)} left`:""}${l.size?` \xB7 ${w1(l.size)}`:""}
                  </p>
                </div>
              </div>`)}
          </div>`}
    </section>`}_releases(t,i,o){let n=this.hass.config.time_zone;return A`<section class="panel card">
      <div class="row">
        <span class="violet">${h(i,24)}</span>
        <h2 class="heading">${t}</h2>
        <span class="spacer"></span>
        <span class="label">Next 14 days</span>
      </div>
      ${o.length===0?A`<p class="empty">Nothing due.</p>`:A`<div class="posters">
            ${o.map(d=>{let l=new Date(d.date),m=d.release==="TV";return A`<div class="release ${d.has_file?"got":""}">
                <div class="poster">
                  ${d.poster?A`<img src=${d.poster} alt="" loading="lazy" referrerpolicy="no-referrer" />`:A`<span>${h(i,30)}</span>`}
                  ${d.has_file?A`<span class="got-badge" title="Downloaded">${h(G2,18)}</span>`:v}
                </div>
                <p class="rtitle ellipsis" title=${d.title}>${d.title}</p>
                <p class="muted tiny ellipsis" title=${d.subtitle}>${d.subtitle}</p>
                <p class="tiny cyan">${S2(l,this.now,n)}${m?` \xB7 ${Y(l,n)}`:""}</p>
              </div>`})}
          </div>`}
    </section>`}_libraries(t){let i=t.filter(o=>o.library);return i.length===0?v:A`<section class="panel card">
      <div class="row"><span class="cyan">${h(Z4,24)}</span><h2 class="heading">Libraries</h2></div>
      <div class="grid" style="--min: 240px">
        ${i.map(o=>{let n=o.library;if(!n)return v;let d=o.kind==="sonarr";return A`<div class="tile lib">
            <div class="row">
              <b class="grow">${d?"TV":"Films"} · ${o.name}</b>
              <span class="chip ${o.role==="archive"?"":"on"}">${o.role==="archive"?"Archive":"Active"}</span>
            </div>
            <p><span class="big">${n.titles}</span> <span class="muted">${d?"series":"films"}</span></p>
            <p class="muted small">${n.files} ${d?"episodes":"downloaded"} · ${w1(n.size)}</p>
            ${n.storage.map(l=>{let m=l.total>0?(l.total-l.free)/l.total*100:0;return A`<div>
                <div class="meter ${m>90?"bad":m>75?"warm":""}"><div style="width:${m}%"></div></div>
                <p class="muted tiny">${w1(l.free)} free${l.total?` of ${w1(l.total)}`:""}</p>
              </div>`})}
          </div>`})}
      </div>
    </section>`}render(){let t=this._servers??[],i=t.filter(l=>!l.ok),o=b0(t.filter(l=>l.kind==="sonarr").map(l=>l.upcoming??[])),n=b0(t.filter(l=>l.kind==="radarr").map(l=>l.upcoming??[])),d=P6(t.map(l=>l.recent??[]));return A`
      ${this._nowPlaying()}
      <hp-media-search .hass=${this.hass} .kinds=${k6(t)}></hp-media-search>
      ${i.length?A`<section class="panel card warn">
            ${i.map(l=>A`<p class="row small">${h(T5,18)} ${$6[l.kind]} (${l.name}): ${l.error}</p>`)}
          </section>`:v}
      ${this._error?A`<section class="panel empty-card">Couldn't load media servers.</section>`:v}
      ${this._servers&&t.length===0?A`<section class="panel empty-card">
            Add the <b>Sonarr</b>, <b>Radarr</b> and <b>qBittorrent</b> integrations in Settings → Devices & services and they will appear here
            automatically. Servers on your home network are shown as archives.
          </section>`:v}
      ${!this._servers&&!this._error?A`<section class="panel empty-card">Loading media servers…</section>`:v}
      ${this._downloads(t)} ${this._recent(d)}
      ${t.some(l=>l.kind==="sonarr")?this._releases("Coming up \xB7 TV",F5,o):v}
      ${t.some(l=>l.kind==="radarr")?this._releases("Coming up \xB7 Films",x2,n):v}
      ${this._libraries(t)}
    `}static{this.styles=[U,J,F`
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
    `]}};G("hp-media-view",w0);var a2=FC(E6(),1);var F6=`/* required styles */\r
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
`;var D6="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas",IH=`${D6}/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}`,zH=`${D6}/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}`,WH="Map &copy; Esri, HERE, Garmin, &copy; OpenStreetMap contributors",UH=600,GH=1800,QH=5*6e4,k0=class extends R{constructor(){super();this._layers=[];this.compact=!1,this._index=0,this._playing=!0}static{this.properties={hass:{attribute:!1},compact:{type:Boolean},_radar:{state:!0},_index:{state:!0},_playing:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this._refresh=window.setInterval(()=>{this._load()},QH)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._refresh),window.clearTimeout(this._timer),this._resize?.disconnect(),this._map?.remove(),this._map=void 0,this._layers=[]}firstUpdated(){let t=this.renderRoot.querySelector(".map");if(!t||!this.hass)return;let i=[this.hass.config.latitude,this.hass.config.longitude];this._map=a2.default.map(t,{center:i,zoom:this.compact?7:8,minZoom:5,maxZoom:10,zoomControl:!this.compact,attributionControl:!0,scrollWheelZoom:!this.compact}),this._map.createPane("labels");let o=this._map.getPane("labels");o&&(o.style.zIndex="450",o.style.pointerEvents="none"),a2.default.tileLayer(IH,{attribution:WH,maxZoom:16,className:"base-tiles"}).addTo(this._map),a2.default.tileLayer(zH,{pane:"labels",maxZoom:16}).addTo(this._map),a2.default.circleMarker(i,{radius:6,color:"#38e1ff",weight:2,fillColor:"#38e1ff",fillOpacity:.9,className:"home-marker"}).addTo(this._map),a2.default.circle(i,{radius:4e3,color:"#38e1ff",weight:1,opacity:.45,fill:!1,interactive:!1}).addTo(this._map),this._resize=new ResizeObserver(()=>this._map?.invalidateSize()),this._resize.observe(t),this._load()}updated(t){(t.has("_index")||t.has("_radar"))&&this._showFrame(),(t.has("_playing")||t.has("_radar"))&&this._schedule()}async _load(){if(!(!this.hass||!this._map))try{let t=await this.hass.callWS({type:"home_panel/radar"});this._error=void 0,this._setFrames(t)}catch(t){this._error="Radar unavailable right now",console.warn("home-panel: radar",t)}}_setFrames(t){let i=this._map;if(i){for(let o of this._layers)o.remove();this._layers=t.frames.map(o=>a2.default.tileLayer(o.tile_url,{opacity:0,maxNativeZoom:t.max_zoom,maxZoom:10,attribution:t.attribution,className:"radar-frame"}).addTo(i)),this._radar=t,this._index=Math.max(t.frames.length-1,0)}}_showFrame(){this._layers.forEach((t,i)=>t.setOpacity(i===this._index?.75:0))}_schedule(){window.clearTimeout(this._timer);let t=this._layers.length;if(!this._playing||t<2)return;let i=this._index===t-1;this._timer=window.setTimeout(()=>{this._index=(this._index+1)%t},i?GH:UH)}_togglePlay(){this._playing=!this._playing}_seek(t){this._playing=!1,this._index=Number(t.target.value)}_frameLabel(){let t=this._radar?.frames[this._index];if(!t)return"";let i=new Date(t.time*1e3).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:this.hass?.config.time_zone});return this._index===(this._radar?.frames.length??0)-1?`${i} \xB7 latest`:i}render(){let t=this._radar?.frames.length??0;return A`
      <div class="wrap">
        <div class="map" role="img" aria-label="Rain radar map around home"></div>
        ${this._error?A`<p class="error">${this._error}</p>`:v}
      </div>
      <div class="controls">
        <button
          class="play"
          @click=${this._togglePlay}
          aria-label=${this._playing?"Pause radar loop":"Play radar loop"}
        >
          ${h(this._playing?U1:Z1,18)}
        </button>
        <input
          type="range"
          min="0"
          max=${Math.max(t-1,0)}
          .value=${String(this._index)}
          @input=${this._seek}
          aria-label="Radar time"
        />
        <span class="time">${this._frameLabel()}</span>
      </div>
      <div class="legend" aria-hidden="true">
        Light<span class="scale"></span>Heavy
      </div>
    `}static{this.styles=[U5(F6),U,F`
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
    `]}};G("hp-radar-map",k0);var KH=9e4;function e3(M,e){for(let t of e){let i=t?M.entities[t]?.device_id:void 0;if(!i)continue;let o=S1(M,i).find(n=>E(n.entity_id)==="sensor"&&y(n,"category")!==void 0);if(o)return o}}function N6(M){return M==="ding"?"ring":M==="motion"?"motion":null}function P0(M){if(!M)return null;let e=new Date(M);return Number.isFinite(e.getTime())?e:null}function t3(M,e,t){let i=P0(e?E(e.entity_id)==="event"?e.state:e.last_changed:void 0),o=t&&N6(y(t,"category"))===M?P0(t.state):null;return i?o&&o>i?o:i:o}function I6(M,e){let t=e.filter(o=>!M.some(n=>n.kind===o.kind&&Math.abs(n.when.getTime()-o.when.getTime())<KH)),i=new Set;return[...M,...t].filter(o=>{let n=`${o.kind}@${o.when.getTime()}`;return i.has(n)?!1:(i.add(n),!0)}).sort((o,n)=>n.when.getTime()-o.when.getTime())}function z6(M){let e=[],t;for(let i of M){i.a&&"category"in i.a&&(t=i.a.category);let o=N6(t),n=P0(i.s);o&&n&&e.push({kind:o,when:n})}return e}var jH=1e4;function s1(M,e){return M?.attributes[e]}var T0=class extends R{static{this.properties={hass:{attribute:!1},config:{attribute:!1},hourly:{attribute:!1},nowcast:{attribute:!1},now:{attribute:!1},_cameraTick:{state:!0}}}constructor(){super(),this.hourly=[],this.now=new Date,this._cameraTick=0}connectedCallback(){super.connectedCallback(),this._cameraTimer=window.setInterval(()=>{document.visibilityState==="visible"&&(this._cameraTick+=1)},jH)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._cameraTimer)}_openWeather(){this.dispatchEvent(new CustomEvent("hp-navigate",{detail:"weather",bubbles:!0,composed:!0}))}async _toggleRoom(e){let t=f0(this.hass,e)?"turn_off":"turn_on";await this.hass.callService("light",t,{},{area_id:e.id})}async _toggleControl(e){let[t]=e.entity_id.split(".");if(t==="climate"){let i=s1(e,"hvac_modes")??[],o=e.state==="off"?i.find(n=>n==="heat")??i.find(n=>n!=="off"):"off";if(!o)return;await this.hass.callService("climate","set_hvac_mode",{hvac_mode:o},{entity_id:e.entity_id});return}await this.hass.callService("homeassistant","toggle",{},{entity_id:e.entity_id})}_state(e){return this.hass.formatEntityState?.(e)??e.state}_name(e){return s1(e,"friendly_name")??e.entity_id}_weatherCard(){let e=this.config.weather_entity?this.hass.states[this.config.weather_entity]:void 0,t=this.hass.config.time_zone,i=s1(e,"temperature"),o=s1(e,"apparent_temperature"),n=s1(e,"humidity"),d=s1(e,"wind_speed"),l=s1(e,"wind_speed_unit")??"km/h";return A`
      <section class="panel card weather">
        <div class="row">
          <h2 class="heading">Weather</h2>
          <span class="spacer"></span>
          <button class="link" @click=${this._openWeather}>Open ${h(R5,16)}</button>
        </div>
        ${e?A`<div class="row now">
              <span class="cond">${h(o2(e.state),54)}</span>
              <div>
                <p class="display big">${i??"\u2013"}<small> °C</small></p>
                <p class="muted small">
                  ${M2(e.state)}${o!==void 0?A` · feels like ${o}°`:v}
                </p>
              </div>
              <span class="spacer"></span>
              <p class="facts muted">
                Humidity <b>${n??"\u2013"} %</b><br />Wind <b>${d??"\u2013"} ${l}</b>
              </p>
            </div>`:A`<p class="empty">Choose a weather entity in the integration's settings.</p>`}
        ${this.nowcast?A`<p class="nowcast ${this.nowcast.raining_now?"wet":""}">${this.nowcast.summary}</p>`:v}
        <hp-radar-map compact .hass=${this.hass}></hp-radar-map>
        ${this.hourly.length?A`<div>
              <p class="label">Hourly forecast</p>
              <div class="hourly">
                ${this.hourly.slice(0,8).map(m=>A`<div>
                    <span class="muted">${r5(m.datetime,t)}</span>
                    ${h(o2(m.condition),20)}
                    <b>${m.temperature!==void 0?Math.round(m.temperature):"\u2013"}°</b>
                    <span class="rain">${m.precipitation??0} mm</span>
                  </div>`)}
              </div>
            </div>`:v}
      </section>
    `}_liveCard(e){let t=j1(e.map(S=>S.temperature)),i=j1(e.map(S=>S.humidity)),n=this.config.heater_entities.map(S=>this.hass.states[S]).filter(S=>S!==void 0).filter(y2),d=e.filter(S=>S.temperature!==null),l=[...d].sort((S,w)=>(w.temperature??0)-(S.temperature??0))[0],m=[...d].sort((S,w)=>(S.temperature??0)-(w.temperature??0))[0],x=d.map(S=>({entityId:this.hass.areas[S.id]?.temperature_entity_id??"",name:S.name})),Z=this.config.status_entities.map(S=>this.hass.states[S]).filter(S=>S!==void 0);return A`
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
            <g class="windows ${Z0(this.hass)>0?"lit":""}"><rect x="258" y="212" width="18" height="14" rx="2"></rect><rect x="324" y="212" width="18" height="14" rx="2"></rect></g>
            <path class="ground" d="M120 270 H480"></path>
          </svg>
          <div class="ring top amber-ring">
            <div><p class="label">Lights</p><p class="display value amber">${Z0(this.hass)} on</p></div>
          </div>
          <div class="ring left cyan-ring">
            <div>
              <p class="label">Indoor avg</p>
              <p class="display value cyan">${Q1(t)}</p>
              ${i!==null?A`<p class="muted tiny">${Math.round(i)} % RH</p>`:v}
            </div>
          </div>
          <div class="ring right ${n.length?"hot-ring":"idle-ring"}">
            <div>
              <p class="label">Heating</p>
              <p class="display value ${n.length?"hot":""}">${n.length?"ON":"OFF"}</p>
              <p class="muted tiny">${n.length?n.map(S=>this._name(S)).join(" \xB7 "):"All heaters idle"}</p>
            </div>
          </div>
        </div>
        <div class="stats">
          ${l?A`<div class="tile"><p class="label">Warmest</p><p class="stat">${l.name} ${Q1(l.temperature)}</p></div>`:v}
          ${m&&m!==l?A`<div class="tile"><p class="label">Coolest</p><p class="stat">${m.name} ${Q1(m.temperature)}</p></div>`:v}
          ${Z.map(S=>A`<div class="tile"><p class="label">${this._name(S)}</p><p class="stat">${this._state(S)}</p></div>`)}
        </div>
        <div class="tile chart">
          <p class="label bright">Temperature · 24 hours</p>
          <hp-temperature-chart .hass=${this.hass} .lines=${x} .outdoor=${this.config.outdoor_temperature_entity}></hp-temperature-chart>
        </div>
      </section>
    `}_doorCard(){let e=this.config.camera_entity?this.hass.states[this.config.camera_entity]:void 0,t=s1(e,"entity_picture"),i=this.config.doorbell_entity?this.hass.states[this.config.doorbell_entity]:void 0,o=this.config.motion_entity?this.hass.states[this.config.motion_entity]:void 0,n=e3(this.hass,[this.config.doorbell_entity,this.config.motion_entity,this.config.camera_entity]),d=(l,m)=>{let x=t3(l,m,n);return x?v1(x.toISOString(),this.now):"\u2013"};return!e&&!i?v:A`
      <section class="panel card">
        <div class="row"><h2 class="heading">Front door</h2><span class="spacer"></span><span class="label">${e?"Camera":""}</span></div>
        <div class="camera">
          ${t&&e?.state!=="unavailable"?A`<img src=${`${this.hass.hassUrl(t)}&t=${this._cameraTick}`} alt="Front door camera" />`:A`<span class="cam-empty">${h($5,36)}<span>Camera unavailable</span></span>`}
        </div>
        <div class="events">
          ${i?A`<div class="tile"><p class="label">Last ring</p><p class="stat">${d("ring",i)}</p></div>`:v}
          ${o?A`<div class="tile"><p class="label">Motion</p><p class="stat">${d("motion",o)}</p></div>`:v}
        </div>
      </section>
    `}_controlsCard(){let e=this.config.control_entities.map(t=>this.hass.states[t]).filter(t=>t!==void 0);return e.length===0?v:A`
      <section class="panel card">
        <h2 class="heading">Controls</h2>
        <div class="controls">
          ${e.map(t=>{let i=t.entity_id.startsWith("climate.")?t.state!=="off":t.state==="on",o=t.state==="unavailable",n=s1(t,"current_temperature");return A`<button
              class="control ${i?"on":""}"
              ?disabled=${o}
              aria-pressed=${i?"true":"false"}
              @click=${()=>this._toggleControl(t)}
            >
              <span class="cname">${this._name(t)}</span>
              <span class="badge">${o?"OFFLINE":i?"ON":"OFF"}</span>
              <span class="muted tiny">${n!==void 0?`Room ${n}\xB0`:this._state(t)}</span>
            </button>`})}
        </div>
      </section>
    `}_roomsCard(e){return A`
      <section class="panel card">
        <div class="row">
          <h2 class="heading">Rooms</h2>
          <span class="spacer"></span>
          <span class="label">Tap a room to switch its lights</span>
        </div>
        <div class="rooms">
          ${e.map(t=>{let i=f0(this.hass,t),o=t.temperature!==null&&t.temperature>=23,n=t.temperature!==null&&t.temperature<18;return A`<button
              class="room ${i?"lit":""}"
              ?disabled=${t.lights.length===0}
              aria-pressed=${i?"true":"false"}
              @click=${()=>this._toggleRoom(t)}
            >
              <span class="rtop"><b>${t.name}</b><span class="rl">${h(i?E5:Q2,18)}</span></span>
              <span class="display rtemp">${t.temperature!==null?A`${h(D5,16)} ${t.temperature.toFixed(1)} °C`:"\u2014"}</span>
              <span class="muted small">${t.humidity!==null?A`${h(I5,14)} ${Math.round(t.humidity)} %`:t.lights.length?`${t.lights.length} light${t.lights.length===1?"":"s"}`:""}</span>
              <span class="comfort ${o?"warm":n?"cold":""}">${t.temperature===null?i?"Lights on":"Lights off":o?"Warm":n?"Chilly":"Comfortable"}</span>
            </button>`})}
        </div>
      </section>
    `}_mediaCard(){let e=Object.values(this.hass.states).filter(t=>t!==void 0&&t.entity_id.startsWith("media_player.")&&(t.state==="playing"||t.state==="paused"));return e.length===0?v:A`
      <section class="panel card">
        <div class="row"><h2 class="heading">Now playing</h2></div>
        <div class="media">
          ${e.map(t=>{let i=s1(t,"entity_picture"),o=s1(t,"media_title")??"",n=s1(t,"media_series_title"),d=s1(t,"media_duration"),l=s1(t,"media_position"),m=d&&l!==void 0?Math.min(100,l/d*100):0;return A`<div class="now-playing">
              ${i?A`<img src=${this.hass.hassUrl(i)} alt="" />`:A`<div class="poster"></div>`}
              <div class="np-text">
                <p class="label amber">${t.state==="paused"?"Paused":"Playing"} · ${this._name(t)}</p>
                <p class="np-title">${n??o}</p>
                ${n?A`<p class="muted small">${o}</p>`:v}
                <div class="bar"><div style="width:${m}%"></div></div>
              </div>
            </div>`})}
        </div>
      </section>
    `}render(){let e=H3(this.hass);return A`
      <div class="top">
        ${this._weatherCard()} ${this._liveCard(e)}
        <div class="side">${this._doorCard()} ${this._controlsCard()}</div>
      </div>
      ${this._roomsCard(e)} ${this._mediaCard()}
    `}static{this.styles=[U,F`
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
    `]}};G("hp-overview",T0);var qH=3e3,W6=48,YH=4e3,B0=class extends R{constructor(){super();this._eventKey="";this.now=new Date,this._tick=0}static{this.properties={hass:{attribute:!1},config:{attribute:!1},now:{attribute:!1},_tick:{state:!0},_activity:{state:!0},_confirm:{state:!0}}}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>{document.visibilityState==="visible"&&(this._tick+=1)},qH)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer),window.clearTimeout(this._confirmTimer)}_eventIds(){return[this.config.doorbell_entity,this.config.motion_entity].filter(t=>!!t)}_sensor(){return e3(this.hass,[this.config.doorbell_entity,this.config.motion_entity,this.config.camera_entity])}willUpdate(t){if(!t.has("hass")||!this.hass)return;let i=[...this._eventIds(),this._sensor()?.entity_id??""].map(o=>`${o}=${this.hass.states[o]?.state??""}`).join(",");i!==this._eventKey&&(this._eventKey=i,this._loadActivity())}async _loadActivity(){let t=this._eventIds(),i=this._sensor()?.entity_id;if(t.length===0&&!i){this._activity=[];return}let o=new Date(Date.now()-W6*36e5);try{let[n,d]=await Promise.all([t.length?this.hass.callWS({type:"logbook/get_events",start_time:o.toISOString(),entity_ids:t}):Promise.resolve([]),i?this.hass.callWS({type:"history/history_during_period",start_time:o.toISOString(),entity_ids:[i],minimal_response:!1,no_attributes:!1,significant_changes_only:!1}):Promise.resolve({})]),l=n.filter(x=>x.state!==void 0&&x.state!=="unavailable"&&x.state!=="unknown").map(x=>({kind:x.entity_id===this.config.doorbell_entity?"ring":"motion",when:new Date(x.when*1e3)})),m=z6(i?d[i]??[]:[]).filter(x=>x.when>=o);this._activity=I6(l,m)}catch(n){console.warn("home-panel: activity",n),this._activity=[]}}_confirmThen(t,i){if(this._confirm!==t){this._confirm=t,window.clearTimeout(this._confirmTimer),this._confirmTimer=window.setTimeout(()=>{this._confirm=void 0},YH);return}this._confirm=void 0,i()}_call(t,i,o,n={}){this.hass.callService(t,i,n,{entity_id:o})}_volume(t){let i=y(t,"min")??0,o=y(t,"max")??100,n=y(t,"step")??1;return A`<label class="volume">
      <span class="row small">${h(Y4,16)} ${z(t)}<span class="spacer"></span><b>${t.state}</b></span>
      <input
        type="range"
        min=${i}
        max=${o}
        step=${n}
        .value=${t.state}
        ?disabled=${!D(t)}
        @change=${d=>this._call("number","set_value",t.entity_id,{value:Number(d.target.value)})}
      />
    </label>`}_camera(){let t=this.config.camera_entity?this.hass.states[this.config.camera_entity]:void 0;if(!t)return v;let i=y(t,"entity_picture"),o=this.hass.entities[t.entity_id]?.device_id,n=o?S1(this.hass,o):[],d=n.find(_=>y(_,"device_class")==="battery"),l=n.filter(_=>E(_.entity_id)==="switch"),m=n.filter(_=>E(_.entity_id)==="number"&&_.entity_id.includes("volume")),x=this.config.doorbell_entity?this.hass.states[this.config.doorbell_entity]:void 0,Z=this.config.motion_entity?this.hass.states[this.config.motion_entity]:void 0,S=this._sensor(),w=(_,L1)=>{let Y1=t3(_,L1,S);return Y1?v1(Y1.toISOString(),this.now):"\u2013"};return A`<section class="panel card camera-card">
      <div class="row">
        <h2 class="heading">${o?f1(this.hass,o):z(t)}</h2>
        <span class="spacer"></span>
        ${d?A`<span class="chip ${Number(d.state)<=20?"bad":""}">${h(u2,14)} ${d.state}%</span>`:v}
      </div>
      <button class="camera" aria-label="Watch the live view" @click=${()=>i1(this,t.entity_id)}>
        ${i&&D(t)?A`<img src=${`${this.hass.hassUrl(i)}&t=${this._tick}`} alt="Front door camera snapshot" />
              <span class="live">${h(Z1,18)} Watch live</span>`:A`<span class="cam-empty">${h($5,40)}<span>Camera unavailable</span><span class="tiny">Re-authenticate the camera's integration if this persists.</span></span>`}
      </button>
      <div class="facts">
        <div class="tile"><p class="label">${h(B5,14)} Last ring</p><p class="stat">${w("ring",x)}</p></div>
        <div class="tile"><p class="label">${h(j3,14)} Last motion</p><p class="stat">${w("motion",Z)}</p></div>
      </div>
      ${l.map(_=>{let L1=_.state==="on";return A`<div class="item">
          <span class="grow">${z(_)}</span>
          <button class="btn ${L1?"on":""}" ?disabled=${!D(_)} aria-pressed=${L1?"true":"false"} @click=${()=>this._call("homeassistant","toggle",_.entity_id)}>
            ${L1?"On":"Off"}
          </button>
        </div>`})}
      ${m.map(_=>this._volume(_))}
    </section>`}_activityCard(){let t=this.hass.config.time_zone,i=this._activity,o="";return A`<section class="panel card">
      <div class="row"><h2 class="heading">Activity</h2><span class="spacer"></span><span class="label">Last ${W6} hours</span></div>
      ${i?i.length===0?A`<p class="empty">No rings or motion.</p>`:A`<div class="list timeline">
              ${i.slice(0,40).map(n=>{let d=S2(n.when,this.now,t),l=d!==o?A`<p class="label day">${d}</p>`:v;return o=d,A`${l}<div class="item ${n.kind}">
                  <span class="dot">${h(n.kind==="ring"?B5:j3,18)}</span>
                  <span class="grow">${n.kind==="ring"?"Doorbell rang":"Motion at the door"}</span>
                  <span class="muted small">${Y(n.when,t)}</span>
                </div>`})}
            </div>`:A`<p class="empty">Loading…</p>`}
    </section>`}_sirensCard(){let t=a0(this.hass,"siren").map(o=>this.hass.states[o]).filter(o=>o!==void 0);if(t.length===0)return v;let i=t.filter(o=>o.state==="on");return A`<section class="panel card">
      <div class="row">
        <h2 class="heading">Sirens</h2>
        <span class="spacer"></span>
        ${i.length?A`<button class="btn danger" @click=${()=>i.forEach(o=>this._call("siren","turn_off",o.entity_id))}>
              ${h(E1,18)} Silence all
            </button>`:v}
      </div>
      <div class="list">
        ${t.map(o=>{let n=o.state==="on",d=`siren:${o.entity_id}`,l=this.hass.entities[o.entity_id]?.device_id,m=l?S1(this.hass,l).find(x=>E(x.entity_id)==="select"&&x.entity_id.includes("sound")):void 0;return A`<div class="item ${n?"sounding":""}">
            <span class=${n?"red":"muted"}>${h(B5,22)}</span>
            <div class="grow">
              <p>${z(o)}</p>
              <p class="muted tiny">${D(o)?n?"Sounding":m?`Sound: ${m.state}`:"Quiet":"Offline"}</p>
            </div>
            ${n?A`<button class="btn danger" @click=${()=>this._call("siren","turn_off",o.entity_id)}>${h(E1,18)} Stop</button>`:A`<button class="btn" ?disabled=${!D(o)} @click=${()=>this._confirmThen(d,()=>this._call("siren","turn_on",o.entity_id))}>
                  ${this._confirm===d?"Tap again to sound":"Test"}
                </button>`}
            <button class="btn round" aria-label="More options" @click=${()=>i1(this,o.entity_id)}>${h(O1,18)}</button>
          </div>`})}
      </div>
    </section>`}_peopleCard(){let t=a0(this.hass,"person").map(o=>this.hass.states[o]).filter(o=>o!==void 0);if(t.length===0)return v;let i=t.filter(o=>o.state==="home").length;return A`<section class="panel card">
      <div class="row">
        <span class=${i?"green":"muted"}>${h(W4,26)}</span>
        <h2 class="heading">People</h2>
        <span class="spacer"></span>
        <span class="muted small">${i?`${i} home`:"Nobody home"}</span>
      </div>
      <div class="people">
        ${t.map(o=>{let n=y(o,"entity_picture"),d=o.state==="home";return A`<div class="person ${d?"home":""}">
            ${n?A`<img src=${this.hass.hassUrl(n)} alt="" />`:A`<span class="avatar">${h(d?e4:t4,28)}</span>`}
            <b>${z(o)}</b>
            <span class="muted tiny">${this.hass.formatEntityState?.(o)??o.state}</span>
          </div>`})}
      </div>
    </section>`}render(){return A`
      <div class="columns">
        ${this._camera()}
        <div class="stack">${this._peopleCard()} ${this._activityCard()}</div>
      </div>
      ${this._sirensCard()}
    `}static{this.styles=[U,J,F`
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
    `]}};G("hp-security-view",B0);var d5=["critical","high","medium","low","unknown"];function U6(M){let e=new Map;for(let t of M){let i=e.get(t.group)??[];i.push(t),e.set(t.group,i)}return[...e.entries()].sort(([t],[i])=>t===""?1:i===""?-1:t.localeCompare(i))}function s5(M){return/^[a-z]+-[a-z]+-([a-z]+\d+)$/i.exec(M)?.[1]??M}function G6(M,e){let t=new Map,i=[];for(let o of e){let n=o.kind==="ping"?M.find(d=>!t.has(d)&&(o.name===d||s5(o.name)===s5(d))):void 0;n?t.set(n,o):i.push(o)}return{pings:t,rest:i}}function Q6(M){let e=Math.max(1,...M.filter(t=>t!==null));return M.map(t=>t===null?null:Math.max(.08,t/e))}function $0(M){return M===null?"\u2013":M>=1e3?`${(M/1e3).toFixed(1)} s`:`${Math.round(M)} ms`}function R0(M){return M===null?"\u2013":M===100?"100%":`${M.toFixed(M>=99?2:1)}%`}function K6(M,e=75,t=90){return M===null?"":M>=t?"bad":M>=e?"warm":""}function j6(M){return d5.reduce((e,t)=>e+M.security[t],0)}function q6(M){let e={critical:0,high:0,medium:0,low:0,unknown:0,upgrades:0};for(let t of M){for(let i of d5)e[i]+=t.security[i];e.upgrades+=t.upgrades.major+t.upgrades.minor}return e}function Y6(M){return M.days_left<=30?"bad":M.days_left<=60?"warm":"good"}function J6(M){return M<0?`expired ${-M} day${M===-1?"":"s"} ago`:`${M} day${M===1?"":"s"}`}function r3(M){return M===null?"":new Date(M*1e3).toISOString()}var JH=3e4,XH={ping:"Ping",tcp:"TCP",http:"HTTP"},X6=6,E0=class extends R{static{this.properties={hass:{attribute:!1},now:{attribute:!1},_data:{state:!0},_error:{state:!0},_open:{state:!0},_allCredentials:{state:!0}}}constructor(){super(),this.now=new Date,this._error=!1,this._open=new Set,this._allCredentials=!1}connectedCallback(){super.connectedCallback(),this._load(),this._timer=window.setInterval(()=>{document.visibilityState==="visible"&&this._load()},JH)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer)}async _load(){if(this.hass)try{this._data=await this.hass.callWS({type:"home_panel/servers"}),this._error=!1}catch(e){console.warn("home-panel: servers",e),this._error=!0}}_toggle(e){let t=new Set(this._open);t.has(e)?t.delete(e):t.add(e),this._open=t}_summary(e){let t=e.checks,i=t.filter(Z=>Z.status==="down").length,o=e.grafana,n=o?.alerts.length??0,d=o?.hosts??[],l=d.filter(Z=>!Z.reporting).length,m=d.flatMap(Z=>Z.apps).filter(Z=>!Z.up).length,x=i===0&&n===0&&l===0&&m===0;return A`<section class="panel card hero ${x?"ok":"bad"}">
      <div class="row">
        <span class=${x?"green":"red"}>${h(q2,30)}</span>
        <div class="grow">
          <h2 class="heading">${x?"Everything is up":"Something needs a look"}</h2>
          <p class="muted small">Checks run from Home Assistant every minute. Grafana metrics refresh every 2 minutes.</p>
        </div>
      </div>
      <div class="chips">
        ${t.length?A`<span class="chip ${i?"bad":"good"}">${t.length-i}/${t.length} checks up</span>`:v}
        ${o?A`<span class="chip ${l?"bad":"good"}">${d.length-l}/${d.length} servers reporting</span>
              <span class="chip ${m?"bad":"good"}">${m?`${m} app${m===1?"":"s"} down`:"All apps up"}</span>
              <span class="chip ${n?"warm":"good"}">${n?`${n} alert${n===1?"":"s"} firing`:"No alerts"}</span>`:v}
      </div>
    </section>`}_alerts(e){return e.alerts.length===0?v:A`<section class="panel card warn">
      <div class="row">
        <span class="red">${h(r4,24)}</span>
        <h2 class="heading">Firing alerts</h2>
      </div>
      <div class="list">
        ${e.alerts.map(t=>A`<div class="item">
            <span class="chip ${t.severity==="critical"?"bad":"warm"}">${t.severity}</span>
            <span class="grow ellipsis"><b>${t.name}</b></span>
            <span class="muted small">${[t.application,t.host?s5(t.host):""].filter(Boolean).join(" \xB7 ")}</span>
          </div>`)}
      </div>
    </section>`}_spark(e){let t=Q6(e.history);return A`<div class="spark" aria-hidden="true">
      ${t.map(i=>i===null?A`<i class="fail"></i>`:A`<i style="height:${Math.round(i*100)}%"></i>`)}
    </div>`}_checkDetail(e){if(e.status==="pending")return"Waiting for the first run";let t=e.since?` \xB7 ${e.status==="up"?"up":"down"} since ${v1(r3(e.since),this.now).replace(/ ago$/,"")}`:"";return`${e.detail}${t}`}_checks(e,t){return e.length===0?t?v:A`<section class="panel empty-card">
            Add ping, TCP or HTTP checks in Settings → Devices & services → Home Panel → Configure → <b>Add a server check</b>.
          </section>`:A`<section class="panel card">
      <div class="row">
        <span class="cyan">${h(y4,24)}</span>
        <h2 class="heading">Checks</h2>
        <span class="spacer"></span>
        <span class="label">Latency · last hour</span>
      </div>
      <div class="grid checks" style="--min: 290px">
        ${U6(e).map(([i,o])=>A`<div class="tile group-card ${o.some(n=>n.status==="down")?"has-down":""}">
            <p class="label">${i||"Other"}</p>
            ${o.map(n=>A`<div class="crow check" title="${n.target}\n${this._checkDetail(n)}">
                <span class="dot ${n.status}"></span>
                <span class="grow ellipsis">${n.name} <span class="muted tiny">${XH[n.kind]}</span></span>
                ${n.uptime!==null&&n.uptime<100?A`<span class="amber tiny">${R0(n.uptime)}</span>`:v}
                ${this._spark(n)}
                <b class="lat ${n.status==="down"?"red":""}">${n.status==="down"?"down":$0(n.latency_ms)}</b>
              </div>`)}
          </div>`)}
      </div>
    </section>`}_meter(e,t,i=""){return A`<div class="metric">
      <div class="row"><span class="muted small grow">${e}</span><b class="small">${t===null?"\u2013":`${t.toFixed(0)}%`}</b></div>
      <div class="meter ${K6(t)}"><div style="width:${t??0}%"></div></div>
      ${i?A`<p class="muted tiny">${i}</p>`:v}
    </div>`}_host(e,t){let i=this._open.has(e.host),o=e.apps.filter(l=>!l.up),n=t?.status==="down",d=e.reporting&&!n;return A`<div class="tile host ${d?"":"silent"}">
      <div class="row">
        <span class="dot ${d?"up":"down"}"></span>
        <b class="grow">${s5(e.host)}</b>
        <span class="muted tiny">${e.reporting?e.uptime!==null?`up ${i5(e.uptime)}`:"":"not reporting"}</span>
      </div>
      ${t?A`<div class="crow ping" title="${t.target}\n${this._checkDetail(t)}">
            <span class="muted tiny grow">Ping ${t.uptime!==null?`\xB7 ${R0(t.uptime)}`:""}</span>
            ${this._spark(t)}
            <b class="lat ${n?"red":""}">${n?"down":$0(t.latency_ms)}</b>
          </div>`:v}
      ${this._meter("CPU",e.cpu,e.load!==null?`load ${e.load} \xB7 ${e.cores} cores`:"")}
      ${this._meter("Memory",e.memory,e.memory_total?`of ${w1(e.memory_total)}`:"")}
      ${this._meter("Disk",e.disk,e.disk_total?`of ${w1(e.disk_total)}`:"")}
      ${e.apps.length?A`<div class="apps">
            ${e.apps.map(l=>A`<span class="chip ${l.up?"good":"bad"}">${l.name}</span>`)}
          </div>`:v}
      ${o.length?A`<p class="red tiny">${o.map(l=>l.name).join(", ")} down</p>`:v}
      ${e.containers.length?A`<button class="btn toggle" @click=${()=>this._toggle(e.host)} aria-expanded=${i?"true":"false"}>
              ${h(u4,18)} ${e.containers.length} containers ${h(i?p4:A4,18)}
            </button>
            ${i?A`<div class="containers">
                  ${e.containers.map(l=>A`<div class="crow">
                      <span class="grow ellipsis" title=${l.name}>${l.name}</span>
                      <span class="muted tiny">${l.cpu===null?"\u2013":`${l.cpu}%`}</span>
                      <span class="small">${l.memory===null?"\u2013":w1(l.memory,0)}</span>
                    </div>`)}
                </div>`:v}`:v}
    </div>`}_hosts(e,t){return e.hosts.length===0?v:A`<section class="panel card">
      <div class="row">
        <span class="violet">${h(q2,24)}</span>
        <h2 class="heading">Servers</h2>
      </div>
      <div class="grid" style="--min: 230px">${e.hosts.map(i=>this._host(i,t.get(i.host)))}</div>
    </section>`}_dependencies(e){let t=e.dependencies;if(t.length===0)return v;let i=q6(t);return A`<section class="panel card">
      <div class="row">
        <span class="amber">${h(R4,24)}</span>
        <h2 class="heading">Dependencies</h2>
        <span class="spacer"></span>
        ${e.dependencies_checked?A`<span class="label">Checked ${v1(r3(e.dependencies_checked),this.now)}</span>`:v}
      </div>
      <div class="chips">
        ${d5.filter(o=>i[o]>0).map(o=>A`<span class="chip sev-${o}">${i[o]} ${o}</span>`)}
        <span class="chip">${i.upgrades} upgrades</span>
      </div>
      <div class="list">
        ${t.map(o=>A`<div class="item repo">
            <span class="grow ellipsis"><b>${o.repository}</b> <span class="muted tiny">${o.branch}</span></span>
            <span class="sev">
              ${j6(o)===0?A`<span class="muted tiny">no security fixes</span>`:d5.filter(n=>o.security[n]>0).map(n=>A`<span class="pill sev-${n}" title=${n}>${o.security[n]}</span>`)}
            </span>
            <span class="muted tiny ups">
              ${o.upgrades.major?A`<b class="amber">${o.upgrades.major} major</b> · `:v}${o.upgrades.minor} minor
            </span>
          </div>`)}
      </div>
    </section>`}_credentials(e){let t=e.credentials;if(t.length===0)return v;let i=this._allCredentials?t:t.slice(0,X6);return A`<section class="panel card">
      <div class="row">
        <span class="cyan">${h(_4,24)}</span>
        <h2 class="heading">Entra credentials</h2>
        <span class="spacer"></span>
        ${e.credentials_checked?A`<span class="label">Checked ${v1(r3(e.credentials_checked),this.now)}</span>`:v}
      </div>
      <div class="list">
        ${i.map(o=>A`<div class="item">
            <div class="grow">
              <p class="ellipsis"><b>${o.app}</b></p>
              <p class="muted tiny ellipsis">${o.kind} · ${o.name}</p>
            </div>
            <span class="chip ${Y6(o)}">${J6(o.days_left)}</span>
          </div>`)}
      </div>
      ${t.length>X6?A`<button class="btn toggle" @click=${()=>this._allCredentials=!this._allCredentials}>
            ${this._allCredentials?"Show fewer":`Show all ${t.length}`}
          </button>`:v}
    </section>`}render(){let e=this._data;if(!e)return this._error?A`<section class="panel empty-card">Couldn't load the Servers page.</section>`:A`<section class="panel empty-card">Loading servers…</section>`;let t=e.grafana,i=t?.hosts??[],{pings:o,rest:n}=G6(i.map(d=>d.host),e.checks);return A`
      ${this._summary(e)}
      ${t?this._alerts(t):v}
      ${t?this._hosts(t,o):v}
      ${this._checks(n,o.size>0)}
      ${e.grafana_error?A`<section class="panel card warn"><p class="small">Grafana: ${e.grafana_error}</p></section>`:v}
      ${e.grafana_configured?v:A`<section class="panel empty-card">
            Connect Grafana in Home Panel → Configure → <b>Grafana metrics</b> to see server load, containers, alerts,
            dependencies and Entra credentials.
          </section>`}
      ${t?A`<div class="columns">${this._dependencies(t)} ${this._credentials(t)}</div>`:v}
    `}static{this.styles=[U,J,F`
      .grow {
        flex: 1;
        min-width: 0;
      }
      .chips,
      .apps {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 10px;
      }
      .hero.ok {
        border-color: rgba(61, 245, 160, 0.35);
      }
      .hero.bad {
        border-color: rgba(255, 92, 122, 0.5);
      }
      .warn {
        border-color: rgba(255, 181, 71, 0.5);
      }
      .group {
        margin: 12px 0 6px;
      }
      .dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        flex: none;
        background: var(--hp-muted);
      }
      .dot.up {
        background: var(--hp-green);
        box-shadow: 0 0 8px var(--hp-green);
      }
      .dot.down {
        background: var(--hp-red);
        box-shadow: 0 0 8px var(--hp-red);
      }
      .group-card {
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 10px 12px;
      }
      .group-card.has-down {
        border-color: rgba(255, 92, 122, 0.5);
      }
      .group-card .label {
        margin: 0 0 2px;
      }
      .check .dot {
        width: 8px;
        height: 8px;
      }
      .lat {
        width: 52px;
        text-align: right;
        flex: none;
        font-size: 13px;
      }
      .spark {
        display: flex;
        align-items: flex-end;
        width: 72px;
        height: 16px;
        flex: none;
      }
      .spark i {
        flex: 1;
        min-height: 2px;
        background: rgba(78, 205, 255, 0.55);
      }
      .spark i.fail {
        height: 100%;
        background: rgba(255, 92, 122, 0.7);
      }
      .host {
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 12px;
      }
      .host.silent {
        border-color: rgba(255, 92, 122, 0.5);
      }
      .metric .meter {
        margin: 4px 0 2px;
      }
      .toggle {
        align-self: flex-start;
        gap: 6px;
        font-size: 13px;
        margin-top: 8px;
      }
      .containers {
        display: flex;
        flex-direction: column;
        gap: 4px;
        max-height: 260px;
        overflow-y: auto;
      }
      .crow {
        display: flex;
        gap: 10px;
        align-items: center;
        font-size: 13px;
      }
      .crow .small {
        width: 64px;
        text-align: right;
      }
      .repo .sev {
        display: flex;
        gap: 4px;
      }
      .ups {
        width: 120px;
        text-align: right;
        flex: none;
      }
      .pill {
        min-width: 22px;
        padding: 1px 6px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 600;
        text-align: center;
      }
      .sev-critical {
        background: rgba(255, 92, 122, 0.25);
        color: #ff9fb0;
      }
      .sev-high {
        background: rgba(255, 140, 80, 0.22);
        color: #ffbf99;
      }
      .sev-medium {
        background: rgba(255, 181, 71, 0.2);
        color: #ffe2b0;
      }
      .sev-low,
      .sev-unknown {
        background: rgba(140, 160, 200, 0.18);
        color: var(--hp-muted);
      }
      @media (max-width: 640px) {
        .spark {
          display: none;
        }
      }
    `]}};G("hp-servers-view",E0);var i3=20;function C8(M){let e=[];for(let t of Object.values(M.states)){if(!t||E(t.entity_id)!=="sensor"||y(t,"device_class")!=="battery")continue;let i=Number.parseFloat(t.state);if(!Number.isFinite(i))continue;let o=M.entities[t.entity_id]?.device_id;e.push({entity:t,name:o?f1(M,o):z(t),level:i})}return e.sort((t,i)=>t.level-i.level)}var CV=new Set(["update","button","event","scene","notify","image","tts","stt"]);function H8(M){let e=new Map;for(let i of Object.values(M.entities)){if(!i?.device_id||i.entity_category||i.hidden||CV.has(E(i.entity_id)))continue;let o=M.states[i.entity_id];if(!o)continue;let n=e.get(i.device_id)??{total:0,down:[]};n.total+=1,o.state==="unavailable"&&n.down.push(o.entity_id),e.set(i.device_id,n)}let t=[];for(let[i,o]of e)o.total>0&&o.down.length===o.total&&t.push({deviceId:i,name:f1(M,i),entities:o.down});return t.sort((i,o)=>i.name.localeCompare(o.name))}function V8(M){return Object.values(M.states).filter(e=>e!==void 0&&E(e.entity_id)==="update"&&e.state==="on").sort((e,t)=>z(e).localeCompare(z(t)))}var F0=class extends R{static{this.properties={hass:{attribute:!1},now:{attribute:!1}}}constructor(){super(),this.now=new Date}_sensor(e){return this.hass.states[e]}_updates(){let e=V8(this.hass);return A`<section class="panel card">
      <div class="row">
        <span class=${e.length?"amber":"green"}>${h($4,24)}</span>
        <h2 class="heading">Updates</h2>
        <span class="spacer"></span>
        <span class="chip ${e.length?"warm":"good"}">${e.length||"Up to date"}</span>
      </div>
      ${e.length===0?A`<p class="empty">Everything is up to date.</p>`:A`<div class="list">
            ${e.map(t=>A`<button class="item link" @click=${()=>i1(this,t.entity_id)}>
                <span class="grow ellipsis">${y(t,"title")||z(t)}</span>
                <span class="muted small">${y(t,"installed_version")??""} → <b class="amber">${y(t,"latest_version")??""}</b></span>
              </button>`)}
          </div>
          <p class="muted tiny">Tap an update to read its release notes and install it.</p>`}
    </section>`}_when(e){if(!D(e))return"\u2013";let t=new Date(e.state);if(!Number.isFinite(t.getTime()))return e.state;let i=this.hass.config.time_zone;return`${S2(t,this.now,i)} ${Y(t,i)}`}_backups(){let e=this._sensor("sensor.backup_last_successful_automatic_backup"),t=this._sensor("sensor.backup_next_scheduled_automatic_backup"),i=this._sensor("sensor.backup_last_successful_automatic_backup_size"),o=this._sensor("sensor.backup_backup_manager_state");if(!e&&!t)return v;let n=D(e)?new Date(e.state):null,d=!n||this.now.getTime()-n.getTime()>2*864e5,l=m=>m?this.hass.formatEntityState?.(m)??m.state:"\u2013";return A`<section class="panel card">
      <div class="row">
        <span class=${d?"red":"green"}>${h(i4,24)}</span>
        <h2 class="heading">Backups</h2>
        <span class="spacer"></span>
        <span class="chip ${d?"bad":"good"}">${d?"Overdue":"OK"}</span>
      </div>
      <div class="facts">
        <div class="tile"><p class="label">Last backup</p><p class="stat">${n?v1(n.toISOString(),this.now):"Never"}</p></div>
        <div class="tile"><p class="label">Next</p><p class="stat">${this._when(t)}</p></div>
        <div class="tile"><p class="label">Size</p><p class="stat">${D(i)?`${Number(i.state).toFixed(0)} MiB`:"\u2013"}</p></div>
        <div class="tile"><p class="label">Status</p><p class="stat">${l(o)}</p></div>
      </div>
    </section>`}_network(){let e=Object.values(this.hass.states).find(n=>n!==void 0&&E(n.entity_id)==="binary_sensor"&&n.entity_id.includes("wan_status")),t=Object.values(this.hass.states).filter(n=>n!==void 0&&y(n,"device_class")==="data_rate"&&E(n.entity_id)==="sensor");if(!e&&t.length===0)return v;let i=e?.state==="on",o=n=>{let d=Number.parseFloat(n.state),l=y(n,"unit_of_measurement")??"",m={"B/s":1,"KiB/s":1024,"kB/s":1e3,"MiB/s":1024**2,"MB/s":1e3**2};return Number.isFinite(d)?d*(m[l]??1):0};return A`<section class="panel card">
      <div class="row">
        <span class=${i?"green":"red"}>${h(z4,24)}</span>
        <h2 class="heading">Internet</h2>
        <span class="spacer"></span>
        ${e?A`<span class="chip ${i?"good":"bad"}">${i?"Connected":"Down"}</span>`:v}
      </div>
      <div class="facts">
        ${t.map(n=>A`<div class="tile">
            <p class="label">${z(n).replace(/^.*?(download|upload)/i,"$1")}</p>
            <p class="stat">${D(n)?f2(o(n)):"\u2013"}</p>
          </div>`)}
      </div>
    </section>`}_offline(){let e=H8(this.hass);return A`<section class="panel card">
      <div class="row">
        <span class=${e.length?"red":"green"}>${h(e.length?G3:d4,24)}</span>
        <h2 class="heading">Devices</h2>
        <span class="spacer"></span>
        <span class="chip ${e.length?"bad":"good"}">${e.length?`${e.length} offline`:"All online"}</span>
      </div>
      ${e.length===0?A`<p class="empty">Every device is responding.</p>`:A`<div class="list">
            ${e.map(t=>A`<button class="item link" @click=${()=>t.entities[0]&&i1(this,t.entities[0])}>
                <span class="red">${h(G3,18)}</span>
                <span class="grow ellipsis">${t.name}</span>
                <span class="muted tiny">${t.entities.length} entit${t.entities.length===1?"y":"ies"}</span>
              </button>`)}
          </div>`}
    </section>`}_batteries(){let e=C8(this.hass);if(e.length===0)return v;let t=e.filter(i=>i.level<=i3).length;return A`<section class="panel card">
      <div class="row">
        <span class=${t?"red":"green"}>${h(t?a4:u2,24)}</span>
        <h2 class="heading">Batteries</h2>
        <span class="spacer"></span>
        <span class="chip ${t?"bad":"good"}">${t?`${t} low`:"All good"}</span>
      </div>
      <div class="list">
        ${e.map(i=>A`<div class="item">
            <div class="grow">
              <div class="row"><span class="grow ellipsis">${i.name}</span><b class=${i.level<=i3?"red":""}>${i.level}%</b></div>
              <div class="meter ${i.level<=i3?"bad":i.level<=40?"warm":""}"><div style="width:${i.level}%"></div></div>
            </div>
          </div>`)}
      </div>
    </section>`}render(){return A`
      <div class="columns">${this._updates()} ${this._backups()}</div>
      <div class="columns">${this._offline()} ${this._batteries()} ${this._network()}</div>
    `}static{this.styles=[U,J,F`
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
    `]}};G("hp-system-view",F0);function q1(M,e){return M?.attributes[e]}var D0=class extends R{static{this.properties={hass:{attribute:!1},config:{attribute:!1},hourly:{attribute:!1},daily:{attribute:!1},nowcast:{attribute:!1}}}constructor(){super(),this.hourly=[],this.daily=[]}_nowcastChart(e){let t=this.hass.config.time_zone,i=Math.max(1,...e.steps.map(o=>o.precipitation));return A`
      <div class="nowcast">
        ${e.steps.map((o,n)=>A`<div class="bar-col" title="${o.precipitation} mm">
            <div class="bar" style="height:${Math.max(2,o.precipitation/i*100)}%"></div>
            <span>${n%2===0?r5(o.time,t):""}</span>
          </div>`)}
      </div>
    `}_daily(){if(this.daily.length===0)return v;let e=this.daily.map(l=>l.templow??l.temperature??0),t=this.daily.map(l=>l.temperature??0),i=Math.min(...e),o=Math.max(...t),n=Math.max(1,o-i),d=this.hass.config.time_zone;return A`
      <section class="panel card">
        <h2 class="heading">Next 7 days</h2>
        <ul class="days">
          ${this.daily.slice(0,7).map((l,m)=>{let x=l.templow??l.temperature??0,Z=l.temperature??x;return A`<li>
              <span class="day">${m===0?"Today":$9(l.datetime,d)}</span>
              <span class="dicon">${h(o2(l.condition),22,M2(l.condition))}</span>
              <span class="low">${Math.round(x)}°</span>
              <span class="range">
                <span style="left:${(x-i)/n*100}%;right:${100-(Z-i)/n*100}%"></span>
              </span>
              <span class="high">${Math.round(Z)}°</span>
              <span class="pp">${l.precipitation?`${l.precipitation} mm`:""}</span>
            </li>`})}
        </ul>
      </section>
    `}render(){let e=this.config.weather_entity?this.hass.states[this.config.weather_entity]:void 0,t=this.hass.config.time_zone,i=q1(e,"wind_bearing");return A`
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
            ${e?A`<div class="row">
                    <span class="cond">${h(o2(e.state),60)}</span>
                    <div>
                      <p class="display big">${q1(e,"temperature")??"\u2013"}<small> °C</small></p>
                      <p class="muted">${M2(e.state)}</p>
                    </div>
                  </div>
                  <div class="facts">
                    <div class="tile"><p class="label">Humidity</p><p class="stat">${q1(e,"humidity")??"\u2013"} %</p></div>
                    <div class="tile">
                      <p class="label">Wind</p>
                      <p class="stat">${h(Y2,16)} ${q1(e,"wind_speed")??"\u2013"} ${q1(e,"wind_speed_unit")??""}${i!==void 0?` ${E9(i)}`:""}</p>
                    </div>
                    <div class="tile"><p class="label">Pressure</p><p class="stat">${q1(e,"pressure")??"\u2013"} ${q1(e,"pressure_unit")??""}</p></div>
                    <div class="tile"><p class="label">Dew point</p><p class="stat">${q1(e,"dew_point")??"\u2013"}°</p></div>
                  </div>`:A`<p class="empty">Choose a weather entity in the integration's settings.</p>`}
          </section>
          <section class="panel card">
            <div class="row"><h2 class="heading">Rain · next 3 hours</h2>${h(J4,18)}</div>
            ${this.nowcast?A`<p class="summary ${this.nowcast.raining_now?"wet":""}">${this.nowcast.summary}</p>
                  ${this._nowcastChart(this.nowcast)}`:A`<p class="empty">Loading the rain forecast…</p>`}
          </section>
        </div>
      </div>
      ${this.hourly.length?A`<section class="panel card">
            <h2 class="heading">Next 24 hours</h2>
            <div class="hours">
              ${this.hourly.slice(0,24).map(o=>A`<div>
                  <span class="muted">${r5(o.datetime,t)}</span>
                  ${h(o2(o.condition),22)}
                  <b>${o.temperature!==void 0?Math.round(o.temperature):"\u2013"}°</b>
                  <span class="rain">${o.precipitation??0} mm</span>
                </div>`)}
            </div>
          </section>`:v}
      ${this._daily()}
    `}static{this.styles=[U,F`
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
    `]}};G("hp-weather-view",D0);var t8=[{id:"overview",label:"Overview",icon:q4},{id:"lighting",label:"Lighting",icon:b4},{id:"climate",label:"Climate",icon:Q4},{id:"appliances",label:"Appliances",icon:N5},{id:"security",label:"Security",icon:U4},{id:"cleaning",label:"Cleaning",icon:j2},{id:"media",label:"Media",icon:E4},{id:"calendar",label:"Calendar",icon:U2},{id:"weather",label:"Weather",icon:t9},{id:"servers",label:"Servers",icon:q2,admin:!0},{id:"system",label:"System",icon:v4,admin:!0}],L8="home-panel:page";function e8(M){return t8.some(e=>e.id===M)}var HV=15e3,VV=10*6e4,N0=class extends R{constructor(){super();this._unsubs=[];this._started=!1;this.narrow=!1;let t=window.localStorage.getItem(L8);this._page=e8(t)?t:"overview",this._hourly=[],this._daily=[],this._now=new Date,P9()}static{this.properties={hass:{attribute:!1},narrow:{type:Boolean},_page:{state:!0},_config:{state:!0},_configError:{state:!0},_hourly:{state:!0},_daily:{state:!0},_nowcast:{state:!0},_now:{state:!0}}}connectedCallback(){super.connectedCallback(),this._clock=window.setInterval(()=>{this._now=new Date},HV),this._started&&this._start()}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._clock),this._stop()}willUpdate(t){t.has("hass")&&this.hass&&!this._started&&(this._started=!0,this._start())}updated(t){(t.has("_page")||t.has("narrow"))&&this.renderRoot.querySelector(".tabs .active")?.scrollIntoView({inline:"center",block:"nearest"})}_start(){this._loadConfig(),this._loadNowcast(),window.clearInterval(this._nowcastTimer),this._nowcastTimer=window.setInterval(()=>{this._loadNowcast()},VV)}_stop(){window.clearInterval(this._nowcastTimer);for(let t of this._unsubs)t.then(i=>i()).catch(()=>{});this._unsubs=[]}async _loadConfig(){if(this.hass)try{this._config=await this.hass.callWS({type:"home_panel/config"}),this._configError=void 0,this._subscribeForecasts()}catch(t){this._configError="Home Panel isn't set up. Add the Home Panel integration in Settings.",console.warn("home-panel: config",t)}}_subscribeForecasts(){let t=this.hass,i=this._config?.weather_entity;if(!(!t||!i))for(let o of["hourly","daily"])this._unsubs.push(t.connection.subscribeMessage(n=>{let d=n.forecast??[];o==="hourly"?this._hourly=d:this._daily=d},{type:"weather/subscribe_forecast",entity_id:i,forecast_type:o}).catch(n=>(console.warn(`home-panel: ${o} forecast`,n),()=>{})))}async _loadNowcast(){if(this.hass)try{this._nowcast=await this.hass.callWS({type:"home_panel/nowcast"})}catch(t){console.warn("home-panel: nowcast",t)}}_pages(){let t=this.hass?.user?.is_admin===!0;return t8.filter(i=>!i.admin||t)}_go(t){this._page=t,window.localStorage.setItem(L8,t),this.renderRoot.querySelector("main")?.scrollTo({top:0})}_onNavigate(t){e8(t.detail)&&this._go(t.detail)}_toggleMenu(){this.dispatchEvent(new Event("hass-toggle-menu",{bubbles:!0,composed:!0}))}_unavailableCount(){if(!this.hass)return 0;let t=[...this._config?.heater_entities??[],...this._config?.control_entities??[],...this._config?.status_entities??[]];return new Set(t).size===0?0:[...new Set(t)].filter(i=>{let o=this.hass?.states[i]?.state;return o===void 0||o==="unavailable"}).length}_header(){let t=this.hass;if(!t)return v;let i=t.config.time_zone,o=this._config?.weather_entity?t.states[this._config.weather_entity]:void 0,n=t.user?.name?.split(" ")[0];return A`
      <header class="panel header">
        ${this.narrow?A`<button class="icon-btn" @click=${this._toggleMenu} aria-label="Open Home Assistant menu">${h(T4)}</button>`:v}
        <span class="brand display">${this.narrow?Y(this._now,i):"HOME"}</span>
        <span class="muted greet">${R9(this._now,i)}${n?`, ${n}`:""}</span>
        <span class="spacer"></span>
        ${o?A`<span class="fact"><span class="label">Outside</span> ${o.attributes.temperature} °C · ${M2(o.state)}</span>
              <span class="fact wide"><span class="label">Humidity</span> ${o.attributes.humidity} %</span>
              <span class="fact wide"><span class="label">Wind</span> ${o.attributes.wind_speed} ${o.attributes.wind_speed_unit}</span>`:v}
      </header>
    `}_nav(){let t=this.hass?.config.time_zone,i=this._unavailableCount();return A`
      <nav class="panel nav" aria-label="Home Panel pages">
        <div class="logo">${h(g4,40)}</div>
        ${this._pages().map(o=>A`<button
            class="nav-btn ${this._page===o.id?"active":""}"
            aria-current=${this._page===o.id?"page":"false"}
            @click=${()=>this._go(o.id)}
          >
            ${h(o.icon,20)}<span>${o.label}</span>
          </button>`)}
        <span class="spacer"></span>
        <div class="clock">
          <p class="display time">${Y(this._now,t)}</p>
          <p class="muted date">${B9(this._now,t)}</p>
        </div>
        <div class="status">
          <span><b class="ok">●</b> Home Assistant connected</span>
          ${i?A`<span><b class="warn">●</b> ${i} panel device${i===1?"":"s"} offline</span>`:A`<span><b class="ok">●</b> All panel devices online</span>`}
        </div>
      </nav>
    `}_view(t){let i=this.hass;if(!i)return v;switch(this._pages().some(n=>n.id===this._page)?this._page:"overview"){case"lighting":return A`<hp-lighting-view .hass=${i}></hp-lighting-view>`;case"climate":return A`<hp-climate-view .hass=${i} .config=${t} .now=${this._now}></hp-climate-view>`;case"appliances":return A`<hp-appliances-view .hass=${i} .config=${t} .now=${this._now}></hp-appliances-view>`;case"security":return A`<hp-security-view .hass=${i} .config=${t} .now=${this._now}></hp-security-view>`;case"cleaning":return A`<hp-cleaning-view .hass=${i}></hp-cleaning-view>`;case"media":return A`<hp-media-view .hass=${i} .config=${t} .now=${this._now}></hp-media-view>`;case"calendar":return A`<hp-calendar-view .hass=${i} .config=${t} .now=${this._now}></hp-calendar-view>`;case"servers":return A`<hp-servers-view .hass=${i} .now=${this._now}></hp-servers-view>`;case"system":return A`<hp-system-view .hass=${i} .now=${this._now}></hp-system-view>`;case"weather":return A`<hp-weather-view
          .hass=${i}
          .config=${t}
          .hourly=${this._hourly}
          .daily=${this._daily}
          .nowcast=${this._nowcast}
        ></hp-weather-view>`;default:return A`<hp-overview
          .hass=${i}
          .config=${t}
          .hourly=${this._hourly}
          .nowcast=${this._nowcast}
          .now=${this._now}
          @hp-navigate=${this._onNavigate}
        ></hp-overview>`}}render(){if(!this.hass)return v;let t=this._configError?A`<section class="panel notice">${this._configError}</section>`:this._config?this._view(this._config):A`<section class="panel notice">Loading…</section>`;return A`
      <div class="layout ${this.narrow?"narrow":""}">
        ${this.narrow?v:this._nav()}
        <main>
          ${this._header()}
          ${this.narrow?A`<div class="tabs" role="tablist">
                ${this._pages().map(i=>A`<button
                    role="tab"
                    aria-selected=${this._page===i.id?"true":"false"}
                    class=${this._page===i.id?"active":""}
                    @click=${()=>this._go(i.id)}
                  >
                    ${h(i.icon,18)} ${i.label}
                  </button>`)}
              </div>`:v}
          ${t}
        </main>
      </div>
    `}static{this.styles=[U,F`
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
    `]}};G("home-panel",N0);export{N0 as HomePanel};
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
