var UC=Object.create;var o4=Object.defineProperty;var GC=Object.getOwnPropertyDescriptor;var QC=Object.getOwnPropertyNames;var KC=Object.getPrototypeOf,jC=Object.prototype.hasOwnProperty;var qC=(a,t)=>()=>{try{return t||a((t={exports:{}}).exports,t),t.exports}catch(V){throw t=0,V}};var YC=(a,t,V,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let M of QC(t))!jC.call(a,M)&&M!==V&&o4(a,M,{get:()=>t[M],enumerable:!(r=GC(t,M))||r.enumerable});return a};var JC=(a,t,V)=>(V=a!=null?UC(KC(a)):{},YC(t||!a||!a.__esModule?o4(V,"default",{value:a,enumerable:!0}):V,a));var Y6=qC((r3,q6)=>{(function(a,t){typeof r3=="object"&&typeof q6<"u"?t(r3):typeof define=="function"&&define.amd?define(["exports"],t):(a=typeof globalThis<"u"?globalThis:a||self,t(a.leaflet={}))})(r3,(function(a){"use strict";var t="1.9.4";function V(C){var H,e,i,o;for(e=1,i=arguments.length;e<i;e++){o=arguments[e];for(H in o)C[H]=o[H]}return C}var r=Object.create||(function(){function C(){}return function(H){return C.prototype=H,new C}})();function M(C,H){var e=Array.prototype.slice;if(C.bind)return C.bind.apply(C,e.call(arguments,1));var i=e.call(arguments,2);return function(){return C.apply(H,i.length?i.concat(e.call(arguments)):arguments)}}var n=0;function l(C){return"_leaflet_id"in C||(C._leaflet_id=++n),C._leaflet_id}function A(C,H,e){var i,o,s,p;return p=function(){i=!1,o&&(s.apply(e,o),o=!1)},s=function(){i?o=arguments:(C.apply(e,arguments),setTimeout(p,H),i=!0)},s}function m(C,H,e){var i=H[1],o=H[0],s=i-o;return C===i&&e?C:((C-o)%s+s)%s+o}function u(){return!1}function f(C,H){if(H===!1)return C;var e=Math.pow(10,H===void 0?6:H);return Math.round(C*e)/e}function Z(C){return C.trim?C.trim():C.replace(/^\s+|\s+$/g,"")}function O(C){return Z(C).split(/\s+/)}function g(C,H){Object.prototype.hasOwnProperty.call(C,"options")||(C.options=C.options?r(C.options):{});for(var e in H)C.options[e]=H[e];return C.options}function X(C,H,e){var i=[];for(var o in C)i.push(encodeURIComponent(e?o.toUpperCase():o)+"="+encodeURIComponent(C[o]));return(!H||H.indexOf("?")===-1?"?":"&")+i.join("&")}var J1=/\{ *([\w_ -]+) *\}/g;function j0(C,H){return C.replace(J1,function(e,i){var o=H[i];if(o===void 0)throw new Error("No value provided for variable "+e);return typeof o=="function"&&(o=o(H)),o})}var f1=Array.isArray||function(C){return Object.prototype.toString.call(C)==="[object Array]"};function n3(C,H){for(var e=0;e<C.length;e++)if(C[e]===H)return e;return-1}var m5="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function s3(C){return window["webkit"+C]||window["moz"+C]||window["ms"+C]}var q0=0;function Y0(C){var H=+new Date,e=Math.max(0,16-(H-q0));return q0=H+e,window.setTimeout(C,e)}var d3=window.requestAnimationFrame||s3("RequestAnimationFrame")||Y0,J0=window.cancelAnimationFrame||s3("CancelAnimationFrame")||s3("CancelRequestAnimationFrame")||function(C){window.clearTimeout(C)};function a1(C,H,e){if(e&&d3===Y0)C.call(H);else return d3.call(window,M(C,H))}function m1(C){C&&J0.call(window,C)}var u8={__proto__:null,extend:V,create:r,bind:M,get lastId(){return n},stamp:l,throttle:A,wrapNum:m,falseFn:u,formatNum:f,trim:Z,splitWords:O,setOptions:g,getParamString:X,template:j0,isArray:f1,indexOf:n3,emptyImageUrl:m5,requestFn:d3,cancelFn:J0,requestAnimFrame:a1,cancelAnimFrame:m1};function k1(){}k1.extend=function(C){var H=function(){g(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},e=H.__super__=this.prototype,i=r(e);i.constructor=H,H.prototype=i;for(var o in this)Object.prototype.hasOwnProperty.call(this,o)&&o!=="prototype"&&o!=="__super__"&&(H[o]=this[o]);return C.statics&&V(H,C.statics),C.includes&&(v8(C.includes),V.apply(null,[i].concat(C.includes))),V(i,C),delete i.statics,delete i.includes,i.options&&(i.options=e.options?r(e.options):{},V(i.options,C.options)),i._initHooks=[],i.callInitHooks=function(){if(!this._initHooksCalled){e.callInitHooks&&e.callInitHooks.call(this),this._initHooksCalled=!0;for(var s=0,p=i._initHooks.length;s<p;s++)i._initHooks[s].call(this)}},H},k1.include=function(C){var H=this.prototype.options;return V(this.prototype,C),C.options&&(this.prototype.options=H,this.mergeOptions(C.options)),this},k1.mergeOptions=function(C){return V(this.prototype.options,C),this},k1.addInitHook=function(C){var H=Array.prototype.slice.call(arguments,1),e=typeof C=="function"?C:function(){this[C].apply(this,H)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(e),this};function v8(C){if(!(typeof L>"u"||!L||!L.Mixin)){C=f1(C)?C:[C];for(var H=0;H<C.length;H++)C[H]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var l1={on:function(C,H,e){if(typeof C=="object")for(var i in C)this._on(i,C[i],H);else{C=O(C);for(var o=0,s=C.length;o<s;o++)this._on(C[o],H,e)}return this},off:function(C,H,e){if(!arguments.length)delete this._events;else if(typeof C=="object")for(var i in C)this._off(i,C[i],H);else{C=O(C);for(var o=arguments.length===1,s=0,p=C.length;s<p;s++)o?this._off(C[s]):this._off(C[s],H,e)}return this},_on:function(C,H,e,i){if(typeof H!="function"){console.warn("wrong listener type: "+typeof H);return}if(this._listens(C,H,e)===!1){e===this&&(e=void 0);var o={fn:H,ctx:e};i&&(o.once=!0),this._events=this._events||{},this._events[C]=this._events[C]||[],this._events[C].push(o)}},_off:function(C,H,e){var i,o,s;if(this._events&&(i=this._events[C],!!i)){if(arguments.length===1){if(this._firingCount)for(o=0,s=i.length;o<s;o++)i[o].fn=u;delete this._events[C];return}if(typeof H!="function"){console.warn("wrong listener type: "+typeof H);return}var p=this._listens(C,H,e);if(p!==!1){var v=i[p];this._firingCount&&(v.fn=u,this._events[C]=i=i.slice()),i.splice(p,1)}}},fire:function(C,H,e){if(!this.listens(C,e))return this;var i=V({},H,{type:C,target:this,sourceTarget:H&&H.sourceTarget||this});if(this._events){var o=this._events[C];if(o){this._firingCount=this._firingCount+1||1;for(var s=0,p=o.length;s<p;s++){var v=o[s],x=v.fn;v.once&&this.off(C,x,v.ctx),x.call(v.ctx||this,i)}this._firingCount--}}return e&&this._propagateEvent(i),this},listens:function(C,H,e,i){typeof C!="string"&&console.warn('"string" type argument expected');var o=H;typeof H!="function"&&(i=!!H,o=void 0,e=void 0);var s=this._events&&this._events[C];if(s&&s.length&&this._listens(C,o,e)!==!1)return!0;if(i){for(var p in this._eventParents)if(this._eventParents[p].listens(C,H,e,i))return!0}return!1},_listens:function(C,H,e){if(!this._events)return!1;var i=this._events[C]||[];if(!H)return!!i.length;e===this&&(e=void 0);for(var o=0,s=i.length;o<s;o++)if(i[o].fn===H&&i[o].ctx===e)return o;return!1},once:function(C,H,e){if(typeof C=="object")for(var i in C)this._on(i,C[i],H,!0);else{C=O(C);for(var o=0,s=C.length;o<s;o++)this._on(C[o],H,e,!0)}return this},addEventParent:function(C){return this._eventParents=this._eventParents||{},this._eventParents[l(C)]=C,this},removeEventParent:function(C){return this._eventParents&&delete this._eventParents[l(C)],this},_propagateEvent:function(C){for(var H in this._eventParents)this._eventParents[H].fire(C.type,V({layer:C.target,propagatedFrom:C.target},C),!0)}};l1.addEventListener=l1.on,l1.removeEventListener=l1.clearAllEventListeners=l1.off,l1.addOneTimeEventListener=l1.once,l1.fireEvent=l1.fire,l1.hasEventListeners=l1.listens;var w2=k1.extend(l1);function T(C,H,e){this.x=e?Math.round(C):C,this.y=e?Math.round(H):H}var X0=Math.trunc||function(C){return C>0?Math.floor(C):Math.ceil(C)};T.prototype={clone:function(){return new T(this.x,this.y)},add:function(C){return this.clone()._add(P(C))},_add:function(C){return this.x+=C.x,this.y+=C.y,this},subtract:function(C){return this.clone()._subtract(P(C))},_subtract:function(C){return this.x-=C.x,this.y-=C.y,this},divideBy:function(C){return this.clone()._divideBy(C)},_divideBy:function(C){return this.x/=C,this.y/=C,this},multiplyBy:function(C){return this.clone()._multiplyBy(C)},_multiplyBy:function(C){return this.x*=C,this.y*=C,this},scaleBy:function(C){return new T(this.x*C.x,this.y*C.y)},unscaleBy:function(C){return new T(this.x/C.x,this.y/C.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=X0(this.x),this.y=X0(this.y),this},distanceTo:function(C){C=P(C);var H=C.x-this.x,e=C.y-this.y;return Math.sqrt(H*H+e*e)},equals:function(C){return C=P(C),C.x===this.x&&C.y===this.y},contains:function(C){return C=P(C),Math.abs(C.x)<=Math.abs(this.x)&&Math.abs(C.y)<=Math.abs(this.y)},toString:function(){return"Point("+f(this.x)+", "+f(this.y)+")"}};function P(C,H,e){return C instanceof T?C:f1(C)?new T(C[0],C[1]):C==null?C:typeof C=="object"&&"x"in C&&"y"in C?new T(C.x,C.y):new T(C,H,e)}function Y(C,H){if(C)for(var e=H?[C,H]:C,i=0,o=e.length;i<o;i++)this.extend(e[i])}Y.prototype={extend:function(C){var H,e;if(!C)return this;if(C instanceof T||typeof C[0]=="number"||"x"in C)H=e=P(C);else if(C=M1(C),H=C.min,e=C.max,!H||!e)return this;return!this.min&&!this.max?(this.min=H.clone(),this.max=e.clone()):(this.min.x=Math.min(H.x,this.min.x),this.max.x=Math.max(e.x,this.max.x),this.min.y=Math.min(H.y,this.min.y),this.max.y=Math.max(e.y,this.max.y)),this},getCenter:function(C){return P((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,C)},getBottomLeft:function(){return P(this.min.x,this.max.y)},getTopRight:function(){return P(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(C){var H,e;return typeof C[0]=="number"||C instanceof T?C=P(C):C=M1(C),C instanceof Y?(H=C.min,e=C.max):H=e=C,H.x>=this.min.x&&e.x<=this.max.x&&H.y>=this.min.y&&e.y<=this.max.y},intersects:function(C){C=M1(C);var H=this.min,e=this.max,i=C.min,o=C.max,s=o.x>=H.x&&i.x<=e.x,p=o.y>=H.y&&i.y<=e.y;return s&&p},overlaps:function(C){C=M1(C);var H=this.min,e=this.max,i=C.min,o=C.max,s=o.x>H.x&&i.x<e.x,p=o.y>H.y&&i.y<e.y;return s&&p},isValid:function(){return!!(this.min&&this.max)},pad:function(C){var H=this.min,e=this.max,i=Math.abs(H.x-e.x)*C,o=Math.abs(H.y-e.y)*C;return M1(P(H.x-i,H.y-o),P(e.x+i,e.y+o))},equals:function(C){return C?(C=M1(C),this.min.equals(C.getTopLeft())&&this.max.equals(C.getBottomRight())):!1}};function M1(C,H){return!C||C instanceof Y?C:new Y(C,H)}function o1(C,H){if(C)for(var e=H?[C,H]:C,i=0,o=e.length;i<o;i++)this.extend(e[i])}o1.prototype={extend:function(C){var H=this._southWest,e=this._northEast,i,o;if(C instanceof Q)i=C,o=C;else if(C instanceof o1){if(i=C._southWest,o=C._northEast,!i||!o)return this}else return C?this.extend(I(C)||H1(C)):this;return!H&&!e?(this._southWest=new Q(i.lat,i.lng),this._northEast=new Q(o.lat,o.lng)):(H.lat=Math.min(i.lat,H.lat),H.lng=Math.min(i.lng,H.lng),e.lat=Math.max(o.lat,e.lat),e.lng=Math.max(o.lng,e.lng)),this},pad:function(C){var H=this._southWest,e=this._northEast,i=Math.abs(H.lat-e.lat)*C,o=Math.abs(H.lng-e.lng)*C;return new o1(new Q(H.lat-i,H.lng-o),new Q(e.lat+i,e.lng+o))},getCenter:function(){return new Q((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new Q(this.getNorth(),this.getWest())},getSouthEast:function(){return new Q(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(C){typeof C[0]=="number"||C instanceof Q||"lat"in C?C=I(C):C=H1(C);var H=this._southWest,e=this._northEast,i,o;return C instanceof o1?(i=C.getSouthWest(),o=C.getNorthEast()):i=o=C,i.lat>=H.lat&&o.lat<=e.lat&&i.lng>=H.lng&&o.lng<=e.lng},intersects:function(C){C=H1(C);var H=this._southWest,e=this._northEast,i=C.getSouthWest(),o=C.getNorthEast(),s=o.lat>=H.lat&&i.lat<=e.lat,p=o.lng>=H.lng&&i.lng<=e.lng;return s&&p},overlaps:function(C){C=H1(C);var H=this._southWest,e=this._northEast,i=C.getSouthWest(),o=C.getNorthEast(),s=o.lat>H.lat&&i.lat<e.lat,p=o.lng>H.lng&&i.lng<e.lng;return s&&p},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(C,H){return C?(C=H1(C),this._southWest.equals(C.getSouthWest(),H)&&this._northEast.equals(C.getNorthEast(),H)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function H1(C,H){return C instanceof o1?C:new o1(C,H)}function Q(C,H,e){if(isNaN(C)||isNaN(H))throw new Error("Invalid LatLng object: ("+C+", "+H+")");this.lat=+C,this.lng=+H,e!==void 0&&(this.alt=+e)}Q.prototype={equals:function(C,H){if(!C)return!1;C=I(C);var e=Math.max(Math.abs(this.lat-C.lat),Math.abs(this.lng-C.lng));return e<=(H===void 0?1e-9:H)},toString:function(C){return"LatLng("+f(this.lat,C)+", "+f(this.lng,C)+")"},distanceTo:function(C){return z1.distance(this,I(C))},wrap:function(){return z1.wrapLatLng(this)},toBounds:function(C){var H=180*C/40075017,e=H/Math.cos(Math.PI/180*this.lat);return H1([this.lat-H,this.lng-e],[this.lat+H,this.lng+e])},clone:function(){return new Q(this.lat,this.lng,this.alt)}};function I(C,H,e){return C instanceof Q?C:f1(C)&&typeof C[0]!="object"?C.length===3?new Q(C[0],C[1],C[2]):C.length===2?new Q(C[0],C[1]):null:C==null?C:typeof C=="object"&&"lat"in C?new Q(C.lat,"lng"in C?C.lng:C.lon,C.alt):H===void 0?null:new Q(C,H,e)}var P1={latLngToPoint:function(C,H){var e=this.projection.project(C),i=this.scale(H);return this.transformation._transform(e,i)},pointToLatLng:function(C,H){var e=this.scale(H),i=this.transformation.untransform(C,e);return this.projection.unproject(i)},project:function(C){return this.projection.project(C)},unproject:function(C){return this.projection.unproject(C)},scale:function(C){return 256*Math.pow(2,C)},zoom:function(C){return Math.log(C/256)/Math.LN2},getProjectedBounds:function(C){if(this.infinite)return null;var H=this.projection.bounds,e=this.scale(C),i=this.transformation.transform(H.min,e),o=this.transformation.transform(H.max,e);return new Y(i,o)},infinite:!1,wrapLatLng:function(C){var H=this.wrapLng?m(C.lng,this.wrapLng,!0):C.lng,e=this.wrapLat?m(C.lat,this.wrapLat,!0):C.lat,i=C.alt;return new Q(e,H,i)},wrapLatLngBounds:function(C){var H=C.getCenter(),e=this.wrapLatLng(H),i=H.lat-e.lat,o=H.lng-e.lng;if(i===0&&o===0)return C;var s=C.getSouthWest(),p=C.getNorthEast(),v=new Q(s.lat-i,s.lng-o),x=new Q(p.lat-i,p.lng-o);return new o1(v,x)}},z1=V({},P1,{wrapLng:[-180,180],R:6371e3,distance:function(C,H){var e=Math.PI/180,i=C.lat*e,o=H.lat*e,s=Math.sin((H.lat-C.lat)*e/2),p=Math.sin((H.lng-C.lng)*e/2),v=s*s+Math.cos(i)*Math.cos(o)*p*p,x=2*Math.atan2(Math.sqrt(v),Math.sqrt(1-v));return this.R*x}}),C7=6378137,l3={R:C7,MAX_LATITUDE:85.0511287798,project:function(C){var H=Math.PI/180,e=this.MAX_LATITUDE,i=Math.max(Math.min(e,C.lat),-e),o=Math.sin(i*H);return new T(this.R*C.lng*H,this.R*Math.log((1+o)/(1-o))/2)},unproject:function(C){var H=180/Math.PI;return new Q((2*Math.atan(Math.exp(C.y/this.R))-Math.PI/2)*H,C.x*H/this.R)},bounds:(function(){var C=C7*Math.PI;return new Y([-C,-C],[C,C])})()};function A3(C,H,e,i){if(f1(C)){this._a=C[0],this._b=C[1],this._c=C[2],this._d=C[3];return}this._a=C,this._b=H,this._c=e,this._d=i}A3.prototype={transform:function(C,H){return this._transform(C.clone(),H)},_transform:function(C,H){return H=H||1,C.x=H*(this._a*C.x+this._b),C.y=H*(this._c*C.y+this._d),C},untransform:function(C,H){return H=H||1,new T((C.x/H-this._b)/this._a,(C.y/H-this._d)/this._c)}};function k2(C,H,e,i){return new A3(C,H,e,i)}var p3=V({},z1,{code:"EPSG:3857",projection:l3,transformation:(function(){var C=.5/(Math.PI*l3.R);return k2(C,.5,-C,.5)})()}),x8=V({},p3,{code:"EPSG:900913"});function H7(C){return document.createElementNS("http://www.w3.org/2000/svg",C)}function V7(C,H){var e="",i,o,s,p,v,x;for(i=0,s=C.length;i<s;i++){for(v=C[i],o=0,p=v.length;o<p;o++)x=v[o],e+=(o?"L":"M")+x.x+" "+x.y;e+=H?b.svg?"z":"x":""}return e||"M0 0"}var m3=document.documentElement.style,c5="ActiveXObject"in window,h8=c5&&!document.addEventListener,e7="msLaunchUri"in navigator&&!("documentMode"in document),c3=g1("webkit"),L7=g1("android"),t7=g1("android 2")||g1("android 3"),f8=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),Z8=L7&&g1("Google")&&f8<537&&!("AudioNode"in window),u3=!!window.opera,r7=!e7&&g1("chrome"),i7=g1("gecko")&&!c3&&!u3&&!c5,S8=!r7&&g1("safari"),a7=g1("phantom"),M7="OTransition"in m3,g8=navigator.platform.indexOf("Win")===0,o7=c5&&"transition"in m3,v3="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!t7,n7="MozPerspective"in m3,_8=!window.L_DISABLE_3D&&(o7||v3||n7)&&!M7&&!a7,P2=typeof orientation<"u"||g1("mobile"),y8=P2&&c3,b8=P2&&v3,s7=!window.PointerEvent&&window.MSPointerEvent,d7=!!(window.PointerEvent||s7),l7="ontouchstart"in window||!!window.TouchEvent,O8=!window.L_NO_TOUCH&&(l7||d7),w8=P2&&u3,k8=P2&&i7,P8=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,T8=(function(){var C=!1;try{var H=Object.defineProperty({},"passive",{get:function(){C=!0}});window.addEventListener("testPassiveEventSupport",u,H),window.removeEventListener("testPassiveEventSupport",u,H)}catch{}return C})(),B8=(function(){return!!document.createElement("canvas").getContext})(),x3=!!(document.createElementNS&&H7("svg").createSVGRect),$8=!!x3&&(function(){var C=document.createElement("div");return C.innerHTML="<svg/>",(C.firstChild&&C.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"})(),E8=!x3&&(function(){try{var C=document.createElement("div");C.innerHTML='<v:shape adj="1"/>';var H=C.firstChild;return H.style.behavior="url(#default#VML)",H&&typeof H.adj=="object"}catch{return!1}})(),R8=navigator.platform.indexOf("Mac")===0,F8=navigator.platform.indexOf("Linux")===0;function g1(C){return navigator.userAgent.toLowerCase().indexOf(C)>=0}var b={ie:c5,ielt9:h8,edge:e7,webkit:c3,android:L7,android23:t7,androidStock:Z8,opera:u3,chrome:r7,gecko:i7,safari:S8,phantom:a7,opera12:M7,win:g8,ie3d:o7,webkit3d:v3,gecko3d:n7,any3d:_8,mobile:P2,mobileWebkit:y8,mobileWebkit3d:b8,msPointer:s7,pointer:d7,touch:O8,touchNative:l7,mobileOpera:w8,mobileGecko:k8,retina:P8,passiveEvents:T8,canvas:B8,svg:x3,vml:E8,inlineSvg:$8,mac:R8,linux:F8},A7=b.msPointer?"MSPointerDown":"pointerdown",p7=b.msPointer?"MSPointerMove":"pointermove",m7=b.msPointer?"MSPointerUp":"pointerup",c7=b.msPointer?"MSPointerCancel":"pointercancel",h3={touchstart:A7,touchmove:p7,touchend:m7,touchcancel:c7},u7={touchstart:U8,touchmove:u5,touchend:u5,touchcancel:u5},s2={},v7=!1;function D8(C,H,e){return H==="touchstart"&&W8(),u7[H]?(e=u7[H].bind(this,e),C.addEventListener(h3[H],e,!1),e):(console.warn("wrong event specified:",H),u)}function N8(C,H,e){if(!h3[H]){console.warn("wrong event specified:",H);return}C.removeEventListener(h3[H],e,!1)}function I8(C){s2[C.pointerId]=C}function z8(C){s2[C.pointerId]&&(s2[C.pointerId]=C)}function x7(C){delete s2[C.pointerId]}function W8(){v7||(document.addEventListener(A7,I8,!0),document.addEventListener(p7,z8,!0),document.addEventListener(m7,x7,!0),document.addEventListener(c7,x7,!0),v7=!0)}function u5(C,H){if(H.pointerType!==(H.MSPOINTER_TYPE_MOUSE||"mouse")){H.touches=[];for(var e in s2)H.touches.push(s2[e]);H.changedTouches=[H],C(H)}}function U8(C,H){H.MSPOINTER_TYPE_TOUCH&&H.pointerType===H.MSPOINTER_TYPE_TOUCH&&t1(H),u5(C,H)}function G8(C){var H={},e,i;for(i in C)e=C[i],H[i]=e&&e.bind?e.bind(C):e;return C=H,H.type="dblclick",H.detail=2,H.isTrusted=!1,H._simulated=!0,H}var Q8=200;function K8(C,H){C.addEventListener("dblclick",H);var e=0,i;function o(s){if(s.detail!==1){i=s.detail;return}if(!(s.pointerType==="mouse"||s.sourceCapabilities&&!s.sourceCapabilities.firesTouchEvents)){var p=g7(s);if(!(p.some(function(x){return x instanceof HTMLLabelElement&&x.attributes.for})&&!p.some(function(x){return x instanceof HTMLInputElement||x instanceof HTMLSelectElement}))){var v=Date.now();v-e<=Q8?(i++,i===2&&H(G8(s))):i=1,e=v}}}return C.addEventListener("click",o),{dblclick:H,simDblclick:o}}function j8(C,H){C.removeEventListener("dblclick",H.dblclick),C.removeEventListener("click",H.simDblclick)}var f3=h5(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),T2=h5(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),h7=T2==="webkitTransition"||T2==="OTransition"?T2+"End":"transitionend";function f7(C){return typeof C=="string"?document.getElementById(C):C}function B2(C,H){var e=C.style[H]||C.currentStyle&&C.currentStyle[H];if((!e||e==="auto")&&document.defaultView){var i=document.defaultView.getComputedStyle(C,null);e=i?i[H]:null}return e==="auto"?null:e}function G(C,H,e){var i=document.createElement(C);return i.className=H||"",e&&e.appendChild(i),i}function J(C){var H=C.parentNode;H&&H.removeChild(C)}function v5(C){for(;C.firstChild;)C.removeChild(C.firstChild)}function d2(C){var H=C.parentNode;H&&H.lastChild!==C&&H.appendChild(C)}function l2(C){var H=C.parentNode;H&&H.firstChild!==C&&H.insertBefore(C,H.firstChild)}function Z3(C,H){if(C.classList!==void 0)return C.classList.contains(H);var e=x5(C);return e.length>0&&new RegExp("(^|\\s)"+H+"(\\s|$)").test(e)}function $(C,H){if(C.classList!==void 0)for(var e=O(H),i=0,o=e.length;i<o;i++)C.classList.add(e[i]);else if(!Z3(C,H)){var s=x5(C);S3(C,(s?s+" ":"")+H)}}function C1(C,H){C.classList!==void 0?C.classList.remove(H):S3(C,Z((" "+x5(C)+" ").replace(" "+H+" "," ")))}function S3(C,H){C.className.baseVal===void 0?C.className=H:C.className.baseVal=H}function x5(C){return C.correspondingElement&&(C=C.correspondingElement),C.className.baseVal===void 0?C.className:C.className.baseVal}function c1(C,H){"opacity"in C.style?C.style.opacity=H:"filter"in C.style&&q8(C,H)}function q8(C,H){var e=!1,i="DXImageTransform.Microsoft.Alpha";try{e=C.filters.item(i)}catch{if(H===1)return}H=Math.round(H*100),e?(e.Enabled=H!==100,e.Opacity=H):C.style.filter+=" progid:"+i+"(opacity="+H+")"}function h5(C){for(var H=document.documentElement.style,e=0;e<C.length;e++)if(C[e]in H)return C[e];return!1}function X1(C,H,e){var i=H||new T(0,0);C.style[f3]=(b.ie3d?"translate("+i.x+"px,"+i.y+"px)":"translate3d("+i.x+"px,"+i.y+"px,0)")+(e?" scale("+e+")":"")}function V1(C,H){C._leaflet_pos=H,b.any3d?X1(C,H):(C.style.left=H.x+"px",C.style.top=H.y+"px")}function C2(C){return C._leaflet_pos||new T(0,0)}var $2,E2,g3;if("onselectstart"in document)$2=function(){B(window,"selectstart",t1)},E2=function(){K(window,"selectstart",t1)};else{var R2=h5(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);$2=function(){if(R2){var C=document.documentElement.style;g3=C[R2],C[R2]="none"}},E2=function(){R2&&(document.documentElement.style[R2]=g3,g3=void 0)}}function _3(){B(window,"dragstart",t1)}function y3(){K(window,"dragstart",t1)}var f5,b3;function O3(C){for(;C.tabIndex===-1;)C=C.parentNode;C.style&&(Z5(),f5=C,b3=C.style.outlineStyle,C.style.outlineStyle="none",B(window,"keydown",Z5))}function Z5(){f5&&(f5.style.outlineStyle=b3,f5=void 0,b3=void 0,K(window,"keydown",Z5))}function Z7(C){do C=C.parentNode;while((!C.offsetWidth||!C.offsetHeight)&&C!==document.body);return C}function w3(C){var H=C.getBoundingClientRect();return{x:H.width/C.offsetWidth||1,y:H.height/C.offsetHeight||1,boundingClientRect:H}}var Y8={__proto__:null,TRANSFORM:f3,TRANSITION:T2,TRANSITION_END:h7,get:f7,getStyle:B2,create:G,remove:J,empty:v5,toFront:d2,toBack:l2,hasClass:Z3,addClass:$,removeClass:C1,setClass:S3,getClass:x5,setOpacity:c1,testProp:h5,setTransform:X1,setPosition:V1,getPosition:C2,get disableTextSelection(){return $2},get enableTextSelection(){return E2},disableImageDrag:_3,enableImageDrag:y3,preventOutline:O3,restoreOutline:Z5,getSizedParentNode:Z7,getScale:w3};function B(C,H,e,i){if(H&&typeof H=="object")for(var o in H)P3(C,o,H[o],e);else{H=O(H);for(var s=0,p=H.length;s<p;s++)P3(C,H[s],e,i)}return this}var _1="_leaflet_events";function K(C,H,e,i){if(arguments.length===1)S7(C),delete C[_1];else if(H&&typeof H=="object")for(var o in H)T3(C,o,H[o],e);else if(H=O(H),arguments.length===2)S7(C,function(v){return n3(H,v)!==-1});else for(var s=0,p=H.length;s<p;s++)T3(C,H[s],e,i);return this}function S7(C,H){for(var e in C[_1]){var i=e.split(/\d/)[0];(!H||H(i))&&T3(C,i,null,null,e)}}var k3={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function P3(C,H,e,i){var o=H+l(e)+(i?"_"+l(i):"");if(C[_1]&&C[_1][o])return this;var s=function(v){return e.call(i||C,v||window.event)},p=s;!b.touchNative&&b.pointer&&H.indexOf("touch")===0?s=D8(C,H,s):b.touch&&H==="dblclick"?s=K8(C,s):"addEventListener"in C?H==="touchstart"||H==="touchmove"||H==="wheel"||H==="mousewheel"?C.addEventListener(k3[H]||H,s,b.passiveEvents?{passive:!1}:!1):H==="mouseenter"||H==="mouseleave"?(s=function(v){v=v||window.event,$3(C,v)&&p(v)},C.addEventListener(k3[H],s,!1)):C.addEventListener(H,p,!1):C.attachEvent("on"+H,s),C[_1]=C[_1]||{},C[_1][o]=s}function T3(C,H,e,i,o){o=o||H+l(e)+(i?"_"+l(i):"");var s=C[_1]&&C[_1][o];if(!s)return this;!b.touchNative&&b.pointer&&H.indexOf("touch")===0?N8(C,H,s):b.touch&&H==="dblclick"?j8(C,s):"removeEventListener"in C?C.removeEventListener(k3[H]||H,s,!1):C.detachEvent("on"+H,s),C[_1][o]=null}function H2(C){return C.stopPropagation?C.stopPropagation():C.originalEvent?C.originalEvent._stopped=!0:C.cancelBubble=!0,this}function B3(C){return P3(C,"wheel",H2),this}function F2(C){return B(C,"mousedown touchstart dblclick contextmenu",H2),C._leaflet_disable_click=!0,this}function t1(C){return C.preventDefault?C.preventDefault():C.returnValue=!1,this}function V2(C){return t1(C),H2(C),this}function g7(C){if(C.composedPath)return C.composedPath();for(var H=[],e=C.target;e;)H.push(e),e=e.parentNode;return H}function _7(C,H){if(!H)return new T(C.clientX,C.clientY);var e=w3(H),i=e.boundingClientRect;return new T((C.clientX-i.left)/e.x-H.clientLeft,(C.clientY-i.top)/e.y-H.clientTop)}var J8=b.linux&&b.chrome?window.devicePixelRatio:b.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function y7(C){return b.edge?C.wheelDeltaY/2:C.deltaY&&C.deltaMode===0?-C.deltaY/J8:C.deltaY&&C.deltaMode===1?-C.deltaY*20:C.deltaY&&C.deltaMode===2?-C.deltaY*60:C.deltaX||C.deltaZ?0:C.wheelDelta?(C.wheelDeltaY||C.wheelDelta)/2:C.detail&&Math.abs(C.detail)<32765?-C.detail*20:C.detail?C.detail/-32765*60:0}function $3(C,H){var e=H.relatedTarget;if(!e)return!0;try{for(;e&&e!==C;)e=e.parentNode}catch{return!1}return e!==C}var X8={__proto__:null,on:B,off:K,stopPropagation:H2,disableScrollPropagation:B3,disableClickPropagation:F2,preventDefault:t1,stop:V2,getPropagationPath:g7,getMousePosition:_7,getWheelDelta:y7,isExternalTarget:$3,addListener:B,removeListener:K},b7=w2.extend({run:function(C,H,e,i){this.stop(),this._el=C,this._inProgress=!0,this._duration=e||.25,this._easeOutPower=1/Math.max(i||.5,.2),this._startPos=C2(C),this._offset=H.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=a1(this._animate,this),this._step()},_step:function(C){var H=+new Date-this._startTime,e=this._duration*1e3;H<e?this._runFrame(this._easeOut(H/e),C):(this._runFrame(1),this._complete())},_runFrame:function(C,H){var e=this._startPos.add(this._offset.multiplyBy(C));H&&e._round(),V1(this._el,e),this.fire("step")},_complete:function(){m1(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(C){return 1-Math.pow(1-C,this._easeOutPower)}}),z=w2.extend({options:{crs:p3,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(C,H){H=g(this,H),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(C),this._initLayout(),this._onResize=M(this._onResize,this),this._initEvents(),H.maxBounds&&this.setMaxBounds(H.maxBounds),H.zoom!==void 0&&(this._zoom=this._limitZoom(H.zoom)),H.center&&H.zoom!==void 0&&this.setView(I(H.center),H.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=T2&&b.any3d&&!b.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),B(this._proxy,h7,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(C,H,e){if(H=H===void 0?this._zoom:this._limitZoom(H),C=this._limitCenter(I(C),H,this.options.maxBounds),e=e||{},this._stop(),this._loaded&&!e.reset&&e!==!0){e.animate!==void 0&&(e.zoom=V({animate:e.animate},e.zoom),e.pan=V({animate:e.animate,duration:e.duration},e.pan));var i=this._zoom!==H?this._tryAnimatedZoom&&this._tryAnimatedZoom(C,H,e.zoom):this._tryAnimatedPan(C,e.pan);if(i)return clearTimeout(this._sizeTimer),this}return this._resetView(C,H,e.pan&&e.pan.noMoveStart),this},setZoom:function(C,H){return this._loaded?this.setView(this.getCenter(),C,{zoom:H}):(this._zoom=C,this)},zoomIn:function(C,H){return C=C||(b.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+C,H)},zoomOut:function(C,H){return C=C||(b.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-C,H)},setZoomAround:function(C,H,e){var i=this.getZoomScale(H),o=this.getSize().divideBy(2),s=C instanceof T?C:this.latLngToContainerPoint(C),p=s.subtract(o).multiplyBy(1-1/i),v=this.containerPointToLatLng(o.add(p));return this.setView(v,H,{zoom:e})},_getBoundsCenterZoom:function(C,H){H=H||{},C=C.getBounds?C.getBounds():H1(C);var e=P(H.paddingTopLeft||H.padding||[0,0]),i=P(H.paddingBottomRight||H.padding||[0,0]),o=this.getBoundsZoom(C,!1,e.add(i));if(o=typeof H.maxZoom=="number"?Math.min(H.maxZoom,o):o,o===1/0)return{center:C.getCenter(),zoom:o};var s=i.subtract(e).divideBy(2),p=this.project(C.getSouthWest(),o),v=this.project(C.getNorthEast(),o),x=this.unproject(p.add(v).divideBy(2).add(s),o);return{center:x,zoom:o}},fitBounds:function(C,H){if(C=H1(C),!C.isValid())throw new Error("Bounds are not valid.");var e=this._getBoundsCenterZoom(C,H);return this.setView(e.center,e.zoom,H)},fitWorld:function(C){return this.fitBounds([[-90,-180],[90,180]],C)},panTo:function(C,H){return this.setView(C,this._zoom,{pan:H})},panBy:function(C,H){if(C=P(C).round(),H=H||{},!C.x&&!C.y)return this.fire("moveend");if(H.animate!==!0&&!this.getSize().contains(C))return this._resetView(this.unproject(this.project(this.getCenter()).add(C)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new b7,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),H.noMoveStart||this.fire("movestart"),H.animate!==!1){$(this._mapPane,"leaflet-pan-anim");var e=this._getMapPanePos().subtract(C).round();this._panAnim.run(this._mapPane,e,H.duration||.25,H.easeLinearity)}else this._rawPanBy(C),this.fire("move").fire("moveend");return this},flyTo:function(C,H,e){if(e=e||{},e.animate===!1||!b.any3d)return this.setView(C,H,e);this._stop();var i=this.project(this.getCenter()),o=this.project(C),s=this.getSize(),p=this._zoom;C=I(C),H=H===void 0?p:H;var v=Math.max(s.x,s.y),x=v*this.getZoomScale(p,H),S=o.distanceTo(i)||1,_=1.42,w=_*_;function R(e1){var $5=e1?-1:1,NC=e1?x:v,IC=x*x-v*v+$5*w*w*S*S,zC=2*NC*w*S,Q3=IC/zC,M4=Math.sqrt(Q3*Q3+1)-Q3,WC=M4<1e-9?-18:Math.log(M4);return WC}function r1(e1){return(Math.exp(e1)-Math.exp(-e1))/2}function L1(e1){return(Math.exp(e1)+Math.exp(-e1))/2}function v1(e1){return r1(e1)/L1(e1)}var n1=R(0);function v2(e1){return v*(L1(n1)/L1(n1+_*e1))}function EC(e1){return v*(L1(n1)*v1(n1+_*e1)-r1(n1))/w}function RC(e1){return 1-Math.pow(1-e1,1.5)}var FC=Date.now(),i4=(R(1)-n1)/_,DC=e.duration?1e3*e.duration:1e3*i4*.8;function a4(){var e1=(Date.now()-FC)/DC,$5=RC(e1)*i4;e1<=1?(this._flyToFrame=a1(a4,this),this._move(this.unproject(i.add(o.subtract(i).multiplyBy(EC($5)/S)),p),this.getScaleZoom(v/v2($5),p),{flyTo:!0})):this._move(C,H)._moveEnd(!0)}return this._moveStart(!0,e.noMoveStart),a4.call(this),this},flyToBounds:function(C,H){var e=this._getBoundsCenterZoom(C,H);return this.flyTo(e.center,e.zoom,H)},setMaxBounds:function(C){return C=H1(C),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),C.isValid()?(this.options.maxBounds=C,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(C){var H=this.options.minZoom;return this.options.minZoom=C,this._loaded&&H!==C&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(C):this},setMaxZoom:function(C){var H=this.options.maxZoom;return this.options.maxZoom=C,this._loaded&&H!==C&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(C):this},panInsideBounds:function(C,H){this._enforcingBounds=!0;var e=this.getCenter(),i=this._limitCenter(e,this._zoom,H1(C));return e.equals(i)||this.panTo(i,H),this._enforcingBounds=!1,this},panInside:function(C,H){H=H||{};var e=P(H.paddingTopLeft||H.padding||[0,0]),i=P(H.paddingBottomRight||H.padding||[0,0]),o=this.project(this.getCenter()),s=this.project(C),p=this.getPixelBounds(),v=M1([p.min.add(e),p.max.subtract(i)]),x=v.getSize();if(!v.contains(s)){this._enforcingBounds=!0;var S=s.subtract(v.getCenter()),_=v.extend(s).getSize().subtract(x);o.x+=S.x<0?-_.x:_.x,o.y+=S.y<0?-_.y:_.y,this.panTo(this.unproject(o),H),this._enforcingBounds=!1}return this},invalidateSize:function(C){if(!this._loaded)return this;C=V({animate:!1,pan:!0},C===!0?{animate:!0}:C);var H=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var e=this.getSize(),i=H.divideBy(2).round(),o=e.divideBy(2).round(),s=i.subtract(o);return!s.x&&!s.y?this:(C.animate&&C.pan?this.panBy(s):(C.pan&&this._rawPanBy(s),this.fire("move"),C.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(M(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:H,newSize:e}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(C){if(C=this._locateOptions=V({timeout:1e4,watch:!1},C),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var H=M(this._handleGeolocationResponse,this),e=M(this._handleGeolocationError,this);return C.watch?this._locationWatchId=navigator.geolocation.watchPosition(H,e,C):navigator.geolocation.getCurrentPosition(H,e,C),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(C){if(this._container._leaflet_id){var H=C.code,e=C.message||(H===1?"permission denied":H===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:H,message:"Geolocation error: "+e+"."})}},_handleGeolocationResponse:function(C){if(this._container._leaflet_id){var H=C.coords.latitude,e=C.coords.longitude,i=new Q(H,e),o=i.toBounds(C.coords.accuracy*2),s=this._locateOptions;if(s.setView){var p=this.getBoundsZoom(o);this.setView(i,s.maxZoom?Math.min(p,s.maxZoom):p)}var v={latlng:i,bounds:o,timestamp:C.timestamp};for(var x in C.coords)typeof C.coords[x]=="number"&&(v[x]=C.coords[x]);this.fire("locationfound",v)}},addHandler:function(C,H){if(!H)return this;var e=this[C]=new H(this);return this._handlers.push(e),this.options[C]&&e.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),J(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(m1(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var C;for(C in this._layers)this._layers[C].remove();for(C in this._panes)J(this._panes[C]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(C,H){var e="leaflet-pane"+(C?" leaflet-"+C.replace("Pane","")+"-pane":""),i=G("div",e,H||this._mapPane);return C&&(this._panes[C]=i),i},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var C=this.getPixelBounds(),H=this.unproject(C.getBottomLeft()),e=this.unproject(C.getTopRight());return new o1(H,e)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(C,H,e){C=H1(C),e=P(e||[0,0]);var i=this.getZoom()||0,o=this.getMinZoom(),s=this.getMaxZoom(),p=C.getNorthWest(),v=C.getSouthEast(),x=this.getSize().subtract(e),S=M1(this.project(v,i),this.project(p,i)).getSize(),_=b.any3d?this.options.zoomSnap:1,w=x.x/S.x,R=x.y/S.y,r1=H?Math.max(w,R):Math.min(w,R);return i=this.getScaleZoom(r1,i),_&&(i=Math.round(i/(_/100))*(_/100),i=H?Math.ceil(i/_)*_:Math.floor(i/_)*_),Math.max(o,Math.min(s,i))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new T(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(C,H){var e=this._getTopLeftPoint(C,H);return new Y(e,e.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(C){return this.options.crs.getProjectedBounds(C===void 0?this.getZoom():C)},getPane:function(C){return typeof C=="string"?this._panes[C]:C},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(C,H){var e=this.options.crs;return H=H===void 0?this._zoom:H,e.scale(C)/e.scale(H)},getScaleZoom:function(C,H){var e=this.options.crs;H=H===void 0?this._zoom:H;var i=e.zoom(C*e.scale(H));return isNaN(i)?1/0:i},project:function(C,H){return H=H===void 0?this._zoom:H,this.options.crs.latLngToPoint(I(C),H)},unproject:function(C,H){return H=H===void 0?this._zoom:H,this.options.crs.pointToLatLng(P(C),H)},layerPointToLatLng:function(C){var H=P(C).add(this.getPixelOrigin());return this.unproject(H)},latLngToLayerPoint:function(C){var H=this.project(I(C))._round();return H._subtract(this.getPixelOrigin())},wrapLatLng:function(C){return this.options.crs.wrapLatLng(I(C))},wrapLatLngBounds:function(C){return this.options.crs.wrapLatLngBounds(H1(C))},distance:function(C,H){return this.options.crs.distance(I(C),I(H))},containerPointToLayerPoint:function(C){return P(C).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(C){return P(C).add(this._getMapPanePos())},containerPointToLatLng:function(C){var H=this.containerPointToLayerPoint(P(C));return this.layerPointToLatLng(H)},latLngToContainerPoint:function(C){return this.layerPointToContainerPoint(this.latLngToLayerPoint(I(C)))},mouseEventToContainerPoint:function(C){return _7(C,this._container)},mouseEventToLayerPoint:function(C){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(C))},mouseEventToLatLng:function(C){return this.layerPointToLatLng(this.mouseEventToLayerPoint(C))},_initContainer:function(C){var H=this._container=f7(C);if(H){if(H._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");B(H,"scroll",this._onScroll,this),this._containerId=l(H)},_initLayout:function(){var C=this._container;this._fadeAnimated=this.options.fadeAnimation&&b.any3d,$(C,"leaflet-container"+(b.touch?" leaflet-touch":"")+(b.retina?" leaflet-retina":"")+(b.ielt9?" leaflet-oldie":"")+(b.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var H=B2(C,"position");H!=="absolute"&&H!=="relative"&&H!=="fixed"&&H!=="sticky"&&(C.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var C=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),V1(this._mapPane,new T(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||($(C.markerPane,"leaflet-zoom-hide"),$(C.shadowPane,"leaflet-zoom-hide"))},_resetView:function(C,H,e){V1(this._mapPane,new T(0,0));var i=!this._loaded;this._loaded=!0,H=this._limitZoom(H),this.fire("viewprereset");var o=this._zoom!==H;this._moveStart(o,e)._move(C,H)._moveEnd(o),this.fire("viewreset"),i&&this.fire("load")},_moveStart:function(C,H){return C&&this.fire("zoomstart"),H||this.fire("movestart"),this},_move:function(C,H,e,i){H===void 0&&(H=this._zoom);var o=this._zoom!==H;return this._zoom=H,this._lastCenter=C,this._pixelOrigin=this._getNewPixelOrigin(C),i?e&&e.pinch&&this.fire("zoom",e):((o||e&&e.pinch)&&this.fire("zoom",e),this.fire("move",e)),this},_moveEnd:function(C){return C&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return m1(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(C){V1(this._mapPane,this._getMapPanePos().subtract(C))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(C){this._targets={},this._targets[l(this._container)]=this;var H=C?K:B;H(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&H(window,"resize",this._onResize,this),b.any3d&&this.options.transform3DLimit&&(C?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){m1(this._resizeRequest),this._resizeRequest=a1(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var C=this._getMapPanePos();Math.max(Math.abs(C.x),Math.abs(C.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(C,H){for(var e=[],i,o=H==="mouseout"||H==="mouseover",s=C.target||C.srcElement,p=!1;s;){if(i=this._targets[l(s)],i&&(H==="click"||H==="preclick")&&this._draggableMoved(i)){p=!0;break}if(i&&i.listens(H,!0)&&(o&&!$3(s,C)||(e.push(i),o))||s===this._container)break;s=s.parentNode}return!e.length&&!p&&!o&&this.listens(H,!0)&&(e=[this]),e},_isClickDisabled:function(C){for(;C&&C!==this._container;){if(C._leaflet_disable_click)return!0;C=C.parentNode}},_handleDOMEvent:function(C){var H=C.target||C.srcElement;if(!(!this._loaded||H._leaflet_disable_events||C.type==="click"&&this._isClickDisabled(H))){var e=C.type;e==="mousedown"&&O3(H),this._fireDOMEvent(C,e)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(C,H,e){if(C.type==="click"){var i=V({},C);i.type="preclick",this._fireDOMEvent(i,i.type,e)}var o=this._findEventTargets(C,H);if(e){for(var s=[],p=0;p<e.length;p++)e[p].listens(H,!0)&&s.push(e[p]);o=s.concat(o)}if(o.length){H==="contextmenu"&&t1(C);var v=o[0],x={originalEvent:C};if(C.type!=="keypress"&&C.type!=="keydown"&&C.type!=="keyup"){var S=v.getLatLng&&(!v._radius||v._radius<=10);x.containerPoint=S?this.latLngToContainerPoint(v.getLatLng()):this.mouseEventToContainerPoint(C),x.layerPoint=this.containerPointToLayerPoint(x.containerPoint),x.latlng=S?v.getLatLng():this.layerPointToLatLng(x.layerPoint)}for(p=0;p<o.length;p++)if(o[p].fire(H,x,!0),x.originalEvent._stopped||o[p].options.bubblingMouseEvents===!1&&n3(this._mouseEvents,H)!==-1)return}},_draggableMoved:function(C){return C=C.dragging&&C.dragging.enabled()?C:this,C.dragging&&C.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var C=0,H=this._handlers.length;C<H;C++)this._handlers[C].disable()},whenReady:function(C,H){return this._loaded?C.call(H||this,{target:this}):this.on("load",C,H),this},_getMapPanePos:function(){return C2(this._mapPane)||new T(0,0)},_moved:function(){var C=this._getMapPanePos();return C&&!C.equals([0,0])},_getTopLeftPoint:function(C,H){var e=C&&H!==void 0?this._getNewPixelOrigin(C,H):this.getPixelOrigin();return e.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(C,H){var e=this.getSize()._divideBy(2);return this.project(C,H)._subtract(e)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(C,H,e){var i=this._getNewPixelOrigin(e,H);return this.project(C,H)._subtract(i)},_latLngBoundsToNewLayerBounds:function(C,H,e){var i=this._getNewPixelOrigin(e,H);return M1([this.project(C.getSouthWest(),H)._subtract(i),this.project(C.getNorthWest(),H)._subtract(i),this.project(C.getSouthEast(),H)._subtract(i),this.project(C.getNorthEast(),H)._subtract(i)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(C){return this.latLngToLayerPoint(C).subtract(this._getCenterLayerPoint())},_limitCenter:function(C,H,e){if(!e)return C;var i=this.project(C,H),o=this.getSize().divideBy(2),s=new Y(i.subtract(o),i.add(o)),p=this._getBoundsOffset(s,e,H);return Math.abs(p.x)<=1&&Math.abs(p.y)<=1?C:this.unproject(i.add(p),H)},_limitOffset:function(C,H){if(!H)return C;var e=this.getPixelBounds(),i=new Y(e.min.add(C),e.max.add(C));return C.add(this._getBoundsOffset(i,H))},_getBoundsOffset:function(C,H,e){var i=M1(this.project(H.getNorthEast(),e),this.project(H.getSouthWest(),e)),o=i.min.subtract(C.min),s=i.max.subtract(C.max),p=this._rebound(o.x,-s.x),v=this._rebound(o.y,-s.y);return new T(p,v)},_rebound:function(C,H){return C+H>0?Math.round(C-H)/2:Math.max(0,Math.ceil(C))-Math.max(0,Math.floor(H))},_limitZoom:function(C){var H=this.getMinZoom(),e=this.getMaxZoom(),i=b.any3d?this.options.zoomSnap:1;return i&&(C=Math.round(C/i)*i),Math.max(H,Math.min(e,C))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){C1(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(C,H){var e=this._getCenterOffset(C)._trunc();return(H&&H.animate)!==!0&&!this.getSize().contains(e)?!1:(this.panBy(e,H),!0)},_createAnimProxy:function(){var C=this._proxy=G("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(C),this.on("zoomanim",function(H){var e=f3,i=this._proxy.style[e];X1(this._proxy,this.project(H.center,H.zoom),this.getZoomScale(H.zoom,1)),i===this._proxy.style[e]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){J(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var C=this.getCenter(),H=this.getZoom();X1(this._proxy,this.project(C,H),this.getZoomScale(H,1))},_catchTransitionEnd:function(C){this._animatingZoom&&C.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(C,H,e){if(this._animatingZoom)return!0;if(e=e||{},!this._zoomAnimated||e.animate===!1||this._nothingToAnimate()||Math.abs(H-this._zoom)>this.options.zoomAnimationThreshold)return!1;var i=this.getZoomScale(H),o=this._getCenterOffset(C)._divideBy(1-1/i);return e.animate!==!0&&!this.getSize().contains(o)?!1:(a1(function(){this._moveStart(!0,e.noMoveStart||!1)._animateZoom(C,H,!0)},this),!0)},_animateZoom:function(C,H,e,i){this._mapPane&&(e&&(this._animatingZoom=!0,this._animateToCenter=C,this._animateToZoom=H,$(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:C,zoom:H,noUpdate:i}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(M(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&C1(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function CC(C,H){return new z(C,H)}var Z1=k1.extend({options:{position:"topright"},initialize:function(C){g(this,C)},getPosition:function(){return this.options.position},setPosition:function(C){var H=this._map;return H&&H.removeControl(this),this.options.position=C,H&&H.addControl(this),this},getContainer:function(){return this._container},addTo:function(C){this.remove(),this._map=C;var H=this._container=this.onAdd(C),e=this.getPosition(),i=C._controlCorners[e];return $(H,"leaflet-control"),e.indexOf("bottom")!==-1?i.insertBefore(H,i.firstChild):i.appendChild(H),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(J(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(C){this._map&&C&&C.screenX>0&&C.screenY>0&&this._map.getContainer().focus()}}),D2=function(C){return new Z1(C)};z.include({addControl:function(C){return C.addTo(this),this},removeControl:function(C){return C.remove(),this},_initControlPos:function(){var C=this._controlCorners={},H="leaflet-",e=this._controlContainer=G("div",H+"control-container",this._container);function i(o,s){var p=H+o+" "+H+s;C[o+s]=G("div",p,e)}i("top","left"),i("top","right"),i("bottom","left"),i("bottom","right")},_clearControlPos:function(){for(var C in this._controlCorners)J(this._controlCorners[C]);J(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var O7=Z1.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(C,H,e,i){return e<i?-1:i<e?1:0}},initialize:function(C,H,e){g(this,e),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var i in C)this._addLayer(C[i],i);for(i in H)this._addLayer(H[i],i,!0)},onAdd:function(C){this._initLayout(),this._update(),this._map=C,C.on("zoomend",this._checkDisabledLayers,this);for(var H=0;H<this._layers.length;H++)this._layers[H].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(C){return Z1.prototype.addTo.call(this,C),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var C=0;C<this._layers.length;C++)this._layers[C].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(C,H){return this._addLayer(C,H),this._map?this._update():this},addOverlay:function(C,H){return this._addLayer(C,H,!0),this._map?this._update():this},removeLayer:function(C){C.off("add remove",this._onLayerChange,this);var H=this._getLayer(l(C));return H&&this._layers.splice(this._layers.indexOf(H),1),this._map?this._update():this},expand:function(){$(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var C=this._map.getSize().y-(this._container.offsetTop+50);return C<this._section.clientHeight?($(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=C+"px"):C1(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return C1(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var C="leaflet-control-layers",H=this._container=G("div",C),e=this.options.collapsed;H.setAttribute("aria-haspopup",!0),F2(H),B3(H);var i=this._section=G("section",C+"-list");e&&(this._map.on("click",this.collapse,this),B(H,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var o=this._layersLink=G("a",C+"-toggle",H);o.href="#",o.title="Layers",o.setAttribute("role","button"),B(o,{keydown:function(s){s.keyCode===13&&this._expandSafely()},click:function(s){t1(s),this._expandSafely()}},this),e||this.expand(),this._baseLayersList=G("div",C+"-base",i),this._separator=G("div",C+"-separator",i),this._overlaysList=G("div",C+"-overlays",i),H.appendChild(i)},_getLayer:function(C){for(var H=0;H<this._layers.length;H++)if(this._layers[H]&&l(this._layers[H].layer)===C)return this._layers[H]},_addLayer:function(C,H,e){this._map&&C.on("add remove",this._onLayerChange,this),this._layers.push({layer:C,name:H,overlay:e}),this.options.sortLayers&&this._layers.sort(M(function(i,o){return this.options.sortFunction(i.layer,o.layer,i.name,o.name)},this)),this.options.autoZIndex&&C.setZIndex&&(this._lastZIndex++,C.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;v5(this._baseLayersList),v5(this._overlaysList),this._layerControlInputs=[];var C,H,e,i,o=0;for(e=0;e<this._layers.length;e++)i=this._layers[e],this._addItem(i),H=H||i.overlay,C=C||!i.overlay,o+=i.overlay?0:1;return this.options.hideSingleBase&&(C=C&&o>1,this._baseLayersList.style.display=C?"":"none"),this._separator.style.display=H&&C?"":"none",this},_onLayerChange:function(C){this._handlingClick||this._update();var H=this._getLayer(l(C.target)),e=H.overlay?C.type==="add"?"overlayadd":"overlayremove":C.type==="add"?"baselayerchange":null;e&&this._map.fire(e,H)},_createRadioElement:function(C,H){var e='<input type="radio" class="leaflet-control-layers-selector" name="'+C+'"'+(H?' checked="checked"':"")+"/>",i=document.createElement("div");return i.innerHTML=e,i.firstChild},_addItem:function(C){var H=document.createElement("label"),e=this._map.hasLayer(C.layer),i;C.overlay?(i=document.createElement("input"),i.type="checkbox",i.className="leaflet-control-layers-selector",i.defaultChecked=e):i=this._createRadioElement("leaflet-base-layers_"+l(this),e),this._layerControlInputs.push(i),i.layerId=l(C.layer),B(i,"click",this._onInputClick,this);var o=document.createElement("span");o.innerHTML=" "+C.name;var s=document.createElement("span");H.appendChild(s),s.appendChild(i),s.appendChild(o);var p=C.overlay?this._overlaysList:this._baseLayersList;return p.appendChild(H),this._checkDisabledLayers(),H},_onInputClick:function(){if(!this._preventClick){var C=this._layerControlInputs,H,e,i=[],o=[];this._handlingClick=!0;for(var s=C.length-1;s>=0;s--)H=C[s],e=this._getLayer(H.layerId).layer,H.checked?i.push(e):H.checked||o.push(e);for(s=0;s<o.length;s++)this._map.hasLayer(o[s])&&this._map.removeLayer(o[s]);for(s=0;s<i.length;s++)this._map.hasLayer(i[s])||this._map.addLayer(i[s]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var C=this._layerControlInputs,H,e,i=this._map.getZoom(),o=C.length-1;o>=0;o--)H=C[o],e=this._getLayer(H.layerId).layer,H.disabled=e.options.minZoom!==void 0&&i<e.options.minZoom||e.options.maxZoom!==void 0&&i>e.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var C=this._section;this._preventClick=!0,B(C,"click",t1),this.expand();var H=this;setTimeout(function(){K(C,"click",t1),H._preventClick=!1})}}),HC=function(C,H,e){return new O7(C,H,e)},E3=Z1.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(C){var H="leaflet-control-zoom",e=G("div",H+" leaflet-bar"),i=this.options;return this._zoomInButton=this._createButton(i.zoomInText,i.zoomInTitle,H+"-in",e,this._zoomIn),this._zoomOutButton=this._createButton(i.zoomOutText,i.zoomOutTitle,H+"-out",e,this._zoomOut),this._updateDisabled(),C.on("zoomend zoomlevelschange",this._updateDisabled,this),e},onRemove:function(C){C.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(C){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(C.shiftKey?3:1))},_zoomOut:function(C){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(C.shiftKey?3:1))},_createButton:function(C,H,e,i,o){var s=G("a",e,i);return s.innerHTML=C,s.href="#",s.title=H,s.setAttribute("role","button"),s.setAttribute("aria-label",H),F2(s),B(s,"click",V2),B(s,"click",o,this),B(s,"click",this._refocusOnMap,this),s},_updateDisabled:function(){var C=this._map,H="leaflet-disabled";C1(this._zoomInButton,H),C1(this._zoomOutButton,H),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||C._zoom===C.getMinZoom())&&($(this._zoomOutButton,H),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||C._zoom===C.getMaxZoom())&&($(this._zoomInButton,H),this._zoomInButton.setAttribute("aria-disabled","true"))}});z.mergeOptions({zoomControl:!0}),z.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new E3,this.addControl(this.zoomControl))});var VC=function(C){return new E3(C)},w7=Z1.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(C){var H="leaflet-control-scale",e=G("div",H),i=this.options;return this._addScales(i,H+"-line",e),C.on(i.updateWhenIdle?"moveend":"move",this._update,this),C.whenReady(this._update,this),e},onRemove:function(C){C.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(C,H,e){C.metric&&(this._mScale=G("div",H,e)),C.imperial&&(this._iScale=G("div",H,e))},_update:function(){var C=this._map,H=C.getSize().y/2,e=C.distance(C.containerPointToLatLng([0,H]),C.containerPointToLatLng([this.options.maxWidth,H]));this._updateScales(e)},_updateScales:function(C){this.options.metric&&C&&this._updateMetric(C),this.options.imperial&&C&&this._updateImperial(C)},_updateMetric:function(C){var H=this._getRoundNum(C),e=H<1e3?H+" m":H/1e3+" km";this._updateScale(this._mScale,e,H/C)},_updateImperial:function(C){var H=C*3.2808399,e,i,o;H>5280?(e=H/5280,i=this._getRoundNum(e),this._updateScale(this._iScale,i+" mi",i/e)):(o=this._getRoundNum(H),this._updateScale(this._iScale,o+" ft",o/H))},_updateScale:function(C,H,e){C.style.width=Math.round(this.options.maxWidth*e)+"px",C.innerHTML=H},_getRoundNum:function(C){var H=Math.pow(10,(Math.floor(C)+"").length-1),e=C/H;return e=e>=10?10:e>=5?5:e>=3?3:e>=2?2:1,H*e}}),eC=function(C){return new w7(C)},LC='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',R3=Z1.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(b.inlineSvg?LC+" ":"")+"Leaflet</a>"},initialize:function(C){g(this,C),this._attributions={}},onAdd:function(C){C.attributionControl=this,this._container=G("div","leaflet-control-attribution"),F2(this._container);for(var H in C._layers)C._layers[H].getAttribution&&this.addAttribution(C._layers[H].getAttribution());return this._update(),C.on("layeradd",this._addAttribution,this),this._container},onRemove:function(C){C.off("layeradd",this._addAttribution,this)},_addAttribution:function(C){C.layer.getAttribution&&(this.addAttribution(C.layer.getAttribution()),C.layer.once("remove",function(){this.removeAttribution(C.layer.getAttribution())},this))},setPrefix:function(C){return this.options.prefix=C,this._update(),this},addAttribution:function(C){return C?(this._attributions[C]||(this._attributions[C]=0),this._attributions[C]++,this._update(),this):this},removeAttribution:function(C){return C?(this._attributions[C]&&(this._attributions[C]--,this._update()),this):this},_update:function(){if(this._map){var C=[];for(var H in this._attributions)this._attributions[H]&&C.push(H);var e=[];this.options.prefix&&e.push(this.options.prefix),C.length&&e.push(C.join(", ")),this._container.innerHTML=e.join(' <span aria-hidden="true">|</span> ')}}});z.mergeOptions({attributionControl:!0}),z.addInitHook(function(){this.options.attributionControl&&new R3().addTo(this)});var tC=function(C){return new R3(C)};Z1.Layers=O7,Z1.Zoom=E3,Z1.Scale=w7,Z1.Attribution=R3,D2.layers=HC,D2.zoom=VC,D2.scale=eC,D2.attribution=tC;var y1=k1.extend({initialize:function(C){this._map=C},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});y1.addTo=function(C,H){return C.addHandler(H,this),this};var rC={Events:l1},k7=b.touch?"touchstart mousedown":"mousedown",W1=w2.extend({options:{clickTolerance:3},initialize:function(C,H,e,i){g(this,i),this._element=C,this._dragStartTarget=H||C,this._preventOutline=e},enable:function(){this._enabled||(B(this._dragStartTarget,k7,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(W1._dragging===this&&this.finishDrag(!0),K(this._dragStartTarget,k7,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(C){if(this._enabled&&(this._moved=!1,!Z3(this._element,"leaflet-zoom-anim"))){if(C.touches&&C.touches.length!==1){W1._dragging===this&&this.finishDrag();return}if(!(W1._dragging||C.shiftKey||C.which!==1&&C.button!==1&&!C.touches)&&(W1._dragging=this,this._preventOutline&&O3(this._element),_3(),$2(),!this._moving)){this.fire("down");var H=C.touches?C.touches[0]:C,e=Z7(this._element);this._startPoint=new T(H.clientX,H.clientY),this._startPos=C2(this._element),this._parentScale=w3(e);var i=C.type==="mousedown";B(document,i?"mousemove":"touchmove",this._onMove,this),B(document,i?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(C){if(this._enabled){if(C.touches&&C.touches.length>1){this._moved=!0;return}var H=C.touches&&C.touches.length===1?C.touches[0]:C,e=new T(H.clientX,H.clientY)._subtract(this._startPoint);!e.x&&!e.y||Math.abs(e.x)+Math.abs(e.y)<this.options.clickTolerance||(e.x/=this._parentScale.x,e.y/=this._parentScale.y,t1(C),this._moved||(this.fire("dragstart"),this._moved=!0,$(document.body,"leaflet-dragging"),this._lastTarget=C.target||C.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),$(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(e),this._moving=!0,this._lastEvent=C,this._updatePosition())}},_updatePosition:function(){var C={originalEvent:this._lastEvent};this.fire("predrag",C),V1(this._element,this._newPos),this.fire("drag",C)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(C){C1(document.body,"leaflet-dragging"),this._lastTarget&&(C1(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),K(document,"mousemove touchmove",this._onMove,this),K(document,"mouseup touchend touchcancel",this._onUp,this),y3(),E2();var H=this._moved&&this._moving;this._moving=!1,W1._dragging=!1,H&&this.fire("dragend",{noInertia:C,distance:this._newPos.distanceTo(this._startPos)})}});function P7(C,H,e){var i,o=[1,4,2,8],s,p,v,x,S,_,w,R;for(s=0,_=C.length;s<_;s++)C[s]._code=e2(C[s],H);for(v=0;v<4;v++){for(w=o[v],i=[],s=0,_=C.length,p=_-1;s<_;p=s++)x=C[s],S=C[p],x._code&w?S._code&w||(R=S5(S,x,w,H,e),R._code=e2(R,H),i.push(R)):(S._code&w&&(R=S5(S,x,w,H,e),R._code=e2(R,H),i.push(R)),i.push(x));C=i}return C}function T7(C,H){var e,i,o,s,p,v,x,S,_;if(!C||C.length===0)throw new Error("latlngs not passed");u1(C)||(console.warn("latlngs are not flat! Only the first ring will be used"),C=C[0]);var w=I([0,0]),R=H1(C),r1=R.getNorthWest().distanceTo(R.getSouthWest())*R.getNorthEast().distanceTo(R.getNorthWest());r1<1700&&(w=F3(C));var L1=C.length,v1=[];for(e=0;e<L1;e++){var n1=I(C[e]);v1.push(H.project(I([n1.lat-w.lat,n1.lng-w.lng])))}for(v=x=S=0,e=0,i=L1-1;e<L1;i=e++)o=v1[e],s=v1[i],p=o.y*s.x-s.y*o.x,x+=(o.x+s.x)*p,S+=(o.y+s.y)*p,v+=p*3;v===0?_=v1[0]:_=[x/v,S/v];var v2=H.unproject(P(_));return I([v2.lat+w.lat,v2.lng+w.lng])}function F3(C){for(var H=0,e=0,i=0,o=0;o<C.length;o++){var s=I(C[o]);H+=s.lat,e+=s.lng,i++}return I([H/i,e/i])}var iC={__proto__:null,clipPolygon:P7,polygonCenter:T7,centroid:F3};function B7(C,H){if(!H||!C.length)return C.slice();var e=H*H;return C=oC(C,e),C=MC(C,e),C}function $7(C,H,e){return Math.sqrt(N2(C,H,e,!0))}function aC(C,H,e){return N2(C,H,e)}function MC(C,H){var e=C.length,i=typeof Uint8Array<"u"?Uint8Array:Array,o=new i(e);o[0]=o[e-1]=1,D3(C,o,H,0,e-1);var s,p=[];for(s=0;s<e;s++)o[s]&&p.push(C[s]);return p}function D3(C,H,e,i,o){var s=0,p,v,x;for(v=i+1;v<=o-1;v++)x=N2(C[v],C[i],C[o],!0),x>s&&(p=v,s=x);s>e&&(H[p]=1,D3(C,H,e,i,p),D3(C,H,e,p,o))}function oC(C,H){for(var e=[C[0]],i=1,o=0,s=C.length;i<s;i++)nC(C[i],C[o])>H&&(e.push(C[i]),o=i);return o<s-1&&e.push(C[s-1]),e}var E7;function R7(C,H,e,i,o){var s=i?E7:e2(C,e),p=e2(H,e),v,x,S;for(E7=p;;){if(!(s|p))return[C,H];if(s&p)return!1;v=s||p,x=S5(C,H,v,e,o),S=e2(x,e),v===s?(C=x,s=S):(H=x,p=S)}}function S5(C,H,e,i,o){var s=H.x-C.x,p=H.y-C.y,v=i.min,x=i.max,S,_;return e&8?(S=C.x+s*(x.y-C.y)/p,_=x.y):e&4?(S=C.x+s*(v.y-C.y)/p,_=v.y):e&2?(S=x.x,_=C.y+p*(x.x-C.x)/s):e&1&&(S=v.x,_=C.y+p*(v.x-C.x)/s),new T(S,_,o)}function e2(C,H){var e=0;return C.x<H.min.x?e|=1:C.x>H.max.x&&(e|=2),C.y<H.min.y?e|=4:C.y>H.max.y&&(e|=8),e}function nC(C,H){var e=H.x-C.x,i=H.y-C.y;return e*e+i*i}function N2(C,H,e,i){var o=H.x,s=H.y,p=e.x-o,v=e.y-s,x=p*p+v*v,S;return x>0&&(S=((C.x-o)*p+(C.y-s)*v)/x,S>1?(o=e.x,s=e.y):S>0&&(o+=p*S,s+=v*S)),p=C.x-o,v=C.y-s,i?p*p+v*v:new T(o,s)}function u1(C){return!f1(C[0])||typeof C[0][0]!="object"&&typeof C[0][0]<"u"}function F7(C){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),u1(C)}function D7(C,H){var e,i,o,s,p,v,x,S;if(!C||C.length===0)throw new Error("latlngs not passed");u1(C)||(console.warn("latlngs are not flat! Only the first ring will be used"),C=C[0]);var _=I([0,0]),w=H1(C),R=w.getNorthWest().distanceTo(w.getSouthWest())*w.getNorthEast().distanceTo(w.getNorthWest());R<1700&&(_=F3(C));var r1=C.length,L1=[];for(e=0;e<r1;e++){var v1=I(C[e]);L1.push(H.project(I([v1.lat-_.lat,v1.lng-_.lng])))}for(e=0,i=0;e<r1-1;e++)i+=L1[e].distanceTo(L1[e+1])/2;if(i===0)S=L1[0];else for(e=0,s=0;e<r1-1;e++)if(p=L1[e],v=L1[e+1],o=p.distanceTo(v),s+=o,s>i){x=(s-i)/o,S=[v.x-x*(v.x-p.x),v.y-x*(v.y-p.y)];break}var n1=H.unproject(P(S));return I([n1.lat+_.lat,n1.lng+_.lng])}var sC={__proto__:null,simplify:B7,pointToSegmentDistance:$7,closestPointOnSegment:aC,clipSegment:R7,_getEdgeIntersection:S5,_getBitCode:e2,_sqClosestPointOnSegment:N2,isFlat:u1,_flat:F7,polylineCenter:D7},N3={project:function(C){return new T(C.lng,C.lat)},unproject:function(C){return new Q(C.y,C.x)},bounds:new Y([-180,-90],[180,90])},I3={R:6378137,R_MINOR:6356752314245179e-9,bounds:new Y([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(C){var H=Math.PI/180,e=this.R,i=C.lat*H,o=this.R_MINOR/e,s=Math.sqrt(1-o*o),p=s*Math.sin(i),v=Math.tan(Math.PI/4-i/2)/Math.pow((1-p)/(1+p),s/2);return i=-e*Math.log(Math.max(v,1e-10)),new T(C.lng*H*e,i)},unproject:function(C){for(var H=180/Math.PI,e=this.R,i=this.R_MINOR/e,o=Math.sqrt(1-i*i),s=Math.exp(-C.y/e),p=Math.PI/2-2*Math.atan(s),v=0,x=.1,S;v<15&&Math.abs(x)>1e-7;v++)S=o*Math.sin(p),S=Math.pow((1-S)/(1+S),o/2),x=Math.PI/2-2*Math.atan(s*S)-p,p+=x;return new Q(p*H,C.x*H/e)}},dC={__proto__:null,LonLat:N3,Mercator:I3,SphericalMercator:l3},lC=V({},z1,{code:"EPSG:3395",projection:I3,transformation:(function(){var C=.5/(Math.PI*I3.R);return k2(C,.5,-C,.5)})()}),N7=V({},z1,{code:"EPSG:4326",projection:N3,transformation:k2(1/180,1,-1/180,.5)}),AC=V({},P1,{projection:N3,transformation:k2(1,0,-1,0),scale:function(C){return Math.pow(2,C)},zoom:function(C){return Math.log(C)/Math.LN2},distance:function(C,H){var e=H.lng-C.lng,i=H.lat-C.lat;return Math.sqrt(e*e+i*i)},infinite:!0});P1.Earth=z1,P1.EPSG3395=lC,P1.EPSG3857=p3,P1.EPSG900913=x8,P1.EPSG4326=N7,P1.Simple=AC;var S1=w2.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(C){return C.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(C){return C&&C.removeLayer(this),this},getPane:function(C){return this._map.getPane(C?this.options[C]||C:this.options.pane)},addInteractiveTarget:function(C){return this._map._targets[l(C)]=this,this},removeInteractiveTarget:function(C){return delete this._map._targets[l(C)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(C){var H=C.target;if(H.hasLayer(this)){if(this._map=H,this._zoomAnimated=H._zoomAnimated,this.getEvents){var e=this.getEvents();H.on(e,this),this.once("remove",function(){H.off(e,this)},this)}this.onAdd(H),this.fire("add"),H.fire("layeradd",{layer:this})}}});z.include({addLayer:function(C){if(!C._layerAdd)throw new Error("The provided object is not a Layer.");var H=l(C);return this._layers[H]?this:(this._layers[H]=C,C._mapToAdd=this,C.beforeAdd&&C.beforeAdd(this),this.whenReady(C._layerAdd,C),this)},removeLayer:function(C){var H=l(C);return this._layers[H]?(this._loaded&&C.onRemove(this),delete this._layers[H],this._loaded&&(this.fire("layerremove",{layer:C}),C.fire("remove")),C._map=C._mapToAdd=null,this):this},hasLayer:function(C){return l(C)in this._layers},eachLayer:function(C,H){for(var e in this._layers)C.call(H,this._layers[e]);return this},_addLayers:function(C){C=C?f1(C)?C:[C]:[];for(var H=0,e=C.length;H<e;H++)this.addLayer(C[H])},_addZoomLimit:function(C){(!isNaN(C.options.maxZoom)||!isNaN(C.options.minZoom))&&(this._zoomBoundLayers[l(C)]=C,this._updateZoomLevels())},_removeZoomLimit:function(C){var H=l(C);this._zoomBoundLayers[H]&&(delete this._zoomBoundLayers[H],this._updateZoomLevels())},_updateZoomLevels:function(){var C=1/0,H=-1/0,e=this._getZoomSpan();for(var i in this._zoomBoundLayers){var o=this._zoomBoundLayers[i].options;C=o.minZoom===void 0?C:Math.min(C,o.minZoom),H=o.maxZoom===void 0?H:Math.max(H,o.maxZoom)}this._layersMaxZoom=H===-1/0?void 0:H,this._layersMinZoom=C===1/0?void 0:C,e!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var A2=S1.extend({initialize:function(C,H){g(this,H),this._layers={};var e,i;if(C)for(e=0,i=C.length;e<i;e++)this.addLayer(C[e])},addLayer:function(C){var H=this.getLayerId(C);return this._layers[H]=C,this._map&&this._map.addLayer(C),this},removeLayer:function(C){var H=C in this._layers?C:this.getLayerId(C);return this._map&&this._layers[H]&&this._map.removeLayer(this._layers[H]),delete this._layers[H],this},hasLayer:function(C){var H=typeof C=="number"?C:this.getLayerId(C);return H in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(C){var H=Array.prototype.slice.call(arguments,1),e,i;for(e in this._layers)i=this._layers[e],i[C]&&i[C].apply(i,H);return this},onAdd:function(C){this.eachLayer(C.addLayer,C)},onRemove:function(C){this.eachLayer(C.removeLayer,C)},eachLayer:function(C,H){for(var e in this._layers)C.call(H,this._layers[e]);return this},getLayer:function(C){return this._layers[C]},getLayers:function(){var C=[];return this.eachLayer(C.push,C),C},setZIndex:function(C){return this.invoke("setZIndex",C)},getLayerId:function(C){return l(C)}}),pC=function(C,H){return new A2(C,H)},T1=A2.extend({addLayer:function(C){return this.hasLayer(C)?this:(C.addEventParent(this),A2.prototype.addLayer.call(this,C),this.fire("layeradd",{layer:C}))},removeLayer:function(C){return this.hasLayer(C)?(C in this._layers&&(C=this._layers[C]),C.removeEventParent(this),A2.prototype.removeLayer.call(this,C),this.fire("layerremove",{layer:C})):this},setStyle:function(C){return this.invoke("setStyle",C)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var C=new o1;for(var H in this._layers){var e=this._layers[H];C.extend(e.getBounds?e.getBounds():e.getLatLng())}return C}}),mC=function(C,H){return new T1(C,H)},p2=k1.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(C){g(this,C)},createIcon:function(C){return this._createIcon("icon",C)},createShadow:function(C){return this._createIcon("shadow",C)},_createIcon:function(C,H){var e=this._getIconUrl(C);if(!e){if(C==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var i=this._createImg(e,H&&H.tagName==="IMG"?H:null);return this._setIconStyles(i,C),(this.options.crossOrigin||this.options.crossOrigin==="")&&(i.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),i},_setIconStyles:function(C,H){var e=this.options,i=e[H+"Size"];typeof i=="number"&&(i=[i,i]);var o=P(i),s=P(H==="shadow"&&e.shadowAnchor||e.iconAnchor||o&&o.divideBy(2,!0));C.className="leaflet-marker-"+H+" "+(e.className||""),s&&(C.style.marginLeft=-s.x+"px",C.style.marginTop=-s.y+"px"),o&&(C.style.width=o.x+"px",C.style.height=o.y+"px")},_createImg:function(C,H){return H=H||document.createElement("img"),H.src=C,H},_getIconUrl:function(C){return b.retina&&this.options[C+"RetinaUrl"]||this.options[C+"Url"]}});function cC(C){return new p2(C)}var I2=p2.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(C){return typeof I2.imagePath!="string"&&(I2.imagePath=this._detectIconPath()),(this.options.imagePath||I2.imagePath)+p2.prototype._getIconUrl.call(this,C)},_stripUrl:function(C){var H=function(e,i,o){var s=i.exec(e);return s&&s[o]};return C=H(C,/^url\((['"])?(.+)\1\)$/,2),C&&H(C,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var C=G("div","leaflet-default-icon-path",document.body),H=B2(C,"background-image")||B2(C,"backgroundImage");if(document.body.removeChild(C),H=this._stripUrl(H),H)return H;var e=document.querySelector('link[href$="leaflet.css"]');return e?e.href.substring(0,e.href.length-11-1):""}}),I7=y1.extend({initialize:function(C){this._marker=C},addHooks:function(){var C=this._marker._icon;this._draggable||(this._draggable=new W1(C,C,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),$(C,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&C1(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(C){var H=this._marker,e=H._map,i=this._marker.options.autoPanSpeed,o=this._marker.options.autoPanPadding,s=C2(H._icon),p=e.getPixelBounds(),v=e.getPixelOrigin(),x=M1(p.min._subtract(v).add(o),p.max._subtract(v).subtract(o));if(!x.contains(s)){var S=P((Math.max(x.max.x,s.x)-x.max.x)/(p.max.x-x.max.x)-(Math.min(x.min.x,s.x)-x.min.x)/(p.min.x-x.min.x),(Math.max(x.max.y,s.y)-x.max.y)/(p.max.y-x.max.y)-(Math.min(x.min.y,s.y)-x.min.y)/(p.min.y-x.min.y)).multiplyBy(i);e.panBy(S,{animate:!1}),this._draggable._newPos._add(S),this._draggable._startPos._add(S),V1(H._icon,this._draggable._newPos),this._onDrag(C),this._panRequest=a1(this._adjustPan.bind(this,C))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(C){this._marker.options.autoPan&&(m1(this._panRequest),this._panRequest=a1(this._adjustPan.bind(this,C)))},_onDrag:function(C){var H=this._marker,e=H._shadow,i=C2(H._icon),o=H._map.layerPointToLatLng(i);e&&V1(e,i),H._latlng=o,C.latlng=o,C.oldLatLng=this._oldLatLng,H.fire("move",C).fire("drag",C)},_onDragEnd:function(C){m1(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",C)}}),g5=S1.extend({options:{icon:new I2,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(C,H){g(this,H),this._latlng=I(C)},onAdd:function(C){this._zoomAnimated=this._zoomAnimated&&C.options.markerZoomAnimation,this._zoomAnimated&&C.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(C){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&C.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(C){var H=this._latlng;return this._latlng=I(C),this.update(),this.fire("move",{oldLatLng:H,latlng:this._latlng})},setZIndexOffset:function(C){return this.options.zIndexOffset=C,this.update()},getIcon:function(){return this.options.icon},setIcon:function(C){return this.options.icon=C,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var C=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(C)}return this},_initIcon:function(){var C=this.options,H="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),e=C.icon.createIcon(this._icon),i=!1;e!==this._icon&&(this._icon&&this._removeIcon(),i=!0,C.title&&(e.title=C.title),e.tagName==="IMG"&&(e.alt=C.alt||"")),$(e,H),C.keyboard&&(e.tabIndex="0",e.setAttribute("role","button")),this._icon=e,C.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&B(e,"focus",this._panOnFocus,this);var o=C.icon.createShadow(this._shadow),s=!1;o!==this._shadow&&(this._removeShadow(),s=!0),o&&($(o,H),o.alt=""),this._shadow=o,C.opacity<1&&this._updateOpacity(),i&&this.getPane().appendChild(this._icon),this._initInteraction(),o&&s&&this.getPane(C.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&K(this._icon,"focus",this._panOnFocus,this),J(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&J(this._shadow),this._shadow=null},_setPos:function(C){this._icon&&V1(this._icon,C),this._shadow&&V1(this._shadow,C),this._zIndex=C.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(C){this._icon&&(this._icon.style.zIndex=this._zIndex+C)},_animateZoom:function(C){var H=this._map._latLngToNewLayerPoint(this._latlng,C.zoom,C.center).round();this._setPos(H)},_initInteraction:function(){if(this.options.interactive&&($(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),I7)){var C=this.options.draggable;this.dragging&&(C=this.dragging.enabled(),this.dragging.disable()),this.dragging=new I7(this),C&&this.dragging.enable()}},setOpacity:function(C){return this.options.opacity=C,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var C=this.options.opacity;this._icon&&c1(this._icon,C),this._shadow&&c1(this._shadow,C)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var C=this._map;if(C){var H=this.options.icon.options,e=H.iconSize?P(H.iconSize):P(0,0),i=H.iconAnchor?P(H.iconAnchor):P(0,0);C.panInside(this._latlng,{paddingTopLeft:i,paddingBottomRight:e.subtract(i)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function uC(C,H){return new g5(C,H)}var U1=S1.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(C){this._renderer=C.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(C){return g(this,C),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&C&&Object.prototype.hasOwnProperty.call(C,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),_5=U1.extend({options:{fill:!0,radius:10},initialize:function(C,H){g(this,H),this._latlng=I(C),this._radius=this.options.radius},setLatLng:function(C){var H=this._latlng;return this._latlng=I(C),this.redraw(),this.fire("move",{oldLatLng:H,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(C){return this.options.radius=this._radius=C,this.redraw()},getRadius:function(){return this._radius},setStyle:function(C){var H=C&&C.radius||this._radius;return U1.prototype.setStyle.call(this,C),this.setRadius(H),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var C=this._radius,H=this._radiusY||C,e=this._clickTolerance(),i=[C+e,H+e];this._pxBounds=new Y(this._point.subtract(i),this._point.add(i))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(C){return C.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function vC(C,H){return new _5(C,H)}var z3=_5.extend({initialize:function(C,H,e){if(typeof H=="number"&&(H=V({},e,{radius:H})),g(this,H),this._latlng=I(C),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(C){return this._mRadius=C,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var C=[this._radius,this._radiusY||this._radius];return new o1(this._map.layerPointToLatLng(this._point.subtract(C)),this._map.layerPointToLatLng(this._point.add(C)))},setStyle:U1.prototype.setStyle,_project:function(){var C=this._latlng.lng,H=this._latlng.lat,e=this._map,i=e.options.crs;if(i.distance===z1.distance){var o=Math.PI/180,s=this._mRadius/z1.R/o,p=e.project([H+s,C]),v=e.project([H-s,C]),x=p.add(v).divideBy(2),S=e.unproject(x).lat,_=Math.acos((Math.cos(s*o)-Math.sin(H*o)*Math.sin(S*o))/(Math.cos(H*o)*Math.cos(S*o)))/o;(isNaN(_)||_===0)&&(_=s/Math.cos(Math.PI/180*H)),this._point=x.subtract(e.getPixelOrigin()),this._radius=isNaN(_)?0:x.x-e.project([S,C-_]).x,this._radiusY=x.y-p.y}else{var w=i.unproject(i.project(this._latlng).subtract([this._mRadius,0]));this._point=e.latLngToLayerPoint(this._latlng),this._radius=this._point.x-e.latLngToLayerPoint(w).x}this._updateBounds()}});function xC(C,H,e){return new z3(C,H,e)}var B1=U1.extend({options:{smoothFactor:1,noClip:!1},initialize:function(C,H){g(this,H),this._setLatLngs(C)},getLatLngs:function(){return this._latlngs},setLatLngs:function(C){return this._setLatLngs(C),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(C){for(var H=1/0,e=null,i=N2,o,s,p=0,v=this._parts.length;p<v;p++)for(var x=this._parts[p],S=1,_=x.length;S<_;S++){o=x[S-1],s=x[S];var w=i(C,o,s,!0);w<H&&(H=w,e=i(C,o,s))}return e&&(e.distance=Math.sqrt(H)),e},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return D7(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(C,H){return H=H||this._defaultShape(),C=I(C),H.push(C),this._bounds.extend(C),this.redraw()},_setLatLngs:function(C){this._bounds=new o1,this._latlngs=this._convertLatLngs(C)},_defaultShape:function(){return u1(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(C){for(var H=[],e=u1(C),i=0,o=C.length;i<o;i++)e?(H[i]=I(C[i]),this._bounds.extend(H[i])):H[i]=this._convertLatLngs(C[i]);return H},_project:function(){var C=new Y;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,C),this._bounds.isValid()&&C.isValid()&&(this._rawPxBounds=C,this._updateBounds())},_updateBounds:function(){var C=this._clickTolerance(),H=new T(C,C);this._rawPxBounds&&(this._pxBounds=new Y([this._rawPxBounds.min.subtract(H),this._rawPxBounds.max.add(H)]))},_projectLatlngs:function(C,H,e){var i=C[0]instanceof Q,o=C.length,s,p;if(i){for(p=[],s=0;s<o;s++)p[s]=this._map.latLngToLayerPoint(C[s]),e.extend(p[s]);H.push(p)}else for(s=0;s<o;s++)this._projectLatlngs(C[s],H,e)},_clipPoints:function(){var C=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(C))){if(this.options.noClip){this._parts=this._rings;return}var H=this._parts,e,i,o,s,p,v,x;for(e=0,o=0,s=this._rings.length;e<s;e++)for(x=this._rings[e],i=0,p=x.length;i<p-1;i++)v=R7(x[i],x[i+1],C,i,!0),v&&(H[o]=H[o]||[],H[o].push(v[0]),(v[1]!==x[i+1]||i===p-2)&&(H[o].push(v[1]),o++))}},_simplifyPoints:function(){for(var C=this._parts,H=this.options.smoothFactor,e=0,i=C.length;e<i;e++)C[e]=B7(C[e],H)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(C,H){var e,i,o,s,p,v,x=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(C))return!1;for(e=0,s=this._parts.length;e<s;e++)for(v=this._parts[e],i=0,p=v.length,o=p-1;i<p;o=i++)if(!(!H&&i===0)&&$7(C,v[o],v[i])<=x)return!0;return!1}});function hC(C,H){return new B1(C,H)}B1._flat=F7;var m2=B1.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return T7(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(C){var H=B1.prototype._convertLatLngs.call(this,C),e=H.length;return e>=2&&H[0]instanceof Q&&H[0].equals(H[e-1])&&H.pop(),H},_setLatLngs:function(C){B1.prototype._setLatLngs.call(this,C),u1(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return u1(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var C=this._renderer._bounds,H=this.options.weight,e=new T(H,H);if(C=new Y(C.min.subtract(e),C.max.add(e)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(C))){if(this.options.noClip){this._parts=this._rings;return}for(var i=0,o=this._rings.length,s;i<o;i++)s=P7(this._rings[i],C,!0),s.length&&this._parts.push(s)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(C){var H=!1,e,i,o,s,p,v,x,S;if(!this._pxBounds||!this._pxBounds.contains(C))return!1;for(s=0,x=this._parts.length;s<x;s++)for(e=this._parts[s],p=0,S=e.length,v=S-1;p<S;v=p++)i=e[p],o=e[v],i.y>C.y!=o.y>C.y&&C.x<(o.x-i.x)*(C.y-i.y)/(o.y-i.y)+i.x&&(H=!H);return H||B1.prototype._containsPoint.call(this,C,!0)}});function fC(C,H){return new m2(C,H)}var $1=T1.extend({initialize:function(C,H){g(this,H),this._layers={},C&&this.addData(C)},addData:function(C){var H=f1(C)?C:C.features,e,i,o;if(H){for(e=0,i=H.length;e<i;e++)o=H[e],(o.geometries||o.geometry||o.features||o.coordinates)&&this.addData(o);return this}var s=this.options;if(s.filter&&!s.filter(C))return this;var p=y5(C,s);return p?(p.feature=w5(C),p.defaultOptions=p.options,this.resetStyle(p),s.onEachFeature&&s.onEachFeature(C,p),this.addLayer(p)):this},resetStyle:function(C){return C===void 0?this.eachLayer(this.resetStyle,this):(C.options=V({},C.defaultOptions),this._setLayerStyle(C,this.options.style),this)},setStyle:function(C){return this.eachLayer(function(H){this._setLayerStyle(H,C)},this)},_setLayerStyle:function(C,H){C.setStyle&&(typeof H=="function"&&(H=H(C.feature)),C.setStyle(H))}});function y5(C,H){var e=C.type==="Feature"?C.geometry:C,i=e?e.coordinates:null,o=[],s=H&&H.pointToLayer,p=H&&H.coordsToLatLng||W3,v,x,S,_;if(!i&&!e)return null;switch(e.type){case"Point":return v=p(i),z7(s,C,v,H);case"MultiPoint":for(S=0,_=i.length;S<_;S++)v=p(i[S]),o.push(z7(s,C,v,H));return new T1(o);case"LineString":case"MultiLineString":return x=b5(i,e.type==="LineString"?0:1,p),new B1(x,H);case"Polygon":case"MultiPolygon":return x=b5(i,e.type==="Polygon"?1:2,p),new m2(x,H);case"GeometryCollection":for(S=0,_=e.geometries.length;S<_;S++){var w=y5({geometry:e.geometries[S],type:"Feature",properties:C.properties},H);w&&o.push(w)}return new T1(o);case"FeatureCollection":for(S=0,_=e.features.length;S<_;S++){var R=y5(e.features[S],H);R&&o.push(R)}return new T1(o);default:throw new Error("Invalid GeoJSON object.")}}function z7(C,H,e,i){return C?C(H,e):new g5(e,i&&i.markersInheritOptions&&i)}function W3(C){return new Q(C[1],C[0],C[2])}function b5(C,H,e){for(var i=[],o=0,s=C.length,p;o<s;o++)p=H?b5(C[o],H-1,e):(e||W3)(C[o]),i.push(p);return i}function U3(C,H){return C=I(C),C.alt!==void 0?[f(C.lng,H),f(C.lat,H),f(C.alt,H)]:[f(C.lng,H),f(C.lat,H)]}function O5(C,H,e,i){for(var o=[],s=0,p=C.length;s<p;s++)o.push(H?O5(C[s],u1(C[s])?0:H-1,e,i):U3(C[s],i));return!H&&e&&o.length>0&&o.push(o[0].slice()),o}function c2(C,H){return C.feature?V({},C.feature,{geometry:H}):w5(H)}function w5(C){return C.type==="Feature"||C.type==="FeatureCollection"?C:{type:"Feature",properties:{},geometry:C}}var G3={toGeoJSON:function(C){return c2(this,{type:"Point",coordinates:U3(this.getLatLng(),C)})}};g5.include(G3),z3.include(G3),_5.include(G3),B1.include({toGeoJSON:function(C){var H=!u1(this._latlngs),e=O5(this._latlngs,H?1:0,!1,C);return c2(this,{type:(H?"Multi":"")+"LineString",coordinates:e})}}),m2.include({toGeoJSON:function(C){var H=!u1(this._latlngs),e=H&&!u1(this._latlngs[0]),i=O5(this._latlngs,e?2:H?1:0,!0,C);return H||(i=[i]),c2(this,{type:(e?"Multi":"")+"Polygon",coordinates:i})}}),A2.include({toMultiPoint:function(C){var H=[];return this.eachLayer(function(e){H.push(e.toGeoJSON(C).geometry.coordinates)}),c2(this,{type:"MultiPoint",coordinates:H})},toGeoJSON:function(C){var H=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(H==="MultiPoint")return this.toMultiPoint(C);var e=H==="GeometryCollection",i=[];return this.eachLayer(function(o){if(o.toGeoJSON){var s=o.toGeoJSON(C);if(e)i.push(s.geometry);else{var p=w5(s);p.type==="FeatureCollection"?i.push.apply(i,p.features):i.push(p)}}}),e?c2(this,{geometries:i,type:"GeometryCollection"}):{type:"FeatureCollection",features:i}}});function W7(C,H){return new $1(C,H)}var ZC=W7,k5=S1.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(C,H,e){this._url=C,this._bounds=H1(H),g(this,e)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&($(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){J(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(C){return this.options.opacity=C,this._image&&this._updateOpacity(),this},setStyle:function(C){return C.opacity&&this.setOpacity(C.opacity),this},bringToFront:function(){return this._map&&d2(this._image),this},bringToBack:function(){return this._map&&l2(this._image),this},setUrl:function(C){return this._url=C,this._image&&(this._image.src=C),this},setBounds:function(C){return this._bounds=H1(C),this._map&&this._reset(),this},getEvents:function(){var C={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(C.zoomanim=this._animateZoom),C},setZIndex:function(C){return this.options.zIndex=C,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var C=this._url.tagName==="IMG",H=this._image=C?this._url:G("img");if($(H,"leaflet-image-layer"),this._zoomAnimated&&$(H,"leaflet-zoom-animated"),this.options.className&&$(H,this.options.className),H.onselectstart=u,H.onmousemove=u,H.onload=M(this.fire,this,"load"),H.onerror=M(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(H.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),C){this._url=H.src;return}H.src=this._url,H.alt=this.options.alt},_animateZoom:function(C){var H=this._map.getZoomScale(C.zoom),e=this._map._latLngBoundsToNewLayerBounds(this._bounds,C.zoom,C.center).min;X1(this._image,e,H)},_reset:function(){var C=this._image,H=new Y(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),e=H.getSize();V1(C,H.min),C.style.width=e.x+"px",C.style.height=e.y+"px"},_updateOpacity:function(){c1(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var C=this.options.errorOverlayUrl;C&&this._url!==C&&(this._url=C,this._image.src=C)},getCenter:function(){return this._bounds.getCenter()}}),SC=function(C,H,e){return new k5(C,H,e)},U7=k5.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var C=this._url.tagName==="VIDEO",H=this._image=C?this._url:G("video");if($(H,"leaflet-image-layer"),this._zoomAnimated&&$(H,"leaflet-zoom-animated"),this.options.className&&$(H,this.options.className),H.onselectstart=u,H.onmousemove=u,H.onloadeddata=M(this.fire,this,"load"),C){for(var e=H.getElementsByTagName("source"),i=[],o=0;o<e.length;o++)i.push(e[o].src);this._url=e.length>0?i:[H.src];return}f1(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(H.style,"objectFit")&&(H.style.objectFit="fill"),H.autoplay=!!this.options.autoplay,H.loop=!!this.options.loop,H.muted=!!this.options.muted,H.playsInline=!!this.options.playsInline;for(var s=0;s<this._url.length;s++){var p=G("source");p.src=this._url[s],H.appendChild(p)}}});function gC(C,H,e){return new U7(C,H,e)}var G7=k5.extend({_initImage:function(){var C=this._image=this._url;$(C,"leaflet-image-layer"),this._zoomAnimated&&$(C,"leaflet-zoom-animated"),this.options.className&&$(C,this.options.className),C.onselectstart=u,C.onmousemove=u}});function _C(C,H,e){return new G7(C,H,e)}var b1=S1.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(C,H){C&&(C instanceof Q||f1(C))?(this._latlng=I(C),g(this,H)):(g(this,C),this._source=H),this.options.content&&(this._content=this.options.content)},openOn:function(C){return C=arguments.length?C:this._source._map,C.hasLayer(this)||C.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(C){return this._map?this.close():(arguments.length?this._source=C:C=this._source,this._prepareOpen(),this.openOn(C._map)),this},onAdd:function(C){this._zoomAnimated=C._zoomAnimated,this._container||this._initLayout(),C._fadeAnimated&&c1(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),C._fadeAnimated&&c1(this._container,1),this.bringToFront(),this.options.interactive&&($(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(C){C._fadeAnimated?(c1(this._container,0),this._removeTimeout=setTimeout(M(J,void 0,this._container),200)):J(this._container),this.options.interactive&&(C1(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(C){return this._latlng=I(C),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(C){return this._content=C,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var C={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(C.zoomanim=this._animateZoom),C},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&d2(this._container),this},bringToBack:function(){return this._map&&l2(this._container),this},_prepareOpen:function(C){var H=this._source;if(!H._map)return!1;if(H instanceof T1){H=null;var e=this._source._layers;for(var i in e)if(e[i]._map){H=e[i];break}if(!H)return!1;this._source=H}if(!C)if(H.getCenter)C=H.getCenter();else if(H.getLatLng)C=H.getLatLng();else if(H.getBounds)C=H.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(C),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var C=this._contentNode,H=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof H=="string")C.innerHTML=H;else{for(;C.hasChildNodes();)C.removeChild(C.firstChild);C.appendChild(H)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var C=this._map.latLngToLayerPoint(this._latlng),H=P(this.options.offset),e=this._getAnchor();this._zoomAnimated?V1(this._container,C.add(e)):H=H.add(C).add(e);var i=this._containerBottom=-H.y,o=this._containerLeft=-Math.round(this._containerWidth/2)+H.x;this._container.style.bottom=i+"px",this._container.style.left=o+"px"}},_getAnchor:function(){return[0,0]}});z.include({_initOverlay:function(C,H,e,i){var o=H;return o instanceof C||(o=new C(i).setContent(H)),e&&o.setLatLng(e),o}}),S1.include({_initOverlay:function(C,H,e,i){var o=e;return o instanceof C?(g(o,i),o._source=this):(o=H&&!i?H:new C(i,this),o.setContent(e)),o}});var P5=b1.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(C){return C=arguments.length?C:this._source._map,!C.hasLayer(this)&&C._popup&&C._popup.options.autoClose&&C.removeLayer(C._popup),C._popup=this,b1.prototype.openOn.call(this,C)},onAdd:function(C){b1.prototype.onAdd.call(this,C),C.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof U1||this._source.on("preclick",H2))},onRemove:function(C){b1.prototype.onRemove.call(this,C),C.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof U1||this._source.off("preclick",H2))},getEvents:function(){var C=b1.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(C.preclick=this.close),this.options.keepInView&&(C.moveend=this._adjustPan),C},_initLayout:function(){var C="leaflet-popup",H=this._container=G("div",C+" "+(this.options.className||"")+" leaflet-zoom-animated"),e=this._wrapper=G("div",C+"-content-wrapper",H);if(this._contentNode=G("div",C+"-content",e),F2(H),B3(this._contentNode),B(H,"contextmenu",H2),this._tipContainer=G("div",C+"-tip-container",H),this._tip=G("div",C+"-tip",this._tipContainer),this.options.closeButton){var i=this._closeButton=G("a",C+"-close-button",H);i.setAttribute("role","button"),i.setAttribute("aria-label","Close popup"),i.href="#close",i.innerHTML='<span aria-hidden="true">&#215;</span>',B(i,"click",function(o){t1(o),this.close()},this)}},_updateLayout:function(){var C=this._contentNode,H=C.style;H.width="",H.whiteSpace="nowrap";var e=C.offsetWidth;e=Math.min(e,this.options.maxWidth),e=Math.max(e,this.options.minWidth),H.width=e+1+"px",H.whiteSpace="",H.height="";var i=C.offsetHeight,o=this.options.maxHeight,s="leaflet-popup-scrolled";o&&i>o?(H.height=o+"px",$(C,s)):C1(C,s),this._containerWidth=this._container.offsetWidth},_animateZoom:function(C){var H=this._map._latLngToNewLayerPoint(this._latlng,C.zoom,C.center),e=this._getAnchor();V1(this._container,H.add(e))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var C=this._map,H=parseInt(B2(this._container,"marginBottom"),10)||0,e=this._container.offsetHeight+H,i=this._containerWidth,o=new T(this._containerLeft,-e-this._containerBottom);o._add(C2(this._container));var s=C.layerPointToContainerPoint(o),p=P(this.options.autoPanPadding),v=P(this.options.autoPanPaddingTopLeft||p),x=P(this.options.autoPanPaddingBottomRight||p),S=C.getSize(),_=0,w=0;s.x+i+x.x>S.x&&(_=s.x+i-S.x+x.x),s.x-_-v.x<0&&(_=s.x-v.x),s.y+e+x.y>S.y&&(w=s.y+e-S.y+x.y),s.y-w-v.y<0&&(w=s.y-v.y),(_||w)&&(this.options.keepInView&&(this._autopanning=!0),C.fire("autopanstart").panBy([_,w]))}},_getAnchor:function(){return P(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),yC=function(C,H){return new P5(C,H)};z.mergeOptions({closePopupOnClick:!0}),z.include({openPopup:function(C,H,e){return this._initOverlay(P5,C,H,e).openOn(this),this},closePopup:function(C){return C=arguments.length?C:this._popup,C&&C.close(),this}}),S1.include({bindPopup:function(C,H){return this._popup=this._initOverlay(P5,this._popup,C,H),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(C){return this._popup&&(this instanceof T1||(this._popup._source=this),this._popup._prepareOpen(C||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(C){return this._popup&&this._popup.setContent(C),this},getPopup:function(){return this._popup},_openPopup:function(C){if(!(!this._popup||!this._map)){V2(C);var H=C.layer||C.target;if(this._popup._source===H&&!(H instanceof U1)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(C.latlng);return}this._popup._source=H,this.openPopup(C.latlng)}},_movePopup:function(C){this._popup.setLatLng(C.latlng)},_onKeyPress:function(C){C.originalEvent.keyCode===13&&this._openPopup(C)}});var T5=b1.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(C){b1.prototype.onAdd.call(this,C),this.setOpacity(this.options.opacity),C.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(C){b1.prototype.onRemove.call(this,C),C.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var C=b1.prototype.getEvents.call(this);return this.options.permanent||(C.preclick=this.close),C},_initLayout:function(){var C="leaflet-tooltip",H=C+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=G("div",H),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+l(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(C){var H,e,i=this._map,o=this._container,s=i.latLngToContainerPoint(i.getCenter()),p=i.layerPointToContainerPoint(C),v=this.options.direction,x=o.offsetWidth,S=o.offsetHeight,_=P(this.options.offset),w=this._getAnchor();v==="top"?(H=x/2,e=S):v==="bottom"?(H=x/2,e=0):v==="center"?(H=x/2,e=S/2):v==="right"?(H=0,e=S/2):v==="left"?(H=x,e=S/2):p.x<s.x?(v="right",H=0,e=S/2):(v="left",H=x+(_.x+w.x)*2,e=S/2),C=C.subtract(P(H,e,!0)).add(_).add(w),C1(o,"leaflet-tooltip-right"),C1(o,"leaflet-tooltip-left"),C1(o,"leaflet-tooltip-top"),C1(o,"leaflet-tooltip-bottom"),$(o,"leaflet-tooltip-"+v),V1(o,C)},_updatePosition:function(){var C=this._map.latLngToLayerPoint(this._latlng);this._setPosition(C)},setOpacity:function(C){this.options.opacity=C,this._container&&c1(this._container,C)},_animateZoom:function(C){var H=this._map._latLngToNewLayerPoint(this._latlng,C.zoom,C.center);this._setPosition(H)},_getAnchor:function(){return P(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),bC=function(C,H){return new T5(C,H)};z.include({openTooltip:function(C,H,e){return this._initOverlay(T5,C,H,e).openOn(this),this},closeTooltip:function(C){return C.close(),this}}),S1.include({bindTooltip:function(C,H){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(T5,this._tooltip,C,H),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(C){if(!(!C&&this._tooltipHandlersAdded)){var H=C?"off":"on",e={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?e.add=this._openTooltip:(e.mouseover=this._openTooltip,e.mouseout=this.closeTooltip,e.click=this._openTooltip,this._map?this._addFocusListeners():e.add=this._addFocusListeners),this._tooltip.options.sticky&&(e.mousemove=this._moveTooltip),this[H](e),this._tooltipHandlersAdded=!C}},openTooltip:function(C){return this._tooltip&&(this instanceof T1||(this._tooltip._source=this),this._tooltip._prepareOpen(C)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(C){return this._tooltip&&this._tooltip.setContent(C),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(C){var H=typeof C.getElement=="function"&&C.getElement();H&&(B(H,"focus",function(){this._tooltip._source=C,this.openTooltip()},this),B(H,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(C){var H=typeof C.getElement=="function"&&C.getElement();H&&H.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(C){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var H=this;this._map.once("moveend",function(){H._openOnceFlag=!1,H._openTooltip(C)});return}this._tooltip._source=C.layer||C.target,this.openTooltip(this._tooltip.options.sticky?C.latlng:void 0)}},_moveTooltip:function(C){var H=C.latlng,e,i;this._tooltip.options.sticky&&C.originalEvent&&(e=this._map.mouseEventToContainerPoint(C.originalEvent),i=this._map.containerPointToLayerPoint(e),H=this._map.layerPointToLatLng(i)),this._tooltip.setLatLng(H)}});var Q7=p2.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(C){var H=C&&C.tagName==="DIV"?C:document.createElement("div"),e=this.options;if(e.html instanceof Element?(v5(H),H.appendChild(e.html)):H.innerHTML=e.html!==!1?e.html:"",e.bgPos){var i=P(e.bgPos);H.style.backgroundPosition=-i.x+"px "+-i.y+"px"}return this._setIconStyles(H,"icon"),H},createShadow:function(){return null}});function OC(C){return new Q7(C)}p2.Default=I2;var z2=S1.extend({options:{tileSize:256,opacity:1,updateWhenIdle:b.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(C){g(this,C)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(C){C._addZoomLimit(this)},onRemove:function(C){this._removeAllTiles(),J(this._container),C._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(d2(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(l2(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(C){return this.options.opacity=C,this._updateOpacity(),this},setZIndex:function(C){return this.options.zIndex=C,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var C=this._clampZoom(this._map.getZoom());C!==this._tileZoom&&(this._tileZoom=C,this._updateLevels()),this._update()}return this},getEvents:function(){var C={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=A(this._onMoveEnd,this.options.updateInterval,this)),C.move=this._onMove),this._zoomAnimated&&(C.zoomanim=this._animateZoom),C},createTile:function(){return document.createElement("div")},getTileSize:function(){var C=this.options.tileSize;return C instanceof T?C:new T(C,C)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(C){for(var H=this.getPane().children,e=-C(-1/0,1/0),i=0,o=H.length,s;i<o;i++)s=H[i].style.zIndex,H[i]!==this._container&&s&&(e=C(e,+s));isFinite(e)&&(this.options.zIndex=e+C(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!b.ielt9){c1(this._container,this.options.opacity);var C=+new Date,H=!1,e=!1;for(var i in this._tiles){var o=this._tiles[i];if(!(!o.current||!o.loaded)){var s=Math.min(1,(C-o.loaded)/200);c1(o.el,s),s<1?H=!0:(o.active?e=!0:this._onOpaqueTile(o),o.active=!0)}}e&&!this._noPrune&&this._pruneTiles(),H&&(m1(this._fadeFrame),this._fadeFrame=a1(this._updateOpacity,this))}},_onOpaqueTile:u,_initContainer:function(){this._container||(this._container=G("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var C=this._tileZoom,H=this.options.maxZoom;if(C!==void 0){for(var e in this._levels)e=Number(e),this._levels[e].el.children.length||e===C?(this._levels[e].el.style.zIndex=H-Math.abs(C-e),this._onUpdateLevel(e)):(J(this._levels[e].el),this._removeTilesAtZoom(e),this._onRemoveLevel(e),delete this._levels[e]);var i=this._levels[C],o=this._map;return i||(i=this._levels[C]={},i.el=G("div","leaflet-tile-container leaflet-zoom-animated",this._container),i.el.style.zIndex=H,i.origin=o.project(o.unproject(o.getPixelOrigin()),C).round(),i.zoom=C,this._setZoomTransform(i,o.getCenter(),o.getZoom()),u(i.el.offsetWidth),this._onCreateLevel(i)),this._level=i,i}},_onUpdateLevel:u,_onRemoveLevel:u,_onCreateLevel:u,_pruneTiles:function(){if(this._map){var C,H,e=this._map.getZoom();if(e>this.options.maxZoom||e<this.options.minZoom){this._removeAllTiles();return}for(C in this._tiles)H=this._tiles[C],H.retain=H.current;for(C in this._tiles)if(H=this._tiles[C],H.current&&!H.active){var i=H.coords;this._retainParent(i.x,i.y,i.z,i.z-5)||this._retainChildren(i.x,i.y,i.z,i.z+2)}for(C in this._tiles)this._tiles[C].retain||this._removeTile(C)}},_removeTilesAtZoom:function(C){for(var H in this._tiles)this._tiles[H].coords.z===C&&this._removeTile(H)},_removeAllTiles:function(){for(var C in this._tiles)this._removeTile(C)},_invalidateAll:function(){for(var C in this._levels)J(this._levels[C].el),this._onRemoveLevel(Number(C)),delete this._levels[C];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(C,H,e,i){var o=Math.floor(C/2),s=Math.floor(H/2),p=e-1,v=new T(+o,+s);v.z=+p;var x=this._tileCoordsToKey(v),S=this._tiles[x];return S&&S.active?(S.retain=!0,!0):(S&&S.loaded&&(S.retain=!0),p>i?this._retainParent(o,s,p,i):!1)},_retainChildren:function(C,H,e,i){for(var o=2*C;o<2*C+2;o++)for(var s=2*H;s<2*H+2;s++){var p=new T(o,s);p.z=e+1;var v=this._tileCoordsToKey(p),x=this._tiles[v];if(x&&x.active){x.retain=!0;continue}else x&&x.loaded&&(x.retain=!0);e+1<i&&this._retainChildren(o,s,e+1,i)}},_resetView:function(C){var H=C&&(C.pinch||C.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),H,H)},_animateZoom:function(C){this._setView(C.center,C.zoom,!0,C.noUpdate)},_clampZoom:function(C){var H=this.options;return H.minNativeZoom!==void 0&&C<H.minNativeZoom?H.minNativeZoom:H.maxNativeZoom!==void 0&&H.maxNativeZoom<C?H.maxNativeZoom:C},_setView:function(C,H,e,i){var o=Math.round(H);this.options.maxZoom!==void 0&&o>this.options.maxZoom||this.options.minZoom!==void 0&&o<this.options.minZoom?o=void 0:o=this._clampZoom(o);var s=this.options.updateWhenZooming&&o!==this._tileZoom;(!i||s)&&(this._tileZoom=o,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),o!==void 0&&this._update(C),e||this._pruneTiles(),this._noPrune=!!e),this._setZoomTransforms(C,H)},_setZoomTransforms:function(C,H){for(var e in this._levels)this._setZoomTransform(this._levels[e],C,H)},_setZoomTransform:function(C,H,e){var i=this._map.getZoomScale(e,C.zoom),o=C.origin.multiplyBy(i).subtract(this._map._getNewPixelOrigin(H,e)).round();b.any3d?X1(C.el,o,i):V1(C.el,o)},_resetGrid:function(){var C=this._map,H=C.options.crs,e=this._tileSize=this.getTileSize(),i=this._tileZoom,o=this._map.getPixelWorldBounds(this._tileZoom);o&&(this._globalTileRange=this._pxBoundsToTileRange(o)),this._wrapX=H.wrapLng&&!this.options.noWrap&&[Math.floor(C.project([0,H.wrapLng[0]],i).x/e.x),Math.ceil(C.project([0,H.wrapLng[1]],i).x/e.y)],this._wrapY=H.wrapLat&&!this.options.noWrap&&[Math.floor(C.project([H.wrapLat[0],0],i).y/e.x),Math.ceil(C.project([H.wrapLat[1],0],i).y/e.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(C){var H=this._map,e=H._animatingZoom?Math.max(H._animateToZoom,H.getZoom()):H.getZoom(),i=H.getZoomScale(e,this._tileZoom),o=H.project(C,this._tileZoom).floor(),s=H.getSize().divideBy(i*2);return new Y(o.subtract(s),o.add(s))},_update:function(C){var H=this._map;if(H){var e=this._clampZoom(H.getZoom());if(C===void 0&&(C=H.getCenter()),this._tileZoom!==void 0){var i=this._getTiledPixelBounds(C),o=this._pxBoundsToTileRange(i),s=o.getCenter(),p=[],v=this.options.keepBuffer,x=new Y(o.getBottomLeft().subtract([v,-v]),o.getTopRight().add([v,-v]));if(!(isFinite(o.min.x)&&isFinite(o.min.y)&&isFinite(o.max.x)&&isFinite(o.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var S in this._tiles){var _=this._tiles[S].coords;(_.z!==this._tileZoom||!x.contains(new T(_.x,_.y)))&&(this._tiles[S].current=!1)}if(Math.abs(e-this._tileZoom)>1){this._setView(C,e);return}for(var w=o.min.y;w<=o.max.y;w++)for(var R=o.min.x;R<=o.max.x;R++){var r1=new T(R,w);if(r1.z=this._tileZoom,!!this._isValidTile(r1)){var L1=this._tiles[this._tileCoordsToKey(r1)];L1?L1.current=!0:p.push(r1)}}if(p.sort(function(n1,v2){return n1.distanceTo(s)-v2.distanceTo(s)}),p.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var v1=document.createDocumentFragment();for(R=0;R<p.length;R++)this._addTile(p[R],v1);this._level.el.appendChild(v1)}}}},_isValidTile:function(C){var H=this._map.options.crs;if(!H.infinite){var e=this._globalTileRange;if(!H.wrapLng&&(C.x<e.min.x||C.x>e.max.x)||!H.wrapLat&&(C.y<e.min.y||C.y>e.max.y))return!1}if(!this.options.bounds)return!0;var i=this._tileCoordsToBounds(C);return H1(this.options.bounds).overlaps(i)},_keyToBounds:function(C){return this._tileCoordsToBounds(this._keyToTileCoords(C))},_tileCoordsToNwSe:function(C){var H=this._map,e=this.getTileSize(),i=C.scaleBy(e),o=i.add(e),s=H.unproject(i,C.z),p=H.unproject(o,C.z);return[s,p]},_tileCoordsToBounds:function(C){var H=this._tileCoordsToNwSe(C),e=new o1(H[0],H[1]);return this.options.noWrap||(e=this._map.wrapLatLngBounds(e)),e},_tileCoordsToKey:function(C){return C.x+":"+C.y+":"+C.z},_keyToTileCoords:function(C){var H=C.split(":"),e=new T(+H[0],+H[1]);return e.z=+H[2],e},_removeTile:function(C){var H=this._tiles[C];H&&(J(H.el),delete this._tiles[C],this.fire("tileunload",{tile:H.el,coords:this._keyToTileCoords(C)}))},_initTile:function(C){$(C,"leaflet-tile");var H=this.getTileSize();C.style.width=H.x+"px",C.style.height=H.y+"px",C.onselectstart=u,C.onmousemove=u,b.ielt9&&this.options.opacity<1&&c1(C,this.options.opacity)},_addTile:function(C,H){var e=this._getTilePos(C),i=this._tileCoordsToKey(C),o=this.createTile(this._wrapCoords(C),M(this._tileReady,this,C));this._initTile(o),this.createTile.length<2&&a1(M(this._tileReady,this,C,null,o)),V1(o,e),this._tiles[i]={el:o,coords:C,current:!0},H.appendChild(o),this.fire("tileloadstart",{tile:o,coords:C})},_tileReady:function(C,H,e){H&&this.fire("tileerror",{error:H,tile:e,coords:C});var i=this._tileCoordsToKey(C);e=this._tiles[i],e&&(e.loaded=+new Date,this._map._fadeAnimated?(c1(e.el,0),m1(this._fadeFrame),this._fadeFrame=a1(this._updateOpacity,this)):(e.active=!0,this._pruneTiles()),H||($(e.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:e.el,coords:C})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),b.ielt9||!this._map._fadeAnimated?a1(this._pruneTiles,this):setTimeout(M(this._pruneTiles,this),250)))},_getTilePos:function(C){return C.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(C){var H=new T(this._wrapX?m(C.x,this._wrapX):C.x,this._wrapY?m(C.y,this._wrapY):C.y);return H.z=C.z,H},_pxBoundsToTileRange:function(C){var H=this.getTileSize();return new Y(C.min.unscaleBy(H).floor(),C.max.unscaleBy(H).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var C in this._tiles)if(!this._tiles[C].loaded)return!1;return!0}});function wC(C){return new z2(C)}var u2=z2.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(C,H){this._url=C,H=g(this,H),H.detectRetina&&b.retina&&H.maxZoom>0?(H.tileSize=Math.floor(H.tileSize/2),H.zoomReverse?(H.zoomOffset--,H.minZoom=Math.min(H.maxZoom,H.minZoom+1)):(H.zoomOffset++,H.maxZoom=Math.max(H.minZoom,H.maxZoom-1)),H.minZoom=Math.max(0,H.minZoom)):H.zoomReverse?H.minZoom=Math.min(H.maxZoom,H.minZoom):H.maxZoom=Math.max(H.minZoom,H.maxZoom),typeof H.subdomains=="string"&&(H.subdomains=H.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(C,H){return this._url===C&&H===void 0&&(H=!0),this._url=C,H||this.redraw(),this},createTile:function(C,H){var e=document.createElement("img");return B(e,"load",M(this._tileOnLoad,this,H,e)),B(e,"error",M(this._tileOnError,this,H,e)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(e.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(e.referrerPolicy=this.options.referrerPolicy),e.alt="",e.src=this.getTileUrl(C),e},getTileUrl:function(C){var H={r:b.retina?"@2x":"",s:this._getSubdomain(C),x:C.x,y:C.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var e=this._globalTileRange.max.y-C.y;this.options.tms&&(H.y=e),H["-y"]=e}return j0(this._url,V(H,this.options))},_tileOnLoad:function(C,H){b.ielt9?setTimeout(M(C,this,null,H),0):C(null,H)},_tileOnError:function(C,H,e){var i=this.options.errorTileUrl;i&&H.getAttribute("src")!==i&&(H.src=i),C(e,H)},_onTileRemove:function(C){C.tile.onload=null},_getZoomForUrl:function(){var C=this._tileZoom,H=this.options.maxZoom,e=this.options.zoomReverse,i=this.options.zoomOffset;return e&&(C=H-C),C+i},_getSubdomain:function(C){var H=Math.abs(C.x+C.y)%this.options.subdomains.length;return this.options.subdomains[H]},_abortLoading:function(){var C,H;for(C in this._tiles)if(this._tiles[C].coords.z!==this._tileZoom&&(H=this._tiles[C].el,H.onload=u,H.onerror=u,!H.complete)){H.src=m5;var e=this._tiles[C].coords;J(H),delete this._tiles[C],this.fire("tileabort",{tile:H,coords:e})}},_removeTile:function(C){var H=this._tiles[C];if(H)return H.el.setAttribute("src",m5),z2.prototype._removeTile.call(this,C)},_tileReady:function(C,H,e){if(!(!this._map||e&&e.getAttribute("src")===m5))return z2.prototype._tileReady.call(this,C,H,e)}});function K7(C,H){return new u2(C,H)}var j7=u2.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(C,H){this._url=C;var e=V({},this.defaultWmsParams);for(var i in H)i in this.options||(e[i]=H[i]);H=g(this,H);var o=H.detectRetina&&b.retina?2:1,s=this.getTileSize();e.width=s.x*o,e.height=s.y*o,this.wmsParams=e},onAdd:function(C){this._crs=this.options.crs||C.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var H=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[H]=this._crs.code,u2.prototype.onAdd.call(this,C)},getTileUrl:function(C){var H=this._tileCoordsToNwSe(C),e=this._crs,i=M1(e.project(H[0]),e.project(H[1])),o=i.min,s=i.max,p=(this._wmsVersion>=1.3&&this._crs===N7?[o.y,o.x,s.y,s.x]:[o.x,o.y,s.x,s.y]).join(","),v=u2.prototype.getTileUrl.call(this,C);return v+X(this.wmsParams,v,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+p},setParams:function(C,H){return V(this.wmsParams,C),H||this.redraw(),this}});function kC(C,H){return new j7(C,H)}u2.WMS=j7,K7.wms=kC;var E1=S1.extend({options:{padding:.1},initialize:function(C){g(this,C),l(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),$(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var C={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(C.zoomanim=this._onAnimZoom),C},_onAnimZoom:function(C){this._updateTransform(C.center,C.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(C,H){var e=this._map.getZoomScale(H,this._zoom),i=this._map.getSize().multiplyBy(.5+this.options.padding),o=this._map.project(this._center,H),s=i.multiplyBy(-e).add(o).subtract(this._map._getNewPixelOrigin(C,H));b.any3d?X1(this._container,s,e):V1(this._container,s)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var C in this._layers)this._layers[C]._reset()},_onZoomEnd:function(){for(var C in this._layers)this._layers[C]._project()},_updatePaths:function(){for(var C in this._layers)this._layers[C]._update()},_update:function(){var C=this.options.padding,H=this._map.getSize(),e=this._map.containerPointToLayerPoint(H.multiplyBy(-C)).round();this._bounds=new Y(e,e.add(H.multiplyBy(1+C*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),q7=E1.extend({options:{tolerance:0},getEvents:function(){var C=E1.prototype.getEvents.call(this);return C.viewprereset=this._onViewPreReset,C},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){E1.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var C=this._container=document.createElement("canvas");B(C,"mousemove",this._onMouseMove,this),B(C,"click dblclick mousedown mouseup contextmenu",this._onClick,this),B(C,"mouseout",this._handleMouseOut,this),C._leaflet_disable_events=!0,this._ctx=C.getContext("2d")},_destroyContainer:function(){m1(this._redrawRequest),delete this._ctx,J(this._container),K(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var C;this._redrawBounds=null;for(var H in this._layers)C=this._layers[H],C._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){E1.prototype._update.call(this);var C=this._bounds,H=this._container,e=C.getSize(),i=b.retina?2:1;V1(H,C.min),H.width=i*e.x,H.height=i*e.y,H.style.width=e.x+"px",H.style.height=e.y+"px",b.retina&&this._ctx.scale(2,2),this._ctx.translate(-C.min.x,-C.min.y),this.fire("update")}},_reset:function(){E1.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(C){this._updateDashArray(C),this._layers[l(C)]=C;var H=C._order={layer:C,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=H),this._drawLast=H,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(C){this._requestRedraw(C)},_removePath:function(C){var H=C._order,e=H.next,i=H.prev;e?e.prev=i:this._drawLast=i,i?i.next=e:this._drawFirst=e,delete C._order,delete this._layers[l(C)],this._requestRedraw(C)},_updatePath:function(C){this._extendRedrawBounds(C),C._project(),C._update(),this._requestRedraw(C)},_updateStyle:function(C){this._updateDashArray(C),this._requestRedraw(C)},_updateDashArray:function(C){if(typeof C.options.dashArray=="string"){var H=C.options.dashArray.split(/[, ]+/),e=[],i,o;for(o=0;o<H.length;o++){if(i=Number(H[o]),isNaN(i))return;e.push(i)}C.options._dashArray=e}else C.options._dashArray=C.options.dashArray},_requestRedraw:function(C){this._map&&(this._extendRedrawBounds(C),this._redrawRequest=this._redrawRequest||a1(this._redraw,this))},_extendRedrawBounds:function(C){if(C._pxBounds){var H=(C.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new Y,this._redrawBounds.extend(C._pxBounds.min.subtract([H,H])),this._redrawBounds.extend(C._pxBounds.max.add([H,H]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var C=this._redrawBounds;if(C){var H=C.getSize();this._ctx.clearRect(C.min.x,C.min.y,H.x,H.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var C,H=this._redrawBounds;if(this._ctx.save(),H){var e=H.getSize();this._ctx.beginPath(),this._ctx.rect(H.min.x,H.min.y,e.x,e.y),this._ctx.clip()}this._drawing=!0;for(var i=this._drawFirst;i;i=i.next)C=i.layer,(!H||C._pxBounds&&C._pxBounds.intersects(H))&&C._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(C,H){if(this._drawing){var e,i,o,s,p=C._parts,v=p.length,x=this._ctx;if(v){for(x.beginPath(),e=0;e<v;e++){for(i=0,o=p[e].length;i<o;i++)s=p[e][i],x[i?"lineTo":"moveTo"](s.x,s.y);H&&x.closePath()}this._fillStroke(x,C)}}},_updateCircle:function(C){if(!(!this._drawing||C._empty())){var H=C._point,e=this._ctx,i=Math.max(Math.round(C._radius),1),o=(Math.max(Math.round(C._radiusY),1)||i)/i;o!==1&&(e.save(),e.scale(1,o)),e.beginPath(),e.arc(H.x,H.y/o,i,0,Math.PI*2,!1),o!==1&&e.restore(),this._fillStroke(e,C)}},_fillStroke:function(C,H){var e=H.options;e.fill&&(C.globalAlpha=e.fillOpacity,C.fillStyle=e.fillColor||e.color,C.fill(e.fillRule||"evenodd")),e.stroke&&e.weight!==0&&(C.setLineDash&&C.setLineDash(H.options&&H.options._dashArray||[]),C.globalAlpha=e.opacity,C.lineWidth=e.weight,C.strokeStyle=e.color,C.lineCap=e.lineCap,C.lineJoin=e.lineJoin,C.stroke())},_onClick:function(C){for(var H=this._map.mouseEventToLayerPoint(C),e,i,o=this._drawFirst;o;o=o.next)e=o.layer,e.options.interactive&&e._containsPoint(H)&&(!(C.type==="click"||C.type==="preclick")||!this._map._draggableMoved(e))&&(i=e);this._fireEvent(i?[i]:!1,C)},_onMouseMove:function(C){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var H=this._map.mouseEventToLayerPoint(C);this._handleMouseHover(C,H)}},_handleMouseOut:function(C){var H=this._hoveredLayer;H&&(C1(this._container,"leaflet-interactive"),this._fireEvent([H],C,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(C,H){if(!this._mouseHoverThrottled){for(var e,i,o=this._drawFirst;o;o=o.next)e=o.layer,e.options.interactive&&e._containsPoint(H)&&(i=e);i!==this._hoveredLayer&&(this._handleMouseOut(C),i&&($(this._container,"leaflet-interactive"),this._fireEvent([i],C,"mouseover"),this._hoveredLayer=i)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,C),this._mouseHoverThrottled=!0,setTimeout(M(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(C,H,e){this._map._fireDOMEvent(H,e||H.type,C)},_bringToFront:function(C){var H=C._order;if(H){var e=H.next,i=H.prev;if(e)e.prev=i;else return;i?i.next=e:e&&(this._drawFirst=e),H.prev=this._drawLast,this._drawLast.next=H,H.next=null,this._drawLast=H,this._requestRedraw(C)}},_bringToBack:function(C){var H=C._order;if(H){var e=H.next,i=H.prev;if(i)i.next=e;else return;e?e.prev=i:i&&(this._drawLast=i),H.prev=null,H.next=this._drawFirst,this._drawFirst.prev=H,this._drawFirst=H,this._requestRedraw(C)}}});function Y7(C){return b.canvas?new q7(C):null}var W2=(function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(C){return document.createElement("<lvml:"+C+' class="lvml">')}}catch{}return function(C){return document.createElement("<"+C+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}})(),PC={_initContainer:function(){this._container=G("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(E1.prototype._update.call(this),this.fire("update"))},_initPath:function(C){var H=C._container=W2("shape");$(H,"leaflet-vml-shape "+(this.options.className||"")),H.coordsize="1 1",C._path=W2("path"),H.appendChild(C._path),this._updateStyle(C),this._layers[l(C)]=C},_addPath:function(C){var H=C._container;this._container.appendChild(H),C.options.interactive&&C.addInteractiveTarget(H)},_removePath:function(C){var H=C._container;J(H),C.removeInteractiveTarget(H),delete this._layers[l(C)]},_updateStyle:function(C){var H=C._stroke,e=C._fill,i=C.options,o=C._container;o.stroked=!!i.stroke,o.filled=!!i.fill,i.stroke?(H||(H=C._stroke=W2("stroke")),o.appendChild(H),H.weight=i.weight+"px",H.color=i.color,H.opacity=i.opacity,i.dashArray?H.dashStyle=f1(i.dashArray)?i.dashArray.join(" "):i.dashArray.replace(/( *, *)/g," "):H.dashStyle="",H.endcap=i.lineCap.replace("butt","flat"),H.joinstyle=i.lineJoin):H&&(o.removeChild(H),C._stroke=null),i.fill?(e||(e=C._fill=W2("fill")),o.appendChild(e),e.color=i.fillColor||i.color,e.opacity=i.fillOpacity):e&&(o.removeChild(e),C._fill=null)},_updateCircle:function(C){var H=C._point.round(),e=Math.round(C._radius),i=Math.round(C._radiusY||e);this._setPath(C,C._empty()?"M0 0":"AL "+H.x+","+H.y+" "+e+","+i+" 0,"+65535*360)},_setPath:function(C,H){C._path.v=H},_bringToFront:function(C){d2(C._container)},_bringToBack:function(C){l2(C._container)}},B5=b.vml?W2:H7,U2=E1.extend({_initContainer:function(){this._container=B5("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=B5("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){J(this._container),K(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){E1.prototype._update.call(this);var C=this._bounds,H=C.getSize(),e=this._container;(!this._svgSize||!this._svgSize.equals(H))&&(this._svgSize=H,e.setAttribute("width",H.x),e.setAttribute("height",H.y)),V1(e,C.min),e.setAttribute("viewBox",[C.min.x,C.min.y,H.x,H.y].join(" ")),this.fire("update")}},_initPath:function(C){var H=C._path=B5("path");C.options.className&&$(H,C.options.className),C.options.interactive&&$(H,"leaflet-interactive"),this._updateStyle(C),this._layers[l(C)]=C},_addPath:function(C){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(C._path),C.addInteractiveTarget(C._path)},_removePath:function(C){J(C._path),C.removeInteractiveTarget(C._path),delete this._layers[l(C)]},_updatePath:function(C){C._project(),C._update()},_updateStyle:function(C){var H=C._path,e=C.options;H&&(e.stroke?(H.setAttribute("stroke",e.color),H.setAttribute("stroke-opacity",e.opacity),H.setAttribute("stroke-width",e.weight),H.setAttribute("stroke-linecap",e.lineCap),H.setAttribute("stroke-linejoin",e.lineJoin),e.dashArray?H.setAttribute("stroke-dasharray",e.dashArray):H.removeAttribute("stroke-dasharray"),e.dashOffset?H.setAttribute("stroke-dashoffset",e.dashOffset):H.removeAttribute("stroke-dashoffset")):H.setAttribute("stroke","none"),e.fill?(H.setAttribute("fill",e.fillColor||e.color),H.setAttribute("fill-opacity",e.fillOpacity),H.setAttribute("fill-rule",e.fillRule||"evenodd")):H.setAttribute("fill","none"))},_updatePoly:function(C,H){this._setPath(C,V7(C._parts,H))},_updateCircle:function(C){var H=C._point,e=Math.max(Math.round(C._radius),1),i=Math.max(Math.round(C._radiusY),1)||e,o="a"+e+","+i+" 0 1,0 ",s=C._empty()?"M0 0":"M"+(H.x-e)+","+H.y+o+e*2+",0 "+o+-e*2+",0 ";this._setPath(C,s)},_setPath:function(C,H){C._path.setAttribute("d",H)},_bringToFront:function(C){d2(C._path)},_bringToBack:function(C){l2(C._path)}});b.vml&&U2.include(PC);function J7(C){return b.svg||b.vml?new U2(C):null}z.include({getRenderer:function(C){var H=C.options.renderer||this._getPaneRenderer(C.options.pane)||this.options.renderer||this._renderer;return H||(H=this._renderer=this._createRenderer()),this.hasLayer(H)||this.addLayer(H),H},_getPaneRenderer:function(C){if(C==="overlayPane"||C===void 0)return!1;var H=this._paneRenderers[C];return H===void 0&&(H=this._createRenderer({pane:C}),this._paneRenderers[C]=H),H},_createRenderer:function(C){return this.options.preferCanvas&&Y7(C)||J7(C)}});var X7=m2.extend({initialize:function(C,H){m2.prototype.initialize.call(this,this._boundsToLatLngs(C),H)},setBounds:function(C){return this.setLatLngs(this._boundsToLatLngs(C))},_boundsToLatLngs:function(C){return C=H1(C),[C.getSouthWest(),C.getNorthWest(),C.getNorthEast(),C.getSouthEast()]}});function TC(C,H){return new X7(C,H)}U2.create=B5,U2.pointsToPath=V7,$1.geometryToLayer=y5,$1.coordsToLatLng=W3,$1.coordsToLatLngs=b5,$1.latLngToCoords=U3,$1.latLngsToCoords=O5,$1.getFeature=c2,$1.asFeature=w5,z.mergeOptions({boxZoom:!0});var C4=y1.extend({initialize:function(C){this._map=C,this._container=C._container,this._pane=C._panes.overlayPane,this._resetStateTimeout=0,C.on("unload",this._destroy,this)},addHooks:function(){B(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){K(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){J(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(C){if(!C.shiftKey||C.which!==1&&C.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),$2(),_3(),this._startPoint=this._map.mouseEventToContainerPoint(C),B(document,{contextmenu:V2,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(C){this._moved||(this._moved=!0,this._box=G("div","leaflet-zoom-box",this._container),$(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(C);var H=new Y(this._point,this._startPoint),e=H.getSize();V1(this._box,H.min),this._box.style.width=e.x+"px",this._box.style.height=e.y+"px"},_finish:function(){this._moved&&(J(this._box),C1(this._container,"leaflet-crosshair")),E2(),y3(),K(document,{contextmenu:V2,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(C){if(!(C.which!==1&&C.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(M(this._resetState,this),0);var H=new o1(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(H).fire("boxzoomend",{boxZoomBounds:H})}},_onKeyDown:function(C){C.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});z.addInitHook("addHandler","boxZoom",C4),z.mergeOptions({doubleClickZoom:!0});var H4=y1.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(C){var H=this._map,e=H.getZoom(),i=H.options.zoomDelta,o=C.originalEvent.shiftKey?e-i:e+i;H.options.doubleClickZoom==="center"?H.setZoom(o):H.setZoomAround(C.containerPoint,o)}});z.addInitHook("addHandler","doubleClickZoom",H4),z.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var V4=y1.extend({addHooks:function(){if(!this._draggable){var C=this._map;this._draggable=new W1(C._mapPane,C._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),C.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),C.on("zoomend",this._onZoomEnd,this),C.whenReady(this._onZoomEnd,this))}$(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){C1(this._map._container,"leaflet-grab"),C1(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var C=this._map;if(C._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var H=H1(this._map.options.maxBounds);this._offsetLimit=M1(this._map.latLngToContainerPoint(H.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(H.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;C.fire("movestart").fire("dragstart"),C.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(C){if(this._map.options.inertia){var H=this._lastTime=+new Date,e=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(e),this._times.push(H),this._prunePositions(H)}this._map.fire("move",C).fire("drag",C)},_prunePositions:function(C){for(;this._positions.length>1&&C-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var C=this._map.getSize().divideBy(2),H=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=H.subtract(C).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(C,H){return C-(C-H)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var C=this._draggable._newPos.subtract(this._draggable._startPos),H=this._offsetLimit;C.x<H.min.x&&(C.x=this._viscousLimit(C.x,H.min.x)),C.y<H.min.y&&(C.y=this._viscousLimit(C.y,H.min.y)),C.x>H.max.x&&(C.x=this._viscousLimit(C.x,H.max.x)),C.y>H.max.y&&(C.y=this._viscousLimit(C.y,H.max.y)),this._draggable._newPos=this._draggable._startPos.add(C)}},_onPreDragWrap:function(){var C=this._worldWidth,H=Math.round(C/2),e=this._initialWorldOffset,i=this._draggable._newPos.x,o=(i-H+e)%C+H-e,s=(i+H+e)%C-H-e,p=Math.abs(o+e)<Math.abs(s+e)?o:s;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=p},_onDragEnd:function(C){var H=this._map,e=H.options,i=!e.inertia||C.noInertia||this._times.length<2;if(H.fire("dragend",C),i)H.fire("moveend");else{this._prunePositions(+new Date);var o=this._lastPos.subtract(this._positions[0]),s=(this._lastTime-this._times[0])/1e3,p=e.easeLinearity,v=o.multiplyBy(p/s),x=v.distanceTo([0,0]),S=Math.min(e.inertiaMaxSpeed,x),_=v.multiplyBy(S/x),w=S/(e.inertiaDeceleration*p),R=_.multiplyBy(-w/2).round();!R.x&&!R.y?H.fire("moveend"):(R=H._limitOffset(R,H.options.maxBounds),a1(function(){H.panBy(R,{duration:w,easeLinearity:p,noMoveStart:!0,animate:!0})}))}}});z.addInitHook("addHandler","dragging",V4),z.mergeOptions({keyboard:!0,keyboardPanDelta:80});var e4=y1.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(C){this._map=C,this._setPanDelta(C.options.keyboardPanDelta),this._setZoomDelta(C.options.zoomDelta)},addHooks:function(){var C=this._map._container;C.tabIndex<=0&&(C.tabIndex="0"),B(C,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),K(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var C=document.body,H=document.documentElement,e=C.scrollTop||H.scrollTop,i=C.scrollLeft||H.scrollLeft;this._map._container.focus(),window.scrollTo(i,e)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(C){var H=this._panKeys={},e=this.keyCodes,i,o;for(i=0,o=e.left.length;i<o;i++)H[e.left[i]]=[-1*C,0];for(i=0,o=e.right.length;i<o;i++)H[e.right[i]]=[C,0];for(i=0,o=e.down.length;i<o;i++)H[e.down[i]]=[0,C];for(i=0,o=e.up.length;i<o;i++)H[e.up[i]]=[0,-1*C]},_setZoomDelta:function(C){var H=this._zoomKeys={},e=this.keyCodes,i,o;for(i=0,o=e.zoomIn.length;i<o;i++)H[e.zoomIn[i]]=C;for(i=0,o=e.zoomOut.length;i<o;i++)H[e.zoomOut[i]]=-C},_addHooks:function(){B(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){K(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(C){if(!(C.altKey||C.ctrlKey||C.metaKey)){var H=C.keyCode,e=this._map,i;if(H in this._panKeys){if(!e._panAnim||!e._panAnim._inProgress)if(i=this._panKeys[H],C.shiftKey&&(i=P(i).multiplyBy(3)),e.options.maxBounds&&(i=e._limitOffset(P(i),e.options.maxBounds)),e.options.worldCopyJump){var o=e.wrapLatLng(e.unproject(e.project(e.getCenter()).add(i)));e.panTo(o)}else e.panBy(i)}else if(H in this._zoomKeys)e.setZoom(e.getZoom()+(C.shiftKey?3:1)*this._zoomKeys[H]);else if(H===27&&e._popup&&e._popup.options.closeOnEscapeKey)e.closePopup();else return;V2(C)}}});z.addInitHook("addHandler","keyboard",e4),z.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var L4=y1.extend({addHooks:function(){B(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){K(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(C){var H=y7(C),e=this._map.options.wheelDebounceTime;this._delta+=H,this._lastMousePos=this._map.mouseEventToContainerPoint(C),this._startTime||(this._startTime=+new Date);var i=Math.max(e-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(M(this._performZoom,this),i),V2(C)},_performZoom:function(){var C=this._map,H=C.getZoom(),e=this._map.options.zoomSnap||0;C._stop();var i=this._delta/(this._map.options.wheelPxPerZoomLevel*4),o=4*Math.log(2/(1+Math.exp(-Math.abs(i))))/Math.LN2,s=e?Math.ceil(o/e)*e:o,p=C._limitZoom(H+(this._delta>0?s:-s))-H;this._delta=0,this._startTime=null,p&&(C.options.scrollWheelZoom==="center"?C.setZoom(H+p):C.setZoomAround(this._lastMousePos,H+p))}});z.addInitHook("addHandler","scrollWheelZoom",L4);var BC=600;z.mergeOptions({tapHold:b.touchNative&&b.safari&&b.mobile,tapTolerance:15});var t4=y1.extend({addHooks:function(){B(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){K(this._map._container,"touchstart",this._onDown,this)},_onDown:function(C){if(clearTimeout(this._holdTimeout),C.touches.length===1){var H=C.touches[0];this._startPos=this._newPos=new T(H.clientX,H.clientY),this._holdTimeout=setTimeout(M(function(){this._cancel(),this._isTapValid()&&(B(document,"touchend",t1),B(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",H))},this),BC),B(document,"touchend touchcancel contextmenu",this._cancel,this),B(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function C(){K(document,"touchend",t1),K(document,"touchend touchcancel",C)},_cancel:function(){clearTimeout(this._holdTimeout),K(document,"touchend touchcancel contextmenu",this._cancel,this),K(document,"touchmove",this._onMove,this)},_onMove:function(C){var H=C.touches[0];this._newPos=new T(H.clientX,H.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(C,H){var e=new MouseEvent(C,{bubbles:!0,cancelable:!0,view:window,screenX:H.screenX,screenY:H.screenY,clientX:H.clientX,clientY:H.clientY});e._simulated=!0,H.target.dispatchEvent(e)}});z.addInitHook("addHandler","tapHold",t4),z.mergeOptions({touchZoom:b.touch,bounceAtZoomLimits:!0});var r4=y1.extend({addHooks:function(){$(this._map._container,"leaflet-touch-zoom"),B(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){C1(this._map._container,"leaflet-touch-zoom"),K(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(C){var H=this._map;if(!(!C.touches||C.touches.length!==2||H._animatingZoom||this._zooming)){var e=H.mouseEventToContainerPoint(C.touches[0]),i=H.mouseEventToContainerPoint(C.touches[1]);this._centerPoint=H.getSize()._divideBy(2),this._startLatLng=H.containerPointToLatLng(this._centerPoint),H.options.touchZoom!=="center"&&(this._pinchStartLatLng=H.containerPointToLatLng(e.add(i)._divideBy(2))),this._startDist=e.distanceTo(i),this._startZoom=H.getZoom(),this._moved=!1,this._zooming=!0,H._stop(),B(document,"touchmove",this._onTouchMove,this),B(document,"touchend touchcancel",this._onTouchEnd,this),t1(C)}},_onTouchMove:function(C){if(!(!C.touches||C.touches.length!==2||!this._zooming)){var H=this._map,e=H.mouseEventToContainerPoint(C.touches[0]),i=H.mouseEventToContainerPoint(C.touches[1]),o=e.distanceTo(i)/this._startDist;if(this._zoom=H.getScaleZoom(o,this._startZoom),!H.options.bounceAtZoomLimits&&(this._zoom<H.getMinZoom()&&o<1||this._zoom>H.getMaxZoom()&&o>1)&&(this._zoom=H._limitZoom(this._zoom)),H.options.touchZoom==="center"){if(this._center=this._startLatLng,o===1)return}else{var s=e._add(i)._divideBy(2)._subtract(this._centerPoint);if(o===1&&s.x===0&&s.y===0)return;this._center=H.unproject(H.project(this._pinchStartLatLng,this._zoom).subtract(s),this._zoom)}this._moved||(H._moveStart(!0,!1),this._moved=!0),m1(this._animRequest);var p=M(H._move,H,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=a1(p,this,!0),t1(C)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,m1(this._animRequest),K(document,"touchmove",this._onTouchMove,this),K(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});z.addInitHook("addHandler","touchZoom",r4),z.BoxZoom=C4,z.DoubleClickZoom=H4,z.Drag=V4,z.Keyboard=e4,z.ScrollWheelZoom=L4,z.TapHold=t4,z.TouchZoom=r4,a.Bounds=Y,a.Browser=b,a.CRS=P1,a.Canvas=q7,a.Circle=z3,a.CircleMarker=_5,a.Class=k1,a.Control=Z1,a.DivIcon=Q7,a.DivOverlay=b1,a.DomEvent=X8,a.DomUtil=Y8,a.Draggable=W1,a.Evented=w2,a.FeatureGroup=T1,a.GeoJSON=$1,a.GridLayer=z2,a.Handler=y1,a.Icon=p2,a.ImageOverlay=k5,a.LatLng=Q,a.LatLngBounds=o1,a.Layer=S1,a.LayerGroup=A2,a.LineUtil=sC,a.Map=z,a.Marker=g5,a.Mixin=rC,a.Path=U1,a.Point=T,a.PolyUtil=iC,a.Polygon=m2,a.Polyline=B1,a.Popup=P5,a.PosAnimation=b7,a.Projection=dC,a.Rectangle=X7,a.Renderer=E1,a.SVG=U2,a.SVGOverlay=G7,a.TileLayer=u2,a.Tooltip=T5,a.Transformation=A3,a.Util=u8,a.VideoOverlay=U7,a.bind=M,a.bounds=M1,a.canvas=Y7,a.circle=xC,a.circleMarker=vC,a.control=D2,a.divIcon=OC,a.extend=V,a.featureGroup=mC,a.geoJSON=W7,a.geoJson=ZC,a.gridLayer=wC,a.icon=cC,a.imageOverlay=SC,a.latLng=I,a.latLngBounds=H1,a.layerGroup=pC,a.map=CC,a.marker=uC,a.point=P,a.polygon=fC,a.polyline=hC,a.popup=yC,a.rectangle=TC,a.setOptions=g,a.stamp=l,a.svg=J7,a.svgOverlay=_C,a.tileLayer=K7,a.tooltip=bC,a.transformation=k2,a.version=t,a.videoOverlay=gC;var $C=window.L;a.noConflict=function(){return window.L=$C,this},window.L=a}))});var n4="M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z";var s4="M12,4A4,4 0 0,1 16,8C16,9.95 14.6,11.58 12.75,11.93L8.07,7.25C8.42,5.4 10.05,4 12,4M12.28,14L18.28,20L20,21.72L18.73,23L15.73,20H4V18C4,16.16 6.5,14.61 9.87,14.14L2.78,7.05L4.05,5.78L12.28,14M20,18V19.18L15.14,14.32C18,14.93 20,16.35 20,18Z";var G2="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z";var d4="M8.27,3L3,8.27V15.73L8.27,21H15.73C17.5,19.24 21,15.73 21,15.73V8.27L15.73,3M9.1,5H14.9L19,9.1V14.9L14.9,19H9.1L5,14.9V9.1M11,15H13V17H11V15M11,7H13V13H11V7";var E5="M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16";var l4="M20 21H4V10H6V19H18V10H20V21M3 3H21V9H3V3M9.5 11H14.5C14.78 11 15 11.22 15 11.5V13H9V11.5C9 11.22 9.22 11 9.5 11M5 5V7H19V5H5Z";var A4="M11,4H13V16L18.5,10.5L19.92,11.92L12,19.84L4.08,11.92L5.5,10.5L11,16V4Z";var p4="M13,20H11V8L5.5,13.5L4.08,12.08L12,4.16L19.92,12.08L18.5,13.5L13,8V20Z";var x2="M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z";var m4="M16,17H8V6H16M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z";var c4="M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.66C6,21.4 6.6,22 7.33,22H16.66C17.4,22 18,21.4 18,20.67V5.33C18,4.6 17.4,4 16.67,4M11,20V14.5H9L13,7V12.5H15";var R5="M21,19V20H3V19L5,17V11C5,7.9 7.03,5.17 10,4.29C10,4.19 10,4.1 10,4A2,2 0 0,1 12,2A2,2 0 0,1 14,4C14,4.1 14,4.19 14,4.29C16.97,5.17 19,7.9 19,11V17L21,19M14,21A2,2 0 0,1 12,23A2,2 0 0,1 10,21M19.75,3.19L18.33,4.61C20.04,6.3 21,8.6 21,11H23C23,8.07 21.84,5.25 19.75,3.19M1,11H3C3,8.6 3.96,6.3 5.67,4.61L4.25,3.19C2.16,5.25 1,8.07 1,11Z";var Q2="M9,10V12H7V10H9M13,10V12H11V10H13M17,10V12H15V10H17M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5C3.89,21 3,20.1 3,19V5A2,2 0 0,1 5,3H6V1H8V3H16V1H18V3H19M19,19V8H5V19H19M9,14V16H7V14H9M13,14V16H11V14H13M17,14V16H15V14H17Z";var F5="M6.03 12.03L8.03 15.5L5.5 18.68L2 12.62L6.03 12.03M17 18V15.29C17.88 14.9 18.5 14.03 18.5 13C18.5 12.43 18.3 11.9 17.97 11.5L19.94 10.35C20.95 9.76 21.3 8.47 20.71 7.46L19.33 5.06C18.74 4.05 17.45 3.7 16.44 4.28L8.31 9C7.36 9.53 7.03 10.75 7.58 11.71L9.08 14.31C9.63 15.26 10.86 15.59 11.81 15.04L13.69 13.96C13.94 14.55 14.41 15.03 15 15.29V18C15 19.1 15.9 20 17 20H22V18H17Z";var u4="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z";var K2="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z",v4="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z";var x4="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z";var h4="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z";var D5="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var f4="M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z";var Z4="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var S4="M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z";var g4="M18,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V4A2,2 0 0,0 18,2M10,4A1,1 0 0,1 11,5A1,1 0 0,1 10,6A1,1 0 0,1 9,5A1,1 0 0,1 10,4M7,4A1,1 0 0,1 8,5A1,1 0 0,1 7,6A1,1 0 0,1 6,5A1,1 0 0,1 7,4M18,20H6V8H18V20M14.67,15.33C14.69,16.03 14.41,16.71 13.91,17.21C12.86,18.26 11.15,18.27 10.09,17.21C9.59,16.71 9.31,16.03 9.33,15.33C9.4,14.62 9.63,13.94 10,13.33C10.37,12.5 10.81,11.73 11.33,11L12,10C13.79,12.59 14.67,14.36 14.67,15.33";var _4="M21.81 10.25C21.75 10.21 21.25 9.82 20.17 9.82C19.89 9.82 19.61 9.85 19.33 9.9C19.12 8.5 17.95 7.79 17.9 7.76L17.61 7.59L17.43 7.86C17.19 8.22 17 8.63 16.92 9.05C16.72 9.85 16.84 10.61 17.25 11.26C16.76 11.54 15.96 11.61 15.79 11.61H2.62C2.28 11.61 2 11.89 2 12.24C2 13.39 2.18 14.54 2.58 15.62C3.03 16.81 3.71 17.69 4.58 18.23C5.56 18.83 7.17 19.17 9 19.17C9.79 19.17 10.61 19.1 11.42 18.95C12.54 18.75 13.62 18.36 14.61 17.79C15.43 17.32 16.16 16.72 16.78 16C17.83 14.83 18.45 13.5 18.9 12.35H19.09C20.23 12.35 20.94 11.89 21.33 11.5C21.59 11.26 21.78 10.97 21.92 10.63L22 10.39L21.81 10.25M3.85 11.24H5.61C5.69 11.24 5.77 11.17 5.77 11.08V9.5C5.77 9.42 5.7 9.34 5.61 9.34H3.85C3.76 9.34 3.69 9.41 3.69 9.5V11.08C3.7 11.17 3.76 11.24 3.85 11.24M6.28 11.24H8.04C8.12 11.24 8.2 11.17 8.2 11.08V9.5C8.2 9.42 8.13 9.34 8.04 9.34H6.28C6.19 9.34 6.12 9.41 6.12 9.5V11.08C6.13 11.17 6.19 11.24 6.28 11.24M8.75 11.24H10.5C10.6 11.24 10.67 11.17 10.67 11.08V9.5C10.67 9.42 10.61 9.34 10.5 9.34H8.75C8.67 9.34 8.6 9.41 8.6 9.5V11.08C8.6 11.17 8.66 11.24 8.75 11.24M11.19 11.24H12.96C13.04 11.24 13.11 11.17 13.11 11.08V9.5C13.11 9.42 13.05 9.34 12.96 9.34H11.19C11.11 9.34 11.04 9.41 11.04 9.5V11.08C11.04 11.17 11.11 11.24 11.19 11.24M6.28 9H8.04C8.12 9 8.2 8.91 8.2 8.82V7.25C8.2 7.16 8.13 7.09 8.04 7.09H6.28C6.19 7.09 6.12 7.15 6.12 7.25V8.82C6.13 8.91 6.19 9 6.28 9M8.75 9H10.5C10.6 9 10.67 8.91 10.67 8.82V7.25C10.67 7.16 10.61 7.09 10.5 7.09H8.75C8.67 7.09 8.6 7.15 8.6 7.25V8.82C8.6 8.91 8.66 9 8.75 9M11.19 9H12.96C13.04 9 13.11 8.91 13.11 8.82V7.25C13.11 7.16 13.04 7.09 12.96 7.09H11.19C11.11 7.09 11.04 7.15 11.04 7.25V8.82C11.04 8.91 11.11 9 11.19 9M11.19 6.72H12.96C13.04 6.72 13.11 6.65 13.11 6.56V5C13.11 4.9 13.04 4.83 12.96 4.83H11.19C11.11 4.83 11.04 4.89 11.04 5V6.56C11.04 6.64 11.11 6.72 11.19 6.72M13.65 11.24H15.41C15.5 11.24 15.57 11.17 15.57 11.08V9.5C15.57 9.42 15.5 9.34 15.41 9.34H13.65C13.57 9.34 13.5 9.41 13.5 9.5V11.08C13.5 11.17 13.57 11.24 13.65 11.24";var O1="M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z";var y4="M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z";var h2="M18,9H16V7H18M18,13H16V11H18M18,17H16V15H18M8,9H6V7H8M8,13H6V11H8M8,17H6V15H8M18,3V5H16V3H8V5H6V3H4V21H6V19H8V21H16V19H18V21H20V3H18Z";var K3="M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z";var b4="M9,21V22H7V21A2,2 0 0,1 5,19V4A2,2 0 0,1 7,2H17A2,2 0 0,1 19,4V19A2,2 0 0,1 17,21V22H15V21H9M7,4V9H17V4H7M7,19H17V11H7V19M8,12H10V15H8V12M8,6H10V8H8V6Z";var O4="M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M12,4A6,6 0 0,0 6,10C6,13.31 8.69,16 12.1,16L11.22,13.77C10.95,13.29 11.11,12.68 11.59,12.4L12.45,11.9C12.93,11.63 13.54,11.79 13.82,12.27L15.74,14.69C17.12,13.59 18,11.9 18,10A6,6 0 0,0 12,4M12,9A1,1 0 0,1 13,10A1,1 0 0,1 12,11A1,1 0 0,1 11,10A1,1 0 0,1 12,9M7,18A1,1 0 0,0 6,19A1,1 0 0,0 7,20A1,1 0 0,0 8,19A1,1 0 0,0 7,18M12.09,13.27L14.58,19.58L17.17,18.08L12.95,12.77L12.09,13.27Z";var w4="M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3";var k4="M15 13L11 17V14H2V12H11V9L15 13M5 20V16H7V18H17V10.19L12 5.69L7.21 10H4.22L12 3L22 12H19V20H5Z";var P4="M12 5.69L17 10.19V18H15V12H9V18H7V10.19L12 5.69M12 3L2 12H5V20H11V14H13V20H19V12H22";var T4="M12.67 13.67C12.2 14.13 11.63 14.5 11 14.73V23H8V21H5V18H8V14.72C6.26 14.1 5 12.46 5 10.5C5 8 7 6 9.5 6C9.54 6 9.57 6 9.6 6C9.13 6.95 8.92 8 9.03 9.08C8.44 9.28 8 9.84 8 10.5C8 11.33 8.67 12 9.5 12C9.73 12 9.95 11.94 10.15 11.85C10.79 12.69 11.67 13.32 12.67 13.67M20.73 19.44L17.97 20.6L17.19 18.76L14.43 19.93L13.26 17.16L16.03 16L14.76 13C12.91 13.08 11.11 12.05 10.35 10.25C9.39 7.96 10.47 5.32 12.76 4.35C13 4.25 13.26 4.18 13.5 4.12C12.84 2.87 11.5 2 10 2C7.79 2 6 3.79 6 6C6 6.08 6 6.16 6 6.24C5.7 6.5 5.4 6.82 5.15 7.15C5.06 6.78 5 6.4 5 6C5 3.24 7.24 1 10 1S15 3.24 15 6C15 7.42 14.4 8.67 13.45 9.57C13.87 10 14.5 10.13 15.08 9.88C15.85 9.56 16.2 8.68 15.88 7.92C15.85 7.83 15.8 7.74 15.74 7.66C15.9 7.13 16 6.58 16 6C16 5.37 15.9 4.76 15.72 4.19C17 4.55 18.1 5.44 18.65 6.76C19.41 8.56 18.89 10.57 17.5 11.81L20.73 19.44M13 8.6C13.37 8.19 13.65 7.71 13.82 7.18C13.28 7.45 12.97 8 13 8.6Z";var B4="M4,1C2.89,1 2,1.89 2,3V7C2,8.11 2.89,9 4,9H1V11H13V9H10C11.11,9 12,8.11 12,7V3C12,1.89 11.11,1 10,1H4M4,3H10V7H4V3M3,13V18L3,20H10V18H5V13H3M14,13C12.89,13 12,13.89 12,15V19C12,20.11 12.89,21 14,21H11V23H23V21H20C21.11,21 22,20.11 22,19V15C22,13.89 21.11,13 20,13H14M14,15H20V19H14V15Z",j3="M4,1C2.89,1 2,1.89 2,3V7C2,8.11 2.89,9 4,9H1V11H13V9H10C11.11,9 12,8.11 12,7V3C12,1.89 11.11,1 10,1H4M4,3H10V7H4V3M14,13C12.89,13 12,13.89 12,15V19C12,20.11 12.89,21 14,21H11V23H23V21H20C21.11,21 22,20.11 22,19V15C22,13.89 21.11,13 20,13H14M3.88,13.46L2.46,14.88L4.59,17L2.46,19.12L3.88,20.54L6,18.41L8.12,20.54L9.54,19.12L7.41,17L9.54,14.88L8.12,13.46L6,15.59L3.88,13.46M14,15H20V19H14V15Z";var N5="M15 14V16A1 1 0 0 1 14 17H10A1 1 0 0 1 9 16V14A5 5 0 1 1 15 14M14 18H10V19A1 1 0 0 0 11 20H13A1 1 0 0 0 14 19M7 19V18H5V19A1 1 0 0 0 6 20H7.17A2.93 2.93 0 0 1 7 19M5 10A6.79 6.79 0 0 1 5.68 7A4 4 0 0 0 4 14.45V16A1 1 0 0 0 5 17H7V14.88A6.92 6.92 0 0 1 5 10M17 18V19A2.93 2.93 0 0 1 16.83 20H18A1 1 0 0 0 19 19V18M18.32 7A6.79 6.79 0 0 1 19 10A6.92 6.92 0 0 1 17 14.88V17H19A1 1 0 0 0 20 16V14.45A4 4 0 0 0 18.32 7Z";var $4="M7 19A2.93 2.93 0 0 0 7.17 20H6A1 1 0 0 1 5 19V18H7M10 19A1 1 0 0 0 11 20H13A1 1 0 0 0 14 19V18H10M4 16A1 1 0 0 0 5 17H7V14.88A6.92 6.92 0 0 1 5 10A6.79 6.79 0 0 1 5.68 7A4 4 0 0 0 4 14.45M17 19A2.93 2.93 0 0 1 16.83 20H18A1 1 0 0 0 19 19V18H17M17 10A5 5 0 0 1 15 14V16A1 1 0 0 1 14 17H10A1 1 0 0 1 9 16V14A5 5 0 1 1 17 10M15 10A3 3 0 1 0 11 12.82V15H13V12.82A3 3 0 0 0 15 10M18.32 7A6.79 6.79 0 0 1 19 10A6.92 6.92 0 0 1 17 14.88V17H19A1 1 0 0 0 20 16V14.45A4 4 0 0 0 18.32 7Z";var q3="M12,2C9.76,2 7.78,3.05 6.5,4.68L7.93,6.11C8.84,4.84 10.32,4 12,4A5,5 0 0,1 17,9C17,10.68 16.16,12.16 14.89,13.06L16.31,14.5C17.94,13.21 19,11.24 19,9A7,7 0 0,0 12,2M3.28,4L2,5.27L5.04,8.3C5,8.53 5,8.76 5,9C5,11.38 6.19,13.47 8,14.74V17A1,1 0 0,0 9,18H14.73L18.73,22L20,20.72L3.28,4M7.23,10.5L12.73,16H10V13.58C8.68,13 7.66,11.88 7.23,10.5M9,20V21A1,1 0 0,0 10,22H14A1,1 0 0,0 15,21V20H9Z",Y3="M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1H13M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63Z";var j2="M12,2A7,7 0 0,1 19,9C19,11.38 17.81,13.47 16,14.74V17A1,1 0 0,1 15,18H9A1,1 0 0,1 8,17V14.74C6.19,13.47 5,11.38 5,9A7,7 0 0,1 12,2M9,21V20H15V21A1,1 0 0,1 14,22H10A1,1 0 0,1 9,21M12,4A5,5 0 0,0 7,9C7,11.05 8.23,12.81 10,13.58V16H14V13.58C15.77,12.81 17,11.05 17,9A5,5 0 0,0 12,4Z";var E4="M11 15H6L13 1V9H18L11 23V15Z";var R4="M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z";var F4="M12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5M12,2A7,7 0 0,1 19,9C19,14.25 12,22 12,22C12,22 5,14.25 5,9A7,7 0 0,1 12,2M12,4A5,5 0 0,0 7,9C7,10 7,12 12,18.71C17,12 17,10 17,9A5,5 0 0,0 12,4Z";var D4="M12 4C14.2 4 16 5.8 16 8C16 10.1 13.9 13.5 12 15.9C10.1 13.4 8 10.1 8 8C8 5.8 9.8 4 12 4M12 2C8.7 2 6 4.7 6 8C6 12.5 12 19 12 19S18 12.4 18 8C18 4.7 15.3 2 12 2M12 6C10.9 6 10 6.9 10 8S10.9 10 12 10 14 9.1 14 8 13.1 6 12 6M20 19C20 21.2 16.4 23 12 23S4 21.2 4 19C4 17.7 5.2 16.6 7.1 15.8L7.7 16.7C6.7 17.2 6 17.8 6 18.5C6 19.9 8.7 21 12 21S18 19.9 18 18.5C18 17.8 17.3 17.2 16.2 16.7L16.8 15.8C18.8 16.6 20 17.7 20 19Z";var N4="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";var I5="M19,13H5V11H19V13Z";var J3="M10,0.2C9,0.2 8.2,1 8.2,2C8.2,3 9,3.8 10,3.8C11,3.8 11.8,3 11.8,2C11.8,1 11,0.2 10,0.2M15.67,1A7.33,7.33 0 0,0 23,8.33V7A6,6 0 0,1 17,1H15.67M18.33,1C18.33,3.58 20.42,5.67 23,5.67V4.33C21.16,4.33 19.67,2.84 19.67,1H18.33M21,1A2,2 0 0,0 23,3V1H21M7.92,4.03C7.75,4.03 7.58,4.06 7.42,4.11L2,5.8V11H3.8V7.33L5.91,6.67L2,22H3.8L6.67,13.89L9,17V22H10.8V15.59L8.31,11.05L9.04,8.18L10.12,10H15V8.2H11.38L9.38,4.87C9.08,4.37 8.54,4.03 7.92,4.03Z";var I4="M20.54,5.23C20.83,5.57 21,6 21,6.5V19A2,2 0 0,1 19,21H5A2,2 0 0,1 3,19V6.5C3,6 3.17,5.57 3.46,5.23L4.84,3.55C5.12,3.21 5.53,3 6,3H18C18.47,3 18.88,3.21 19.15,3.55L20.54,5.23M5.12,5H18.87L17.93,4H5.93L5.12,5M12,9.5L6.5,15H10V17H14V15H17.5L12,9.5Z";var z4="M21,16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V7.5C3,7.12 3.21,6.79 3.53,6.62L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.79,6.79 21,7.12 21,7.5V16.5M12,4.15L10.11,5.22L16,8.61L17.96,7.5L12,4.15M6.04,7.5L12,10.85L13.96,9.75L8.08,6.35L6.04,7.5M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V9.21L13,12.58V19.29L19,15.91Z";var G1="M14,19H18V5H14M6,19H10V5H6V19Z";var s1="M8,5.14V19.14L19,12.14L8,5.14Z";var W4="M4 6H2V20C2 21.1 2.9 22 4 22H18V20H4V6M20 4V16H8V4H20M20 2H8C6.9 2 6 2.9 6 4V16C6 17.1 6.9 18 8 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2M12 14.5V5.5L18 10L12 14.5Z";var U4="M4,2C2.89,2 2,2.89 2,4V20C2,21.11 2.89,22 4,22H20C21.11,22 22,21.11 22,20V4C22,2.89 21.11,2 20,2H4M8.56,6H12.06L15.5,12L12.06,18H8.56L12,12L8.56,6Z";var R1="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var q2="M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13";var G4="M16 7V3H14V7H10V3H8V7C7 7 6 8 6 9V14.5L9.5 18V21H14.5V18L18 14.5V9C18 8 17 7 16 7M16 13.67L13.09 16.59L12.67 17H11.33L10.92 16.59L8 13.67V9.09C8 9.06 8.06 9 8.09 9H15.92C15.95 9 16 9.06 16 9.09V13.67Z";var Q4="M4 2A2 2 0 0 0 2 4V20A2 2 0 0 0 4 22H20A2 2 0 0 0 22 20V4A2 2 0 0 0 20 2H4M4 4H20V20H4V4M11 7V11H13V7H11M6 14.75V17H9.5V14.75H6M14.5 14.75V17H18V14.75H14.5Z";var K4="M18,3H6V7H18M19,12A1,1 0 0,1 18,11A1,1 0 0,1 19,10A1,1 0 0,1 20,11A1,1 0 0,1 19,12M16,19H8V14H16M19,8H5A3,3 0 0,0 2,11V17H6V21H18V17H22V11A3,3 0 0,0 19,8Z";var Y2="M12,2C14.65,2 17.19,3.06 19.07,4.93L17.65,6.35C16.15,4.85 14.12,4 12,4C9.88,4 7.84,4.84 6.35,6.35L4.93,4.93C6.81,3.06 9.35,2 12,2M3.66,6.5L5.11,7.94C4.39,9.17 4,10.57 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,10.57 19.61,9.17 18.88,7.94L20.34,6.5C21.42,8.12 22,10.04 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12C2,10.04 2.58,8.12 3.66,6.5M12,6A6,6 0 0,1 18,12C18,13.59 17.37,15.12 16.24,16.24L14.83,14.83C14.08,15.58 13.06,16 12,16C10.94,16 9.92,15.58 9.17,14.83L7.76,16.24C6.63,15.12 6,13.59 6,12A6,6 0 0,1 12,6M12,8A1,1 0 0,0 11,9A1,1 0 0,0 12,10A1,1 0 0,0 13,9A1,1 0 0,0 12,8Z";var j4="M20.2,5.9L21,5.1C19.6,3.7 17.8,3 16,3C14.2,3 12.4,3.7 11,5.1L11.8,5.9C13,4.8 14.5,4.2 16,4.2C17.5,4.2 19,4.8 20.2,5.9M19.3,6.7C18.4,5.8 17.2,5.3 16,5.3C14.8,5.3 13.6,5.8 12.7,6.7L13.5,7.5C14.2,6.8 15.1,6.5 16,6.5C16.9,6.5 17.8,6.8 18.5,7.5L19.3,6.7M19,13H17V9H15V13H5A2,2 0 0,0 3,15V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V15A2,2 0 0,0 19,13M8,18H6V16H8V18M11.5,18H9.5V16H11.5V18M15,18H13V16H15V18Z";var J2="M13,19H14A1,1 0 0,1 15,20H22V22H15A1,1 0 0,1 14,23H10A1,1 0 0,1 9,22H2V20H9A1,1 0 0,1 10,19H11V17H4A1,1 0 0,1 3,16V12A1,1 0 0,1 4,11H20A1,1 0 0,1 21,12V16A1,1 0 0,1 20,17H13V19M4,3H20A1,1 0 0,1 21,4V8A1,1 0 0,1 20,9H4A1,1 0 0,1 3,8V4A1,1 0 0,1 4,3M9,7H10V5H9V7M9,15H10V13H9V15M5,5V7H7V5H5M5,13V15H7V13H5Z";var q4="M11,13H13V16H16V11H18L12,6L6,11H8V16H11V13M12,1L21,5V11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1Z",Y4="M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M11,14H13V17H16V12H18L12,7L6,12H8V17H11V14";var F1="M18,18H6V6H18V18Z";var J4="M6,14H8L11,17H9L6,14M4,4H5V3A1,1 0 0,1 6,2H10A1,1 0 0,1 11,3V4H13V3A1,1 0 0,1 14,2H18A1,1 0 0,1 19,3V4H20A2,2 0 0,1 22,6V19A2,2 0 0,1 20,21V22H17V21H7V22H4V21A2,2 0 0,1 2,19V6A2,2 0 0,1 4,4M18,7A1,1 0 0,1 19,8A1,1 0 0,1 18,9A1,1 0 0,1 17,8A1,1 0 0,1 18,7M14,7A1,1 0 0,1 15,8A1,1 0 0,1 14,9A1,1 0 0,1 13,8A1,1 0 0,1 14,7M20,6H4V10H20V6M4,19H20V12H4V19M6,7A1,1 0 0,1 7,8A1,1 0 0,1 6,9A1,1 0 0,1 5,8A1,1 0 0,1 6,7M13,14H15L18,17H16L13,14Z";var z5="M8.16,3L6.75,4.41L9.34,7H4C2.89,7 2,7.89 2,9V19C2,20.11 2.89,21 4,21H20C21.11,21 22,20.11 22,19V9C22,7.89 21.11,7 20,7H14.66L17.25,4.41L15.84,3L12,6.84L8.16,3M4,9H17V19H4V9M19.5,9A1,1 0 0,1 20.5,10A1,1 0 0,1 19.5,11A1,1 0 0,1 18.5,10A1,1 0 0,1 19.5,9M19.5,12A1,1 0 0,1 20.5,13A1,1 0 0,1 19.5,14A1,1 0 0,1 18.5,13A1,1 0 0,1 19.5,12Z";var W5="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z";var X4="M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z";var C9="M9,3V4H4V6H5V19A2,2 0 0,0 7,21H17A2,2 0 0,0 19,19V6H20V4H15V3H9M7,6H17V19H7V6M9,8V17H11V8H9M13,8V17H15V8H13Z";var H9="M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M7,4A1,1 0 0,0 6,5A1,1 0 0,0 7,6A1,1 0 0,0 8,5A1,1 0 0,0 7,4M10,4A1,1 0 0,0 9,5A1,1 0 0,0 10,6A1,1 0 0,0 11,5A1,1 0 0,0 10,4M12,8A6,6 0 0,0 6,14A6,6 0 0,0 12,20A6,6 0 0,0 18,14A6,6 0 0,0 12,8M8.11,10.5H10C9.76,11.88 10,12.67 10.58,13.29C11.68,14.36 12.16,15.71 11.89,17.5H10C10.24,16.12 10,15.33 9.42,14.71C8.32,13.64 7.85,12.29 8.11,10.5M12.11,10.5H14C13.76,11.88 14,12.67 14.58,13.29C15.68,14.36 16.16,15.71 15.89,17.5H14C14.24,16.12 14,15.33 13.42,14.71C12.32,13.64 11.85,12.29 12.11,10.5Z";var V9="M19,5V7H15V5H19M9,5V11H5V5H9M19,13V19H15V13H19M9,17V19H5V17H9M21,3H13V9H21V3M11,3H3V13H11V3M21,11H13V21H21V11M11,15H3V21H11V15Z";var e9="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z";var U5="M14.83,11.17C16.39,12.73 16.39,15.27 14.83,16.83C13.27,18.39 10.73,18.39 9.17,16.83L14.83,11.17M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M7,4A1,1 0 0,0 6,5A1,1 0 0,0 7,6A1,1 0 0,0 8,5A1,1 0 0,0 7,4M10,4A1,1 0 0,0 9,5A1,1 0 0,0 10,6A1,1 0 0,0 11,5A1,1 0 0,0 10,4M12,8A6,6 0 0,0 6,14A6,6 0 0,0 12,20A6,6 0 0,0 18,14A6,6 0 0,0 12,8Z";var L9="M12,3.77L11.25,4.61C11.25,4.61 9.97,6.06 8.68,7.94C7.39,9.82 6,12.07 6,14.23A6,6 0 0,0 12,20.23A6,6 0 0,0 18,14.23C18,12.07 16.61,9.82 15.32,7.94C14.03,6.06 12.75,4.61 12.75,4.61L12,3.77M12,6.9C12.44,7.42 12.84,7.85 13.68,9.07C14.89,10.83 16,13.07 16,14.23C16,16.45 14.22,18.23 12,18.23C9.78,18.23 8,16.45 8,14.23C8,13.07 9.11,10.83 10.32,9.07C11.16,7.85 11.56,7.42 12,6.9Z",G5="M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z";var X3="M6,19A5,5 0 0,1 1,14A5,5 0 0,1 6,9C7,6.65 9.3,5 12,5C15.43,5 18.24,7.66 18.5,11.03L19,11A4,4 0 0,1 23,15A4,4 0 0,1 19,19H6M19,13H17V12A5,5 0 0,0 12,7C9.5,7 7.45,8.82 7.06,11.19C6.73,11.07 6.37,11 6,11A3,3 0 0,0 3,14A3,3 0 0,0 6,17H19A2,2 0 0,0 21,15A2,2 0 0,0 19,13Z";var t9="M3,15H13A1,1 0 0,1 14,16A1,1 0 0,1 13,17H3A1,1 0 0,1 2,16A1,1 0 0,1 3,15M16,15H21A1,1 0 0,1 22,16A1,1 0 0,1 21,17H16A1,1 0 0,1 15,16A1,1 0 0,1 16,15M1,12A5,5 0 0,1 6,7C7,4.65 9.3,3 12,3C15.43,3 18.24,5.66 18.5,9.03L19,9C21.19,9 22.97,10.76 23,13H21A2,2 0 0,0 19,11H17V10A5,5 0 0,0 12,5C9.5,5 7.45,6.82 7.06,9.19C6.73,9.07 6.37,9 6,9A3,3 0 0,0 3,12C3,12.35 3.06,12.69 3.17,13H1.1L1,12M3,19H5A1,1 0 0,1 6,20A1,1 0 0,1 5,21H3A1,1 0 0,1 2,20A1,1 0 0,1 3,19M8,19H21A1,1 0 0,1 22,20A1,1 0 0,1 21,21H8A1,1 0 0,1 7,20A1,1 0 0,1 8,19Z",r9="M6,14A1,1 0 0,1 7,15A1,1 0 0,1 6,16A5,5 0 0,1 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16H18A1,1 0 0,1 17,15A1,1 0 0,1 18,14H19A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11A3,3 0 0,0 6,14M10,18A2,2 0 0,1 12,20A2,2 0 0,1 10,22A2,2 0 0,1 8,20A2,2 0 0,1 10,18M14.5,16A1.5,1.5 0 0,1 16,17.5A1.5,1.5 0 0,1 14.5,19A1.5,1.5 0 0,1 13,17.5A1.5,1.5 0 0,1 14.5,16M10.5,12A1.5,1.5 0 0,1 12,13.5A1.5,1.5 0 0,1 10.5,15A1.5,1.5 0 0,1 9,13.5A1.5,1.5 0 0,1 10.5,12Z";var i9="M6,16A5,5 0 0,1 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16H18A1,1 0 0,1 17,15A1,1 0 0,1 18,14H19A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11A3,3 0 0,0 6,14H7A1,1 0 0,1 8,15A1,1 0 0,1 7,16H6M12,11H15L13,15H15L11.25,22L12,17H9.5L12,11Z",a9="M4.5,13.59C5,13.87 5.14,14.5 4.87,14.96C4.59,15.44 4,15.6 3.5,15.33V15.33C2,14.47 1,12.85 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16A1,1 0 0,1 18,15A1,1 0 0,1 19,14A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11C3,12.11 3.6,13.08 4.5,13.6V13.59M9.5,11H12.5L10.5,15H12.5L8.75,22L9.5,17H7L9.5,11M17.5,18.67C17.5,19.96 16.5,21 15.25,21C14,21 13,19.96 13,18.67C13,17.12 15.25,14.5 15.25,14.5C15.25,14.5 17.5,17.12 17.5,18.67Z";var M9="M17.75,4.09L15.22,6.03L16.13,9.09L13.5,7.28L10.87,9.09L11.78,6.03L9.25,4.09L12.44,4L13.5,1L14.56,4L17.75,4.09M21.25,11L19.61,12.25L20.2,14.23L18.5,13.06L16.8,14.23L17.39,12.25L15.75,11L17.81,10.95L18.5,9L19.19,10.95L21.25,11M18.97,15.95C19.8,15.87 20.69,17.05 20.16,17.8C19.84,18.25 19.5,18.67 19.08,19.07C15.17,23 8.84,23 4.94,19.07C1.03,15.17 1.03,8.83 4.94,4.93C5.34,4.53 5.76,4.17 6.21,3.85C6.96,3.32 8.14,4.21 8.06,5.04C7.79,7.9 8.75,10.87 10.95,13.06C13.14,15.26 16.1,16.22 18.97,15.95M17.33,17.97C14.5,17.81 11.7,16.64 9.53,14.5C7.36,12.31 6.2,9.5 6.04,6.68C3.23,9.82 3.34,14.64 6.35,17.66C9.37,20.67 14.19,20.78 17.33,17.97Z";var o9="M12.74,5.47C15.1,6.5 16.35,9.03 15.92,11.46C17.19,12.56 18,14.19 18,16V16.17C18.31,16.06 18.65,16 19,16A3,3 0 0,1 22,19A3,3 0 0,1 19,22H6A4,4 0 0,1 2,18A4,4 0 0,1 6,14H6.27C5,12.45 4.6,10.24 5.5,8.26C6.72,5.5 9.97,4.24 12.74,5.47M11.93,7.3C10.16,6.5 8.09,7.31 7.31,9.07C6.85,10.09 6.93,11.22 7.41,12.13C8.5,10.83 10.16,10 12,10C12.7,10 13.38,10.12 14,10.34C13.94,9.06 13.18,7.86 11.93,7.3M13.55,3.64C13,3.4 12.45,3.23 11.88,3.12L14.37,1.82L15.27,4.71C14.76,4.29 14.19,3.93 13.55,3.64M6.09,4.44C5.6,4.79 5.17,5.19 4.8,5.63L4.91,2.82L7.87,3.5C7.25,3.71 6.65,4.03 6.09,4.44M18,9.71C17.91,9.12 17.78,8.55 17.59,8L19.97,9.5L17.92,11.73C18.03,11.08 18.05,10.4 18,9.71M3.04,11.3C3.11,11.9 3.24,12.47 3.43,13L1.06,11.5L3.1,9.28C3,9.93 2.97,10.61 3.04,11.3M19,18H16V16A4,4 0 0,0 12,12A4,4 0 0,0 8,16H6A2,2 0 0,0 4,18A2,2 0 0,0 6,20H19A1,1 0 0,0 20,19A1,1 0 0,0 19,18Z";var n9="M12.75,4.47C15.1,5.5 16.35,8.03 15.92,10.46C17.19,11.56 18,13.19 18,15V15.17C18.31,15.06 18.65,15 19,15A3,3 0 0,1 22,18A3,3 0 0,1 19,21H17C17,21 16,21 16,20C16,19 17,19 17,19H19A1,1 0 0,0 20,18A1,1 0 0,0 19,17H16V15A4,4 0 0,0 12,11A4,4 0 0,0 8,15H6A2,2 0 0,0 4,17A2,2 0 0,0 6,19H7C7,19 8,19 8,20C8,21 7,21 7,21H6A4,4 0 0,1 2,17A4,4 0 0,1 6,13H6.27C5,11.45 4.6,9.24 5.5,7.25C6.72,4.5 9.97,3.24 12.75,4.47M11.93,6.3C10.16,5.5 8.09,6.31 7.31,8.07C6.85,9.09 6.93,10.22 7.41,11.13C8.5,9.83 10.16,9 12,9C12.7,9 13.38,9.12 14,9.34C13.94,8.06 13.18,6.86 11.93,6.3M13.55,2.63C13,2.4 12.45,2.23 11.88,2.12L14.37,0.82L15.27,3.71C14.76,3.29 14.19,2.93 13.55,2.63M6.09,3.44C5.6,3.79 5.17,4.19 4.8,4.63L4.91,1.82L7.87,2.5C7.25,2.71 6.65,3.03 6.09,3.44M18,8.71C17.91,8.12 17.78,7.55 17.59,7L19.97,8.5L17.92,10.73C18.03,10.08 18.05,9.4 18,8.71M3.04,10.3C3.11,10.9 3.25,11.47 3.43,12L1.06,10.5L3.1,8.28C3,8.93 2.97,9.61 3.04,10.3M12,18.91C12.59,19.82 13,20.63 13,21A1,1 0 0,1 12,22A1,1 0 0,1 11,21C11,20.63 11.41,19.82 12,18.91M12,15.62C12,15.62 9,19 9,21A3,3 0 0,0 12,24A3,3 0 0,0 15,21C15,19 12,15.62 12,15.62Z";var s9="M9,12C9.53,12.14 9.85,12.69 9.71,13.22L8.41,18.05C8.27,18.59 7.72,18.9 7.19,18.76C6.65,18.62 6.34,18.07 6.5,17.54L7.78,12.71C7.92,12.17 8.47,11.86 9,12M13,12C13.53,12.14 13.85,12.69 13.71,13.22L11.64,20.95C11.5,21.5 10.95,21.8 10.41,21.66C9.88,21.5 9.56,20.97 9.7,20.43L11.78,12.71C11.92,12.17 12.47,11.86 13,12M17,12C17.53,12.14 17.85,12.69 17.71,13.22L16.41,18.05C16.27,18.59 15.72,18.9 15.19,18.76C14.65,18.62 14.34,18.07 14.5,17.54L15.78,12.71C15.92,12.17 16.47,11.86 17,12M17,10V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11C3,12.11 3.6,13.08 4.5,13.6V13.59C5,13.87 5.14,14.5 4.87,14.96C4.59,15.43 4,15.6 3.5,15.32V15.33C2,14.47 1,12.85 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12C23,13.5 22.2,14.77 21,15.46V15.46C20.5,15.73 19.91,15.57 19.63,15.09C19.36,14.61 19.5,14 20,13.72V13.73C20.6,13.39 21,12.74 21,12A2,2 0 0,0 19,10H17Z",d9="M6,14.03A1,1 0 0,1 7,15.03C7,15.58 6.55,16.03 6,16.03C3.24,16.03 1,13.79 1,11.03C1,8.27 3.24,6.03 6,6.03C7,3.68 9.3,2.03 12,2.03C15.43,2.03 18.24,4.69 18.5,8.06L19,8.03A4,4 0 0,1 23,12.03C23,14.23 21.21,16.03 19,16.03H18C17.45,16.03 17,15.58 17,15.03C17,14.47 17.45,14.03 18,14.03H19A2,2 0 0,0 21,12.03A2,2 0 0,0 19,10.03H17V9.03C17,6.27 14.76,4.03 12,4.03C9.5,4.03 7.45,5.84 7.06,8.21C6.73,8.09 6.37,8.03 6,8.03A3,3 0 0,0 3,11.03A3,3 0 0,0 6,14.03M12,14.15C12.18,14.39 12.37,14.66 12.56,14.94C13,15.56 14,17.03 14,18C14,19.11 13.1,20 12,20A2,2 0 0,1 10,18C10,17.03 11,15.56 11.44,14.94C11.63,14.66 11.82,14.4 12,14.15M12,11.03L11.5,11.59C11.5,11.59 10.65,12.55 9.79,13.81C8.93,15.06 8,16.56 8,18A4,4 0 0,0 12,22A4,4 0 0,0 16,18C16,16.56 15.07,15.06 14.21,13.81C13.35,12.55 12.5,11.59 12.5,11.59",l9="M6,14A1,1 0 0,1 7,15A1,1 0 0,1 6,16A5,5 0 0,1 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16H18A1,1 0 0,1 17,15A1,1 0 0,1 18,14H19A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11A3,3 0 0,0 6,14M7.88,18.07L10.07,17.5L8.46,15.88C8.07,15.5 8.07,14.86 8.46,14.46C8.85,14.07 9.5,14.07 9.88,14.46L11.5,16.07L12.07,13.88C12.21,13.34 12.76,13.03 13.29,13.17C13.83,13.31 14.14,13.86 14,14.4L13.41,16.59L15.6,16C16.14,15.86 16.69,16.17 16.83,16.71C16.97,17.24 16.66,17.79 16.12,17.93L13.93,18.5L15.54,20.12C15.93,20.5 15.93,21.15 15.54,21.54C15.15,21.93 14.5,21.93 14.12,21.54L12.5,19.93L11.93,22.12C11.79,22.66 11.24,22.97 10.71,22.83C10.17,22.69 9.86,22.14 10,21.6L10.59,19.41L8.4,20C7.86,20.14 7.31,19.83 7.17,19.29C7.03,18.76 7.34,18.21 7.88,18.07Z";var A9="M18.5,18.67C18.5,19.96 17.5,21 16.25,21C15,21 14,19.96 14,18.67C14,17.12 16.25,14.5 16.25,14.5C16.25,14.5 18.5,17.12 18.5,18.67M4,17.36C3.86,16.82 4.18,16.25 4.73,16.11L7,15.5L5.33,13.86C4.93,13.46 4.93,12.81 5.33,12.4C5.73,12 6.4,12 6.79,12.4L8.45,14.05L9.04,11.8C9.18,11.24 9.75,10.92 10.29,11.07C10.85,11.21 11.17,11.78 11,12.33L10.42,14.58L12.67,14C13.22,13.83 13.79,14.15 13.93,14.71C14.08,15.25 13.76,15.82 13.2,15.96L10.95,16.55L12.6,18.21C13,18.6 13,19.27 12.6,19.67C12.2,20.07 11.54,20.07 11.15,19.67L9.5,18L8.89,20.27C8.75,20.83 8.18,21.14 7.64,21C7.08,20.86 6.77,20.29 6.91,19.74L7.5,17.5L5.26,18.09C4.71,18.23 4.14,17.92 4,17.36M1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16A1,1 0 0,1 18,15A1,1 0 0,1 19,14A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11C3,11.85 3.35,12.61 3.91,13.16C4.27,13.55 4.26,14.16 3.88,14.54C3.5,14.93 2.85,14.93 2.47,14.54C1.56,13.63 1,12.38 1,11Z",p9="M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,2L14.39,5.42C13.65,5.15 12.84,5 12,5C11.16,5 10.35,5.15 9.61,5.42L12,2M3.34,7L7.5,6.65C6.9,7.16 6.36,7.78 5.94,8.5C5.5,9.24 5.25,10 5.11,10.79L3.34,7M3.36,17L5.12,13.23C5.26,14 5.53,14.78 5.95,15.5C6.37,16.24 6.91,16.86 7.5,17.37L3.36,17M20.65,7L18.88,10.79C18.74,10 18.47,9.23 18.05,8.5C17.63,7.78 17.1,7.15 16.5,6.64L20.65,7M20.64,17L16.5,17.36C17.09,16.85 17.62,16.22 18.04,15.5C18.46,14.77 18.73,14 18.87,13.21L20.64,17M12,22L9.59,18.56C10.33,18.83 11.14,19 12,19C12.82,19 13.63,18.83 14.37,18.56L12,22Z";var X2="M4,10A1,1 0 0,1 3,9A1,1 0 0,1 4,8H12A2,2 0 0,0 14,6A2,2 0 0,0 12,4C11.45,4 10.95,4.22 10.59,4.59C10.2,5 9.56,5 9.17,4.59C8.78,4.2 8.78,3.56 9.17,3.17C9.9,2.45 10.9,2 12,2A4,4 0 0,1 16,6A4,4 0 0,1 12,10H4M19,12A1,1 0 0,0 20,11A1,1 0 0,0 19,10C18.72,10 18.47,10.11 18.29,10.29C17.9,10.68 17.27,10.68 16.88,10.29C16.5,9.9 16.5,9.27 16.88,8.88C17.42,8.34 18.17,8 19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14H5A1,1 0 0,1 4,13A1,1 0 0,1 5,12H19M18,18H4A1,1 0 0,1 3,17A1,1 0 0,1 4,16H18A3,3 0 0,1 21,19A3,3 0 0,1 18,22C17.17,22 16.42,21.66 15.88,21.12C15.5,20.73 15.5,20.1 15.88,19.71C16.27,19.32 16.9,19.32 17.29,19.71C17.47,19.89 17.72,20 18,20A1,1 0 0,0 19,19A1,1 0 0,0 18,18Z";var m9="M12,21L15.6,16.2C14.6,15.45 13.35,15 12,15C10.65,15 9.4,15.45 8.4,16.2L12,21M12,3C7.95,3 4.21,4.34 1.2,6.6L3,9C5.5,7.12 8.62,6 12,6C15.38,6 18.5,7.12 21,9L22.8,6.6C19.79,4.34 16.05,3 12,3M12,9C9.3,9 6.81,9.89 4.8,11.4L6.6,13.8C8.1,12.67 9.97,12 12,12C14.03,12 15.9,12.67 17.4,13.8L19.2,11.4C17.19,9.89 14.7,9 12,9Z";var Q5=globalThis,K5=Q5.ShadowRoot&&(Q5.ShadyCSS===void 0||Q5.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,C0=Symbol(),c9=new WeakMap,C5=class{constructor(t,V,r){if(this._$cssResult$=!0,r!==C0)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=V}get styleSheet(){let t=this.o,V=this.t;if(K5&&t===void 0){let r=V!==void 0&&V.length===1;r&&(t=c9.get(V)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),r&&c9.set(V,t))}return t}toString(){return this.cssText}},j5=a=>new C5(typeof a=="string"?a:a+"",void 0,C0),F=(a,...t)=>{let V=a.length===1?a[0]:t.reduce((r,M,n)=>r+(l=>{if(l._$cssResult$===!0)return l.cssText;if(typeof l=="number")return l;throw Error("Value passed to 'css' function must be a 'css' function result: "+l+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(M)+a[n+1],a[0]);return new C5(V,a,C0)},u9=(a,t)=>{if(K5)a.adoptedStyleSheets=t.map(V=>V instanceof CSSStyleSheet?V:V.styleSheet);else for(let V of t){let r=document.createElement("style"),M=Q5.litNonce;M!==void 0&&r.setAttribute("nonce",M),r.textContent=V.cssText,a.appendChild(r)}},H0=K5?a=>a:a=>a instanceof CSSStyleSheet?(t=>{let V="";for(let r of t.cssRules)V+=r.cssText;return j5(V)})(a):a;var{is:XC,defineProperty:CH,getOwnPropertyDescriptor:HH,getOwnPropertyNames:VH,getOwnPropertySymbols:eH,getPrototypeOf:LH}=Object,q5=globalThis,v9=q5.trustedTypes,tH=v9?v9.emptyScript:"",rH=q5.reactiveElementPolyfillSupport,H5=(a,t)=>a,V0={toAttribute(a,t){switch(t){case Boolean:a=a?tH:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,t){let V=a;switch(t){case Boolean:V=a!==null;break;case Number:V=a===null?null:Number(a);break;case Object:case Array:try{V=JSON.parse(a)}catch{V=null}}return V}},h9=(a,t)=>!XC(a,t),x9={attribute:!0,type:String,converter:V0,reflect:!1,useDefault:!1,hasChanged:h9};Symbol.metadata??=Symbol("metadata"),q5.litPropertyMetadata??=new WeakMap;var D1=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,V=x9){if(V.state&&(V.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((V=Object.create(V)).wrapped=!0),this.elementProperties.set(t,V),!V.noAccessor){let r=Symbol(),M=this.getPropertyDescriptor(t,r,V);M!==void 0&&CH(this.prototype,t,M)}}static getPropertyDescriptor(t,V,r){let{get:M,set:n}=HH(this.prototype,t)??{get(){return this[V]},set(l){this[V]=l}};return{get:M,set(l){let A=M?.call(this);n?.call(this,l),this.requestUpdate(t,A,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??x9}static _$Ei(){if(this.hasOwnProperty(H5("elementProperties")))return;let t=LH(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(H5("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(H5("properties"))){let V=this.properties,r=[...VH(V),...eH(V)];for(let M of r)this.createProperty(M,V[M])}let t=this[Symbol.metadata];if(t!==null){let V=litPropertyMetadata.get(t);if(V!==void 0)for(let[r,M]of V)this.elementProperties.set(r,M)}this._$Eh=new Map;for(let[V,r]of this.elementProperties){let M=this._$Eu(V,r);M!==void 0&&this._$Eh.set(M,V)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let V=[];if(Array.isArray(t)){let r=new Set(t.flat(1/0).reverse());for(let M of r)V.unshift(H0(M))}else t!==void 0&&V.push(H0(t));return V}static _$Eu(t,V){let r=V.attribute;return r===!1?void 0:typeof r=="string"?r:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,V=this.constructor.elementProperties;for(let r of V.keys())this.hasOwnProperty(r)&&(t.set(r,this[r]),delete this[r]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return u9(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,V,r){this._$AK(t,r)}_$ET(t,V){let r=this.constructor.elementProperties.get(t),M=this.constructor._$Eu(t,r);if(M!==void 0&&r.reflect===!0){let n=(r.converter?.toAttribute!==void 0?r.converter:V0).toAttribute(V,r.type);this._$Em=t,n==null?this.removeAttribute(M):this.setAttribute(M,n),this._$Em=null}}_$AK(t,V){let r=this.constructor,M=r._$Eh.get(t);if(M!==void 0&&this._$Em!==M){let n=r.getPropertyOptions(M),l=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:V0;this._$Em=M;let A=l.fromAttribute(V,n.type);this[M]=A??this._$Ej?.get(M)??A,this._$Em=null}}requestUpdate(t,V,r,M=!1,n){if(t!==void 0){let l=this.constructor;if(M===!1&&(n=this[t]),r??=l.getPropertyOptions(t),!((r.hasChanged??h9)(n,V)||r.useDefault&&r.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(l._$Eu(t,r))))return;this.C(t,V,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,V,{useDefault:r,reflect:M,wrapped:n},l){r&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,l??V??this[t]),n!==!0||l!==void 0)||(this._$AL.has(t)||(this.hasUpdated||r||(V=void 0),this._$AL.set(t,V)),M===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(V){Promise.reject(V)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[M,n]of this._$Ep)this[M]=n;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[M,n]of r){let{wrapped:l}=n,A=this[M];l!==!0||this._$AL.has(M)||A===void 0||this.C(M,void 0,n,A)}}let t=!1,V=this._$AL;try{t=this.shouldUpdate(V),t?(this.willUpdate(V),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(V)):this._$EM()}catch(r){throw t=!1,this._$EM(),r}t&&this._$AE(V)}willUpdate(t){}_$AE(t){this._$EO?.forEach(V=>V.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(V=>this._$ET(V,this[V])),this._$EM()}updated(t){}firstUpdated(t){}};D1.elementStyles=[],D1.shadowRootOptions={mode:"open"},D1[H5("elementProperties")]=new Map,D1[H5("finalized")]=new Map,rH?.({ReactiveElement:D1}),(q5.reactiveElementVersions??=[]).push("2.1.2");var M0=globalThis,f9=a=>a,Y5=M0.trustedTypes,Z9=Y5?Y5.createPolicy("lit-html",{createHTML:a=>a}):void 0,O9="$lit$",Q1=`lit$${Math.random().toFixed(9).slice(2)}$`,w9="?"+Q1,iH=`<${w9}>`,r2=document,e5=()=>r2.createComment(""),L5=a=>a===null||typeof a!="object"&&typeof a!="function",o0=Array.isArray,aH=a=>o0(a)||typeof a?.[Symbol.iterator]=="function",e0=`[ 	
\f\r]`,V5=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,S9=/-->/g,g9=/>/g,L2=RegExp(`>|${e0}(?:([^\\s"'>=/]+)(${e0}*=${e0}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),_9=/'/g,y9=/"/g,k9=/^(?:script|style|textarea|title)$/i,n0=a=>(t,...V)=>({_$litType$:a,strings:t,values:V}),d=n0(1),i5=n0(2),PV=n0(3),i2=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),b9=new WeakMap,t2=r2.createTreeWalker(r2,129);function P9(a,t){if(!o0(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return Z9!==void 0?Z9.createHTML(t):t}var MH=(a,t)=>{let V=a.length-1,r=[],M,n=t===2?"<svg>":t===3?"<math>":"",l=V5;for(let A=0;A<V;A++){let m=a[A],u,f,Z=-1,O=0;for(;O<m.length&&(l.lastIndex=O,f=l.exec(m),f!==null);)O=l.lastIndex,l===V5?f[1]==="!--"?l=S9:f[1]!==void 0?l=g9:f[2]!==void 0?(k9.test(f[2])&&(M=RegExp("</"+f[2],"g")),l=L2):f[3]!==void 0&&(l=L2):l===L2?f[0]===">"?(l=M??V5,Z=-1):f[1]===void 0?Z=-2:(Z=l.lastIndex-f[2].length,u=f[1],l=f[3]===void 0?L2:f[3]==='"'?y9:_9):l===y9||l===_9?l=L2:l===S9||l===g9?l=V5:(l=L2,M=void 0);let g=l===L2&&a[A+1].startsWith("/>")?" ":"";n+=l===V5?m+iH:Z>=0?(r.push(u),m.slice(0,Z)+O9+m.slice(Z)+Q1+g):m+Q1+(Z===-2?A:g)}return[P9(a,n+(a[V]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),r]},t5=class a{constructor({strings:t,_$litType$:V},r){let M;this.parts=[];let n=0,l=0,A=t.length-1,m=this.parts,[u,f]=MH(t,V);if(this.el=a.createElement(u,r),t2.currentNode=this.el.content,V===2||V===3){let Z=this.el.content.firstChild;Z.replaceWith(...Z.childNodes)}for(;(M=t2.nextNode())!==null&&m.length<A;){if(M.nodeType===1){if(M.hasAttributes())for(let Z of M.getAttributeNames())if(Z.endsWith(O9)){let O=f[l++],g=M.getAttribute(Z).split(Q1),X=/([.?@])?(.*)/.exec(O);m.push({type:1,index:n,name:X[2],strings:g,ctor:X[1]==="."?t0:X[1]==="?"?r0:X[1]==="@"?i0:Z2}),M.removeAttribute(Z)}else Z.startsWith(Q1)&&(m.push({type:6,index:n}),M.removeAttribute(Z));if(k9.test(M.tagName)){let Z=M.textContent.split(Q1),O=Z.length-1;if(O>0){M.textContent=Y5?Y5.emptyScript:"";for(let g=0;g<O;g++)M.append(Z[g],e5()),t2.nextNode(),m.push({type:2,index:++n});M.append(Z[O],e5())}}}else if(M.nodeType===8)if(M.data===w9)m.push({type:2,index:n});else{let Z=-1;for(;(Z=M.data.indexOf(Q1,Z+1))!==-1;)m.push({type:7,index:n}),Z+=Q1.length-1}n++}}static createElement(t,V){let r=r2.createElement("template");return r.innerHTML=t,r}};function f2(a,t,V=a,r){if(t===i2)return t;let M=r!==void 0?V._$Co?.[r]:V._$Cl,n=L5(t)?void 0:t._$litDirective$;return M?.constructor!==n&&(M?._$AO?.(!1),n===void 0?M=void 0:(M=new n(a),M._$AT(a,V,r)),r!==void 0?(V._$Co??=[])[r]=M:V._$Cl=M),M!==void 0&&(t=f2(a,M._$AS(a,t.values),M,r)),t}var L0=class{constructor(t,V){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=V}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:V},parts:r}=this._$AD,M=(t?.creationScope??r2).importNode(V,!0);t2.currentNode=M;let n=t2.nextNode(),l=0,A=0,m=r[0];for(;m!==void 0;){if(l===m.index){let u;m.type===2?u=new r5(n,n.nextSibling,this,t):m.type===1?u=new m.ctor(n,m.name,m.strings,this,t):m.type===6&&(u=new a0(n,this,t)),this._$AV.push(u),m=r[++A]}l!==m?.index&&(n=t2.nextNode(),l++)}return t2.currentNode=r2,M}p(t){let V=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(t,r,V),V+=r.strings.length-2):r._$AI(t[V])),V++}},r5=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,V,r,M){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=t,this._$AB=V,this._$AM=r,this.options=M,this._$Cv=M?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,V=this._$AM;return V!==void 0&&t?.nodeType===11&&(t=V.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,V=this){t=f2(this,t,V),L5(t)?t===c||t==null||t===""?(this._$AH!==c&&this._$AR(),this._$AH=c):t!==this._$AH&&t!==i2&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):aH(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==c&&L5(this._$AH)?this._$AA.nextSibling.data=t:this.T(r2.createTextNode(t)),this._$AH=t}$(t){let{values:V,_$litType$:r}=t,M=typeof r=="number"?this._$AC(t):(r.el===void 0&&(r.el=t5.createElement(P9(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===M)this._$AH.p(V);else{let n=new L0(M,this),l=n.u(this.options);n.p(V),this.T(l),this._$AH=n}}_$AC(t){let V=b9.get(t.strings);return V===void 0&&b9.set(t.strings,V=new t5(t)),V}k(t){o0(this._$AH)||(this._$AH=[],this._$AR());let V=this._$AH,r,M=0;for(let n of t)M===V.length?V.push(r=new a(this.O(e5()),this.O(e5()),this,this.options)):r=V[M],r._$AI(n),M++;M<V.length&&(this._$AR(r&&r._$AB.nextSibling,M),V.length=M)}_$AR(t=this._$AA.nextSibling,V){for(this._$AP?.(!1,!0,V);t!==this._$AB;){let r=f9(t).nextSibling;f9(t).remove(),t=r}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},Z2=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,V,r,M,n){this.type=1,this._$AH=c,this._$AN=void 0,this.element=t,this.name=V,this._$AM=M,this.options=n,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=c}_$AI(t,V=this,r,M){let n=this.strings,l=!1;if(n===void 0)t=f2(this,t,V,0),l=!L5(t)||t!==this._$AH&&t!==i2,l&&(this._$AH=t);else{let A=t,m,u;for(t=n[0],m=0;m<n.length-1;m++)u=f2(this,A[r+m],V,m),u===i2&&(u=this._$AH[m]),l||=!L5(u)||u!==this._$AH[m],u===c?t=c:t!==c&&(t+=(u??"")+n[m+1]),this._$AH[m]=u}l&&!M&&this.j(t)}j(t){t===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},t0=class extends Z2{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===c?void 0:t}},r0=class extends Z2{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==c)}},i0=class extends Z2{constructor(t,V,r,M,n){super(t,V,r,M,n),this.type=5}_$AI(t,V=this){if((t=f2(this,t,V,0)??c)===i2)return;let r=this._$AH,M=t===c&&r!==c||t.capture!==r.capture||t.once!==r.once||t.passive!==r.passive,n=t!==c&&(r===c||M);M&&this.element.removeEventListener(this.name,this,r),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},a0=class{constructor(t,V,r){this.element=t,this.type=6,this._$AN=void 0,this._$AM=V,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(t){f2(this,t)}};var oH=M0.litHtmlPolyfillSupport;oH?.(t5,r5),(M0.litHtmlVersions??=[]).push("3.3.3");var T9=(a,t,V)=>{let r=V?.renderBefore??t,M=r._$litPart$;if(M===void 0){let n=V?.renderBefore??null;r._$litPart$=M=new r5(t.insertBefore(e5(),n),n,void 0,V??{})}return M._$AI(a),M};var s0=globalThis,E=class extends D1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let V=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=T9(V,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return i2}};E._$litElement$=!0,E.finalized=!0,s0.litElementHydrateSupport?.({LitElement:E});var nH=s0.litElementPolyfillSupport;nH?.({LitElement:E});(s0.litElementVersions??=[]).push("4.2.2");var B9="data:font/woff2;base64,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";var $9="data:font/woff2;base64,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";var E9="data:font/woff2;base64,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";var R9="home-panel-fonts";function F9(){if(document.getElementById(R9))return;let a=[[500,B9],[600,$9],[700,E9]].map(([V,r])=>`@font-face{font-family:"Rajdhani";font-style:normal;font-display:swap;font-weight:${V};src:url(${r}) format("woff2")}`).join(""),t=document.createElement("style");t.id=R9,t.textContent=a,document.head.append(t)}function j(a,t){return a.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:t})}function N9(a,t){return a.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",timeZone:t})}function a5(a,t){return new Date(a).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:t})}function I9(a,t){return new Date(a).toLocaleDateString("en-GB",{weekday:"short",timeZone:t})}function z9(a,t){let V=Number(a.toLocaleTimeString("en-GB",{hour:"2-digit",hour12:!1,timeZone:t}));return V<5?"Good night":V<12?"Good morning":V<18?"Good afternoon":"Good evening"}function x1(a,t){let V=new Date(a),r=Math.round((t.getTime()-V.getTime())/1e3);if(!Number.isFinite(r))return"never";if(r<60)return"just now";let M=Math.round(r/60);if(M<60)return`${M} min ago`;let n=Math.round(M/60);if(n<24)return`${n} h ago`;let l=Math.round(n/24);return l<7?`${l} day${l===1?"":"s"} ago`:V.toLocaleDateString("en-GB",{day:"numeric",month:"short"})}function K1(a,t=1){return a===null?"\u2013":`${a.toFixed(t)}\xB0`}function W9(a){return["N","NE","E","SE","S","SW","W","NW"][Math.round((a%360+360)%360/45)%8]??"N"}var AH={"clear-night":"Clear",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunder","lightning-rainy":"Thunderstorms",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Sleet",sunny:"Sunny",windy:"Windy","windy-variant":"Windy"};function a2(a){return a?AH[a]??a:""}var D9=["B","KB","MB","GB","TB","PB"];function w1(a,t=1){if(!Number.isFinite(a)||a<=0)return"0 B";let V=Math.min(D9.length-1,Math.floor(Math.log(a)/Math.log(1024)));return`${(a/1024**V).toFixed(V===0?0:t)} ${D9[V]}`}function S2(a){return`${w1(a)}/s`}function M2(a){if(!Number.isFinite(a)||a<60)return"under a minute";let t=Math.round(a/60),V=Math.floor(t/60),r=Math.floor(V/24);return r>0?`${r} d ${V%24} h`:V>0?`${V} h ${t%60} min`:`${t} min`}function g2(a,t,V){let r=n=>n.toLocaleDateString("en-CA",{timeZone:V}),M=new Date(t);return M.setDate(t.getDate()+1),r(a)===r(t)?"Today":r(a)===r(M)?"Tomorrow":a.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",timeZone:V})}function U9(a,t,V){let r=Math.round((a.getTime()-t.getTime())/6e4);return r<=0?"now":r<60?`in ${r} min`:r<180?`in ${Math.floor(r/60)} h ${r%60} min`:`at ${j(a,V)}`}var pH={"clear-night":M9,cloudy:X3,exceptional:G2,fog:t9,hail:r9,lightning:i9,"lightning-rainy":a9,partlycloudy:o9,pouring:s9,rainy:d9,snowy:l9,"snowy-rainy":A9,sunny:p9,windy:X2,"windy-variant":X2};function o2(a){return a&&pH[a]||X3}function h(a,t=22,V){return V?i5`<svg viewBox="0 0 24 24" width=${t} height=${t} role="img" aria-label=${V} fill="currentColor"><path d=${a}></path></svg>`:i5`<svg viewBox="0 0 24 24" width=${t} height=${t} aria-hidden="true" fill="currentColor"><path d=${a}></path></svg>`}var W=F`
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
`,q=F`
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
`;var mH=new Set(["unavailable","unknown"]);function y(a,t){return a?.attributes[t]}function D(a){return y(a,"friendly_name")??a.entity_id}function k(a){return a.split(".",1)[0]??""}function N(a){return a!==void 0&&!mH.has(a.state)}function A1(a,t){let V=a.devices[t];return V?.name_by_user||V?.name||"Device"}function p1(a,t){let V=[];for(let r of Object.values(a.entities)){if(r?.device_id!==t)continue;let M=a.states[r.entity_id];M&&V.push(M)}return V.sort((r,M)=>r.entity_id.localeCompare(M.entity_id))}function _2(a,t,V){for(let r of V){let M=a.find(n=>k(n.entity_id)===t&&n.entity_id.endsWith(r));if(M)return M}}function d0(a,t){return Object.keys(a.states).filter(V=>k(V)===t).sort()}function i1(a,t){a.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}function y2(a,t){if(!t||!a.toLowerCase().startsWith(t.toLowerCase()))return a;let V=a.slice(t.length).trim();return V?V.charAt(0).toUpperCase()+V.slice(1):a}var G9=["_operation_state","_machine_state"],cH=new Set(["run","running","active","delayedstart","pause","paused"]),Q9=new Set(["off","unknown","unavailable","absent","inactive","none",""]),K9=new Set(["finish","finished","end","ready"]);function l0(a){let t=a.attributes.device_class;return typeof t=="string"?t:void 0}function j9(a){let t=new Set;for(let V of Object.values(a.entities))!V?.device_id||k(V.entity_id)!=="sensor"||G9.some(r=>V.entity_id.endsWith(r))&&t.add(V.device_id);return[...t].map(V=>uH(a,V)).sort((V,r)=>V.name.localeCompare(r.name))}function uH(a,t){let V=p1(a,t),r=V.filter(n=>k(n.entity_id)==="sensor"),M=r.filter(n=>l0(n)==="energy");return{deviceId:t,name:A1(a,t),state:_2(V,"sensor",G9),job:_2(V,"sensor",["_job_state"]),programme:_2(V,"select",["_active_programme","_selected_programme"]),progress:r.find(n=>n.entity_id.includes("progress")),finish:r.find(n=>/finish_time|completion_time/.test(n.entity_id)),door:_2(V,"sensor",["_door"]),temperature:r.find(n=>l0(n)==="temperature"),power:_2(V,"switch",["_power"]),energy:M.find(n=>n.entity_id.endsWith("_energy"))??M[0],powerUse:r.find(n=>l0(n)==="power"),stop:V.find(n=>k(n.entity_id)==="button"&&n.entity_id.includes("stop")),alerts:r.filter(n=>/nearly_empty|aborted|_error|_fault/.test(n.entity_id)&&!Q9.has(n.state))}}function A0(a){let t=`${a.name} ${a.state?.entity_id??""}`.toLowerCase();return t.includes("dishwasher")?"dishwasher":/dryer|drier/.test(t)?"dryer":t.includes("wash")?"washer":/oven|hob|cooker|stove/.test(t)?"oven":/fridge|freezer|refrigerator/.test(t)?"fridge":"other"}function q9(a){return K9.has(a.job?.state.toLowerCase()??"")}function Y9(a){let t=a.state?.state.toLowerCase()??"",V=a.job?.state.toLowerCase()??"";return K9.has(V)?!1:cH.has(t)||V!==""&&!Q9.has(V)}function J9(a){if(!N(a.progress))return null;let t=Number.parseFloat(a.progress.state);return Number.isFinite(t)?Math.max(0,Math.min(100,t)):null}function X9(a,t){if(!N(a.finish))return null;let V=new Date(a.finish.state);return Number.isFinite(V.getTime())&&V>t?V:null}function U(a,t){customElements.get(a)||customElements.define(a,t)}function C6(a){return Object.values(a.states).filter(t=>t!==void 0&&k(t.entity_id)==="sensor"&&y(t,"device_class")==="energy"&&y(t,"state_class")?.startsWith("total")===!0&&!/_saved$|_difference$|_power_energy$/.test(t.entity_id)).map(t=>t?.entity_id??"").sort()}function H6(a){let t=new Map;for(let[V,r]of Object.entries(a))for(let M of r??[]){let n=Math.max(0,M.change??0),l=t.get(M.start)??{start:new Date(M.start),total:0,bySensor:{}};l.total+=n,l.bySensor[V]=(l.bySensor[V]??0)+n,t.set(M.start,l)}return[...t.values()].sort((V,r)=>V.start.getTime()-r.start.getTime())}function V6(a){let t=new Map;for(let V of a)for(let[r,M]of Object.entries(V.bySensor))t.set(r,(t.get(r)??0)+M);return[...t.entries()].sort((V,r)=>r[1]-V[1])}var vH=/_power$|_child_lock$|_sabbath_mode$|_program_|_fast_pre_heat$/,xH=["dishcare_dishwasher_program_","cooking_oven_program_heating_mode_","cooking_oven_program_"];function e6(a,t,V){if(V!=="dishwasher"&&V!=="oven")return null;let r=p1(a,t),M=r.some(u=>a.entities[u.entity_id]?.platform==="home_connect"),n=r.find(u=>k(u.entity_id)==="select"&&u.entity_id.endsWith("_selected_programme"));if(!M||!n)return null;let l=r.find(u=>k(u.entity_id)==="select"&&u.entity_id.endsWith("_active_programme")),A=n.attributes.options,m=r.find(u=>k(u.entity_id)==="binary_sensor"&&u.entity_id.endsWith("_remote_start"));return{deviceId:t,kind:V,selected:n,active:l,programmes:gH(Array.isArray(A)?A.filter(u=>typeof u=="string"):[]),remoteStart:m&&m.state!=="unavailable"?m.state==="on":null,power:r.find(u=>k(u.entity_id)==="switch"&&u.entity_id.endsWith("_power")),options:r.filter(u=>k(u.entity_id)==="switch"&&!vH.test(u.entity_id)&&u.state!=="unavailable"&&u.state!=="unknown"),switches:r.filter(u=>k(u.entity_id)==="switch"),setpoint:r.find(u=>k(u.entity_id)==="number"&&u.entity_id.endsWith("_target_temperature"))}}var p0=[["dishcare_dishwasher_program_eco_50","Eco 50\xB0"],["dishcare_dishwasher_program_auto_2","Auto 45\u201365\xB0"],["dishcare_dishwasher_program_intensiv_power","Chef 70\xB0"],["dishcare_dishwasher_program_kurz_60","Classic 60\xB0"],["dishcare_dishwasher_program_glas_40","Glass 40\xB0"],["dishcare_dishwasher_program_machine_care","Easy Clean"],["dishcare_dishwasher_program_pre_rinse","Pre-rinse"],["dishcare_dishwasher_program_night_wash","Silence"],["dishcare_dishwasher_program_mixed_load","Mixed Load"],["dishcare_dishwasher_program_quick_45","Quick wash 45\xB0"],["dishcare_dishwasher_program_quick_d","Quick Wash and Dry"],["dishcare_dishwasher_program_learning_dishwasher","Intelligent"],["dishcare_dishwasher_program_super_60","Super 60\xB0"]],hH=new Map(p0.map(([a],t)=>[a,t])),fH=new Map(p0),ZH=[["_vario_speed","Extra Speed"],["_silence_on_demand","Quiet now"],["_hygiene","Extra Hygiene"],["_brilliance_dry","Extra Shine"],["_intensive_zone","Intensive Zone"],["_half_load","Half Load"],["_extra_dry","Extra Dry"],["_eco_dry","Eco Dry"],["_zeolite_dry","Zeolite Dry"]],SH=new Set(["_silence_on_demand"]);function L6(a,t){let V=[];for(let[r,M]of ZH){let n=a.find(A=>A.entity_id.endsWith(r));if(n){V.push({entity:n,label:M,disabled:!1});continue}let l=SH.has(r)?t.find(A=>A.entity_id.endsWith(r)):void 0;l&&V.push({entity:l,label:M,disabled:!0})}for(let r of a)V.some(M=>M.entity===r)||V.push({entity:r,label:null,disabled:!1});return V}function gH(a){let t=V=>hH.get(V)??p0.length;return[...a].sort((V,r)=>t(V)-t(r))}function t6(a,t,V){let r=fH.get(a);if(r)return r;let M=V&&t?.formatEntityState?.(V,a);if(M&&M!==a)return M;let n=xH.find(m=>a.startsWith(m)),A=(n?a.slice(n.length):a).split("_").filter(Boolean).join(" ");return A?A.charAt(0).toUpperCase()+A.slice(1):a}function m0(a,t){let V=/^(\d{1,2}):(\d{2})$/.exec(a);if(!V)return null;let r=new Date(t);return r.setHours(Number(V[1]),Number(V[2]),0,0),r<=t&&r.setDate(r.getDate()+1),Math.round((r.getTime()-t.getTime())/1e3)}var M5=30,o5=300;function r6(a,t){if(!t.programme)return{ok:!1,error:"Pick a heating mode"};let V=Number(t.temperature);if(!Number.isFinite(V)||V<M5||V>o5)return{ok:!1,error:`Temperature must be ${M5}\u2013${o5}\xB0C`};let r={device_id:a,affects_to:"active_program",program:t.programme,cooking_oven_option_setpoint_temperature:Math.round(V)};if(t.minutes.trim()!==""){let M=Number(t.minutes);if(!Number.isInteger(M)||M<1||M>1440)return{ok:!1,error:"Timer must be 1\u20131440 minutes, or blank"};r.b_s_h_common_option_duration=M*60}if(t.fastPreheat){if(V<100)return{ok:!1,error:"Fast pre-heat needs 100\xB0C or more"};r.cooking_oven_option_fast_pre_heat=!0}return{ok:!0,data:r}}function i6(a,t,V){let r={device_id:a};if(t){let M=m0(t,V);if(M===null)return{ok:!1,error:"Pick a valid start time"};r.b_s_h_common_option_start_in_relative=M}return{ok:!0,data:r}}function a6(a,t){return a&&typeof a=="object"&&"message"in a&&typeof a.message=="string"&&a.message?a.message:t}var c0={table_00:{"5B":"Cotton","5C":"Synthetics","5D":"Daily Wash","5E":"Spin","5F":"Rinse+Spin",60:"Eco Drum Clean",61:"Air Refresh",63:"Drying",66:"15' Quick Wash",BA:"Drain/Spin",D0:"Cotton",D1:"eCotton",D2:"Synthetics",D3:"Delicates",D4:"Rinse+Spin",D5:"Eco Drum Clean",D6:"Bedding",D7:"Outdoor",D8:"Wool",D9:"Dark Garment",DA:"Super Eco Wash",DB:"Super Speed",DC:"15' Quick Wash"},table_02:{"02":"Powerbubble+","0F":"Clean Wash",10:"Spin for Dry",11:"Thin Bedding",14:"Undergarment",16:"Blouses",18:"Soft Bubble",19:"AI Optimal Wash","1A":"Shirts","1B":"Cotton","1C":"Eco 40-60","1D":"Super Speed","1E":"15' Quick Wash","1F":"Intense Cold",20:"Hygiene Steam",21:"Colours",22:"Wool",23:"Outdoor",24:"Bedding",25:"Synthetics",26:"Delicates",27:"Rinse+Spin",28:"Drain/Spin",29:"Drum Clean+","2A":"Denim","2B":"AI Wash","2C":"Stain Away","2D":"Silent Wash","2E":"Baby Care","2F":"Activewear",30:"Cloudy Day",31:"Sportswear",32:"Shirts",33:"Towels",34:"Daily Wash",35:"eCotton",36:"Wash+Dry",37:"Air Wash",38:"Cotton Dry",39:"Synthetics Dry","3A":"Drum Clean","3E":"Bubble Wash+","3F":"Deep Softener",66:"Denim","8F":"Intense Cold",96:"Less Microfibre"}};function M6(a,t){let V=a.devices[t];return(V?.manufacturer??"").startsWith("Samsung")&&(V?.model??"").startsWith("DA_WM")}function h1(a,t,V){return a[t]?.[V]}function N1(a){return typeof a=="string"?a:typeof a=="number"?String(a):null}function _H(a){return Array.isArray(a)?a.map(N1).filter(t=>t!==null):[]}function u0(a){return typeof a=="number"&&Number.isFinite(a)?a:a&&typeof a=="object"&&"value"in a?u0(a.value):typeof a=="string"&&a.trim()!==""&&Number.isFinite(Number(a))?Number(a):null}function o6(a){let t=N1(a)?.trim();if(!t)return null;let V=/(?:course_)?([0-9a-z]+)$/i.exec(t);return V?.[1]?`Course_${V[1].toUpperCase()}`:null}function yH(a,t){let V=h1(a,"custom.supportedOptions","referenceTable")??h1(a,"samsungce.washerCycle","referenceTable"),r=N1(V&&typeof V=="object"&&"id"in V?V.id:V),M=/^(table_\d+)_/i.exec(N1(t)??"")?.[1];return(r??M??"").toLowerCase()}function bH(a){let t=a.map(r=>r.replace("Course_","")),V=Object.keys(c0).filter(r=>t.every(M=>M in(c0[r]??{})));return V.length===1?V[0]??"":""}function OH(a,t){let V=a.replace("Course_","");return c0[t]?.[V]??`Cycle ${V}`}function wH(a){if(!Array.isArray(a))return[];let t=[];for(let V of a){let r=V&&typeof V=="object"&&"cycle"in V?V.cycle:V,M=o6(r);M&&!t.includes(M)&&t.push(M)}return t}function n5(a){let t=a.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/_/g," ").toLowerCase();return t.charAt(0).toUpperCase()+t.slice(1)}function kH(a){return/^\d+$/.test(a)?`${a} rpm`:n5(a)}function PH(a){return/^\d+$/.test(a)?`${a}\xB0C`:n5(a)}function TH(a){return/^\d+$/.test(a)?`${a} ${a==="1"?"rinse":"rinses"}`:n5(a)}var BH=[{key:"temperature",label:"Temperature",capability:"custom.washerWaterTemperature",attribute:"washerWaterTemperature",supported:"supportedWasherWaterTemperature",command:"setWasherWaterTemperature",format:PH},{key:"spin",label:"Spin",capability:"custom.washerSpinLevel",attribute:"washerSpinLevel",supported:"supportedWasherSpinLevel",command:"setWasherSpinLevel",format:kH},{key:"rinse",label:"Rinses",capability:"custom.washerRinseCycles",attribute:"washerRinseCycles",supported:"supportedWasherRinseCycles",command:"setWasherRinseCycles",format:TH},{key:"soil",label:"Soil level",capability:"custom.washerSoilLevel",attribute:"washerSoilLevel",supported:"supportedWasherSoilLevel",command:"setWasherSoilLevel",format:n5},{key:"detergent",label:"Detergent",capability:"samsungce.autoDispenseDetergent",attribute:"amount",supported:"supportedAmount",command:"setAmount",format:n5}];function n6(a){let t=h1(a,"samsungce.washerCycle","washerCycle"),V=wH(h1(a,"samsungce.washerCycle","supportedCycles")),r=o6(t);r&&!V.includes(r)&&V.unshift(r);let M=yH(a,t)||bH(V),n=[];for(let m of BH){let u=_H(h1(a,m.capability,m.supported));!a[m.capability]||u.length===0||n.push({key:m.key,label:m.label,capability:m.capability,command:m.command,value:N1(h1(a,m.capability,m.attribute)),choices:u.map(f=>({value:f,label:m.format(f)}))})}let l=N1(h1(a,"samsungce.washerBubbleSoak","status")),A=u0(h1(a,"samsungce.washerDelayEnd","remainingTime"));return{remote:N1(h1(a,"remoteControlStatus","remoteControlEnabled"))==="true",machine:N1(h1(a,"washerOperatingState","machineState"))??"",job:N1(h1(a,"washerOperatingState","washerJobState"))??"",cycle:r,cycles:V.map(m=>({value:m,label:OH(m,M)})),settings:n,bubbleSoak:l===null?null:l==="on",delaySupported:!!a["samsungce.washerDelayEnd"],delayRemaining:A!==null&&A>0?A:null,delayMinimum:u0(h1(a,"samsungce.washerDelayEnd","minimumReservableTime"))??0,samsungStart:!!a["samsungce.washerOperatingState"]}}function s6(a){return a.job==="finish"?"stopped":a.machine==="run"?"running":a.machine==="pause"?"paused":"stopped"}function d6(a,t){let V=/^(\d{1,2}):(\d{2})$/.exec(a);if(!V)return null;let r=new Date(t);return r.setHours(Number(V[1]),Number(V[2]),0,0),r<=t&&r.setDate(r.getDate()+1),Math.floor((r.getTime()-t.getTime())/3e5)*5}function l6(a,t){let V=Math.max(t.delayMinimum,5);return a<V?`Too soon: this cycle needs at least ${J5(V)}`:a>1440?"Delay End only reaches 24 hours ahead":null}function J5(a){let t=Math.floor(a/60),V=a%60;return t===0?`${V} min`:V===0?`${t} h`:`${t} h ${V} min`}function A6(a,t){let V=[];return t!==null&&V.push({capability:"samsungce.washerDelayEnd",command:"setDelayTime",arguments:[t]}),V.push(a.samsungStart||t!==null?{capability:"samsungce.washerOperatingState",command:"start",arguments:[]}:{capability:"washerOperatingState",command:"setMachineState",arguments:["run"]}),V}function X5(a){return{capability:"washerOperatingState",command:"setMachineState",arguments:[a]}}function p6(a){return{capability:"samsungce.washerCycle",command:"setWasherCycle",arguments:[a]}}function m6(a,t){return{capability:a.capability,command:a.command,arguments:[t]}}function c6(a){return{capability:"samsungce.washerBubbleSoak",command:a?"on":"off",arguments:[]}}var $H=4e3,EH=3e3,RH={programme:"cooking_oven_program_heating_mode_hot_air",temperature:"180",minutes:"",fastPreheat:!1},v0=class extends E{static{this.properties={hass:{attribute:!1},appliance:{attribute:!1},running:{attribute:!1},_busy:{state:!0},_error:{state:!0},_startAt:{state:!0},_oven:{state:!0},_confirm:{state:!0}}}constructor(){super(),this.running=!1,this._busy=!1,this._startAt="",this._oven={...RH},this._confirm=!1}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._confirmTimer)}async _run(t,V){this._busy=!0,this._error=void 0;try{await t()}catch(r){this._error=a6(r,V)}finally{this._busy=!1}}async _powerOn(){let t=this.appliance.power;!t||t.state==="on"||(await this.hass.callService("switch","turn_on",{},{entity_id:t.entity_id}),await new Promise(V=>window.setTimeout(V,EH)))}_select(t){let V=this.appliance.selected;V&&this._run(()=>this.hass.callService("select","select_option",{option:t},{entity_id:V.entity_id}),"The appliance refused that programme")}_toggleOption(t,V){this._run(()=>this.hass.callService("switch",V?"turn_off":"turn_on",{},{entity_id:t}),"The appliance refused that option")}_armed(){return this._confirm?(this._confirm=!1,window.clearTimeout(this._confirmTimer),!0):(this._confirm=!0,window.clearTimeout(this._confirmTimer),this._confirmTimer=window.setTimeout(()=>{this._confirm=!1},$H),!1)}_startDishwasher(){let t=i6(this.appliance.deviceId,this._startAt,new Date);if(!t.ok){this._error=t.error;return}this._run(async()=>{await this._powerOn(),await this.hass.callService("home_connect","start_selected_program",t.data),this._startAt=""},"The dishwasher didn't start")}_startOven(){let t=r6(this.appliance.deviceId,this._oven);if(!t.ok){this._error=t.error;return}this._armed()&&this._run(async()=>{await this._powerOn(),await this.hass.callService("home_connect","set_program_and_options",t.data)},"The oven didn't start")}_nudgeSetpoint(t){let V=this.appliance.setpoint,r=Number(V?.state);if(!V||!Number.isFinite(r))return;let M=Math.min(o5,Math.max(M5,r+t));this._run(()=>this.hass.callService("number","set_value",{value:M},{entity_id:V.entity_id}),"The oven refused that temperature")}_remoteNotice(){return this.appliance.remoteStart!==!1?c:this.appliance.kind==="oven"?d`<p class="notice">Turn on <b>Remote Start</b> on the oven to start it from here.</p>`:d`<p class="notice">Press <b>Remote Start</b> on the dishwasher to start it from here.</p>`}_programmeSelect(t,V,r){let M=this.appliance.selected;return d`<label class="field wide">
      <span class="label">${this.appliance.kind==="oven"?"Heating mode":"Programme"}</span>
      <select ?disabled=${r} @change=${n=>V(n.target.value)}>
        ${t&&this.appliance.programmes.includes(t)?c:d`<option selected disabled value="">–</option>`}
        ${this.appliance.programmes.map(n=>d`<option value=${n} ?selected=${n===t}>
              ${t6(n,this.hass,M)}
            </option>`)}
      </select>
    </label>`}_dishwasher(){let t=this.appliance.selected?.state??"",V=this._busy||this.running,r=this.appliance.remoteStart!==!1&&!!t&&!V,M=this._startAt?m0(this._startAt,new Date):null,n=this.hass.config.time_zone;return d`
      <div class="grid">
        ${this._programmeSelect(t,l=>this._select(l),V)}
        ${L6(this.appliance.options,this.appliance.switches).map(({entity:l,label:A,disabled:m})=>{let u=l.state==="on",f=A??y2(D(l),A1(this.hass,this.appliance.deviceId).trim());return d`<label class="field">
            <span class="label">${f}</span>
            <button
              class="btn ${u?"on":""}"
              ?disabled=${V||m}
              title=${m?"Only while a programme is running":""}
              aria-pressed=${u?"true":"false"}
              @click=${()=>this._toggleOption(l.entity_id,u)}
            >
              ${m?"Running only":u?"On":"Off"}
            </button>
          </label>`})}
        ${this.running?c:d`<label class="field">
              <span class="label">Start at</span>
              <input
                type="time"
                step="300"
                .value=${this._startAt}
                ?disabled=${this._busy}
                @change=${l=>{this._startAt=l.target.value}}
              />
            </label>`}
      </div>
      ${M!==null&&!this.running?d`<p class="small muted">
            Starts at ${j(new Date(Date.now()+M*1e3),n)}, in ${M2(M)}
          </p>`:c}
      ${this.running?c:d`<div class="row buttons">
            <button class="btn warm" ?disabled=${!r} @click=${()=>this._startDishwasher()}>
              ${h(s1,18)} ${this._startAt?"Start later":"Start"}
            </button>
            ${this._startAt?d`<button class="btn" @click=${()=>this._startAt=""}>Start now instead</button>`:c}
          </div>`}
    `}_ovenControls(){let t=this.appliance.setpoint;if(this.running){let n=Number(t?.state);return Number.isFinite(n)?d`<div class="row buttons">
            <span class="label">Temperature</span>
            <button class="btn round" ?disabled=${this._busy} aria-label="Cooler" @click=${()=>this._nudgeSetpoint(-5)}>
              ${h(I5,18)}
            </button>
            <span class="figure">${Math.round(n)}°C</span>
            <button class="btn round" ?disabled=${this._busy} aria-label="Hotter" @click=${()=>this._nudgeSetpoint(5)}>
              ${h(R1,18)}
            </button>
          </div>`:c}let V=this._oven,r=n=>{this._oven={...this._oven,...n},this._confirm=!1},M=this.appliance.remoteStart!==!1&&!this._busy;return d`
      <div class="grid">
        ${this._programmeSelect(V.programme,n=>r({programme:n}),this._busy)}
        <label class="field">
          <span class="label">Temperature °C</span>
          <input
            type="number"
            inputmode="numeric"
            min=${M5}
            max=${o5}
            step="5"
            .value=${V.temperature}
            ?disabled=${this._busy}
            @input=${n=>r({temperature:n.target.value})}
          />
        </label>
        <label class="field">
          <span class="label">Timer (min)</span>
          <input
            type="number"
            inputmode="numeric"
            min="1"
            max="1440"
            placeholder="None"
            .value=${V.minutes}
            ?disabled=${this._busy}
            @input=${n=>r({minutes:n.target.value})}
          />
        </label>
        <label class="field">
          <span class="label">Fast pre-heat</span>
          <button
            class="btn ${V.fastPreheat?"on":""}"
            ?disabled=${this._busy}
            aria-pressed=${V.fastPreheat?"true":"false"}
            @click=${()=>r({fastPreheat:!V.fastPreheat})}
          >
            ${V.fastPreheat?"On":"Off"}
          </button>
        </label>
      </div>
      <div class="row buttons">
        <button class="btn warm" ?disabled=${!M} @click=${()=>this._startOven()}>
          ${h(s1,18)} ${this._confirm?"Tap again to start the oven":"Start oven"}
        </button>
      </div>
    `}render(){return this.appliance?d`
      ${this.running?c:this._remoteNotice()}
      ${this.appliance.kind==="oven"?this._ovenControls():this._dishwasher()}
      ${this._error?d`<p class="small red">${this._error}</p>`:c}
      ${this._busy?d`<p class="small muted">Sending…</p>`:c}
    `:c}static{this.styles=[W,q,F`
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
      input {
        min-height: 40px;
        width: 100%;
        box-sizing: border-box;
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
        align-items: center;
        gap: 8px;
      }
      .figure {
        font-size: 20px;
        min-width: 70px;
        text-align: center;
      }
    `]}};U("hp-homeconnect-controls",v0);var FH=15e3,DH=2500,NH=4e3,x0=class extends E{static{this.properties={hass:{attribute:!1},deviceId:{attribute:!1},_washer:{state:!0},_error:{state:!0},_busy:{state:!0},_finish:{state:!0},_confirmStop:{state:!0}}}constructor(){super(),this._busy=!1,this._finish="",this._confirmStop=!1}connectedCallback(){super.connectedCallback(),this._load(),this._timer=window.setInterval(()=>{this._load()},FH)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer),window.clearTimeout(this._confirmTimer)}async _load(){if(!(!this.hass||!this.deviceId))try{let t=await this.hass.callWS({type:"home_panel/appliance/status",device_id:this.deviceId});this._washer=n6(t.status),this._busy||(this._error=void 0)}catch(t){console.warn("home-panel: washer status",t),this._error="Couldn't reach SmartThings"}}async _send(t){this._busy=!0,this._error=void 0;try{for(let V of t)await this.hass.callWS({type:"home_panel/appliance/command",device_id:this.deviceId,...V})}catch(V){let r=V&&typeof V=="object"&&"message"in V?String(V.message):"";this._error=r||"The washer refused that"}finally{await new Promise(V=>window.setTimeout(V,DH)),await this._load(),this._busy=!1}}_stop(){if(!this._confirmStop){this._confirmStop=!0,window.clearTimeout(this._confirmTimer),this._confirmTimer=window.setTimeout(()=>{this._confirmStop=!1},NH);return}this._confirmStop=!1,this._send([X5("stop")])}_start(t,V){this._finish="",this._send(A6(t,V))}_setting(t){let r=!this._washer?.remote||this._busy;return d`<label class="field">
      <span class="label">${t.label}</span>
      <select
        ?disabled=${r}
        @change=${M=>{this._send([m6(t,M.target.value)])}}
      >
        ${t.value===null?d`<option selected disabled value="">–</option>`:c}
        ${t.choices.map(M=>d`<option value=${M.value} ?selected=${M.value===t.value}>${M.label}</option>`)}
      </select>
    </label>`}render(){let t=this._washer;if(!t)return d`<p class="small muted">${this._error??"Loading controls\u2026"}</p>`;let V=this.hass.config.time_zone,r=new Date,M=s6(t),n=M==="stopped",l=M==="running",A=M==="paused",m=!t.remote||this._busy,u=this._finish?d6(this._finish,r):null,f=u===null?null:l6(u,t),Z=u===null?null:new Date(r.getTime()+u*6e4),O=t.delayRemaining!==null&&!l;return d`
      ${t.remote?c:d`<p class="notice">Smart Control is off. Press <b>Smart Control</b> on the washer to control it from here.</p>`}
      ${O&&t.delayRemaining!==null?d`<p class="small amber">
            Delay End set: finishes ${j(new Date(r.getTime()+t.delayRemaining*6e4),V)}
            (in ${J5(t.delayRemaining)})
          </p>`:c}
      <div class="grid">
        ${t.cycles.length?d`<label class="field wide">
              <span class="label">Cycle</span>
              <select
                ?disabled=${m||!n}
                title=${n?"":"Stop the washer to change cycle"}
                @change=${g=>{this._send([p6(g.target.value)])}}
              >
                ${t.cycle===null?d`<option selected disabled value="">–</option>`:c}
                ${t.cycles.map(g=>d`<option value=${g.value} ?selected=${g.value===t.cycle}>${g.label}</option>`)}
              </select>
            </label>`:c}
        ${t.settings.map(g=>this._setting(g))}
        ${t.bubbleSoak===null?c:d`<label class="field">
              <span class="label">Bubble Soak</span>
              <button
                class="btn ${t.bubbleSoak?"on":""}"
                ?disabled=${m}
                aria-pressed=${t.bubbleSoak?"true":"false"}
                @click=${()=>{this._send([c6(!t.bubbleSoak)])}}
              >
                ${t.bubbleSoak?"On":"Off"}
              </button>
            </label>`}
        ${t.delaySupported&&n?d`<label class="field">
              <span class="label">Finish by</span>
              <input
                type="time"
                step="300"
                .value=${this._finish}
                ?disabled=${m}
                @change=${g=>{this._finish=g.target.value}}
              />
            </label>`:c}
      </div>
      ${Z&&n?d`<p class="small ${f?"red":"muted"}">
            ${f??`Will finish at ${j(Z,V)}, in ${J5(u??0)}`}
          </p>`:c}
      ${this._error?d`<p class="small red">${this._error}</p>`:c}
      <div class="row buttons">
        ${n&&!O?d`<button
              class="btn warm"
              ?disabled=${m||!!f}
              @click=${()=>this._start(t,f?null:u)}
            >
              ${h(s1,18)} ${u!==null&&!f?"Start with Delay End":"Start"}
            </button>`:c}
        ${l?d`<button class="btn" ?disabled=${m} @click=${()=>{this._send([X5("pause")])}}>
              ${h(G1,18)} Pause
            </button>`:c}
        ${A?d`<button class="btn warm" ?disabled=${m} @click=${()=>{this._send([X5("run")])}}>
              ${h(s1,18)} Resume
            </button>`:c}
        ${l||A||O?d`<button class="btn danger" ?disabled=${m} @click=${()=>this._stop()}>
              ${h(F1,18)} ${this._confirmStop?"Tap again to stop":O?"Cancel":"Stop"}
            </button>`:c}
        ${this._busy?d`<span class="small muted">Sending…</span>`:c}
      </div>
    `}static{this.styles=[W,q,F`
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
    `]}};U("hp-washer-controls",x0);var u6=7,IH=30*6e4,zH=4e3,h0=40,v6=2*Math.PI*h0,WH={dishwasher:g4,oven:J4,washer:U5,dryer:H9,fridge:b4,other:G4},UH=[[/cyan/,"#38e1ff","Cyan"],[/magenta/,"#ff7eb6","Magenta"],[/yellow/,"#f4e06d","Yellow"],[/black|photo/,"#c9dcef","Black"]],f0=class extends E{static{this.properties={hass:{attribute:!1},config:{attribute:!1},now:{attribute:!1},_energy:{state:!0},_energyError:{state:!0},_confirm:{state:!0}}}constructor(){super(),this.now=new Date,this._energyError=!1}connectedCallback(){super.connectedCallback(),this._loadEnergy(),this._timer=window.setInterval(()=>{this._loadEnergy()},IH)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer),window.clearTimeout(this._confirmTimer)}async _loadEnergy(){if(!this.hass)return;let t=C6(this.hass);if(t.length===0){this._energy=[];return}let V=new Date;V.setHours(0,0,0,0),V.setDate(V.getDate()-(u6-1));try{let r=await this.hass.callWS({type:"recorder/statistics_during_period",start_time:V.toISOString(),period:"day",statistic_ids:t,types:["change"],units:{energy:"kWh"}});this._energy=H6(r),this._energyError=!1}catch(r){console.warn("home-panel: energy statistics",r),this._energyError=!0}}_state(t){return t?this.hass.formatEntityState?.(t)??t.state:"\u2013"}_stop(t){if(this._confirm!==t.entity_id){this._confirm=t.entity_id,window.clearTimeout(this._confirmTimer),this._confirmTimer=window.setTimeout(()=>{this._confirm=void 0},zH);return}this._confirm=void 0,this.hass.callService("button","press",{},{entity_id:t.entity_id})}_toggle(t){this.hass.callService("homeassistant","toggle",{},{entity_id:t.entity_id})}_phase(t){return N(t.state)?q9(t)?"finished":Y9(t)?"running":"idle":"offline"}_status(t,V){return V==="offline"?"Offline":V==="finished"?"Programme finished":V==="running"&&N(t.job)?this._state(t.job):this._state(t.state)}_ring(t,V){let r=J9(t),M=V==="finished"?100:V==="running"?r??0:0,n=V==="finished"?h(u4,34):V==="running"&&r!==null?d`<span class="percent">${Math.round(r)}<small>%</small></span>`:h(WH[A0(t)],34);return d`<div class="ring ${V}">
      <svg class="dial" viewBox="0 0 100 100" aria-hidden="true">
        <circle class="track" cx="50" cy="50" r=${h0}></circle>
        <circle
          class="fill"
          cx="50"
          cy="50"
          r=${h0}
          stroke-dasharray=${v6}
          stroke-dashoffset=${v6*(1-M/100)}
        ></circle>
      </svg>
      <span class="centre">${n}</span>
    </div>`}_appliance(t){let V=this._phase(t),r=V==="running"?X9(t,this.now):null,M=this.hass.config.time_zone,n=[];V==="running"&&N(t.programme)&&n.push(["Programme",this._state(t.programme)]),t.door&&n.push(["Door",this._state(t.door)]),N(t.temperature)&&n.push(["Temperature",this._state(t.temperature)]),N(t.powerUse)&&n.push(["Using",this._state(t.powerUse)]),N(t.energy)&&n.push(["Energy to date",this._state(t.energy)]);let l=t.power?.state==="on",A=M6(this.hass,t.deviceId),m=V==="offline"?null:e6(this.hass,t.deviceId,A0(t)),u=m&&!(V==="running"&&m.kind==="dishwasher")?m:null,f=A||u!==null,Z={running:"Running",finished:"Finished",idle:"Idle",offline:"Offline"}[V],O={running:"warm",finished:"good",idle:"",offline:"bad"}[V];return d`<section class="panel appliance ${V} ${f?"wide":""}">
      <div class="status">
        <div class="summary">
          ${this._ring(t,V)}
          <div class="grow">
            <div class="row top">
              <h3 class="name">${t.name}</h3>
              <span class="spacer"></span>
              <span class="chip ${O}">${Z}</span>
            </div>
            <p class="state">${this._status(t,V)}</p>
            ${r?d`<p class="small amber">Finishes ${U9(r,this.now,M)} · ${j(r,M)}</p>`:V==="finished"?d`<p class="small green">Ready to empty</p>`:c}
          </div>
        </div>
        ${t.alerts.length?d`<div class="alerts">
              ${t.alerts.map(g=>d`<span class="chip bad">${h(E5,14)} ${D(g).replace(t.name,"").trim()}</span>`)}
            </div>`:c}
        ${n.length?d`<dl class="facts">
              ${n.map(([g,X])=>d`<div><dt class="label">${g}</dt><dd>${X}</dd></div>`)}
            </dl>`:c}
        <div class="row actions">
          ${t.power?d`<button
                class="btn ${l?"on":""}"
                ?disabled=${!N(t.power)}
                aria-pressed=${l?"true":"false"}
                @click=${()=>t.power&&this._toggle(t.power)}
              >
                ${h(q2,18)} ${l?"On":"Off"}
              </button>`:c}
          ${t.stop&&V==="running"?d`<button class="btn danger" @click=${()=>t.stop&&this._stop(t.stop)}>
                ${h(F1,18)} ${this._confirm===t.stop.entity_id?"Tap again to stop":"Stop programme"}
              </button>`:c}
          <span class="spacer"></span>
          ${t.state?d`<button
                class="btn round"
                aria-label="More details"
                @click=${()=>t.state&&i1(this,t.state.entity_id)}
              >
                ${h(O1,18)}
              </button>`:c}
        </div>
      </div>
      ${A?d`<div class="controls">
            <p class="label">Programme</p>
            <hp-washer-controls .hass=${this.hass} .deviceId=${t.deviceId}></hp-washer-controls>
          </div>`:u?d`<div class="controls">
              <p class="label">${V==="running"?"Adjust":"Controls"}</p>
              <hp-homeconnect-controls
                .hass=${this.hass}
                .appliance=${u}
                .running=${V==="running"}
              ></hp-homeconnect-controls>
            </div>`:c}
    </section>`}_energyCard(){let t=this._energy,V=this.hass.config.time_zone;return d`<section class="panel card energy">
      <div class="row">
        <span class="amber">${h(E4,22)}</span>
        <h2 class="heading">Energy</h2>
        <span class="spacer"></span>
        <span class="label">Last ${u6} days</span>
      </div>
      ${this._energyError?d`<p class="empty">Couldn't load energy history.</p>`:t?t.length===0?d`<p class="empty">No devices report energy use yet.</p>`:this._energyBody(t,V):d`<p class="empty">Loading…</p>`}
    </section>`}_energyBody(t,V){let r=t.reduce((f,Z)=>f+Z.total,0),M=t.find(f=>f.start.toDateString()===this.now.toDateString()),n=t.reduce((f,Z)=>Z.total>f.total?Z:f,t[0]),l=Math.max(.1,n.total),A=V6(t),m=f=>f.toLocaleDateString("en-GB",{weekday:"short",timeZone:V}),u=[["Total",r.toFixed(1),"kWh"],["Today",(M?.total??0).toFixed(1),"kWh"],["Daily average",(r/t.length).toFixed(1),"kWh"],["Busiest",m(n.start),`${n.total.toFixed(1)} kWh`]];return d`
      <div class="tiles">
        ${u.map(([f,Z,O])=>d`<div class="tile">
            <p class="label">${f}</p>
            <p><span class="figure">${Z}</span> <span class="muted small">${O}</span></p>
          </div>`)}
      </div>
      <div class="bars" role="img" aria-label="Energy use per day">
        ${t.map(f=>{let Z=f===M;return d`<div class="bar ${Z?"today":""}">
            <span class="value">${f.total>=.05?f.total.toFixed(1):""}</span>
            <div class="column"><div style="height:${Math.max(f.total/l*100,2)}%"></div></div>
            <span class="day">${Z?"Today":m(f.start)}</span>
          </div>`})}
      </div>
      <div class="list">
        ${A.map(([f,Z])=>{let O=this.hass.states[f],g=this.hass.entities[f]?.device_id,X=g?A1(this.hass,g):O?D(O):f,J1=r>0?Z/r*100:0;return d`<div class="share">
            <div class="row">
              <span class="grow ellipsis">${X}</span>
              <span class="muted small">${Math.round(J1)}%</span>
              <b>${Z.toFixed(2)} kWh</b>
            </div>
            <div class="meter warm"><div style="width:${J1}%"></div></div>
          </div>`})}
      </div>
      <p class="muted tiny">Only devices that measure their own use are counted.</p>
    `}_othersCard(){let t=Object.values(this.hass.states).filter(l=>l!==void 0&&l.entity_id.includes("_cartridge")),V=Object.values(this.hass.states).find(l=>l!==void 0&&k(l.entity_id)==="sensor"&&/officejet|printer|laserjet|envy|deskjet/.test(l.entity_id)&&y(l,"device_class")==="enum"),r=new Set(this.config.heater_entities),M=Object.values(this.hass.states).filter(l=>l!==void 0&&k(l.entity_id)==="switch"&&!r.has(l.entity_id)&&!this.hass.entities[l.entity_id]?.entity_category&&(y(l,"device_class")==="outlet"||l.entity_id.includes("plug")));if(t.length===0&&M.length===0)return c;let n=l=>{let A=UH.find(([m])=>m.test(l));return A?[A[1],A[2]]:["#c9dcef","Ink"]};return d`<section class="panel card others">
      <h2 class="heading">Other devices</h2>
      ${t.length?d`<div class="device">
            <div class="row">
              <span class="cyan">${h(K4,24)}</span>
              <span class="grow"><b>Printer</b></span>
              ${V?d`<span class="chip">${this._state(V)}</span>`:c}
            </div>
            <div class="inks">
              ${t.map(l=>{let A=Number.parseFloat(l.state),m=Number.isFinite(A),u=m&&A<=15,[f,Z]=n(l.entity_id);return d`<div class="ink" title=${D(l)}>
                  <span class="small">${Z}</span>
                  <div class="meter"><div style="width:${m?A:0}%;background:${f};box-shadow:0 0 8px ${f}"></div></div>
                  <span class="small ${u?"red":"muted"}">${m?`${A}%`:"\u2013"}</span>
                </div>`})}
            </div>
          </div>`:c}
      ${M.map(l=>{let A=l.state==="on";return d`<div class="device row">
          <span class=${A?"cyan":"muted"}>${h(Q4,24)}</span>
          <span class="grow ellipsis">${D(l)}</span>
          <button
            class="btn ${A?"on":""}"
            ?disabled=${!N(l)}
            aria-pressed=${A?"true":"false"}
            @click=${()=>this._toggle(l)}
          >
            ${h(q2,16)} ${N(l)?A?"On":"Off":"Offline"}
          </button>
        </div>`})}
    </section>`}render(){let t={running:0,finished:1,idle:2,offline:3},V=j9(this.hass).sort((r,M)=>t[this._phase(r)]-t[this._phase(M)]||r.name.localeCompare(M.name));return d`
      ${V.length?d`<div class="appliances">${V.map(r=>this._appliance(r))}</div>`:d`<section class="panel empty-card">
            No connected appliances found. Appliances appear here when their integration reports an operation state
            (Home Connect, SmartThings and similar).
          </section>`}
      <div class="lower">${this._energyCard()} ${this._othersCard()}</div>
    `}static{this.styles=[W,q,F`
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
    `]}};U("hp-appliances-view",f0);function C3(a,t){return a.toLocaleDateString("en-CA",{timeZone:t})}function x6(a){if(a.dateTime)return new Date(a.dateTime);if(a.date){let[t,V,r]=a.date.split("-").map(Number);if(t&&V&&r)return new Date(t,V-1,r)}return null}function Z6(a,t){let V=x6(t.start),r=x6(t.end);return!V||!r?null:{calendar:a,summary:t.summary||"Busy",location:t.location||null,start:V,end:r,allDay:t.start.dateTime===void 0}}function S6(a,t,V,r){let M=new Map,n=new Date(t);n.setHours(0,0,0,0);for(let l=0;l<V;l+=1){let A=new Date(n);A.setDate(n.getDate()+l);let m=C3(A,r);M.set(m,{key:m,date:A,events:[]})}for(let l of a){if(l.end<=t)continue;let A=new Date(Math.max(l.start.getTime(),n.getTime())),m=new Date(l.end.getTime()-1);for(let u=0;A<=m&&u<V;u+=1)M.get(C3(A,r))?.events.push(l),A.setDate(A.getDate()+1),A.setHours(0,0,0,0)}for(let l of M.values())l.events.sort((A,m)=>Number(m.allDay)-Number(A.allDay)||A.start.getTime()-m.start.getTime());return[...M.values()]}function s5(a){let t=V=>String(V).padStart(2,"0");return`${a.getFullYear()}-${t(a.getMonth()+1)}-${t(a.getDate())}`}function j1(a,t){return a.getFullYear()===t.getFullYear()&&a.getMonth()===t.getMonth()&&a.getDate()===t.getDate()}function g6(a,t){let r=(new Date(a,t,1).getDay()+6)%7;return Array.from({length:42},(M,n)=>new Date(a,t,1-r+n))}var h6=/^\d{4}-\d{2}-\d{2}$/,f6=/^\d{2}:\d{2}$/;function GH(a){let[t,V,r]=a.split("-").map(Number);return s5(new Date(t??0,(V??1)-1,(r??1)+1))}function _6(a){let t=a.summary.trim();if(!t)return{ok:!1,error:"Give the event a title"};if(!a.calendar)return{ok:!1,error:"Pick a calendar"};let V=a.endDate||a.startDate;if(!h6.test(a.startDate)||!h6.test(V))return{ok:!1,error:"Pick a date"};let r={summary:t};if(a.allDay){if(V<a.startDate)return{ok:!1,error:"The end date is before the start"};r.start_date=a.startDate,r.end_date=GH(V)}else{if(!f6.test(a.startTime)||!f6.test(a.endTime))return{ok:!1,error:"Pick a start and end time"};let M=`${a.startDate} ${a.startTime}:00`,n=`${V} ${a.endTime}:00`;if(n<=M)return{ok:!1,error:"The event must end after it starts"};r.start_date_time=M,r.end_date_time=n}return a.location.trim()&&(r.location=a.location.trim()),a.description.trim()&&(r.description=a.description.trim()),{ok:!0,entityId:a.calendar,data:r}}function y6(a,t){let V=j1(a,t)?Math.min(t.getHours()+1,23):9,r=M=>String(M).padStart(2,"0");return{start:`${r(V)}:00`,end:V===23?"23:59":`${r(V+1)}:00`}}var QH=15*6e4,Z0=["#38e1ff","#ffb547","#b78cff","#3df5a0","#ff7eb6","#f4f1a6"],KH=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],b6=3,jH=60,qH=1,S0=class extends E{constructor(){super();this._key="";this._request=0;this.now=new Date;let V=new Date;V.setHours(0,0,0,0),this._selected=V,this._month=new Date(V.getFullYear(),V.getMonth(),1),this._failed=[],this._saving=!1}static{this.properties={hass:{attribute:!1},config:{attribute:!1},now:{attribute:!1},_month:{state:!0},_selected:{state:!0},_events:{state:!0},_failed:{state:!0},_form:{state:!0},_formError:{state:!0},_saving:{state:!0}}}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>{this._load()},QH)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer)}willUpdate(V){if(!V.has("config")&&!V.has("hass")&&!V.has("_month"))return;let r=`${this.config.calendar_entities.join(",")}|${s5(this._month)}`;this.hass&&r!==this._key&&(this._key=r,this._load())}_grid(){return g6(this._month.getFullYear(),this._month.getMonth())}async _load(){let V=this.config.calendar_entities;if(V.length===0){this._events=[];return}let r=this._grid(),M=r[0],n=new Date(r[r.length-1]);n.setDate(n.getDate()+1);let l=`start=${encodeURIComponent(M.toISOString())}&end=${encodeURIComponent(n.toISOString())}`,A=++this._request,m=[],u=await Promise.all(V.map(async f=>{try{return(await this.hass.callApi("GET",`calendars/${f}?${l}`)).map(O=>Z6(f,O)).filter(O=>O!==null)}catch(Z){return console.warn(`home-panel: calendar ${f}`,Z),m.push(f),[]}}));A===this._request&&(this._events=u.flat(),this._failed=m)}_colour(V){let r=this.config.calendar_entities.indexOf(V);return Z0[(r<0?0:r)%Z0.length]??Z0[0]}_calendarName(V){let r=this.hass.states[V];return r?D(r):V}_writable(){return this.config.calendar_entities.filter(V=>{let r=this.hass.states[V]?.attributes.supported_features;return typeof r=="number"&&(r&qH)!==0})}_showMonth(V,r){let M=new Date(V,r,1);M.getTime()!==this._month.getTime()&&(this._month=M,this._events=void 0)}_shift(V){this._showMonth(this._month.getFullYear(),this._month.getMonth()+V)}_today(){let V=new Date;V.setHours(0,0,0,0),this._select(V)}_select(V){this._selected=V,this._showMonth(V.getFullYear(),V.getMonth())}_openForm(V){let r=this._writable(),M=y6(V,new Date);this._formError=void 0,this._form={calendar:r[0]??"",summary:"",allDay:!1,startDate:s5(V),startTime:M.start,endDate:s5(V),endTime:M.end,location:"",description:""}}_edit(V){if(!this._form)return;let r={...this._form,...V};V.startDate&&r.endDate<V.startDate&&(r.endDate=V.startDate),this._form=r}async _save(){if(!this._form||this._saving)return;let V=_6(this._form);if(!V.ok){this._formError=V.error;return}this._saving=!0,this._formError=void 0;try{await this.hass.callService("calendar","create_event",V.data,{entity_id:V.entityId});let[r=0,M=1,n=1]=this._form.startDate.split("-").map(Number);this._form=void 0,this._select(new Date(r,M-1,n)),await this._load()}catch(r){let M=r&&typeof r=="object"&&"message"in r?String(r.message):"";this._formError=M||"The calendar refused that event"}finally{this._saving=!1}}_touchStart(V){this._touchX=V.touches[0]?.clientX}_touchEnd(V){let r=this._touchX,M=V.changedTouches[0]?.clientX;this._touchX=void 0,!(r===void 0||M===void 0)&&Math.abs(M-r)>=jH&&this._shift(M<r?1:-1)}_setup(){return d`<section class="panel empty-card">
      <p class="row"><span class="cyan">${h(Q2,26)}</span><b>Connect your iCloud calendar</b></p>
      <ol>
        <li>Create an app-specific password at account.apple.com → Sign-In and Security → App-Specific Passwords.</li>
        <li>In Home Assistant go to Settings → Devices & services → Add integration → <b>CalDAV</b>.</li>
        <li>Use the URL <b>https://caldav.icloud.com</b>, your Apple ID and the app-specific password.</li>
        <li>Open Home Panel's settings (Configure → Entities) and pick the calendars to show.</li>
      </ol>
    </section>`}_time(V,r){let M=this.hass.config.time_zone;if(V.allDay)return"All day";let n=j1(V.start,r),l=j1(new Date(V.end.getTime()-1),r);return n&&l?`${j(V.start,M)} \u2013 ${j(V.end,M)}`:n?`From ${j(V.start,M)}`:l?`Until ${j(V.end,M)}`:"All day"}_cell(V,r){let M=this.hass.config.time_zone,n=V.getMonth()!==this._month.getMonth(),l=j1(V,this.now),A=j1(V,this._selected),m=r.length-b6,u=V.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"});return d`<button
      class="cell ${n?"outside":""} ${l?"today":""} ${A?"selected":""}"
      aria-label="${u}, ${r.length} ${r.length===1?"event":"events"}"
      aria-pressed=${A?"true":"false"}
      @click=${()=>this._select(V)}
      @dblclick=${()=>this._writable().length&&this._openForm(V)}
    >
      <span class="date">${V.getDate()}</span>
      <span class="pills">
        ${r.slice(0,b6).map(f=>d`<span class="pill ${f.allDay?"allday":""}" style="--c:${this._colour(f.calendar)}">
            ${f.allDay||!j1(f.start,V)?c:d`<span class="pill-time">${j(f.start,M)}</span>`}
            <span class="ellipsis">${f.summary}</span>
          </span>`)}
        ${m>0?d`<span class="more">+${m} more</span>`:c}
      </span>
    </button>`}_dayPanel(V){let r=this._writable(),M=l=>!l.allDay&&l.end<this.now,n=j1(this._selected,this.now)?"Today":this._selected.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"});return d`<section class="panel card day-panel">
      <div class="row">
        <h3 class="heading">${n}</h3>
        <span class="spacer"></span>
        ${r.length?d`<button class="btn round" aria-label="Add an event on this day" @click=${()=>this._openForm(this._selected)}>
              ${h(R1,20)}
            </button>`:c}
      </div>
      ${this._events?V.length===0?d`<p class="empty">Nothing planned.</p>`:d`<div class="list">
              ${V.map(l=>d`<div class="event ${M(l)?"past":""}" style="--c:${this._colour(l.calendar)}">
                  <span class="time small">${this._time(l,this._selected)}</span>
                  <div class="grow">
                    <p class="title">${l.summary}</p>
                    ${l.location?d`<p class="muted tiny where">${h(F4,13)} <span>${l.location}</span></p>`:c}
                    ${this.config.calendar_entities.length>1?d`<p class="tiny" style="color:var(--c)">${this._calendarName(l.calendar)}</p>`:c}
                  </div>
                </div>`)}
            </div>`:d`<p class="empty">Loading…</p>`}
    </section>`}_dialog(V){let r=this._writable(),M=l=>l.target.value,n=()=>{this._form=void 0};return d`<div class="backdrop" @click=${l=>l.target===l.currentTarget&&n()}>
      <form
        class="panel dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="new-event"
        @submit=${l=>{l.preventDefault(),this._save()}}
        @keydown=${l=>l.key==="Escape"&&n()}
      >
        <div class="row">
          <h2 class="heading" id="new-event">New event</h2>
          <span class="spacer"></span>
          <button type="button" class="btn round" aria-label="Close" @click=${n}>${h(Z4,18)}</button>
        </div>
        <label class="field">
          <span class="label">Title</span>
          <input type="text" autofocus .value=${V.summary} @input=${l=>this._edit({summary:M(l)})} />
        </label>
        ${r.length>1?d`<label class="field">
              <span class="label">Calendar</span>
              <select @change=${l=>this._edit({calendar:M(l)})}>
                ${r.map(l=>d`<option value=${l} ?selected=${l===V.calendar}>${this._calendarName(l)}</option>`)}
              </select>
            </label>`:c}
        <label class="toggle">
          <input type="checkbox" .checked=${V.allDay} @change=${l=>this._edit({allDay:l.target.checked})} />
          <span>All day</span>
        </label>
        <div class="pair">
          <label class="field">
            <span class="label">Starts</span>
            <input type="date" .value=${V.startDate} @change=${l=>this._edit({startDate:M(l)})} />
          </label>
          ${V.allDay?c:d`<label class="field">
                <span class="label">At</span>
                <input type="time" step="300" .value=${V.startTime} @change=${l=>this._edit({startTime:M(l)})} />
              </label>`}
        </div>
        <div class="pair">
          <label class="field">
            <span class="label">Ends</span>
            <input type="date" .value=${V.endDate} min=${V.startDate} @change=${l=>this._edit({endDate:M(l)})} />
          </label>
          ${V.allDay?c:d`<label class="field">
                <span class="label">At</span>
                <input type="time" step="300" .value=${V.endTime} @change=${l=>this._edit({endTime:M(l)})} />
              </label>`}
        </div>
        <label class="field">
          <span class="label">Location</span>
          <input type="text" .value=${V.location} @input=${l=>this._edit({location:M(l)})} />
        </label>
        <label class="field">
          <span class="label">Notes</span>
          <textarea rows="3" .value=${V.description} @input=${l=>this._edit({description:M(l)})}></textarea>
        </label>
        ${this._formError?d`<p class="small red">${this._formError}</p>`:c}
        <div class="row">
          <span class="spacer"></span>
          <button type="button" class="btn" @click=${n}>Cancel</button>
          <button type="submit" class="btn on" ?disabled=${this._saving}>${this._saving?"Saving\u2026":"Add event"}</button>
        </div>
      </form>
    </div>`}render(){if(this.config.calendar_entities.length===0)return this._setup();let V=this.hass.config.time_zone,r=this._grid(),M=this._events?S6(this._events,r[0],r.length,V):[],n=new Map(M.map(u=>[u.key,u.events])),l=u=>n.get(C3(u,V))??[],A=this._month.toLocaleDateString("en-GB",{month:"long",year:"numeric"}),m=this._writable();return d`
      <section class="panel card header">
        <div class="row">
          <span class="cyan">${h(Q2,26)}</span>
          <h2 class="heading month">${A}</h2>
          <div class="nav">
            <button class="btn round" aria-label="Previous month" @click=${()=>this._shift(-1)}>${h(h4,20)}</button>
            <button class="btn" @click=${()=>this._today()}>Today</button>
            <button class="btn round" aria-label="Next month" @click=${()=>this._shift(1)}>${h(D5,20)}</button>
          </div>
          <span class="spacer"></span>
          ${this.config.calendar_entities.map(u=>d`<span class="chip" style="color:${this._colour(u)};border-color:${this._colour(u)}">${this._calendarName(u)}</span>`)}
          ${m.length?d`<button class="btn on" @click=${()=>this._openForm(this._selected)}>${h(R1,18)} Add event</button>`:c}
        </div>
        ${this._failed.length?d`<p class="small amber">Couldn't load ${this._failed.map(u=>this._calendarName(u)).join(", ")}.</p>`:c}
      </section>
      <div class="layout">
        <section
          class="panel month-card ${this._events?"":"loading"}"
          @touchstart=${u=>this._touchStart(u)}
          @touchend=${u=>this._touchEnd(u)}
        >
          <div class="weekdays">${KH.map(u=>d`<span class="label">${u}</span>`)}</div>
          <div class="cells">${r.map(u=>this._cell(u,l(u)))}</div>
        </section>
        ${this._dayPanel(l(this._selected))}
      </div>
      ${this._form?this._dialog(this._form):c}
    `}static{this.styles=[W,q,F`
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
    `]}};U("hp-calendar-view",S0);var YH=new Set(["cleaning","paused","returning","docked","idle","error"]),JH={cleaning:"Cleaning",paused:"Paused",returning:"Heading home",docked:"On the dock",idle:"Stopped",error:"Needs help",offline:"Offline"};function O6(a){return JH[a]}function XH(a){return N(a)?YH.has(a.state)?a.state:"idle":"offline"}function CV(a,t){let V=y2(D(a),t);return V.replace(/^clean\s+/i,"").trim()||V}function g0(a){return a?.state==="on"}function b2(a,t,V){return a.find(r=>k(r.entity_id)===t&&r.entity_id.endsWith(V))}function HV(a,t){let V=a.entities[t.entity_id]?.device_id,r=V?p1(a,V):[],M=V?A1(a,V):D(t),n=y(t,"error_text"),l=y(t,"error_code"),A=r.find(Z=>k(Z.entity_id)==="sensor"&&y(Z,"device_class")==="battery"),m=y(t,"battery_level")??(N(A)?Number(A.state):void 0),u=b2(r,"sensor","_wifi_signal")??b2(r,"sensor","_rssi"),f=r.filter(Z=>k(Z.entity_id)==="button"&&/_clean_/.test(Z.entity_id)).map(Z=>({name:CV(Z,M),button:Z.entity_id})).sort((Z,O)=>Z.name.localeCompare(O.name));return{entity:t,name:M,activity:XH(t),battery:Number.isFinite(m)?m:void 0,charging:y(t,"is_charging")??g0(b2(r,"binary_sensor","_charging")),emptyingBin:y(t,"is_evacuating")??g0(b2(r,"binary_sensor","_emptying_bin")),error:l&&n&&n!=="No error"?n:void 0,warning:g0(b2(r,"binary_sensor","_warning")),fanSpeed:y(t,"fan_speed"),fanSpeeds:y(t,"fan_speed_list")??[],cleanMode:b2(r,"select","_clean_mode"),rooms:f,floorPlan:r.find(Z=>k(Z.entity_id)==="image"),wifi:N(u)?Number(u.state):void 0}}function w6(a){return Object.values(a.states).filter(t=>t!==void 0&&k(t.entity_id)==="vacuum").sort((t,V)=>t.entity_id.localeCompare(V.entity_id)).map(t=>HV(a,t))}function k6(a){return a>=-55?"Strong":a>=-67?"Good":a>=-75?"Fair":"Weak"}var VV={eco:"Eco",normal:"Normal",max:"Max"};function eV(a){return VV[a]??a.charAt(0).toUpperCase()+a.slice(1)}var _0=class extends E{static{this.properties={hass:{attribute:!1},_sent:{state:!0}}}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._sentTimer)}_vacuum(t,V,r={}){this.hass.callService("vacuum",V,r,{entity_id:t.entity.entity_id})}_room(t){this.hass.callService("button","press",{},{entity_id:t}),this._sent=t,window.clearTimeout(this._sentTimer),this._sentTimer=window.setTimeout(()=>{this._sent=void 0},4e3)}_controls(t){let V=t.activity!=="offline",r=t.activity==="cleaning"||t.activity==="returning",M=t.activity==="paused";return d`<div class="controls">
      ${r?d`<button class="btn warm" @click=${()=>this._vacuum(t,"pause")}>${h(G1,20)} Pause</button>`:d`<button class="btn on" ?disabled=${!V} @click=${()=>this._vacuum(t,"start")}>
            ${h(s1,20)} ${M?"Resume":"Clean everywhere"}
          </button>`}
      ${r||M?d`<button class="btn" @click=${()=>this._vacuum(t,"stop")}>${h(F1,20)} Stop</button>`:c}
      <button
        class="btn"
        ?disabled=${!V||t.activity==="docked"||t.activity==="returning"}
        @click=${()=>this._vacuum(t,"return_to_base")}
      >
        ${h(k4,20)} Dock
      </button>
      <button class="btn" ?disabled=${!V} @click=${()=>this._vacuum(t,"locate")}>
        ${h(D4,20)} Find
      </button>
    </div>`}_settings(t){let V=t.activity!=="offline",r=t.cleanMode,M=r?y(r,"options")??[]:[];return d`
      ${t.fanSpeeds.length?d`<div class="setting">
            <p class="label">Suction</p>
            <div class="chips">
              ${t.fanSpeeds.map(n=>d`<button
                  class="chip ${n===t.fanSpeed?"on":""}"
                  aria-pressed=${n===t.fanSpeed?"true":"false"}
                  ?disabled=${!V}
                  @click=${()=>this._vacuum(t,"set_fan_speed",{fan_speed:n})}
                >
                  ${eV(n)}
                </button>`)}
            </div>
          </div>`:c}
      ${r&&M.length?d`<div class="setting">
            <p class="label">Room cleans</p>
            <div class="chips">
              ${M.map(n=>d`<button
                  class="chip ${n===r.state?"on":""}"
                  aria-pressed=${n===r.state?"true":"false"}
                  ?disabled=${!N(r)}
                  @click=${()=>{this.hass.callService("select","select_option",{option:n},{entity_id:r.entity_id})}}
                >
                  ${n==="Matrix"?"Matrix (two passes)":n==="Normal"?"Single pass":n}
                </button>`)}
            </div>
          </div>`:c}
    `}_status(t){let V=t.battery,r=V!==void 0&&V<=20;return d`<section class="panel card main ${t.activity}">
      <div class="row">
        <h2 class="heading">${t.name}</h2>
        <span class="spacer"></span>
        <button class="btn round" aria-label="More options" @click=${()=>i1(this,t.entity.entity_id)}>
          ${h(O1,18)}
        </button>
      </div>
      <div class="hero">
        <span class="robot">${h(Y2,64)}</span>
        <div>
          <p class="display state">${O6(t.activity)}</p>
          <p class="muted small">
            ${t.emptyingBin?"Emptying its bin":t.charging?"Charging":t.activity==="docked"?"Ready to go":""}
          </p>
        </div>
      </div>
      ${t.error?d`<p class="chip bad alert">${h(G2,16)} ${t.error}</p>`:t.warning?d`<p class="chip warm alert">${h(G2,16)} Check the vacuum in the Shark app</p>`:c}
      <div class="facts">
        <div class="tile">
          <p class="label">${h(t.charging?c4:x2,14)} Battery</p>
          <p class="stat">${V!==void 0?`${V}%`:"\u2013"}</p>
          ${V!==void 0?d`<div class="meter ${r?"bad":""}"><div style="width:${Math.max(0,Math.min(100,V))}%"></div></div>`:c}
        </div>
        <div class="tile">
          <p class="label">${h(m9,14)} Wi-Fi</p>
          <p class="stat">${t.wifi!==void 0?k6(t.wifi):"\u2013"}</p>
          ${t.wifi!==void 0?d`<p class="muted tiny">${t.wifi} dBm</p>`:c}
        </div>
        <div class="tile">
          <p class="label">${h(C9,14)} Bin</p>
          <p class="stat">${t.emptyingBin?"Emptying":"OK"}</p>
        </div>
      </div>
      ${this._controls(t)} ${this._settings(t)}
    </section>`}_rooms(t){let V=t.activity!=="offline";return d`<section class="panel card">
      <div class="row"><h2 class="heading">Rooms</h2></div>
      ${t.rooms.length===0?d`<p class="empty">No rooms yet. Draw them on the map in the SharkClean app.</p>`:d`<div class="rooms">
            ${t.rooms.map(r=>d`<button class="room" ?disabled=${!V} @click=${()=>this._room(r.button)}>
                <b>${r.name}</b>
                <span class="muted tiny">${this._sent===r.button?"Sent":"Tap to clean"}</span>
              </button>`)}
          </div>`}
      ${t.rooms.length===1?d`<p class="muted tiny">The map is one big room. Split it in the SharkClean app to clean rooms on their own.</p>`:c}
    </section>`}_plan(t){let V=t.floorPlan,r=V?y(V,"entity_picture"):void 0;return!V||!r||!N(V)?c:d`<section class="panel card">
      <div class="row"><h2 class="heading">Floor plan</h2></div>
      <button class="plan" aria-label="Open the floor plan" @click=${()=>i1(this,V.entity_id)}>
        <img src=${this.hass.hassUrl(r)} alt=${`${t.name} floor plan`} />
      </button>
    </section>`}render(){let t=w6(this.hass);return t.length===0?d`<section class="panel card empty-card">
        ${h(Y2,40)}
        <p>No robot vacuums yet.</p>
        <p class="muted small">Add your vacuum's integration to Home Assistant and it will show up here.</p>
      </section>`:d`${t.map(V=>d`<div class="columns">
        ${this._status(V)}
        <div class="stack">${this._rooms(V)} ${this._plan(V)}</div>
      </div>`)}`}static{this.styles=[W,q,F`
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
    `]}};U("hp-cleaning-view",_0);function P6(a){let t=[];for(let V of a){let r=Number.parseFloat(V.s);Number.isFinite(r)&&t.push({time:V.lu*1e3,value:r})}return t}function T6(a,t,V){let r=[...a].sort((A,m)=>A.time-m.time),M=[],n=0,l=null;for(let A=0;A<V;A+=1){let m=t+A*36e5,u=m+36e5;for(;n<r.length&&(r[n]?.time??1/0)<m;)l=r[n]?.value??l,n+=1;let f=[];for(;n<r.length&&(r[n]?.time??1/0)<u;){let Z=r[n]?.value;Z!==void 0&&f.push(Z),n+=1}f.length>0?(M.push(f.reduce((Z,O)=>Z+O,0)/f.length),l=f[f.length-1]??l):M.push(l)}return M}function y0(a,t=.5){let V=a.flat().filter(n=>n!==null);if(V.length===0)return null;let r=Math.floor(Math.min(...V)-t),M=Math.ceil(Math.max(...V)+t);return[r,M===r?r+1:M]}function H3(a,t,V,[r,M]){let n=a.length>1?t/(a.length-1):0,l="",A=!1;return a.forEach((m,u)=>{if(m===null){A=!1;return}let f=u*n,Z=V-(m-r)/(M-r)*V;l+=`${A?"L":"M"}${f.toFixed(1)},${Z.toFixed(1)} `,A=!0}),l.trim()}function B6(a,t,V){if(!a)return"";let r=a.slice(1,a.indexOf(","));return`${a} L${t},${V} L${r},${V} Z`}function b0(a){for(let t=a.length-1;t>=0;t-=1){let V=a[t];if(V!=null)return V}return null}function V3(a){if(!a)return null;let t=Number.parseFloat(a.state);return Number.isFinite(t)?t:null}function e3(a){return Array.isArray(a.attributes.entity_id)}function d5(a,t){let V=a.entities[t];return V?V.area_id?V.area_id:V.device_id?a.devices[V.device_id]?.area_id??null:null:null}function L3(a){let t=new Map;for(let r of Object.keys(a.states)){if(!r.startsWith("light."))continue;let M=a.entities[r];if(!M||M.hidden||M.entity_category)continue;let n=d5(a,r);n&&t.set(n,[...t.get(n)??[],r])}let V=[];for(let r of Object.values(a.areas)){if(!r)continue;let M=(t.get(r.area_id)??[]).sort(),n=r.temperature_entity_id?V3(a.states[r.temperature_entity_id]):null,l=r.humidity_entity_id?V3(a.states[r.humidity_entity_id]):null;if(M.length===0&&r.temperature_entity_id==null)continue;let A=r.floor_id?a.floors[r.floor_id]:void 0,m=M.filter(u=>{let f=a.states[u];return f?.state==="on"&&!e3(f)}).length;V.push({id:r.area_id,name:r.name,floor:A?.name??null,floorLevel:A?.level??Number.MAX_SAFE_INTEGER,temperature:n,humidity:l,lights:M,lightsOn:m})}return V.sort((r,M)=>r.floorLevel-M.floorLevel||r.name.localeCompare(M.name))}function O0(a){return Object.values(a.states).filter(t=>t!==void 0&&t.entity_id.startsWith("light.")&&t.state==="on"&&!e3(t)).length}function w0(a,t){return t.lights.some(V=>a.states[V]?.state==="on")}function q1(a){let t=a.filter(V=>V!==null);return t.length===0?null:t.reduce((V,r)=>V+r,0)/t.length}function O2(a){if(!a)return!1;if(a.entity_id.startsWith("climate.")){if(a.state==="off"||a.state==="unavailable")return!1;let t=a.attributes.hvac_action;return typeof t=="string"?t==="heating":a.state==="heat"}return a.state==="on"}var $6=24,LV=10*6e4,E6=["#ffb547","#38e1ff","#b78cff","#3df5a0","#ff7eb6","#f4f1a6"],I1=600,l5=150,t3=60,k0=class extends E{constructor(){super();this._key="";this.lines=[],this.outdoor=null,this._indoor=[],this._outside=[],this._start=0,this._error=!1}static{this.properties={hass:{attribute:!1},lines:{attribute:!1},outdoor:{attribute:!1},_indoor:{state:!0},_outside:{state:!0},_start:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>{this._load()},LV)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer)}willUpdate(V){if(!V.has("lines")&&!V.has("outdoor")&&!V.has("hass"))return;let r=[...this.lines.map(M=>M.entityId),this.outdoor].join(",");this.hass&&r!==this._key&&(this._key=r,this._load())}async _load(){let V=this.hass;if(!V)return;let r=this.lines.map(l=>l.entityId);if(this.outdoor&&r.push(this.outdoor),r.length===0)return;let M=new Date;M.setMinutes(0,0,0),M.setHours(M.getHours()+1);let n=new Date(M.getTime()-$6*36e5);try{let l=await V.callWS({type:"history/history_during_period",start_time:n.toISOString(),end_time:new Date().toISOString(),entity_ids:r,minimal_response:!0,no_attributes:!0,significant_changes_only:!1}),A=m=>T6(P6(l[m]??[]),n.getTime(),$6);this._indoor=this.lines.map((m,u)=>({...m,colour:E6[u%E6.length]??"#38e1ff",series:A(m.entityId)})),this._outside=this.outdoor?A(this.outdoor):[],this._start=n.getTime(),this._error=!1}catch(l){this._error=!0,console.warn("home-panel: history",l)}}_hourLabels(){if(!this._start)return[];let V=this.hass?.config.time_zone;return[0,6,12,18].map(r=>new Date(this._start+r*36e5).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:V}))}_gap(){let V=q1(this._indoor.map(n=>b0(n.series))),r=b0(this._outside);if(V===null||r===null)return null;let M=V-r;return`Indoors is ${Math.abs(M).toFixed(1)}\xB0 ${M>=0?"warmer":"cooler"} than outside`}render(){if(this._error)return d`<p class="empty">Temperature history is unavailable.</p>`;let V=y0(this._indoor.map(n=>n.series),.3),r=y0([this._outside],.3),M=this._gap();return d`
      <div class="legend">
        ${this._indoor.map(n=>d`<span><i style="background:${n.colour}"></i>${n.name}</span>`)}
        ${this.outdoor?d`<span><i class="dashed"></i>Outside</span>`:c}
      </div>
      ${V?d`<p class="scale">Indoor · ${V[0]}–${V[1]} °C</p>
            <svg
              viewBox="0 0 ${I1} ${l5}"
              preserveAspectRatio="none"
              class="indoor"
              role="img"
              aria-label="Indoor temperatures over the last 24 hours"
            >
              <g class="grid">
                <path d="M0 ${l5/4}H${I1}M0 ${l5/2}H${I1}M0 ${l5*3/4}H${I1}"></path>
              </g>
              ${this._indoor.map((n,l)=>i5`<path
                  d=${H3(n.series,I1,l5,V)}
                  fill="none"
                  stroke=${n.colour}
                  stroke-width=${l===0?2.4:2}
                  vector-effect="non-scaling-stroke"
                  class=${l===0?"lead":""}
                ></path>`)}
            </svg>`:d`<p class="empty">Waiting for temperature readings…</p>`}
      ${this.outdoor?d`<div class="scale row">
              <span>Outside${r?` \xB7 ${r[0]}\u2013${r[1]} \xB0C`:""}</span>
              <span class="spacer"></span>
              ${M?d`<span>${M}</span>`:c}
            </div>
            ${r?d`<svg
                  viewBox="0 0 ${I1} ${t3}"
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
                    d=${B6(H3(this._outside,I1,t3,r),I1,t3)}
                    fill="url(#outside-fill)"
                  ></path>
                  <path
                    d=${H3(this._outside,I1,t3,r)}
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
    `}static{this.styles=[W,F`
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
    `]}};U("hp-temperature-chart",k0);function R6(a,t,V){if(!t)return"failed";let r=a.target===void 0||Math.abs(Number(t.attributes.temperature)-a.target)<.01,M=a.mode===void 0||t.state===a.mode;return r&&M?"done":V-a.since>9e4?"failed":"waiting"}function F6(a,t,V,r){return Math.min(r,Math.max(V,Math.round((a+t)*10)/10))}var tV=900;function rV(a){return a===null?{label:"No sensor",tone:""}:a<16?{label:"Cold",tone:"cold"}:a<18?{label:"Chilly",tone:"cold"}:a<23?{label:"Comfortable",tone:"good"}:a<25?{label:"Warm",tone:"warm"}:{label:"Hot",tone:"hot"}}function iV(a){return a===null?"":a<35?"Dry":a>60?"Humid":"Good"}var P0=class extends E{constructor(){super();this._sendTimers=new Map;this._failedTimers=new Map;this.now=new Date,this._pending={},this._failed=new Set}static{this.properties={hass:{attribute:!1},config:{attribute:!1},now:{attribute:!1},_pending:{state:!0},_failed:{state:!0}}}disconnectedCallback(){super.disconnectedCallback();for(let V of this._sendTimers.values())window.clearTimeout(V);for(let V of this._failedTimers.values())window.clearTimeout(V)}willUpdate(V){if(!V.has("hass")&&!V.has("now"))return;let r=Date.now(),M;for(let[n,l]of Object.entries(this._pending)){if(this._sendTimers.has(n))continue;let A=R6(l,this.hass.states[n],r);A!=="waiting"&&(M??={...this._pending},delete M[n],A==="failed"&&this._markFailed(n))}M&&(this._pending=M)}_markFailed(V){this._failed=new Set(this._failed).add(V),window.clearTimeout(this._failedTimers.get(V)),this._failedTimers.set(V,window.setTimeout(()=>{let r=new Set(this._failed);r.delete(V),this._failed=r},15e3))}_remember(V,r){let M=new Set(this._failed);M.delete(V),this._failed=M,this._pending={...this._pending,[V]:{...this._pending[V],...r,since:Date.now()}}}_shownTarget(V){return this._pending[V.entity_id]?.target??y(V,"temperature")}_heaters(){let V=new Set(this.config.heater_entities);for(let r of Object.keys(this.hass.states))k(r)==="climate"&&V.add(r);return[...V].map(r=>this.hass.states[r]).filter(r=>r!==void 0)}_setTarget(V,r){let M=this._shownTarget(V);if(M===void 0)return;let n=V.entity_id,l=y(V,"min_temp")??5,A=y(V,"max_temp")??35,m=F6(M,r,l,A);this._remember(n,{target:m}),window.clearTimeout(this._sendTimers.get(n)),this._sendTimers.set(n,window.setTimeout(()=>{this._sendTimers.delete(n),this._pending={...this._pending,[n]:{...this._pending[n],target:m,since:Date.now()}},this.hass.callService("climate","set_temperature",{temperature:m},{entity_id:n}).catch(()=>this._giveUp(n))},tV))}_giveUp(V){let r={...this._pending};delete r[V],this._pending=r,this._markFailed(V)}_togglePower(V){if(k(V.entity_id)!=="climate"){this.hass.callService("homeassistant","toggle",{},{entity_id:V.entity_id});return}let r=y(V,"hvac_modes")??[],n=(this._pending[V.entity_id]?.mode??V.state)==="off"?r.find(l=>l==="heat")??r.find(l=>l!=="off"):"off";n&&(this._remember(V.entity_id,{mode:n}),this.hass.callService("climate","set_hvac_mode",{hvac_mode:n},{entity_id:V.entity_id}).catch(()=>this._giveUp(V.entity_id)))}_autoOff(V){let r=this.hass.entities[V.entity_id]?.device_id;if(!r)return null;let M=p1(this.hass,r),n=M.find(m=>m.entity_id.endsWith("_auto_off_at"));if(N(n)){let m=new Date(n.state);if(Number.isFinite(m.getTime())&&m>this.now)return`Turns off at ${j(m,this.hass.config.time_zone)}`}let l=M.find(m=>m.entity_id.endsWith("_auto_off_enabled")),A=M.find(m=>m.entity_id.endsWith("_turn_off_in"));return l?.state==="on"&&N(A)?`Auto-off after ${A.state} min`:null}_summary(V,r){let M=q1(V.map(m=>m.temperature)),n=q1(V.map(m=>m.humidity)),l=this.config.outdoor_temperature_entity?V3(this.hass.states[this.config.outdoor_temperature_entity]):null,A=r.filter(O2);return d`<section class="panel card">
      <h2 class="heading">Climate</h2>
      <div class="facts">
        <div class="tile"><p class="label">Indoors</p><p class="big cyan">${K1(M)}</p></div>
        <div class="tile"><p class="label">Outside</p><p class="big">${K1(l)}</p></div>
        <div class="tile">
          <p class="label">Humidity</p>
          <p class="big">${n===null?"\u2013":`${Math.round(n)}%`}</p>
          <p class="muted tiny">${iV(n)}</p>
        </div>
        <div class="tile ${A.length?"hot-tile":""}">
          <p class="label">Heating</p>
          <p class="big ${A.length?"red":""}">${A.length?"On":"Off"}</p>
          <p class="muted tiny">${A.length?A.map(D).join(" \xB7 "):"All heaters idle"}</p>
        </div>
      </div>
    </section>`}_heater(V){let r=k(V.entity_id)==="climate",M=V.state==="unavailable",n=this._pending[V.entity_id],l=n?.mode??V.state,A=r?l!=="off"&&!M:V.state==="on",m=A&&O2(V),u=y(V,"current_temperature"),f=r?this._shownTarget(V):void 0,Z=this._failed.has(V.entity_id),O=y(V,"target_temp_step")??.5,g=r?null:this._autoOff(V);return d`<div class="heater ${m?"heating":A?"on":""}">
      <div class="row">
        <span class="flame">${h(K3,26)}</span>
        <div class="grow">
          <p class="hname">${D(V)}</p>
          <p class="muted tiny">
            ${M?"Offline":m?"Heating":A?"On \xB7 idle":"Off"}${u!==void 0?` \xB7 room ${u}\xB0`:""}
          </p>
        </div>
        <button class="btn round" aria-label="More options" @click=${()=>i1(this,V.entity_id)}>
          ${h(O1,18)}
        </button>
        <button
          class="btn round ${A?"on":""}"
          ?disabled=${M}
          aria-pressed=${A?"true":"false"}
          aria-label=${`${D(V)} ${A?"off":"on"}`}
          @click=${()=>this._togglePower(V)}
        >
          ${h(q2,20)}
        </button>
      </div>
      ${r&&f!==void 0?d`<div class="target">
            <button class="btn round" ?disabled=${!A} aria-label="Lower target" @click=${()=>this._setTarget(V,-O)}>
              ${h(I5,18)}
            </button>
            <div class="tvalue">
              <p class="label">Target</p>
              <p class="big ${A?"amber":"muted"}">${f}°</p>
            </div>
            <button class="btn round" ?disabled=${!A} aria-label="Raise target" @click=${()=>this._setTarget(V,O)}>
              ${h(R1,18)}
            </button>
          </div>`:c}
      ${n?d`<p class="small muted">Sending to the heater…</p>`:Z?d`<p class="small red">Didn't reach the heater. Showing what it reports.</p>`:c}
      ${g?d`<p class="small amber">${g}</p>`:c}
    </div>`}_rooms(V,r){let M=n=>r.find(l=>d5(this.hass,l.entity_id)===n&&O2(l));return d`<section class="panel card">
      <h2 class="heading">Rooms</h2>
      <div class="grid" style="--min: 170px">
        ${V.filter(n=>n.temperature!==null||n.humidity!==null).map(n=>{let l=rV(n.temperature),A=M(n.id);return d`<div class="tile rtile ${l.tone}">
              <div class="row">
                <b class="grow">${n.name}</b>
                ${A?d`<span class="red" title="Heating">${h(K3,16)}</span>`:c}
              </div>
              <p class="big">${h(W5,20)}${K1(n.temperature)}</p>
              <p class="muted small">
                ${n.humidity!==null?d`${h(G5,14)} ${Math.round(n.humidity)} % · `:c}<span class="tone">${l.label}</span>
              </p>
            </div>`})}
      </div>
    </section>`}render(){let V=L3(this.hass),r=this._heaters(),M=V.filter(n=>n.temperature!==null).map(n=>({entityId:this.hass.areas[n.id]?.temperature_entity_id??"",name:n.name}));return d`
      ${this._summary(V,r)}
      <div class="columns">
        <section class="panel card chart">
          <h2 class="heading">Last 24 hours</h2>
          <hp-temperature-chart .hass=${this.hass} .lines=${M} .outdoor=${this.config.outdoor_temperature_entity}></hp-temperature-chart>
        </section>
        <section class="panel card">
          <h2 class="heading">Heaters</h2>
          ${r.length?d`<div class="list">${r.map(n=>this._heater(n))}</div>`:d`<p class="empty">Choose heaters in the integration's settings.</p>`}
        </section>
      </div>
      ${this._rooms(V,r)}
    `}static{this.styles=[W,q,F`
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
    `]}};U("hp-climate-view",P0);function D6(a){let t=new Map,V=n=>{let l=a.areas[n];if(!l)return;let A=t.get(n);return A||(A={id:n,name:l.name,bulbs:[]},t.set(n,A)),A};for(let n of Object.values(a.states)){if(!n)continue;let l=k(n.entity_id);if(l!=="light"&&l!=="select")continue;let A=a.entities[n.entity_id];if(!A||A.hidden||A.entity_category)continue;let m=d5(a,n.entity_id);if(!m)continue;if(l==="select"){if(n.entity_id.endsWith("_scene")){let f=V(m);f&&(f.scene=n)}continue}let u=V(m);u&&(e3(n)?u.group=n:u.bulbs.push(n))}let r=new Map;for(let n of t.values()){if(n.bulbs.length===0&&!n.group)continue;n.bulbs.sort((u,f)=>u.entity_id.localeCompare(f.entity_id));let l=a.areas[n.id]?.floor_id??null,A=l?a.floors[l]:void 0,m=r.get(l);m||(m={id:l,name:A?.name??"Other",level:A?.level??Number.MAX_SAFE_INTEGER,rooms:[]},r.set(l,m)),m.rooms.push(n)}let M=[...r.values()].sort((n,l)=>n.level-l.level);for(let n of M)n.rooms.sort((l,A)=>l.name.localeCompare(A.name));return M}function N6(a){if(a.state!=="on")return 0;let t=y(a,"brightness");return t===void 0?100:Math.round(t/255*100)}function I6(a){return(y(a,"supported_color_modes")??[]).some(V=>V!=="onoff")}function z6(a){let t=y(a,"rgb_color");return a.state!=="on"?"transparent":t&&t.length===3?`rgb(${t.join(",")})`:"#ffb547"}function T0(a){return a.bulbs.some(t=>t.state==="on")||a.group?.state==="on"}var B0=class extends E{static{this.properties={hass:{attribute:!1}}}_setAreas(t,V){t.length!==0&&this.hass.callService("light",V?"turn_on":"turn_off",{},{area_id:t})}_toggle(t){this.hass.callService("light","toggle",{},{entity_id:t.entity_id})}_brightness(t,V){let r=Number(V.target.value);if(r<=0){this.hass.callService("light","turn_off",{},{entity_id:t.entity_id});return}this.hass.callService("light","turn_on",{brightness_pct:r},{entity_id:t.entity_id})}_scene(t,V){this.hass.callService("select","select_option",{option:V},{entity_id:t.entity_id})}_bulb(t,V){let r=V.state==="on",M=V.state==="unavailable",n=N6(V);return d`<div class="bulb ${r?"on":""}" style="--glow:${z6(V)}">
      <button
        class="bulb-btn"
        ?disabled=${M}
        aria-pressed=${r?"true":"false"}
        aria-label=${`${D(V)} ${r?"on":"off"}`}
        @click=${()=>this._toggle(V)}
      >
        ${h(r?Y3:M?q3:j2,22)}
      </button>
      <div class="grow">
        <div class="row between">
          <span class="ellipsis">${y2(D(V),t.name)}</span>
          <span class="muted tiny">${M?"Offline":r?`${n} %`:"Off"}</span>
        </div>
        ${I6(V)&&!M?d`<input
              type="range"
              min="0"
              max="100"
              step="5"
              .value=${String(n)}
              aria-label=${`${D(V)} brightness`}
              @change=${l=>this._brightness(V,l)}
            />`:c}
      </div>
    </div>`}_room(t){let V=T0(t),r=t.bulbs.filter(n=>n.state==="on").length,M=y(t.scene,"options")??[];return d`<section class="panel card room ${V?"lit":""}">
      <div class="row">
        <div class="grow">
          <h3 class="name">${t.name}</h3>
          <p class="muted small">
            ${t.bulbs.length?`${r} of ${t.bulbs.length} on`:V?"On":"Off"}
          </p>
        </div>
        ${t.group?d`<button class="btn round" aria-label="More options" @click=${()=>t.group&&i1(this,t.group.entity_id)}>
              ${h(O1,18)}
            </button>`:c}
        <button
          class="btn ${V?"warm":""}"
          aria-pressed=${V?"true":"false"}
          @click=${()=>this._setAreas([t.id],!V)}
        >
          ${h(N5,18)} ${V?"Turn off":"Turn on"}
        </button>
      </div>
      ${t.scene&&M.length?d`<div class="scenes" role="group" aria-label=${`${t.name} scenes`}>
            ${M.map(n=>d`<button
                class="scene ${t.scene?.state===n?"active":""}"
                @click=${()=>t.scene&&this._scene(t.scene,n)}
              >
                ${n}
              </button>`)}
          </div>`:c}
      <div class="bulbs">${t.bulbs.map(n=>this._bulb(t,n))}</div>
    </section>`}_floor(t){let V=t.rooms.map(M=>M.id),r=t.rooms.filter(T0).length;return d`<div class="floor">
      <div class="row floor-head">
        <h2 class="heading">${t.name}</h2>
        <span class="muted small">${r?`${r} room${r===1?"":"s"} lit`:"All off"}</span>
        <span class="spacer"></span>
        <button class="btn" @click=${()=>this._setAreas(V,!0)}>All on</button>
        <button class="btn" @click=${()=>this._setAreas(V,!1)}>All off</button>
      </div>
      <div class="rooms">${t.rooms.map(M=>this._room(M))}</div>
    </div>`}render(){let t=D6(this.hass),V=t.flatMap(n=>n.rooms.flatMap(l=>l.bulbs)),r=V.filter(n=>n.state==="on").length,M=t.flatMap(n=>n.rooms.map(l=>l.id));return t.length===0?d`<section class="panel empty-card">
        No lights are assigned to areas yet. Give each light an area in Settings → Devices & services and it will appear here.
      </section>`:d`
      <section class="panel card summary">
        <div class="row">
          <span class="glow-icon ${r?"lit":""}">${h(r?Y3:j2,34)}</span>
          <div>
            <h2 class="heading">Lighting</h2>
            <p class="muted small">${r} of ${V.length} lights on</p>
          </div>
          <span class="spacer"></span>
          <button class="btn danger" ?disabled=${r===0} @click=${()=>this._setAreas(M,!1)}>
            ${h(q3,18)} Everything off
          </button>
        </div>
      </section>
      ${t.map(n=>this._floor(n))}
    `}static{this.styles=[W,q,F`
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
    `]}};U("hp-lighting-view",B0);function $0(a){let t=new Map;for(let V of a.flat()){let r=`${V.title}|${V.subtitle}`,M=t.get(r);(!M||!M.has_file&&V.has_file)&&t.set(r,V)}return[...t.values()].sort((V,r)=>V.date.localeCompare(r.date))}function W6(a){return a.on_remote&&a.on_local?"On remote and at home":a.on_remote?"On remote":a.on_local?"At home":null}function U6(a){let t=[];return a.some(V=>V.kind==="radarr"&&V.role==="active")&&t.push("movie"),a.some(V=>V.kind==="sonarr"&&V.role==="active")&&t.push("series"),t}var aV=20;function G6(a){let t=new Map;for(let V of a.flat()){let r=`${V.title}|${V.subtitle}`,M=t.get(r);(!M||V.event==="imported"&&M.event!=="imported"||V.event===M.event&&V.date>M.date)&&t.set(r,V)}return[...t.values()].sort((V,r)=>r.date.localeCompare(V.date)).slice(0,aV)}var MV=6e4,oV=1e4;function Q6(a){return a.some(t=>(t.queue?.length??0)>0)?oV:MV}var E0=class extends E{static{this.properties={hass:{attribute:!1},kinds:{attribute:!1},_kind:{state:!0},_query:{state:!0},_results:{state:!0},_searching:{state:!0},_error:{state:!0},_adds:{state:!0}}}constructor(){super(),this.kinds=[],this._kind="movie",this._query="",this._searching=!1,this._adds={}}willUpdate(){this.kinds.length&&!this.kinds.includes(this._kind)&&(this._kind=this.kinds[0]??"movie")}_setKind(t){t!==this._kind&&(this._kind=t,this._results=void 0,this._adds={},this._query.trim()&&this._search())}async _search(){let t=this._query.trim();if(!(!t||this._searching)){this._searching=!0,this._error=void 0;try{let V=await this.hass.callWS({type:"home_panel/media/search",media:this._kind,query:t});this._results=V.results,this._adds={}}catch(V){this._error=K6(V)||"Search failed"}finally{this._searching=!1}}}async _add(t){this._adds={...this._adds,[t.id]:"adding"};try{await this.hass.callWS({type:"home_panel/media/add",media:this._kind,title_id:t.id}),this._adds={...this._adds,[t.id]:"added"}}catch(V){this._adds={...this._adds,[t.id]:K6(V)||"Couldn't add it"}}}_result(t){let V=W6(t),r=this._adds[t.id],M=this._kind==="movie"?h2:z5,n;return V?n=d`<span class="chip good">${h(K2,14)} ${V}</span>`:r==="added"?n=d`<span class="chip warm">Added · searching</span>`:r==="adding"?n=d`<button class="btn" disabled>Adding…</button>`:n=d`<button class="btn warm" @click=${()=>{this._add(t)}}>${h(R1,16)} Add</button>
        ${r?d`<p class="tiny red">${r}</p>`:c}`,d`<div class="result">
      <div class="poster">
        ${t.poster?d`<img src=${t.poster} alt="" loading="lazy" referrerpolicy="no-referrer" />`:d`<span>${h(M,30)}</span>`}
      </div>
      <div class="info">
        <p class="rtitle">${t.title}${t.year?d` <span class="muted">(${t.year})</span>`:c}</p>
        ${t.overview?d`<p class="muted tiny overview">${t.overview}</p>`:c}
        <div class="action">${n}</div>
      </div>
    </div>`}render(){return this.kinds.length?d`<section class="panel card">
      <div class="row">
        <span class="cyan">${h(R4,24)}</span>
        <h2 class="heading">Find something to watch</h2>
      </div>
      <form
        class="row search"
        @submit=${t=>{t.preventDefault(),this._search()}}
      >
        ${this.kinds.length>1?d`<div class="toggle" role="group" aria-label="Search for">
              ${this.kinds.map(t=>d`<button
                  type="button"
                  class="btn ${t===this._kind?"on":""}"
                  aria-pressed=${t===this._kind?"true":"false"}
                  @click=${()=>this._setKind(t)}
                >
                  ${t==="movie"?"Films":"TV"}
                </button>`)}
            </div>`:c}
        <input
          type="search"
          placeholder=${this._kind==="movie"?"Film title":"Series title"}
          .value=${this._query}
          maxlength="100"
          @input=${t=>{this._query=t.target.value}}
        />
        <button class="btn" type="submit" ?disabled=${this._searching||!this._query.trim()}>
          ${this._searching?"Searching\u2026":"Search"}
        </button>
      </form>
      ${this._error?d`<p class="small red">${this._error}</p>`:c}
      ${this._results?this._results.length?d`<div class="results">${this._results.map(t=>this._result(t))}</div>`:d`<p class="empty">Nothing found.</p>`:c}
    </section>`:c}static{this.styles=[W,q,F`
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
    `]}};function K6(a){return a&&typeof a=="object"&&"message"in a?String(a.message):""}U("hp-media-search",E0);var j6={sonarr:"Sonarr",radarr:"Radarr",qbittorrent:"qBittorrent"},R0=class extends E{constructor(){super();this._loading=!1;this._again=!1;this.now=new Date,this._error=!1}static{this.properties={hass:{attribute:!1},config:{attribute:!1},now:{attribute:!1},_servers:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this._load(),this._subscribe()}willUpdate(){this._subscribe()}_subscribe(){this._unsubscribe||!this.hass||!this.isConnected||(this._unsubscribe=this.hass.connection.subscribeMessage(()=>{this._load()},{type:"home_panel/media/subscribe"}).catch(V=>(console.warn("home-panel: media updates",V),()=>{})))}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._timer),this._unsubscribe?.then(V=>V()),this._unsubscribe=void 0}_schedule(){window.clearTimeout(this._timer),this.isConnected&&(this._timer=window.setTimeout(()=>{document.visibilityState==="visible"?this._load():this._schedule()},Q6(this._servers??[])))}async _load(){if(this.hass){if(this._loading){this._again=!0;return}this._loading=!0;try{let V=await this.hass.callWS({type:"home_panel/media"});this._servers=V.servers,this._error=!1}catch(V){console.warn("home-panel: media",V),this._error=!0}finally{this._loading=!1}if(this._again){this._again=!1,this._load();return}this._schedule()}}_recent(V){return V.length===0?c:d`<section class="panel card">
      <div class="row">
        <span class="cyan">${h(w4,24)}</span>
        <h2 class="heading">Recently added</h2>
        <span class="spacer"></span>
        <span class="label">Last 24 hours</span>
      </div>
      <div class="posters">
        ${V.map(r=>d`<div class="release ${r.event==="imported"?"got":""}">
            <div class="poster">
              ${r.poster?d`<img src=${r.poster} alt="" loading="lazy" referrerpolicy="no-referrer" />`:d`<span>${h(h2,30)}</span>`}
              ${r.event==="imported"?d`<span class="got-badge" title="Ready to watch">${h(K2,18)}</span>`:c}
            </div>
            <p class="rtitle ellipsis" title=${r.title}>${r.title}</p>
            <p class="muted tiny ellipsis" title=${r.subtitle}>${r.subtitle}</p>
            <p class="tiny ${r.event==="imported"?"green":"cyan"}">
              ${r.event==="imported"?"Ready":"Downloading"} · ${x1(r.date,this.now)}
            </p>
          </div>`)}
      </div>
    </section>`}_players(){return Object.values(this.hass.states).filter(V=>V!==void 0&&V.entity_id.startsWith("media_player.")&&(V.state==="playing"||V.state==="paused"))}_plexServers(){return Object.values(this.hass.states).filter(V=>V!==void 0&&V.entity_id.startsWith("sensor.")&&y(V,"unit_of_measurement")==="watching")}_nowPlaying(){let V=this._players(),r=this._plexServers();return d`<section class="panel card">
      <div class="row">
        <span class="amber">${h(U4,24)}</span>
        <h2 class="heading">Now playing</h2>
        <span class="spacer"></span>
        ${r.map(M=>d`<span class="chip ${Number(M.state)>0?"warm":""}">
            ${D(M).replace(/(\.[a-z0-9-]+)+$/i,"")} · ${N(M)?`${M.state} watching`:"offline"}
          </span>`)}
      </div>
      ${V.length===0?d`<p class="empty">Nothing is playing.</p>`:d`<div class="playing">
            ${V.map(M=>{let n=y(M,"entity_picture"),l=y(M,"media_title")??"",A=y(M,"media_series_title"),m=y(M,"media_season"),u=y(M,"media_episode"),f=y(M,"media_duration"),Z=y(M,"media_position"),O=y(M,"username"),g=f&&Z!==void 0?Math.min(100,Z/f*100):0,X=M.state==="paused";return d`<div class="np">
                ${n?d`<img src=${this.hass.hassUrl(n)} alt="" />`:d`<div class="poster-ph">${h(h2,28)}</div>`}
                <div class="grow">
                  <p class="label amber">${X?"Paused":"Playing"} · ${D(M).replace(/^Plex \(|\)$/g,"")}${O?` \xB7 ${O}`:""}</p>
                  <p class="np-title">${A??l}</p>
                  ${A?d`<p class="muted small">${m!==void 0?`S${m} E${u??"?"} \xB7 `:""}${l}</p>`:c}
                  <div class="meter warm"><div style="width:${g}%"></div></div>
                  ${f?d`<p class="muted tiny">${M2(Math.max(0,f-(Z??0)))} left</p>`:c}
                </div>
                <button
                  class="btn round"
                  aria-label=${X?"Play":"Pause"}
                  @click=${()=>this.hass.callService("media_player","media_play_pause",{},{entity_id:M.entity_id})}
                >
                  ${h(X?s1:G1,20)}
                </button>
              </div>`})}
          </div>`}
    </section>`}_downloads(V){let r=V.filter(A=>A.kind==="qbittorrent"),M=V.filter(A=>A.role==="active"||A.kind==="qbittorrent").flatMap(A=>(A.queue??[]).map(m=>({...m,source:j6[A.kind]})));if(r.length===0&&M.length===0)return c;let n=r.reduce((A,m)=>A+(m.transfer?.download_speed??0),0),l=r.reduce((A,m)=>A+(m.transfer?.upload_speed??0),0);return d`<section class="panel card">
      <div class="row">
        <span class="cyan">${h(y4,24)}</span>
        <h2 class="heading">Downloads</h2>
        <span class="spacer"></span>
        ${r.length?d`<span class="chip on">${h(A4,14)} ${S2(n)}</span><span class="chip">${h(p4,14)} ${S2(l)}</span>`:c}
      </div>
      ${M.length===0?d`<p class="empty">Nothing downloading.</p>`:d`<div class="list">
            ${M.map(A=>d`<div class="item dl">
                <div class="grow">
                  <div class="row">
                    <span class="grow ellipsis"><b>${A.title}</b>${A.detail?d` <span class="muted">${A.detail}</span>`:c}</span>
                    <span class="small">${A.progress.toFixed(0)}%</span>
                  </div>
                  <div class="meter"><div style="width:${A.progress}%"></div></div>
                  <p class="muted tiny">
                    ${A.source} · ${A.status||"queued"}${A.speed?` \xB7 ${S2(A.speed)}`:""}${A.eta_seconds?` \xB7 ${M2(A.eta_seconds)} left`:""}${A.size?` \xB7 ${w1(A.size)}`:""}
                  </p>
                </div>
              </div>`)}
          </div>`}
    </section>`}_releases(V,r,M){let n=this.hass.config.time_zone;return d`<section class="panel card">
      <div class="row">
        <span class="violet">${h(r,24)}</span>
        <h2 class="heading">${V}</h2>
        <span class="spacer"></span>
        <span class="label">Next 14 days</span>
      </div>
      ${M.length===0?d`<p class="empty">Nothing due.</p>`:d`<div class="posters">
            ${M.map(l=>{let A=new Date(l.date),m=l.release==="TV";return d`<div class="release ${l.has_file?"got":""}">
                <div class="poster">
                  ${l.poster?d`<img src=${l.poster} alt="" loading="lazy" referrerpolicy="no-referrer" />`:d`<span>${h(r,30)}</span>`}
                  ${l.has_file?d`<span class="got-badge" title="Downloaded">${h(K2,18)}</span>`:c}
                </div>
                <p class="rtitle ellipsis" title=${l.title}>${l.title}</p>
                <p class="muted tiny ellipsis" title=${l.subtitle}>${l.subtitle}</p>
                <p class="tiny cyan">${g2(A,this.now,n)}${m?` \xB7 ${j(A,n)}`:""}</p>
              </div>`})}
          </div>`}
    </section>`}_libraries(V){let r=V.filter(M=>M.library);return r.length===0?c:d`<section class="panel card">
      <div class="row"><span class="cyan">${h(O4,24)}</span><h2 class="heading">Libraries</h2></div>
      <div class="grid" style="--min: 240px">
        ${r.map(M=>{let n=M.library;if(!n)return c;let l=M.kind==="sonarr";return d`<div class="tile lib">
            <div class="row">
              <b class="grow">${l?"TV":"Films"} · ${M.name}</b>
              <span class="chip ${M.role==="archive"?"":"on"}">${M.role==="archive"?"Archive":"Active"}</span>
            </div>
            <p><span class="big">${n.titles}</span> <span class="muted">${l?"series":"films"}</span></p>
            <p class="muted small">${n.files} ${l?"episodes":"downloaded"} · ${w1(n.size)}</p>
            ${n.storage.map(A=>{let m=A.total>0?(A.total-A.free)/A.total*100:0;return d`<div>
                <div class="meter ${m>90?"bad":m>75?"warm":""}"><div style="width:${m}%"></div></div>
                <p class="muted tiny">${w1(A.free)} free${A.total?` of ${w1(A.total)}`:""}</p>
              </div>`})}
          </div>`})}
      </div>
    </section>`}render(){let V=this._servers??[],r=V.filter(A=>!A.ok),M=$0(V.filter(A=>A.kind==="sonarr").map(A=>A.upcoming??[])),n=$0(V.filter(A=>A.kind==="radarr").map(A=>A.upcoming??[])),l=G6(V.map(A=>A.recent??[]));return d`
      ${this._nowPlaying()}
      <hp-media-search .hass=${this.hass} .kinds=${U6(V)}></hp-media-search>
      ${r.length?d`<section class="panel card warn">
            ${r.map(A=>d`<p class="row small">${h(E5,18)} ${j6[A.kind]} (${A.name}): ${A.error}</p>`)}
          </section>`:c}
      ${this._error?d`<section class="panel empty-card">Couldn't load media servers.</section>`:c}
      ${this._servers&&V.length===0?d`<section class="panel empty-card">
            Add the <b>Sonarr</b>, <b>Radarr</b> and <b>qBittorrent</b> integrations in Settings → Devices & services and they will appear here
            automatically. Servers on your home network are shown as archives.
          </section>`:c}
      ${!this._servers&&!this._error?d`<section class="panel empty-card">Loading media servers…</section>`:c}
      ${this._downloads(V)} ${this._recent(l)}
      ${V.some(A=>A.kind==="sonarr")?this._releases("Coming up \xB7 TV",z5,M):c}
      ${V.some(A=>A.kind==="radarr")?this._releases("Coming up \xB7 Films",h2,n):c}
      ${this._libraries(V)}
    `}static{this.styles=[W,q,F`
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
    `]}};U("hp-media-view",R0);var n2=JC(Y6(),1);var J6=`/* required styles */\r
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
`;var X6="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas",sV=`${X6}/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}`,dV=`${X6}/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}`,lV="Map &copy; Esri, HERE, Garmin, &copy; OpenStreetMap contributors",AV=600,pV=1800,mV=5*6e4,F0=class extends E{constructor(){super();this._layers=[];this.compact=!1,this._index=0,this._playing=!0}static{this.properties={hass:{attribute:!1},compact:{type:Boolean},_radar:{state:!0},_index:{state:!0},_playing:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this._refresh=window.setInterval(()=>{this._load()},mV)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._refresh),window.clearTimeout(this._timer),this._resize?.disconnect(),this._map?.remove(),this._map=void 0,this._layers=[]}firstUpdated(){let V=this.renderRoot.querySelector(".map");if(!V||!this.hass)return;let r=[this.hass.config.latitude,this.hass.config.longitude];this._map=n2.default.map(V,{center:r,zoom:this.compact?7:8,minZoom:5,maxZoom:10,zoomControl:!this.compact,attributionControl:!0,scrollWheelZoom:!this.compact}),this._map.createPane("labels");let M=this._map.getPane("labels");M&&(M.style.zIndex="450",M.style.pointerEvents="none"),n2.default.tileLayer(sV,{attribution:lV,maxZoom:16,className:"base-tiles"}).addTo(this._map),n2.default.tileLayer(dV,{pane:"labels",maxZoom:16}).addTo(this._map),n2.default.circleMarker(r,{radius:6,color:"#38e1ff",weight:2,fillColor:"#38e1ff",fillOpacity:.9,className:"home-marker"}).addTo(this._map),n2.default.circle(r,{radius:4e3,color:"#38e1ff",weight:1,opacity:.45,fill:!1,interactive:!1}).addTo(this._map),this._resize=new ResizeObserver(()=>this._map?.invalidateSize()),this._resize.observe(V),this._load()}updated(V){(V.has("_index")||V.has("_radar"))&&this._showFrame(),(V.has("_playing")||V.has("_radar"))&&this._schedule()}async _load(){if(!(!this.hass||!this._map))try{let V=await this.hass.callWS({type:"home_panel/radar"});this._error=void 0,this._setFrames(V)}catch(V){this._error="Radar unavailable right now",console.warn("home-panel: radar",V)}}_setFrames(V){let r=this._map;if(r){for(let M of this._layers)M.remove();this._layers=V.frames.map(M=>n2.default.tileLayer(M.tile_url,{opacity:0,maxNativeZoom:V.max_zoom,maxZoom:10,attribution:V.attribution,className:"radar-frame"}).addTo(r)),this._radar=V,this._index=Math.max(V.frames.length-1,0)}}_showFrame(){this._layers.forEach((V,r)=>V.setOpacity(r===this._index?.75:0))}_schedule(){window.clearTimeout(this._timer);let V=this._layers.length;if(!this._playing||V<2)return;let r=this._index===V-1;this._timer=window.setTimeout(()=>{this._index=(this._index+1)%V},r?pV:AV)}_togglePlay(){this._playing=!this._playing}_seek(V){this._playing=!1,this._index=Number(V.target.value)}_frameLabel(){let V=this._radar?.frames[this._index];if(!V)return"";let r=new Date(V.time*1e3).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:this.hass?.config.time_zone});return this._index===(this._radar?.frames.length??0)-1?`${r} \xB7 latest`:r}render(){let V=this._radar?.frames.length??0;return d`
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
          ${h(this._playing?G1:s1,18)}
        </button>
        <input
          type="range"
          min="0"
          max=${Math.max(V-1,0)}
          .value=${String(this._index)}
          @input=${this._seek}
          aria-label="Radar time"
        />
        <span class="time">${this._frameLabel()}</span>
      </div>
      <div class="legend" aria-hidden="true">
        Light<span class="scale"></span>Heavy
      </div>
    `}static{this.styles=[j5(J6),W,F`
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
    `]}};U("hp-radar-map",F0);var cV=9e4;function i3(a,t){for(let V of t){let r=V?a.entities[V]?.device_id:void 0;if(!r)continue;let M=p1(a,r).find(n=>k(n.entity_id)==="sensor"&&y(n,"category")!==void 0);if(M)return M}}function C8(a){return a==="ding"?"ring":a==="motion"?"motion":null}function D0(a){if(!a)return null;let t=new Date(a);return Number.isFinite(t.getTime())?t:null}function a3(a,t,V){let r=D0(t?k(t.entity_id)==="event"?t.state:t.last_changed:void 0),M=V&&C8(y(V,"category"))===a?D0(V.state):null;return r?M&&M>r?M:r:M}function H8(a,t){let V=t.filter(M=>!a.some(n=>n.kind===M.kind&&Math.abs(n.when.getTime()-M.when.getTime())<cV)),r=new Set;return[...a,...V].filter(M=>{let n=`${M.kind}@${M.when.getTime()}`;return r.has(n)?!1:(r.add(n),!0)}).sort((M,n)=>n.when.getTime()-M.when.getTime())}function V8(a){let t=[],V;for(let r of a){r.a&&"category"in r.a&&(V=r.a.category);let M=C8(V),n=D0(r.s);M&&n&&t.push({kind:M,when:n})}return t}var uV=1e4;function d1(a,t){return a?.attributes[t]}var N0=class extends E{static{this.properties={hass:{attribute:!1},config:{attribute:!1},hourly:{attribute:!1},nowcast:{attribute:!1},now:{attribute:!1},_cameraTick:{state:!0}}}constructor(){super(),this.hourly=[],this.now=new Date,this._cameraTick=0}connectedCallback(){super.connectedCallback(),this._cameraTimer=window.setInterval(()=>{document.visibilityState==="visible"&&(this._cameraTick+=1)},uV)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._cameraTimer)}_openWeather(){this.dispatchEvent(new CustomEvent("hp-navigate",{detail:"weather",bubbles:!0,composed:!0}))}async _toggleRoom(t){let V=w0(this.hass,t)?"turn_off":"turn_on";await this.hass.callService("light",V,{},{area_id:t.id})}async _toggleControl(t){let[V]=t.entity_id.split(".");if(V==="climate"){let r=d1(t,"hvac_modes")??[],M=t.state==="off"?r.find(n=>n==="heat")??r.find(n=>n!=="off"):"off";if(!M)return;await this.hass.callService("climate","set_hvac_mode",{hvac_mode:M},{entity_id:t.entity_id});return}await this.hass.callService("homeassistant","toggle",{},{entity_id:t.entity_id})}_state(t){return this.hass.formatEntityState?.(t)??t.state}_name(t){return d1(t,"friendly_name")??t.entity_id}_weatherCard(){let t=this.config.weather_entity?this.hass.states[this.config.weather_entity]:void 0,V=this.hass.config.time_zone,r=d1(t,"temperature"),M=d1(t,"apparent_temperature"),n=d1(t,"humidity"),l=d1(t,"wind_speed"),A=d1(t,"wind_speed_unit")??"km/h";return d`
      <section class="panel card weather">
        <div class="row">
          <h2 class="heading">Weather</h2>
          <span class="spacer"></span>
          <button class="link" @click=${this._openWeather}>Open ${h(D5,16)}</button>
        </div>
        ${t?d`<div class="row now">
              <span class="cond">${h(o2(t.state),54)}</span>
              <div>
                <p class="display big">${r??"\u2013"}<small> °C</small></p>
                <p class="muted small">
                  ${a2(t.state)}${M!==void 0?d` · feels like ${M}°`:c}
                </p>
              </div>
              <span class="spacer"></span>
              <p class="facts muted">
                Humidity <b>${n??"\u2013"} %</b><br />Wind <b>${l??"\u2013"} ${A}</b>
              </p>
            </div>`:d`<p class="empty">Choose a weather entity in the integration's settings.</p>`}
        ${this.nowcast?d`<p class="nowcast ${this.nowcast.raining_now?"wet":""}">${this.nowcast.summary}</p>`:c}
        <hp-radar-map compact .hass=${this.hass}></hp-radar-map>
        ${this.hourly.length?d`<div>
              <p class="label">Hourly forecast</p>
              <div class="hourly">
                ${this.hourly.slice(0,8).map(m=>d`<div>
                    <span class="muted">${a5(m.datetime,V)}</span>
                    ${h(o2(m.condition),20)}
                    <b>${m.temperature!==void 0?Math.round(m.temperature):"\u2013"}°</b>
                    <span class="rain">${m.precipitation??0} mm</span>
                  </div>`)}
              </div>
            </div>`:c}
      </section>
    `}_liveCard(t){let V=q1(t.map(Z=>Z.temperature)),r=q1(t.map(Z=>Z.humidity)),n=this.config.heater_entities.map(Z=>this.hass.states[Z]).filter(Z=>Z!==void 0).filter(O2),l=t.filter(Z=>Z.temperature!==null),A=[...l].sort((Z,O)=>(O.temperature??0)-(Z.temperature??0))[0],m=[...l].sort((Z,O)=>(Z.temperature??0)-(O.temperature??0))[0],u=l.map(Z=>({entityId:this.hass.areas[Z.id]?.temperature_entity_id??"",name:Z.name})),f=this.config.status_entities.map(Z=>this.hass.states[Z]).filter(Z=>Z!==void 0);return d`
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
            <g class="windows ${O0(this.hass)>0?"lit":""}"><rect x="258" y="212" width="18" height="14" rx="2"></rect><rect x="324" y="212" width="18" height="14" rx="2"></rect></g>
            <path class="ground" d="M120 270 H480"></path>
          </svg>
          <div class="ring top amber-ring">
            <div><p class="label">Lights</p><p class="display value amber">${O0(this.hass)} on</p></div>
          </div>
          <div class="ring left cyan-ring">
            <div>
              <p class="label">Indoor avg</p>
              <p class="display value cyan">${K1(V)}</p>
              ${r!==null?d`<p class="muted tiny">${Math.round(r)} % RH</p>`:c}
            </div>
          </div>
          <div class="ring right ${n.length?"hot-ring":"idle-ring"}">
            <div>
              <p class="label">Heating</p>
              <p class="display value ${n.length?"hot":""}">${n.length?"ON":"OFF"}</p>
              <p class="muted tiny">${n.length?n.map(Z=>this._name(Z)).join(" \xB7 "):"All heaters idle"}</p>
            </div>
          </div>
        </div>
        <div class="stats">
          ${A?d`<div class="tile"><p class="label">Warmest</p><p class="stat">${A.name} ${K1(A.temperature)}</p></div>`:c}
          ${m&&m!==A?d`<div class="tile"><p class="label">Coolest</p><p class="stat">${m.name} ${K1(m.temperature)}</p></div>`:c}
          ${f.map(Z=>d`<div class="tile"><p class="label">${this._name(Z)}</p><p class="stat">${this._state(Z)}</p></div>`)}
        </div>
        <div class="tile chart">
          <p class="label bright">Temperature · 24 hours</p>
          <hp-temperature-chart .hass=${this.hass} .lines=${u} .outdoor=${this.config.outdoor_temperature_entity}></hp-temperature-chart>
        </div>
      </section>
    `}_doorCard(){let t=this.config.camera_entity?this.hass.states[this.config.camera_entity]:void 0,V=d1(t,"entity_picture"),r=this.config.doorbell_entity?this.hass.states[this.config.doorbell_entity]:void 0,M=this.config.motion_entity?this.hass.states[this.config.motion_entity]:void 0,n=i3(this.hass,[this.config.doorbell_entity,this.config.motion_entity,this.config.camera_entity]),l=(A,m)=>{let u=a3(A,m,n);return u?x1(u.toISOString(),this.now):"\u2013"};return!t&&!r?c:d`
      <section class="panel card">
        <div class="row"><h2 class="heading">Front door</h2><span class="spacer"></span><span class="label">${t?"Camera":""}</span></div>
        <div class="camera">
          ${V&&t?.state!=="unavailable"?d`<img src=${`${this.hass.hassUrl(V)}&t=${this._cameraTick}`} alt="Front door camera" />`:d`<span class="cam-empty">${h(F5,36)}<span>Camera unavailable</span></span>`}
        </div>
        <div class="events">
          ${r?d`<div class="tile"><p class="label">Last ring</p><p class="stat">${l("ring",r)}</p></div>`:c}
          ${M?d`<div class="tile"><p class="label">Motion</p><p class="stat">${l("motion",M)}</p></div>`:c}
        </div>
      </section>
    `}_controlsCard(){let t=this.config.control_entities.map(V=>this.hass.states[V]).filter(V=>V!==void 0);return t.length===0?c:d`
      <section class="panel card">
        <h2 class="heading">Controls</h2>
        <div class="controls">
          ${t.map(V=>{let r=V.entity_id.startsWith("climate.")?V.state!=="off":V.state==="on",M=V.state==="unavailable",n=d1(V,"current_temperature");return d`<button
              class="control ${r?"on":""}"
              ?disabled=${M}
              aria-pressed=${r?"true":"false"}
              @click=${()=>this._toggleControl(V)}
            >
              <span class="cname">${this._name(V)}</span>
              <span class="badge">${M?"OFFLINE":r?"ON":"OFF"}</span>
              <span class="muted tiny">${n!==void 0?`Room ${n}\xB0`:this._state(V)}</span>
            </button>`})}
        </div>
      </section>
    `}_roomsCard(t){return d`
      <section class="panel card">
        <div class="row">
          <h2 class="heading">Rooms</h2>
          <span class="spacer"></span>
          <span class="label">Tap a room to switch its lights</span>
        </div>
        <div class="rooms">
          ${t.map(V=>{let r=w0(this.hass,V),M=V.temperature!==null&&V.temperature>=23,n=V.temperature!==null&&V.temperature<18;return d`<button
              class="room ${r?"lit":""}"
              ?disabled=${V.lights.length===0}
              aria-pressed=${r?"true":"false"}
              @click=${()=>this._toggleRoom(V)}
            >
              <span class="rtop"><b>${V.name}</b><span class="rl">${h(r?N5:j2,18)}</span></span>
              <span class="display rtemp">${V.temperature!==null?d`${h(W5,16)} ${V.temperature.toFixed(1)} °C`:"\u2014"}</span>
              <span class="muted small">${V.humidity!==null?d`${h(G5,14)} ${Math.round(V.humidity)} %`:V.lights.length?`${V.lights.length} light${V.lights.length===1?"":"s"}`:""}</span>
              <span class="comfort ${M?"warm":n?"cold":""}">${V.temperature===null?r?"Lights on":"Lights off":M?"Warm":n?"Chilly":"Comfortable"}</span>
            </button>`})}
        </div>
      </section>
    `}_mediaCard(){let t=Object.values(this.hass.states).filter(V=>V!==void 0&&V.entity_id.startsWith("media_player.")&&(V.state==="playing"||V.state==="paused"));return t.length===0?c:d`
      <section class="panel card">
        <div class="row"><h2 class="heading">Now playing</h2></div>
        <div class="media">
          ${t.map(V=>{let r=d1(V,"entity_picture"),M=d1(V,"media_title")??"",n=d1(V,"media_series_title"),l=d1(V,"media_duration"),A=d1(V,"media_position"),m=l&&A!==void 0?Math.min(100,A/l*100):0;return d`<div class="now-playing">
              ${r?d`<img src=${this.hass.hassUrl(r)} alt="" />`:d`<div class="poster"></div>`}
              <div class="np-text">
                <p class="label amber">${V.state==="paused"?"Paused":"Playing"} · ${this._name(V)}</p>
                <p class="np-title">${n??M}</p>
                ${n?d`<p class="muted small">${M}</p>`:c}
                <div class="bar"><div style="width:${m}%"></div></div>
              </div>
            </div>`})}
        </div>
      </section>
    `}render(){let t=L3(this.hass);return d`
      <div class="top">
        ${this._weatherCard()} ${this._liveCard(t)}
        <div class="side">${this._doorCard()} ${this._controlsCard()}</div>
      </div>
      ${this._roomsCard(t)} ${this._mediaCard()}
    `}static{this.styles=[W,F`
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
    `]}};U("hp-overview",N0);var vV=3e3,e8=48,xV=4e3,I0=class extends E{constructor(){super();this._eventKey="";this.now=new Date,this._tick=0}static{this.properties={hass:{attribute:!1},config:{attribute:!1},now:{attribute:!1},_tick:{state:!0},_activity:{state:!0},_confirm:{state:!0}}}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>{document.visibilityState==="visible"&&(this._tick+=1)},vV)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer),window.clearTimeout(this._confirmTimer)}_eventIds(){return[this.config.doorbell_entity,this.config.motion_entity].filter(V=>!!V)}_sensor(){return i3(this.hass,[this.config.doorbell_entity,this.config.motion_entity,this.config.camera_entity])}willUpdate(V){if(!V.has("hass")||!this.hass)return;let r=[...this._eventIds(),this._sensor()?.entity_id??""].map(M=>`${M}=${this.hass.states[M]?.state??""}`).join(",");r!==this._eventKey&&(this._eventKey=r,this._loadActivity())}async _loadActivity(){let V=this._eventIds(),r=this._sensor()?.entity_id;if(V.length===0&&!r){this._activity=[];return}let M=new Date(Date.now()-e8*36e5);try{let[n,l]=await Promise.all([V.length?this.hass.callWS({type:"logbook/get_events",start_time:M.toISOString(),entity_ids:V}):Promise.resolve([]),r?this.hass.callWS({type:"history/history_during_period",start_time:M.toISOString(),entity_ids:[r],minimal_response:!1,no_attributes:!1,significant_changes_only:!1}):Promise.resolve({})]),A=n.filter(u=>u.state!==void 0&&u.state!=="unavailable"&&u.state!=="unknown").map(u=>({kind:u.entity_id===this.config.doorbell_entity?"ring":"motion",when:new Date(u.when*1e3)})),m=V8(r?l[r]??[]:[]).filter(u=>u.when>=M);this._activity=H8(A,m)}catch(n){console.warn("home-panel: activity",n),this._activity=[]}}_confirmThen(V,r){if(this._confirm!==V){this._confirm=V,window.clearTimeout(this._confirmTimer),this._confirmTimer=window.setTimeout(()=>{this._confirm=void 0},xV);return}this._confirm=void 0,r()}_call(V,r,M,n={}){this.hass.callService(V,r,n,{entity_id:M})}_volume(V){let r=y(V,"min")??0,M=y(V,"max")??100,n=y(V,"step")??1;return d`<label class="volume">
      <span class="row small">${h(e9,16)} ${D(V)}<span class="spacer"></span><b>${V.state}</b></span>
      <input
        type="range"
        min=${r}
        max=${M}
        step=${n}
        .value=${V.state}
        ?disabled=${!N(V)}
        @change=${l=>this._call("number","set_value",V.entity_id,{value:Number(l.target.value)})}
      />
    </label>`}_camera(){let V=this.config.camera_entity?this.hass.states[this.config.camera_entity]:void 0;if(!V)return c;let r=y(V,"entity_picture"),M=this.hass.entities[V.entity_id]?.device_id,n=M?p1(this.hass,M):[],l=n.find(g=>y(g,"device_class")==="battery"),A=n.filter(g=>k(g.entity_id)==="switch"),m=n.filter(g=>k(g.entity_id)==="number"&&g.entity_id.includes("volume")),u=this.config.doorbell_entity?this.hass.states[this.config.doorbell_entity]:void 0,f=this.config.motion_entity?this.hass.states[this.config.motion_entity]:void 0,Z=this._sensor(),O=(g,X)=>{let J1=a3(g,X,Z);return J1?x1(J1.toISOString(),this.now):"\u2013"};return d`<section class="panel card camera-card">
      <div class="row">
        <h2 class="heading">${M?A1(this.hass,M):D(V)}</h2>
        <span class="spacer"></span>
        ${l?d`<span class="chip ${Number(l.state)<=20?"bad":""}">${h(x2,14)} ${l.state}%</span>`:c}
      </div>
      <button class="camera" aria-label="Watch the live view" @click=${()=>i1(this,V.entity_id)}>
        ${r&&N(V)?d`<img src=${`${this.hass.hassUrl(r)}&t=${this._tick}`} alt="Front door camera snapshot" />
              <span class="live">${h(s1,18)} Watch live</span>`:d`<span class="cam-empty">${h(F5,40)}<span>Camera unavailable</span><span class="tiny">Re-authenticate the camera's integration if this persists.</span></span>`}
      </button>
      <div class="facts">
        <div class="tile"><p class="label">${h(R5,14)} Last ring</p><p class="stat">${O("ring",u)}</p></div>
        <div class="tile"><p class="label">${h(J3,14)} Last motion</p><p class="stat">${O("motion",f)}</p></div>
      </div>
      ${A.map(g=>{let X=g.state==="on";return d`<div class="item">
          <span class="grow">${D(g)}</span>
          <button class="btn ${X?"on":""}" ?disabled=${!N(g)} aria-pressed=${X?"true":"false"} @click=${()=>this._call("homeassistant","toggle",g.entity_id)}>
            ${X?"On":"Off"}
          </button>
        </div>`})}
      ${m.map(g=>this._volume(g))}
    </section>`}_activityCard(){let V=this.hass.config.time_zone,r=this._activity,M="";return d`<section class="panel card">
      <div class="row"><h2 class="heading">Activity</h2><span class="spacer"></span><span class="label">Last ${e8} hours</span></div>
      ${r?r.length===0?d`<p class="empty">No rings or motion.</p>`:d`<div class="list timeline">
              ${r.slice(0,40).map(n=>{let l=g2(n.when,this.now,V),A=l!==M?d`<p class="label day">${l}</p>`:c;return M=l,d`${A}<div class="item ${n.kind}">
                  <span class="dot">${h(n.kind==="ring"?R5:J3,18)}</span>
                  <span class="grow">${n.kind==="ring"?"Doorbell rang":"Motion at the door"}</span>
                  <span class="muted small">${j(n.when,V)}</span>
                </div>`})}
            </div>`:d`<p class="empty">Loading…</p>`}
    </section>`}_sirensCard(){let V=d0(this.hass,"siren").map(M=>this.hass.states[M]).filter(M=>M!==void 0);if(V.length===0)return c;let r=V.filter(M=>M.state==="on");return d`<section class="panel card">
      <div class="row">
        <h2 class="heading">Sirens</h2>
        <span class="spacer"></span>
        ${r.length?d`<button class="btn danger" @click=${()=>r.forEach(M=>this._call("siren","turn_off",M.entity_id))}>
              ${h(F1,18)} Silence all
            </button>`:c}
      </div>
      <div class="list">
        ${V.map(M=>{let n=M.state==="on",l=`siren:${M.entity_id}`,A=this.hass.entities[M.entity_id]?.device_id,m=A?p1(this.hass,A).find(u=>k(u.entity_id)==="select"&&u.entity_id.includes("sound")):void 0;return d`<div class="item ${n?"sounding":""}">
            <span class=${n?"red":"muted"}>${h(R5,22)}</span>
            <div class="grow">
              <p>${D(M)}</p>
              <p class="muted tiny">${N(M)?n?"Sounding":m?`Sound: ${m.state}`:"Quiet":"Offline"}</p>
            </div>
            ${n?d`<button class="btn danger" @click=${()=>this._call("siren","turn_off",M.entity_id)}>${h(F1,18)} Stop</button>`:d`<button class="btn" ?disabled=${!N(M)} @click=${()=>this._confirmThen(l,()=>this._call("siren","turn_on",M.entity_id))}>
                  ${this._confirm===l?"Tap again to sound":"Test"}
                </button>`}
            <button class="btn round" aria-label="More options" @click=${()=>i1(this,M.entity_id)}>${h(O1,18)}</button>
          </div>`})}
      </div>
    </section>`}_peopleCard(){let V=d0(this.hass,"person").map(M=>this.hass.states[M]).filter(M=>M!==void 0);if(V.length===0)return c;let r=V.filter(M=>M.state==="home").length;return d`<section class="panel card">
      <div class="row">
        <span class=${r?"green":"muted"}>${h(q4,26)}</span>
        <h2 class="heading">People</h2>
        <span class="spacer"></span>
        <span class="muted small">${r?`${r} home`:"Nobody home"}</span>
      </div>
      <div class="people">
        ${V.map(M=>{let n=y(M,"entity_picture"),l=M.state==="home";return d`<div class="person ${l?"home":""}">
            ${n?d`<img src=${this.hass.hassUrl(n)} alt="" />`:d`<span class="avatar">${h(l?n4:s4,28)}</span>`}
            <b>${D(M)}</b>
            <span class="muted tiny">${this.hass.formatEntityState?.(M)??M.state}</span>
          </div>`})}
      </div>
    </section>`}render(){return d`
      <div class="columns">
        ${this._camera()}
        <div class="stack">${this._peopleCard()} ${this._activityCard()}</div>
      </div>
      ${this._sirensCard()}
    `}static{this.styles=[W,q,F`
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
    `]}};U("hp-security-view",I0);var p5=["critical","high","medium","low","unknown"];function L8(a){let t=new Map;for(let V of a){let r=t.get(V.group)??[];r.push(V),t.set(V.group,r)}return[...t.entries()].sort(([V],[r])=>V===""?1:r===""?-1:V.localeCompare(r))}function A5(a){return/^[a-z]+-[a-z]+-([a-z]+\d+)$/i.exec(a)?.[1]??a}function t8(a,t){let V=new Map,r=[];for(let M of t){let n=M.kind==="ping"?a.find(l=>!V.has(l)&&(M.name===l||A5(M.name)===A5(l))):void 0;n?V.set(n,M):r.push(M)}return{pings:V,rest:r}}function r8(a){let t=Math.max(1,...a.filter(V=>V!==null));return a.map(V=>V===null?null:Math.max(.08,V/t))}function z0(a){return a===null?"\u2013":a>=1e3?`${(a/1e3).toFixed(1)} s`:`${Math.round(a)} ms`}function W0(a){return a===null?"\u2013":a===100?"100%":`${a.toFixed(a>=99?2:1)}%`}function i8(a,t=75,V=90){return a===null?"":a>=V?"bad":a>=t?"warm":""}function a8(a){return p5.reduce((t,V)=>t+a.security[V],0)}function M8(a){let t={critical:0,high:0,medium:0,low:0,unknown:0,upgrades:0};for(let V of a){for(let r of p5)t[r]+=V.security[r];t.upgrades+=V.upgrades.major+V.upgrades.minor}return t}function o8(a){return a.days_left<=30?"bad":a.days_left<=60?"warm":"good"}function n8(a){return a<0?`expired ${-a} day${a===-1?"":"s"} ago`:`${a} day${a===1?"":"s"}`}function M3(a){return a===null?"":new Date(a*1e3).toISOString()}var hV=3e4,fV={ping:"Ping",tcp:"TCP",http:"HTTP"},s8=6,U0=class extends E{static{this.properties={hass:{attribute:!1},now:{attribute:!1},_data:{state:!0},_error:{state:!0},_open:{state:!0},_allCredentials:{state:!0}}}constructor(){super(),this.now=new Date,this._error=!1,this._open=new Set,this._allCredentials=!1}connectedCallback(){super.connectedCallback(),this._load(),this._timer=window.setInterval(()=>{document.visibilityState==="visible"&&this._load()},hV)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer)}async _load(){if(this.hass)try{this._data=await this.hass.callWS({type:"home_panel/servers"}),this._error=!1}catch(t){console.warn("home-panel: servers",t),this._error=!0}}_toggle(t){let V=new Set(this._open);V.has(t)?V.delete(t):V.add(t),this._open=V}_summary(t){let V=t.checks,r=V.filter(f=>f.status==="down").length,M=t.grafana,n=M?.alerts.length??0,l=M?.hosts??[],A=l.filter(f=>!f.reporting).length,m=l.flatMap(f=>f.apps).filter(f=>!f.up).length,u=r===0&&n===0&&A===0&&m===0;return d`<section class="panel card hero ${u?"ok":"bad"}">
      <div class="row">
        <span class=${u?"green":"red"}>${h(J2,30)}</span>
        <div class="grow">
          <h2 class="heading">${u?"Everything is up":"Something needs a look"}</h2>
          <p class="muted small">Checks run from Home Assistant every minute. Grafana metrics refresh every 2 minutes.</p>
        </div>
      </div>
      <div class="chips">
        ${V.length?d`<span class="chip ${r?"bad":"good"}">${V.length-r}/${V.length} checks up</span>`:c}
        ${M?d`<span class="chip ${A?"bad":"good"}">${l.length-A}/${l.length} servers reporting</span>
              <span class="chip ${m?"bad":"good"}">${m?`${m} app${m===1?"":"s"} down`:"All apps up"}</span>
              <span class="chip ${n?"warm":"good"}">${n?`${n} alert${n===1?"":"s"} firing`:"No alerts"}</span>`:c}
      </div>
    </section>`}_alerts(t){return t.alerts.length===0?c:d`<section class="panel card warn">
      <div class="row">
        <span class="red">${h(d4,24)}</span>
        <h2 class="heading">Firing alerts</h2>
      </div>
      <div class="list">
        ${t.alerts.map(V=>d`<div class="item">
            <span class="chip ${V.severity==="critical"?"bad":"warm"}">${V.severity}</span>
            <span class="grow ellipsis"><b>${V.name}</b></span>
            <span class="muted small">${[V.application,V.host?A5(V.host):""].filter(Boolean).join(" \xB7 ")}</span>
          </div>`)}
      </div>
    </section>`}_spark(t){let V=r8(t.history);return d`<div class="spark" aria-hidden="true">
      ${V.map(r=>r===null?d`<i class="fail"></i>`:d`<i style="height:${Math.round(r*100)}%"></i>`)}
    </div>`}_checkDetail(t){if(t.status==="pending")return"Waiting for the first run";let V=t.since?` \xB7 ${t.status==="up"?"up":"down"} since ${x1(M3(t.since),this.now).replace(/ ago$/,"")}`:"";return`${t.detail}${V}`}_checks(t,V){return t.length===0?V?c:d`<section class="panel empty-card">
            Add ping, TCP or HTTP checks in Settings → Devices & services → Home Panel → Configure → <b>Add a server check</b>.
          </section>`:d`<section class="panel card">
      <div class="row">
        <span class="cyan">${h(B4,24)}</span>
        <h2 class="heading">Checks</h2>
        <span class="spacer"></span>
        <span class="label">Latency · last hour</span>
      </div>
      <div class="grid checks" style="--min: 290px">
        ${L8(t).map(([r,M])=>d`<div class="tile group-card ${M.some(n=>n.status==="down")?"has-down":""}">
            <p class="label">${r||"Other"}</p>
            ${M.map(n=>d`<div class="crow check" title="${n.target}\n${this._checkDetail(n)}">
                <span class="dot ${n.status}"></span>
                <span class="grow ellipsis">${n.name} <span class="muted tiny">${fV[n.kind]}</span></span>
                ${n.uptime!==null&&n.uptime<100?d`<span class="amber tiny">${W0(n.uptime)}</span>`:c}
                ${this._spark(n)}
                <b class="lat ${n.status==="down"?"red":""}">${n.status==="down"?"down":z0(n.latency_ms)}</b>
              </div>`)}
          </div>`)}
      </div>
    </section>`}_meter(t,V,r=""){return d`<div class="metric">
      <div class="row"><span class="muted small grow">${t}</span><b class="small">${V===null?"\u2013":`${V.toFixed(0)}%`}</b></div>
      <div class="meter ${i8(V)}"><div style="width:${V??0}%"></div></div>
      ${r?d`<p class="muted tiny">${r}</p>`:c}
    </div>`}_host(t,V){let r=this._open.has(t.host),M=t.apps.filter(A=>!A.up),n=V?.status==="down",l=t.reporting&&!n;return d`<div class="tile host ${l?"":"silent"}">
      <div class="row">
        <span class="dot ${l?"up":"down"}"></span>
        <b class="grow">${A5(t.host)}</b>
        <span class="muted tiny">${t.reporting?t.uptime!==null?`up ${M2(t.uptime)}`:"":"not reporting"}</span>
      </div>
      ${V?d`<div class="crow ping" title="${V.target}\n${this._checkDetail(V)}">
            <span class="muted tiny grow">Ping ${V.uptime!==null?`\xB7 ${W0(V.uptime)}`:""}</span>
            ${this._spark(V)}
            <b class="lat ${n?"red":""}">${n?"down":z0(V.latency_ms)}</b>
          </div>`:c}
      ${this._meter("CPU",t.cpu,t.load!==null?`load ${t.load} \xB7 ${t.cores} cores`:"")}
      ${this._meter("Memory",t.memory,t.memory_total?`of ${w1(t.memory_total)}`:"")}
      ${this._meter("Disk",t.disk,t.disk_total?`of ${w1(t.disk_total)}`:"")}
      ${t.apps.length?d`<div class="apps">
            ${t.apps.map(A=>d`<span class="chip ${A.up?"good":"bad"}">${A.name}</span>`)}
          </div>`:c}
      ${M.length?d`<p class="red tiny">${M.map(A=>A.name).join(", ")} down</p>`:c}
      ${t.containers.length?d`<button class="btn toggle" @click=${()=>this._toggle(t.host)} aria-expanded=${r?"true":"false"}>
              ${h(_4,18)} ${t.containers.length} containers ${h(r?f4:x4,18)}
            </button>
            ${r?d`<div class="containers">
                  ${t.containers.map(A=>d`<div class="crow">
                      <span class="grow ellipsis" title=${A.name}>${A.name}</span>
                      <span class="muted tiny">${A.cpu===null?"\u2013":`${A.cpu}%`}</span>
                      <span class="small">${A.memory===null?"\u2013":w1(A.memory,0)}</span>
                    </div>`)}
                </div>`:c}`:c}
    </div>`}_hosts(t,V){return t.hosts.length===0?c:d`<section class="panel card">
      <div class="row">
        <span class="violet">${h(J2,24)}</span>
        <h2 class="heading">Servers</h2>
      </div>
      <div class="grid" style="--min: 230px">${t.hosts.map(r=>this._host(r,V.get(r.host)))}</div>
    </section>`}_dependencies(t){let V=t.dependencies;if(V.length===0)return c;let r=M8(V);return d`<section class="panel card">
      <div class="row">
        <span class="amber">${h(z4,24)}</span>
        <h2 class="heading">Dependencies</h2>
        <span class="spacer"></span>
        ${t.dependencies_checked?d`<span class="label">Checked ${x1(M3(t.dependencies_checked),this.now)}</span>`:c}
      </div>
      <div class="chips">
        ${p5.filter(M=>r[M]>0).map(M=>d`<span class="chip sev-${M}">${r[M]} ${M}</span>`)}
        <span class="chip">${r.upgrades} upgrades</span>
      </div>
      <div class="list">
        ${V.map(M=>d`<div class="item repo">
            <span class="grow ellipsis"><b>${M.repository}</b> <span class="muted tiny">${M.branch}</span></span>
            <span class="sev">
              ${a8(M)===0?d`<span class="muted tiny">no security fixes</span>`:p5.filter(n=>M.security[n]>0).map(n=>d`<span class="pill sev-${n}" title=${n}>${M.security[n]}</span>`)}
            </span>
            <span class="muted tiny ups">
              ${M.upgrades.major?d`<b class="amber">${M.upgrades.major} major</b> · `:c}${M.upgrades.minor} minor
            </span>
          </div>`)}
      </div>
    </section>`}_credentials(t){let V=t.credentials;if(V.length===0)return c;let r=this._allCredentials?V:V.slice(0,s8);return d`<section class="panel card">
      <div class="row">
        <span class="cyan">${h(T4,24)}</span>
        <h2 class="heading">Entra credentials</h2>
        <span class="spacer"></span>
        ${t.credentials_checked?d`<span class="label">Checked ${x1(M3(t.credentials_checked),this.now)}</span>`:c}
      </div>
      <div class="list">
        ${r.map(M=>d`<div class="item">
            <div class="grow">
              <p class="ellipsis"><b>${M.app}</b></p>
              <p class="muted tiny ellipsis">${M.kind} · ${M.name}</p>
            </div>
            <span class="chip ${o8(M)}">${n8(M.days_left)}</span>
          </div>`)}
      </div>
      ${V.length>s8?d`<button class="btn toggle" @click=${()=>this._allCredentials=!this._allCredentials}>
            ${this._allCredentials?"Show fewer":`Show all ${V.length}`}
          </button>`:c}
    </section>`}render(){let t=this._data;if(!t)return this._error?d`<section class="panel empty-card">Couldn't load the Servers page.</section>`:d`<section class="panel empty-card">Loading servers…</section>`;let V=t.grafana,r=V?.hosts??[],{pings:M,rest:n}=t8(r.map(l=>l.host),t.checks);return d`
      ${this._summary(t)}
      ${V?this._alerts(V):c}
      ${V?this._hosts(V,M):c}
      ${this._checks(n,M.size>0)}
      ${t.grafana_error?d`<section class="panel card warn"><p class="small">Grafana: ${t.grafana_error}</p></section>`:c}
      ${t.grafana_configured?c:d`<section class="panel empty-card">
            Connect Grafana in Home Panel → Configure → <b>Grafana metrics</b> to see server load, containers, alerts,
            dependencies and Entra credentials.
          </section>`}
      ${V?d`<div class="columns">${this._dependencies(V)} ${this._credentials(V)}</div>`:c}
    `}static{this.styles=[W,q,F`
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
    `]}};U("hp-servers-view",U0);var o3=20;function d8(a){let t=[];for(let V of Object.values(a.states)){if(!V||k(V.entity_id)!=="sensor"||y(V,"device_class")!=="battery")continue;let r=Number.parseFloat(V.state);if(!Number.isFinite(r))continue;let M=a.entities[V.entity_id]?.device_id;t.push({entity:V,name:M?A1(a,M):D(V),level:r})}return t.sort((V,r)=>V.level-r.level)}var ZV=new Set(["update","button","event","scene","notify","image","tts","stt"]);function l8(a){let t=new Map;for(let r of Object.values(a.entities)){if(!r?.device_id||r.entity_category||r.hidden||ZV.has(k(r.entity_id)))continue;let M=a.states[r.entity_id];if(!M)continue;let n=t.get(r.device_id)??{total:0,down:[]};n.total+=1,M.state==="unavailable"&&n.down.push(M.entity_id),t.set(r.device_id,n)}let V=[];for(let[r,M]of t)M.total>0&&M.down.length===M.total&&V.push({deviceId:r,name:A1(a,r),entities:M.down});return V.sort((r,M)=>r.name.localeCompare(M.name))}function A8(a){return Object.values(a.states).filter(t=>t!==void 0&&k(t.entity_id)==="update"&&t.state==="on").sort((t,V)=>D(t).localeCompare(D(V)))}var G0=class extends E{static{this.properties={hass:{attribute:!1},now:{attribute:!1}}}constructor(){super(),this.now=new Date}_sensor(t){return this.hass.states[t]}_updates(){let t=A8(this.hass);return d`<section class="panel card">
      <div class="row">
        <span class=${t.length?"amber":"green"}>${h(I4,24)}</span>
        <h2 class="heading">Updates</h2>
        <span class="spacer"></span>
        <span class="chip ${t.length?"warm":"good"}">${t.length||"Up to date"}</span>
      </div>
      ${t.length===0?d`<p class="empty">Everything is up to date.</p>`:d`<div class="list">
            ${t.map(V=>d`<button class="item link" @click=${()=>i1(this,V.entity_id)}>
                <span class="grow ellipsis">${y(V,"title")||D(V)}</span>
                <span class="muted small">${y(V,"installed_version")??""} → <b class="amber">${y(V,"latest_version")??""}</b></span>
              </button>`)}
          </div>
          <p class="muted tiny">Tap an update to read its release notes and install it.</p>`}
    </section>`}_when(t){if(!N(t))return"\u2013";let V=new Date(t.state);if(!Number.isFinite(V.getTime()))return t.state;let r=this.hass.config.time_zone;return`${g2(V,this.now,r)} ${j(V,r)}`}_backups(){let t=this._sensor("sensor.backup_last_successful_automatic_backup"),V=this._sensor("sensor.backup_next_scheduled_automatic_backup"),r=this._sensor("sensor.backup_last_successful_automatic_backup_size"),M=this._sensor("sensor.backup_backup_manager_state");if(!t&&!V)return c;let n=N(t)?new Date(t.state):null,l=!n||this.now.getTime()-n.getTime()>2*864e5,A=m=>m?this.hass.formatEntityState?.(m)??m.state:"\u2013";return d`<section class="panel card">
      <div class="row">
        <span class=${l?"red":"green"}>${h(l4,24)}</span>
        <h2 class="heading">Backups</h2>
        <span class="spacer"></span>
        <span class="chip ${l?"bad":"good"}">${l?"Overdue":"OK"}</span>
      </div>
      <div class="facts">
        <div class="tile"><p class="label">Last backup</p><p class="stat">${n?x1(n.toISOString(),this.now):"Never"}</p></div>
        <div class="tile"><p class="label">Next</p><p class="stat">${this._when(V)}</p></div>
        <div class="tile"><p class="label">Size</p><p class="stat">${N(r)?`${Number(r.state).toFixed(0)} MiB`:"\u2013"}</p></div>
        <div class="tile"><p class="label">Status</p><p class="stat">${A(M)}</p></div>
      </div>
    </section>`}_network(){let t=Object.values(this.hass.states).find(n=>n!==void 0&&k(n.entity_id)==="binary_sensor"&&n.entity_id.includes("wan_status")),V=Object.values(this.hass.states).filter(n=>n!==void 0&&y(n,"device_class")==="data_rate"&&k(n.entity_id)==="sensor");if(!t&&V.length===0)return c;let r=t?.state==="on",M=n=>{let l=Number.parseFloat(n.state),A=y(n,"unit_of_measurement")??"",m={"B/s":1,"KiB/s":1024,"kB/s":1e3,"MiB/s":1024**2,"MB/s":1e3**2};return Number.isFinite(l)?l*(m[A]??1):0};return d`<section class="panel card">
      <div class="row">
        <span class=${r?"green":"red"}>${h(j4,24)}</span>
        <h2 class="heading">Internet</h2>
        <span class="spacer"></span>
        ${t?d`<span class="chip ${r?"good":"bad"}">${r?"Connected":"Down"}</span>`:c}
      </div>
      <div class="facts">
        ${V.map(n=>d`<div class="tile">
            <p class="label">${D(n).replace(/^.*?(download|upload)/i,"$1")}</p>
            <p class="stat">${N(n)?S2(M(n)):"\u2013"}</p>
          </div>`)}
      </div>
    </section>`}_offline(){let t=l8(this.hass);return d`<section class="panel card">
      <div class="row">
        <span class=${t.length?"red":"green"}>${h(t.length?j3:v4,24)}</span>
        <h2 class="heading">Devices</h2>
        <span class="spacer"></span>
        <span class="chip ${t.length?"bad":"good"}">${t.length?`${t.length} offline`:"All online"}</span>
      </div>
      ${t.length===0?d`<p class="empty">Every device is responding.</p>`:d`<div class="list">
            ${t.map(V=>d`<button class="item link" @click=${()=>V.entities[0]&&i1(this,V.entities[0])}>
                <span class="red">${h(j3,18)}</span>
                <span class="grow ellipsis">${V.name}</span>
                <span class="muted tiny">${V.entities.length} entit${V.entities.length===1?"y":"ies"}</span>
              </button>`)}
          </div>`}
    </section>`}_batteries(){let t=d8(this.hass);if(t.length===0)return c;let V=t.filter(r=>r.level<=o3).length;return d`<section class="panel card">
      <div class="row">
        <span class=${V?"red":"green"}>${h(V?m4:x2,24)}</span>
        <h2 class="heading">Batteries</h2>
        <span class="spacer"></span>
        <span class="chip ${V?"bad":"good"}">${V?`${V} low`:"All good"}</span>
      </div>
      <div class="list">
        ${t.map(r=>d`<div class="item">
            <div class="grow">
              <div class="row"><span class="grow ellipsis">${r.name}</span><b class=${r.level<=o3?"red":""}>${r.level}%</b></div>
              <div class="meter ${r.level<=o3?"bad":r.level<=40?"warm":""}"><div style="width:${r.level}%"></div></div>
            </div>
          </div>`)}
      </div>
    </section>`}render(){return d`
      <div class="columns">${this._updates()} ${this._backups()}</div>
      <div class="columns">${this._offline()} ${this._batteries()} ${this._network()}</div>
    `}static{this.styles=[W,q,F`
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
    `]}};U("hp-system-view",G0);function Y1(a,t){return a?.attributes[t]}var Q0=class extends E{static{this.properties={hass:{attribute:!1},config:{attribute:!1},hourly:{attribute:!1},daily:{attribute:!1},nowcast:{attribute:!1}}}constructor(){super(),this.hourly=[],this.daily=[]}_nowcastChart(t){let V=this.hass.config.time_zone,r=Math.max(1,...t.steps.map(M=>M.precipitation));return d`
      <div class="nowcast">
        ${t.steps.map((M,n)=>d`<div class="bar-col" title="${M.precipitation} mm">
            <div class="bar" style="height:${Math.max(2,M.precipitation/r*100)}%"></div>
            <span>${n%2===0?a5(M.time,V):""}</span>
          </div>`)}
      </div>
    `}_daily(){if(this.daily.length===0)return c;let t=this.daily.map(A=>A.templow??A.temperature??0),V=this.daily.map(A=>A.temperature??0),r=Math.min(...t),M=Math.max(...V),n=Math.max(1,M-r),l=this.hass.config.time_zone;return d`
      <section class="panel card">
        <h2 class="heading">Next 7 days</h2>
        <ul class="days">
          ${this.daily.slice(0,7).map((A,m)=>{let u=A.templow??A.temperature??0,f=A.temperature??u;return d`<li>
              <span class="day">${m===0?"Today":I9(A.datetime,l)}</span>
              <span class="dicon">${h(o2(A.condition),22,a2(A.condition))}</span>
              <span class="low">${Math.round(u)}°</span>
              <span class="range">
                <span style="left:${(u-r)/n*100}%;right:${100-(f-r)/n*100}%"></span>
              </span>
              <span class="high">${Math.round(f)}°</span>
              <span class="pp">${A.precipitation?`${A.precipitation} mm`:""}</span>
            </li>`})}
        </ul>
      </section>
    `}render(){let t=this.config.weather_entity?this.hass.states[this.config.weather_entity]:void 0,V=this.hass.config.time_zone,r=Y1(t,"wind_bearing");return d`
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
            ${t?d`<div class="row">
                    <span class="cond">${h(o2(t.state),60)}</span>
                    <div>
                      <p class="display big">${Y1(t,"temperature")??"\u2013"}<small> °C</small></p>
                      <p class="muted">${a2(t.state)}</p>
                    </div>
                  </div>
                  <div class="facts">
                    <div class="tile"><p class="label">Humidity</p><p class="stat">${Y1(t,"humidity")??"\u2013"} %</p></div>
                    <div class="tile">
                      <p class="label">Wind</p>
                      <p class="stat">${h(X2,16)} ${Y1(t,"wind_speed")??"\u2013"} ${Y1(t,"wind_speed_unit")??""}${r!==void 0?` ${W9(r)}`:""}</p>
                    </div>
                    <div class="tile"><p class="label">Pressure</p><p class="stat">${Y1(t,"pressure")??"\u2013"} ${Y1(t,"pressure_unit")??""}</p></div>
                    <div class="tile"><p class="label">Dew point</p><p class="stat">${Y1(t,"dew_point")??"\u2013"}°</p></div>
                  </div>`:d`<p class="empty">Choose a weather entity in the integration's settings.</p>`}
          </section>
          <section class="panel card">
            <div class="row"><h2 class="heading">Rain · next 3 hours</h2>${h(L9,18)}</div>
            ${this.nowcast?d`<p class="summary ${this.nowcast.raining_now?"wet":""}">${this.nowcast.summary}</p>
                  ${this._nowcastChart(this.nowcast)}`:d`<p class="empty">Loading the rain forecast…</p>`}
          </section>
        </div>
      </div>
      ${this.hourly.length?d`<section class="panel card">
            <h2 class="heading">Next 24 hours</h2>
            <div class="hours">
              ${this.hourly.slice(0,24).map(M=>d`<div>
                  <span class="muted">${a5(M.datetime,V)}</span>
                  ${h(o2(M.condition),22)}
                  <b>${M.temperature!==void 0?Math.round(M.temperature):"\u2013"}°</b>
                  <span class="rain">${M.precipitation??0} mm</span>
                </div>`)}
            </div>
          </section>`:c}
      ${this._daily()}
    `}static{this.styles=[W,F`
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
    `]}};U("hp-weather-view",Q0);var c8=[{id:"overview",label:"Overview",icon:V9},{id:"lighting",label:"Lighting",icon:$4},{id:"climate",label:"Climate",icon:X4},{id:"appliances",label:"Appliances",icon:U5},{id:"security",label:"Security",icon:Y4},{id:"cleaning",label:"Cleaning",icon:Y2},{id:"media",label:"Media",icon:W4},{id:"calendar",label:"Calendar",icon:Q2},{id:"weather",label:"Weather",icon:n9},{id:"servers",label:"Servers",icon:J2,admin:!0},{id:"system",label:"System",icon:S4,admin:!0}],p8="home-panel:page";function m8(a){return c8.some(t=>t.id===a)}var SV=15e3,gV=10*6e4,K0=class extends E{constructor(){super();this._unsubs=[];this._started=!1;this.narrow=!1;let V=window.localStorage.getItem(p8);this._page=m8(V)?V:"overview",this._hourly=[],this._daily=[],this._now=new Date,F9()}static{this.properties={hass:{attribute:!1},narrow:{type:Boolean},_page:{state:!0},_config:{state:!0},_configError:{state:!0},_hourly:{state:!0},_daily:{state:!0},_nowcast:{state:!0},_now:{state:!0}}}connectedCallback(){super.connectedCallback(),this._clock=window.setInterval(()=>{this._now=new Date},SV),this._started&&this._start()}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._clock),this._stop()}willUpdate(V){V.has("hass")&&this.hass&&!this._started&&(this._started=!0,this._start())}updated(V){(V.has("_page")||V.has("narrow"))&&this.renderRoot.querySelector(".tabs .active")?.scrollIntoView({inline:"center",block:"nearest"})}_start(){this._loadConfig(),this._loadNowcast(),window.clearInterval(this._nowcastTimer),this._nowcastTimer=window.setInterval(()=>{this._loadNowcast()},gV)}_stop(){window.clearInterval(this._nowcastTimer);for(let V of this._unsubs)V.then(r=>r()).catch(()=>{});this._unsubs=[]}async _loadConfig(){if(this.hass)try{this._config=await this.hass.callWS({type:"home_panel/config"}),this._configError=void 0,this._subscribeForecasts()}catch(V){this._configError="Home Panel isn't set up. Add the Home Panel integration in Settings.",console.warn("home-panel: config",V)}}_subscribeForecasts(){let V=this.hass,r=this._config?.weather_entity;if(!(!V||!r))for(let M of["hourly","daily"])this._unsubs.push(V.connection.subscribeMessage(n=>{let l=n.forecast??[];M==="hourly"?this._hourly=l:this._daily=l},{type:"weather/subscribe_forecast",entity_id:r,forecast_type:M}).catch(n=>(console.warn(`home-panel: ${M} forecast`,n),()=>{})))}async _loadNowcast(){if(this.hass)try{this._nowcast=await this.hass.callWS({type:"home_panel/nowcast"})}catch(V){console.warn("home-panel: nowcast",V)}}_pages(){let V=this.hass?.user?.is_admin===!0;return c8.filter(r=>!r.admin||V)}_go(V){this._page=V,window.localStorage.setItem(p8,V),this.renderRoot.querySelector("main")?.scrollTo({top:0})}_onNavigate(V){m8(V.detail)&&this._go(V.detail)}_toggleMenu(){this.dispatchEvent(new Event("hass-toggle-menu",{bubbles:!0,composed:!0}))}_unavailableCount(){if(!this.hass)return 0;let V=[...this._config?.heater_entities??[],...this._config?.control_entities??[],...this._config?.status_entities??[]];return new Set(V).size===0?0:[...new Set(V)].filter(r=>{let M=this.hass?.states[r]?.state;return M===void 0||M==="unavailable"}).length}_header(){let V=this.hass;if(!V)return c;let r=V.config.time_zone,M=this._config?.weather_entity?V.states[this._config.weather_entity]:void 0,n=V.user?.name?.split(" ")[0];return d`
      <header class="panel header">
        ${this.narrow?d`<button class="icon-btn" @click=${this._toggleMenu} aria-label="Open Home Assistant menu">${h(N4)}</button>`:c}
        <span class="brand display">${this.narrow?j(this._now,r):"HOME"}</span>
        <span class="muted greet">${z9(this._now,r)}${n?`, ${n}`:""}</span>
        <span class="spacer"></span>
        ${M?d`<span class="fact"><span class="label">Outside</span> ${M.attributes.temperature} °C · ${a2(M.state)}</span>
              <span class="fact wide"><span class="label">Humidity</span> ${M.attributes.humidity} %</span>
              <span class="fact wide"><span class="label">Wind</span> ${M.attributes.wind_speed} ${M.attributes.wind_speed_unit}</span>`:c}
      </header>
    `}_nav(){let V=this.hass?.config.time_zone,r=this._unavailableCount();return d`
      <nav class="panel nav" aria-label="Home Panel pages">
        <div class="logo">${h(P4,40)}</div>
        ${this._pages().map(M=>d`<button
            class="nav-btn ${this._page===M.id?"active":""}"
            aria-current=${this._page===M.id?"page":"false"}
            @click=${()=>this._go(M.id)}
          >
            ${h(M.icon,20)}<span>${M.label}</span>
          </button>`)}
        <span class="spacer"></span>
        <div class="clock">
          <p class="display time">${j(this._now,V)}</p>
          <p class="muted date">${N9(this._now,V)}</p>
        </div>
        <div class="status">
          <span><b class="ok">●</b> Home Assistant connected</span>
          ${r?d`<span><b class="warn">●</b> ${r} panel device${r===1?"":"s"} offline</span>`:d`<span><b class="ok">●</b> All panel devices online</span>`}
        </div>
      </nav>
    `}_view(V){let r=this.hass;if(!r)return c;switch(this._pages().some(n=>n.id===this._page)?this._page:"overview"){case"lighting":return d`<hp-lighting-view .hass=${r}></hp-lighting-view>`;case"climate":return d`<hp-climate-view .hass=${r} .config=${V} .now=${this._now}></hp-climate-view>`;case"appliances":return d`<hp-appliances-view .hass=${r} .config=${V} .now=${this._now}></hp-appliances-view>`;case"security":return d`<hp-security-view .hass=${r} .config=${V} .now=${this._now}></hp-security-view>`;case"cleaning":return d`<hp-cleaning-view .hass=${r}></hp-cleaning-view>`;case"media":return d`<hp-media-view .hass=${r} .config=${V} .now=${this._now}></hp-media-view>`;case"calendar":return d`<hp-calendar-view .hass=${r} .config=${V} .now=${this._now}></hp-calendar-view>`;case"servers":return d`<hp-servers-view .hass=${r} .now=${this._now}></hp-servers-view>`;case"system":return d`<hp-system-view .hass=${r} .now=${this._now}></hp-system-view>`;case"weather":return d`<hp-weather-view
          .hass=${r}
          .config=${V}
          .hourly=${this._hourly}
          .daily=${this._daily}
          .nowcast=${this._nowcast}
        ></hp-weather-view>`;default:return d`<hp-overview
          .hass=${r}
          .config=${V}
          .hourly=${this._hourly}
          .nowcast=${this._nowcast}
          .now=${this._now}
          @hp-navigate=${this._onNavigate}
        ></hp-overview>`}}render(){if(!this.hass)return c;let V=this._configError?d`<section class="panel notice">${this._configError}</section>`:this._config?this._view(this._config):d`<section class="panel notice">Loading…</section>`;return d`
      <div class="layout ${this.narrow?"narrow":""}">
        ${this.narrow?c:this._nav()}
        <main>
          ${this._header()}
          ${this.narrow?d`<div class="tabs" role="tablist">
                ${this._pages().map(r=>d`<button
                    role="tab"
                    aria-selected=${this._page===r.id?"true":"false"}
                    class=${this._page===r.id?"active":""}
                    @click=${()=>this._go(r.id)}
                  >
                    ${h(r.icon,18)} ${r.label}
                  </button>`)}
              </div>`:c}
          ${V}
        </main>
      </div>
    `}static{this.styles=[W,F`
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
    `]}};U("home-panel",K0);export{K0 as HomePanel};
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
