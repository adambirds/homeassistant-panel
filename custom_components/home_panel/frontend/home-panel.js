var HH=Object.create;var s4=Object.defineProperty;var VH=Object.getOwnPropertyDescriptor;var eH=Object.getOwnPropertyNames;var LH=Object.getPrototypeOf,tH=Object.prototype.hasOwnProperty;var rH=(a,e)=>()=>{try{return e||a((e={exports:{}}).exports,e),e.exports}catch(V){throw e=0,V}};var iH=(a,e,V,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let o of eH(e))!tH.call(a,o)&&o!==V&&s4(a,o,{get:()=>e[o],enumerable:!(r=VH(e,o))||r.enumerable});return a};var aH=(a,e,V)=>(V=a!=null?HH(LH(a)):{},iH(e||!a||!a.__esModule?s4(V,"default",{value:a,enumerable:!0}):V,a));var i8=rH((i3,r8)=>{(function(a,e){typeof i3=="object"&&typeof r8<"u"?e(i3):typeof define=="function"&&define.amd?define(["exports"],e):(a=typeof globalThis<"u"?globalThis:a||self,e(a.leaflet={}))})(i3,(function(a){"use strict";var e="1.9.4";function V(C){var H,t,i,M;for(t=1,i=arguments.length;t<i;t++){M=arguments[t];for(H in M)C[H]=M[H]}return C}var r=Object.create||(function(){function C(){}return function(H){return C.prototype=H,new C}})();function o(C,H){var t=Array.prototype.slice;if(C.bind)return C.bind.apply(C,t.call(arguments,1));var i=t.call(arguments,2);return function(){return C.apply(H,i.length?i.concat(t.call(arguments)):arguments)}}var n=0;function s(C){return"_leaflet_id"in C||(C._leaflet_id=++n),C._leaflet_id}function A(C,H,t){var i,M,l,m;return m=function(){i=!1,M&&(l.apply(t,M),M=!1)},l=function(){i?M=arguments:(C.apply(t,arguments),setTimeout(m,H),i=!0)},l}function p(C,H,t){var i=H[1],M=H[0],l=i-M;return C===i&&t?C:((C-M)%l+l)%l+M}function c(){return!1}function f(C,H){if(H===!1)return C;var t=Math.pow(10,H===void 0?6:H);return Math.round(C*t)/t}function Z(C){return C.trim?C.trim():C.replace(/^\s+|\s+$/g,"")}function O(C){return Z(C).split(/\s+/)}function S(C,H){Object.prototype.hasOwnProperty.call(C,"options")||(C.options=C.options?r(C.options):{});for(var t in H)C.options[t]=H[t];return C.options}function J(C,H,t){var i=[];for(var M in C)i.push(encodeURIComponent(t?M.toUpperCase():M)+"="+encodeURIComponent(C[M]));return(!H||H.indexOf("?")===-1?"?":"&")+i.join("&")}var Y1=/\{ *([\w_ -]+) *\}/g;function Y0(C,H){return C.replace(Y1,function(t,i){var M=H[i];if(M===void 0)throw new Error("No value provided for variable "+t);return typeof M=="function"&&(M=M(H)),M})}var f1=Array.isArray||function(C){return Object.prototype.toString.call(C)==="[object Array]"};function s3(C,H){for(var t=0;t<C.length;t++)if(C[t]===H)return t;return-1}var c5="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function d3(C){return window["webkit"+C]||window["moz"+C]||window["ms"+C]}var X0=0;function J0(C){var H=+new Date,t=Math.max(0,16-(H-X0));return X0=H+t,window.setTimeout(C,t)}var l3=window.requestAnimationFrame||d3("RequestAnimationFrame")||J0,C7=window.cancelAnimationFrame||d3("CancelAnimationFrame")||d3("CancelRequestAnimationFrame")||function(C){window.clearTimeout(C)};function a1(C,H,t){if(t&&l3===J0)C.call(H);else return l3.call(window,o(C,H))}function m1(C){C&&C7.call(window,C)}var y8={__proto__:null,extend:V,create:r,bind:o,get lastId(){return n},stamp:s,throttle:A,wrapNum:p,falseFn:c,formatNum:f,trim:Z,splitWords:O,setOptions:S,getParamString:J,template:Y0,isArray:f1,indexOf:s3,emptyImageUrl:c5,requestFn:l3,cancelFn:C7,requestAnimFrame:a1,cancelAnimFrame:m1};function k1(){}k1.extend=function(C){var H=function(){S(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},t=H.__super__=this.prototype,i=r(t);i.constructor=H,H.prototype=i;for(var M in this)Object.prototype.hasOwnProperty.call(this,M)&&M!=="prototype"&&M!=="__super__"&&(H[M]=this[M]);return C.statics&&V(H,C.statics),C.includes&&(O8(C.includes),V.apply(null,[i].concat(C.includes))),V(i,C),delete i.statics,delete i.includes,i.options&&(i.options=t.options?r(t.options):{},V(i.options,C.options)),i._initHooks=[],i.callInitHooks=function(){if(!this._initHooksCalled){t.callInitHooks&&t.callInitHooks.call(this),this._initHooksCalled=!0;for(var l=0,m=i._initHooks.length;l<m;l++)i._initHooks[l].call(this)}},H},k1.include=function(C){var H=this.prototype.options;return V(this.prototype,C),C.options&&(this.prototype.options=H,this.mergeOptions(C.options)),this},k1.mergeOptions=function(C){return V(this.prototype.options,C),this},k1.addInitHook=function(C){var H=Array.prototype.slice.call(arguments,1),t=typeof C=="function"?C:function(){this[C].apply(this,H)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(t),this};function O8(C){if(!(typeof L>"u"||!L||!L.Mixin)){C=f1(C)?C:[C];for(var H=0;H<C.length;H++)C[H]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var l1={on:function(C,H,t){if(typeof C=="object")for(var i in C)this._on(i,C[i],H);else{C=O(C);for(var M=0,l=C.length;M<l;M++)this._on(C[M],H,t)}return this},off:function(C,H,t){if(!arguments.length)delete this._events;else if(typeof C=="object")for(var i in C)this._off(i,C[i],H);else{C=O(C);for(var M=arguments.length===1,l=0,m=C.length;l<m;l++)M?this._off(C[l]):this._off(C[l],H,t)}return this},_on:function(C,H,t,i){if(typeof H!="function"){console.warn("wrong listener type: "+typeof H);return}if(this._listens(C,H,t)===!1){t===this&&(t=void 0);var M={fn:H,ctx:t};i&&(M.once=!0),this._events=this._events||{},this._events[C]=this._events[C]||[],this._events[C].push(M)}},_off:function(C,H,t){var i,M,l;if(this._events&&(i=this._events[C],!!i)){if(arguments.length===1){if(this._firingCount)for(M=0,l=i.length;M<l;M++)i[M].fn=c;delete this._events[C];return}if(typeof H!="function"){console.warn("wrong listener type: "+typeof H);return}var m=this._listens(C,H,t);if(m!==!1){var v=i[m];this._firingCount&&(v.fn=c,this._events[C]=i=i.slice()),i.splice(m,1)}}},fire:function(C,H,t){if(!this.listens(C,t))return this;var i=V({},H,{type:C,target:this,sourceTarget:H&&H.sourceTarget||this});if(this._events){var M=this._events[C];if(M){this._firingCount=this._firingCount+1||1;for(var l=0,m=M.length;l<m;l++){var v=M[l],x=v.fn;v.once&&this.off(C,x,v.ctx),x.call(v.ctx||this,i)}this._firingCount--}}return t&&this._propagateEvent(i),this},listens:function(C,H,t,i){typeof C!="string"&&console.warn('"string" type argument expected');var M=H;typeof H!="function"&&(i=!!H,M=void 0,t=void 0);var l=this._events&&this._events[C];if(l&&l.length&&this._listens(C,M,t)!==!1)return!0;if(i){for(var m in this._eventParents)if(this._eventParents[m].listens(C,H,t,i))return!0}return!1},_listens:function(C,H,t){if(!this._events)return!1;var i=this._events[C]||[];if(!H)return!!i.length;t===this&&(t=void 0);for(var M=0,l=i.length;M<l;M++)if(i[M].fn===H&&i[M].ctx===t)return M;return!1},once:function(C,H,t){if(typeof C=="object")for(var i in C)this._on(i,C[i],H,!0);else{C=O(C);for(var M=0,l=C.length;M<l;M++)this._on(C[M],H,t,!0)}return this},addEventParent:function(C){return this._eventParents=this._eventParents||{},this._eventParents[s(C)]=C,this},removeEventParent:function(C){return this._eventParents&&delete this._eventParents[s(C)],this},_propagateEvent:function(C){for(var H in this._eventParents)this._eventParents[H].fire(C.type,V({layer:C.target,propagatedFrom:C.target},C),!0)}};l1.addEventListener=l1.on,l1.removeEventListener=l1.clearAllEventListeners=l1.off,l1.addOneTimeEventListener=l1.once,l1.fireEvent=l1.fire,l1.hasEventListeners=l1.listens;var k2=k1.extend(l1);function T(C,H,t){this.x=t?Math.round(C):C,this.y=t?Math.round(H):H}var H7=Math.trunc||function(C){return C>0?Math.floor(C):Math.ceil(C)};T.prototype={clone:function(){return new T(this.x,this.y)},add:function(C){return this.clone()._add(P(C))},_add:function(C){return this.x+=C.x,this.y+=C.y,this},subtract:function(C){return this.clone()._subtract(P(C))},_subtract:function(C){return this.x-=C.x,this.y-=C.y,this},divideBy:function(C){return this.clone()._divideBy(C)},_divideBy:function(C){return this.x/=C,this.y/=C,this},multiplyBy:function(C){return this.clone()._multiplyBy(C)},_multiplyBy:function(C){return this.x*=C,this.y*=C,this},scaleBy:function(C){return new T(this.x*C.x,this.y*C.y)},unscaleBy:function(C){return new T(this.x/C.x,this.y/C.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=H7(this.x),this.y=H7(this.y),this},distanceTo:function(C){C=P(C);var H=C.x-this.x,t=C.y-this.y;return Math.sqrt(H*H+t*t)},equals:function(C){return C=P(C),C.x===this.x&&C.y===this.y},contains:function(C){return C=P(C),Math.abs(C.x)<=Math.abs(this.x)&&Math.abs(C.y)<=Math.abs(this.y)},toString:function(){return"Point("+f(this.x)+", "+f(this.y)+")"}};function P(C,H,t){return C instanceof T?C:f1(C)?new T(C[0],C[1]):C==null?C:typeof C=="object"&&"x"in C&&"y"in C?new T(C.x,C.y):new T(C,H,t)}function Y(C,H){if(C)for(var t=H?[C,H]:C,i=0,M=t.length;i<M;i++)this.extend(t[i])}Y.prototype={extend:function(C){var H,t;if(!C)return this;if(C instanceof T||typeof C[0]=="number"||"x"in C)H=t=P(C);else if(C=o1(C),H=C.min,t=C.max,!H||!t)return this;return!this.min&&!this.max?(this.min=H.clone(),this.max=t.clone()):(this.min.x=Math.min(H.x,this.min.x),this.max.x=Math.max(t.x,this.max.x),this.min.y=Math.min(H.y,this.min.y),this.max.y=Math.max(t.y,this.max.y)),this},getCenter:function(C){return P((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,C)},getBottomLeft:function(){return P(this.min.x,this.max.y)},getTopRight:function(){return P(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(C){var H,t;return typeof C[0]=="number"||C instanceof T?C=P(C):C=o1(C),C instanceof Y?(H=C.min,t=C.max):H=t=C,H.x>=this.min.x&&t.x<=this.max.x&&H.y>=this.min.y&&t.y<=this.max.y},intersects:function(C){C=o1(C);var H=this.min,t=this.max,i=C.min,M=C.max,l=M.x>=H.x&&i.x<=t.x,m=M.y>=H.y&&i.y<=t.y;return l&&m},overlaps:function(C){C=o1(C);var H=this.min,t=this.max,i=C.min,M=C.max,l=M.x>H.x&&i.x<t.x,m=M.y>H.y&&i.y<t.y;return l&&m},isValid:function(){return!!(this.min&&this.max)},pad:function(C){var H=this.min,t=this.max,i=Math.abs(H.x-t.x)*C,M=Math.abs(H.y-t.y)*C;return o1(P(H.x-i,H.y-M),P(t.x+i,t.y+M))},equals:function(C){return C?(C=o1(C),this.min.equals(C.getTopLeft())&&this.max.equals(C.getBottomRight())):!1}};function o1(C,H){return!C||C instanceof Y?C:new Y(C,H)}function M1(C,H){if(C)for(var t=H?[C,H]:C,i=0,M=t.length;i<M;i++)this.extend(t[i])}M1.prototype={extend:function(C){var H=this._southWest,t=this._northEast,i,M;if(C instanceof Q)i=C,M=C;else if(C instanceof M1){if(i=C._southWest,M=C._northEast,!i||!M)return this}else return C?this.extend(I(C)||H1(C)):this;return!H&&!t?(this._southWest=new Q(i.lat,i.lng),this._northEast=new Q(M.lat,M.lng)):(H.lat=Math.min(i.lat,H.lat),H.lng=Math.min(i.lng,H.lng),t.lat=Math.max(M.lat,t.lat),t.lng=Math.max(M.lng,t.lng)),this},pad:function(C){var H=this._southWest,t=this._northEast,i=Math.abs(H.lat-t.lat)*C,M=Math.abs(H.lng-t.lng)*C;return new M1(new Q(H.lat-i,H.lng-M),new Q(t.lat+i,t.lng+M))},getCenter:function(){return new Q((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new Q(this.getNorth(),this.getWest())},getSouthEast:function(){return new Q(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(C){typeof C[0]=="number"||C instanceof Q||"lat"in C?C=I(C):C=H1(C);var H=this._southWest,t=this._northEast,i,M;return C instanceof M1?(i=C.getSouthWest(),M=C.getNorthEast()):i=M=C,i.lat>=H.lat&&M.lat<=t.lat&&i.lng>=H.lng&&M.lng<=t.lng},intersects:function(C){C=H1(C);var H=this._southWest,t=this._northEast,i=C.getSouthWest(),M=C.getNorthEast(),l=M.lat>=H.lat&&i.lat<=t.lat,m=M.lng>=H.lng&&i.lng<=t.lng;return l&&m},overlaps:function(C){C=H1(C);var H=this._southWest,t=this._northEast,i=C.getSouthWest(),M=C.getNorthEast(),l=M.lat>H.lat&&i.lat<t.lat,m=M.lng>H.lng&&i.lng<t.lng;return l&&m},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(C,H){return C?(C=H1(C),this._southWest.equals(C.getSouthWest(),H)&&this._northEast.equals(C.getNorthEast(),H)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function H1(C,H){return C instanceof M1?C:new M1(C,H)}function Q(C,H,t){if(isNaN(C)||isNaN(H))throw new Error("Invalid LatLng object: ("+C+", "+H+")");this.lat=+C,this.lng=+H,t!==void 0&&(this.alt=+t)}Q.prototype={equals:function(C,H){if(!C)return!1;C=I(C);var t=Math.max(Math.abs(this.lat-C.lat),Math.abs(this.lng-C.lng));return t<=(H===void 0?1e-9:H)},toString:function(C){return"LatLng("+f(this.lat,C)+", "+f(this.lng,C)+")"},distanceTo:function(C){return I1.distance(this,I(C))},wrap:function(){return I1.wrapLatLng(this)},toBounds:function(C){var H=180*C/40075017,t=H/Math.cos(Math.PI/180*this.lat);return H1([this.lat-H,this.lng-t],[this.lat+H,this.lng+t])},clone:function(){return new Q(this.lat,this.lng,this.alt)}};function I(C,H,t){return C instanceof Q?C:f1(C)&&typeof C[0]!="object"?C.length===3?new Q(C[0],C[1],C[2]):C.length===2?new Q(C[0],C[1]):null:C==null?C:typeof C=="object"&&"lat"in C?new Q(C.lat,"lng"in C?C.lng:C.lon,C.alt):H===void 0?null:new Q(C,H,t)}var P1={latLngToPoint:function(C,H){var t=this.projection.project(C),i=this.scale(H);return this.transformation._transform(t,i)},pointToLatLng:function(C,H){var t=this.scale(H),i=this.transformation.untransform(C,t);return this.projection.unproject(i)},project:function(C){return this.projection.project(C)},unproject:function(C){return this.projection.unproject(C)},scale:function(C){return 256*Math.pow(2,C)},zoom:function(C){return Math.log(C/256)/Math.LN2},getProjectedBounds:function(C){if(this.infinite)return null;var H=this.projection.bounds,t=this.scale(C),i=this.transformation.transform(H.min,t),M=this.transformation.transform(H.max,t);return new Y(i,M)},infinite:!1,wrapLatLng:function(C){var H=this.wrapLng?p(C.lng,this.wrapLng,!0):C.lng,t=this.wrapLat?p(C.lat,this.wrapLat,!0):C.lat,i=C.alt;return new Q(t,H,i)},wrapLatLngBounds:function(C){var H=C.getCenter(),t=this.wrapLatLng(H),i=H.lat-t.lat,M=H.lng-t.lng;if(i===0&&M===0)return C;var l=C.getSouthWest(),m=C.getNorthEast(),v=new Q(l.lat-i,l.lng-M),x=new Q(m.lat-i,m.lng-M);return new M1(v,x)}},I1=V({},P1,{wrapLng:[-180,180],R:6371e3,distance:function(C,H){var t=Math.PI/180,i=C.lat*t,M=H.lat*t,l=Math.sin((H.lat-C.lat)*t/2),m=Math.sin((H.lng-C.lng)*t/2),v=l*l+Math.cos(i)*Math.cos(M)*m*m,x=2*Math.atan2(Math.sqrt(v),Math.sqrt(1-v));return this.R*x}}),V7=6378137,A3={R:V7,MAX_LATITUDE:85.0511287798,project:function(C){var H=Math.PI/180,t=this.MAX_LATITUDE,i=Math.max(Math.min(t,C.lat),-t),M=Math.sin(i*H);return new T(this.R*C.lng*H,this.R*Math.log((1+M)/(1-M))/2)},unproject:function(C){var H=180/Math.PI;return new Q((2*Math.atan(Math.exp(C.y/this.R))-Math.PI/2)*H,C.x*H/this.R)},bounds:(function(){var C=V7*Math.PI;return new Y([-C,-C],[C,C])})()};function p3(C,H,t,i){if(f1(C)){this._a=C[0],this._b=C[1],this._c=C[2],this._d=C[3];return}this._a=C,this._b=H,this._c=t,this._d=i}p3.prototype={transform:function(C,H){return this._transform(C.clone(),H)},_transform:function(C,H){return H=H||1,C.x=H*(this._a*C.x+this._b),C.y=H*(this._c*C.y+this._d),C},untransform:function(C,H){return H=H||1,new T((C.x/H-this._b)/this._a,(C.y/H-this._d)/this._c)}};function P2(C,H,t,i){return new p3(C,H,t,i)}var m3=V({},I1,{code:"EPSG:3857",projection:A3,transformation:(function(){var C=.5/(Math.PI*A3.R);return P2(C,.5,-C,.5)})()}),w8=V({},m3,{code:"EPSG:900913"});function e7(C){return document.createElementNS("http://www.w3.org/2000/svg",C)}function L7(C,H){var t="",i,M,l,m,v,x;for(i=0,l=C.length;i<l;i++){for(v=C[i],M=0,m=v.length;M<m;M++)x=v[M],t+=(M?"L":"M")+x.x+" "+x.y;t+=H?y.svg?"z":"x":""}return t||"M0 0"}var c3=document.documentElement.style,u5="ActiveXObject"in window,k8=u5&&!document.addEventListener,t7="msLaunchUri"in navigator&&!("documentMode"in document),u3=S1("webkit"),r7=S1("android"),i7=S1("android 2")||S1("android 3"),P8=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),T8=r7&&S1("Google")&&P8<537&&!("AudioNode"in window),v3=!!window.opera,a7=!t7&&S1("chrome"),o7=S1("gecko")&&!u3&&!v3&&!u5,B8=!a7&&S1("safari"),M7=S1("phantom"),n7="OTransition"in c3,$8=navigator.platform.indexOf("Win")===0,s7=u5&&"transition"in c3,x3="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!i7,d7="MozPerspective"in c3,E8=!window.L_DISABLE_3D&&(s7||x3||d7)&&!n7&&!M7,T2=typeof orientation<"u"||S1("mobile"),R8=T2&&u3,F8=T2&&x3,l7=!window.PointerEvent&&window.MSPointerEvent,A7=!!(window.PointerEvent||l7),p7="ontouchstart"in window||!!window.TouchEvent,D8=!window.L_NO_TOUCH&&(p7||A7),N8=T2&&v3,I8=T2&&o7,z8=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,W8=(function(){var C=!1;try{var H=Object.defineProperty({},"passive",{get:function(){C=!0}});window.addEventListener("testPassiveEventSupport",c,H),window.removeEventListener("testPassiveEventSupport",c,H)}catch{}return C})(),U8=(function(){return!!document.createElement("canvas").getContext})(),h3=!!(document.createElementNS&&e7("svg").createSVGRect),G8=!!h3&&(function(){var C=document.createElement("div");return C.innerHTML="<svg/>",(C.firstChild&&C.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"})(),Q8=!h3&&(function(){try{var C=document.createElement("div");C.innerHTML='<v:shape adj="1"/>';var H=C.firstChild;return H.style.behavior="url(#default#VML)",H&&typeof H.adj=="object"}catch{return!1}})(),K8=navigator.platform.indexOf("Mac")===0,j8=navigator.platform.indexOf("Linux")===0;function S1(C){return navigator.userAgent.toLowerCase().indexOf(C)>=0}var y={ie:u5,ielt9:k8,edge:t7,webkit:u3,android:r7,android23:i7,androidStock:T8,opera:v3,chrome:a7,gecko:o7,safari:B8,phantom:M7,opera12:n7,win:$8,ie3d:s7,webkit3d:x3,gecko3d:d7,any3d:E8,mobile:T2,mobileWebkit:R8,mobileWebkit3d:F8,msPointer:l7,pointer:A7,touch:D8,touchNative:p7,mobileOpera:N8,mobileGecko:I8,retina:z8,passiveEvents:W8,canvas:U8,svg:h3,vml:Q8,inlineSvg:G8,mac:K8,linux:j8},m7=y.msPointer?"MSPointerDown":"pointerdown",c7=y.msPointer?"MSPointerMove":"pointermove",u7=y.msPointer?"MSPointerUp":"pointerup",v7=y.msPointer?"MSPointerCancel":"pointercancel",f3={touchstart:m7,touchmove:c7,touchend:u7,touchcancel:v7},x7={touchstart:HC,touchmove:v5,touchend:v5,touchcancel:v5},s2={},h7=!1;function q8(C,H,t){return H==="touchstart"&&CC(),x7[H]?(t=x7[H].bind(this,t),C.addEventListener(f3[H],t,!1),t):(console.warn("wrong event specified:",H),c)}function Y8(C,H,t){if(!f3[H]){console.warn("wrong event specified:",H);return}C.removeEventListener(f3[H],t,!1)}function X8(C){s2[C.pointerId]=C}function J8(C){s2[C.pointerId]&&(s2[C.pointerId]=C)}function f7(C){delete s2[C.pointerId]}function CC(){h7||(document.addEventListener(m7,X8,!0),document.addEventListener(c7,J8,!0),document.addEventListener(u7,f7,!0),document.addEventListener(v7,f7,!0),h7=!0)}function v5(C,H){if(H.pointerType!==(H.MSPOINTER_TYPE_MOUSE||"mouse")){H.touches=[];for(var t in s2)H.touches.push(s2[t]);H.changedTouches=[H],C(H)}}function HC(C,H){H.MSPOINTER_TYPE_TOUCH&&H.pointerType===H.MSPOINTER_TYPE_TOUCH&&t1(H),v5(C,H)}function VC(C){var H={},t,i;for(i in C)t=C[i],H[i]=t&&t.bind?t.bind(C):t;return C=H,H.type="dblclick",H.detail=2,H.isTrusted=!1,H._simulated=!0,H}var eC=200;function LC(C,H){C.addEventListener("dblclick",H);var t=0,i;function M(l){if(l.detail!==1){i=l.detail;return}if(!(l.pointerType==="mouse"||l.sourceCapabilities&&!l.sourceCapabilities.firesTouchEvents)){var m=b7(l);if(!(m.some(function(x){return x instanceof HTMLLabelElement&&x.attributes.for})&&!m.some(function(x){return x instanceof HTMLInputElement||x instanceof HTMLSelectElement}))){var v=Date.now();v-t<=eC?(i++,i===2&&H(VC(l))):i=1,t=v}}}return C.addEventListener("click",M),{dblclick:H,simDblclick:M}}function tC(C,H){C.removeEventListener("dblclick",H.dblclick),C.removeEventListener("click",H.simDblclick)}var Z3=f5(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),B2=f5(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),Z7=B2==="webkitTransition"||B2==="OTransition"?B2+"End":"transitionend";function g7(C){return typeof C=="string"?document.getElementById(C):C}function $2(C,H){var t=C.style[H]||C.currentStyle&&C.currentStyle[H];if((!t||t==="auto")&&document.defaultView){var i=document.defaultView.getComputedStyle(C,null);t=i?i[H]:null}return t==="auto"?null:t}function G(C,H,t){var i=document.createElement(C);return i.className=H||"",t&&t.appendChild(i),i}function X(C){var H=C.parentNode;H&&H.removeChild(C)}function x5(C){for(;C.firstChild;)C.removeChild(C.firstChild)}function d2(C){var H=C.parentNode;H&&H.lastChild!==C&&H.appendChild(C)}function l2(C){var H=C.parentNode;H&&H.firstChild!==C&&H.insertBefore(C,H.firstChild)}function g3(C,H){if(C.classList!==void 0)return C.classList.contains(H);var t=h5(C);return t.length>0&&new RegExp("(^|\\s)"+H+"(\\s|$)").test(t)}function $(C,H){if(C.classList!==void 0)for(var t=O(H),i=0,M=t.length;i<M;i++)C.classList.add(t[i]);else if(!g3(C,H)){var l=h5(C);S3(C,(l?l+" ":"")+H)}}function C1(C,H){C.classList!==void 0?C.classList.remove(H):S3(C,Z((" "+h5(C)+" ").replace(" "+H+" "," ")))}function S3(C,H){C.className.baseVal===void 0?C.className=H:C.className.baseVal=H}function h5(C){return C.correspondingElement&&(C=C.correspondingElement),C.className.baseVal===void 0?C.className:C.className.baseVal}function c1(C,H){"opacity"in C.style?C.style.opacity=H:"filter"in C.style&&rC(C,H)}function rC(C,H){var t=!1,i="DXImageTransform.Microsoft.Alpha";try{t=C.filters.item(i)}catch{if(H===1)return}H=Math.round(H*100),t?(t.Enabled=H!==100,t.Opacity=H):C.style.filter+=" progid:"+i+"(opacity="+H+")"}function f5(C){for(var H=document.documentElement.style,t=0;t<C.length;t++)if(C[t]in H)return C[t];return!1}function X1(C,H,t){var i=H||new T(0,0);C.style[Z3]=(y.ie3d?"translate("+i.x+"px,"+i.y+"px)":"translate3d("+i.x+"px,"+i.y+"px,0)")+(t?" scale("+t+")":"")}function V1(C,H){C._leaflet_pos=H,y.any3d?X1(C,H):(C.style.left=H.x+"px",C.style.top=H.y+"px")}function J1(C){return C._leaflet_pos||new T(0,0)}var E2,R2,_3;if("onselectstart"in document)E2=function(){B(window,"selectstart",t1)},R2=function(){K(window,"selectstart",t1)};else{var F2=f5(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);E2=function(){if(F2){var C=document.documentElement.style;_3=C[F2],C[F2]="none"}},R2=function(){F2&&(document.documentElement.style[F2]=_3,_3=void 0)}}function b3(){B(window,"dragstart",t1)}function y3(){K(window,"dragstart",t1)}var Z5,O3;function w3(C){for(;C.tabIndex===-1;)C=C.parentNode;C.style&&(g5(),Z5=C,O3=C.style.outlineStyle,C.style.outlineStyle="none",B(window,"keydown",g5))}function g5(){Z5&&(Z5.style.outlineStyle=O3,Z5=void 0,O3=void 0,K(window,"keydown",g5))}function S7(C){do C=C.parentNode;while((!C.offsetWidth||!C.offsetHeight)&&C!==document.body);return C}function k3(C){var H=C.getBoundingClientRect();return{x:H.width/C.offsetWidth||1,y:H.height/C.offsetHeight||1,boundingClientRect:H}}var iC={__proto__:null,TRANSFORM:Z3,TRANSITION:B2,TRANSITION_END:Z7,get:g7,getStyle:$2,create:G,remove:X,empty:x5,toFront:d2,toBack:l2,hasClass:g3,addClass:$,removeClass:C1,setClass:S3,getClass:h5,setOpacity:c1,testProp:f5,setTransform:X1,setPosition:V1,getPosition:J1,get disableTextSelection(){return E2},get enableTextSelection(){return R2},disableImageDrag:b3,enableImageDrag:y3,preventOutline:w3,restoreOutline:g5,getSizedParentNode:S7,getScale:k3};function B(C,H,t,i){if(H&&typeof H=="object")for(var M in H)T3(C,M,H[M],t);else{H=O(H);for(var l=0,m=H.length;l<m;l++)T3(C,H[l],t,i)}return this}var _1="_leaflet_events";function K(C,H,t,i){if(arguments.length===1)_7(C),delete C[_1];else if(H&&typeof H=="object")for(var M in H)B3(C,M,H[M],t);else if(H=O(H),arguments.length===2)_7(C,function(v){return s3(H,v)!==-1});else for(var l=0,m=H.length;l<m;l++)B3(C,H[l],t,i);return this}function _7(C,H){for(var t in C[_1]){var i=t.split(/\d/)[0];(!H||H(i))&&B3(C,i,null,null,t)}}var P3={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function T3(C,H,t,i){var M=H+s(t)+(i?"_"+s(i):"");if(C[_1]&&C[_1][M])return this;var l=function(v){return t.call(i||C,v||window.event)},m=l;!y.touchNative&&y.pointer&&H.indexOf("touch")===0?l=q8(C,H,l):y.touch&&H==="dblclick"?l=LC(C,l):"addEventListener"in C?H==="touchstart"||H==="touchmove"||H==="wheel"||H==="mousewheel"?C.addEventListener(P3[H]||H,l,y.passiveEvents?{passive:!1}:!1):H==="mouseenter"||H==="mouseleave"?(l=function(v){v=v||window.event,E3(C,v)&&m(v)},C.addEventListener(P3[H],l,!1)):C.addEventListener(H,m,!1):C.attachEvent("on"+H,l),C[_1]=C[_1]||{},C[_1][M]=l}function B3(C,H,t,i,M){M=M||H+s(t)+(i?"_"+s(i):"");var l=C[_1]&&C[_1][M];if(!l)return this;!y.touchNative&&y.pointer&&H.indexOf("touch")===0?Y8(C,H,l):y.touch&&H==="dblclick"?tC(C,l):"removeEventListener"in C?C.removeEventListener(P3[H]||H,l,!1):C.detachEvent("on"+H,l),C[_1][M]=null}function C2(C){return C.stopPropagation?C.stopPropagation():C.originalEvent?C.originalEvent._stopped=!0:C.cancelBubble=!0,this}function $3(C){return T3(C,"wheel",C2),this}function D2(C){return B(C,"mousedown touchstart dblclick contextmenu",C2),C._leaflet_disable_click=!0,this}function t1(C){return C.preventDefault?C.preventDefault():C.returnValue=!1,this}function H2(C){return t1(C),C2(C),this}function b7(C){if(C.composedPath)return C.composedPath();for(var H=[],t=C.target;t;)H.push(t),t=t.parentNode;return H}function y7(C,H){if(!H)return new T(C.clientX,C.clientY);var t=k3(H),i=t.boundingClientRect;return new T((C.clientX-i.left)/t.x-H.clientLeft,(C.clientY-i.top)/t.y-H.clientTop)}var aC=y.linux&&y.chrome?window.devicePixelRatio:y.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function O7(C){return y.edge?C.wheelDeltaY/2:C.deltaY&&C.deltaMode===0?-C.deltaY/aC:C.deltaY&&C.deltaMode===1?-C.deltaY*20:C.deltaY&&C.deltaMode===2?-C.deltaY*60:C.deltaX||C.deltaZ?0:C.wheelDelta?(C.wheelDeltaY||C.wheelDelta)/2:C.detail&&Math.abs(C.detail)<32765?-C.detail*20:C.detail?C.detail/-32765*60:0}function E3(C,H){var t=H.relatedTarget;if(!t)return!0;try{for(;t&&t!==C;)t=t.parentNode}catch{return!1}return t!==C}var oC={__proto__:null,on:B,off:K,stopPropagation:C2,disableScrollPropagation:$3,disableClickPropagation:D2,preventDefault:t1,stop:H2,getPropagationPath:b7,getMousePosition:y7,getWheelDelta:O7,isExternalTarget:E3,addListener:B,removeListener:K},w7=k2.extend({run:function(C,H,t,i){this.stop(),this._el=C,this._inProgress=!0,this._duration=t||.25,this._easeOutPower=1/Math.max(i||.5,.2),this._startPos=J1(C),this._offset=H.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=a1(this._animate,this),this._step()},_step:function(C){var H=+new Date-this._startTime,t=this._duration*1e3;H<t?this._runFrame(this._easeOut(H/t),C):(this._runFrame(1),this._complete())},_runFrame:function(C,H){var t=this._startPos.add(this._offset.multiplyBy(C));H&&t._round(),V1(this._el,t),this.fire("step")},_complete:function(){m1(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(C){return 1-Math.pow(1-C,this._easeOutPower)}}),z=k2.extend({options:{crs:m3,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(C,H){H=S(this,H),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(C),this._initLayout(),this._onResize=o(this._onResize,this),this._initEvents(),H.maxBounds&&this.setMaxBounds(H.maxBounds),H.zoom!==void 0&&(this._zoom=this._limitZoom(H.zoom)),H.center&&H.zoom!==void 0&&this.setView(I(H.center),H.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=B2&&y.any3d&&!y.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),B(this._proxy,Z7,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(C,H,t){if(H=H===void 0?this._zoom:this._limitZoom(H),C=this._limitCenter(I(C),H,this.options.maxBounds),t=t||{},this._stop(),this._loaded&&!t.reset&&t!==!0){t.animate!==void 0&&(t.zoom=V({animate:t.animate},t.zoom),t.pan=V({animate:t.animate,duration:t.duration},t.pan));var i=this._zoom!==H?this._tryAnimatedZoom&&this._tryAnimatedZoom(C,H,t.zoom):this._tryAnimatedPan(C,t.pan);if(i)return clearTimeout(this._sizeTimer),this}return this._resetView(C,H,t.pan&&t.pan.noMoveStart),this},setZoom:function(C,H){return this._loaded?this.setView(this.getCenter(),C,{zoom:H}):(this._zoom=C,this)},zoomIn:function(C,H){return C=C||(y.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+C,H)},zoomOut:function(C,H){return C=C||(y.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-C,H)},setZoomAround:function(C,H,t){var i=this.getZoomScale(H),M=this.getSize().divideBy(2),l=C instanceof T?C:this.latLngToContainerPoint(C),m=l.subtract(M).multiplyBy(1-1/i),v=this.containerPointToLatLng(M.add(m));return this.setView(v,H,{zoom:t})},_getBoundsCenterZoom:function(C,H){H=H||{},C=C.getBounds?C.getBounds():H1(C);var t=P(H.paddingTopLeft||H.padding||[0,0]),i=P(H.paddingBottomRight||H.padding||[0,0]),M=this.getBoundsZoom(C,!1,t.add(i));if(M=typeof H.maxZoom=="number"?Math.min(H.maxZoom,M):M,M===1/0)return{center:C.getCenter(),zoom:M};var l=i.subtract(t).divideBy(2),m=this.project(C.getSouthWest(),M),v=this.project(C.getNorthEast(),M),x=this.unproject(m.add(v).divideBy(2).add(l),M);return{center:x,zoom:M}},fitBounds:function(C,H){if(C=H1(C),!C.isValid())throw new Error("Bounds are not valid.");var t=this._getBoundsCenterZoom(C,H);return this.setView(t.center,t.zoom,H)},fitWorld:function(C){return this.fitBounds([[-90,-180],[90,180]],C)},panTo:function(C,H){return this.setView(C,this._zoom,{pan:H})},panBy:function(C,H){if(C=P(C).round(),H=H||{},!C.x&&!C.y)return this.fire("moveend");if(H.animate!==!0&&!this.getSize().contains(C))return this._resetView(this.unproject(this.project(this.getCenter()).add(C)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new w7,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),H.noMoveStart||this.fire("movestart"),H.animate!==!1){$(this._mapPane,"leaflet-pan-anim");var t=this._getMapPanePos().subtract(C).round();this._panAnim.run(this._mapPane,t,H.duration||.25,H.easeLinearity)}else this._rawPanBy(C),this.fire("move").fire("moveend");return this},flyTo:function(C,H,t){if(t=t||{},t.animate===!1||!y.any3d)return this.setView(C,H,t);this._stop();var i=this.project(this.getCenter()),M=this.project(C),l=this.getSize(),m=this._zoom;C=I(C),H=H===void 0?m:H;var v=Math.max(l.x,l.y),x=v*this.getZoomScale(m,H),g=M.distanceTo(i)||1,_=1.42,w=_*_;function F(e1){var E5=e1?-1:1,YC=e1?x:v,XC=x*x-v*v+E5*w*w*g*g,JC=2*YC*w*g,K3=XC/JC,n4=Math.sqrt(K3*K3+1)-K3,CH=n4<1e-9?-18:Math.log(n4);return CH}function r1(e1){return(Math.exp(e1)-Math.exp(-e1))/2}function L1(e1){return(Math.exp(e1)+Math.exp(-e1))/2}function v1(e1){return r1(e1)/L1(e1)}var n1=F(0);function v2(e1){return v*(L1(n1)/L1(n1+_*e1))}function QC(e1){return v*(L1(n1)*v1(n1+_*e1)-r1(n1))/w}function KC(e1){return 1-Math.pow(1-e1,1.5)}var jC=Date.now(),o4=(F(1)-n1)/_,qC=t.duration?1e3*t.duration:1e3*o4*.8;function M4(){var e1=(Date.now()-jC)/qC,E5=KC(e1)*o4;e1<=1?(this._flyToFrame=a1(M4,this),this._move(this.unproject(i.add(M.subtract(i).multiplyBy(QC(E5)/g)),m),this.getScaleZoom(v/v2(E5),m),{flyTo:!0})):this._move(C,H)._moveEnd(!0)}return this._moveStart(!0,t.noMoveStart),M4.call(this),this},flyToBounds:function(C,H){var t=this._getBoundsCenterZoom(C,H);return this.flyTo(t.center,t.zoom,H)},setMaxBounds:function(C){return C=H1(C),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),C.isValid()?(this.options.maxBounds=C,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(C){var H=this.options.minZoom;return this.options.minZoom=C,this._loaded&&H!==C&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(C):this},setMaxZoom:function(C){var H=this.options.maxZoom;return this.options.maxZoom=C,this._loaded&&H!==C&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(C):this},panInsideBounds:function(C,H){this._enforcingBounds=!0;var t=this.getCenter(),i=this._limitCenter(t,this._zoom,H1(C));return t.equals(i)||this.panTo(i,H),this._enforcingBounds=!1,this},panInside:function(C,H){H=H||{};var t=P(H.paddingTopLeft||H.padding||[0,0]),i=P(H.paddingBottomRight||H.padding||[0,0]),M=this.project(this.getCenter()),l=this.project(C),m=this.getPixelBounds(),v=o1([m.min.add(t),m.max.subtract(i)]),x=v.getSize();if(!v.contains(l)){this._enforcingBounds=!0;var g=l.subtract(v.getCenter()),_=v.extend(l).getSize().subtract(x);M.x+=g.x<0?-_.x:_.x,M.y+=g.y<0?-_.y:_.y,this.panTo(this.unproject(M),H),this._enforcingBounds=!1}return this},invalidateSize:function(C){if(!this._loaded)return this;C=V({animate:!1,pan:!0},C===!0?{animate:!0}:C);var H=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var t=this.getSize(),i=H.divideBy(2).round(),M=t.divideBy(2).round(),l=i.subtract(M);return!l.x&&!l.y?this:(C.animate&&C.pan?this.panBy(l):(C.pan&&this._rawPanBy(l),this.fire("move"),C.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(o(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:H,newSize:t}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(C){if(C=this._locateOptions=V({timeout:1e4,watch:!1},C),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var H=o(this._handleGeolocationResponse,this),t=o(this._handleGeolocationError,this);return C.watch?this._locationWatchId=navigator.geolocation.watchPosition(H,t,C):navigator.geolocation.getCurrentPosition(H,t,C),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(C){if(this._container._leaflet_id){var H=C.code,t=C.message||(H===1?"permission denied":H===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:H,message:"Geolocation error: "+t+"."})}},_handleGeolocationResponse:function(C){if(this._container._leaflet_id){var H=C.coords.latitude,t=C.coords.longitude,i=new Q(H,t),M=i.toBounds(C.coords.accuracy*2),l=this._locateOptions;if(l.setView){var m=this.getBoundsZoom(M);this.setView(i,l.maxZoom?Math.min(m,l.maxZoom):m)}var v={latlng:i,bounds:M,timestamp:C.timestamp};for(var x in C.coords)typeof C.coords[x]=="number"&&(v[x]=C.coords[x]);this.fire("locationfound",v)}},addHandler:function(C,H){if(!H)return this;var t=this[C]=new H(this);return this._handlers.push(t),this.options[C]&&t.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),X(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(m1(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var C;for(C in this._layers)this._layers[C].remove();for(C in this._panes)X(this._panes[C]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(C,H){var t="leaflet-pane"+(C?" leaflet-"+C.replace("Pane","")+"-pane":""),i=G("div",t,H||this._mapPane);return C&&(this._panes[C]=i),i},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var C=this.getPixelBounds(),H=this.unproject(C.getBottomLeft()),t=this.unproject(C.getTopRight());return new M1(H,t)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(C,H,t){C=H1(C),t=P(t||[0,0]);var i=this.getZoom()||0,M=this.getMinZoom(),l=this.getMaxZoom(),m=C.getNorthWest(),v=C.getSouthEast(),x=this.getSize().subtract(t),g=o1(this.project(v,i),this.project(m,i)).getSize(),_=y.any3d?this.options.zoomSnap:1,w=x.x/g.x,F=x.y/g.y,r1=H?Math.max(w,F):Math.min(w,F);return i=this.getScaleZoom(r1,i),_&&(i=Math.round(i/(_/100))*(_/100),i=H?Math.ceil(i/_)*_:Math.floor(i/_)*_),Math.max(M,Math.min(l,i))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new T(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(C,H){var t=this._getTopLeftPoint(C,H);return new Y(t,t.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(C){return this.options.crs.getProjectedBounds(C===void 0?this.getZoom():C)},getPane:function(C){return typeof C=="string"?this._panes[C]:C},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(C,H){var t=this.options.crs;return H=H===void 0?this._zoom:H,t.scale(C)/t.scale(H)},getScaleZoom:function(C,H){var t=this.options.crs;H=H===void 0?this._zoom:H;var i=t.zoom(C*t.scale(H));return isNaN(i)?1/0:i},project:function(C,H){return H=H===void 0?this._zoom:H,this.options.crs.latLngToPoint(I(C),H)},unproject:function(C,H){return H=H===void 0?this._zoom:H,this.options.crs.pointToLatLng(P(C),H)},layerPointToLatLng:function(C){var H=P(C).add(this.getPixelOrigin());return this.unproject(H)},latLngToLayerPoint:function(C){var H=this.project(I(C))._round();return H._subtract(this.getPixelOrigin())},wrapLatLng:function(C){return this.options.crs.wrapLatLng(I(C))},wrapLatLngBounds:function(C){return this.options.crs.wrapLatLngBounds(H1(C))},distance:function(C,H){return this.options.crs.distance(I(C),I(H))},containerPointToLayerPoint:function(C){return P(C).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(C){return P(C).add(this._getMapPanePos())},containerPointToLatLng:function(C){var H=this.containerPointToLayerPoint(P(C));return this.layerPointToLatLng(H)},latLngToContainerPoint:function(C){return this.layerPointToContainerPoint(this.latLngToLayerPoint(I(C)))},mouseEventToContainerPoint:function(C){return y7(C,this._container)},mouseEventToLayerPoint:function(C){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(C))},mouseEventToLatLng:function(C){return this.layerPointToLatLng(this.mouseEventToLayerPoint(C))},_initContainer:function(C){var H=this._container=g7(C);if(H){if(H._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");B(H,"scroll",this._onScroll,this),this._containerId=s(H)},_initLayout:function(){var C=this._container;this._fadeAnimated=this.options.fadeAnimation&&y.any3d,$(C,"leaflet-container"+(y.touch?" leaflet-touch":"")+(y.retina?" leaflet-retina":"")+(y.ielt9?" leaflet-oldie":"")+(y.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var H=$2(C,"position");H!=="absolute"&&H!=="relative"&&H!=="fixed"&&H!=="sticky"&&(C.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var C=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),V1(this._mapPane,new T(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||($(C.markerPane,"leaflet-zoom-hide"),$(C.shadowPane,"leaflet-zoom-hide"))},_resetView:function(C,H,t){V1(this._mapPane,new T(0,0));var i=!this._loaded;this._loaded=!0,H=this._limitZoom(H),this.fire("viewprereset");var M=this._zoom!==H;this._moveStart(M,t)._move(C,H)._moveEnd(M),this.fire("viewreset"),i&&this.fire("load")},_moveStart:function(C,H){return C&&this.fire("zoomstart"),H||this.fire("movestart"),this},_move:function(C,H,t,i){H===void 0&&(H=this._zoom);var M=this._zoom!==H;return this._zoom=H,this._lastCenter=C,this._pixelOrigin=this._getNewPixelOrigin(C),i?t&&t.pinch&&this.fire("zoom",t):((M||t&&t.pinch)&&this.fire("zoom",t),this.fire("move",t)),this},_moveEnd:function(C){return C&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return m1(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(C){V1(this._mapPane,this._getMapPanePos().subtract(C))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(C){this._targets={},this._targets[s(this._container)]=this;var H=C?K:B;H(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&H(window,"resize",this._onResize,this),y.any3d&&this.options.transform3DLimit&&(C?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){m1(this._resizeRequest),this._resizeRequest=a1(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var C=this._getMapPanePos();Math.max(Math.abs(C.x),Math.abs(C.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(C,H){for(var t=[],i,M=H==="mouseout"||H==="mouseover",l=C.target||C.srcElement,m=!1;l;){if(i=this._targets[s(l)],i&&(H==="click"||H==="preclick")&&this._draggableMoved(i)){m=!0;break}if(i&&i.listens(H,!0)&&(M&&!E3(l,C)||(t.push(i),M))||l===this._container)break;l=l.parentNode}return!t.length&&!m&&!M&&this.listens(H,!0)&&(t=[this]),t},_isClickDisabled:function(C){for(;C&&C!==this._container;){if(C._leaflet_disable_click)return!0;C=C.parentNode}},_handleDOMEvent:function(C){var H=C.target||C.srcElement;if(!(!this._loaded||H._leaflet_disable_events||C.type==="click"&&this._isClickDisabled(H))){var t=C.type;t==="mousedown"&&w3(H),this._fireDOMEvent(C,t)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(C,H,t){if(C.type==="click"){var i=V({},C);i.type="preclick",this._fireDOMEvent(i,i.type,t)}var M=this._findEventTargets(C,H);if(t){for(var l=[],m=0;m<t.length;m++)t[m].listens(H,!0)&&l.push(t[m]);M=l.concat(M)}if(M.length){H==="contextmenu"&&t1(C);var v=M[0],x={originalEvent:C};if(C.type!=="keypress"&&C.type!=="keydown"&&C.type!=="keyup"){var g=v.getLatLng&&(!v._radius||v._radius<=10);x.containerPoint=g?this.latLngToContainerPoint(v.getLatLng()):this.mouseEventToContainerPoint(C),x.layerPoint=this.containerPointToLayerPoint(x.containerPoint),x.latlng=g?v.getLatLng():this.layerPointToLatLng(x.layerPoint)}for(m=0;m<M.length;m++)if(M[m].fire(H,x,!0),x.originalEvent._stopped||M[m].options.bubblingMouseEvents===!1&&s3(this._mouseEvents,H)!==-1)return}},_draggableMoved:function(C){return C=C.dragging&&C.dragging.enabled()?C:this,C.dragging&&C.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var C=0,H=this._handlers.length;C<H;C++)this._handlers[C].disable()},whenReady:function(C,H){return this._loaded?C.call(H||this,{target:this}):this.on("load",C,H),this},_getMapPanePos:function(){return J1(this._mapPane)||new T(0,0)},_moved:function(){var C=this._getMapPanePos();return C&&!C.equals([0,0])},_getTopLeftPoint:function(C,H){var t=C&&H!==void 0?this._getNewPixelOrigin(C,H):this.getPixelOrigin();return t.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(C,H){var t=this.getSize()._divideBy(2);return this.project(C,H)._subtract(t)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(C,H,t){var i=this._getNewPixelOrigin(t,H);return this.project(C,H)._subtract(i)},_latLngBoundsToNewLayerBounds:function(C,H,t){var i=this._getNewPixelOrigin(t,H);return o1([this.project(C.getSouthWest(),H)._subtract(i),this.project(C.getNorthWest(),H)._subtract(i),this.project(C.getSouthEast(),H)._subtract(i),this.project(C.getNorthEast(),H)._subtract(i)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(C){return this.latLngToLayerPoint(C).subtract(this._getCenterLayerPoint())},_limitCenter:function(C,H,t){if(!t)return C;var i=this.project(C,H),M=this.getSize().divideBy(2),l=new Y(i.subtract(M),i.add(M)),m=this._getBoundsOffset(l,t,H);return Math.abs(m.x)<=1&&Math.abs(m.y)<=1?C:this.unproject(i.add(m),H)},_limitOffset:function(C,H){if(!H)return C;var t=this.getPixelBounds(),i=new Y(t.min.add(C),t.max.add(C));return C.add(this._getBoundsOffset(i,H))},_getBoundsOffset:function(C,H,t){var i=o1(this.project(H.getNorthEast(),t),this.project(H.getSouthWest(),t)),M=i.min.subtract(C.min),l=i.max.subtract(C.max),m=this._rebound(M.x,-l.x),v=this._rebound(M.y,-l.y);return new T(m,v)},_rebound:function(C,H){return C+H>0?Math.round(C-H)/2:Math.max(0,Math.ceil(C))-Math.max(0,Math.floor(H))},_limitZoom:function(C){var H=this.getMinZoom(),t=this.getMaxZoom(),i=y.any3d?this.options.zoomSnap:1;return i&&(C=Math.round(C/i)*i),Math.max(H,Math.min(t,C))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){C1(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(C,H){var t=this._getCenterOffset(C)._trunc();return(H&&H.animate)!==!0&&!this.getSize().contains(t)?!1:(this.panBy(t,H),!0)},_createAnimProxy:function(){var C=this._proxy=G("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(C),this.on("zoomanim",function(H){var t=Z3,i=this._proxy.style[t];X1(this._proxy,this.project(H.center,H.zoom),this.getZoomScale(H.zoom,1)),i===this._proxy.style[t]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){X(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var C=this.getCenter(),H=this.getZoom();X1(this._proxy,this.project(C,H),this.getZoomScale(H,1))},_catchTransitionEnd:function(C){this._animatingZoom&&C.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(C,H,t){if(this._animatingZoom)return!0;if(t=t||{},!this._zoomAnimated||t.animate===!1||this._nothingToAnimate()||Math.abs(H-this._zoom)>this.options.zoomAnimationThreshold)return!1;var i=this.getZoomScale(H),M=this._getCenterOffset(C)._divideBy(1-1/i);return t.animate!==!0&&!this.getSize().contains(M)?!1:(a1(function(){this._moveStart(!0,t.noMoveStart||!1)._animateZoom(C,H,!0)},this),!0)},_animateZoom:function(C,H,t,i){this._mapPane&&(t&&(this._animatingZoom=!0,this._animateToCenter=C,this._animateToZoom=H,$(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:C,zoom:H,noUpdate:i}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(o(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&C1(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function MC(C,H){return new z(C,H)}var Z1=k1.extend({options:{position:"topright"},initialize:function(C){S(this,C)},getPosition:function(){return this.options.position},setPosition:function(C){var H=this._map;return H&&H.removeControl(this),this.options.position=C,H&&H.addControl(this),this},getContainer:function(){return this._container},addTo:function(C){this.remove(),this._map=C;var H=this._container=this.onAdd(C),t=this.getPosition(),i=C._controlCorners[t];return $(H,"leaflet-control"),t.indexOf("bottom")!==-1?i.insertBefore(H,i.firstChild):i.appendChild(H),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(X(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(C){this._map&&C&&C.screenX>0&&C.screenY>0&&this._map.getContainer().focus()}}),N2=function(C){return new Z1(C)};z.include({addControl:function(C){return C.addTo(this),this},removeControl:function(C){return C.remove(),this},_initControlPos:function(){var C=this._controlCorners={},H="leaflet-",t=this._controlContainer=G("div",H+"control-container",this._container);function i(M,l){var m=H+M+" "+H+l;C[M+l]=G("div",m,t)}i("top","left"),i("top","right"),i("bottom","left"),i("bottom","right")},_clearControlPos:function(){for(var C in this._controlCorners)X(this._controlCorners[C]);X(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var k7=Z1.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(C,H,t,i){return t<i?-1:i<t?1:0}},initialize:function(C,H,t){S(this,t),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var i in C)this._addLayer(C[i],i);for(i in H)this._addLayer(H[i],i,!0)},onAdd:function(C){this._initLayout(),this._update(),this._map=C,C.on("zoomend",this._checkDisabledLayers,this);for(var H=0;H<this._layers.length;H++)this._layers[H].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(C){return Z1.prototype.addTo.call(this,C),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var C=0;C<this._layers.length;C++)this._layers[C].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(C,H){return this._addLayer(C,H),this._map?this._update():this},addOverlay:function(C,H){return this._addLayer(C,H,!0),this._map?this._update():this},removeLayer:function(C){C.off("add remove",this._onLayerChange,this);var H=this._getLayer(s(C));return H&&this._layers.splice(this._layers.indexOf(H),1),this._map?this._update():this},expand:function(){$(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var C=this._map.getSize().y-(this._container.offsetTop+50);return C<this._section.clientHeight?($(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=C+"px"):C1(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return C1(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var C="leaflet-control-layers",H=this._container=G("div",C),t=this.options.collapsed;H.setAttribute("aria-haspopup",!0),D2(H),$3(H);var i=this._section=G("section",C+"-list");t&&(this._map.on("click",this.collapse,this),B(H,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var M=this._layersLink=G("a",C+"-toggle",H);M.href="#",M.title="Layers",M.setAttribute("role","button"),B(M,{keydown:function(l){l.keyCode===13&&this._expandSafely()},click:function(l){t1(l),this._expandSafely()}},this),t||this.expand(),this._baseLayersList=G("div",C+"-base",i),this._separator=G("div",C+"-separator",i),this._overlaysList=G("div",C+"-overlays",i),H.appendChild(i)},_getLayer:function(C){for(var H=0;H<this._layers.length;H++)if(this._layers[H]&&s(this._layers[H].layer)===C)return this._layers[H]},_addLayer:function(C,H,t){this._map&&C.on("add remove",this._onLayerChange,this),this._layers.push({layer:C,name:H,overlay:t}),this.options.sortLayers&&this._layers.sort(o(function(i,M){return this.options.sortFunction(i.layer,M.layer,i.name,M.name)},this)),this.options.autoZIndex&&C.setZIndex&&(this._lastZIndex++,C.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;x5(this._baseLayersList),x5(this._overlaysList),this._layerControlInputs=[];var C,H,t,i,M=0;for(t=0;t<this._layers.length;t++)i=this._layers[t],this._addItem(i),H=H||i.overlay,C=C||!i.overlay,M+=i.overlay?0:1;return this.options.hideSingleBase&&(C=C&&M>1,this._baseLayersList.style.display=C?"":"none"),this._separator.style.display=H&&C?"":"none",this},_onLayerChange:function(C){this._handlingClick||this._update();var H=this._getLayer(s(C.target)),t=H.overlay?C.type==="add"?"overlayadd":"overlayremove":C.type==="add"?"baselayerchange":null;t&&this._map.fire(t,H)},_createRadioElement:function(C,H){var t='<input type="radio" class="leaflet-control-layers-selector" name="'+C+'"'+(H?' checked="checked"':"")+"/>",i=document.createElement("div");return i.innerHTML=t,i.firstChild},_addItem:function(C){var H=document.createElement("label"),t=this._map.hasLayer(C.layer),i;C.overlay?(i=document.createElement("input"),i.type="checkbox",i.className="leaflet-control-layers-selector",i.defaultChecked=t):i=this._createRadioElement("leaflet-base-layers_"+s(this),t),this._layerControlInputs.push(i),i.layerId=s(C.layer),B(i,"click",this._onInputClick,this);var M=document.createElement("span");M.innerHTML=" "+C.name;var l=document.createElement("span");H.appendChild(l),l.appendChild(i),l.appendChild(M);var m=C.overlay?this._overlaysList:this._baseLayersList;return m.appendChild(H),this._checkDisabledLayers(),H},_onInputClick:function(){if(!this._preventClick){var C=this._layerControlInputs,H,t,i=[],M=[];this._handlingClick=!0;for(var l=C.length-1;l>=0;l--)H=C[l],t=this._getLayer(H.layerId).layer,H.checked?i.push(t):H.checked||M.push(t);for(l=0;l<M.length;l++)this._map.hasLayer(M[l])&&this._map.removeLayer(M[l]);for(l=0;l<i.length;l++)this._map.hasLayer(i[l])||this._map.addLayer(i[l]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var C=this._layerControlInputs,H,t,i=this._map.getZoom(),M=C.length-1;M>=0;M--)H=C[M],t=this._getLayer(H.layerId).layer,H.disabled=t.options.minZoom!==void 0&&i<t.options.minZoom||t.options.maxZoom!==void 0&&i>t.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var C=this._section;this._preventClick=!0,B(C,"click",t1),this.expand();var H=this;setTimeout(function(){K(C,"click",t1),H._preventClick=!1})}}),nC=function(C,H,t){return new k7(C,H,t)},R3=Z1.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(C){var H="leaflet-control-zoom",t=G("div",H+" leaflet-bar"),i=this.options;return this._zoomInButton=this._createButton(i.zoomInText,i.zoomInTitle,H+"-in",t,this._zoomIn),this._zoomOutButton=this._createButton(i.zoomOutText,i.zoomOutTitle,H+"-out",t,this._zoomOut),this._updateDisabled(),C.on("zoomend zoomlevelschange",this._updateDisabled,this),t},onRemove:function(C){C.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(C){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(C.shiftKey?3:1))},_zoomOut:function(C){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(C.shiftKey?3:1))},_createButton:function(C,H,t,i,M){var l=G("a",t,i);return l.innerHTML=C,l.href="#",l.title=H,l.setAttribute("role","button"),l.setAttribute("aria-label",H),D2(l),B(l,"click",H2),B(l,"click",M,this),B(l,"click",this._refocusOnMap,this),l},_updateDisabled:function(){var C=this._map,H="leaflet-disabled";C1(this._zoomInButton,H),C1(this._zoomOutButton,H),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||C._zoom===C.getMinZoom())&&($(this._zoomOutButton,H),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||C._zoom===C.getMaxZoom())&&($(this._zoomInButton,H),this._zoomInButton.setAttribute("aria-disabled","true"))}});z.mergeOptions({zoomControl:!0}),z.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new R3,this.addControl(this.zoomControl))});var sC=function(C){return new R3(C)},P7=Z1.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(C){var H="leaflet-control-scale",t=G("div",H),i=this.options;return this._addScales(i,H+"-line",t),C.on(i.updateWhenIdle?"moveend":"move",this._update,this),C.whenReady(this._update,this),t},onRemove:function(C){C.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(C,H,t){C.metric&&(this._mScale=G("div",H,t)),C.imperial&&(this._iScale=G("div",H,t))},_update:function(){var C=this._map,H=C.getSize().y/2,t=C.distance(C.containerPointToLatLng([0,H]),C.containerPointToLatLng([this.options.maxWidth,H]));this._updateScales(t)},_updateScales:function(C){this.options.metric&&C&&this._updateMetric(C),this.options.imperial&&C&&this._updateImperial(C)},_updateMetric:function(C){var H=this._getRoundNum(C),t=H<1e3?H+" m":H/1e3+" km";this._updateScale(this._mScale,t,H/C)},_updateImperial:function(C){var H=C*3.2808399,t,i,M;H>5280?(t=H/5280,i=this._getRoundNum(t),this._updateScale(this._iScale,i+" mi",i/t)):(M=this._getRoundNum(H),this._updateScale(this._iScale,M+" ft",M/H))},_updateScale:function(C,H,t){C.style.width=Math.round(this.options.maxWidth*t)+"px",C.innerHTML=H},_getRoundNum:function(C){var H=Math.pow(10,(Math.floor(C)+"").length-1),t=C/H;return t=t>=10?10:t>=5?5:t>=3?3:t>=2?2:1,H*t}}),dC=function(C){return new P7(C)},lC='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',F3=Z1.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(y.inlineSvg?lC+" ":"")+"Leaflet</a>"},initialize:function(C){S(this,C),this._attributions={}},onAdd:function(C){C.attributionControl=this,this._container=G("div","leaflet-control-attribution"),D2(this._container);for(var H in C._layers)C._layers[H].getAttribution&&this.addAttribution(C._layers[H].getAttribution());return this._update(),C.on("layeradd",this._addAttribution,this),this._container},onRemove:function(C){C.off("layeradd",this._addAttribution,this)},_addAttribution:function(C){C.layer.getAttribution&&(this.addAttribution(C.layer.getAttribution()),C.layer.once("remove",function(){this.removeAttribution(C.layer.getAttribution())},this))},setPrefix:function(C){return this.options.prefix=C,this._update(),this},addAttribution:function(C){return C?(this._attributions[C]||(this._attributions[C]=0),this._attributions[C]++,this._update(),this):this},removeAttribution:function(C){return C?(this._attributions[C]&&(this._attributions[C]--,this._update()),this):this},_update:function(){if(this._map){var C=[];for(var H in this._attributions)this._attributions[H]&&C.push(H);var t=[];this.options.prefix&&t.push(this.options.prefix),C.length&&t.push(C.join(", ")),this._container.innerHTML=t.join(' <span aria-hidden="true">|</span> ')}}});z.mergeOptions({attributionControl:!0}),z.addInitHook(function(){this.options.attributionControl&&new F3().addTo(this)});var AC=function(C){return new F3(C)};Z1.Layers=k7,Z1.Zoom=R3,Z1.Scale=P7,Z1.Attribution=F3,N2.layers=nC,N2.zoom=sC,N2.scale=dC,N2.attribution=AC;var b1=k1.extend({initialize:function(C){this._map=C},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});b1.addTo=function(C,H){return C.addHandler(H,this),this};var pC={Events:l1},T7=y.touch?"touchstart mousedown":"mousedown",z1=k2.extend({options:{clickTolerance:3},initialize:function(C,H,t,i){S(this,i),this._element=C,this._dragStartTarget=H||C,this._preventOutline=t},enable:function(){this._enabled||(B(this._dragStartTarget,T7,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(z1._dragging===this&&this.finishDrag(!0),K(this._dragStartTarget,T7,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(C){if(this._enabled&&(this._moved=!1,!g3(this._element,"leaflet-zoom-anim"))){if(C.touches&&C.touches.length!==1){z1._dragging===this&&this.finishDrag();return}if(!(z1._dragging||C.shiftKey||C.which!==1&&C.button!==1&&!C.touches)&&(z1._dragging=this,this._preventOutline&&w3(this._element),b3(),E2(),!this._moving)){this.fire("down");var H=C.touches?C.touches[0]:C,t=S7(this._element);this._startPoint=new T(H.clientX,H.clientY),this._startPos=J1(this._element),this._parentScale=k3(t);var i=C.type==="mousedown";B(document,i?"mousemove":"touchmove",this._onMove,this),B(document,i?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(C){if(this._enabled){if(C.touches&&C.touches.length>1){this._moved=!0;return}var H=C.touches&&C.touches.length===1?C.touches[0]:C,t=new T(H.clientX,H.clientY)._subtract(this._startPoint);!t.x&&!t.y||Math.abs(t.x)+Math.abs(t.y)<this.options.clickTolerance||(t.x/=this._parentScale.x,t.y/=this._parentScale.y,t1(C),this._moved||(this.fire("dragstart"),this._moved=!0,$(document.body,"leaflet-dragging"),this._lastTarget=C.target||C.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),$(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(t),this._moving=!0,this._lastEvent=C,this._updatePosition())}},_updatePosition:function(){var C={originalEvent:this._lastEvent};this.fire("predrag",C),V1(this._element,this._newPos),this.fire("drag",C)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(C){C1(document.body,"leaflet-dragging"),this._lastTarget&&(C1(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),K(document,"mousemove touchmove",this._onMove,this),K(document,"mouseup touchend touchcancel",this._onUp,this),y3(),R2();var H=this._moved&&this._moving;this._moving=!1,z1._dragging=!1,H&&this.fire("dragend",{noInertia:C,distance:this._newPos.distanceTo(this._startPos)})}});function B7(C,H,t){var i,M=[1,4,2,8],l,m,v,x,g,_,w,F;for(l=0,_=C.length;l<_;l++)C[l]._code=V2(C[l],H);for(v=0;v<4;v++){for(w=M[v],i=[],l=0,_=C.length,m=_-1;l<_;m=l++)x=C[l],g=C[m],x._code&w?g._code&w||(F=S5(g,x,w,H,t),F._code=V2(F,H),i.push(F)):(g._code&w&&(F=S5(g,x,w,H,t),F._code=V2(F,H),i.push(F)),i.push(x));C=i}return C}function $7(C,H){var t,i,M,l,m,v,x,g,_;if(!C||C.length===0)throw new Error("latlngs not passed");u1(C)||(console.warn("latlngs are not flat! Only the first ring will be used"),C=C[0]);var w=I([0,0]),F=H1(C),r1=F.getNorthWest().distanceTo(F.getSouthWest())*F.getNorthEast().distanceTo(F.getNorthWest());r1<1700&&(w=D3(C));var L1=C.length,v1=[];for(t=0;t<L1;t++){var n1=I(C[t]);v1.push(H.project(I([n1.lat-w.lat,n1.lng-w.lng])))}for(v=x=g=0,t=0,i=L1-1;t<L1;i=t++)M=v1[t],l=v1[i],m=M.y*l.x-l.y*M.x,x+=(M.x+l.x)*m,g+=(M.y+l.y)*m,v+=m*3;v===0?_=v1[0]:_=[x/v,g/v];var v2=H.unproject(P(_));return I([v2.lat+w.lat,v2.lng+w.lng])}function D3(C){for(var H=0,t=0,i=0,M=0;M<C.length;M++){var l=I(C[M]);H+=l.lat,t+=l.lng,i++}return I([H/i,t/i])}var mC={__proto__:null,clipPolygon:B7,polygonCenter:$7,centroid:D3};function E7(C,H){if(!H||!C.length)return C.slice();var t=H*H;return C=vC(C,t),C=uC(C,t),C}function R7(C,H,t){return Math.sqrt(I2(C,H,t,!0))}function cC(C,H,t){return I2(C,H,t)}function uC(C,H){var t=C.length,i=typeof Uint8Array<"u"?Uint8Array:Array,M=new i(t);M[0]=M[t-1]=1,N3(C,M,H,0,t-1);var l,m=[];for(l=0;l<t;l++)M[l]&&m.push(C[l]);return m}function N3(C,H,t,i,M){var l=0,m,v,x;for(v=i+1;v<=M-1;v++)x=I2(C[v],C[i],C[M],!0),x>l&&(m=v,l=x);l>t&&(H[m]=1,N3(C,H,t,i,m),N3(C,H,t,m,M))}function vC(C,H){for(var t=[C[0]],i=1,M=0,l=C.length;i<l;i++)xC(C[i],C[M])>H&&(t.push(C[i]),M=i);return M<l-1&&t.push(C[l-1]),t}var F7;function D7(C,H,t,i,M){var l=i?F7:V2(C,t),m=V2(H,t),v,x,g;for(F7=m;;){if(!(l|m))return[C,H];if(l&m)return!1;v=l||m,x=S5(C,H,v,t,M),g=V2(x,t),v===l?(C=x,l=g):(H=x,m=g)}}function S5(C,H,t,i,M){var l=H.x-C.x,m=H.y-C.y,v=i.min,x=i.max,g,_;return t&8?(g=C.x+l*(x.y-C.y)/m,_=x.y):t&4?(g=C.x+l*(v.y-C.y)/m,_=v.y):t&2?(g=x.x,_=C.y+m*(x.x-C.x)/l):t&1&&(g=v.x,_=C.y+m*(v.x-C.x)/l),new T(g,_,M)}function V2(C,H){var t=0;return C.x<H.min.x?t|=1:C.x>H.max.x&&(t|=2),C.y<H.min.y?t|=4:C.y>H.max.y&&(t|=8),t}function xC(C,H){var t=H.x-C.x,i=H.y-C.y;return t*t+i*i}function I2(C,H,t,i){var M=H.x,l=H.y,m=t.x-M,v=t.y-l,x=m*m+v*v,g;return x>0&&(g=((C.x-M)*m+(C.y-l)*v)/x,g>1?(M=t.x,l=t.y):g>0&&(M+=m*g,l+=v*g)),m=C.x-M,v=C.y-l,i?m*m+v*v:new T(M,l)}function u1(C){return!f1(C[0])||typeof C[0][0]!="object"&&typeof C[0][0]<"u"}function N7(C){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),u1(C)}function I7(C,H){var t,i,M,l,m,v,x,g;if(!C||C.length===0)throw new Error("latlngs not passed");u1(C)||(console.warn("latlngs are not flat! Only the first ring will be used"),C=C[0]);var _=I([0,0]),w=H1(C),F=w.getNorthWest().distanceTo(w.getSouthWest())*w.getNorthEast().distanceTo(w.getNorthWest());F<1700&&(_=D3(C));var r1=C.length,L1=[];for(t=0;t<r1;t++){var v1=I(C[t]);L1.push(H.project(I([v1.lat-_.lat,v1.lng-_.lng])))}for(t=0,i=0;t<r1-1;t++)i+=L1[t].distanceTo(L1[t+1])/2;if(i===0)g=L1[0];else for(t=0,l=0;t<r1-1;t++)if(m=L1[t],v=L1[t+1],M=m.distanceTo(v),l+=M,l>i){x=(l-i)/M,g=[v.x-x*(v.x-m.x),v.y-x*(v.y-m.y)];break}var n1=H.unproject(P(g));return I([n1.lat+_.lat,n1.lng+_.lng])}var hC={__proto__:null,simplify:E7,pointToSegmentDistance:R7,closestPointOnSegment:cC,clipSegment:D7,_getEdgeIntersection:S5,_getBitCode:V2,_sqClosestPointOnSegment:I2,isFlat:u1,_flat:N7,polylineCenter:I7},I3={project:function(C){return new T(C.lng,C.lat)},unproject:function(C){return new Q(C.y,C.x)},bounds:new Y([-180,-90],[180,90])},z3={R:6378137,R_MINOR:6356752314245179e-9,bounds:new Y([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(C){var H=Math.PI/180,t=this.R,i=C.lat*H,M=this.R_MINOR/t,l=Math.sqrt(1-M*M),m=l*Math.sin(i),v=Math.tan(Math.PI/4-i/2)/Math.pow((1-m)/(1+m),l/2);return i=-t*Math.log(Math.max(v,1e-10)),new T(C.lng*H*t,i)},unproject:function(C){for(var H=180/Math.PI,t=this.R,i=this.R_MINOR/t,M=Math.sqrt(1-i*i),l=Math.exp(-C.y/t),m=Math.PI/2-2*Math.atan(l),v=0,x=.1,g;v<15&&Math.abs(x)>1e-7;v++)g=M*Math.sin(m),g=Math.pow((1-g)/(1+g),M/2),x=Math.PI/2-2*Math.atan(l*g)-m,m+=x;return new Q(m*H,C.x*H/t)}},fC={__proto__:null,LonLat:I3,Mercator:z3,SphericalMercator:A3},ZC=V({},I1,{code:"EPSG:3395",projection:z3,transformation:(function(){var C=.5/(Math.PI*z3.R);return P2(C,.5,-C,.5)})()}),z7=V({},I1,{code:"EPSG:4326",projection:I3,transformation:P2(1/180,1,-1/180,.5)}),gC=V({},P1,{projection:I3,transformation:P2(1,0,-1,0),scale:function(C){return Math.pow(2,C)},zoom:function(C){return Math.log(C)/Math.LN2},distance:function(C,H){var t=H.lng-C.lng,i=H.lat-C.lat;return Math.sqrt(t*t+i*i)},infinite:!0});P1.Earth=I1,P1.EPSG3395=ZC,P1.EPSG3857=m3,P1.EPSG900913=w8,P1.EPSG4326=z7,P1.Simple=gC;var g1=k2.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(C){return C.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(C){return C&&C.removeLayer(this),this},getPane:function(C){return this._map.getPane(C?this.options[C]||C:this.options.pane)},addInteractiveTarget:function(C){return this._map._targets[s(C)]=this,this},removeInteractiveTarget:function(C){return delete this._map._targets[s(C)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(C){var H=C.target;if(H.hasLayer(this)){if(this._map=H,this._zoomAnimated=H._zoomAnimated,this.getEvents){var t=this.getEvents();H.on(t,this),this.once("remove",function(){H.off(t,this)},this)}this.onAdd(H),this.fire("add"),H.fire("layeradd",{layer:this})}}});z.include({addLayer:function(C){if(!C._layerAdd)throw new Error("The provided object is not a Layer.");var H=s(C);return this._layers[H]?this:(this._layers[H]=C,C._mapToAdd=this,C.beforeAdd&&C.beforeAdd(this),this.whenReady(C._layerAdd,C),this)},removeLayer:function(C){var H=s(C);return this._layers[H]?(this._loaded&&C.onRemove(this),delete this._layers[H],this._loaded&&(this.fire("layerremove",{layer:C}),C.fire("remove")),C._map=C._mapToAdd=null,this):this},hasLayer:function(C){return s(C)in this._layers},eachLayer:function(C,H){for(var t in this._layers)C.call(H,this._layers[t]);return this},_addLayers:function(C){C=C?f1(C)?C:[C]:[];for(var H=0,t=C.length;H<t;H++)this.addLayer(C[H])},_addZoomLimit:function(C){(!isNaN(C.options.maxZoom)||!isNaN(C.options.minZoom))&&(this._zoomBoundLayers[s(C)]=C,this._updateZoomLevels())},_removeZoomLimit:function(C){var H=s(C);this._zoomBoundLayers[H]&&(delete this._zoomBoundLayers[H],this._updateZoomLevels())},_updateZoomLevels:function(){var C=1/0,H=-1/0,t=this._getZoomSpan();for(var i in this._zoomBoundLayers){var M=this._zoomBoundLayers[i].options;C=M.minZoom===void 0?C:Math.min(C,M.minZoom),H=M.maxZoom===void 0?H:Math.max(H,M.maxZoom)}this._layersMaxZoom=H===-1/0?void 0:H,this._layersMinZoom=C===1/0?void 0:C,t!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var A2=g1.extend({initialize:function(C,H){S(this,H),this._layers={};var t,i;if(C)for(t=0,i=C.length;t<i;t++)this.addLayer(C[t])},addLayer:function(C){var H=this.getLayerId(C);return this._layers[H]=C,this._map&&this._map.addLayer(C),this},removeLayer:function(C){var H=C in this._layers?C:this.getLayerId(C);return this._map&&this._layers[H]&&this._map.removeLayer(this._layers[H]),delete this._layers[H],this},hasLayer:function(C){var H=typeof C=="number"?C:this.getLayerId(C);return H in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(C){var H=Array.prototype.slice.call(arguments,1),t,i;for(t in this._layers)i=this._layers[t],i[C]&&i[C].apply(i,H);return this},onAdd:function(C){this.eachLayer(C.addLayer,C)},onRemove:function(C){this.eachLayer(C.removeLayer,C)},eachLayer:function(C,H){for(var t in this._layers)C.call(H,this._layers[t]);return this},getLayer:function(C){return this._layers[C]},getLayers:function(){var C=[];return this.eachLayer(C.push,C),C},setZIndex:function(C){return this.invoke("setZIndex",C)},getLayerId:function(C){return s(C)}}),SC=function(C,H){return new A2(C,H)},T1=A2.extend({addLayer:function(C){return this.hasLayer(C)?this:(C.addEventParent(this),A2.prototype.addLayer.call(this,C),this.fire("layeradd",{layer:C}))},removeLayer:function(C){return this.hasLayer(C)?(C in this._layers&&(C=this._layers[C]),C.removeEventParent(this),A2.prototype.removeLayer.call(this,C),this.fire("layerremove",{layer:C})):this},setStyle:function(C){return this.invoke("setStyle",C)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var C=new M1;for(var H in this._layers){var t=this._layers[H];C.extend(t.getBounds?t.getBounds():t.getLatLng())}return C}}),_C=function(C,H){return new T1(C,H)},p2=k1.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(C){S(this,C)},createIcon:function(C){return this._createIcon("icon",C)},createShadow:function(C){return this._createIcon("shadow",C)},_createIcon:function(C,H){var t=this._getIconUrl(C);if(!t){if(C==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var i=this._createImg(t,H&&H.tagName==="IMG"?H:null);return this._setIconStyles(i,C),(this.options.crossOrigin||this.options.crossOrigin==="")&&(i.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),i},_setIconStyles:function(C,H){var t=this.options,i=t[H+"Size"];typeof i=="number"&&(i=[i,i]);var M=P(i),l=P(H==="shadow"&&t.shadowAnchor||t.iconAnchor||M&&M.divideBy(2,!0));C.className="leaflet-marker-"+H+" "+(t.className||""),l&&(C.style.marginLeft=-l.x+"px",C.style.marginTop=-l.y+"px"),M&&(C.style.width=M.x+"px",C.style.height=M.y+"px")},_createImg:function(C,H){return H=H||document.createElement("img"),H.src=C,H},_getIconUrl:function(C){return y.retina&&this.options[C+"RetinaUrl"]||this.options[C+"Url"]}});function bC(C){return new p2(C)}var z2=p2.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(C){return typeof z2.imagePath!="string"&&(z2.imagePath=this._detectIconPath()),(this.options.imagePath||z2.imagePath)+p2.prototype._getIconUrl.call(this,C)},_stripUrl:function(C){var H=function(t,i,M){var l=i.exec(t);return l&&l[M]};return C=H(C,/^url\((['"])?(.+)\1\)$/,2),C&&H(C,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var C=G("div","leaflet-default-icon-path",document.body),H=$2(C,"background-image")||$2(C,"backgroundImage");if(document.body.removeChild(C),H=this._stripUrl(H),H)return H;var t=document.querySelector('link[href$="leaflet.css"]');return t?t.href.substring(0,t.href.length-11-1):""}}),W7=b1.extend({initialize:function(C){this._marker=C},addHooks:function(){var C=this._marker._icon;this._draggable||(this._draggable=new z1(C,C,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),$(C,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&C1(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(C){var H=this._marker,t=H._map,i=this._marker.options.autoPanSpeed,M=this._marker.options.autoPanPadding,l=J1(H._icon),m=t.getPixelBounds(),v=t.getPixelOrigin(),x=o1(m.min._subtract(v).add(M),m.max._subtract(v).subtract(M));if(!x.contains(l)){var g=P((Math.max(x.max.x,l.x)-x.max.x)/(m.max.x-x.max.x)-(Math.min(x.min.x,l.x)-x.min.x)/(m.min.x-x.min.x),(Math.max(x.max.y,l.y)-x.max.y)/(m.max.y-x.max.y)-(Math.min(x.min.y,l.y)-x.min.y)/(m.min.y-x.min.y)).multiplyBy(i);t.panBy(g,{animate:!1}),this._draggable._newPos._add(g),this._draggable._startPos._add(g),V1(H._icon,this._draggable._newPos),this._onDrag(C),this._panRequest=a1(this._adjustPan.bind(this,C))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(C){this._marker.options.autoPan&&(m1(this._panRequest),this._panRequest=a1(this._adjustPan.bind(this,C)))},_onDrag:function(C){var H=this._marker,t=H._shadow,i=J1(H._icon),M=H._map.layerPointToLatLng(i);t&&V1(t,i),H._latlng=M,C.latlng=M,C.oldLatLng=this._oldLatLng,H.fire("move",C).fire("drag",C)},_onDragEnd:function(C){m1(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",C)}}),_5=g1.extend({options:{icon:new z2,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(C,H){S(this,H),this._latlng=I(C)},onAdd:function(C){this._zoomAnimated=this._zoomAnimated&&C.options.markerZoomAnimation,this._zoomAnimated&&C.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(C){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&C.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(C){var H=this._latlng;return this._latlng=I(C),this.update(),this.fire("move",{oldLatLng:H,latlng:this._latlng})},setZIndexOffset:function(C){return this.options.zIndexOffset=C,this.update()},getIcon:function(){return this.options.icon},setIcon:function(C){return this.options.icon=C,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var C=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(C)}return this},_initIcon:function(){var C=this.options,H="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),t=C.icon.createIcon(this._icon),i=!1;t!==this._icon&&(this._icon&&this._removeIcon(),i=!0,C.title&&(t.title=C.title),t.tagName==="IMG"&&(t.alt=C.alt||"")),$(t,H),C.keyboard&&(t.tabIndex="0",t.setAttribute("role","button")),this._icon=t,C.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&B(t,"focus",this._panOnFocus,this);var M=C.icon.createShadow(this._shadow),l=!1;M!==this._shadow&&(this._removeShadow(),l=!0),M&&($(M,H),M.alt=""),this._shadow=M,C.opacity<1&&this._updateOpacity(),i&&this.getPane().appendChild(this._icon),this._initInteraction(),M&&l&&this.getPane(C.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&K(this._icon,"focus",this._panOnFocus,this),X(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&X(this._shadow),this._shadow=null},_setPos:function(C){this._icon&&V1(this._icon,C),this._shadow&&V1(this._shadow,C),this._zIndex=C.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(C){this._icon&&(this._icon.style.zIndex=this._zIndex+C)},_animateZoom:function(C){var H=this._map._latLngToNewLayerPoint(this._latlng,C.zoom,C.center).round();this._setPos(H)},_initInteraction:function(){if(this.options.interactive&&($(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),W7)){var C=this.options.draggable;this.dragging&&(C=this.dragging.enabled(),this.dragging.disable()),this.dragging=new W7(this),C&&this.dragging.enable()}},setOpacity:function(C){return this.options.opacity=C,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var C=this.options.opacity;this._icon&&c1(this._icon,C),this._shadow&&c1(this._shadow,C)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var C=this._map;if(C){var H=this.options.icon.options,t=H.iconSize?P(H.iconSize):P(0,0),i=H.iconAnchor?P(H.iconAnchor):P(0,0);C.panInside(this._latlng,{paddingTopLeft:i,paddingBottomRight:t.subtract(i)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function yC(C,H){return new _5(C,H)}var W1=g1.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(C){this._renderer=C.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(C){return S(this,C),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&C&&Object.prototype.hasOwnProperty.call(C,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),b5=W1.extend({options:{fill:!0,radius:10},initialize:function(C,H){S(this,H),this._latlng=I(C),this._radius=this.options.radius},setLatLng:function(C){var H=this._latlng;return this._latlng=I(C),this.redraw(),this.fire("move",{oldLatLng:H,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(C){return this.options.radius=this._radius=C,this.redraw()},getRadius:function(){return this._radius},setStyle:function(C){var H=C&&C.radius||this._radius;return W1.prototype.setStyle.call(this,C),this.setRadius(H),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var C=this._radius,H=this._radiusY||C,t=this._clickTolerance(),i=[C+t,H+t];this._pxBounds=new Y(this._point.subtract(i),this._point.add(i))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(C){return C.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function OC(C,H){return new b5(C,H)}var W3=b5.extend({initialize:function(C,H,t){if(typeof H=="number"&&(H=V({},t,{radius:H})),S(this,H),this._latlng=I(C),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(C){return this._mRadius=C,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var C=[this._radius,this._radiusY||this._radius];return new M1(this._map.layerPointToLatLng(this._point.subtract(C)),this._map.layerPointToLatLng(this._point.add(C)))},setStyle:W1.prototype.setStyle,_project:function(){var C=this._latlng.lng,H=this._latlng.lat,t=this._map,i=t.options.crs;if(i.distance===I1.distance){var M=Math.PI/180,l=this._mRadius/I1.R/M,m=t.project([H+l,C]),v=t.project([H-l,C]),x=m.add(v).divideBy(2),g=t.unproject(x).lat,_=Math.acos((Math.cos(l*M)-Math.sin(H*M)*Math.sin(g*M))/(Math.cos(H*M)*Math.cos(g*M)))/M;(isNaN(_)||_===0)&&(_=l/Math.cos(Math.PI/180*H)),this._point=x.subtract(t.getPixelOrigin()),this._radius=isNaN(_)?0:x.x-t.project([g,C-_]).x,this._radiusY=x.y-m.y}else{var w=i.unproject(i.project(this._latlng).subtract([this._mRadius,0]));this._point=t.latLngToLayerPoint(this._latlng),this._radius=this._point.x-t.latLngToLayerPoint(w).x}this._updateBounds()}});function wC(C,H,t){return new W3(C,H,t)}var B1=W1.extend({options:{smoothFactor:1,noClip:!1},initialize:function(C,H){S(this,H),this._setLatLngs(C)},getLatLngs:function(){return this._latlngs},setLatLngs:function(C){return this._setLatLngs(C),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(C){for(var H=1/0,t=null,i=I2,M,l,m=0,v=this._parts.length;m<v;m++)for(var x=this._parts[m],g=1,_=x.length;g<_;g++){M=x[g-1],l=x[g];var w=i(C,M,l,!0);w<H&&(H=w,t=i(C,M,l))}return t&&(t.distance=Math.sqrt(H)),t},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return I7(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(C,H){return H=H||this._defaultShape(),C=I(C),H.push(C),this._bounds.extend(C),this.redraw()},_setLatLngs:function(C){this._bounds=new M1,this._latlngs=this._convertLatLngs(C)},_defaultShape:function(){return u1(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(C){for(var H=[],t=u1(C),i=0,M=C.length;i<M;i++)t?(H[i]=I(C[i]),this._bounds.extend(H[i])):H[i]=this._convertLatLngs(C[i]);return H},_project:function(){var C=new Y;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,C),this._bounds.isValid()&&C.isValid()&&(this._rawPxBounds=C,this._updateBounds())},_updateBounds:function(){var C=this._clickTolerance(),H=new T(C,C);this._rawPxBounds&&(this._pxBounds=new Y([this._rawPxBounds.min.subtract(H),this._rawPxBounds.max.add(H)]))},_projectLatlngs:function(C,H,t){var i=C[0]instanceof Q,M=C.length,l,m;if(i){for(m=[],l=0;l<M;l++)m[l]=this._map.latLngToLayerPoint(C[l]),t.extend(m[l]);H.push(m)}else for(l=0;l<M;l++)this._projectLatlngs(C[l],H,t)},_clipPoints:function(){var C=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(C))){if(this.options.noClip){this._parts=this._rings;return}var H=this._parts,t,i,M,l,m,v,x;for(t=0,M=0,l=this._rings.length;t<l;t++)for(x=this._rings[t],i=0,m=x.length;i<m-1;i++)v=D7(x[i],x[i+1],C,i,!0),v&&(H[M]=H[M]||[],H[M].push(v[0]),(v[1]!==x[i+1]||i===m-2)&&(H[M].push(v[1]),M++))}},_simplifyPoints:function(){for(var C=this._parts,H=this.options.smoothFactor,t=0,i=C.length;t<i;t++)C[t]=E7(C[t],H)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(C,H){var t,i,M,l,m,v,x=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(C))return!1;for(t=0,l=this._parts.length;t<l;t++)for(v=this._parts[t],i=0,m=v.length,M=m-1;i<m;M=i++)if(!(!H&&i===0)&&R7(C,v[M],v[i])<=x)return!0;return!1}});function kC(C,H){return new B1(C,H)}B1._flat=N7;var m2=B1.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return $7(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(C){var H=B1.prototype._convertLatLngs.call(this,C),t=H.length;return t>=2&&H[0]instanceof Q&&H[0].equals(H[t-1])&&H.pop(),H},_setLatLngs:function(C){B1.prototype._setLatLngs.call(this,C),u1(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return u1(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var C=this._renderer._bounds,H=this.options.weight,t=new T(H,H);if(C=new Y(C.min.subtract(t),C.max.add(t)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(C))){if(this.options.noClip){this._parts=this._rings;return}for(var i=0,M=this._rings.length,l;i<M;i++)l=B7(this._rings[i],C,!0),l.length&&this._parts.push(l)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(C){var H=!1,t,i,M,l,m,v,x,g;if(!this._pxBounds||!this._pxBounds.contains(C))return!1;for(l=0,x=this._parts.length;l<x;l++)for(t=this._parts[l],m=0,g=t.length,v=g-1;m<g;v=m++)i=t[m],M=t[v],i.y>C.y!=M.y>C.y&&C.x<(M.x-i.x)*(C.y-i.y)/(M.y-i.y)+i.x&&(H=!H);return H||B1.prototype._containsPoint.call(this,C,!0)}});function PC(C,H){return new m2(C,H)}var $1=T1.extend({initialize:function(C,H){S(this,H),this._layers={},C&&this.addData(C)},addData:function(C){var H=f1(C)?C:C.features,t,i,M;if(H){for(t=0,i=H.length;t<i;t++)M=H[t],(M.geometries||M.geometry||M.features||M.coordinates)&&this.addData(M);return this}var l=this.options;if(l.filter&&!l.filter(C))return this;var m=y5(C,l);return m?(m.feature=k5(C),m.defaultOptions=m.options,this.resetStyle(m),l.onEachFeature&&l.onEachFeature(C,m),this.addLayer(m)):this},resetStyle:function(C){return C===void 0?this.eachLayer(this.resetStyle,this):(C.options=V({},C.defaultOptions),this._setLayerStyle(C,this.options.style),this)},setStyle:function(C){return this.eachLayer(function(H){this._setLayerStyle(H,C)},this)},_setLayerStyle:function(C,H){C.setStyle&&(typeof H=="function"&&(H=H(C.feature)),C.setStyle(H))}});function y5(C,H){var t=C.type==="Feature"?C.geometry:C,i=t?t.coordinates:null,M=[],l=H&&H.pointToLayer,m=H&&H.coordsToLatLng||U3,v,x,g,_;if(!i&&!t)return null;switch(t.type){case"Point":return v=m(i),U7(l,C,v,H);case"MultiPoint":for(g=0,_=i.length;g<_;g++)v=m(i[g]),M.push(U7(l,C,v,H));return new T1(M);case"LineString":case"MultiLineString":return x=O5(i,t.type==="LineString"?0:1,m),new B1(x,H);case"Polygon":case"MultiPolygon":return x=O5(i,t.type==="Polygon"?1:2,m),new m2(x,H);case"GeometryCollection":for(g=0,_=t.geometries.length;g<_;g++){var w=y5({geometry:t.geometries[g],type:"Feature",properties:C.properties},H);w&&M.push(w)}return new T1(M);case"FeatureCollection":for(g=0,_=t.features.length;g<_;g++){var F=y5(t.features[g],H);F&&M.push(F)}return new T1(M);default:throw new Error("Invalid GeoJSON object.")}}function U7(C,H,t,i){return C?C(H,t):new _5(t,i&&i.markersInheritOptions&&i)}function U3(C){return new Q(C[1],C[0],C[2])}function O5(C,H,t){for(var i=[],M=0,l=C.length,m;M<l;M++)m=H?O5(C[M],H-1,t):(t||U3)(C[M]),i.push(m);return i}function G3(C,H){return C=I(C),C.alt!==void 0?[f(C.lng,H),f(C.lat,H),f(C.alt,H)]:[f(C.lng,H),f(C.lat,H)]}function w5(C,H,t,i){for(var M=[],l=0,m=C.length;l<m;l++)M.push(H?w5(C[l],u1(C[l])?0:H-1,t,i):G3(C[l],i));return!H&&t&&M.length>0&&M.push(M[0].slice()),M}function c2(C,H){return C.feature?V({},C.feature,{geometry:H}):k5(H)}function k5(C){return C.type==="Feature"||C.type==="FeatureCollection"?C:{type:"Feature",properties:{},geometry:C}}var Q3={toGeoJSON:function(C){return c2(this,{type:"Point",coordinates:G3(this.getLatLng(),C)})}};_5.include(Q3),W3.include(Q3),b5.include(Q3),B1.include({toGeoJSON:function(C){var H=!u1(this._latlngs),t=w5(this._latlngs,H?1:0,!1,C);return c2(this,{type:(H?"Multi":"")+"LineString",coordinates:t})}}),m2.include({toGeoJSON:function(C){var H=!u1(this._latlngs),t=H&&!u1(this._latlngs[0]),i=w5(this._latlngs,t?2:H?1:0,!0,C);return H||(i=[i]),c2(this,{type:(t?"Multi":"")+"Polygon",coordinates:i})}}),A2.include({toMultiPoint:function(C){var H=[];return this.eachLayer(function(t){H.push(t.toGeoJSON(C).geometry.coordinates)}),c2(this,{type:"MultiPoint",coordinates:H})},toGeoJSON:function(C){var H=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(H==="MultiPoint")return this.toMultiPoint(C);var t=H==="GeometryCollection",i=[];return this.eachLayer(function(M){if(M.toGeoJSON){var l=M.toGeoJSON(C);if(t)i.push(l.geometry);else{var m=k5(l);m.type==="FeatureCollection"?i.push.apply(i,m.features):i.push(m)}}}),t?c2(this,{geometries:i,type:"GeometryCollection"}):{type:"FeatureCollection",features:i}}});function G7(C,H){return new $1(C,H)}var TC=G7,P5=g1.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(C,H,t){this._url=C,this._bounds=H1(H),S(this,t)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&($(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){X(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(C){return this.options.opacity=C,this._image&&this._updateOpacity(),this},setStyle:function(C){return C.opacity&&this.setOpacity(C.opacity),this},bringToFront:function(){return this._map&&d2(this._image),this},bringToBack:function(){return this._map&&l2(this._image),this},setUrl:function(C){return this._url=C,this._image&&(this._image.src=C),this},setBounds:function(C){return this._bounds=H1(C),this._map&&this._reset(),this},getEvents:function(){var C={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(C.zoomanim=this._animateZoom),C},setZIndex:function(C){return this.options.zIndex=C,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var C=this._url.tagName==="IMG",H=this._image=C?this._url:G("img");if($(H,"leaflet-image-layer"),this._zoomAnimated&&$(H,"leaflet-zoom-animated"),this.options.className&&$(H,this.options.className),H.onselectstart=c,H.onmousemove=c,H.onload=o(this.fire,this,"load"),H.onerror=o(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(H.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),C){this._url=H.src;return}H.src=this._url,H.alt=this.options.alt},_animateZoom:function(C){var H=this._map.getZoomScale(C.zoom),t=this._map._latLngBoundsToNewLayerBounds(this._bounds,C.zoom,C.center).min;X1(this._image,t,H)},_reset:function(){var C=this._image,H=new Y(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),t=H.getSize();V1(C,H.min),C.style.width=t.x+"px",C.style.height=t.y+"px"},_updateOpacity:function(){c1(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var C=this.options.errorOverlayUrl;C&&this._url!==C&&(this._url=C,this._image.src=C)},getCenter:function(){return this._bounds.getCenter()}}),BC=function(C,H,t){return new P5(C,H,t)},Q7=P5.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var C=this._url.tagName==="VIDEO",H=this._image=C?this._url:G("video");if($(H,"leaflet-image-layer"),this._zoomAnimated&&$(H,"leaflet-zoom-animated"),this.options.className&&$(H,this.options.className),H.onselectstart=c,H.onmousemove=c,H.onloadeddata=o(this.fire,this,"load"),C){for(var t=H.getElementsByTagName("source"),i=[],M=0;M<t.length;M++)i.push(t[M].src);this._url=t.length>0?i:[H.src];return}f1(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(H.style,"objectFit")&&(H.style.objectFit="fill"),H.autoplay=!!this.options.autoplay,H.loop=!!this.options.loop,H.muted=!!this.options.muted,H.playsInline=!!this.options.playsInline;for(var l=0;l<this._url.length;l++){var m=G("source");m.src=this._url[l],H.appendChild(m)}}});function $C(C,H,t){return new Q7(C,H,t)}var K7=P5.extend({_initImage:function(){var C=this._image=this._url;$(C,"leaflet-image-layer"),this._zoomAnimated&&$(C,"leaflet-zoom-animated"),this.options.className&&$(C,this.options.className),C.onselectstart=c,C.onmousemove=c}});function EC(C,H,t){return new K7(C,H,t)}var y1=g1.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(C,H){C&&(C instanceof Q||f1(C))?(this._latlng=I(C),S(this,H)):(S(this,C),this._source=H),this.options.content&&(this._content=this.options.content)},openOn:function(C){return C=arguments.length?C:this._source._map,C.hasLayer(this)||C.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(C){return this._map?this.close():(arguments.length?this._source=C:C=this._source,this._prepareOpen(),this.openOn(C._map)),this},onAdd:function(C){this._zoomAnimated=C._zoomAnimated,this._container||this._initLayout(),C._fadeAnimated&&c1(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),C._fadeAnimated&&c1(this._container,1),this.bringToFront(),this.options.interactive&&($(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(C){C._fadeAnimated?(c1(this._container,0),this._removeTimeout=setTimeout(o(X,void 0,this._container),200)):X(this._container),this.options.interactive&&(C1(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(C){return this._latlng=I(C),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(C){return this._content=C,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var C={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(C.zoomanim=this._animateZoom),C},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&d2(this._container),this},bringToBack:function(){return this._map&&l2(this._container),this},_prepareOpen:function(C){var H=this._source;if(!H._map)return!1;if(H instanceof T1){H=null;var t=this._source._layers;for(var i in t)if(t[i]._map){H=t[i];break}if(!H)return!1;this._source=H}if(!C)if(H.getCenter)C=H.getCenter();else if(H.getLatLng)C=H.getLatLng();else if(H.getBounds)C=H.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(C),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var C=this._contentNode,H=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof H=="string")C.innerHTML=H;else{for(;C.hasChildNodes();)C.removeChild(C.firstChild);C.appendChild(H)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var C=this._map.latLngToLayerPoint(this._latlng),H=P(this.options.offset),t=this._getAnchor();this._zoomAnimated?V1(this._container,C.add(t)):H=H.add(C).add(t);var i=this._containerBottom=-H.y,M=this._containerLeft=-Math.round(this._containerWidth/2)+H.x;this._container.style.bottom=i+"px",this._container.style.left=M+"px"}},_getAnchor:function(){return[0,0]}});z.include({_initOverlay:function(C,H,t,i){var M=H;return M instanceof C||(M=new C(i).setContent(H)),t&&M.setLatLng(t),M}}),g1.include({_initOverlay:function(C,H,t,i){var M=t;return M instanceof C?(S(M,i),M._source=this):(M=H&&!i?H:new C(i,this),M.setContent(t)),M}});var T5=y1.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(C){return C=arguments.length?C:this._source._map,!C.hasLayer(this)&&C._popup&&C._popup.options.autoClose&&C.removeLayer(C._popup),C._popup=this,y1.prototype.openOn.call(this,C)},onAdd:function(C){y1.prototype.onAdd.call(this,C),C.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof W1||this._source.on("preclick",C2))},onRemove:function(C){y1.prototype.onRemove.call(this,C),C.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof W1||this._source.off("preclick",C2))},getEvents:function(){var C=y1.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(C.preclick=this.close),this.options.keepInView&&(C.moveend=this._adjustPan),C},_initLayout:function(){var C="leaflet-popup",H=this._container=G("div",C+" "+(this.options.className||"")+" leaflet-zoom-animated"),t=this._wrapper=G("div",C+"-content-wrapper",H);if(this._contentNode=G("div",C+"-content",t),D2(H),$3(this._contentNode),B(H,"contextmenu",C2),this._tipContainer=G("div",C+"-tip-container",H),this._tip=G("div",C+"-tip",this._tipContainer),this.options.closeButton){var i=this._closeButton=G("a",C+"-close-button",H);i.setAttribute("role","button"),i.setAttribute("aria-label","Close popup"),i.href="#close",i.innerHTML='<span aria-hidden="true">&#215;</span>',B(i,"click",function(M){t1(M),this.close()},this)}},_updateLayout:function(){var C=this._contentNode,H=C.style;H.width="",H.whiteSpace="nowrap";var t=C.offsetWidth;t=Math.min(t,this.options.maxWidth),t=Math.max(t,this.options.minWidth),H.width=t+1+"px",H.whiteSpace="",H.height="";var i=C.offsetHeight,M=this.options.maxHeight,l="leaflet-popup-scrolled";M&&i>M?(H.height=M+"px",$(C,l)):C1(C,l),this._containerWidth=this._container.offsetWidth},_animateZoom:function(C){var H=this._map._latLngToNewLayerPoint(this._latlng,C.zoom,C.center),t=this._getAnchor();V1(this._container,H.add(t))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var C=this._map,H=parseInt($2(this._container,"marginBottom"),10)||0,t=this._container.offsetHeight+H,i=this._containerWidth,M=new T(this._containerLeft,-t-this._containerBottom);M._add(J1(this._container));var l=C.layerPointToContainerPoint(M),m=P(this.options.autoPanPadding),v=P(this.options.autoPanPaddingTopLeft||m),x=P(this.options.autoPanPaddingBottomRight||m),g=C.getSize(),_=0,w=0;l.x+i+x.x>g.x&&(_=l.x+i-g.x+x.x),l.x-_-v.x<0&&(_=l.x-v.x),l.y+t+x.y>g.y&&(w=l.y+t-g.y+x.y),l.y-w-v.y<0&&(w=l.y-v.y),(_||w)&&(this.options.keepInView&&(this._autopanning=!0),C.fire("autopanstart").panBy([_,w]))}},_getAnchor:function(){return P(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),RC=function(C,H){return new T5(C,H)};z.mergeOptions({closePopupOnClick:!0}),z.include({openPopup:function(C,H,t){return this._initOverlay(T5,C,H,t).openOn(this),this},closePopup:function(C){return C=arguments.length?C:this._popup,C&&C.close(),this}}),g1.include({bindPopup:function(C,H){return this._popup=this._initOverlay(T5,this._popup,C,H),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(C){return this._popup&&(this instanceof T1||(this._popup._source=this),this._popup._prepareOpen(C||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(C){return this._popup&&this._popup.setContent(C),this},getPopup:function(){return this._popup},_openPopup:function(C){if(!(!this._popup||!this._map)){H2(C);var H=C.layer||C.target;if(this._popup._source===H&&!(H instanceof W1)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(C.latlng);return}this._popup._source=H,this.openPopup(C.latlng)}},_movePopup:function(C){this._popup.setLatLng(C.latlng)},_onKeyPress:function(C){C.originalEvent.keyCode===13&&this._openPopup(C)}});var B5=y1.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(C){y1.prototype.onAdd.call(this,C),this.setOpacity(this.options.opacity),C.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(C){y1.prototype.onRemove.call(this,C),C.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var C=y1.prototype.getEvents.call(this);return this.options.permanent||(C.preclick=this.close),C},_initLayout:function(){var C="leaflet-tooltip",H=C+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=G("div",H),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+s(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(C){var H,t,i=this._map,M=this._container,l=i.latLngToContainerPoint(i.getCenter()),m=i.layerPointToContainerPoint(C),v=this.options.direction,x=M.offsetWidth,g=M.offsetHeight,_=P(this.options.offset),w=this._getAnchor();v==="top"?(H=x/2,t=g):v==="bottom"?(H=x/2,t=0):v==="center"?(H=x/2,t=g/2):v==="right"?(H=0,t=g/2):v==="left"?(H=x,t=g/2):m.x<l.x?(v="right",H=0,t=g/2):(v="left",H=x+(_.x+w.x)*2,t=g/2),C=C.subtract(P(H,t,!0)).add(_).add(w),C1(M,"leaflet-tooltip-right"),C1(M,"leaflet-tooltip-left"),C1(M,"leaflet-tooltip-top"),C1(M,"leaflet-tooltip-bottom"),$(M,"leaflet-tooltip-"+v),V1(M,C)},_updatePosition:function(){var C=this._map.latLngToLayerPoint(this._latlng);this._setPosition(C)},setOpacity:function(C){this.options.opacity=C,this._container&&c1(this._container,C)},_animateZoom:function(C){var H=this._map._latLngToNewLayerPoint(this._latlng,C.zoom,C.center);this._setPosition(H)},_getAnchor:function(){return P(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),FC=function(C,H){return new B5(C,H)};z.include({openTooltip:function(C,H,t){return this._initOverlay(B5,C,H,t).openOn(this),this},closeTooltip:function(C){return C.close(),this}}),g1.include({bindTooltip:function(C,H){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(B5,this._tooltip,C,H),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(C){if(!(!C&&this._tooltipHandlersAdded)){var H=C?"off":"on",t={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?t.add=this._openTooltip:(t.mouseover=this._openTooltip,t.mouseout=this.closeTooltip,t.click=this._openTooltip,this._map?this._addFocusListeners():t.add=this._addFocusListeners),this._tooltip.options.sticky&&(t.mousemove=this._moveTooltip),this[H](t),this._tooltipHandlersAdded=!C}},openTooltip:function(C){return this._tooltip&&(this instanceof T1||(this._tooltip._source=this),this._tooltip._prepareOpen(C)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(C){return this._tooltip&&this._tooltip.setContent(C),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(C){var H=typeof C.getElement=="function"&&C.getElement();H&&(B(H,"focus",function(){this._tooltip._source=C,this.openTooltip()},this),B(H,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(C){var H=typeof C.getElement=="function"&&C.getElement();H&&H.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(C){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var H=this;this._map.once("moveend",function(){H._openOnceFlag=!1,H._openTooltip(C)});return}this._tooltip._source=C.layer||C.target,this.openTooltip(this._tooltip.options.sticky?C.latlng:void 0)}},_moveTooltip:function(C){var H=C.latlng,t,i;this._tooltip.options.sticky&&C.originalEvent&&(t=this._map.mouseEventToContainerPoint(C.originalEvent),i=this._map.containerPointToLayerPoint(t),H=this._map.layerPointToLatLng(i)),this._tooltip.setLatLng(H)}});var j7=p2.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(C){var H=C&&C.tagName==="DIV"?C:document.createElement("div"),t=this.options;if(t.html instanceof Element?(x5(H),H.appendChild(t.html)):H.innerHTML=t.html!==!1?t.html:"",t.bgPos){var i=P(t.bgPos);H.style.backgroundPosition=-i.x+"px "+-i.y+"px"}return this._setIconStyles(H,"icon"),H},createShadow:function(){return null}});function DC(C){return new j7(C)}p2.Default=z2;var W2=g1.extend({options:{tileSize:256,opacity:1,updateWhenIdle:y.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(C){S(this,C)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(C){C._addZoomLimit(this)},onRemove:function(C){this._removeAllTiles(),X(this._container),C._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(d2(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(l2(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(C){return this.options.opacity=C,this._updateOpacity(),this},setZIndex:function(C){return this.options.zIndex=C,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var C=this._clampZoom(this._map.getZoom());C!==this._tileZoom&&(this._tileZoom=C,this._updateLevels()),this._update()}return this},getEvents:function(){var C={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=A(this._onMoveEnd,this.options.updateInterval,this)),C.move=this._onMove),this._zoomAnimated&&(C.zoomanim=this._animateZoom),C},createTile:function(){return document.createElement("div")},getTileSize:function(){var C=this.options.tileSize;return C instanceof T?C:new T(C,C)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(C){for(var H=this.getPane().children,t=-C(-1/0,1/0),i=0,M=H.length,l;i<M;i++)l=H[i].style.zIndex,H[i]!==this._container&&l&&(t=C(t,+l));isFinite(t)&&(this.options.zIndex=t+C(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!y.ielt9){c1(this._container,this.options.opacity);var C=+new Date,H=!1,t=!1;for(var i in this._tiles){var M=this._tiles[i];if(!(!M.current||!M.loaded)){var l=Math.min(1,(C-M.loaded)/200);c1(M.el,l),l<1?H=!0:(M.active?t=!0:this._onOpaqueTile(M),M.active=!0)}}t&&!this._noPrune&&this._pruneTiles(),H&&(m1(this._fadeFrame),this._fadeFrame=a1(this._updateOpacity,this))}},_onOpaqueTile:c,_initContainer:function(){this._container||(this._container=G("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var C=this._tileZoom,H=this.options.maxZoom;if(C!==void 0){for(var t in this._levels)t=Number(t),this._levels[t].el.children.length||t===C?(this._levels[t].el.style.zIndex=H-Math.abs(C-t),this._onUpdateLevel(t)):(X(this._levels[t].el),this._removeTilesAtZoom(t),this._onRemoveLevel(t),delete this._levels[t]);var i=this._levels[C],M=this._map;return i||(i=this._levels[C]={},i.el=G("div","leaflet-tile-container leaflet-zoom-animated",this._container),i.el.style.zIndex=H,i.origin=M.project(M.unproject(M.getPixelOrigin()),C).round(),i.zoom=C,this._setZoomTransform(i,M.getCenter(),M.getZoom()),c(i.el.offsetWidth),this._onCreateLevel(i)),this._level=i,i}},_onUpdateLevel:c,_onRemoveLevel:c,_onCreateLevel:c,_pruneTiles:function(){if(this._map){var C,H,t=this._map.getZoom();if(t>this.options.maxZoom||t<this.options.minZoom){this._removeAllTiles();return}for(C in this._tiles)H=this._tiles[C],H.retain=H.current;for(C in this._tiles)if(H=this._tiles[C],H.current&&!H.active){var i=H.coords;this._retainParent(i.x,i.y,i.z,i.z-5)||this._retainChildren(i.x,i.y,i.z,i.z+2)}for(C in this._tiles)this._tiles[C].retain||this._removeTile(C)}},_removeTilesAtZoom:function(C){for(var H in this._tiles)this._tiles[H].coords.z===C&&this._removeTile(H)},_removeAllTiles:function(){for(var C in this._tiles)this._removeTile(C)},_invalidateAll:function(){for(var C in this._levels)X(this._levels[C].el),this._onRemoveLevel(Number(C)),delete this._levels[C];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(C,H,t,i){var M=Math.floor(C/2),l=Math.floor(H/2),m=t-1,v=new T(+M,+l);v.z=+m;var x=this._tileCoordsToKey(v),g=this._tiles[x];return g&&g.active?(g.retain=!0,!0):(g&&g.loaded&&(g.retain=!0),m>i?this._retainParent(M,l,m,i):!1)},_retainChildren:function(C,H,t,i){for(var M=2*C;M<2*C+2;M++)for(var l=2*H;l<2*H+2;l++){var m=new T(M,l);m.z=t+1;var v=this._tileCoordsToKey(m),x=this._tiles[v];if(x&&x.active){x.retain=!0;continue}else x&&x.loaded&&(x.retain=!0);t+1<i&&this._retainChildren(M,l,t+1,i)}},_resetView:function(C){var H=C&&(C.pinch||C.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),H,H)},_animateZoom:function(C){this._setView(C.center,C.zoom,!0,C.noUpdate)},_clampZoom:function(C){var H=this.options;return H.minNativeZoom!==void 0&&C<H.minNativeZoom?H.minNativeZoom:H.maxNativeZoom!==void 0&&H.maxNativeZoom<C?H.maxNativeZoom:C},_setView:function(C,H,t,i){var M=Math.round(H);this.options.maxZoom!==void 0&&M>this.options.maxZoom||this.options.minZoom!==void 0&&M<this.options.minZoom?M=void 0:M=this._clampZoom(M);var l=this.options.updateWhenZooming&&M!==this._tileZoom;(!i||l)&&(this._tileZoom=M,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),M!==void 0&&this._update(C),t||this._pruneTiles(),this._noPrune=!!t),this._setZoomTransforms(C,H)},_setZoomTransforms:function(C,H){for(var t in this._levels)this._setZoomTransform(this._levels[t],C,H)},_setZoomTransform:function(C,H,t){var i=this._map.getZoomScale(t,C.zoom),M=C.origin.multiplyBy(i).subtract(this._map._getNewPixelOrigin(H,t)).round();y.any3d?X1(C.el,M,i):V1(C.el,M)},_resetGrid:function(){var C=this._map,H=C.options.crs,t=this._tileSize=this.getTileSize(),i=this._tileZoom,M=this._map.getPixelWorldBounds(this._tileZoom);M&&(this._globalTileRange=this._pxBoundsToTileRange(M)),this._wrapX=H.wrapLng&&!this.options.noWrap&&[Math.floor(C.project([0,H.wrapLng[0]],i).x/t.x),Math.ceil(C.project([0,H.wrapLng[1]],i).x/t.y)],this._wrapY=H.wrapLat&&!this.options.noWrap&&[Math.floor(C.project([H.wrapLat[0],0],i).y/t.x),Math.ceil(C.project([H.wrapLat[1],0],i).y/t.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(C){var H=this._map,t=H._animatingZoom?Math.max(H._animateToZoom,H.getZoom()):H.getZoom(),i=H.getZoomScale(t,this._tileZoom),M=H.project(C,this._tileZoom).floor(),l=H.getSize().divideBy(i*2);return new Y(M.subtract(l),M.add(l))},_update:function(C){var H=this._map;if(H){var t=this._clampZoom(H.getZoom());if(C===void 0&&(C=H.getCenter()),this._tileZoom!==void 0){var i=this._getTiledPixelBounds(C),M=this._pxBoundsToTileRange(i),l=M.getCenter(),m=[],v=this.options.keepBuffer,x=new Y(M.getBottomLeft().subtract([v,-v]),M.getTopRight().add([v,-v]));if(!(isFinite(M.min.x)&&isFinite(M.min.y)&&isFinite(M.max.x)&&isFinite(M.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var g in this._tiles){var _=this._tiles[g].coords;(_.z!==this._tileZoom||!x.contains(new T(_.x,_.y)))&&(this._tiles[g].current=!1)}if(Math.abs(t-this._tileZoom)>1){this._setView(C,t);return}for(var w=M.min.y;w<=M.max.y;w++)for(var F=M.min.x;F<=M.max.x;F++){var r1=new T(F,w);if(r1.z=this._tileZoom,!!this._isValidTile(r1)){var L1=this._tiles[this._tileCoordsToKey(r1)];L1?L1.current=!0:m.push(r1)}}if(m.sort(function(n1,v2){return n1.distanceTo(l)-v2.distanceTo(l)}),m.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var v1=document.createDocumentFragment();for(F=0;F<m.length;F++)this._addTile(m[F],v1);this._level.el.appendChild(v1)}}}},_isValidTile:function(C){var H=this._map.options.crs;if(!H.infinite){var t=this._globalTileRange;if(!H.wrapLng&&(C.x<t.min.x||C.x>t.max.x)||!H.wrapLat&&(C.y<t.min.y||C.y>t.max.y))return!1}if(!this.options.bounds)return!0;var i=this._tileCoordsToBounds(C);return H1(this.options.bounds).overlaps(i)},_keyToBounds:function(C){return this._tileCoordsToBounds(this._keyToTileCoords(C))},_tileCoordsToNwSe:function(C){var H=this._map,t=this.getTileSize(),i=C.scaleBy(t),M=i.add(t),l=H.unproject(i,C.z),m=H.unproject(M,C.z);return[l,m]},_tileCoordsToBounds:function(C){var H=this._tileCoordsToNwSe(C),t=new M1(H[0],H[1]);return this.options.noWrap||(t=this._map.wrapLatLngBounds(t)),t},_tileCoordsToKey:function(C){return C.x+":"+C.y+":"+C.z},_keyToTileCoords:function(C){var H=C.split(":"),t=new T(+H[0],+H[1]);return t.z=+H[2],t},_removeTile:function(C){var H=this._tiles[C];H&&(X(H.el),delete this._tiles[C],this.fire("tileunload",{tile:H.el,coords:this._keyToTileCoords(C)}))},_initTile:function(C){$(C,"leaflet-tile");var H=this.getTileSize();C.style.width=H.x+"px",C.style.height=H.y+"px",C.onselectstart=c,C.onmousemove=c,y.ielt9&&this.options.opacity<1&&c1(C,this.options.opacity)},_addTile:function(C,H){var t=this._getTilePos(C),i=this._tileCoordsToKey(C),M=this.createTile(this._wrapCoords(C),o(this._tileReady,this,C));this._initTile(M),this.createTile.length<2&&a1(o(this._tileReady,this,C,null,M)),V1(M,t),this._tiles[i]={el:M,coords:C,current:!0},H.appendChild(M),this.fire("tileloadstart",{tile:M,coords:C})},_tileReady:function(C,H,t){H&&this.fire("tileerror",{error:H,tile:t,coords:C});var i=this._tileCoordsToKey(C);t=this._tiles[i],t&&(t.loaded=+new Date,this._map._fadeAnimated?(c1(t.el,0),m1(this._fadeFrame),this._fadeFrame=a1(this._updateOpacity,this)):(t.active=!0,this._pruneTiles()),H||($(t.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:t.el,coords:C})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),y.ielt9||!this._map._fadeAnimated?a1(this._pruneTiles,this):setTimeout(o(this._pruneTiles,this),250)))},_getTilePos:function(C){return C.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(C){var H=new T(this._wrapX?p(C.x,this._wrapX):C.x,this._wrapY?p(C.y,this._wrapY):C.y);return H.z=C.z,H},_pxBoundsToTileRange:function(C){var H=this.getTileSize();return new Y(C.min.unscaleBy(H).floor(),C.max.unscaleBy(H).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var C in this._tiles)if(!this._tiles[C].loaded)return!1;return!0}});function NC(C){return new W2(C)}var u2=W2.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(C,H){this._url=C,H=S(this,H),H.detectRetina&&y.retina&&H.maxZoom>0?(H.tileSize=Math.floor(H.tileSize/2),H.zoomReverse?(H.zoomOffset--,H.minZoom=Math.min(H.maxZoom,H.minZoom+1)):(H.zoomOffset++,H.maxZoom=Math.max(H.minZoom,H.maxZoom-1)),H.minZoom=Math.max(0,H.minZoom)):H.zoomReverse?H.minZoom=Math.min(H.maxZoom,H.minZoom):H.maxZoom=Math.max(H.minZoom,H.maxZoom),typeof H.subdomains=="string"&&(H.subdomains=H.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(C,H){return this._url===C&&H===void 0&&(H=!0),this._url=C,H||this.redraw(),this},createTile:function(C,H){var t=document.createElement("img");return B(t,"load",o(this._tileOnLoad,this,H,t)),B(t,"error",o(this._tileOnError,this,H,t)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(t.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(t.referrerPolicy=this.options.referrerPolicy),t.alt="",t.src=this.getTileUrl(C),t},getTileUrl:function(C){var H={r:y.retina?"@2x":"",s:this._getSubdomain(C),x:C.x,y:C.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var t=this._globalTileRange.max.y-C.y;this.options.tms&&(H.y=t),H["-y"]=t}return Y0(this._url,V(H,this.options))},_tileOnLoad:function(C,H){y.ielt9?setTimeout(o(C,this,null,H),0):C(null,H)},_tileOnError:function(C,H,t){var i=this.options.errorTileUrl;i&&H.getAttribute("src")!==i&&(H.src=i),C(t,H)},_onTileRemove:function(C){C.tile.onload=null},_getZoomForUrl:function(){var C=this._tileZoom,H=this.options.maxZoom,t=this.options.zoomReverse,i=this.options.zoomOffset;return t&&(C=H-C),C+i},_getSubdomain:function(C){var H=Math.abs(C.x+C.y)%this.options.subdomains.length;return this.options.subdomains[H]},_abortLoading:function(){var C,H;for(C in this._tiles)if(this._tiles[C].coords.z!==this._tileZoom&&(H=this._tiles[C].el,H.onload=c,H.onerror=c,!H.complete)){H.src=c5;var t=this._tiles[C].coords;X(H),delete this._tiles[C],this.fire("tileabort",{tile:H,coords:t})}},_removeTile:function(C){var H=this._tiles[C];if(H)return H.el.setAttribute("src",c5),W2.prototype._removeTile.call(this,C)},_tileReady:function(C,H,t){if(!(!this._map||t&&t.getAttribute("src")===c5))return W2.prototype._tileReady.call(this,C,H,t)}});function q7(C,H){return new u2(C,H)}var Y7=u2.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(C,H){this._url=C;var t=V({},this.defaultWmsParams);for(var i in H)i in this.options||(t[i]=H[i]);H=S(this,H);var M=H.detectRetina&&y.retina?2:1,l=this.getTileSize();t.width=l.x*M,t.height=l.y*M,this.wmsParams=t},onAdd:function(C){this._crs=this.options.crs||C.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var H=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[H]=this._crs.code,u2.prototype.onAdd.call(this,C)},getTileUrl:function(C){var H=this._tileCoordsToNwSe(C),t=this._crs,i=o1(t.project(H[0]),t.project(H[1])),M=i.min,l=i.max,m=(this._wmsVersion>=1.3&&this._crs===z7?[M.y,M.x,l.y,l.x]:[M.x,M.y,l.x,l.y]).join(","),v=u2.prototype.getTileUrl.call(this,C);return v+J(this.wmsParams,v,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+m},setParams:function(C,H){return V(this.wmsParams,C),H||this.redraw(),this}});function IC(C,H){return new Y7(C,H)}u2.WMS=Y7,q7.wms=IC;var E1=g1.extend({options:{padding:.1},initialize:function(C){S(this,C),s(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),$(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var C={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(C.zoomanim=this._onAnimZoom),C},_onAnimZoom:function(C){this._updateTransform(C.center,C.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(C,H){var t=this._map.getZoomScale(H,this._zoom),i=this._map.getSize().multiplyBy(.5+this.options.padding),M=this._map.project(this._center,H),l=i.multiplyBy(-t).add(M).subtract(this._map._getNewPixelOrigin(C,H));y.any3d?X1(this._container,l,t):V1(this._container,l)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var C in this._layers)this._layers[C]._reset()},_onZoomEnd:function(){for(var C in this._layers)this._layers[C]._project()},_updatePaths:function(){for(var C in this._layers)this._layers[C]._update()},_update:function(){var C=this.options.padding,H=this._map.getSize(),t=this._map.containerPointToLayerPoint(H.multiplyBy(-C)).round();this._bounds=new Y(t,t.add(H.multiplyBy(1+C*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),X7=E1.extend({options:{tolerance:0},getEvents:function(){var C=E1.prototype.getEvents.call(this);return C.viewprereset=this._onViewPreReset,C},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){E1.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var C=this._container=document.createElement("canvas");B(C,"mousemove",this._onMouseMove,this),B(C,"click dblclick mousedown mouseup contextmenu",this._onClick,this),B(C,"mouseout",this._handleMouseOut,this),C._leaflet_disable_events=!0,this._ctx=C.getContext("2d")},_destroyContainer:function(){m1(this._redrawRequest),delete this._ctx,X(this._container),K(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var C;this._redrawBounds=null;for(var H in this._layers)C=this._layers[H],C._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){E1.prototype._update.call(this);var C=this._bounds,H=this._container,t=C.getSize(),i=y.retina?2:1;V1(H,C.min),H.width=i*t.x,H.height=i*t.y,H.style.width=t.x+"px",H.style.height=t.y+"px",y.retina&&this._ctx.scale(2,2),this._ctx.translate(-C.min.x,-C.min.y),this.fire("update")}},_reset:function(){E1.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(C){this._updateDashArray(C),this._layers[s(C)]=C;var H=C._order={layer:C,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=H),this._drawLast=H,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(C){this._requestRedraw(C)},_removePath:function(C){var H=C._order,t=H.next,i=H.prev;t?t.prev=i:this._drawLast=i,i?i.next=t:this._drawFirst=t,delete C._order,delete this._layers[s(C)],this._requestRedraw(C)},_updatePath:function(C){this._extendRedrawBounds(C),C._project(),C._update(),this._requestRedraw(C)},_updateStyle:function(C){this._updateDashArray(C),this._requestRedraw(C)},_updateDashArray:function(C){if(typeof C.options.dashArray=="string"){var H=C.options.dashArray.split(/[, ]+/),t=[],i,M;for(M=0;M<H.length;M++){if(i=Number(H[M]),isNaN(i))return;t.push(i)}C.options._dashArray=t}else C.options._dashArray=C.options.dashArray},_requestRedraw:function(C){this._map&&(this._extendRedrawBounds(C),this._redrawRequest=this._redrawRequest||a1(this._redraw,this))},_extendRedrawBounds:function(C){if(C._pxBounds){var H=(C.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new Y,this._redrawBounds.extend(C._pxBounds.min.subtract([H,H])),this._redrawBounds.extend(C._pxBounds.max.add([H,H]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var C=this._redrawBounds;if(C){var H=C.getSize();this._ctx.clearRect(C.min.x,C.min.y,H.x,H.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var C,H=this._redrawBounds;if(this._ctx.save(),H){var t=H.getSize();this._ctx.beginPath(),this._ctx.rect(H.min.x,H.min.y,t.x,t.y),this._ctx.clip()}this._drawing=!0;for(var i=this._drawFirst;i;i=i.next)C=i.layer,(!H||C._pxBounds&&C._pxBounds.intersects(H))&&C._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(C,H){if(this._drawing){var t,i,M,l,m=C._parts,v=m.length,x=this._ctx;if(v){for(x.beginPath(),t=0;t<v;t++){for(i=0,M=m[t].length;i<M;i++)l=m[t][i],x[i?"lineTo":"moveTo"](l.x,l.y);H&&x.closePath()}this._fillStroke(x,C)}}},_updateCircle:function(C){if(!(!this._drawing||C._empty())){var H=C._point,t=this._ctx,i=Math.max(Math.round(C._radius),1),M=(Math.max(Math.round(C._radiusY),1)||i)/i;M!==1&&(t.save(),t.scale(1,M)),t.beginPath(),t.arc(H.x,H.y/M,i,0,Math.PI*2,!1),M!==1&&t.restore(),this._fillStroke(t,C)}},_fillStroke:function(C,H){var t=H.options;t.fill&&(C.globalAlpha=t.fillOpacity,C.fillStyle=t.fillColor||t.color,C.fill(t.fillRule||"evenodd")),t.stroke&&t.weight!==0&&(C.setLineDash&&C.setLineDash(H.options&&H.options._dashArray||[]),C.globalAlpha=t.opacity,C.lineWidth=t.weight,C.strokeStyle=t.color,C.lineCap=t.lineCap,C.lineJoin=t.lineJoin,C.stroke())},_onClick:function(C){for(var H=this._map.mouseEventToLayerPoint(C),t,i,M=this._drawFirst;M;M=M.next)t=M.layer,t.options.interactive&&t._containsPoint(H)&&(!(C.type==="click"||C.type==="preclick")||!this._map._draggableMoved(t))&&(i=t);this._fireEvent(i?[i]:!1,C)},_onMouseMove:function(C){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var H=this._map.mouseEventToLayerPoint(C);this._handleMouseHover(C,H)}},_handleMouseOut:function(C){var H=this._hoveredLayer;H&&(C1(this._container,"leaflet-interactive"),this._fireEvent([H],C,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(C,H){if(!this._mouseHoverThrottled){for(var t,i,M=this._drawFirst;M;M=M.next)t=M.layer,t.options.interactive&&t._containsPoint(H)&&(i=t);i!==this._hoveredLayer&&(this._handleMouseOut(C),i&&($(this._container,"leaflet-interactive"),this._fireEvent([i],C,"mouseover"),this._hoveredLayer=i)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,C),this._mouseHoverThrottled=!0,setTimeout(o(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(C,H,t){this._map._fireDOMEvent(H,t||H.type,C)},_bringToFront:function(C){var H=C._order;if(H){var t=H.next,i=H.prev;if(t)t.prev=i;else return;i?i.next=t:t&&(this._drawFirst=t),H.prev=this._drawLast,this._drawLast.next=H,H.next=null,this._drawLast=H,this._requestRedraw(C)}},_bringToBack:function(C){var H=C._order;if(H){var t=H.next,i=H.prev;if(i)i.next=t;else return;t?t.prev=i:i&&(this._drawLast=i),H.prev=null,H.next=this._drawFirst,this._drawFirst.prev=H,this._drawFirst=H,this._requestRedraw(C)}}});function J7(C){return y.canvas?new X7(C):null}var U2=(function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(C){return document.createElement("<lvml:"+C+' class="lvml">')}}catch{}return function(C){return document.createElement("<"+C+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}})(),zC={_initContainer:function(){this._container=G("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(E1.prototype._update.call(this),this.fire("update"))},_initPath:function(C){var H=C._container=U2("shape");$(H,"leaflet-vml-shape "+(this.options.className||"")),H.coordsize="1 1",C._path=U2("path"),H.appendChild(C._path),this._updateStyle(C),this._layers[s(C)]=C},_addPath:function(C){var H=C._container;this._container.appendChild(H),C.options.interactive&&C.addInteractiveTarget(H)},_removePath:function(C){var H=C._container;X(H),C.removeInteractiveTarget(H),delete this._layers[s(C)]},_updateStyle:function(C){var H=C._stroke,t=C._fill,i=C.options,M=C._container;M.stroked=!!i.stroke,M.filled=!!i.fill,i.stroke?(H||(H=C._stroke=U2("stroke")),M.appendChild(H),H.weight=i.weight+"px",H.color=i.color,H.opacity=i.opacity,i.dashArray?H.dashStyle=f1(i.dashArray)?i.dashArray.join(" "):i.dashArray.replace(/( *, *)/g," "):H.dashStyle="",H.endcap=i.lineCap.replace("butt","flat"),H.joinstyle=i.lineJoin):H&&(M.removeChild(H),C._stroke=null),i.fill?(t||(t=C._fill=U2("fill")),M.appendChild(t),t.color=i.fillColor||i.color,t.opacity=i.fillOpacity):t&&(M.removeChild(t),C._fill=null)},_updateCircle:function(C){var H=C._point.round(),t=Math.round(C._radius),i=Math.round(C._radiusY||t);this._setPath(C,C._empty()?"M0 0":"AL "+H.x+","+H.y+" "+t+","+i+" 0,"+65535*360)},_setPath:function(C,H){C._path.v=H},_bringToFront:function(C){d2(C._container)},_bringToBack:function(C){l2(C._container)}},$5=y.vml?U2:e7,G2=E1.extend({_initContainer:function(){this._container=$5("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=$5("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){X(this._container),K(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){E1.prototype._update.call(this);var C=this._bounds,H=C.getSize(),t=this._container;(!this._svgSize||!this._svgSize.equals(H))&&(this._svgSize=H,t.setAttribute("width",H.x),t.setAttribute("height",H.y)),V1(t,C.min),t.setAttribute("viewBox",[C.min.x,C.min.y,H.x,H.y].join(" ")),this.fire("update")}},_initPath:function(C){var H=C._path=$5("path");C.options.className&&$(H,C.options.className),C.options.interactive&&$(H,"leaflet-interactive"),this._updateStyle(C),this._layers[s(C)]=C},_addPath:function(C){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(C._path),C.addInteractiveTarget(C._path)},_removePath:function(C){X(C._path),C.removeInteractiveTarget(C._path),delete this._layers[s(C)]},_updatePath:function(C){C._project(),C._update()},_updateStyle:function(C){var H=C._path,t=C.options;H&&(t.stroke?(H.setAttribute("stroke",t.color),H.setAttribute("stroke-opacity",t.opacity),H.setAttribute("stroke-width",t.weight),H.setAttribute("stroke-linecap",t.lineCap),H.setAttribute("stroke-linejoin",t.lineJoin),t.dashArray?H.setAttribute("stroke-dasharray",t.dashArray):H.removeAttribute("stroke-dasharray"),t.dashOffset?H.setAttribute("stroke-dashoffset",t.dashOffset):H.removeAttribute("stroke-dashoffset")):H.setAttribute("stroke","none"),t.fill?(H.setAttribute("fill",t.fillColor||t.color),H.setAttribute("fill-opacity",t.fillOpacity),H.setAttribute("fill-rule",t.fillRule||"evenodd")):H.setAttribute("fill","none"))},_updatePoly:function(C,H){this._setPath(C,L7(C._parts,H))},_updateCircle:function(C){var H=C._point,t=Math.max(Math.round(C._radius),1),i=Math.max(Math.round(C._radiusY),1)||t,M="a"+t+","+i+" 0 1,0 ",l=C._empty()?"M0 0":"M"+(H.x-t)+","+H.y+M+t*2+",0 "+M+-t*2+",0 ";this._setPath(C,l)},_setPath:function(C,H){C._path.setAttribute("d",H)},_bringToFront:function(C){d2(C._path)},_bringToBack:function(C){l2(C._path)}});y.vml&&G2.include(zC);function C4(C){return y.svg||y.vml?new G2(C):null}z.include({getRenderer:function(C){var H=C.options.renderer||this._getPaneRenderer(C.options.pane)||this.options.renderer||this._renderer;return H||(H=this._renderer=this._createRenderer()),this.hasLayer(H)||this.addLayer(H),H},_getPaneRenderer:function(C){if(C==="overlayPane"||C===void 0)return!1;var H=this._paneRenderers[C];return H===void 0&&(H=this._createRenderer({pane:C}),this._paneRenderers[C]=H),H},_createRenderer:function(C){return this.options.preferCanvas&&J7(C)||C4(C)}});var H4=m2.extend({initialize:function(C,H){m2.prototype.initialize.call(this,this._boundsToLatLngs(C),H)},setBounds:function(C){return this.setLatLngs(this._boundsToLatLngs(C))},_boundsToLatLngs:function(C){return C=H1(C),[C.getSouthWest(),C.getNorthWest(),C.getNorthEast(),C.getSouthEast()]}});function WC(C,H){return new H4(C,H)}G2.create=$5,G2.pointsToPath=L7,$1.geometryToLayer=y5,$1.coordsToLatLng=U3,$1.coordsToLatLngs=O5,$1.latLngToCoords=G3,$1.latLngsToCoords=w5,$1.getFeature=c2,$1.asFeature=k5,z.mergeOptions({boxZoom:!0});var V4=b1.extend({initialize:function(C){this._map=C,this._container=C._container,this._pane=C._panes.overlayPane,this._resetStateTimeout=0,C.on("unload",this._destroy,this)},addHooks:function(){B(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){K(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){X(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(C){if(!C.shiftKey||C.which!==1&&C.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),E2(),b3(),this._startPoint=this._map.mouseEventToContainerPoint(C),B(document,{contextmenu:H2,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(C){this._moved||(this._moved=!0,this._box=G("div","leaflet-zoom-box",this._container),$(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(C);var H=new Y(this._point,this._startPoint),t=H.getSize();V1(this._box,H.min),this._box.style.width=t.x+"px",this._box.style.height=t.y+"px"},_finish:function(){this._moved&&(X(this._box),C1(this._container,"leaflet-crosshair")),R2(),y3(),K(document,{contextmenu:H2,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(C){if(!(C.which!==1&&C.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(o(this._resetState,this),0);var H=new M1(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(H).fire("boxzoomend",{boxZoomBounds:H})}},_onKeyDown:function(C){C.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});z.addInitHook("addHandler","boxZoom",V4),z.mergeOptions({doubleClickZoom:!0});var e4=b1.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(C){var H=this._map,t=H.getZoom(),i=H.options.zoomDelta,M=C.originalEvent.shiftKey?t-i:t+i;H.options.doubleClickZoom==="center"?H.setZoom(M):H.setZoomAround(C.containerPoint,M)}});z.addInitHook("addHandler","doubleClickZoom",e4),z.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var L4=b1.extend({addHooks:function(){if(!this._draggable){var C=this._map;this._draggable=new z1(C._mapPane,C._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),C.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),C.on("zoomend",this._onZoomEnd,this),C.whenReady(this._onZoomEnd,this))}$(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){C1(this._map._container,"leaflet-grab"),C1(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var C=this._map;if(C._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var H=H1(this._map.options.maxBounds);this._offsetLimit=o1(this._map.latLngToContainerPoint(H.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(H.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;C.fire("movestart").fire("dragstart"),C.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(C){if(this._map.options.inertia){var H=this._lastTime=+new Date,t=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(t),this._times.push(H),this._prunePositions(H)}this._map.fire("move",C).fire("drag",C)},_prunePositions:function(C){for(;this._positions.length>1&&C-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var C=this._map.getSize().divideBy(2),H=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=H.subtract(C).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(C,H){return C-(C-H)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var C=this._draggable._newPos.subtract(this._draggable._startPos),H=this._offsetLimit;C.x<H.min.x&&(C.x=this._viscousLimit(C.x,H.min.x)),C.y<H.min.y&&(C.y=this._viscousLimit(C.y,H.min.y)),C.x>H.max.x&&(C.x=this._viscousLimit(C.x,H.max.x)),C.y>H.max.y&&(C.y=this._viscousLimit(C.y,H.max.y)),this._draggable._newPos=this._draggable._startPos.add(C)}},_onPreDragWrap:function(){var C=this._worldWidth,H=Math.round(C/2),t=this._initialWorldOffset,i=this._draggable._newPos.x,M=(i-H+t)%C+H-t,l=(i+H+t)%C-H-t,m=Math.abs(M+t)<Math.abs(l+t)?M:l;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=m},_onDragEnd:function(C){var H=this._map,t=H.options,i=!t.inertia||C.noInertia||this._times.length<2;if(H.fire("dragend",C),i)H.fire("moveend");else{this._prunePositions(+new Date);var M=this._lastPos.subtract(this._positions[0]),l=(this._lastTime-this._times[0])/1e3,m=t.easeLinearity,v=M.multiplyBy(m/l),x=v.distanceTo([0,0]),g=Math.min(t.inertiaMaxSpeed,x),_=v.multiplyBy(g/x),w=g/(t.inertiaDeceleration*m),F=_.multiplyBy(-w/2).round();!F.x&&!F.y?H.fire("moveend"):(F=H._limitOffset(F,H.options.maxBounds),a1(function(){H.panBy(F,{duration:w,easeLinearity:m,noMoveStart:!0,animate:!0})}))}}});z.addInitHook("addHandler","dragging",L4),z.mergeOptions({keyboard:!0,keyboardPanDelta:80});var t4=b1.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(C){this._map=C,this._setPanDelta(C.options.keyboardPanDelta),this._setZoomDelta(C.options.zoomDelta)},addHooks:function(){var C=this._map._container;C.tabIndex<=0&&(C.tabIndex="0"),B(C,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),K(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var C=document.body,H=document.documentElement,t=C.scrollTop||H.scrollTop,i=C.scrollLeft||H.scrollLeft;this._map._container.focus(),window.scrollTo(i,t)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(C){var H=this._panKeys={},t=this.keyCodes,i,M;for(i=0,M=t.left.length;i<M;i++)H[t.left[i]]=[-1*C,0];for(i=0,M=t.right.length;i<M;i++)H[t.right[i]]=[C,0];for(i=0,M=t.down.length;i<M;i++)H[t.down[i]]=[0,C];for(i=0,M=t.up.length;i<M;i++)H[t.up[i]]=[0,-1*C]},_setZoomDelta:function(C){var H=this._zoomKeys={},t=this.keyCodes,i,M;for(i=0,M=t.zoomIn.length;i<M;i++)H[t.zoomIn[i]]=C;for(i=0,M=t.zoomOut.length;i<M;i++)H[t.zoomOut[i]]=-C},_addHooks:function(){B(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){K(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(C){if(!(C.altKey||C.ctrlKey||C.metaKey)){var H=C.keyCode,t=this._map,i;if(H in this._panKeys){if(!t._panAnim||!t._panAnim._inProgress)if(i=this._panKeys[H],C.shiftKey&&(i=P(i).multiplyBy(3)),t.options.maxBounds&&(i=t._limitOffset(P(i),t.options.maxBounds)),t.options.worldCopyJump){var M=t.wrapLatLng(t.unproject(t.project(t.getCenter()).add(i)));t.panTo(M)}else t.panBy(i)}else if(H in this._zoomKeys)t.setZoom(t.getZoom()+(C.shiftKey?3:1)*this._zoomKeys[H]);else if(H===27&&t._popup&&t._popup.options.closeOnEscapeKey)t.closePopup();else return;H2(C)}}});z.addInitHook("addHandler","keyboard",t4),z.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var r4=b1.extend({addHooks:function(){B(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){K(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(C){var H=O7(C),t=this._map.options.wheelDebounceTime;this._delta+=H,this._lastMousePos=this._map.mouseEventToContainerPoint(C),this._startTime||(this._startTime=+new Date);var i=Math.max(t-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(o(this._performZoom,this),i),H2(C)},_performZoom:function(){var C=this._map,H=C.getZoom(),t=this._map.options.zoomSnap||0;C._stop();var i=this._delta/(this._map.options.wheelPxPerZoomLevel*4),M=4*Math.log(2/(1+Math.exp(-Math.abs(i))))/Math.LN2,l=t?Math.ceil(M/t)*t:M,m=C._limitZoom(H+(this._delta>0?l:-l))-H;this._delta=0,this._startTime=null,m&&(C.options.scrollWheelZoom==="center"?C.setZoom(H+m):C.setZoomAround(this._lastMousePos,H+m))}});z.addInitHook("addHandler","scrollWheelZoom",r4);var UC=600;z.mergeOptions({tapHold:y.touchNative&&y.safari&&y.mobile,tapTolerance:15});var i4=b1.extend({addHooks:function(){B(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){K(this._map._container,"touchstart",this._onDown,this)},_onDown:function(C){if(clearTimeout(this._holdTimeout),C.touches.length===1){var H=C.touches[0];this._startPos=this._newPos=new T(H.clientX,H.clientY),this._holdTimeout=setTimeout(o(function(){this._cancel(),this._isTapValid()&&(B(document,"touchend",t1),B(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",H))},this),UC),B(document,"touchend touchcancel contextmenu",this._cancel,this),B(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function C(){K(document,"touchend",t1),K(document,"touchend touchcancel",C)},_cancel:function(){clearTimeout(this._holdTimeout),K(document,"touchend touchcancel contextmenu",this._cancel,this),K(document,"touchmove",this._onMove,this)},_onMove:function(C){var H=C.touches[0];this._newPos=new T(H.clientX,H.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(C,H){var t=new MouseEvent(C,{bubbles:!0,cancelable:!0,view:window,screenX:H.screenX,screenY:H.screenY,clientX:H.clientX,clientY:H.clientY});t._simulated=!0,H.target.dispatchEvent(t)}});z.addInitHook("addHandler","tapHold",i4),z.mergeOptions({touchZoom:y.touch,bounceAtZoomLimits:!0});var a4=b1.extend({addHooks:function(){$(this._map._container,"leaflet-touch-zoom"),B(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){C1(this._map._container,"leaflet-touch-zoom"),K(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(C){var H=this._map;if(!(!C.touches||C.touches.length!==2||H._animatingZoom||this._zooming)){var t=H.mouseEventToContainerPoint(C.touches[0]),i=H.mouseEventToContainerPoint(C.touches[1]);this._centerPoint=H.getSize()._divideBy(2),this._startLatLng=H.containerPointToLatLng(this._centerPoint),H.options.touchZoom!=="center"&&(this._pinchStartLatLng=H.containerPointToLatLng(t.add(i)._divideBy(2))),this._startDist=t.distanceTo(i),this._startZoom=H.getZoom(),this._moved=!1,this._zooming=!0,H._stop(),B(document,"touchmove",this._onTouchMove,this),B(document,"touchend touchcancel",this._onTouchEnd,this),t1(C)}},_onTouchMove:function(C){if(!(!C.touches||C.touches.length!==2||!this._zooming)){var H=this._map,t=H.mouseEventToContainerPoint(C.touches[0]),i=H.mouseEventToContainerPoint(C.touches[1]),M=t.distanceTo(i)/this._startDist;if(this._zoom=H.getScaleZoom(M,this._startZoom),!H.options.bounceAtZoomLimits&&(this._zoom<H.getMinZoom()&&M<1||this._zoom>H.getMaxZoom()&&M>1)&&(this._zoom=H._limitZoom(this._zoom)),H.options.touchZoom==="center"){if(this._center=this._startLatLng,M===1)return}else{var l=t._add(i)._divideBy(2)._subtract(this._centerPoint);if(M===1&&l.x===0&&l.y===0)return;this._center=H.unproject(H.project(this._pinchStartLatLng,this._zoom).subtract(l),this._zoom)}this._moved||(H._moveStart(!0,!1),this._moved=!0),m1(this._animRequest);var m=o(H._move,H,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=a1(m,this,!0),t1(C)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,m1(this._animRequest),K(document,"touchmove",this._onTouchMove,this),K(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});z.addInitHook("addHandler","touchZoom",a4),z.BoxZoom=V4,z.DoubleClickZoom=e4,z.Drag=L4,z.Keyboard=t4,z.ScrollWheelZoom=r4,z.TapHold=i4,z.TouchZoom=a4,a.Bounds=Y,a.Browser=y,a.CRS=P1,a.Canvas=X7,a.Circle=W3,a.CircleMarker=b5,a.Class=k1,a.Control=Z1,a.DivIcon=j7,a.DivOverlay=y1,a.DomEvent=oC,a.DomUtil=iC,a.Draggable=z1,a.Evented=k2,a.FeatureGroup=T1,a.GeoJSON=$1,a.GridLayer=W2,a.Handler=b1,a.Icon=p2,a.ImageOverlay=P5,a.LatLng=Q,a.LatLngBounds=M1,a.Layer=g1,a.LayerGroup=A2,a.LineUtil=hC,a.Map=z,a.Marker=_5,a.Mixin=pC,a.Path=W1,a.Point=T,a.PolyUtil=mC,a.Polygon=m2,a.Polyline=B1,a.Popup=T5,a.PosAnimation=w7,a.Projection=fC,a.Rectangle=H4,a.Renderer=E1,a.SVG=G2,a.SVGOverlay=K7,a.TileLayer=u2,a.Tooltip=B5,a.Transformation=p3,a.Util=y8,a.VideoOverlay=Q7,a.bind=o,a.bounds=o1,a.canvas=J7,a.circle=wC,a.circleMarker=OC,a.control=N2,a.divIcon=DC,a.extend=V,a.featureGroup=_C,a.geoJSON=G7,a.geoJson=TC,a.gridLayer=NC,a.icon=bC,a.imageOverlay=BC,a.latLng=I,a.latLngBounds=H1,a.layerGroup=SC,a.map=MC,a.marker=yC,a.point=P,a.polygon=PC,a.polyline=kC,a.popup=RC,a.rectangle=WC,a.setOptions=S,a.stamp=s,a.svg=C4,a.svgOverlay=EC,a.tileLayer=q7,a.tooltip=FC,a.transformation=P2,a.version=e,a.videoOverlay=$C;var GC=window.L;a.noConflict=function(){return window.L=GC,this},window.L=a}))});var d4="M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z";var l4="M12,4A4,4 0 0,1 16,8C16,9.95 14.6,11.58 12.75,11.93L8.07,7.25C8.42,5.4 10.05,4 12,4M12.28,14L18.28,20L20,21.72L18.73,23L15.73,20H4V18C4,16.16 6.5,14.61 9.87,14.14L2.78,7.05L4.05,5.78L12.28,14M20,18V19.18L15.14,14.32C18,14.93 20,16.35 20,18Z";var A4="M12,20A7,7 0 0,1 5,13A7,7 0 0,1 12,6A7,7 0 0,1 19,13A7,7 0 0,1 12,20M12,4A9,9 0 0,0 3,13A9,9 0 0,0 12,22A9,9 0 0,0 21,13A9,9 0 0,0 12,4M12.5,8H11V14L15.75,16.85L16.5,15.62L12.5,13.25V8M7.88,3.39L6.6,1.86L2,5.71L3.29,7.24L7.88,3.39M22,5.72L17.4,1.86L16.11,3.39L20.71,7.25L22,5.72Z";var p4="M8,3.28L6.6,1.86L5.74,2.57L7.16,4M16.47,18.39C15.26,19.39 13.7,20 12,20A7,7 0 0,1 5,13C5,11.3 5.61,9.74 6.61,8.53M2.92,2.29L1.65,3.57L3,4.9L1.87,5.83L3.29,7.25L4.4,6.31L5.2,7.11C3.83,8.69 3,10.75 3,13A9,9 0 0,0 12,22C14.25,22 16.31,21.17 17.89,19.8L20.09,22L21.36,20.73L3.89,3.27L2.92,2.29M22,5.72L17.4,1.86L16.11,3.39L20.71,7.25L22,5.72M12,6A7,7 0 0,1 19,13C19,13.84 18.84,14.65 18.57,15.4L20.09,16.92C20.67,15.73 21,14.41 21,13A9,9 0 0,0 12,4C10.59,4 9.27,4.33 8.08,4.91L9.6,6.43C10.35,6.16 11.16,6 12,6Z";var Q2="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z";var m4="M8.27,3L3,8.27V15.73L8.27,21H15.73C17.5,19.24 21,15.73 21,15.73V8.27L15.73,3M9.1,5H14.9L19,9.1V14.9L14.9,19H9.1L5,14.9V9.1M11,15H13V17H11V15M11,7H13V13H11V7";var R5="M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16";var c4="M20 21H4V10H6V19H18V10H20V21M3 3H21V9H3V3M9.5 11H14.5C14.78 11 15 11.22 15 11.5V13H9V11.5C9 11.22 9.22 11 9.5 11M5 5V7H19V5H5Z";var u4="M11,4H13V16L18.5,10.5L19.92,11.92L12,19.84L4.08,11.92L5.5,10.5L11,16V4Z";var v4="M13,20H11V8L5.5,13.5L4.08,12.08L12,4.16L19.92,12.08L18.5,13.5L13,8V20Z";var x2="M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z";var x4="M16,17H8V6H16M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4Z";var h4="M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.66C6,21.4 6.6,22 7.33,22H16.66C17.4,22 18,21.4 18,20.67V5.33C18,4.6 17.4,4 16.67,4M11,20V14.5H9L13,7V12.5H15";var F5="M21,19V20H3V19L5,17V11C5,7.9 7.03,5.17 10,4.29C10,4.19 10,4.1 10,4A2,2 0 0,1 12,2A2,2 0 0,1 14,4C14,4.1 14,4.19 14,4.29C16.97,5.17 19,7.9 19,11V17L21,19M14,21A2,2 0 0,1 12,23A2,2 0 0,1 10,21M19.75,3.19L18.33,4.61C20.04,6.3 21,8.6 21,11H23C23,8.07 21.84,5.25 19.75,3.19M1,11H3C3,8.6 3.96,6.3 5.67,4.61L4.25,3.19C2.16,5.25 1,8.07 1,11Z";var K2="M9,10V12H7V10H9M13,10V12H11V10H13M17,10V12H15V10H17M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5C3.89,21 3,20.1 3,19V5A2,2 0 0,1 5,3H6V1H8V3H16V1H18V3H19M19,19V8H5V19H19M9,14V16H7V14H9M13,14V16H11V14H13M17,14V16H15V14H17Z";var D5="M6.03 12.03L8.03 15.5L5.5 18.68L2 12.62L6.03 12.03M17 18V15.29C17.88 14.9 18.5 14.03 18.5 13C18.5 12.43 18.3 11.9 17.97 11.5L19.94 10.35C20.95 9.76 21.3 8.47 20.71 7.46L19.33 5.06C18.74 4.05 17.45 3.7 16.44 4.28L8.31 9C7.36 9.53 7.03 10.75 7.58 11.71L9.08 14.31C9.63 15.26 10.86 15.59 11.81 15.04L13.69 13.96C13.94 14.55 14.41 15.03 15 15.29V18C15 19.1 15.9 20 17 20H22V18H17Z";var f4="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z";var j2="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z",Z4="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z";var g4="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z";var S4="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z";var N5="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var _4="M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z";var b4="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var y4="M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z";var O4="M18,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V4A2,2 0 0,0 18,2M10,4A1,1 0 0,1 11,5A1,1 0 0,1 10,6A1,1 0 0,1 9,5A1,1 0 0,1 10,4M7,4A1,1 0 0,1 8,5A1,1 0 0,1 7,6A1,1 0 0,1 6,5A1,1 0 0,1 7,4M18,20H6V8H18V20M14.67,15.33C14.69,16.03 14.41,16.71 13.91,17.21C12.86,18.26 11.15,18.27 10.09,17.21C9.59,16.71 9.31,16.03 9.33,15.33C9.4,14.62 9.63,13.94 10,13.33C10.37,12.5 10.81,11.73 11.33,11L12,10C13.79,12.59 14.67,14.36 14.67,15.33";var w4="M21.81 10.25C21.75 10.21 21.25 9.82 20.17 9.82C19.89 9.82 19.61 9.85 19.33 9.9C19.12 8.5 17.95 7.79 17.9 7.76L17.61 7.59L17.43 7.86C17.19 8.22 17 8.63 16.92 9.05C16.72 9.85 16.84 10.61 17.25 11.26C16.76 11.54 15.96 11.61 15.79 11.61H2.62C2.28 11.61 2 11.89 2 12.24C2 13.39 2.18 14.54 2.58 15.62C3.03 16.81 3.71 17.69 4.58 18.23C5.56 18.83 7.17 19.17 9 19.17C9.79 19.17 10.61 19.1 11.42 18.95C12.54 18.75 13.62 18.36 14.61 17.79C15.43 17.32 16.16 16.72 16.78 16C17.83 14.83 18.45 13.5 18.9 12.35H19.09C20.23 12.35 20.94 11.89 21.33 11.5C21.59 11.26 21.78 10.97 21.92 10.63L22 10.39L21.81 10.25M3.85 11.24H5.61C5.69 11.24 5.77 11.17 5.77 11.08V9.5C5.77 9.42 5.7 9.34 5.61 9.34H3.85C3.76 9.34 3.69 9.41 3.69 9.5V11.08C3.7 11.17 3.76 11.24 3.85 11.24M6.28 11.24H8.04C8.12 11.24 8.2 11.17 8.2 11.08V9.5C8.2 9.42 8.13 9.34 8.04 9.34H6.28C6.19 9.34 6.12 9.41 6.12 9.5V11.08C6.13 11.17 6.19 11.24 6.28 11.24M8.75 11.24H10.5C10.6 11.24 10.67 11.17 10.67 11.08V9.5C10.67 9.42 10.61 9.34 10.5 9.34H8.75C8.67 9.34 8.6 9.41 8.6 9.5V11.08C8.6 11.17 8.66 11.24 8.75 11.24M11.19 11.24H12.96C13.04 11.24 13.11 11.17 13.11 11.08V9.5C13.11 9.42 13.05 9.34 12.96 9.34H11.19C11.11 9.34 11.04 9.41 11.04 9.5V11.08C11.04 11.17 11.11 11.24 11.19 11.24M6.28 9H8.04C8.12 9 8.2 8.91 8.2 8.82V7.25C8.2 7.16 8.13 7.09 8.04 7.09H6.28C6.19 7.09 6.12 7.15 6.12 7.25V8.82C6.13 8.91 6.19 9 6.28 9M8.75 9H10.5C10.6 9 10.67 8.91 10.67 8.82V7.25C10.67 7.16 10.61 7.09 10.5 7.09H8.75C8.67 7.09 8.6 7.15 8.6 7.25V8.82C8.6 8.91 8.66 9 8.75 9M11.19 9H12.96C13.04 9 13.11 8.91 13.11 8.82V7.25C13.11 7.16 13.04 7.09 12.96 7.09H11.19C11.11 7.09 11.04 7.15 11.04 7.25V8.82C11.04 8.91 11.11 9 11.19 9M11.19 6.72H12.96C13.04 6.72 13.11 6.65 13.11 6.56V5C13.11 4.9 13.04 4.83 12.96 4.83H11.19C11.11 4.83 11.04 4.89 11.04 5V6.56C11.04 6.64 11.11 6.72 11.19 6.72M13.65 11.24H15.41C15.5 11.24 15.57 11.17 15.57 11.08V9.5C15.57 9.42 15.5 9.34 15.41 9.34H13.65C13.57 9.34 13.5 9.41 13.5 9.5V11.08C13.5 11.17 13.57 11.24 13.65 11.24";var O1="M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z";var k4="M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z";var h2="M18,9H16V7H18M18,13H16V11H18M18,17H16V15H18M8,9H6V7H8M8,13H6V11H8M8,17H6V15H8M18,3V5H16V3H8V5H6V3H4V21H6V19H8V21H16V19H18V21H20V3H18Z";var j3="M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z";var P4="M9,21V22H7V21A2,2 0 0,1 5,19V4A2,2 0 0,1 7,2H17A2,2 0 0,1 19,4V19A2,2 0 0,1 17,21V22H15V21H9M7,4V9H17V4H7M7,19H17V11H7V19M8,12H10V15H8V12M8,6H10V8H8V6Z";var T4="M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M12,4A6,6 0 0,0 6,10C6,13.31 8.69,16 12.1,16L11.22,13.77C10.95,13.29 11.11,12.68 11.59,12.4L12.45,11.9C12.93,11.63 13.54,11.79 13.82,12.27L15.74,14.69C17.12,13.59 18,11.9 18,10A6,6 0 0,0 12,4M12,9A1,1 0 0,1 13,10A1,1 0 0,1 12,11A1,1 0 0,1 11,10A1,1 0 0,1 12,9M7,18A1,1 0 0,0 6,19A1,1 0 0,0 7,20A1,1 0 0,0 8,19A1,1 0 0,0 7,18M12.09,13.27L14.58,19.58L17.17,18.08L12.95,12.77L12.09,13.27Z";var B4="M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3";var $4="M15 13L11 17V14H2V12H11V9L15 13M5 20V16H7V18H17V10.19L12 5.69L7.21 10H4.22L12 3L22 12H19V20H5Z";var E4="M12 5.69L17 10.19V18H15V12H9V18H7V10.19L12 5.69M12 3L2 12H5V20H11V14H13V20H19V12H22";var R4="M12.67 13.67C12.2 14.13 11.63 14.5 11 14.73V23H8V21H5V18H8V14.72C6.26 14.1 5 12.46 5 10.5C5 8 7 6 9.5 6C9.54 6 9.57 6 9.6 6C9.13 6.95 8.92 8 9.03 9.08C8.44 9.28 8 9.84 8 10.5C8 11.33 8.67 12 9.5 12C9.73 12 9.95 11.94 10.15 11.85C10.79 12.69 11.67 13.32 12.67 13.67M20.73 19.44L17.97 20.6L17.19 18.76L14.43 19.93L13.26 17.16L16.03 16L14.76 13C12.91 13.08 11.11 12.05 10.35 10.25C9.39 7.96 10.47 5.32 12.76 4.35C13 4.25 13.26 4.18 13.5 4.12C12.84 2.87 11.5 2 10 2C7.79 2 6 3.79 6 6C6 6.08 6 6.16 6 6.24C5.7 6.5 5.4 6.82 5.15 7.15C5.06 6.78 5 6.4 5 6C5 3.24 7.24 1 10 1S15 3.24 15 6C15 7.42 14.4 8.67 13.45 9.57C13.87 10 14.5 10.13 15.08 9.88C15.85 9.56 16.2 8.68 15.88 7.92C15.85 7.83 15.8 7.74 15.74 7.66C15.9 7.13 16 6.58 16 6C16 5.37 15.9 4.76 15.72 4.19C17 4.55 18.1 5.44 18.65 6.76C19.41 8.56 18.89 10.57 17.5 11.81L20.73 19.44M13 8.6C13.37 8.19 13.65 7.71 13.82 7.18C13.28 7.45 12.97 8 13 8.6Z";var F4="M4,1C2.89,1 2,1.89 2,3V7C2,8.11 2.89,9 4,9H1V11H13V9H10C11.11,9 12,8.11 12,7V3C12,1.89 11.11,1 10,1H4M4,3H10V7H4V3M3,13V18L3,20H10V18H5V13H3M14,13C12.89,13 12,13.89 12,15V19C12,20.11 12.89,21 14,21H11V23H23V21H20C21.11,21 22,20.11 22,19V15C22,13.89 21.11,13 20,13H14M14,15H20V19H14V15Z",q3="M4,1C2.89,1 2,1.89 2,3V7C2,8.11 2.89,9 4,9H1V11H13V9H10C11.11,9 12,8.11 12,7V3C12,1.89 11.11,1 10,1H4M4,3H10V7H4V3M14,13C12.89,13 12,13.89 12,15V19C12,20.11 12.89,21 14,21H11V23H23V21H20C21.11,21 22,20.11 22,19V15C22,13.89 21.11,13 20,13H14M3.88,13.46L2.46,14.88L4.59,17L2.46,19.12L3.88,20.54L6,18.41L8.12,20.54L9.54,19.12L7.41,17L9.54,14.88L8.12,13.46L6,15.59L3.88,13.46M14,15H20V19H14V15Z";var I5="M15 14V16A1 1 0 0 1 14 17H10A1 1 0 0 1 9 16V14A5 5 0 1 1 15 14M14 18H10V19A1 1 0 0 0 11 20H13A1 1 0 0 0 14 19M7 19V18H5V19A1 1 0 0 0 6 20H7.17A2.93 2.93 0 0 1 7 19M5 10A6.79 6.79 0 0 1 5.68 7A4 4 0 0 0 4 14.45V16A1 1 0 0 0 5 17H7V14.88A6.92 6.92 0 0 1 5 10M17 18V19A2.93 2.93 0 0 1 16.83 20H18A1 1 0 0 0 19 19V18M18.32 7A6.79 6.79 0 0 1 19 10A6.92 6.92 0 0 1 17 14.88V17H19A1 1 0 0 0 20 16V14.45A4 4 0 0 0 18.32 7Z";var D4="M7 19A2.93 2.93 0 0 0 7.17 20H6A1 1 0 0 1 5 19V18H7M10 19A1 1 0 0 0 11 20H13A1 1 0 0 0 14 19V18H10M4 16A1 1 0 0 0 5 17H7V14.88A6.92 6.92 0 0 1 5 10A6.79 6.79 0 0 1 5.68 7A4 4 0 0 0 4 14.45M17 19A2.93 2.93 0 0 1 16.83 20H18A1 1 0 0 0 19 19V18H17M17 10A5 5 0 0 1 15 14V16A1 1 0 0 1 14 17H10A1 1 0 0 1 9 16V14A5 5 0 1 1 17 10M15 10A3 3 0 1 0 11 12.82V15H13V12.82A3 3 0 0 0 15 10M18.32 7A6.79 6.79 0 0 1 19 10A6.92 6.92 0 0 1 17 14.88V17H19A1 1 0 0 0 20 16V14.45A4 4 0 0 0 18.32 7Z";var Y3="M12,2C9.76,2 7.78,3.05 6.5,4.68L7.93,6.11C8.84,4.84 10.32,4 12,4A5,5 0 0,1 17,9C17,10.68 16.16,12.16 14.89,13.06L16.31,14.5C17.94,13.21 19,11.24 19,9A7,7 0 0,0 12,2M3.28,4L2,5.27L5.04,8.3C5,8.53 5,8.76 5,9C5,11.38 6.19,13.47 8,14.74V17A1,1 0 0,0 9,18H14.73L18.73,22L20,20.72L3.28,4M7.23,10.5L12.73,16H10V13.58C8.68,13 7.66,11.88 7.23,10.5M9,20V21A1,1 0 0,0 10,22H14A1,1 0 0,0 15,21V20H9Z",X3="M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1H13M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63Z";var q2="M12,2A7,7 0 0,1 19,9C19,11.38 17.81,13.47 16,14.74V17A1,1 0 0,1 15,18H9A1,1 0 0,1 8,17V14.74C6.19,13.47 5,11.38 5,9A7,7 0 0,1 12,2M9,21V20H15V21A1,1 0 0,1 14,22H10A1,1 0 0,1 9,21M12,4A5,5 0 0,0 7,9C7,11.05 8.23,12.81 10,13.58V16H14V13.58C15.77,12.81 17,11.05 17,9A5,5 0 0,0 12,4Z";var N4="M11 15H6L13 1V9H18L11 23V15Z";var I4="M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z";var z4="M18 1C15.24 1 13 3.24 13 6V8H4C2.9 8 2 8.89 2 10V20C2 21.11 2.9 22 4 22H16C17.11 22 18 21.11 18 20V10C18 8.9 17.11 8 16 8H15V6C15 4.34 16.34 3 18 3C19.66 3 21 4.34 21 6V8H23V6C23 3.24 20.76 1 18 1M10 13C11.1 13 12 13.89 12 15C12 16.11 11.11 17 10 17C8.9 17 8 16.11 8 15C8 13.9 8.9 13 10 13Z";var W4="M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z";var U4="M12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5M12,2A7,7 0 0,1 19,9C19,14.25 12,22 12,22C12,22 5,14.25 5,9A7,7 0 0,1 12,2M12,4A5,5 0 0,0 7,9C7,10 7,12 12,18.71C17,12 17,10 17,9A5,5 0 0,0 12,4Z";var G4="M12 4C14.2 4 16 5.8 16 8C16 10.1 13.9 13.5 12 15.9C10.1 13.4 8 10.1 8 8C8 5.8 9.8 4 12 4M12 2C8.7 2 6 4.7 6 8C6 12.5 12 19 12 19S18 12.4 18 8C18 4.7 15.3 2 12 2M12 6C10.9 6 10 6.9 10 8S10.9 10 12 10 14 9.1 14 8 13.1 6 12 6M20 19C20 21.2 16.4 23 12 23S4 21.2 4 19C4 17.7 5.2 16.6 7.1 15.8L7.7 16.7C6.7 17.2 6 17.8 6 18.5C6 19.9 8.7 21 12 21S18 19.9 18 18.5C18 17.8 17.3 17.2 16.2 16.7L16.8 15.8C18.8 16.6 20 17.7 20 19Z";var Q4="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z";var z5="M19,13H5V11H19V13Z";var J3="M10,0.2C9,0.2 8.2,1 8.2,2C8.2,3 9,3.8 10,3.8C11,3.8 11.8,3 11.8,2C11.8,1 11,0.2 10,0.2M15.67,1A7.33,7.33 0 0,0 23,8.33V7A6,6 0 0,1 17,1H15.67M18.33,1C18.33,3.58 20.42,5.67 23,5.67V4.33C21.16,4.33 19.67,2.84 19.67,1H18.33M21,1A2,2 0 0,0 23,3V1H21M7.92,4.03C7.75,4.03 7.58,4.06 7.42,4.11L2,5.8V11H3.8V7.33L5.91,6.67L2,22H3.8L6.67,13.89L9,17V22H10.8V15.59L8.31,11.05L9.04,8.18L10.12,10H15V8.2H11.38L9.38,4.87C9.08,4.37 8.54,4.03 7.92,4.03Z";var K4="M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z";var j4="M20.54,5.23C20.83,5.57 21,6 21,6.5V19A2,2 0 0,1 19,21H5A2,2 0 0,1 3,19V6.5C3,6 3.17,5.57 3.46,5.23L4.84,3.55C5.12,3.21 5.53,3 6,3H18C18.47,3 18.88,3.21 19.15,3.55L20.54,5.23M5.12,5H18.87L17.93,4H5.93L5.12,5M12,9.5L6.5,15H10V17H14V15H17.5L12,9.5Z";var q4="M21,16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V7.5C3,7.12 3.21,6.79 3.53,6.62L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.79,6.79 21,7.12 21,7.5V16.5M12,4.15L10.11,5.22L16,8.61L17.96,7.5L12,4.15M6.04,7.5L12,10.85L13.96,9.75L8.08,6.35L6.04,7.5M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V9.21L13,12.58V19.29L19,15.91Z";var U1="M14,19H18V5H14M6,19H10V5H6V19Z";var s1="M8,5.14V19.14L19,12.14L8,5.14Z";var Y4="M4 6H2V20C2 21.1 2.9 22 4 22H18V20H4V6M20 4V16H8V4H20M20 2H8C6.9 2 6 2.9 6 4V16C6 17.1 6.9 18 8 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2M12 14.5V5.5L18 10L12 14.5Z";var X4="M4,2C2.89,2 2,2.89 2,4V20C2,21.11 2.89,22 4,22H20C21.11,22 22,21.11 22,20V4C22,2.89 21.11,2 20,2H4M8.56,6H12.06L15.5,12L12.06,18H8.56L12,12L8.56,6Z";var R1="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";var Y2="M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13";var J4="M16 7V3H14V7H10V3H8V7C7 7 6 8 6 9V14.5L9.5 18V21H14.5V18L18 14.5V9C18 8 17 7 16 7M16 13.67L13.09 16.59L12.67 17H11.33L10.92 16.59L8 13.67V9.09C8 9.06 8.06 9 8.09 9H15.92C15.95 9 16 9.06 16 9.09V13.67Z";var C9="M4 2A2 2 0 0 0 2 4V20A2 2 0 0 0 4 22H20A2 2 0 0 0 22 20V4A2 2 0 0 0 20 2H4M4 4H20V20H4V4M11 7V11H13V7H11M6 14.75V17H9.5V14.75H6M14.5 14.75V17H18V14.75H14.5Z";var H9="M18,3H6V7H18M19,12A1,1 0 0,1 18,11A1,1 0 0,1 19,10A1,1 0 0,1 20,11A1,1 0 0,1 19,12M16,19H8V14H16M19,8H5A3,3 0 0,0 2,11V17H6V21H18V17H22V11A3,3 0 0,0 19,8Z";var X2="M12,2C14.65,2 17.19,3.06 19.07,4.93L17.65,6.35C16.15,4.85 14.12,4 12,4C9.88,4 7.84,4.84 6.35,6.35L4.93,4.93C6.81,3.06 9.35,2 12,2M3.66,6.5L5.11,7.94C4.39,9.17 4,10.57 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,10.57 19.61,9.17 18.88,7.94L20.34,6.5C21.42,8.12 22,10.04 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12C2,10.04 2.58,8.12 3.66,6.5M12,6A6,6 0 0,1 18,12C18,13.59 17.37,15.12 16.24,16.24L14.83,14.83C14.08,15.58 13.06,16 12,16C10.94,16 9.92,15.58 9.17,14.83L7.76,16.24C6.63,15.12 6,13.59 6,12A6,6 0 0,1 12,6M12,8A1,1 0 0,0 11,9A1,1 0 0,0 12,10A1,1 0 0,0 13,9A1,1 0 0,0 12,8Z";var V9="M20.2,5.9L21,5.1C19.6,3.7 17.8,3 16,3C14.2,3 12.4,3.7 11,5.1L11.8,5.9C13,4.8 14.5,4.2 16,4.2C17.5,4.2 19,4.8 20.2,5.9M19.3,6.7C18.4,5.8 17.2,5.3 16,5.3C14.8,5.3 13.6,5.8 12.7,6.7L13.5,7.5C14.2,6.8 15.1,6.5 16,6.5C16.9,6.5 17.8,6.8 18.5,7.5L19.3,6.7M19,13H17V9H15V13H5A2,2 0 0,0 3,15V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V15A2,2 0 0,0 19,13M8,18H6V16H8V18M11.5,18H9.5V16H11.5V18M15,18H13V16H15V18Z";var J2="M13,19H14A1,1 0 0,1 15,20H22V22H15A1,1 0 0,1 14,23H10A1,1 0 0,1 9,22H2V20H9A1,1 0 0,1 10,19H11V17H4A1,1 0 0,1 3,16V12A1,1 0 0,1 4,11H20A1,1 0 0,1 21,12V16A1,1 0 0,1 20,17H13V19M4,3H20A1,1 0 0,1 21,4V8A1,1 0 0,1 20,9H4A1,1 0 0,1 3,8V4A1,1 0 0,1 4,3M9,7H10V5H9V7M9,15H10V13H9V15M5,5V7H7V5H5M5,13V15H7V13H5Z";var e9="M11,13H13V16H16V11H18L12,6L6,11H8V16H11V13M12,1L21,5V11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1Z",L9="M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,21C15.75,20 19,15.54 19,11.22V6.3L12,3.18L5,6.3V11.22C5,15.54 8.25,20 12,21M11,14H13V17H16V12H18L12,7L6,12H8V17H11V14";var F1="M18,18H6V6H18V18Z";var t9="M6,14H8L11,17H9L6,14M4,4H5V3A1,1 0 0,1 6,2H10A1,1 0 0,1 11,3V4H13V3A1,1 0 0,1 14,2H18A1,1 0 0,1 19,3V4H20A2,2 0 0,1 22,6V19A2,2 0 0,1 20,21V22H17V21H7V22H4V21A2,2 0 0,1 2,19V6A2,2 0 0,1 4,4M18,7A1,1 0 0,1 19,8A1,1 0 0,1 18,9A1,1 0 0,1 17,8A1,1 0 0,1 18,7M14,7A1,1 0 0,1 15,8A1,1 0 0,1 14,9A1,1 0 0,1 13,8A1,1 0 0,1 14,7M20,6H4V10H20V6M4,19H20V12H4V19M6,7A1,1 0 0,1 7,8A1,1 0 0,1 6,9A1,1 0 0,1 5,8A1,1 0 0,1 6,7M13,14H15L18,17H16L13,14Z";var W5="M8.16,3L6.75,4.41L9.34,7H4C2.89,7 2,7.89 2,9V19C2,20.11 2.89,21 4,21H20C21.11,21 22,20.11 22,19V9C22,7.89 21.11,7 20,7H14.66L17.25,4.41L15.84,3L12,6.84L8.16,3M4,9H17V19H4V9M19.5,9A1,1 0 0,1 20.5,10A1,1 0 0,1 19.5,11A1,1 0 0,1 18.5,10A1,1 0 0,1 19.5,9M19.5,12A1,1 0 0,1 20.5,13A1,1 0 0,1 19.5,14A1,1 0 0,1 18.5,13A1,1 0 0,1 19.5,12Z";var U5="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z";var r9="M16.95,16.95L14.83,14.83C15.55,14.1 16,13.1 16,12C16,11.26 15.79,10.57 15.43,10L17.6,7.81C18.5,9 19,10.43 19,12C19,13.93 18.22,15.68 16.95,16.95M12,5C13.57,5 15,5.5 16.19,6.4L14,8.56C13.43,8.21 12.74,8 12,8A4,4 0 0,0 8,12C8,13.1 8.45,14.1 9.17,14.83L7.05,16.95C5.78,15.68 5,13.93 5,12A7,7 0 0,1 12,5M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z";var i9="M9,3V4H4V6H5V19A2,2 0 0,0 7,21H17A2,2 0 0,0 19,19V6H20V4H15V3H9M7,6H17V19H7V6M9,8V17H11V8H9M13,8V17H15V8H13Z";var a9="M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M7,4A1,1 0 0,0 6,5A1,1 0 0,0 7,6A1,1 0 0,0 8,5A1,1 0 0,0 7,4M10,4A1,1 0 0,0 9,5A1,1 0 0,0 10,6A1,1 0 0,0 11,5A1,1 0 0,0 10,4M12,8A6,6 0 0,0 6,14A6,6 0 0,0 12,20A6,6 0 0,0 18,14A6,6 0 0,0 12,8M8.11,10.5H10C9.76,11.88 10,12.67 10.58,13.29C11.68,14.36 12.16,15.71 11.89,17.5H10C10.24,16.12 10,15.33 9.42,14.71C8.32,13.64 7.85,12.29 8.11,10.5M12.11,10.5H14C13.76,11.88 14,12.67 14.58,13.29C15.68,14.36 16.16,15.71 15.89,17.5H14C14.24,16.12 14,15.33 13.42,14.71C12.32,13.64 11.85,12.29 12.11,10.5Z";var o9="M19,5V7H15V5H19M9,5V11H5V5H9M19,13V19H15V13H19M9,17V19H5V17H9M21,3H13V9H21V3M11,3H3V13H11V3M21,11H13V21H21V11M11,15H3V21H11V15Z";var M9="M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z";var G5="M14.83,11.17C16.39,12.73 16.39,15.27 14.83,16.83C13.27,18.39 10.73,18.39 9.17,16.83L14.83,11.17M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M7,4A1,1 0 0,0 6,5A1,1 0 0,0 7,6A1,1 0 0,0 8,5A1,1 0 0,0 7,4M10,4A1,1 0 0,0 9,5A1,1 0 0,0 10,6A1,1 0 0,0 11,5A1,1 0 0,0 10,4M12,8A6,6 0 0,0 6,14A6,6 0 0,0 12,20A6,6 0 0,0 18,14A6,6 0 0,0 12,8Z";var n9="M12,3.77L11.25,4.61C11.25,4.61 9.97,6.06 8.68,7.94C7.39,9.82 6,12.07 6,14.23A6,6 0 0,0 12,20.23A6,6 0 0,0 18,14.23C18,12.07 16.61,9.82 15.32,7.94C14.03,6.06 12.75,4.61 12.75,4.61L12,3.77M12,6.9C12.44,7.42 12.84,7.85 13.68,9.07C14.89,10.83 16,13.07 16,14.23C16,16.45 14.22,18.23 12,18.23C9.78,18.23 8,16.45 8,14.23C8,13.07 9.11,10.83 10.32,9.07C11.16,7.85 11.56,7.42 12,6.9Z",Q5="M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z";var C0="M6,19A5,5 0 0,1 1,14A5,5 0 0,1 6,9C7,6.65 9.3,5 12,5C15.43,5 18.24,7.66 18.5,11.03L19,11A4,4 0 0,1 23,15A4,4 0 0,1 19,19H6M19,13H17V12A5,5 0 0,0 12,7C9.5,7 7.45,8.82 7.06,11.19C6.73,11.07 6.37,11 6,11A3,3 0 0,0 3,14A3,3 0 0,0 6,17H19A2,2 0 0,0 21,15A2,2 0 0,0 19,13Z";var s9="M3,15H13A1,1 0 0,1 14,16A1,1 0 0,1 13,17H3A1,1 0 0,1 2,16A1,1 0 0,1 3,15M16,15H21A1,1 0 0,1 22,16A1,1 0 0,1 21,17H16A1,1 0 0,1 15,16A1,1 0 0,1 16,15M1,12A5,5 0 0,1 6,7C7,4.65 9.3,3 12,3C15.43,3 18.24,5.66 18.5,9.03L19,9C21.19,9 22.97,10.76 23,13H21A2,2 0 0,0 19,11H17V10A5,5 0 0,0 12,5C9.5,5 7.45,6.82 7.06,9.19C6.73,9.07 6.37,9 6,9A3,3 0 0,0 3,12C3,12.35 3.06,12.69 3.17,13H1.1L1,12M3,19H5A1,1 0 0,1 6,20A1,1 0 0,1 5,21H3A1,1 0 0,1 2,20A1,1 0 0,1 3,19M8,19H21A1,1 0 0,1 22,20A1,1 0 0,1 21,21H8A1,1 0 0,1 7,20A1,1 0 0,1 8,19Z",d9="M6,14A1,1 0 0,1 7,15A1,1 0 0,1 6,16A5,5 0 0,1 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16H18A1,1 0 0,1 17,15A1,1 0 0,1 18,14H19A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11A3,3 0 0,0 6,14M10,18A2,2 0 0,1 12,20A2,2 0 0,1 10,22A2,2 0 0,1 8,20A2,2 0 0,1 10,18M14.5,16A1.5,1.5 0 0,1 16,17.5A1.5,1.5 0 0,1 14.5,19A1.5,1.5 0 0,1 13,17.5A1.5,1.5 0 0,1 14.5,16M10.5,12A1.5,1.5 0 0,1 12,13.5A1.5,1.5 0 0,1 10.5,15A1.5,1.5 0 0,1 9,13.5A1.5,1.5 0 0,1 10.5,12Z";var l9="M6,16A5,5 0 0,1 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16H18A1,1 0 0,1 17,15A1,1 0 0,1 18,14H19A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11A3,3 0 0,0 6,14H7A1,1 0 0,1 8,15A1,1 0 0,1 7,16H6M12,11H15L13,15H15L11.25,22L12,17H9.5L12,11Z",A9="M4.5,13.59C5,13.87 5.14,14.5 4.87,14.96C4.59,15.44 4,15.6 3.5,15.33V15.33C2,14.47 1,12.85 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16A1,1 0 0,1 18,15A1,1 0 0,1 19,14A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11C3,12.11 3.6,13.08 4.5,13.6V13.59M9.5,11H12.5L10.5,15H12.5L8.75,22L9.5,17H7L9.5,11M17.5,18.67C17.5,19.96 16.5,21 15.25,21C14,21 13,19.96 13,18.67C13,17.12 15.25,14.5 15.25,14.5C15.25,14.5 17.5,17.12 17.5,18.67Z";var p9="M17.75,4.09L15.22,6.03L16.13,9.09L13.5,7.28L10.87,9.09L11.78,6.03L9.25,4.09L12.44,4L13.5,1L14.56,4L17.75,4.09M21.25,11L19.61,12.25L20.2,14.23L18.5,13.06L16.8,14.23L17.39,12.25L15.75,11L17.81,10.95L18.5,9L19.19,10.95L21.25,11M18.97,15.95C19.8,15.87 20.69,17.05 20.16,17.8C19.84,18.25 19.5,18.67 19.08,19.07C15.17,23 8.84,23 4.94,19.07C1.03,15.17 1.03,8.83 4.94,4.93C5.34,4.53 5.76,4.17 6.21,3.85C6.96,3.32 8.14,4.21 8.06,5.04C7.79,7.9 8.75,10.87 10.95,13.06C13.14,15.26 16.1,16.22 18.97,15.95M17.33,17.97C14.5,17.81 11.7,16.64 9.53,14.5C7.36,12.31 6.2,9.5 6.04,6.68C3.23,9.82 3.34,14.64 6.35,17.66C9.37,20.67 14.19,20.78 17.33,17.97Z";var m9="M12.74,5.47C15.1,6.5 16.35,9.03 15.92,11.46C17.19,12.56 18,14.19 18,16V16.17C18.31,16.06 18.65,16 19,16A3,3 0 0,1 22,19A3,3 0 0,1 19,22H6A4,4 0 0,1 2,18A4,4 0 0,1 6,14H6.27C5,12.45 4.6,10.24 5.5,8.26C6.72,5.5 9.97,4.24 12.74,5.47M11.93,7.3C10.16,6.5 8.09,7.31 7.31,9.07C6.85,10.09 6.93,11.22 7.41,12.13C8.5,10.83 10.16,10 12,10C12.7,10 13.38,10.12 14,10.34C13.94,9.06 13.18,7.86 11.93,7.3M13.55,3.64C13,3.4 12.45,3.23 11.88,3.12L14.37,1.82L15.27,4.71C14.76,4.29 14.19,3.93 13.55,3.64M6.09,4.44C5.6,4.79 5.17,5.19 4.8,5.63L4.91,2.82L7.87,3.5C7.25,3.71 6.65,4.03 6.09,4.44M18,9.71C17.91,9.12 17.78,8.55 17.59,8L19.97,9.5L17.92,11.73C18.03,11.08 18.05,10.4 18,9.71M3.04,11.3C3.11,11.9 3.24,12.47 3.43,13L1.06,11.5L3.1,9.28C3,9.93 2.97,10.61 3.04,11.3M19,18H16V16A4,4 0 0,0 12,12A4,4 0 0,0 8,16H6A2,2 0 0,0 4,18A2,2 0 0,0 6,20H19A1,1 0 0,0 20,19A1,1 0 0,0 19,18Z";var c9="M12.75,4.47C15.1,5.5 16.35,8.03 15.92,10.46C17.19,11.56 18,13.19 18,15V15.17C18.31,15.06 18.65,15 19,15A3,3 0 0,1 22,18A3,3 0 0,1 19,21H17C17,21 16,21 16,20C16,19 17,19 17,19H19A1,1 0 0,0 20,18A1,1 0 0,0 19,17H16V15A4,4 0 0,0 12,11A4,4 0 0,0 8,15H6A2,2 0 0,0 4,17A2,2 0 0,0 6,19H7C7,19 8,19 8,20C8,21 7,21 7,21H6A4,4 0 0,1 2,17A4,4 0 0,1 6,13H6.27C5,11.45 4.6,9.24 5.5,7.25C6.72,4.5 9.97,3.24 12.75,4.47M11.93,6.3C10.16,5.5 8.09,6.31 7.31,8.07C6.85,9.09 6.93,10.22 7.41,11.13C8.5,9.83 10.16,9 12,9C12.7,9 13.38,9.12 14,9.34C13.94,8.06 13.18,6.86 11.93,6.3M13.55,2.63C13,2.4 12.45,2.23 11.88,2.12L14.37,0.82L15.27,3.71C14.76,3.29 14.19,2.93 13.55,2.63M6.09,3.44C5.6,3.79 5.17,4.19 4.8,4.63L4.91,1.82L7.87,2.5C7.25,2.71 6.65,3.03 6.09,3.44M18,8.71C17.91,8.12 17.78,7.55 17.59,7L19.97,8.5L17.92,10.73C18.03,10.08 18.05,9.4 18,8.71M3.04,10.3C3.11,10.9 3.25,11.47 3.43,12L1.06,10.5L3.1,8.28C3,8.93 2.97,9.61 3.04,10.3M12,18.91C12.59,19.82 13,20.63 13,21A1,1 0 0,1 12,22A1,1 0 0,1 11,21C11,20.63 11.41,19.82 12,18.91M12,15.62C12,15.62 9,19 9,21A3,3 0 0,0 12,24A3,3 0 0,0 15,21C15,19 12,15.62 12,15.62Z";var u9="M9,12C9.53,12.14 9.85,12.69 9.71,13.22L8.41,18.05C8.27,18.59 7.72,18.9 7.19,18.76C6.65,18.62 6.34,18.07 6.5,17.54L7.78,12.71C7.92,12.17 8.47,11.86 9,12M13,12C13.53,12.14 13.85,12.69 13.71,13.22L11.64,20.95C11.5,21.5 10.95,21.8 10.41,21.66C9.88,21.5 9.56,20.97 9.7,20.43L11.78,12.71C11.92,12.17 12.47,11.86 13,12M17,12C17.53,12.14 17.85,12.69 17.71,13.22L16.41,18.05C16.27,18.59 15.72,18.9 15.19,18.76C14.65,18.62 14.34,18.07 14.5,17.54L15.78,12.71C15.92,12.17 16.47,11.86 17,12M17,10V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11C3,12.11 3.6,13.08 4.5,13.6V13.59C5,13.87 5.14,14.5 4.87,14.96C4.59,15.43 4,15.6 3.5,15.32V15.33C2,14.47 1,12.85 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12C23,13.5 22.2,14.77 21,15.46V15.46C20.5,15.73 19.91,15.57 19.63,15.09C19.36,14.61 19.5,14 20,13.72V13.73C20.6,13.39 21,12.74 21,12A2,2 0 0,0 19,10H17Z",v9="M6,14.03A1,1 0 0,1 7,15.03C7,15.58 6.55,16.03 6,16.03C3.24,16.03 1,13.79 1,11.03C1,8.27 3.24,6.03 6,6.03C7,3.68 9.3,2.03 12,2.03C15.43,2.03 18.24,4.69 18.5,8.06L19,8.03A4,4 0 0,1 23,12.03C23,14.23 21.21,16.03 19,16.03H18C17.45,16.03 17,15.58 17,15.03C17,14.47 17.45,14.03 18,14.03H19A2,2 0 0,0 21,12.03A2,2 0 0,0 19,10.03H17V9.03C17,6.27 14.76,4.03 12,4.03C9.5,4.03 7.45,5.84 7.06,8.21C6.73,8.09 6.37,8.03 6,8.03A3,3 0 0,0 3,11.03A3,3 0 0,0 6,14.03M12,14.15C12.18,14.39 12.37,14.66 12.56,14.94C13,15.56 14,17.03 14,18C14,19.11 13.1,20 12,20A2,2 0 0,1 10,18C10,17.03 11,15.56 11.44,14.94C11.63,14.66 11.82,14.4 12,14.15M12,11.03L11.5,11.59C11.5,11.59 10.65,12.55 9.79,13.81C8.93,15.06 8,16.56 8,18A4,4 0 0,0 12,22A4,4 0 0,0 16,18C16,16.56 15.07,15.06 14.21,13.81C13.35,12.55 12.5,11.59 12.5,11.59",x9="M6,14A1,1 0 0,1 7,15A1,1 0 0,1 6,16A5,5 0 0,1 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16H18A1,1 0 0,1 17,15A1,1 0 0,1 18,14H19A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11A3,3 0 0,0 6,14M7.88,18.07L10.07,17.5L8.46,15.88C8.07,15.5 8.07,14.86 8.46,14.46C8.85,14.07 9.5,14.07 9.88,14.46L11.5,16.07L12.07,13.88C12.21,13.34 12.76,13.03 13.29,13.17C13.83,13.31 14.14,13.86 14,14.4L13.41,16.59L15.6,16C16.14,15.86 16.69,16.17 16.83,16.71C16.97,17.24 16.66,17.79 16.12,17.93L13.93,18.5L15.54,20.12C15.93,20.5 15.93,21.15 15.54,21.54C15.15,21.93 14.5,21.93 14.12,21.54L12.5,19.93L11.93,22.12C11.79,22.66 11.24,22.97 10.71,22.83C10.17,22.69 9.86,22.14 10,21.6L10.59,19.41L8.4,20C7.86,20.14 7.31,19.83 7.17,19.29C7.03,18.76 7.34,18.21 7.88,18.07Z";var h9="M18.5,18.67C18.5,19.96 17.5,21 16.25,21C15,21 14,19.96 14,18.67C14,17.12 16.25,14.5 16.25,14.5C16.25,14.5 18.5,17.12 18.5,18.67M4,17.36C3.86,16.82 4.18,16.25 4.73,16.11L7,15.5L5.33,13.86C4.93,13.46 4.93,12.81 5.33,12.4C5.73,12 6.4,12 6.79,12.4L8.45,14.05L9.04,11.8C9.18,11.24 9.75,10.92 10.29,11.07C10.85,11.21 11.17,11.78 11,12.33L10.42,14.58L12.67,14C13.22,13.83 13.79,14.15 13.93,14.71C14.08,15.25 13.76,15.82 13.2,15.96L10.95,16.55L12.6,18.21C13,18.6 13,19.27 12.6,19.67C12.2,20.07 11.54,20.07 11.15,19.67L9.5,18L8.89,20.27C8.75,20.83 8.18,21.14 7.64,21C7.08,20.86 6.77,20.29 6.91,19.74L7.5,17.5L5.26,18.09C4.71,18.23 4.14,17.92 4,17.36M1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16A1,1 0 0,1 18,15A1,1 0 0,1 19,14A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11C3,11.85 3.35,12.61 3.91,13.16C4.27,13.55 4.26,14.16 3.88,14.54C3.5,14.93 2.85,14.93 2.47,14.54C1.56,13.63 1,12.38 1,11Z",f9="M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,2L14.39,5.42C13.65,5.15 12.84,5 12,5C11.16,5 10.35,5.15 9.61,5.42L12,2M3.34,7L7.5,6.65C6.9,7.16 6.36,7.78 5.94,8.5C5.5,9.24 5.25,10 5.11,10.79L3.34,7M3.36,17L5.12,13.23C5.26,14 5.53,14.78 5.95,15.5C6.37,16.24 6.91,16.86 7.5,17.37L3.36,17M20.65,7L18.88,10.79C18.74,10 18.47,9.23 18.05,8.5C17.63,7.78 17.1,7.15 16.5,6.64L20.65,7M20.64,17L16.5,17.36C17.09,16.85 17.62,16.22 18.04,15.5C18.46,14.77 18.73,14 18.87,13.21L20.64,17M12,22L9.59,18.56C10.33,18.83 11.14,19 12,19C12.82,19 13.63,18.83 14.37,18.56L12,22Z";var C5="M4,10A1,1 0 0,1 3,9A1,1 0 0,1 4,8H12A2,2 0 0,0 14,6A2,2 0 0,0 12,4C11.45,4 10.95,4.22 10.59,4.59C10.2,5 9.56,5 9.17,4.59C8.78,4.2 8.78,3.56 9.17,3.17C9.9,2.45 10.9,2 12,2A4,4 0 0,1 16,6A4,4 0 0,1 12,10H4M19,12A1,1 0 0,0 20,11A1,1 0 0,0 19,10C18.72,10 18.47,10.11 18.29,10.29C17.9,10.68 17.27,10.68 16.88,10.29C16.5,9.9 16.5,9.27 16.88,8.88C17.42,8.34 18.17,8 19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14H5A1,1 0 0,1 4,13A1,1 0 0,1 5,12H19M18,18H4A1,1 0 0,1 3,17A1,1 0 0,1 4,16H18A3,3 0 0,1 21,19A3,3 0 0,1 18,22C17.17,22 16.42,21.66 15.88,21.12C15.5,20.73 15.5,20.1 15.88,19.71C16.27,19.32 16.9,19.32 17.29,19.71C17.47,19.89 17.72,20 18,20A1,1 0 0,0 19,19A1,1 0 0,0 18,18Z";var Z9="M12,21L15.6,16.2C14.6,15.45 13.35,15 12,15C10.65,15 9.4,15.45 8.4,16.2L12,21M12,3C7.95,3 4.21,4.34 1.2,6.6L3,9C5.5,7.12 8.62,6 12,6C15.38,6 18.5,7.12 21,9L22.8,6.6C19.79,4.34 16.05,3 12,3M12,9C9.3,9 6.81,9.89 4.8,11.4L6.6,13.8C8.1,12.67 9.97,12 12,12C14.03,12 15.9,12.67 17.4,13.8L19.2,11.4C17.19,9.89 14.7,9 12,9Z";var K5=globalThis,j5=K5.ShadowRoot&&(K5.ShadyCSS===void 0||K5.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,H0=Symbol(),g9=new WeakMap,H5=class{constructor(e,V,r){if(this._$cssResult$=!0,r!==H0)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=V}get styleSheet(){let e=this.o,V=this.t;if(j5&&e===void 0){let r=V!==void 0&&V.length===1;r&&(e=g9.get(V)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),r&&g9.set(V,e))}return e}toString(){return this.cssText}},q5=a=>new H5(typeof a=="string"?a:a+"",void 0,H0),D=(a,...e)=>{let V=a.length===1?a[0]:e.reduce((r,o,n)=>r+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+a[n+1],a[0]);return new H5(V,a,H0)},S9=(a,e)=>{if(j5)a.adoptedStyleSheets=e.map(V=>V instanceof CSSStyleSheet?V:V.styleSheet);else for(let V of e){let r=document.createElement("style"),o=K5.litNonce;o!==void 0&&r.setAttribute("nonce",o),r.textContent=V.cssText,a.appendChild(r)}},V0=j5?a=>a:a=>a instanceof CSSStyleSheet?(e=>{let V="";for(let r of e.cssRules)V+=r.cssText;return q5(V)})(a):a;var{is:oH,defineProperty:MH,getOwnPropertyDescriptor:nH,getOwnPropertyNames:sH,getOwnPropertySymbols:dH,getPrototypeOf:lH}=Object,Y5=globalThis,_9=Y5.trustedTypes,AH=_9?_9.emptyScript:"",pH=Y5.reactiveElementPolyfillSupport,V5=(a,e)=>a,e0={toAttribute(a,e){switch(e){case Boolean:a=a?AH:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,e){let V=a;switch(e){case Boolean:V=a!==null;break;case Number:V=a===null?null:Number(a);break;case Object:case Array:try{V=JSON.parse(a)}catch{V=null}}return V}},y9=(a,e)=>!oH(a,e),b9={attribute:!0,type:String,converter:e0,reflect:!1,useDefault:!1,hasChanged:y9};Symbol.metadata??=Symbol("metadata"),Y5.litPropertyMetadata??=new WeakMap;var D1=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,V=b9){if(V.state&&(V.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((V=Object.create(V)).wrapped=!0),this.elementProperties.set(e,V),!V.noAccessor){let r=Symbol(),o=this.getPropertyDescriptor(e,r,V);o!==void 0&&MH(this.prototype,e,o)}}static getPropertyDescriptor(e,V,r){let{get:o,set:n}=nH(this.prototype,e)??{get(){return this[V]},set(s){this[V]=s}};return{get:o,set(s){let A=o?.call(this);n?.call(this,s),this.requestUpdate(e,A,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??b9}static _$Ei(){if(this.hasOwnProperty(V5("elementProperties")))return;let e=lH(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(V5("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(V5("properties"))){let V=this.properties,r=[...sH(V),...dH(V)];for(let o of r)this.createProperty(o,V[o])}let e=this[Symbol.metadata];if(e!==null){let V=litPropertyMetadata.get(e);if(V!==void 0)for(let[r,o]of V)this.elementProperties.set(r,o)}this._$Eh=new Map;for(let[V,r]of this.elementProperties){let o=this._$Eu(V,r);o!==void 0&&this._$Eh.set(o,V)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let V=[];if(Array.isArray(e)){let r=new Set(e.flat(1/0).reverse());for(let o of r)V.unshift(V0(o))}else e!==void 0&&V.push(V0(e));return V}static _$Eu(e,V){let r=V.attribute;return r===!1?void 0:typeof r=="string"?r:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,V=this.constructor.elementProperties;for(let r of V.keys())this.hasOwnProperty(r)&&(e.set(r,this[r]),delete this[r]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return S9(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,V,r){this._$AK(e,r)}_$ET(e,V){let r=this.constructor.elementProperties.get(e),o=this.constructor._$Eu(e,r);if(o!==void 0&&r.reflect===!0){let n=(r.converter?.toAttribute!==void 0?r.converter:e0).toAttribute(V,r.type);this._$Em=e,n==null?this.removeAttribute(o):this.setAttribute(o,n),this._$Em=null}}_$AK(e,V){let r=this.constructor,o=r._$Eh.get(e);if(o!==void 0&&this._$Em!==o){let n=r.getPropertyOptions(o),s=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:e0;this._$Em=o;let A=s.fromAttribute(V,n.type);this[o]=A??this._$Ej?.get(o)??A,this._$Em=null}}requestUpdate(e,V,r,o=!1,n){if(e!==void 0){let s=this.constructor;if(o===!1&&(n=this[e]),r??=s.getPropertyOptions(e),!((r.hasChanged??y9)(n,V)||r.useDefault&&r.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,r))))return;this.C(e,V,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,V,{useDefault:r,reflect:o,wrapped:n},s){r&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??V??this[e]),n!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||r||(V=void 0),this._$AL.set(e,V)),o===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(V){Promise.reject(V)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,n]of this._$Ep)this[o]=n;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[o,n]of r){let{wrapped:s}=n,A=this[o];s!==!0||this._$AL.has(o)||A===void 0||this.C(o,void 0,n,A)}}let e=!1,V=this._$AL;try{e=this.shouldUpdate(V),e?(this.willUpdate(V),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(V)):this._$EM()}catch(r){throw e=!1,this._$EM(),r}e&&this._$AE(V)}willUpdate(e){}_$AE(e){this._$EO?.forEach(V=>V.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(V=>this._$ET(V,this[V])),this._$EM()}updated(e){}firstUpdated(e){}};D1.elementStyles=[],D1.shadowRootOptions={mode:"open"},D1[V5("elementProperties")]=new Map,D1[V5("finalized")]=new Map,pH?.({ReactiveElement:D1}),(Y5.reactiveElementVersions??=[]).push("2.1.2");var M0=globalThis,O9=a=>a,X5=M0.trustedTypes,w9=X5?X5.createPolicy("lit-html",{createHTML:a=>a}):void 0,E9="$lit$",G1=`lit$${Math.random().toFixed(9).slice(2)}$`,R9="?"+G1,mH=`<${R9}>`,t2=document,L5=()=>t2.createComment(""),t5=a=>a===null||typeof a!="object"&&typeof a!="function",n0=Array.isArray,cH=a=>n0(a)||typeof a?.[Symbol.iterator]=="function",L0=`[ 	
\f\r]`,e5=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,k9=/-->/g,P9=/>/g,e2=RegExp(`>|${L0}(?:([^\\s"'>=/]+)(${L0}*=${L0}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),T9=/'/g,B9=/"/g,F9=/^(?:script|style|textarea|title)$/i,s0=a=>(e,...V)=>({_$litType$:a,strings:e,values:V}),d=s0(1),i2=s0(2),GV=s0(3),r2=Symbol.for("lit-noChange"),u=Symbol.for("lit-nothing"),$9=new WeakMap,L2=t2.createTreeWalker(t2,129);function D9(a,e){if(!n0(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return w9!==void 0?w9.createHTML(e):e}var uH=(a,e)=>{let V=a.length-1,r=[],o,n=e===2?"<svg>":e===3?"<math>":"",s=e5;for(let A=0;A<V;A++){let p=a[A],c,f,Z=-1,O=0;for(;O<p.length&&(s.lastIndex=O,f=s.exec(p),f!==null);)O=s.lastIndex,s===e5?f[1]==="!--"?s=k9:f[1]!==void 0?s=P9:f[2]!==void 0?(F9.test(f[2])&&(o=RegExp("</"+f[2],"g")),s=e2):f[3]!==void 0&&(s=e2):s===e2?f[0]===">"?(s=o??e5,Z=-1):f[1]===void 0?Z=-2:(Z=s.lastIndex-f[2].length,c=f[1],s=f[3]===void 0?e2:f[3]==='"'?B9:T9):s===B9||s===T9?s=e2:s===k9||s===P9?s=e5:(s=e2,o=void 0);let S=s===e2&&a[A+1].startsWith("/>")?" ":"";n+=s===e5?p+mH:Z>=0?(r.push(c),p.slice(0,Z)+E9+p.slice(Z)+G1+S):p+G1+(Z===-2?A:S)}return[D9(a,n+(a[V]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),r]},r5=class a{constructor({strings:e,_$litType$:V},r){let o;this.parts=[];let n=0,s=0,A=e.length-1,p=this.parts,[c,f]=uH(e,V);if(this.el=a.createElement(c,r),L2.currentNode=this.el.content,V===2||V===3){let Z=this.el.content.firstChild;Z.replaceWith(...Z.childNodes)}for(;(o=L2.nextNode())!==null&&p.length<A;){if(o.nodeType===1){if(o.hasAttributes())for(let Z of o.getAttributeNames())if(Z.endsWith(E9)){let O=f[s++],S=o.getAttribute(Z).split(G1),J=/([.?@])?(.*)/.exec(O);p.push({type:1,index:n,name:J[2],strings:S,ctor:J[1]==="."?r0:J[1]==="?"?i0:J[1]==="@"?a0:Z2}),o.removeAttribute(Z)}else Z.startsWith(G1)&&(p.push({type:6,index:n}),o.removeAttribute(Z));if(F9.test(o.tagName)){let Z=o.textContent.split(G1),O=Z.length-1;if(O>0){o.textContent=X5?X5.emptyScript:"";for(let S=0;S<O;S++)o.append(Z[S],L5()),L2.nextNode(),p.push({type:2,index:++n});o.append(Z[O],L5())}}}else if(o.nodeType===8)if(o.data===R9)p.push({type:2,index:n});else{let Z=-1;for(;(Z=o.data.indexOf(G1,Z+1))!==-1;)p.push({type:7,index:n}),Z+=G1.length-1}n++}}static createElement(e,V){let r=t2.createElement("template");return r.innerHTML=e,r}};function f2(a,e,V=a,r){if(e===r2)return e;let o=r!==void 0?V._$Co?.[r]:V._$Cl,n=t5(e)?void 0:e._$litDirective$;return o?.constructor!==n&&(o?._$AO?.(!1),n===void 0?o=void 0:(o=new n(a),o._$AT(a,V,r)),r!==void 0?(V._$Co??=[])[r]=o:V._$Cl=o),o!==void 0&&(e=f2(a,o._$AS(a,e.values),o,r)),e}var t0=class{constructor(e,V){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=V}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:V},parts:r}=this._$AD,o=(e?.creationScope??t2).importNode(V,!0);L2.currentNode=o;let n=L2.nextNode(),s=0,A=0,p=r[0];for(;p!==void 0;){if(s===p.index){let c;p.type===2?c=new i5(n,n.nextSibling,this,e):p.type===1?c=new p.ctor(n,p.name,p.strings,this,e):p.type===6&&(c=new o0(n,this,e)),this._$AV.push(c),p=r[++A]}s!==p?.index&&(n=L2.nextNode(),s++)}return L2.currentNode=t2,o}p(e){let V=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(e,r,V),V+=r.strings.length-2):r._$AI(e[V])),V++}},i5=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,V,r,o){this.type=2,this._$AH=u,this._$AN=void 0,this._$AA=e,this._$AB=V,this._$AM=r,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,V=this._$AM;return V!==void 0&&e?.nodeType===11&&(e=V.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,V=this){e=f2(this,e,V),t5(e)?e===u||e==null||e===""?(this._$AH!==u&&this._$AR(),this._$AH=u):e!==this._$AH&&e!==r2&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):cH(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==u&&t5(this._$AH)?this._$AA.nextSibling.data=e:this.T(t2.createTextNode(e)),this._$AH=e}$(e){let{values:V,_$litType$:r}=e,o=typeof r=="number"?this._$AC(e):(r.el===void 0&&(r.el=r5.createElement(D9(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===o)this._$AH.p(V);else{let n=new t0(o,this),s=n.u(this.options);n.p(V),this.T(s),this._$AH=n}}_$AC(e){let V=$9.get(e.strings);return V===void 0&&$9.set(e.strings,V=new r5(e)),V}k(e){n0(this._$AH)||(this._$AH=[],this._$AR());let V=this._$AH,r,o=0;for(let n of e)o===V.length?V.push(r=new a(this.O(L5()),this.O(L5()),this,this.options)):r=V[o],r._$AI(n),o++;o<V.length&&(this._$AR(r&&r._$AB.nextSibling,o),V.length=o)}_$AR(e=this._$AA.nextSibling,V){for(this._$AP?.(!1,!0,V);e!==this._$AB;){let r=O9(e).nextSibling;O9(e).remove(),e=r}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},Z2=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,V,r,o,n){this.type=1,this._$AH=u,this._$AN=void 0,this.element=e,this.name=V,this._$AM=o,this.options=n,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=u}_$AI(e,V=this,r,o){let n=this.strings,s=!1;if(n===void 0)e=f2(this,e,V,0),s=!t5(e)||e!==this._$AH&&e!==r2,s&&(this._$AH=e);else{let A=e,p,c;for(e=n[0],p=0;p<n.length-1;p++)c=f2(this,A[r+p],V,p),c===r2&&(c=this._$AH[p]),s||=!t5(c)||c!==this._$AH[p],c===u?e=u:e!==u&&(e+=(c??"")+n[p+1]),this._$AH[p]=c}s&&!o&&this.j(e)}j(e){e===u?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},r0=class extends Z2{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===u?void 0:e}},i0=class extends Z2{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==u)}},a0=class extends Z2{constructor(e,V,r,o,n){super(e,V,r,o,n),this.type=5}_$AI(e,V=this){if((e=f2(this,e,V,0)??u)===r2)return;let r=this._$AH,o=e===u&&r!==u||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,n=e!==u&&(r===u||o);o&&this.element.removeEventListener(this.name,this,r),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},o0=class{constructor(e,V,r){this.element=e,this.type=6,this._$AN=void 0,this._$AM=V,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(e){f2(this,e)}};var vH=M0.litHtmlPolyfillSupport;vH?.(r5,i5),(M0.litHtmlVersions??=[]).push("3.3.3");var N9=(a,e,V)=>{let r=V?.renderBefore??e,o=r._$litPart$;if(o===void 0){let n=V?.renderBefore??null;r._$litPart$=o=new i5(e.insertBefore(L5(),n),n,void 0,V??{})}return o._$AI(a),o};var d0=globalThis,E=class extends D1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let V=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=N9(V,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return r2}};E._$litElement$=!0,E.finalized=!0,d0.litElementHydrateSupport?.({LitElement:E});var xH=d0.litElementPolyfillSupport;xH?.({LitElement:E});(d0.litElementVersions??=[]).push("4.2.2");var I9="data:font/woff2;base64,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";var z9="data:font/woff2;base64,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";var W9="data:font/woff2;base64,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";var U9="home-panel-fonts";function G9(){if(document.getElementById(U9))return;let a=[[500,I9],[600,z9],[700,W9]].map(([V,r])=>`@font-face{font-family:"Rajdhani";font-style:normal;font-display:swap;font-weight:${V};src:url(${r}) format("woff2")}`).join(""),e=document.createElement("style");e.id=U9,e.textContent=a,document.head.append(e)}function j(a,e){return a.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:e})}function K9(a,e){return a.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",timeZone:e})}function a5(a,e){return new Date(a).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:e})}function j9(a,e){return new Date(a).toLocaleDateString("en-GB",{weekday:"short",timeZone:e})}function q9(a,e){let V=Number(a.toLocaleTimeString("en-GB",{hour:"2-digit",hour12:!1,timeZone:e}));return V<5?"Good night":V<12?"Good morning":V<18?"Good afternoon":"Good evening"}function x1(a,e){let V=new Date(a),r=Math.round((e.getTime()-V.getTime())/1e3);if(!Number.isFinite(r))return"never";if(r<60)return"just now";let o=Math.round(r/60);if(o<60)return`${o} min ago`;let n=Math.round(o/60);if(n<24)return`${n} h ago`;let s=Math.round(n/24);return s<7?`${s} day${s===1?"":"s"} ago`:V.toLocaleDateString("en-GB",{day:"numeric",month:"short"})}function Q1(a,e=1){return a===null?"\u2013":`${a.toFixed(e)}\xB0`}function Y9(a){return["N","NE","E","SE","S","SW","W","NW"][Math.round((a%360+360)%360/45)%8]??"N"}var gH={"clear-night":"Clear",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunder","lightning-rainy":"Thunderstorms",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Sleet",sunny:"Sunny",windy:"Windy","windy-variant":"Windy"};function a2(a){return a?gH[a]??a:""}var Q9=["B","KB","MB","GB","TB","PB"];function w1(a,e=1){if(!Number.isFinite(a)||a<=0)return"0 B";let V=Math.min(Q9.length-1,Math.floor(Math.log(a)/Math.log(1024)));return`${(a/1024**V).toFixed(V===0?0:e)} ${Q9[V]}`}function g2(a){return`${w1(a)}/s`}function o2(a){if(!Number.isFinite(a)||a<60)return"under a minute";let e=Math.round(a/60),V=Math.floor(e/60),r=Math.floor(V/24);return r>0?`${r} d ${V%24} h`:V>0?`${V} h ${e%60} min`:`${e} min`}function S2(a,e,V){let r=n=>n.toLocaleDateString("en-CA",{timeZone:V}),o=new Date(e);return o.setDate(e.getDate()+1),r(a)===r(e)?"Today":r(a)===r(o)?"Tomorrow":a.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",timeZone:V})}function X9(a,e,V){let r=Math.round((a.getTime()-e.getTime())/6e4);return r<=0?"now":r<60?`in ${r} min`:r<180?`in ${Math.floor(r/60)} h ${r%60} min`:`at ${j(a,V)}`}var SH={"clear-night":p9,cloudy:C0,exceptional:Q2,fog:s9,hail:d9,lightning:l9,"lightning-rainy":A9,partlycloudy:m9,pouring:u9,rainy:v9,snowy:x9,"snowy-rainy":h9,sunny:f9,windy:C5,"windy-variant":C5};function M2(a){return a&&SH[a]||C0}function h(a,e=22,V){return V?i2`<svg viewBox="0 0 24 24" width=${e} height=${e} role="img" aria-label=${V} fill="currentColor"><path d=${a}></path></svg>`:i2`<svg viewBox="0 0 24 24" width=${e} height=${e} aria-hidden="true" fill="currentColor"><path d=${a}></path></svg>`}var W=D`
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
`,q=D`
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
`;var _H=new Set(["unavailable","unknown"]);function b(a,e){return a?.attributes[e]}function N(a){return b(a,"friendly_name")??a.entity_id}function k(a){return a.split(".",1)[0]??""}function R(a){return a!==void 0&&!_H.has(a.state)}function A1(a,e){let V=a.devices[e];return V?.name_by_user||V?.name||"Device"}function p1(a,e){let V=[];for(let r of Object.values(a.entities)){if(r?.device_id!==e)continue;let o=a.states[r.entity_id];o&&V.push(o)}return V.sort((r,o)=>r.entity_id.localeCompare(o.entity_id))}function _2(a,e,V){for(let r of V){let o=a.find(n=>k(n.entity_id)===e&&n.entity_id.endsWith(r));if(o)return o}}function l0(a,e){return Object.keys(a.states).filter(V=>k(V)===e).sort()}function i1(a,e){a.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}function b2(a,e){if(!e||!a.toLowerCase().startsWith(e.toLowerCase()))return a;let V=a.slice(e.length).trim();return V?V.charAt(0).toUpperCase()+V.slice(1):a}var J9=["_operation_state","_machine_state"],bH=new Set(["run","running","active","delayedstart","pause","paused"]),C6=new Set(["off","unknown","unavailable","absent","inactive","none",""]),H6=new Set(["finish","finished","end","ready"]);function A0(a){let e=a.attributes.device_class;return typeof e=="string"?e:void 0}function V6(a){let e=new Set;for(let V of Object.values(a.entities))!V?.device_id||k(V.entity_id)!=="sensor"||J9.some(r=>V.entity_id.endsWith(r))&&e.add(V.device_id);return[...e].map(V=>yH(a,V)).sort((V,r)=>V.name.localeCompare(r.name))}function yH(a,e){let V=p1(a,e),r=V.filter(n=>k(n.entity_id)==="sensor"),o=r.filter(n=>A0(n)==="energy");return{deviceId:e,name:A1(a,e),state:_2(V,"sensor",J9),job:_2(V,"sensor",["_job_state"]),programme:_2(V,"select",["_active_programme","_selected_programme"]),progress:r.find(n=>n.entity_id.includes("progress")),finish:r.find(n=>/finish_time|completion_time/.test(n.entity_id)),door:_2(V,"sensor",["_door"]),temperature:r.find(n=>A0(n)==="temperature"),power:_2(V,"switch",["_power"]),energy:o.find(n=>n.entity_id.endsWith("_energy"))??o[0],powerUse:r.find(n=>A0(n)==="power"),stop:V.find(n=>k(n.entity_id)==="button"&&n.entity_id.includes("stop")),alerts:r.filter(n=>/nearly_empty|aborted|_error|_fault/.test(n.entity_id)&&!C6.has(n.state))}}function p0(a){let e=`${a.name} ${a.state?.entity_id??""}`.toLowerCase();return e.includes("dishwasher")?"dishwasher":/dryer|drier/.test(e)?"dryer":e.includes("wash")?"washer":/oven|hob|cooker|stove/.test(e)?"oven":/fridge|freezer|refrigerator/.test(e)?"fridge":"other"}function e6(a){return H6.has(a.job?.state.toLowerCase()??"")}function L6(a){let e=a.state?.state.toLowerCase()??"",V=a.job?.state.toLowerCase()??"";return H6.has(V)?!1:bH.has(e)||V!==""&&!C6.has(V)}function t6(a){if(!R(a.progress))return null;let e=Number.parseFloat(a.progress.state);return Number.isFinite(e)?Math.max(0,Math.min(100,e)):null}function r6(a,e){if(!R(a.finish))return null;let V=new Date(a.finish.state);return Number.isFinite(V.getTime())&&V>e?V:null}function U(a,e){customElements.get(a)||customElements.define(a,e)}function i6(a){return Object.values(a.states).filter(e=>e!==void 0&&k(e.entity_id)==="sensor"&&b(e,"device_class")==="energy"&&b(e,"state_class")?.startsWith("total")===!0&&!/_saved$|_difference$|_power_energy$/.test(e.entity_id)).map(e=>e?.entity_id??"").sort()}function a6(a){let e=new Map;for(let[V,r]of Object.entries(a))for(let o of r??[]){let n=Math.max(0,o.change??0),s=e.get(o.start)??{start:new Date(o.start),total:0,bySensor:{}};s.total+=n,s.bySensor[V]=(s.bySensor[V]??0)+n,e.set(o.start,s)}return[...e.values()].sort((V,r)=>V.start.getTime()-r.start.getTime())}function o6(a){let e=new Map;for(let V of a)for(let[r,o]of Object.entries(V.bySensor))e.set(r,(e.get(r)??0)+o);return[...e.entries()].sort((V,r)=>r[1]-V[1])}var OH=/_power$|_child_lock$|_sabbath_mode$|_program_|_fast_pre_heat$/,wH=["dishcare_dishwasher_program_","cooking_oven_program_heating_mode_","cooking_oven_program_"];function M6(a,e,V){if(V!=="dishwasher"&&V!=="oven")return null;let r=p1(a,e),o=r.some(c=>a.entities[c.entity_id]?.platform==="home_connect"),n=r.find(c=>k(c.entity_id)==="select"&&c.entity_id.endsWith("_selected_programme"));if(!o||!n)return null;let s=r.find(c=>k(c.entity_id)==="select"&&c.entity_id.endsWith("_active_programme")),A=n.attributes.options,p=r.find(c=>k(c.entity_id)==="binary_sensor"&&c.entity_id.endsWith("_remote_start"));return{deviceId:e,kind:V,selected:n,active:s,programmes:$H(Array.isArray(A)?A.filter(c=>typeof c=="string"):[]),remoteStart:p&&p.state!=="unavailable"?p.state==="on":null,power:r.find(c=>k(c.entity_id)==="switch"&&c.entity_id.endsWith("_power")),options:r.filter(c=>k(c.entity_id)==="switch"&&!OH.test(c.entity_id)&&c.state!=="unavailable"&&c.state!=="unknown"),switches:r.filter(c=>k(c.entity_id)==="switch"),setpoint:r.find(c=>k(c.entity_id)==="number"&&c.entity_id.endsWith("_target_temperature")),childLock:r.find(c=>k(c.entity_id)==="switch"&&c.entity_id.endsWith("_child_lock")),alarm:r.find(c=>k(c.entity_id)==="number"&&c.entity_id.endsWith("_alarm_clock"))}}var m0=[["dishcare_dishwasher_program_eco_50","Eco 50\xB0"],["dishcare_dishwasher_program_auto_2","Auto 45\u201365\xB0"],["dishcare_dishwasher_program_intensiv_power","Chef 70\xB0"],["dishcare_dishwasher_program_kurz_60","Classic 60\xB0"],["dishcare_dishwasher_program_glas_40","Glass 40\xB0"],["dishcare_dishwasher_program_machine_care","Easy Clean"],["dishcare_dishwasher_program_pre_rinse","Pre-rinse"],["dishcare_dishwasher_program_night_wash","Silence"],["dishcare_dishwasher_program_mixed_load","Mixed Load"],["dishcare_dishwasher_program_quick_45","Quick wash 45\xB0"],["dishcare_dishwasher_program_quick_d","Quick Wash and Dry"],["dishcare_dishwasher_program_learning_dishwasher","Intelligent"],["dishcare_dishwasher_program_super_60","Super 60\xB0"],["cooking_oven_program_heating_mode_let_rest","Let rest"],["cooking_oven_program_heating_mode_pre_heating","Preheat"],["cooking_oven_program_heating_mode_pizza_setting","Circotherm intensive"],["cooking_oven_program_heating_mode_hot_air_gentle","CircoTherm gentle"],["cooking_oven_program_heating_mode_bread_baking","Bread-baking"],["cooking_oven_program_heating_mode_bottom_heating","Bottom heating"],["cooking_oven_program_heating_mode_grill_large_area","Grill, large area"],["cooking_oven_program_heating_mode_hot_air_grilling","Circo-roasting"],["cooking_oven_program_heating_mode_top_bottom_heating","Top and bottom heat"],["cooking_oven_program_heating_mode_hot_air","3D Hot air"],["cooking_oven_program_heating_mode_sabbath_programme","Sabbath programme"]],kH=new Map(m0.map(([a],e)=>[a,e])),PH=new Map(m0),TH=[["_vario_speed","Extra Speed"],["_silence_on_demand","Quiet now"],["_hygiene","Extra Hygiene"],["_brilliance_dry","Extra Shine"],["_intensive_zone","Intensive Zone"],["_half_load","Half Load"],["_extra_dry","Extra Dry"],["_eco_dry","Eco Dry"],["_zeolite_dry","Zeolite Dry"]],BH=new Set(["_silence_on_demand"]);function n6(a,e){let V=[];for(let[r,o]of TH){let n=a.find(A=>A.entity_id.endsWith(r));if(n){V.push({entity:n,label:o,disabled:!1});continue}let s=BH.has(r)?e.find(A=>A.entity_id.endsWith(r)):void 0;s&&V.push({entity:s,label:o,disabled:!0})}for(let r of a)V.some(o=>o.entity===r)||V.push({entity:r,label:null,disabled:!1});return V}function $H(a){let e=V=>kH.get(V)??m0.length;return[...a].sort((V,r)=>e(V)-e(r))}function s6(a,e,V){let r=PH.get(a);if(r)return r;let o=V&&e?.formatEntityState?.(V,a);if(o&&o!==a)return o;let n=wH.find(p=>a.startsWith(p)),A=(n?a.slice(n.length):a).split("_").filter(Boolean).join(" ");return A?A.charAt(0).toUpperCase()+A.slice(1):a}function J5(a,e){let V=/^(\d{1,2}):(\d{2})$/.exec(a);if(!V)return null;let r=new Date(e);return r.setHours(Number(V[1]),Number(V[2]),0,0),r<=e&&r.setDate(r.getDate()+1),Math.round((r.getTime()-e.getTime())/1e3)}var o5=30,M5=300;function d6(a,e,V=new Date){if(!e.programme)return{ok:!1,error:"Pick a heating mode"};let r=Number(e.temperature);if(!Number.isFinite(r)||r<o5||r>M5)return{ok:!1,error:`Temperature must be ${o5}\u2013${M5}\xB0C`};let o={device_id:a,affects_to:"active_program",program:e.programme,cooking_oven_option_setpoint_temperature:Math.round(r)};if(e.minutes.trim()!==""){let n=Number(e.minutes);if(!Number.isInteger(n)||n<1||n>1440)return{ok:!1,error:"Timer must be 1\u20131440 minutes, or blank"};o.b_s_h_common_option_duration=n*60}if(e.fastPreheat){if(r<100)return{ok:!1,error:"Fast pre-heat needs 100\xB0C or more"};o.cooking_oven_option_fast_pre_heat=!0}if(e.startAt){let n=J5(e.startAt,V);if(n===null)return{ok:!1,error:"Pick a valid start time"};o.b_s_h_common_option_start_in_relative=n}return{ok:!0,data:o}}function l6(a,e,V){let r={device_id:a};if(e){let o=J5(e,V);if(o===null)return{ok:!1,error:"Pick a valid start time"};r.b_s_h_common_option_start_in_relative=o}return{ok:!0,data:r}}function A6(a,e){return a&&typeof a=="object"&&"message"in a&&typeof a.message=="string"&&a.message?a.message:e}function p6(a,e,V){if(!Number.isFinite(a)||a<=0)return null;let r=new Date(new Date(e).getTime()+a*1e3);return Number.isFinite(r.getTime())&&r>V?r:null}function m6(a,e){return{device_id:a,key:"BSH.Common.Setting.AlarmClock",value:Math.max(0,Math.round(e*60))}}var c0={table_00:{"5B":"Cotton","5C":"Synthetics","5D":"Daily Wash","5E":"Spin","5F":"Rinse+Spin",60:"Eco Drum Clean",61:"Air Refresh",63:"Drying",66:"15' Quick Wash",BA:"Drain/Spin",D0:"Cotton",D1:"eCotton",D2:"Synthetics",D3:"Delicates",D4:"Rinse+Spin",D5:"Eco Drum Clean",D6:"Bedding",D7:"Outdoor",D8:"Wool",D9:"Dark Garment",DA:"Super Eco Wash",DB:"Super Speed",DC:"15' Quick Wash"},table_02:{"02":"Powerbubble+","0F":"Clean Wash",10:"Spin for Dry",11:"Thin Bedding",14:"Undergarment",16:"Blouses",18:"Soft Bubble",19:"AI Optimal Wash","1A":"Shirts","1B":"Cotton","1C":"Eco 40-60","1D":"Super Speed","1E":"15' Quick Wash","1F":"Intense Cold",20:"Hygiene Steam",21:"Colours",22:"Wool",23:"Outdoor",24:"Bedding",25:"Synthetics",26:"Delicates",27:"Rinse+Spin",28:"Drain/Spin",29:"Drum Clean+","2A":"Denim","2B":"AI Wash","2C":"Stain Away","2D":"Silent Wash","2E":"Baby Care","2F":"Activewear",30:"Cloudy Day",31:"Sportswear",32:"Shirts",33:"Towels",34:"Daily Wash",35:"eCotton",36:"Wash+Dry",37:"Air Wash",38:"Cotton Dry",39:"Synthetics Dry","3A":"Drum Clean","3E":"Bubble Wash+","3F":"Deep Softener",66:"Denim","8F":"Intense Cold",96:"Less Microfibre"}};function c6(a,e){let V=a.devices[e];return(V?.manufacturer??"").startsWith("Samsung")&&(V?.model??"").startsWith("DA_WM")}function h1(a,e,V){return a[e]?.[V]}function N1(a){return typeof a=="string"?a:typeof a=="number"?String(a):null}function EH(a){return Array.isArray(a)?a.map(N1).filter(e=>e!==null):[]}function u0(a){return typeof a=="number"&&Number.isFinite(a)?a:a&&typeof a=="object"&&"value"in a?u0(a.value):typeof a=="string"&&a.trim()!==""&&Number.isFinite(Number(a))?Number(a):null}function u6(a){let e=N1(a)?.trim();if(!e)return null;let V=/(?:course_)?([0-9a-z]+)$/i.exec(e);return V?.[1]?`Course_${V[1].toUpperCase()}`:null}function RH(a,e){let V=h1(a,"custom.supportedOptions","referenceTable")??h1(a,"samsungce.washerCycle","referenceTable"),r=N1(V&&typeof V=="object"&&"id"in V?V.id:V),o=/^(table_\d+)_/i.exec(N1(e)??"")?.[1];return(r??o??"").toLowerCase()}function FH(a){let e=a.map(r=>r.replace("Course_","")),V=Object.keys(c0).filter(r=>e.every(o=>o in(c0[r]??{})));return V.length===1?V[0]??"":""}function DH(a,e){let V=a.replace("Course_","");return c0[e]?.[V]??`Cycle ${V}`}function NH(a){if(!Array.isArray(a))return[];let e=[];for(let V of a){let r=V&&typeof V=="object"&&"cycle"in V?V.cycle:V,o=u6(r);o&&!e.includes(o)&&e.push(o)}return e}function n5(a){let e=a.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/_/g," ").toLowerCase();return e.charAt(0).toUpperCase()+e.slice(1)}function IH(a){return/^\d+$/.test(a)?`${a} rpm`:n5(a)}function zH(a){return/^\d+$/.test(a)?`${a}\xB0C`:n5(a)}function WH(a){return/^\d+$/.test(a)?`${a} ${a==="1"?"rinse":"rinses"}`:n5(a)}var UH=[{key:"temperature",label:"Temperature",capability:"custom.washerWaterTemperature",attribute:"washerWaterTemperature",supported:"supportedWasherWaterTemperature",command:"setWasherWaterTemperature",format:zH},{key:"spin",label:"Spin",capability:"custom.washerSpinLevel",attribute:"washerSpinLevel",supported:"supportedWasherSpinLevel",command:"setWasherSpinLevel",format:IH},{key:"rinse",label:"Rinses",capability:"custom.washerRinseCycles",attribute:"washerRinseCycles",supported:"supportedWasherRinseCycles",command:"setWasherRinseCycles",format:WH},{key:"soil",label:"Soil level",capability:"custom.washerSoilLevel",attribute:"washerSoilLevel",supported:"supportedWasherSoilLevel",command:"setWasherSoilLevel",format:n5},{key:"detergent",label:"Detergent",capability:"samsungce.autoDispenseDetergent",attribute:"amount",supported:"supportedAmount",command:"setAmount",format:n5}];function v6(a){let e=h1(a,"samsungce.washerCycle","washerCycle"),V=NH(h1(a,"samsungce.washerCycle","supportedCycles")),r=u6(e);r&&!V.includes(r)&&V.unshift(r);let o=RH(a,e)||FH(V),n=[];for(let p of UH){let c=EH(h1(a,p.capability,p.supported));!a[p.capability]||c.length===0||n.push({key:p.key,label:p.label,capability:p.capability,command:p.command,value:N1(h1(a,p.capability,p.attribute)),choices:c.map(f=>({value:f,label:p.format(f)}))})}let s=N1(h1(a,"samsungce.washerBubbleSoak","status")),A=u0(h1(a,"samsungce.washerDelayEnd","remainingTime"));return{remote:N1(h1(a,"remoteControlStatus","remoteControlEnabled"))==="true",machine:N1(h1(a,"washerOperatingState","machineState"))??"",job:N1(h1(a,"washerOperatingState","washerJobState"))??"",cycle:r,cycles:V.map(p=>({value:p,label:DH(p,o)})),settings:n,bubbleSoak:s===null?null:s==="on",delaySupported:!!a["samsungce.washerDelayEnd"],delayRemaining:A!==null&&A>0?A:null,delayMinimum:u0(h1(a,"samsungce.washerDelayEnd","minimumReservableTime"))??0,samsungStart:!!a["samsungce.washerOperatingState"]}}function x6(a){return a.job==="finish"?"stopped":a.machine==="run"?"running":a.machine==="pause"?"paused":"stopped"}function h6(a,e){let V=/^(\d{1,2}):(\d{2})$/.exec(a);if(!V)return null;let r=new Date(e);return r.setHours(Number(V[1]),Number(V[2]),0,0),r<=e&&r.setDate(r.getDate()+1),Math.floor((r.getTime()-e.getTime())/3e5)*5}function f6(a,e){let V=Math.max(e.delayMinimum,5);return a<V?`Too soon: this cycle needs at least ${C3(V)}`:a>1440?"Delay End only reaches 24 hours ahead":null}function C3(a){let e=Math.floor(a/60),V=a%60;return e===0?`${V} min`:V===0?`${e} h`:`${e} h ${V} min`}function Z6(a,e){let V=[];return e!==null&&V.push({capability:"samsungce.washerDelayEnd",command:"setDelayTime",arguments:[e]}),V.push(a.samsungStart||e!==null?{capability:"samsungce.washerOperatingState",command:"start",arguments:[]}:{capability:"washerOperatingState",command:"setMachineState",arguments:["run"]}),V}function H3(a){return{capability:"washerOperatingState",command:"setMachineState",arguments:[a]}}function g6(a){return{capability:"samsungce.washerCycle",command:"setWasherCycle",arguments:[a]}}function S6(a,e){return{capability:a.capability,command:a.command,arguments:[e]}}function _6(a){return{capability:"samsungce.washerBubbleSoak",command:a?"on":"off",arguments:[]}}var GH=4e3,QH=3e3,KH={programme:"cooking_oven_program_heating_mode_hot_air",temperature:"180",minutes:"",fastPreheat:!1,startAt:""},v0=class extends E{static{this.properties={hass:{attribute:!1},appliance:{attribute:!1},running:{attribute:!1},_busy:{state:!0},_error:{state:!0},_startAt:{state:!0},_oven:{state:!0},_confirm:{state:!0},_alarmMinutes:{state:!0}}}constructor(){super(),this.running=!1,this._busy=!1,this._startAt="",this._oven={...KH},this._confirm=!1,this._alarmMinutes=""}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._confirmTimer)}async _run(e,V){this._busy=!0,this._error=void 0;try{await e()}catch(r){this._error=A6(r,V)}finally{this._busy=!1}}async _powerOn(){let e=this.appliance.power;!e||e.state==="on"||(await this.hass.callService("switch","turn_on",{},{entity_id:e.entity_id}),await new Promise(V=>window.setTimeout(V,QH)))}_select(e){let V=this.appliance.selected;V&&this._run(()=>this.hass.callService("select","select_option",{option:e},{entity_id:V.entity_id}),"The appliance refused that programme")}_toggleOption(e,V){this._run(()=>this.hass.callService("switch",V?"turn_off":"turn_on",{},{entity_id:e}),"The appliance refused that option")}_armed(){return this._confirm?(this._confirm=!1,window.clearTimeout(this._confirmTimer),!0):(this._confirm=!0,window.clearTimeout(this._confirmTimer),this._confirmTimer=window.setTimeout(()=>{this._confirm=!1},GH),!1)}_startDishwasher(){let e=l6(this.appliance.deviceId,this._startAt,new Date);if(!e.ok){this._error=e.error;return}this._run(async()=>{await this._powerOn(),await this.hass.callService("home_connect","start_selected_program",e.data),this._startAt=""},"The dishwasher didn't start")}_startOven(){let e=d6(this.appliance.deviceId,this._oven);if(!e.ok){this._error=e.error;return}this._armed()&&this._run(async()=>{await this._powerOn(),await this.hass.callService("home_connect","set_program_and_options",e.data)},"The oven didn't start")}_nudgeSetpoint(e){let V=this.appliance.setpoint,r=Number(V?.state);if(!V||!Number.isFinite(r))return;let o=Math.min(M5,Math.max(o5,r+e));this._run(()=>this.hass.callService("number","set_value",{value:o},{entity_id:V.entity_id}),"The oven refused that temperature")}_remoteNotice(){return this.appliance.remoteStart!==!1?u:this.appliance.kind==="oven"?d`<p class="notice">Turn on <b>Remote Start</b> on the oven to start it from here.</p>`:d`<p class="notice">Press <b>Remote Start</b> on the dishwasher to start it from here.</p>`}_programmeSelect(e,V,r){let o=this.appliance.selected;return d`<label class="field wide">
      <span class="label">${this.appliance.kind==="oven"?"Heating mode":"Programme"}</span>
      <select ?disabled=${r} @change=${n=>V(n.target.value)}>
        ${e&&this.appliance.programmes.includes(e)?u:d`<option selected disabled value="">–</option>`}
        ${this.appliance.programmes.map(n=>d`<option value=${n} ?selected=${n===e}>
              ${s6(n,this.hass,o)}
            </option>`)}
      </select>
    </label>`}_dishwasher(){let e=this.appliance.selected?.state??"",V=this._busy||this.running,r=this.appliance.remoteStart!==!1&&!!e&&!V,o=this._startAt?J5(this._startAt,new Date):null,n=this.hass.config.time_zone;return d`
      <div class="grid">
        ${this._programmeSelect(e,s=>this._select(s),V)}
        ${n6(this.appliance.options,this.appliance.switches).map(({entity:s,label:A,disabled:p})=>{let c=s.state==="on",f=A??b2(N(s),A1(this.hass,this.appliance.deviceId).trim());return d`<label class="field">
            <span class="label">${f}</span>
            <button
              class="btn ${c?"on":""}"
              ?disabled=${V||p}
              title=${p?"Only while a programme is running":""}
              aria-pressed=${c?"true":"false"}
              @click=${()=>this._toggleOption(s.entity_id,c)}
            >
              ${p?"Running only":c?"On":"Off"}
            </button>
          </label>`})}
        ${this.running?u:d`<label class="field">
              <span class="label">Start at</span>
              <input
                type="time"
                step="300"
                .value=${this._startAt}
                ?disabled=${this._busy}
                @change=${s=>{this._startAt=s.target.value}}
              />
            </label>`}
      </div>
      ${o!==null&&!this.running?d`<p class="small muted">
            Starts at ${j(new Date(Date.now()+o*1e3),n)}, in ${o2(o)}
          </p>`:u}
      ${this.running?u:d`<div class="row buttons">
            <button class="btn warm" ?disabled=${!r} @click=${()=>this._startDishwasher()}>
              ${h(s1,18)} ${this._startAt?"Start later":"Start"}
            </button>
            ${this._startAt?d`<button class="btn" @click=${()=>this._startAt=""}>Start now instead</button>`:u}
          </div>`}
    `}_ovenControls(){let e=this.appliance.setpoint;if(this.running){let n=Number(e?.state);return Number.isFinite(n)?d`<div class="row buttons">
            <span class="label">Temperature</span>
            <button class="btn round" ?disabled=${this._busy} aria-label="Cooler" @click=${()=>this._nudgeSetpoint(-5)}>
              ${h(z5,18)}
            </button>
            <span class="figure">${Math.round(n)}°C</span>
            <button class="btn round" ?disabled=${this._busy} aria-label="Hotter" @click=${()=>this._nudgeSetpoint(5)}>
              ${h(R1,18)}
            </button>
          </div>`:u}let V=this._oven,r=n=>{this._oven={...this._oven,...n},this._confirm=!1},o=this.appliance.remoteStart!==!1&&!this._busy;return d`
      <div class="grid">
        ${this._programmeSelect(V.programme,n=>r({programme:n}),this._busy)}
        <label class="field">
          <span class="label">Temperature °C</span>
          <input
            type="number"
            inputmode="numeric"
            min=${o5}
            max=${M5}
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
        <label class="field">
          <span class="label">Start at</span>
          <input
            type="time"
            step="300"
            .value=${V.startAt??""}
            ?disabled=${this._busy}
            @change=${n=>r({startAt:n.target.value})}
          />
        </label>
      </div>
      <div class="row buttons">
        <button class="btn warm" ?disabled=${!o} @click=${()=>this._startOven()}>
          ${h(s1,18)}
          ${this._confirm?"Tap again to start the oven":V.startAt?`Start at ${V.startAt}`:"Start oven"}
        </button>
      </div>
    `}_setAlarm(e){let V=m6(this.appliance.deviceId,e);this._run(async()=>{await this.hass.callService("home_connect","change_setting",V),this._alarmMinutes=""},"The oven refused that alarm")}_toggleChildLock(){let e=this.appliance.childLock;e&&this._run(()=>this.hass.callService("switch",e.state==="on"?"turn_off":"turn_on",{},{entity_id:e.entity_id}),"The oven refused that")}_ovenExtras(){let{alarm:e,childLock:V}=this.appliance;if(!e&&!V)return u;let r=this.hass.config.time_zone,o=new Date,n=e&&R(e)?p6(Number(e.state),e.last_updated,o):null,s=Number(this._alarmMinutes),A=Number.isInteger(s)&&s>=1&&s<=1439,p=V?.state==="on";return d`<div class="grid extras">
      ${e?d`<label class="field">
              <span class="label">Alarm (min)</span>
              <input
                type="number"
                inputmode="numeric"
                min="1"
                max="1439"
                placeholder=${n?"Change":"Minutes"}
                .value=${this._alarmMinutes}
                ?disabled=${this._busy||!R(e)}
                @input=${c=>{this._alarmMinutes=c.target.value}}
              />
            </label>
            <div class="field">
              <span class="label">${n?`Rings at ${j(n,r)}`:"No alarm set"}</span>
              ${n&&!this._alarmMinutes?d`<button class="btn" ?disabled=${this._busy} @click=${()=>this._setAlarm(0)}>
                    ${h(p4,18)} Cancel
                  </button>`:d`<button class="btn" ?disabled=${this._busy||!A} @click=${()=>this._setAlarm(s)}>
                    ${h(A4,18)} Set alarm
                  </button>`}
            </div>`:u}
      ${V?d`<label class="field">
            <span class="label">Child lock</span>
            <button
              class="btn ${p?"on":""}"
              ?disabled=${this._busy||!R(V)}
              aria-pressed=${p?"true":"false"}
              @click=${()=>this._toggleChildLock()}
            >
              ${h(p?I4:z4,18)} ${p?"On":"Off"}
            </button>
          </label>`:u}
    </div>`}render(){if(!this.appliance)return u;let e=this.appliance.kind==="oven";return d`
      ${e?this._ovenExtras():u}
      ${this.running?u:this._remoteNotice()}
      ${e?this._ovenControls():this._dishwasher()}
      ${this._error?d`<p class="small red">${this._error}</p>`:u}
      ${this._busy?d`<p class="small muted">Sending…</p>`:u}
    `}static{this.styles=[W,q,D`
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
      .extras {
        padding-bottom: 10px;
        border-bottom: 1px solid rgba(56, 225, 255, 0.15);
      }
      .figure {
        font-size: 20px;
        min-width: 70px;
        text-align: center;
      }
    `]}};U("hp-homeconnect-controls",v0);var jH=15e3,qH=2500,YH=4e3,x0=class extends E{static{this.properties={hass:{attribute:!1},deviceId:{attribute:!1},_washer:{state:!0},_error:{state:!0},_busy:{state:!0},_finish:{state:!0},_confirmStop:{state:!0}}}constructor(){super(),this._busy=!1,this._finish="",this._confirmStop=!1}connectedCallback(){super.connectedCallback(),this._load(),this._timer=window.setInterval(()=>{this._load()},jH)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer),window.clearTimeout(this._confirmTimer)}async _load(){if(!(!this.hass||!this.deviceId))try{let e=await this.hass.callWS({type:"home_panel/appliance/status",device_id:this.deviceId});this._washer=v6(e.status),this._busy||(this._error=void 0)}catch(e){console.warn("home-panel: washer status",e),this._error="Couldn't reach SmartThings"}}async _send(e){this._busy=!0,this._error=void 0;try{for(let V of e)await this.hass.callWS({type:"home_panel/appliance/command",device_id:this.deviceId,...V})}catch(V){let r=V&&typeof V=="object"&&"message"in V?String(V.message):"";this._error=r||"The washer refused that"}finally{await new Promise(V=>window.setTimeout(V,qH)),await this._load(),this._busy=!1}}_stop(){if(!this._confirmStop){this._confirmStop=!0,window.clearTimeout(this._confirmTimer),this._confirmTimer=window.setTimeout(()=>{this._confirmStop=!1},YH);return}this._confirmStop=!1,this._send([H3("stop")])}_start(e,V){this._finish="",this._send(Z6(e,V))}_setting(e){let r=!this._washer?.remote||this._busy;return d`<label class="field">
      <span class="label">${e.label}</span>
      <select
        ?disabled=${r}
        @change=${o=>{this._send([S6(e,o.target.value)])}}
      >
        ${e.value===null?d`<option selected disabled value="">–</option>`:u}
        ${e.choices.map(o=>d`<option value=${o.value} ?selected=${o.value===e.value}>${o.label}</option>`)}
      </select>
    </label>`}render(){let e=this._washer;if(!e)return d`<p class="small muted">${this._error??"Loading controls\u2026"}</p>`;let V=this.hass.config.time_zone,r=new Date,o=x6(e),n=o==="stopped",s=o==="running",A=o==="paused",p=!e.remote||this._busy,c=this._finish?h6(this._finish,r):null,f=c===null?null:f6(c,e),Z=c===null?null:new Date(r.getTime()+c*6e4),O=e.delayRemaining!==null&&!s;return d`
      ${e.remote?u:d`<p class="notice">Smart Control is off. Press <b>Smart Control</b> on the washer to control it from here.</p>`}
      ${O&&e.delayRemaining!==null?d`<p class="small amber">
            Delay End set: finishes ${j(new Date(r.getTime()+e.delayRemaining*6e4),V)}
            (in ${C3(e.delayRemaining)})
          </p>`:u}
      <div class="grid">
        ${e.cycles.length?d`<label class="field wide">
              <span class="label">Cycle</span>
              <select
                ?disabled=${p||!n}
                title=${n?"":"Stop the washer to change cycle"}
                @change=${S=>{this._send([g6(S.target.value)])}}
              >
                ${e.cycle===null?d`<option selected disabled value="">–</option>`:u}
                ${e.cycles.map(S=>d`<option value=${S.value} ?selected=${S.value===e.cycle}>${S.label}</option>`)}
              </select>
            </label>`:u}
        ${e.settings.map(S=>this._setting(S))}
        ${e.bubbleSoak===null?u:d`<label class="field">
              <span class="label">Bubble Soak</span>
              <button
                class="btn ${e.bubbleSoak?"on":""}"
                ?disabled=${p}
                aria-pressed=${e.bubbleSoak?"true":"false"}
                @click=${()=>{this._send([_6(!e.bubbleSoak)])}}
              >
                ${e.bubbleSoak?"On":"Off"}
              </button>
            </label>`}
        ${e.delaySupported&&n?d`<label class="field">
              <span class="label">Finish by</span>
              <input
                type="time"
                step="300"
                .value=${this._finish}
                ?disabled=${p}
                @change=${S=>{this._finish=S.target.value}}
              />
            </label>`:u}
      </div>
      ${Z&&n?d`<p class="small ${f?"red":"muted"}">
            ${f??`Will finish at ${j(Z,V)}, in ${C3(c??0)}`}
          </p>`:u}
      ${this._error?d`<p class="small red">${this._error}</p>`:u}
      <div class="row buttons">
        ${n&&!O?d`<button
              class="btn warm"
              ?disabled=${p||!!f}
              @click=${()=>this._start(e,f?null:c)}
            >
              ${h(s1,18)} ${c!==null&&!f?"Start with Delay End":"Start"}
            </button>`:u}
        ${s?d`<button class="btn" ?disabled=${p} @click=${()=>{this._send([H3("pause")])}}>
              ${h(U1,18)} Pause
            </button>`:u}
        ${A?d`<button class="btn warm" ?disabled=${p} @click=${()=>{this._send([H3("run")])}}>
              ${h(s1,18)} Resume
            </button>`:u}
        ${s||A||O?d`<button class="btn danger" ?disabled=${p} @click=${()=>this._stop()}>
              ${h(F1,18)} ${this._confirmStop?"Tap again to stop":O?"Cancel":"Stop"}
            </button>`:u}
        ${this._busy?d`<span class="small muted">Sending…</span>`:u}
      </div>
    `}static{this.styles=[W,q,D`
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
    `]}};U("hp-washer-controls",x0);var b6=7,XH=30*6e4,JH=4e3,h0=40,y6=2*Math.PI*h0,CV={dishwasher:O4,oven:t9,washer:G5,dryer:a9,fridge:P4,other:J4},HV=[[/cyan/,"#38e1ff","Cyan"],[/magenta/,"#ff7eb6","Magenta"],[/yellow/,"#f4e06d","Yellow"],[/black|photo/,"#c9dcef","Black"]],f0=class extends E{static{this.properties={hass:{attribute:!1},config:{attribute:!1},now:{attribute:!1},_energy:{state:!0},_energyError:{state:!0},_confirm:{state:!0}}}constructor(){super(),this.now=new Date,this._energyError=!1}connectedCallback(){super.connectedCallback(),this._loadEnergy(),this._timer=window.setInterval(()=>{this._loadEnergy()},XH)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer),window.clearTimeout(this._confirmTimer)}async _loadEnergy(){if(!this.hass)return;let e=i6(this.hass);if(e.length===0){this._energy=[];return}let V=new Date;V.setHours(0,0,0,0),V.setDate(V.getDate()-(b6-1));try{let r=await this.hass.callWS({type:"recorder/statistics_during_period",start_time:V.toISOString(),period:"day",statistic_ids:e,types:["change"],units:{energy:"kWh"}});this._energy=a6(r),this._energyError=!1}catch(r){console.warn("home-panel: energy statistics",r),this._energyError=!0}}_state(e){return e?this.hass.formatEntityState?.(e)??e.state:"\u2013"}_stop(e){if(this._confirm!==e.entity_id){this._confirm=e.entity_id,window.clearTimeout(this._confirmTimer),this._confirmTimer=window.setTimeout(()=>{this._confirm=void 0},JH);return}this._confirm=void 0,this.hass.callService("button","press",{},{entity_id:e.entity_id})}_toggle(e){this.hass.callService("homeassistant","toggle",{},{entity_id:e.entity_id})}_phase(e){return R(e.state)?e6(e)?"finished":L6(e)?"running":"idle":"offline"}_status(e,V){return V==="offline"?"Offline":V==="finished"?"Programme finished":V==="running"&&R(e.job)?this._state(e.job):this._state(e.state)}_ring(e,V){let r=t6(e),o=V==="finished"?100:V==="running"?r??0:0,n=V==="finished"?h(f4,34):V==="running"&&r!==null?d`<span class="percent">${Math.round(r)}<small>%</small></span>`:h(CV[p0(e)],34);return d`<div class="ring ${V}">
      <svg class="dial" viewBox="0 0 100 100" aria-hidden="true">
        <circle class="track" cx="50" cy="50" r=${h0}></circle>
        <circle
          class="fill"
          cx="50"
          cy="50"
          r=${h0}
          stroke-dasharray=${y6}
          stroke-dashoffset=${y6*(1-o/100)}
        ></circle>
      </svg>
      <span class="centre">${n}</span>
    </div>`}_appliance(e){let V=this._phase(e),r=V==="running"?r6(e,this.now):null,o=this.hass.config.time_zone,n=[];V==="running"&&R(e.programme)&&n.push(["Programme",this._state(e.programme)]),e.door&&n.push(["Door",this._state(e.door)]),R(e.temperature)&&n.push(["Temperature",this._state(e.temperature)]),R(e.powerUse)&&n.push(["Using",this._state(e.powerUse)]),R(e.energy)&&n.push(["Energy to date",this._state(e.energy)]);let s=e.power?.state==="on",A=c6(this.hass,e.deviceId),p=V==="offline"?null:M6(this.hass,e.deviceId,p0(e)),c=p&&!(V==="running"&&p.kind==="dishwasher")?p:null,f=A||c!==null,Z={running:"Running",finished:"Finished",idle:"Idle",offline:"Offline"}[V],O={running:"warm",finished:"good",idle:"",offline:"bad"}[V];return d`<section class="panel appliance ${V} ${f?"wide":""}">
      <div class="status">
        <div class="summary">
          ${this._ring(e,V)}
          <div class="grow">
            <div class="row top">
              <h3 class="name">${e.name}</h3>
              <span class="spacer"></span>
              <span class="chip ${O}">${Z}</span>
            </div>
            <p class="state">${this._status(e,V)}</p>
            ${r?d`<p class="small amber">Finishes ${X9(r,this.now,o)} · ${j(r,o)}</p>`:V==="finished"?d`<p class="small green">Ready to empty</p>`:u}
          </div>
        </div>
        ${e.alerts.length?d`<div class="alerts">
              ${e.alerts.map(S=>d`<span class="chip bad">${h(R5,14)} ${N(S).replace(e.name,"").trim()}</span>`)}
            </div>`:u}
        ${n.length?d`<dl class="facts">
              ${n.map(([S,J])=>d`<div><dt class="label">${S}</dt><dd>${J}</dd></div>`)}
            </dl>`:u}
        <div class="row actions">
          ${e.power?d`<button
                class="btn ${s?"on":""}"
                ?disabled=${!R(e.power)}
                aria-pressed=${s?"true":"false"}
                @click=${()=>e.power&&this._toggle(e.power)}
              >
                ${h(Y2,18)} ${s?"On":"Off"}
              </button>`:u}
          ${e.stop&&V==="running"?d`<button class="btn danger" @click=${()=>e.stop&&this._stop(e.stop)}>
                ${h(F1,18)} ${this._confirm===e.stop.entity_id?"Tap again to stop":"Stop programme"}
              </button>`:u}
          <span class="spacer"></span>
          ${e.state?d`<button
                class="btn round"
                aria-label="More details"
                @click=${()=>e.state&&i1(this,e.state.entity_id)}
              >
                ${h(O1,18)}
              </button>`:u}
        </div>
      </div>
      ${A?d`<div class="controls">
            <p class="label">Programme</p>
            <hp-washer-controls .hass=${this.hass} .deviceId=${e.deviceId}></hp-washer-controls>
          </div>`:c?d`<div class="controls">
              <p class="label">${V==="running"?"Adjust":"Controls"}</p>
              <hp-homeconnect-controls
                .hass=${this.hass}
                .appliance=${c}
                .running=${V==="running"}
              ></hp-homeconnect-controls>
            </div>`:u}
    </section>`}_energyCard(){let e=this._energy,V=this.hass.config.time_zone;return d`<section class="panel card energy">
      <div class="row">
        <span class="amber">${h(N4,22)}</span>
        <h2 class="heading">Energy</h2>
        <span class="spacer"></span>
        <span class="label">Last ${b6} days</span>
      </div>
      ${this._energyError?d`<p class="empty">Couldn't load energy history.</p>`:e?e.length===0?d`<p class="empty">No devices report energy use yet.</p>`:this._energyBody(e,V):d`<p class="empty">Loading…</p>`}
    </section>`}_energyBody(e,V){let r=e.reduce((f,Z)=>f+Z.total,0),o=e.find(f=>f.start.toDateString()===this.now.toDateString()),n=e.reduce((f,Z)=>Z.total>f.total?Z:f,e[0]),s=Math.max(.1,n.total),A=o6(e),p=f=>f.toLocaleDateString("en-GB",{weekday:"short",timeZone:V}),c=[["Total",r.toFixed(1),"kWh"],["Today",(o?.total??0).toFixed(1),"kWh"],["Daily average",(r/e.length).toFixed(1),"kWh"],["Busiest",p(n.start),`${n.total.toFixed(1)} kWh`]];return d`
      <div class="tiles">
        ${c.map(([f,Z,O])=>d`<div class="tile">
            <p class="label">${f}</p>
            <p><span class="figure">${Z}</span> <span class="muted small">${O}</span></p>
          </div>`)}
      </div>
      <div class="bars" role="img" aria-label="Energy use per day">
        ${e.map(f=>{let Z=f===o;return d`<div class="bar ${Z?"today":""}">
            <span class="value">${f.total>=.05?f.total.toFixed(1):""}</span>
            <div class="column"><div style="height:${Math.max(f.total/s*100,2)}%"></div></div>
            <span class="day">${Z?"Today":p(f.start)}</span>
          </div>`})}
      </div>
      <div class="list">
        ${A.map(([f,Z])=>{let O=this.hass.states[f],S=this.hass.entities[f]?.device_id,J=S?A1(this.hass,S):O?N(O):f,Y1=r>0?Z/r*100:0;return d`<div class="share">
            <div class="row">
              <span class="grow ellipsis">${J}</span>
              <span class="muted small">${Math.round(Y1)}%</span>
              <b>${Z.toFixed(2)} kWh</b>
            </div>
            <div class="meter warm"><div style="width:${Y1}%"></div></div>
          </div>`})}
      </div>
      <p class="muted tiny">Only devices that measure their own use are counted.</p>
    `}_othersCard(){let e=Object.values(this.hass.states).filter(s=>s!==void 0&&s.entity_id.includes("_cartridge")),V=Object.values(this.hass.states).find(s=>s!==void 0&&k(s.entity_id)==="sensor"&&/officejet|printer|laserjet|envy|deskjet/.test(s.entity_id)&&b(s,"device_class")==="enum"),r=new Set(this.config.heater_entities),o=Object.values(this.hass.states).filter(s=>s!==void 0&&k(s.entity_id)==="switch"&&!r.has(s.entity_id)&&!this.hass.entities[s.entity_id]?.entity_category&&(b(s,"device_class")==="outlet"||s.entity_id.includes("plug")));if(e.length===0&&o.length===0)return u;let n=s=>{let A=HV.find(([p])=>p.test(s));return A?[A[1],A[2]]:["#c9dcef","Ink"]};return d`<section class="panel card others">
      <h2 class="heading">Other devices</h2>
      ${e.length?d`<div class="device">
            <div class="row">
              <span class="cyan">${h(H9,24)}</span>
              <span class="grow"><b>Printer</b></span>
              ${V?d`<span class="chip">${this._state(V)}</span>`:u}
            </div>
            <div class="inks">
              ${e.map(s=>{let A=Number.parseFloat(s.state),p=Number.isFinite(A),c=p&&A<=15,[f,Z]=n(s.entity_id);return d`<div class="ink" title=${N(s)}>
                  <span class="small">${Z}</span>
                  <div class="meter"><div style="width:${p?A:0}%;background:${f};box-shadow:0 0 8px ${f}"></div></div>
                  <span class="small ${c?"red":"muted"}">${p?`${A}%`:"\u2013"}</span>
                </div>`})}
            </div>
          </div>`:u}
      ${o.map(s=>{let A=s.state==="on";return d`<div class="device row">
          <span class=${A?"cyan":"muted"}>${h(C9,24)}</span>
          <span class="grow ellipsis">${N(s)}</span>
          <button
            class="btn ${A?"on":""}"
            ?disabled=${!R(s)}
            aria-pressed=${A?"true":"false"}
            @click=${()=>this._toggle(s)}
          >
            ${h(Y2,16)} ${R(s)?A?"On":"Off":"Offline"}
          </button>
        </div>`})}
    </section>`}render(){let e={running:0,finished:1,idle:2,offline:3},V=V6(this.hass).sort((r,o)=>e[this._phase(r)]-e[this._phase(o)]||r.name.localeCompare(o.name));return d`
      ${V.length?d`<div class="appliances">${V.map(r=>this._appliance(r))}</div>`:d`<section class="panel empty-card">
            No connected appliances found. Appliances appear here when their integration reports an operation state
            (Home Connect, SmartThings and similar).
          </section>`}
      <div class="lower">${this._energyCard()} ${this._othersCard()}</div>
    `}static{this.styles=[W,q,D`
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
    `]}};U("hp-appliances-view",f0);function V3(a,e){return a.toLocaleDateString("en-CA",{timeZone:e})}function O6(a){if(a.dateTime)return new Date(a.dateTime);if(a.date){let[e,V,r]=a.date.split("-").map(Number);if(e&&V&&r)return new Date(e,V-1,r)}return null}function P6(a,e){let V=O6(e.start),r=O6(e.end);return!V||!r?null:{calendar:a,summary:e.summary||"Busy",location:e.location||null,start:V,end:r,allDay:e.start.dateTime===void 0}}function T6(a,e,V,r){let o=new Map,n=new Date(e);n.setHours(0,0,0,0);for(let s=0;s<V;s+=1){let A=new Date(n);A.setDate(n.getDate()+s);let p=V3(A,r);o.set(p,{key:p,date:A,events:[]})}for(let s of a){if(s.end<=e)continue;let A=new Date(Math.max(s.start.getTime(),n.getTime())),p=new Date(s.end.getTime()-1);for(let c=0;A<=p&&c<V;c+=1)o.get(V3(A,r))?.events.push(s),A.setDate(A.getDate()+1),A.setHours(0,0,0,0)}for(let s of o.values())s.events.sort((A,p)=>Number(p.allDay)-Number(A.allDay)||A.start.getTime()-p.start.getTime());return[...o.values()]}function s5(a){let e=V=>String(V).padStart(2,"0");return`${a.getFullYear()}-${e(a.getMonth()+1)}-${e(a.getDate())}`}function K1(a,e){return a.getFullYear()===e.getFullYear()&&a.getMonth()===e.getMonth()&&a.getDate()===e.getDate()}function B6(a,e){let r=(new Date(a,e,1).getDay()+6)%7;return Array.from({length:42},(o,n)=>new Date(a,e,1-r+n))}var w6=/^\d{4}-\d{2}-\d{2}$/,k6=/^\d{2}:\d{2}$/;function VV(a){let[e,V,r]=a.split("-").map(Number);return s5(new Date(e??0,(V??1)-1,(r??1)+1))}function $6(a){let e=a.summary.trim();if(!e)return{ok:!1,error:"Give the event a title"};if(!a.calendar)return{ok:!1,error:"Pick a calendar"};let V=a.endDate||a.startDate;if(!w6.test(a.startDate)||!w6.test(V))return{ok:!1,error:"Pick a date"};let r={summary:e};if(a.allDay){if(V<a.startDate)return{ok:!1,error:"The end date is before the start"};r.start_date=a.startDate,r.end_date=VV(V)}else{if(!k6.test(a.startTime)||!k6.test(a.endTime))return{ok:!1,error:"Pick a start and end time"};let o=`${a.startDate} ${a.startTime}:00`,n=`${V} ${a.endTime}:00`;if(n<=o)return{ok:!1,error:"The event must end after it starts"};r.start_date_time=o,r.end_date_time=n}return a.location.trim()&&(r.location=a.location.trim()),a.description.trim()&&(r.description=a.description.trim()),{ok:!0,entityId:a.calendar,data:r}}function E6(a,e){let V=K1(a,e)?Math.min(e.getHours()+1,23):9,r=o=>String(o).padStart(2,"0");return{start:`${r(V)}:00`,end:V===23?"23:59":`${r(V+1)}:00`}}var eV=15*6e4,Z0=["#38e1ff","#ffb547","#b78cff","#3df5a0","#ff7eb6","#f4f1a6"],LV=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],R6=3,tV=60,rV=1,g0=class extends E{constructor(){super();this._key="";this._request=0;this.now=new Date;let V=new Date;V.setHours(0,0,0,0),this._selected=V,this._month=new Date(V.getFullYear(),V.getMonth(),1),this._failed=[],this._saving=!1}static{this.properties={hass:{attribute:!1},config:{attribute:!1},now:{attribute:!1},_month:{state:!0},_selected:{state:!0},_events:{state:!0},_failed:{state:!0},_form:{state:!0},_formError:{state:!0},_saving:{state:!0}}}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>{this._load()},eV)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer)}willUpdate(V){if(!V.has("config")&&!V.has("hass")&&!V.has("_month"))return;let r=`${this.config.calendar_entities.join(",")}|${s5(this._month)}`;this.hass&&r!==this._key&&(this._key=r,this._load())}_grid(){return B6(this._month.getFullYear(),this._month.getMonth())}async _load(){let V=this.config.calendar_entities;if(V.length===0){this._events=[];return}let r=this._grid(),o=r[0],n=new Date(r[r.length-1]);n.setDate(n.getDate()+1);let s=`start=${encodeURIComponent(o.toISOString())}&end=${encodeURIComponent(n.toISOString())}`,A=++this._request,p=[],c=await Promise.all(V.map(async f=>{try{return(await this.hass.callApi("GET",`calendars/${f}?${s}`)).map(O=>P6(f,O)).filter(O=>O!==null)}catch(Z){return console.warn(`home-panel: calendar ${f}`,Z),p.push(f),[]}}));A===this._request&&(this._events=c.flat(),this._failed=p)}_colour(V){let r=this.config.calendar_entities.indexOf(V);return Z0[(r<0?0:r)%Z0.length]??Z0[0]}_calendarName(V){let r=this.hass.states[V];return r?N(r):V}_writable(){return this.config.calendar_entities.filter(V=>{let r=this.hass.states[V]?.attributes.supported_features;return typeof r=="number"&&(r&rV)!==0})}_showMonth(V,r){let o=new Date(V,r,1);o.getTime()!==this._month.getTime()&&(this._month=o,this._events=void 0)}_shift(V){this._showMonth(this._month.getFullYear(),this._month.getMonth()+V)}_today(){let V=new Date;V.setHours(0,0,0,0),this._select(V)}_select(V){this._selected=V,this._showMonth(V.getFullYear(),V.getMonth())}_openForm(V){let r=this._writable(),o=E6(V,new Date);this._formError=void 0,this._form={calendar:r[0]??"",summary:"",allDay:!1,startDate:s5(V),startTime:o.start,endDate:s5(V),endTime:o.end,location:"",description:""}}_edit(V){if(!this._form)return;let r={...this._form,...V};V.startDate&&r.endDate<V.startDate&&(r.endDate=V.startDate),this._form=r}async _save(){if(!this._form||this._saving)return;let V=$6(this._form);if(!V.ok){this._formError=V.error;return}this._saving=!0,this._formError=void 0;try{await this.hass.callService("calendar","create_event",V.data,{entity_id:V.entityId});let[r=0,o=1,n=1]=this._form.startDate.split("-").map(Number);this._form=void 0,this._select(new Date(r,o-1,n)),await this._load()}catch(r){let o=r&&typeof r=="object"&&"message"in r?String(r.message):"";this._formError=o||"The calendar refused that event"}finally{this._saving=!1}}_touchStart(V){this._touchX=V.touches[0]?.clientX}_touchEnd(V){let r=this._touchX,o=V.changedTouches[0]?.clientX;this._touchX=void 0,!(r===void 0||o===void 0)&&Math.abs(o-r)>=tV&&this._shift(o<r?1:-1)}_setup(){return d`<section class="panel empty-card">
      <p class="row"><span class="cyan">${h(K2,26)}</span><b>Connect your iCloud calendar</b></p>
      <ol>
        <li>Create an app-specific password at account.apple.com → Sign-In and Security → App-Specific Passwords.</li>
        <li>In Home Assistant go to Settings → Devices & services → Add integration → <b>CalDAV</b>.</li>
        <li>Use the URL <b>https://caldav.icloud.com</b>, your Apple ID and the app-specific password.</li>
        <li>Open Home Panel's settings (Configure → Entities) and pick the calendars to show.</li>
      </ol>
    </section>`}_time(V,r){let o=this.hass.config.time_zone;if(V.allDay)return"All day";let n=K1(V.start,r),s=K1(new Date(V.end.getTime()-1),r);return n&&s?`${j(V.start,o)} \u2013 ${j(V.end,o)}`:n?`From ${j(V.start,o)}`:s?`Until ${j(V.end,o)}`:"All day"}_cell(V,r){let o=this.hass.config.time_zone,n=V.getMonth()!==this._month.getMonth(),s=K1(V,this.now),A=K1(V,this._selected),p=r.length-R6,c=V.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"});return d`<button
      class="cell ${n?"outside":""} ${s?"today":""} ${A?"selected":""}"
      aria-label="${c}, ${r.length} ${r.length===1?"event":"events"}"
      aria-pressed=${A?"true":"false"}
      @click=${()=>this._select(V)}
      @dblclick=${()=>this._writable().length&&this._openForm(V)}
    >
      <span class="date">${V.getDate()}</span>
      <span class="pills">
        ${r.slice(0,R6).map(f=>d`<span class="pill ${f.allDay?"allday":""}" style="--c:${this._colour(f.calendar)}">
            ${f.allDay||!K1(f.start,V)?u:d`<span class="pill-time">${j(f.start,o)}</span>`}
            <span class="ellipsis">${f.summary}</span>
          </span>`)}
        ${p>0?d`<span class="more">+${p} more</span>`:u}
      </span>
    </button>`}_dayPanel(V){let r=this._writable(),o=s=>!s.allDay&&s.end<this.now,n=K1(this._selected,this.now)?"Today":this._selected.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"});return d`<section class="panel card day-panel">
      <div class="row">
        <h3 class="heading">${n}</h3>
        <span class="spacer"></span>
        ${r.length?d`<button class="btn round" aria-label="Add an event on this day" @click=${()=>this._openForm(this._selected)}>
              ${h(R1,20)}
            </button>`:u}
      </div>
      ${this._events?V.length===0?d`<p class="empty">Nothing planned.</p>`:d`<div class="list">
              ${V.map(s=>d`<div class="event ${o(s)?"past":""}" style="--c:${this._colour(s.calendar)}">
                  <span class="time small">${this._time(s,this._selected)}</span>
                  <div class="grow">
                    <p class="title">${s.summary}</p>
                    ${s.location?d`<p class="muted tiny where">${h(U4,13)} <span>${s.location}</span></p>`:u}
                    ${this.config.calendar_entities.length>1?d`<p class="tiny" style="color:var(--c)">${this._calendarName(s.calendar)}</p>`:u}
                  </div>
                </div>`)}
            </div>`:d`<p class="empty">Loading…</p>`}
    </section>`}_dialog(V){let r=this._writable(),o=s=>s.target.value,n=()=>{this._form=void 0};return d`<div class="backdrop" @click=${s=>s.target===s.currentTarget&&n()}>
      <form
        class="panel dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="new-event"
        @submit=${s=>{s.preventDefault(),this._save()}}
        @keydown=${s=>s.key==="Escape"&&n()}
      >
        <div class="row">
          <h2 class="heading" id="new-event">New event</h2>
          <span class="spacer"></span>
          <button type="button" class="btn round" aria-label="Close" @click=${n}>${h(b4,18)}</button>
        </div>
        <label class="field">
          <span class="label">Title</span>
          <input type="text" autofocus .value=${V.summary} @input=${s=>this._edit({summary:o(s)})} />
        </label>
        ${r.length>1?d`<label class="field">
              <span class="label">Calendar</span>
              <select @change=${s=>this._edit({calendar:o(s)})}>
                ${r.map(s=>d`<option value=${s} ?selected=${s===V.calendar}>${this._calendarName(s)}</option>`)}
              </select>
            </label>`:u}
        <label class="toggle">
          <input type="checkbox" .checked=${V.allDay} @change=${s=>this._edit({allDay:s.target.checked})} />
          <span>All day</span>
        </label>
        <div class="pair">
          <label class="field">
            <span class="label">Starts</span>
            <input type="date" .value=${V.startDate} @change=${s=>this._edit({startDate:o(s)})} />
          </label>
          ${V.allDay?u:d`<label class="field">
                <span class="label">At</span>
                <input type="time" step="300" .value=${V.startTime} @change=${s=>this._edit({startTime:o(s)})} />
              </label>`}
        </div>
        <div class="pair">
          <label class="field">
            <span class="label">Ends</span>
            <input type="date" .value=${V.endDate} min=${V.startDate} @change=${s=>this._edit({endDate:o(s)})} />
          </label>
          ${V.allDay?u:d`<label class="field">
                <span class="label">At</span>
                <input type="time" step="300" .value=${V.endTime} @change=${s=>this._edit({endTime:o(s)})} />
              </label>`}
        </div>
        <label class="field">
          <span class="label">Location</span>
          <input type="text" .value=${V.location} @input=${s=>this._edit({location:o(s)})} />
        </label>
        <label class="field">
          <span class="label">Notes</span>
          <textarea rows="3" .value=${V.description} @input=${s=>this._edit({description:o(s)})}></textarea>
        </label>
        ${this._formError?d`<p class="small red">${this._formError}</p>`:u}
        <div class="row">
          <span class="spacer"></span>
          <button type="button" class="btn" @click=${n}>Cancel</button>
          <button type="submit" class="btn on" ?disabled=${this._saving}>${this._saving?"Saving\u2026":"Add event"}</button>
        </div>
      </form>
    </div>`}render(){if(this.config.calendar_entities.length===0)return this._setup();let V=this.hass.config.time_zone,r=this._grid(),o=this._events?T6(this._events,r[0],r.length,V):[],n=new Map(o.map(c=>[c.key,c.events])),s=c=>n.get(V3(c,V))??[],A=this._month.toLocaleDateString("en-GB",{month:"long",year:"numeric"}),p=this._writable();return d`
      <section class="panel card header">
        <div class="row">
          <span class="cyan">${h(K2,26)}</span>
          <h2 class="heading month">${A}</h2>
          <div class="nav">
            <button class="btn round" aria-label="Previous month" @click=${()=>this._shift(-1)}>${h(S4,20)}</button>
            <button class="btn" @click=${()=>this._today()}>Today</button>
            <button class="btn round" aria-label="Next month" @click=${()=>this._shift(1)}>${h(N5,20)}</button>
          </div>
          <span class="spacer"></span>
          ${this.config.calendar_entities.map(c=>d`<span class="chip" style="color:${this._colour(c)};border-color:${this._colour(c)}">${this._calendarName(c)}</span>`)}
          ${p.length?d`<button class="btn on" @click=${()=>this._openForm(this._selected)}>${h(R1,18)} Add event</button>`:u}
        </div>
        ${this._failed.length?d`<p class="small amber">Couldn't load ${this._failed.map(c=>this._calendarName(c)).join(", ")}.</p>`:u}
      </section>
      <div class="layout">
        <section
          class="panel month-card ${this._events?"":"loading"}"
          @touchstart=${c=>this._touchStart(c)}
          @touchend=${c=>this._touchEnd(c)}
        >
          <div class="weekdays">${LV.map(c=>d`<span class="label">${c}</span>`)}</div>
          <div class="cells">${r.map(c=>this._cell(c,s(c)))}</div>
        </section>
        ${this._dayPanel(s(this._selected))}
      </div>
      ${this._form?this._dialog(this._form):u}
    `}static{this.styles=[W,q,D`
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
    `]}};U("hp-calendar-view",g0);var iV=new Set(["cleaning","paused","returning","docked","idle","error"]),aV={cleaning:"Cleaning",paused:"Paused",returning:"Heading home",docked:"On the dock",idle:"Stopped",error:"Needs help",offline:"Offline"};function F6(a){return aV[a]}function oV(a){return R(a)?iV.has(a.state)?a.state:"idle":"offline"}function MV(a,e){let V=b2(N(a),e);return V.replace(/^clean\s+/i,"").trim()||V}function S0(a){return a?.state==="on"}function y2(a,e,V){return a.find(r=>k(r.entity_id)===e&&r.entity_id.endsWith(V))}function nV(a,e){let V=a.entities[e.entity_id]?.device_id,r=V?p1(a,V):[],o=V?A1(a,V):N(e),n=b(e,"error_text"),s=b(e,"error_code"),A=r.find(Z=>k(Z.entity_id)==="sensor"&&b(Z,"device_class")==="battery"),p=b(e,"battery_level")??(R(A)?Number(A.state):void 0),c=y2(r,"sensor","_wifi_signal")??y2(r,"sensor","_rssi"),f=r.filter(Z=>k(Z.entity_id)==="button"&&/_clean_/.test(Z.entity_id)).map(Z=>({name:MV(Z,o),button:Z.entity_id})).sort((Z,O)=>Z.name.localeCompare(O.name));return{entity:e,name:o,activity:oV(e),battery:Number.isFinite(p)?p:void 0,charging:b(e,"is_charging")??S0(y2(r,"binary_sensor","_charging")),emptyingBin:b(e,"is_evacuating")??S0(y2(r,"binary_sensor","_emptying_bin")),error:s&&n&&n!=="No error"?n:void 0,warning:S0(y2(r,"binary_sensor","_warning")),fanSpeed:b(e,"fan_speed"),fanSpeeds:b(e,"fan_speed_list")??[],cleanMode:y2(r,"select","_clean_mode"),rooms:f,floorPlan:r.find(Z=>k(Z.entity_id)==="image"),wifi:R(c)?Number(c.state):void 0}}function D6(a){return Object.values(a.states).filter(e=>e!==void 0&&k(e.entity_id)==="vacuum").sort((e,V)=>e.entity_id.localeCompare(V.entity_id)).map(e=>nV(a,e))}function N6(a){return a>=-55?"Strong":a>=-67?"Good":a>=-75?"Fair":"Weak"}var sV={eco:"Eco",normal:"Normal",max:"Max"};function dV(a){return sV[a]??a.charAt(0).toUpperCase()+a.slice(1)}var _0=class extends E{static{this.properties={hass:{attribute:!1},_sent:{state:!0}}}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._sentTimer)}_vacuum(e,V,r={}){this.hass.callService("vacuum",V,r,{entity_id:e.entity.entity_id})}_room(e){this.hass.callService("button","press",{},{entity_id:e}),this._sent=e,window.clearTimeout(this._sentTimer),this._sentTimer=window.setTimeout(()=>{this._sent=void 0},4e3)}_controls(e){let V=e.activity!=="offline",r=e.activity==="cleaning"||e.activity==="returning",o=e.activity==="paused";return d`<div class="controls">
      ${r?d`<button class="btn warm" @click=${()=>this._vacuum(e,"pause")}>${h(U1,20)} Pause</button>`:d`<button class="btn on" ?disabled=${!V} @click=${()=>this._vacuum(e,"start")}>
            ${h(s1,20)} ${o?"Resume":"Clean everywhere"}
          </button>`}
      ${r||o?d`<button class="btn" @click=${()=>this._vacuum(e,"stop")}>${h(F1,20)} Stop</button>`:u}
      <button
        class="btn"
        ?disabled=${!V||e.activity==="docked"||e.activity==="returning"}
        @click=${()=>this._vacuum(e,"return_to_base")}
      >
        ${h($4,20)} Dock
      </button>
      <button class="btn" ?disabled=${!V} @click=${()=>this._vacuum(e,"locate")}>
        ${h(G4,20)} Find
      </button>
    </div>`}_settings(e){let V=e.activity!=="offline",r=e.cleanMode,o=r?b(r,"options")??[]:[];return d`
      ${e.fanSpeeds.length?d`<div class="setting">
            <p class="label">Suction</p>
            <div class="chips">
              ${e.fanSpeeds.map(n=>d`<button
                  class="chip ${n===e.fanSpeed?"on":""}"
                  aria-pressed=${n===e.fanSpeed?"true":"false"}
                  ?disabled=${!V}
                  @click=${()=>this._vacuum(e,"set_fan_speed",{fan_speed:n})}
                >
                  ${dV(n)}
                </button>`)}
            </div>
          </div>`:u}
      ${r&&o.length?d`<div class="setting">
            <p class="label">Room cleans</p>
            <div class="chips">
              ${o.map(n=>d`<button
                  class="chip ${n===r.state?"on":""}"
                  aria-pressed=${n===r.state?"true":"false"}
                  ?disabled=${!R(r)}
                  @click=${()=>{this.hass.callService("select","select_option",{option:n},{entity_id:r.entity_id})}}
                >
                  ${n==="Matrix"?"Matrix (two passes)":n==="Normal"?"Single pass":n}
                </button>`)}
            </div>
          </div>`:u}
    `}_status(e){let V=e.battery,r=V!==void 0&&V<=20;return d`<section class="panel card main ${e.activity}">
      <div class="row">
        <h2 class="heading">${e.name}</h2>
        <span class="spacer"></span>
        <button class="btn round" aria-label="More options" @click=${()=>i1(this,e.entity.entity_id)}>
          ${h(O1,18)}
        </button>
      </div>
      <div class="hero">
        <span class="robot">${h(X2,64)}</span>
        <div>
          <p class="display state">${F6(e.activity)}</p>
          <p class="muted small">
            ${e.emptyingBin?"Emptying its bin":e.charging?"Charging":e.activity==="docked"?"Ready to go":""}
          </p>
        </div>
      </div>
      ${e.error?d`<p class="chip bad alert">${h(Q2,16)} ${e.error}</p>`:e.warning?d`<p class="chip warm alert">${h(Q2,16)} Check the vacuum in the Shark app</p>`:u}
      <div class="facts">
        <div class="tile">
          <p class="label">${h(e.charging?h4:x2,14)} Battery</p>
          <p class="stat">${V!==void 0?`${V}%`:"\u2013"}</p>
          ${V!==void 0?d`<div class="meter ${r?"bad":""}"><div style="width:${Math.max(0,Math.min(100,V))}%"></div></div>`:u}
        </div>
        <div class="tile">
          <p class="label">${h(Z9,14)} Wi-Fi</p>
          <p class="stat">${e.wifi!==void 0?N6(e.wifi):"\u2013"}</p>
          ${e.wifi!==void 0?d`<p class="muted tiny">${e.wifi} dBm</p>`:u}
        </div>
        <div class="tile">
          <p class="label">${h(i9,14)} Bin</p>
          <p class="stat">${e.emptyingBin?"Emptying":"OK"}</p>
        </div>
      </div>
      ${this._controls(e)} ${this._settings(e)}
    </section>`}_rooms(e){let V=e.activity!=="offline";return d`<section class="panel card">
      <div class="row"><h2 class="heading">Rooms</h2></div>
      ${e.rooms.length===0?d`<p class="empty">No rooms yet. Draw them on the map in the SharkClean app.</p>`:d`<div class="rooms">
            ${e.rooms.map(r=>d`<button class="room" ?disabled=${!V} @click=${()=>this._room(r.button)}>
                <b>${r.name}</b>
                <span class="muted tiny">${this._sent===r.button?"Sent":"Tap to clean"}</span>
              </button>`)}
          </div>`}
      ${e.rooms.length===1?d`<p class="muted tiny">The map is one big room. Split it in the SharkClean app to clean rooms on their own.</p>`:u}
    </section>`}_plan(e){let V=e.floorPlan,r=V?b(V,"entity_picture"):void 0;return!V||!r||!R(V)?u:d`<section class="panel card">
      <div class="row"><h2 class="heading">Floor plan</h2></div>
      <button class="plan" aria-label="Open the floor plan" @click=${()=>i1(this,V.entity_id)}>
        <img src=${this.hass.hassUrl(r)} alt=${`${e.name} floor plan`} />
      </button>
    </section>`}render(){let e=D6(this.hass);return e.length===0?d`<section class="panel card empty-card">
        ${h(X2,40)}
        <p>No robot vacuums yet.</p>
        <p class="muted small">Add your vacuum's integration to Home Assistant and it will show up here.</p>
      </section>`:d`${e.map(V=>d`<div class="columns">
        ${this._status(V)}
        <div class="stack">${this._rooms(V)} ${this._plan(V)}</div>
      </div>`)}`}static{this.styles=[W,q,D`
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
    `]}};U("hp-cleaning-view",_0);function I6(a){let e=[];for(let V of a){let r=Number.parseFloat(V.s);Number.isFinite(r)&&e.push({time:V.lu*1e3,value:r})}return e}function z6(a,e,V){let r=[...a].sort((A,p)=>A.time-p.time),o=[],n=0,s=null;for(let A=0;A<V;A+=1){let p=e+A*36e5,c=p+36e5;for(;n<r.length&&(r[n]?.time??1/0)<p;)s=r[n]?.value??s,n+=1;let f=[];for(;n<r.length&&(r[n]?.time??1/0)<c;){let Z=r[n]?.value;Z!==void 0&&f.push(Z),n+=1}f.length>0?(o.push(f.reduce((Z,O)=>Z+O,0)/f.length),s=f[f.length-1]??s):o.push(s)}return o}function W6(a,e=.5){let V=a.flat().filter(n=>n!==null);if(V.length===0)return null;let r=Math.floor(Math.min(...V)-e),o=Math.ceil(Math.max(...V)+e);return[r,o===r?r+1:o]}function b0(a,e,V,[r,o]){let n=a.length>1?e/(a.length-1):0,s="",A=!1;return a.forEach((p,c)=>{if(p===null){A=!1;return}let f=c*n,Z=V-(p-r)/(o-r)*V;s+=`${A?"L":"M"}${f.toFixed(1)},${Z.toFixed(1)} `,A=!0}),s.trim()}function U6(a,e,V){if(!a)return"";let r=a.slice(1,a.indexOf(","));return`${a} L${e},${V} L${r},${V} Z`}function e3(a){for(let e=a.length-1;e>=0;e-=1){let V=a[e];if(V!=null)return V}return null}function G6(a){let e=Math.max(0,...a.map(r=>r.length)),V=[];for(let r=0;r<e;r+=1){let o=a.map(n=>n[r]).filter(n=>n!=null);V.push(o.length?o.reduce((n,s)=>n+s,0)/o.length:null)}return V}function y0([a,e],V=5){let r=e-a,o=[1,2,5,10,20].find(A=>r/A<=V)??50,n=Math.ceil(a/o)*o,s=[];for(let A=n;A<=e+1e-9;A+=o)s.push(A);return s}function Q6(a,e){return e<=1?0:Math.min(e-1,Math.max(0,Math.round(a*(e-1))))}function O0(a){let e=a.filter(V=>V!==null);return e.length?[Math.min(...e),Math.max(...e)]:null}var lV=10*6e4,K6=["#ffb547","#38e1ff","#b78cff","#3df5a0","#ff7eb6","#f4f1a6"],AV="#f2f7ff",pV="#7dd3fc",d5=600,l5=200,mV=[{hours:24,label:"24h"},{hours:72,label:"3 days"},{hours:168,label:"7 days"}],j1=a=>a==null?"\u2013":`${a.toFixed(1)}\xB0`,w0=class extends E{constructor(){super();this._key="";this.lines=[],this.outdoor=null,this.ranges=!1,this._lines=[],this._start=0,this._hours=24,this._error=!1,this._hidden=new Set,this._cursor=null}static{this.properties={hass:{attribute:!1},lines:{attribute:!1},outdoor:{attribute:!1},ranges:{type:Boolean},_lines:{state:!0},_start:{state:!0},_hours:{state:!0},_error:{state:!0},_hidden:{state:!0},_cursor:{state:!0}}}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>{this._load()},lV)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer)}willUpdate(V){if(!V.has("lines")&&!V.has("outdoor")&&!V.has("hass"))return;let r=[...this.lines.map(o=>o.entityId),this.outdoor].join(",");this.hass&&r!==this._key&&(this._key=r,this._load())}async _load(){let V=this.hass;if(!V)return;let r=this.lines.map(A=>A.entityId).filter(Boolean);if(this.outdoor&&r.push(this.outdoor),r.length===0)return;let o=this._hours,n=new Date;n.setMinutes(0,0,0),n.setHours(n.getHours()+1);let s=new Date(n.getTime()-o*36e5);try{let A=await V.callWS({type:"history/history_during_period",start_time:s.toISOString(),end_time:new Date().toISOString(),entity_ids:r,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});if(o!==this._hours)return;let p=Z=>z6(I6(A[Z]??[]),s.getTime(),o),c=this.lines.map((Z,O)=>({id:Z.entityId,name:Z.name,colour:K6[O%K6.length]??"#38e1ff",series:p(Z.entityId),kind:"room"})),f=[];c.length>1&&f.push({id:"inside",name:"Inside",colour:AV,series:G6(c.map(Z=>Z.series)),kind:"inside"}),this.outdoor&&f.push({id:"outside",name:"Outside",colour:pV,series:p(this.outdoor),kind:"outside"}),this._lines=[...f,...c],this._start=s.getTime(),this._error=!1}catch(A){this._error=!0,console.warn("home-panel: history",A)}}_setRange(V){V!==this._hours&&(this._hours=V,this._cursor=null,this._load())}_toggle(V){let r=new Set(this._hidden);r.has(V)?r.delete(V):r.add(V),this._hidden=r}_track(V){let r=V.currentTarget.getBoundingClientRect();r.width<=0||(this._cursor=Q6((V.clientX-r.left)/r.width,this._hours))}_time(V,r){let o=this.hass?.config.time_zone,n=new Date(this._start+V*36e5),s=n.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:o});return r?`${n.toLocaleDateString("en-GB",{weekday:"short",timeZone:o})} ${s}`:s}_axis(){if(!this._start)return[];let V=this._hours,r=V<=24?6:V<=72?12:24,o=[];for(let n=0;n<V-r/2;n+=r)o.push({at:n/(V-1),label:this._time(n,V>24)});return o}_summary(){let V=this._lines.find(f=>f.kind==="inside")??this._lines.find(f=>f.kind==="room"),r=this._lines.find(f=>f.kind==="outside"),o=V?e3(V.series):null,n=r?e3(r.series):null,s=V?O0(V.series):null,A=r?O0(r.series):null,p=this._hours<=24?"past 24h":`past ${this._hours/24} days`,c=[];if(o!==null&&c.push(["Inside now",j1(o),s?`${j1(s[0])} \u2013 ${j1(s[1])} ${p}`:""]),n!==null&&c.push(["Outside now",j1(n),A?`${j1(A[0])} \u2013 ${j1(A[1])} ${p}`:""]),o!==null&&n!==null){let f=o-n;c.push(["Difference",`${Math.abs(f).toFixed(1)}\xB0`,f>=0?"warmer inside":"cooler inside"])}return c.length?d`<div class="tiles">
      ${c.map(([f,Z,O])=>d`<div class="tile">
          <span class="label">${f}</span>
          <b>${Z}</b>
          <span class="note">${O}</span>
        </div>`)}
    </div>`:u}render(){if(this._error)return d`<p class="empty">Temperature history is unavailable.</p>`;let V=this._lines.filter(p=>!this._hidden.has(p.id)),r=W6(V.map(p=>p.series),.5),o=this._cursor,n=this._hours,s=p=>n>1?p/(n-1)*100:0,A=p=>r?(1-(p-r[0])/(r[1]-r[0]))*100:0;return d`
      ${this.ranges?d`<div class="ranges" role="group" aria-label="Time range">
            ${mV.map(p=>d`<button
                class=${p.hours===this._hours?"on":""}
                aria-pressed=${p.hours===this._hours?"true":"false"}
                @click=${()=>this._setRange(p.hours)}
              >
                ${p.label}
              </button>`)}
          </div>`:u}
      ${this._summary()}
      <div class="legend">
        ${this._lines.map(p=>{let c=this._hidden.has(p.id);return d`<button
            class="key ${p.kind} ${c?"off":""}"
            aria-pressed=${c?"false":"true"}
            title=${c?`Show ${p.name}`:`Hide ${p.name}`}
            @click=${()=>this._toggle(p.id)}
          >
            <i style="--c:${p.colour}"></i>${p.name}
            <b>${j1(e3(p.series))}</b>
          </button>`})}
      </div>
      ${r?d`<div class="plot">
            <div class="yaxis">
              ${y0(r).map(p=>d`<span style="top:${A(p)}%">${p}°</span>`)}
            </div>
            <div
              class="area"
              @pointermove=${p=>this._track(p)}
              @pointerdown=${p=>this._track(p)}
              @pointerleave=${p=>{p.pointerType==="mouse"&&(this._cursor=null)}}
            >
              <svg viewBox="0 0 ${d5} ${l5}" preserveAspectRatio="none" role="img" aria-label="Temperatures">
                <g class="grid">
                  ${y0(r).map(p=>i2`<path d="M0 ${A(p)/100*l5}H${d5}"></path>`)}
                </g>
                ${V.filter(p=>p.kind==="outside").map(p=>i2`<path d=${U6(b0(p.series,d5,l5,r),d5,l5)} class="outside-fill"></path>`)}
                ${[...V].reverse().map(p=>i2`<path
                    d=${b0(p.series,d5,l5,r)}
                    fill="none"
                    stroke=${p.colour}
                    class=${p.kind}
                    vector-effect="non-scaling-stroke"
                  ></path>`)}
              </svg>
              ${o!==null?d`<div class="cursor" style="left:${s(o)}%"></div>
                    ${V.map(p=>{let c=p.series[o];return c==null?u:d`<span class="dot" style="left:${s(o)}%;top:${A(c)}%;--c:${p.colour}"></span>`})}
                    <div class="tip ${s(o)>60?"left":""}" style="left:${s(o)}%">
                      <p class="when">${this._time(o,n>24)}</p>
                      ${V.map(p=>d`<p>
                          <i class=${p.kind} style="--c:${p.colour}"></i><span>${p.name}</span
                          ><b>${j1(p.series[o])}</b>
                        </p>`)}
                    </div>`:u}
            </div>
          </div>
          <div class="hours">
            ${this._axis().map(p=>d`<span style="left:${p.at*100}%">${p.label}</span>`)}
            <span class="now">Now</span>
          </div>`:d`<p class="empty">Waiting for temperature readings…</p>`}
    `}static{this.styles=[W,D`
      :host {
        display: block;
      }
      .ranges {
        display: inline-flex;
        gap: 4px;
        padding: 3px;
        margin-bottom: 10px;
        border-radius: 999px;
        border: 1px solid rgba(56, 225, 255, 0.2);
      }
      .ranges button {
        border: 0;
        border-radius: 999px;
        padding: 5px 12px;
        background: none;
        color: var(--hp-muted);
        font: inherit;
        font-size: 12px;
        cursor: pointer;
      }
      .ranges button.on {
        background: rgba(56, 225, 255, 0.15);
        color: #e6f7ff;
      }
      .tiles {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
        gap: 8px;
        margin-bottom: 10px;
      }
      .tile {
        display: flex;
        flex-direction: column;
        gap: 2px;
        padding: 8px 10px;
        border-radius: 10px;
        background: rgba(56, 225, 255, 0.05);
        border: 1px solid rgba(56, 225, 255, 0.12);
      }
      .tile .label {
        font-size: 10px;
        letter-spacing: 1px;
        text-transform: uppercase;
        color: var(--hp-muted);
      }
      .tile b {
        font-size: 20px;
      }
      .tile .note {
        font-size: 11px;
        color: var(--hp-muted);
      }
      .legend {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 8px;
      }
      .key {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 10px;
        border-radius: 999px;
        border: 1px solid rgba(56, 225, 255, 0.18);
        background: rgba(56, 225, 255, 0.04);
        color: inherit;
        font: inherit;
        font-size: 12px;
        cursor: pointer;
      }
      .key b {
        font-weight: 600;
      }
      .key.off {
        opacity: 0.4;
      }
      .key.off b {
        display: none;
      }
      i {
        display: inline-block;
        flex: none;
        width: 14px;
        height: 3px;
        border-radius: 2px;
        background: var(--c);
      }
      .key.outside i,
      i.outside {
        background: repeating-linear-gradient(90deg, var(--c) 0 4px, transparent 4px 7px);
      }
      .plot {
        display: grid;
        grid-template-columns: 34px 1fr;
      }
      .yaxis {
        position: relative;
        font-size: 10px;
        color: var(--hp-muted);
      }
      .yaxis span {
        position: absolute;
        right: 6px;
        transform: translateY(-50%);
      }
      .area {
        position: relative;
        height: 200px;
        touch-action: pan-y;
        cursor: crosshair;
      }
      svg {
        display: block;
        width: 100%;
        height: 100%;
      }
      .grid path {
        stroke: rgba(56, 225, 255, 0.08);
      }
      path.room {
        stroke-width: 1.6;
        opacity: 0.85;
      }
      path.inside {
        stroke-width: 3;
        filter: drop-shadow(0 0 4px rgba(242, 247, 255, 0.6));
      }
      path.outside {
        stroke-width: 2.4;
        stroke-dasharray: 6 4;
      }
      .outside-fill {
        fill: rgba(125, 211, 252, 0.08);
      }
      .cursor {
        position: absolute;
        top: 0;
        bottom: 0;
        width: 1px;
        background: rgba(230, 247, 255, 0.4);
        pointer-events: none;
      }
      .dot {
        position: absolute;
        width: 8px;
        height: 8px;
        margin: -4px 0 0 -4px;
        border-radius: 50%;
        background: var(--c);
        box-shadow: 0 0 6px var(--c);
        pointer-events: none;
      }
      .tip {
        position: absolute;
        top: 4px;
        margin-left: 10px;
        min-width: 150px;
        padding: 8px 10px;
        border-radius: 10px;
        background: rgba(6, 16, 26, 0.94);
        border: 1px solid rgba(56, 225, 255, 0.3);
        font-size: 12px;
        pointer-events: none;
        z-index: 1;
      }
      .tip.left {
        transform: translateX(calc(-100% - 20px));
      }
      .tip p {
        display: flex;
        align-items: center;
        gap: 6px;
        margin: 2px 0;
      }
      .tip p span {
        flex: 1;
        color: var(--hp-muted);
      }
      .tip .when {
        font-weight: 600;
        margin-bottom: 4px;
      }
      .hours {
        position: relative;
        height: 16px;
        margin: 4px 0 0 34px;
        font-size: 10px;
        color: var(--hp-muted);
      }
      .hours span {
        position: absolute;
        white-space: nowrap;
      }
      .hours span:not(:first-child):not(.now) {
        transform: translateX(-50%);
      }
      .hours .now {
        right: 0;
      }
      .empty {
        color: var(--hp-muted);
        font-size: 13px;
      }
    `]}};U("hp-temperature-chart",w0);function L3(a){if(!a)return null;let e=Number.parseFloat(a.state);return Number.isFinite(e)?e:null}function t3(a){return Array.isArray(a.attributes.entity_id)}function A5(a,e){let V=a.entities[e];return V?V.area_id?V.area_id:V.device_id?a.devices[V.device_id]?.area_id??null:null:null}function r3(a){let e=new Map;for(let r of Object.keys(a.states)){if(!r.startsWith("light."))continue;let o=a.entities[r];if(!o||o.hidden||o.entity_category)continue;let n=A5(a,r);n&&e.set(n,[...e.get(n)??[],r])}let V=[];for(let r of Object.values(a.areas)){if(!r)continue;let o=(e.get(r.area_id)??[]).sort(),n=r.temperature_entity_id?L3(a.states[r.temperature_entity_id]):null,s=r.humidity_entity_id?L3(a.states[r.humidity_entity_id]):null;if(o.length===0&&r.temperature_entity_id==null)continue;let A=r.floor_id?a.floors[r.floor_id]:void 0,p=o.filter(c=>{let f=a.states[c];return f?.state==="on"&&!t3(f)}).length;V.push({id:r.area_id,name:r.name,floor:A?.name??null,floorLevel:A?.level??Number.MAX_SAFE_INTEGER,temperature:n,humidity:s,lights:o,lightsOn:p})}return V.sort((r,o)=>r.floorLevel-o.floorLevel||r.name.localeCompare(o.name))}function k0(a){return Object.values(a.states).filter(e=>e!==void 0&&e.entity_id.startsWith("light.")&&e.state==="on"&&!t3(e)).length}function P0(a,e){return e.lights.some(V=>a.states[V]?.state==="on")}function O2(a){let e=a.filter(V=>V!==null);return e.length===0?null:e.reduce((V,r)=>V+r,0)/e.length}function w2(a){if(!a)return!1;if(a.entity_id.startsWith("climate.")){if(a.state==="off"||a.state==="unavailable")return!1;let e=a.attributes.hvac_action;return typeof e=="string"?e==="heating":a.state==="heat"}return a.state==="on"}function j6(a,e,V){if(!e)return"failed";let r=a.target===void 0||Math.abs(Number(e.attributes.temperature)-a.target)<.01,o=a.mode===void 0||e.state===a.mode;return r&&o?"done":V-a.since>9e4?"failed":"waiting"}function q6(a,e,V,r){return Math.min(r,Math.max(V,Math.round((a+e)*10)/10))}var cV=900;function uV(a){return a===null?{label:"No sensor",tone:""}:a<16?{label:"Cold",tone:"cold"}:a<18?{label:"Chilly",tone:"cold"}:a<23?{label:"Comfortable",tone:"good"}:a<25?{label:"Warm",tone:"warm"}:{label:"Hot",tone:"hot"}}function vV(a){return a===null?"":a<35?"Dry":a>60?"Humid":"Good"}var T0=class extends E{constructor(){super();this._sendTimers=new Map;this._failedTimers=new Map;this.now=new Date,this._pending={},this._failed=new Set}static{this.properties={hass:{attribute:!1},config:{attribute:!1},now:{attribute:!1},_pending:{state:!0},_failed:{state:!0}}}disconnectedCallback(){super.disconnectedCallback();for(let V of this._sendTimers.values())window.clearTimeout(V);for(let V of this._failedTimers.values())window.clearTimeout(V)}willUpdate(V){if(!V.has("hass")&&!V.has("now"))return;let r=Date.now(),o;for(let[n,s]of Object.entries(this._pending)){if(this._sendTimers.has(n))continue;let A=j6(s,this.hass.states[n],r);A!=="waiting"&&(o??={...this._pending},delete o[n],A==="failed"&&this._markFailed(n))}o&&(this._pending=o)}_markFailed(V){this._failed=new Set(this._failed).add(V),window.clearTimeout(this._failedTimers.get(V)),this._failedTimers.set(V,window.setTimeout(()=>{let r=new Set(this._failed);r.delete(V),this._failed=r},15e3))}_remember(V,r){let o=new Set(this._failed);o.delete(V),this._failed=o,this._pending={...this._pending,[V]:{...this._pending[V],...r,since:Date.now()}}}_shownTarget(V){return this._pending[V.entity_id]?.target??b(V,"temperature")}_heaters(){let V=new Set(this.config.heater_entities);for(let r of Object.keys(this.hass.states))k(r)==="climate"&&V.add(r);return[...V].map(r=>this.hass.states[r]).filter(r=>r!==void 0)}_setTarget(V,r){let o=this._shownTarget(V);if(o===void 0)return;let n=V.entity_id,s=b(V,"min_temp")??5,A=b(V,"max_temp")??35,p=q6(o,r,s,A);this._remember(n,{target:p}),window.clearTimeout(this._sendTimers.get(n)),this._sendTimers.set(n,window.setTimeout(()=>{this._sendTimers.delete(n),this._pending={...this._pending,[n]:{...this._pending[n],target:p,since:Date.now()}},this.hass.callService("climate","set_temperature",{temperature:p},{entity_id:n}).catch(()=>this._giveUp(n))},cV))}_giveUp(V){let r={...this._pending};delete r[V],this._pending=r,this._markFailed(V)}_togglePower(V){if(k(V.entity_id)!=="climate"){this.hass.callService("homeassistant","toggle",{},{entity_id:V.entity_id});return}let r=b(V,"hvac_modes")??[],n=(this._pending[V.entity_id]?.mode??V.state)==="off"?r.find(s=>s==="heat")??r.find(s=>s!=="off"):"off";n&&(this._remember(V.entity_id,{mode:n}),this.hass.callService("climate","set_hvac_mode",{hvac_mode:n},{entity_id:V.entity_id}).catch(()=>this._giveUp(V.entity_id)))}_autoOff(V){let r=this.hass.entities[V.entity_id]?.device_id;if(!r)return null;let o=p1(this.hass,r),n=o.find(p=>p.entity_id.endsWith("_auto_off_at"));if(R(n)){let p=new Date(n.state);if(Number.isFinite(p.getTime())&&p>this.now)return`Turns off at ${j(p,this.hass.config.time_zone)}`}let s=o.find(p=>p.entity_id.endsWith("_auto_off_enabled")),A=o.find(p=>p.entity_id.endsWith("_turn_off_in"));return s?.state==="on"&&R(A)?`Auto-off after ${A.state} min`:null}_summary(V,r){let o=O2(V.map(p=>p.temperature)),n=O2(V.map(p=>p.humidity)),s=this.config.outdoor_temperature_entity?L3(this.hass.states[this.config.outdoor_temperature_entity]):null,A=r.filter(w2);return d`<section class="panel card">
      <h2 class="heading">Climate</h2>
      <div class="facts">
        <div class="tile"><p class="label">Indoors</p><p class="big cyan">${Q1(o)}</p></div>
        <div class="tile"><p class="label">Outside</p><p class="big">${Q1(s)}</p></div>
        <div class="tile">
          <p class="label">Humidity</p>
          <p class="big">${n===null?"\u2013":`${Math.round(n)}%`}</p>
          <p class="muted tiny">${vV(n)}</p>
        </div>
        <div class="tile ${A.length?"hot-tile":""}">
          <p class="label">Heating</p>
          <p class="big ${A.length?"red":""}">${A.length?"On":"Off"}</p>
          <p class="muted tiny">${A.length?A.map(N).join(" \xB7 "):"All heaters idle"}</p>
        </div>
      </div>
    </section>`}_heater(V){let r=k(V.entity_id)==="climate",o=V.state==="unavailable",n=this._pending[V.entity_id],s=n?.mode??V.state,A=r?s!=="off"&&!o:V.state==="on",p=A&&w2(V),c=b(V,"current_temperature"),f=r?this._shownTarget(V):void 0,Z=this._failed.has(V.entity_id),O=b(V,"target_temp_step")??.5,S=r?null:this._autoOff(V);return d`<div class="heater ${p?"heating":A?"on":""}">
      <div class="row">
        <span class="flame">${h(j3,26)}</span>
        <div class="grow">
          <p class="hname">${N(V)}</p>
          <p class="muted tiny">
            ${o?"Offline":p?"Heating":A?"On \xB7 idle":"Off"}${c!==void 0?` \xB7 room ${c}\xB0`:""}
          </p>
        </div>
        <button class="btn round" aria-label="More options" @click=${()=>i1(this,V.entity_id)}>
          ${h(O1,18)}
        </button>
        <button
          class="btn round ${A?"on":""}"
          ?disabled=${o}
          aria-pressed=${A?"true":"false"}
          aria-label=${`${N(V)} ${A?"off":"on"}`}
          @click=${()=>this._togglePower(V)}
        >
          ${h(Y2,20)}
        </button>
      </div>
      ${r&&f!==void 0?d`<div class="target">
            <button class="btn round" ?disabled=${!A} aria-label="Lower target" @click=${()=>this._setTarget(V,-O)}>
              ${h(z5,18)}
            </button>
            <div class="tvalue">
              <p class="label">Target</p>
              <p class="big ${A?"amber":"muted"}">${f}°</p>
            </div>
            <button class="btn round" ?disabled=${!A} aria-label="Raise target" @click=${()=>this._setTarget(V,O)}>
              ${h(R1,18)}
            </button>
          </div>`:u}
      ${n?d`<p class="small muted">Sending to the heater…</p>`:Z?d`<p class="small red">Didn't reach the heater. Showing what it reports.</p>`:u}
      ${S?d`<p class="small amber">${S}</p>`:u}
    </div>`}_rooms(V,r){let o=n=>r.find(s=>A5(this.hass,s.entity_id)===n&&w2(s));return d`<section class="panel card">
      <h2 class="heading">Rooms</h2>
      <div class="grid" style="--min: 170px">
        ${V.filter(n=>n.temperature!==null||n.humidity!==null).map(n=>{let s=uV(n.temperature),A=o(n.id);return d`<div class="tile rtile ${s.tone}">
              <div class="row">
                <b class="grow">${n.name}</b>
                ${A?d`<span class="red" title="Heating">${h(j3,16)}</span>`:u}
              </div>
              <p class="big">${h(U5,20)}${Q1(n.temperature)}</p>
              <p class="muted small">
                ${n.humidity!==null?d`${h(Q5,14)} ${Math.round(n.humidity)} % · `:u}<span class="tone">${s.label}</span>
              </p>
            </div>`})}
      </div>
    </section>`}render(){let V=r3(this.hass),r=this._heaters(),o=V.filter(n=>n.temperature!==null).map(n=>({entityId:this.hass.areas[n.id]?.temperature_entity_id??"",name:n.name}));return d`
      ${this._summary(V,r)}
      <div class="columns">
        <section class="panel card chart">
          <h2 class="heading">Temperatures</h2>
          <hp-temperature-chart
            ranges
            .hass=${this.hass}
            .lines=${o}
            .outdoor=${this.config.outdoor_temperature_entity}
          ></hp-temperature-chart>
        </section>
        <section class="panel card">
          <h2 class="heading">Heaters</h2>
          ${r.length?d`<div class="list">${r.map(n=>this._heater(n))}</div>`:d`<p class="empty">Choose heaters in the integration's settings.</p>`}
        </section>
      </div>
      ${this._rooms(V,r)}
    `}static{this.styles=[W,q,D`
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
    `]}};U("hp-climate-view",T0);function Y6(a){let e=new Map,V=n=>{let s=a.areas[n];if(!s)return;let A=e.get(n);return A||(A={id:n,name:s.name,bulbs:[]},e.set(n,A)),A};for(let n of Object.values(a.states)){if(!n)continue;let s=k(n.entity_id);if(s!=="light"&&s!=="select")continue;let A=a.entities[n.entity_id];if(!A||A.hidden||A.entity_category)continue;let p=A5(a,n.entity_id);if(!p)continue;if(s==="select"){if(n.entity_id.endsWith("_scene")){let f=V(p);f&&(f.scene=n)}continue}let c=V(p);c&&(t3(n)?c.group=n:c.bulbs.push(n))}let r=new Map;for(let n of e.values()){if(n.bulbs.length===0&&!n.group)continue;n.bulbs.sort((c,f)=>c.entity_id.localeCompare(f.entity_id));let s=a.areas[n.id]?.floor_id??null,A=s?a.floors[s]:void 0,p=r.get(s);p||(p={id:s,name:A?.name??"Other",level:A?.level??Number.MAX_SAFE_INTEGER,rooms:[]},r.set(s,p)),p.rooms.push(n)}let o=[...r.values()].sort((n,s)=>n.level-s.level);for(let n of o)n.rooms.sort((s,A)=>s.name.localeCompare(A.name));return o}function X6(a){if(a.state!=="on")return 0;let e=b(a,"brightness");return e===void 0?100:Math.round(e/255*100)}function J6(a){return(b(a,"supported_color_modes")??[]).some(V=>V!=="onoff")}function C8(a){let e=b(a,"rgb_color");return a.state!=="on"?"transparent":e&&e.length===3?`rgb(${e.join(",")})`:"#ffb547"}function B0(a){return a.bulbs.some(e=>e.state==="on")||a.group?.state==="on"}var $0=class extends E{static{this.properties={hass:{attribute:!1}}}_setAreas(e,V){e.length!==0&&this.hass.callService("light",V?"turn_on":"turn_off",{},{area_id:e})}_toggle(e){this.hass.callService("light","toggle",{},{entity_id:e.entity_id})}_brightness(e,V){let r=Number(V.target.value);if(r<=0){this.hass.callService("light","turn_off",{},{entity_id:e.entity_id});return}this.hass.callService("light","turn_on",{brightness_pct:r},{entity_id:e.entity_id})}_scene(e,V){this.hass.callService("select","select_option",{option:V},{entity_id:e.entity_id})}_bulb(e,V){let r=V.state==="on",o=V.state==="unavailable",n=X6(V);return d`<div class="bulb ${r?"on":""}" style="--glow:${C8(V)}">
      <button
        class="bulb-btn"
        ?disabled=${o}
        aria-pressed=${r?"true":"false"}
        aria-label=${`${N(V)} ${r?"on":"off"}`}
        @click=${()=>this._toggle(V)}
      >
        ${h(r?X3:o?Y3:q2,22)}
      </button>
      <div class="grow">
        <div class="row between">
          <span class="ellipsis">${b2(N(V),e.name)}</span>
          <span class="muted tiny">${o?"Offline":r?`${n} %`:"Off"}</span>
        </div>
        ${J6(V)&&!o?d`<input
              type="range"
              min="0"
              max="100"
              step="5"
              .value=${String(n)}
              aria-label=${`${N(V)} brightness`}
              @change=${s=>this._brightness(V,s)}
            />`:u}
      </div>
    </div>`}_room(e){let V=B0(e),r=e.bulbs.filter(n=>n.state==="on").length,o=b(e.scene,"options")??[];return d`<section class="panel card room ${V?"lit":""}">
      <div class="row">
        <div class="grow">
          <h3 class="name">${e.name}</h3>
          <p class="muted small">
            ${e.bulbs.length?`${r} of ${e.bulbs.length} on`:V?"On":"Off"}
          </p>
        </div>
        ${e.group?d`<button class="btn round" aria-label="More options" @click=${()=>e.group&&i1(this,e.group.entity_id)}>
              ${h(O1,18)}
            </button>`:u}
        <button
          class="btn ${V?"warm":""}"
          aria-pressed=${V?"true":"false"}
          @click=${()=>this._setAreas([e.id],!V)}
        >
          ${h(I5,18)} ${V?"Turn off":"Turn on"}
        </button>
      </div>
      ${e.scene&&o.length?d`<div class="scenes" role="group" aria-label=${`${e.name} scenes`}>
            ${o.map(n=>d`<button
                class="scene ${e.scene?.state===n?"active":""}"
                @click=${()=>e.scene&&this._scene(e.scene,n)}
              >
                ${n}
              </button>`)}
          </div>`:u}
      <div class="bulbs">${e.bulbs.map(n=>this._bulb(e,n))}</div>
    </section>`}_floor(e){let V=e.rooms.map(o=>o.id),r=e.rooms.filter(B0).length;return d`<div class="floor">
      <div class="row floor-head">
        <h2 class="heading">${e.name}</h2>
        <span class="muted small">${r?`${r} room${r===1?"":"s"} lit`:"All off"}</span>
        <span class="spacer"></span>
        <button class="btn" @click=${()=>this._setAreas(V,!0)}>All on</button>
        <button class="btn" @click=${()=>this._setAreas(V,!1)}>All off</button>
      </div>
      <div class="rooms">${e.rooms.map(o=>this._room(o))}</div>
    </div>`}render(){let e=Y6(this.hass),V=e.flatMap(n=>n.rooms.flatMap(s=>s.bulbs)),r=V.filter(n=>n.state==="on").length,o=e.flatMap(n=>n.rooms.map(s=>s.id));return e.length===0?d`<section class="panel empty-card">
        No lights are assigned to areas yet. Give each light an area in Settings → Devices & services and it will appear here.
      </section>`:d`
      <section class="panel card summary">
        <div class="row">
          <span class="glow-icon ${r?"lit":""}">${h(r?X3:q2,34)}</span>
          <div>
            <h2 class="heading">Lighting</h2>
            <p class="muted small">${r} of ${V.length} lights on</p>
          </div>
          <span class="spacer"></span>
          <button class="btn danger" ?disabled=${r===0} @click=${()=>this._setAreas(o,!1)}>
            ${h(Y3,18)} Everything off
          </button>
        </div>
      </section>
      ${e.map(n=>this._floor(n))}
    `}static{this.styles=[W,q,D`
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
    `]}};U("hp-lighting-view",$0);function E0(a){let e=new Map;for(let V of a.flat()){let r=`${V.title}|${V.subtitle}`,o=e.get(r);(!o||!o.has_file&&V.has_file)&&e.set(r,V)}return[...e.values()].sort((V,r)=>V.date.localeCompare(r.date))}function H8(a){return a.on_remote&&a.on_local?"On remote and at home":a.on_remote?"On remote":a.on_local?"At home":null}function V8(a){let e=[];return a.some(V=>V.kind==="radarr"&&V.role==="active")&&e.push("movie"),a.some(V=>V.kind==="sonarr"&&V.role==="active")&&e.push("series"),e}var xV=20;function e8(a){let e=new Map;for(let V of a.flat()){let r=`${V.title}|${V.subtitle}`,o=e.get(r);(!o||V.event==="imported"&&o.event!=="imported"||V.event===o.event&&V.date>o.date)&&e.set(r,V)}return[...e.values()].sort((V,r)=>r.date.localeCompare(V.date)).slice(0,xV)}var hV=6e4,fV=1e4;function L8(a){return a.some(e=>(e.queue?.length??0)>0)?fV:hV}var R0=class extends E{static{this.properties={hass:{attribute:!1},kinds:{attribute:!1},_kind:{state:!0},_query:{state:!0},_results:{state:!0},_searching:{state:!0},_error:{state:!0},_adds:{state:!0}}}constructor(){super(),this.kinds=[],this._kind="movie",this._query="",this._searching=!1,this._adds={}}willUpdate(){this.kinds.length&&!this.kinds.includes(this._kind)&&(this._kind=this.kinds[0]??"movie")}_setKind(e){e!==this._kind&&(this._kind=e,this._results=void 0,this._adds={},this._query.trim()&&this._search())}async _search(){let e=this._query.trim();if(!(!e||this._searching)){this._searching=!0,this._error=void 0;try{let V=await this.hass.callWS({type:"home_panel/media/search",media:this._kind,query:e});this._results=V.results,this._adds={}}catch(V){this._error=t8(V)||"Search failed"}finally{this._searching=!1}}}async _add(e){this._adds={...this._adds,[e.id]:"adding"};try{await this.hass.callWS({type:"home_panel/media/add",media:this._kind,title_id:e.id}),this._adds={...this._adds,[e.id]:"added"}}catch(V){this._adds={...this._adds,[e.id]:t8(V)||"Couldn't add it"}}}_result(e){let V=H8(e),r=this._adds[e.id],o=this._kind==="movie"?h2:W5,n;return V?n=d`<span class="chip good">${h(j2,14)} ${V}</span>`:r==="added"?n=d`<span class="chip warm">Added · searching</span>`:r==="adding"?n=d`<button class="btn" disabled>Adding…</button>`:n=d`<button class="btn warm" @click=${()=>{this._add(e)}}>${h(R1,16)} Add</button>
        ${r?d`<p class="tiny red">${r}</p>`:u}`,d`<div class="result">
      <div class="poster">
        ${e.poster?d`<img src=${e.poster} alt="" loading="lazy" referrerpolicy="no-referrer" />`:d`<span>${h(o,30)}</span>`}
      </div>
      <div class="info">
        <p class="rtitle">${e.title}${e.year?d` <span class="muted">(${e.year})</span>`:u}</p>
        ${e.overview?d`<p class="muted tiny overview">${e.overview}</p>`:u}
        <div class="action">${n}</div>
      </div>
    </div>`}render(){return this.kinds.length?d`<section class="panel card">
      <div class="row">
        <span class="cyan">${h(W4,24)}</span>
        <h2 class="heading">Find something to watch</h2>
      </div>
      <form
        class="row search"
        @submit=${e=>{e.preventDefault(),this._search()}}
      >
        ${this.kinds.length>1?d`<div class="toggle" role="group" aria-label="Search for">
              ${this.kinds.map(e=>d`<button
                  type="button"
                  class="btn ${e===this._kind?"on":""}"
                  aria-pressed=${e===this._kind?"true":"false"}
                  @click=${()=>this._setKind(e)}
                >
                  ${e==="movie"?"Films":"TV"}
                </button>`)}
            </div>`:u}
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
      ${this._error?d`<p class="small red">${this._error}</p>`:u}
      ${this._results?this._results.length?d`<div class="results">${this._results.map(e=>this._result(e))}</div>`:d`<p class="empty">Nothing found.</p>`:u}
    </section>`:u}static{this.styles=[W,q,D`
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
    `]}};function t8(a){return a&&typeof a=="object"&&"message"in a?String(a.message):""}U("hp-media-search",R0);var F0={sonarr:"Sonarr",radarr:"Radarr",qbittorrent:"qBittorrent"},D0=class extends E{constructor(){super();this._loading=!1;this._again=!1;this.now=new Date,this._error=!1}static{this.properties={hass:{attribute:!1},config:{attribute:!1},now:{attribute:!1},_servers:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this._load(),this._subscribe()}willUpdate(){this._subscribe()}_subscribe(){this._unsubscribe||!this.hass||!this.isConnected||(this._unsubscribe=this.hass.connection.subscribeMessage(()=>{this._load()},{type:"home_panel/media/subscribe"}).catch(V=>(console.warn("home-panel: media updates",V),()=>{})))}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._timer),this._unsubscribe?.then(V=>V()),this._unsubscribe=void 0}_schedule(){window.clearTimeout(this._timer),this.isConnected&&(this._timer=window.setTimeout(()=>{document.visibilityState==="visible"?this._load():this._schedule()},L8(this._servers??[])))}async _load(){if(this.hass){if(this._loading){this._again=!0;return}this._loading=!0;try{let V=await this.hass.callWS({type:"home_panel/media"});this._servers=V.servers,this._error=!1}catch(V){console.warn("home-panel: media",V),this._error=!0}finally{this._loading=!1}if(this._again){this._again=!1,this._load();return}this._schedule()}}_recent(V){return V.length===0?u:d`<section class="panel card">
      <div class="row">
        <span class="cyan">${h(B4,24)}</span>
        <h2 class="heading">Recently added</h2>
        <span class="spacer"></span>
        <span class="label">Last 24 hours</span>
      </div>
      <div class="posters">
        ${V.map(r=>d`<div class="release ${r.event==="imported"?"got":""}">
            <div class="poster">
              ${r.poster?d`<img src=${r.poster} alt="" loading="lazy" referrerpolicy="no-referrer" />`:d`<span>${h(h2,30)}</span>`}
              ${r.event==="imported"?d`<span class="got-badge" title="Ready to watch">${h(j2,18)}</span>`:u}
            </div>
            <p class="rtitle ellipsis" title=${r.title}>${r.title}</p>
            <p class="muted tiny ellipsis" title=${r.subtitle}>${r.subtitle}</p>
            <p class="tiny ${r.event==="imported"?"green":"cyan"}">
              ${r.event==="imported"?"Ready":"Downloading"} · ${x1(r.date,this.now)}
            </p>
          </div>`)}
      </div>
    </section>`}_players(){return Object.values(this.hass.states).filter(V=>V!==void 0&&V.entity_id.startsWith("media_player.")&&(V.state==="playing"||V.state==="paused"))}_plexServers(){return Object.values(this.hass.states).filter(V=>V!==void 0&&V.entity_id.startsWith("sensor.")&&b(V,"unit_of_measurement")==="watching")}_nowPlaying(){let V=this._players(),r=this._plexServers();return d`<section class="panel card">
      <div class="row">
        <span class="amber">${h(X4,24)}</span>
        <h2 class="heading">Now playing</h2>
        <span class="spacer"></span>
        ${r.map(o=>d`<span class="chip ${Number(o.state)>0?"warm":""}">
            ${N(o).replace(/(\.[a-z0-9-]+)+$/i,"")} · ${R(o)?`${o.state} watching`:"offline"}
          </span>`)}
      </div>
      ${V.length===0?d`<p class="empty">Nothing is playing.</p>`:d`<div class="playing">
            ${V.map(o=>{let n=b(o,"entity_picture"),s=b(o,"media_title")??"",A=b(o,"media_series_title"),p=b(o,"media_season"),c=b(o,"media_episode"),f=b(o,"media_duration"),Z=b(o,"media_position"),O=b(o,"username"),S=f&&Z!==void 0?Math.min(100,Z/f*100):0,J=o.state==="paused";return d`<div class="np">
                ${n?d`<img src=${this.hass.hassUrl(n)} alt="" />`:d`<div class="poster-ph">${h(h2,28)}</div>`}
                <div class="grow">
                  <p class="label amber">${J?"Paused":"Playing"} · ${N(o).replace(/^Plex \(|\)$/g,"")}${O?` \xB7 ${O}`:""}</p>
                  <p class="np-title">${A??s}</p>
                  ${A?d`<p class="muted small">${p!==void 0?`S${p} E${c??"?"} \xB7 `:""}${s}</p>`:u}
                  <div class="meter warm"><div style="width:${S}%"></div></div>
                  ${f?d`<p class="muted tiny">${o2(Math.max(0,f-(Z??0)))} left</p>`:u}
                </div>
                <button
                  class="btn round"
                  aria-label=${J?"Play":"Pause"}
                  @click=${()=>this.hass.callService("media_player","media_play_pause",{},{entity_id:o.entity_id})}
                >
                  ${h(J?s1:U1,20)}
                </button>
              </div>`})}
          </div>`}
    </section>`}_downloads(V){let r=V.filter(A=>A.kind==="qbittorrent"),o=V.filter(A=>A.role==="active"||A.kind==="qbittorrent").flatMap(A=>(A.queue??[]).map(p=>({...p,source:F0[A.kind]})));if(r.length===0&&o.length===0)return u;let n=r.reduce((A,p)=>A+(p.transfer?.download_speed??0),0),s=r.reduce((A,p)=>A+(p.transfer?.upload_speed??0),0);return d`<section class="panel card">
      <div class="row">
        <span class="cyan">${h(k4,24)}</span>
        <h2 class="heading">Downloads</h2>
        <span class="spacer"></span>
        ${r.length?d`<span class="chip on">${h(u4,14)} ${g2(n)}</span><span class="chip">${h(v4,14)} ${g2(s)}</span>`:u}
      </div>
      ${o.length===0?d`<p class="empty">Nothing downloading.</p>`:d`<div class="list">
            ${o.map(A=>d`<div class="item dl">
                <div class="grow">
                  <div class="row">
                    <span class="grow ellipsis"><b>${A.title}</b>${A.detail?d` <span class="muted">${A.detail}</span>`:u}</span>
                    <span class="small">${A.progress.toFixed(0)}%</span>
                  </div>
                  <div class="meter"><div style="width:${A.progress}%"></div></div>
                  <p class="muted tiny">
                    ${A.source} · ${A.status||"queued"}${A.speed?` \xB7 ${g2(A.speed)}`:""}${A.eta_seconds?` \xB7 ${o2(A.eta_seconds)} left`:""}${A.size?` \xB7 ${w1(A.size)}`:""}
                  </p>
                </div>
              </div>`)}
          </div>`}
    </section>`}_releases(V,r,o){let n=this.hass.config.time_zone;return d`<section class="panel card">
      <div class="row">
        <span class="violet">${h(r,24)}</span>
        <h2 class="heading">${V}</h2>
        <span class="spacer"></span>
        <span class="label">Next 14 days</span>
      </div>
      ${o.length===0?d`<p class="empty">Nothing due.</p>`:d`<div class="posters">
            ${o.map(s=>{let A=new Date(s.date),p=s.release==="TV";return d`<div class="release ${s.has_file?"got":""}">
                <div class="poster">
                  ${s.poster?d`<img src=${s.poster} alt="" loading="lazy" referrerpolicy="no-referrer" />`:d`<span>${h(r,30)}</span>`}
                  ${s.has_file?d`<span class="got-badge" title="Downloaded">${h(j2,18)}</span>`:u}
                </div>
                <p class="rtitle ellipsis" title=${s.title}>${s.title}</p>
                <p class="muted tiny ellipsis" title=${s.subtitle}>${s.subtitle}</p>
                <p class="tiny cyan">${S2(A,this.now,n)}${p?` \xB7 ${j(A,n)}`:""}</p>
              </div>`})}
          </div>`}
    </section>`}_links(V){let r=V.filter(o=>o.web_url&&o.kind!=="qbittorrent").sort((o,n)=>o.kind.localeCompare(n.kind)||o.name.localeCompare(n.name));return r.length===0?u:d`<nav class="links" aria-label="Open media apps">
      ${r.map(o=>d`<a class="link" href=${o.web_url??""} target="_blank" rel="noopener noreferrer">
          <img src="https://brands.home-assistant.io/${o.kind}/icon.png" alt="" width="28" height="28" loading="lazy" />
          <span>
            <b>${F0[o.kind]}</b>
            <span class="muted tiny">${o.name}</span>
          </span>
          ${h(K4,16)}
        </a>`)}
    </nav>`}_libraries(V){let r=V.filter(o=>o.library);return r.length===0?u:d`<section class="panel card">
      <div class="row"><span class="cyan">${h(T4,24)}</span><h2 class="heading">Libraries</h2></div>
      <div class="grid" style="--min: 240px">
        ${r.map(o=>{let n=o.library;if(!n)return u;let s=o.kind==="sonarr";return d`<div class="tile lib">
            <div class="row">
              <b class="grow">${s?"TV":"Films"} · ${o.name}</b>
              <span class="chip ${o.role==="archive"?"":"on"}">${o.role==="archive"?"Archive":"Active"}</span>
            </div>
            <p><span class="big">${n.titles}</span> <span class="muted">${s?"series":"films"}</span></p>
            <p class="muted small">${n.files} ${s?"episodes":"downloaded"} · ${w1(n.size)}</p>
            ${n.storage.map(A=>{let p=A.total>0?(A.total-A.free)/A.total*100:0;return d`<div>
                <div class="meter ${p>90?"bad":p>75?"warm":""}"><div style="width:${p}%"></div></div>
                <p class="muted tiny">${w1(A.free)} free${A.total?` of ${w1(A.total)}`:""}</p>
              </div>`})}
          </div>`})}
      </div>
    </section>`}render(){let V=this._servers??[],r=V.filter(A=>!A.ok),o=E0(V.filter(A=>A.kind==="sonarr").map(A=>A.upcoming??[])),n=E0(V.filter(A=>A.kind==="radarr").map(A=>A.upcoming??[])),s=e8(V.map(A=>A.recent??[]));return d`
      ${this._links(V)} ${this._nowPlaying()}
      <hp-media-search .hass=${this.hass} .kinds=${V8(V)}></hp-media-search>
      ${r.length?d`<section class="panel card warn">
            ${r.map(A=>d`<p class="row small">${h(R5,18)} ${F0[A.kind]} (${A.name}): ${A.error}</p>`)}
          </section>`:u}
      ${this._error?d`<section class="panel empty-card">Couldn't load media servers.</section>`:u}
      ${this._servers&&V.length===0?d`<section class="panel empty-card">
            Add the <b>Sonarr</b>, <b>Radarr</b> and <b>qBittorrent</b> integrations in Settings → Devices & services and they will appear here
            automatically. Servers on your home network are shown as archives.
          </section>`:u}
      ${!this._servers&&!this._error?d`<section class="panel empty-card">Loading media servers…</section>`:u}
      ${this._downloads(V)} ${this._recent(s)}
      ${V.some(A=>A.kind==="sonarr")?this._releases("Coming up \xB7 TV",W5,o):u}
      ${V.some(A=>A.kind==="radarr")?this._releases("Coming up \xB7 Films",h2,n):u}
      ${this._libraries(V)}
    `}static{this.styles=[W,q,D`
      .links {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
        gap: 10px;
      }
      .link {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 12px;
        border-radius: 12px;
        border: 1px solid rgba(56, 225, 255, 0.2);
        background: rgba(56, 225, 255, 0.05);
        color: inherit;
        text-decoration: none;
      }
      .link:hover,
      .link:focus-visible {
        border-color: rgba(56, 225, 255, 0.55);
        background: rgba(56, 225, 255, 0.1);
      }
      .link img {
        flex: none;
        border-radius: 6px;
      }
      .link > span {
        display: flex;
        flex: 1;
        flex-direction: column;
        min-width: 0;
      }
      .link > svg {
        opacity: 0.6;
      }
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
    `]}};U("hp-media-view",D0);var n2=aH(i8(),1);var a8=`/* required styles */\r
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
`;var o8="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas",gV=`${o8}/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}`,SV=`${o8}/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}`,_V="Map &copy; Esri, HERE, Garmin, &copy; OpenStreetMap contributors",bV=600,yV=1800,OV=5*6e4,N0=class extends E{constructor(){super();this._layers=[];this.compact=!1,this._index=0,this._playing=!0}static{this.properties={hass:{attribute:!1},compact:{type:Boolean},_radar:{state:!0},_index:{state:!0},_playing:{state:!0},_error:{state:!0}}}connectedCallback(){super.connectedCallback(),this._refresh=window.setInterval(()=>{this._load()},OV)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._refresh),window.clearTimeout(this._timer),this._resize?.disconnect(),this._map?.remove(),this._map=void 0,this._layers=[]}firstUpdated(){let V=this.renderRoot.querySelector(".map");if(!V||!this.hass)return;let r=[this.hass.config.latitude,this.hass.config.longitude];this._map=n2.default.map(V,{center:r,zoom:this.compact?7:8,minZoom:5,maxZoom:10,zoomControl:!this.compact,attributionControl:!0,scrollWheelZoom:!this.compact}),this._map.createPane("labels");let o=this._map.getPane("labels");o&&(o.style.zIndex="450",o.style.pointerEvents="none"),n2.default.tileLayer(gV,{attribution:_V,maxZoom:16,className:"base-tiles"}).addTo(this._map),n2.default.tileLayer(SV,{pane:"labels",maxZoom:16}).addTo(this._map),n2.default.circleMarker(r,{radius:6,color:"#38e1ff",weight:2,fillColor:"#38e1ff",fillOpacity:.9,className:"home-marker"}).addTo(this._map),n2.default.circle(r,{radius:4e3,color:"#38e1ff",weight:1,opacity:.45,fill:!1,interactive:!1}).addTo(this._map),this._resize=new ResizeObserver(()=>this._map?.invalidateSize()),this._resize.observe(V),this._load()}updated(V){(V.has("_index")||V.has("_radar"))&&this._showFrame(),(V.has("_playing")||V.has("_radar"))&&this._schedule()}async _load(){if(!(!this.hass||!this._map))try{let V=await this.hass.callWS({type:"home_panel/radar"});this._error=void 0,this._setFrames(V)}catch(V){this._error="Radar unavailable right now",console.warn("home-panel: radar",V)}}_setFrames(V){let r=this._map;if(r){for(let o of this._layers)o.remove();this._layers=V.frames.map(o=>n2.default.tileLayer(o.tile_url,{opacity:0,maxNativeZoom:V.max_zoom,maxZoom:10,attribution:V.attribution,className:"radar-frame"}).addTo(r)),this._radar=V,this._index=Math.max(V.frames.length-1,0)}}_showFrame(){this._layers.forEach((V,r)=>V.setOpacity(r===this._index?.75:0))}_schedule(){window.clearTimeout(this._timer);let V=this._layers.length;if(!this._playing||V<2)return;let r=this._index===V-1;this._timer=window.setTimeout(()=>{this._index=(this._index+1)%V},r?yV:bV)}_togglePlay(){this._playing=!this._playing}_seek(V){this._playing=!1,this._index=Number(V.target.value)}_frameLabel(){let V=this._radar?.frames[this._index];if(!V)return"";let r=new Date(V.time*1e3).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:this.hass?.config.time_zone});return this._index===(this._radar?.frames.length??0)-1?`${r} \xB7 latest`:r}render(){let V=this._radar?.frames.length??0;return d`
      <div class="wrap">
        <div class="map" role="img" aria-label="Rain radar map around home"></div>
        ${this._error?d`<p class="error">${this._error}</p>`:u}
      </div>
      <div class="controls">
        <button
          class="play"
          @click=${this._togglePlay}
          aria-label=${this._playing?"Pause radar loop":"Play radar loop"}
        >
          ${h(this._playing?U1:s1,18)}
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
    `}static{this.styles=[q5(a8),W,D`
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
    `]}};U("hp-radar-map",N0);var wV=9e4;function a3(a,e){for(let V of e){let r=V?a.entities[V]?.device_id:void 0;if(!r)continue;let o=p1(a,r).find(n=>k(n.entity_id)==="sensor"&&b(n,"category")!==void 0);if(o)return o}}function M8(a){return a==="ding"?"ring":a==="motion"?"motion":null}function I0(a){if(!a)return null;let e=new Date(a);return Number.isFinite(e.getTime())?e:null}function o3(a,e,V){let r=I0(e?k(e.entity_id)==="event"?e.state:e.last_changed:void 0),o=V&&M8(b(V,"category"))===a?I0(V.state):null;return r?o&&o>r?o:r:o}function n8(a,e){let V=e.filter(o=>!a.some(n=>n.kind===o.kind&&Math.abs(n.when.getTime()-o.when.getTime())<wV)),r=new Set;return[...a,...V].filter(o=>{let n=`${o.kind}@${o.when.getTime()}`;return r.has(n)?!1:(r.add(n),!0)}).sort((o,n)=>n.when.getTime()-o.when.getTime())}function s8(a){let e=[],V;for(let r of a){r.a&&"category"in r.a&&(V=r.a.category);let o=M8(V),n=I0(r.s);o&&n&&e.push({kind:o,when:n})}return e}var kV=1e4;function d1(a,e){return a?.attributes[e]}var z0=class extends E{static{this.properties={hass:{attribute:!1},config:{attribute:!1},hourly:{attribute:!1},nowcast:{attribute:!1},now:{attribute:!1},_cameraTick:{state:!0}}}constructor(){super(),this.hourly=[],this.now=new Date,this._cameraTick=0}connectedCallback(){super.connectedCallback(),this._cameraTimer=window.setInterval(()=>{document.visibilityState==="visible"&&(this._cameraTick+=1)},kV)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._cameraTimer)}_openWeather(){this.dispatchEvent(new CustomEvent("hp-navigate",{detail:"weather",bubbles:!0,composed:!0}))}async _toggleRoom(e){let V=P0(this.hass,e)?"turn_off":"turn_on";await this.hass.callService("light",V,{},{area_id:e.id})}async _toggleControl(e){let[V]=e.entity_id.split(".");if(V==="climate"){let r=d1(e,"hvac_modes")??[],o=e.state==="off"?r.find(n=>n==="heat")??r.find(n=>n!=="off"):"off";if(!o)return;await this.hass.callService("climate","set_hvac_mode",{hvac_mode:o},{entity_id:e.entity_id});return}await this.hass.callService("homeassistant","toggle",{},{entity_id:e.entity_id})}_state(e){return this.hass.formatEntityState?.(e)??e.state}_name(e){return d1(e,"friendly_name")??e.entity_id}_weatherCard(){let e=this.config.weather_entity?this.hass.states[this.config.weather_entity]:void 0,V=this.hass.config.time_zone,r=d1(e,"temperature"),o=d1(e,"apparent_temperature"),n=d1(e,"humidity"),s=d1(e,"wind_speed"),A=d1(e,"wind_speed_unit")??"km/h";return d`
      <section class="panel card weather">
        <div class="row">
          <h2 class="heading">Weather</h2>
          <span class="spacer"></span>
          <button class="link" @click=${this._openWeather}>Open ${h(N5,16)}</button>
        </div>
        ${e?d`<div class="row now">
              <span class="cond">${h(M2(e.state),54)}</span>
              <div>
                <p class="display big">${r??"\u2013"}<small> °C</small></p>
                <p class="muted small">
                  ${a2(e.state)}${o!==void 0?d` · feels like ${o}°`:u}
                </p>
              </div>
              <span class="spacer"></span>
              <p class="facts muted">
                Humidity <b>${n??"\u2013"} %</b><br />Wind <b>${s??"\u2013"} ${A}</b>
              </p>
            </div>`:d`<p class="empty">Choose a weather entity in the integration's settings.</p>`}
        ${this.nowcast?d`<p class="nowcast ${this.nowcast.raining_now?"wet":""}">${this.nowcast.summary}</p>`:u}
        <hp-radar-map compact .hass=${this.hass}></hp-radar-map>
        ${this.hourly.length?d`<div>
              <p class="label">Hourly forecast</p>
              <div class="hourly">
                ${this.hourly.slice(0,8).map(p=>d`<div>
                    <span class="muted">${a5(p.datetime,V)}</span>
                    ${h(M2(p.condition),20)}
                    <b>${p.temperature!==void 0?Math.round(p.temperature):"\u2013"}°</b>
                    <span class="rain">${p.precipitation??0} mm</span>
                  </div>`)}
              </div>
            </div>`:u}
      </section>
    `}_liveCard(e){let V=O2(e.map(Z=>Z.temperature)),r=O2(e.map(Z=>Z.humidity)),n=this.config.heater_entities.map(Z=>this.hass.states[Z]).filter(Z=>Z!==void 0).filter(w2),s=e.filter(Z=>Z.temperature!==null),A=[...s].sort((Z,O)=>(O.temperature??0)-(Z.temperature??0))[0],p=[...s].sort((Z,O)=>(Z.temperature??0)-(O.temperature??0))[0],c=s.map(Z=>({entityId:this.hass.areas[Z.id]?.temperature_entity_id??"",name:Z.name})),f=this.config.status_entities.map(Z=>this.hass.states[Z]).filter(Z=>Z!==void 0);return d`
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
            <g class="windows ${k0(this.hass)>0?"lit":""}"><rect x="258" y="212" width="18" height="14" rx="2"></rect><rect x="324" y="212" width="18" height="14" rx="2"></rect></g>
            <path class="ground" d="M120 270 H480"></path>
          </svg>
          <div class="ring top amber-ring">
            <div><p class="label">Lights</p><p class="display value amber">${k0(this.hass)} on</p></div>
          </div>
          <div class="ring left cyan-ring">
            <div>
              <p class="label">Indoor avg</p>
              <p class="display value cyan">${Q1(V)}</p>
              ${r!==null?d`<p class="muted tiny">${Math.round(r)} % RH</p>`:u}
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
          ${A?d`<div class="tile"><p class="label">Warmest</p><p class="stat">${A.name} ${Q1(A.temperature)}</p></div>`:u}
          ${p&&p!==A?d`<div class="tile"><p class="label">Coolest</p><p class="stat">${p.name} ${Q1(p.temperature)}</p></div>`:u}
          ${f.map(Z=>d`<div class="tile"><p class="label">${this._name(Z)}</p><p class="stat">${this._state(Z)}</p></div>`)}
        </div>
        <div class="tile chart">
          <p class="label bright">Temperature · 24 hours</p>
          <hp-temperature-chart .hass=${this.hass} .lines=${c} .outdoor=${this.config.outdoor_temperature_entity}></hp-temperature-chart>
        </div>
      </section>
    `}_doorCard(){let e=this.config.camera_entity?this.hass.states[this.config.camera_entity]:void 0,V=d1(e,"entity_picture"),r=this.config.doorbell_entity?this.hass.states[this.config.doorbell_entity]:void 0,o=this.config.motion_entity?this.hass.states[this.config.motion_entity]:void 0,n=a3(this.hass,[this.config.doorbell_entity,this.config.motion_entity,this.config.camera_entity]),s=(A,p)=>{let c=o3(A,p,n);return c?x1(c.toISOString(),this.now):"\u2013"};return!e&&!r?u:d`
      <section class="panel card">
        <div class="row"><h2 class="heading">Front door</h2><span class="spacer"></span><span class="label">${e?"Camera":""}</span></div>
        <div class="camera">
          ${V&&e?.state!=="unavailable"?d`<img src=${`${this.hass.hassUrl(V)}&t=${this._cameraTick}`} alt="Front door camera" />`:d`<span class="cam-empty">${h(D5,36)}<span>Camera unavailable</span></span>`}
        </div>
        <div class="events">
          ${r?d`<div class="tile"><p class="label">Last ring</p><p class="stat">${s("ring",r)}</p></div>`:u}
          ${o?d`<div class="tile"><p class="label">Motion</p><p class="stat">${s("motion",o)}</p></div>`:u}
        </div>
      </section>
    `}_controlsCard(){let e=this.config.control_entities.map(V=>this.hass.states[V]).filter(V=>V!==void 0);return e.length===0?u:d`
      <section class="panel card">
        <h2 class="heading">Controls</h2>
        <div class="controls">
          ${e.map(V=>{let r=V.entity_id.startsWith("climate.")?V.state!=="off":V.state==="on",o=V.state==="unavailable",n=d1(V,"current_temperature");return d`<button
              class="control ${r?"on":""}"
              ?disabled=${o}
              aria-pressed=${r?"true":"false"}
              @click=${()=>this._toggleControl(V)}
            >
              <span class="cname">${this._name(V)}</span>
              <span class="badge">${o?"OFFLINE":r?"ON":"OFF"}</span>
              <span class="muted tiny">${n!==void 0?`Room ${n}\xB0`:this._state(V)}</span>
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
          ${e.map(V=>{let r=P0(this.hass,V),o=V.temperature!==null&&V.temperature>=23,n=V.temperature!==null&&V.temperature<18;return d`<button
              class="room ${r?"lit":""}"
              ?disabled=${V.lights.length===0}
              aria-pressed=${r?"true":"false"}
              @click=${()=>this._toggleRoom(V)}
            >
              <span class="rtop"><b>${V.name}</b><span class="rl">${h(r?I5:q2,18)}</span></span>
              <span class="display rtemp">${V.temperature!==null?d`${h(U5,16)} ${V.temperature.toFixed(1)} °C`:"\u2014"}</span>
              <span class="muted small">${V.humidity!==null?d`${h(Q5,14)} ${Math.round(V.humidity)} %`:V.lights.length?`${V.lights.length} light${V.lights.length===1?"":"s"}`:""}</span>
              <span class="comfort ${o?"warm":n?"cold":""}">${V.temperature===null?r?"Lights on":"Lights off":o?"Warm":n?"Chilly":"Comfortable"}</span>
            </button>`})}
        </div>
      </section>
    `}_mediaCard(){let e=Object.values(this.hass.states).filter(V=>V!==void 0&&V.entity_id.startsWith("media_player.")&&(V.state==="playing"||V.state==="paused"));return e.length===0?u:d`
      <section class="panel card">
        <div class="row"><h2 class="heading">Now playing</h2></div>
        <div class="media">
          ${e.map(V=>{let r=d1(V,"entity_picture"),o=d1(V,"media_title")??"",n=d1(V,"media_series_title"),s=d1(V,"media_duration"),A=d1(V,"media_position"),p=s&&A!==void 0?Math.min(100,A/s*100):0;return d`<div class="now-playing">
              ${r?d`<img src=${this.hass.hassUrl(r)} alt="" />`:d`<div class="poster"></div>`}
              <div class="np-text">
                <p class="label amber">${V.state==="paused"?"Paused":"Playing"} · ${this._name(V)}</p>
                <p class="np-title">${n??o}</p>
                ${n?d`<p class="muted small">${o}</p>`:u}
                <div class="bar"><div style="width:${p}%"></div></div>
              </div>
            </div>`})}
        </div>
      </section>
    `}render(){let e=r3(this.hass);return d`
      <div class="top">
        ${this._weatherCard()} ${this._liveCard(e)}
        <div class="side">${this._doorCard()} ${this._controlsCard()}</div>
      </div>
      ${this._roomsCard(e)} ${this._mediaCard()}
    `}static{this.styles=[W,D`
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
    `]}};U("hp-overview",z0);var PV=3e3,d8=48,TV=4e3,W0=class extends E{constructor(){super();this._eventKey="";this.now=new Date,this._tick=0}static{this.properties={hass:{attribute:!1},config:{attribute:!1},now:{attribute:!1},_tick:{state:!0},_activity:{state:!0},_confirm:{state:!0}}}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>{document.visibilityState==="visible"&&(this._tick+=1)},PV)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer),window.clearTimeout(this._confirmTimer)}_eventIds(){return[this.config.doorbell_entity,this.config.motion_entity].filter(V=>!!V)}_sensor(){return a3(this.hass,[this.config.doorbell_entity,this.config.motion_entity,this.config.camera_entity])}willUpdate(V){if(!V.has("hass")||!this.hass)return;let r=[...this._eventIds(),this._sensor()?.entity_id??""].map(o=>`${o}=${this.hass.states[o]?.state??""}`).join(",");r!==this._eventKey&&(this._eventKey=r,this._loadActivity())}async _loadActivity(){let V=this._eventIds(),r=this._sensor()?.entity_id;if(V.length===0&&!r){this._activity=[];return}let o=new Date(Date.now()-d8*36e5);try{let[n,s]=await Promise.all([V.length?this.hass.callWS({type:"logbook/get_events",start_time:o.toISOString(),entity_ids:V}):Promise.resolve([]),r?this.hass.callWS({type:"history/history_during_period",start_time:o.toISOString(),entity_ids:[r],minimal_response:!1,no_attributes:!1,significant_changes_only:!1}):Promise.resolve({})]),A=n.filter(c=>c.state!==void 0&&c.state!=="unavailable"&&c.state!=="unknown").map(c=>({kind:c.entity_id===this.config.doorbell_entity?"ring":"motion",when:new Date(c.when*1e3)})),p=s8(r?s[r]??[]:[]).filter(c=>c.when>=o);this._activity=n8(A,p)}catch(n){console.warn("home-panel: activity",n),this._activity=[]}}_confirmThen(V,r){if(this._confirm!==V){this._confirm=V,window.clearTimeout(this._confirmTimer),this._confirmTimer=window.setTimeout(()=>{this._confirm=void 0},TV);return}this._confirm=void 0,r()}_call(V,r,o,n={}){this.hass.callService(V,r,n,{entity_id:o})}_volume(V){let r=b(V,"min")??0,o=b(V,"max")??100,n=b(V,"step")??1;return d`<label class="volume">
      <span class="row small">${h(M9,16)} ${N(V)}<span class="spacer"></span><b>${V.state}</b></span>
      <input
        type="range"
        min=${r}
        max=${o}
        step=${n}
        .value=${V.state}
        ?disabled=${!R(V)}
        @change=${s=>this._call("number","set_value",V.entity_id,{value:Number(s.target.value)})}
      />
    </label>`}_camera(){let V=this.config.camera_entity?this.hass.states[this.config.camera_entity]:void 0;if(!V)return u;let r=b(V,"entity_picture"),o=this.hass.entities[V.entity_id]?.device_id,n=o?p1(this.hass,o):[],s=n.find(S=>b(S,"device_class")==="battery"),A=n.filter(S=>k(S.entity_id)==="switch"),p=n.filter(S=>k(S.entity_id)==="number"&&S.entity_id.includes("volume")),c=this.config.doorbell_entity?this.hass.states[this.config.doorbell_entity]:void 0,f=this.config.motion_entity?this.hass.states[this.config.motion_entity]:void 0,Z=this._sensor(),O=(S,J)=>{let Y1=o3(S,J,Z);return Y1?x1(Y1.toISOString(),this.now):"\u2013"};return d`<section class="panel card camera-card">
      <div class="row">
        <h2 class="heading">${o?A1(this.hass,o):N(V)}</h2>
        <span class="spacer"></span>
        ${s?d`<span class="chip ${Number(s.state)<=20?"bad":""}">${h(x2,14)} ${s.state}%</span>`:u}
      </div>
      <button class="camera" aria-label="Watch the live view" @click=${()=>i1(this,V.entity_id)}>
        ${r&&R(V)?d`<img src=${`${this.hass.hassUrl(r)}&t=${this._tick}`} alt="Front door camera snapshot" />
              <span class="live">${h(s1,18)} Watch live</span>`:d`<span class="cam-empty">${h(D5,40)}<span>Camera unavailable</span><span class="tiny">Re-authenticate the camera's integration if this persists.</span></span>`}
      </button>
      <div class="facts">
        <div class="tile"><p class="label">${h(F5,14)} Last ring</p><p class="stat">${O("ring",c)}</p></div>
        <div class="tile"><p class="label">${h(J3,14)} Last motion</p><p class="stat">${O("motion",f)}</p></div>
      </div>
      ${A.map(S=>{let J=S.state==="on";return d`<div class="item">
          <span class="grow">${N(S)}</span>
          <button class="btn ${J?"on":""}" ?disabled=${!R(S)} aria-pressed=${J?"true":"false"} @click=${()=>this._call("homeassistant","toggle",S.entity_id)}>
            ${J?"On":"Off"}
          </button>
        </div>`})}
      ${p.map(S=>this._volume(S))}
    </section>`}_activityCard(){let V=this.hass.config.time_zone,r=this._activity,o="";return d`<section class="panel card">
      <div class="row"><h2 class="heading">Activity</h2><span class="spacer"></span><span class="label">Last ${d8} hours</span></div>
      ${r?r.length===0?d`<p class="empty">No rings or motion.</p>`:d`<div class="list timeline">
              ${r.slice(0,40).map(n=>{let s=S2(n.when,this.now,V),A=s!==o?d`<p class="label day">${s}</p>`:u;return o=s,d`${A}<div class="item ${n.kind}">
                  <span class="dot">${h(n.kind==="ring"?F5:J3,18)}</span>
                  <span class="grow">${n.kind==="ring"?"Doorbell rang":"Motion at the door"}</span>
                  <span class="muted small">${j(n.when,V)}</span>
                </div>`})}
            </div>`:d`<p class="empty">Loading…</p>`}
    </section>`}_sirensCard(){let V=l0(this.hass,"siren").map(o=>this.hass.states[o]).filter(o=>o!==void 0);if(V.length===0)return u;let r=V.filter(o=>o.state==="on");return d`<section class="panel card">
      <div class="row">
        <h2 class="heading">Sirens</h2>
        <span class="spacer"></span>
        ${r.length?d`<button class="btn danger" @click=${()=>r.forEach(o=>this._call("siren","turn_off",o.entity_id))}>
              ${h(F1,18)} Silence all
            </button>`:u}
      </div>
      <div class="list">
        ${V.map(o=>{let n=o.state==="on",s=`siren:${o.entity_id}`,A=this.hass.entities[o.entity_id]?.device_id,p=A?p1(this.hass,A).find(c=>k(c.entity_id)==="select"&&c.entity_id.includes("sound")):void 0;return d`<div class="item ${n?"sounding":""}">
            <span class=${n?"red":"muted"}>${h(F5,22)}</span>
            <div class="grow">
              <p>${N(o)}</p>
              <p class="muted tiny">${R(o)?n?"Sounding":p?`Sound: ${p.state}`:"Quiet":"Offline"}</p>
            </div>
            ${n?d`<button class="btn danger" @click=${()=>this._call("siren","turn_off",o.entity_id)}>${h(F1,18)} Stop</button>`:d`<button class="btn" ?disabled=${!R(o)} @click=${()=>this._confirmThen(s,()=>this._call("siren","turn_on",o.entity_id))}>
                  ${this._confirm===s?"Tap again to sound":"Test"}
                </button>`}
            <button class="btn round" aria-label="More options" @click=${()=>i1(this,o.entity_id)}>${h(O1,18)}</button>
          </div>`})}
      </div>
    </section>`}_peopleCard(){let V=l0(this.hass,"person").map(o=>this.hass.states[o]).filter(o=>o!==void 0);if(V.length===0)return u;let r=V.filter(o=>o.state==="home").length;return d`<section class="panel card">
      <div class="row">
        <span class=${r?"green":"muted"}>${h(e9,26)}</span>
        <h2 class="heading">People</h2>
        <span class="spacer"></span>
        <span class="muted small">${r?`${r} home`:"Nobody home"}</span>
      </div>
      <div class="people">
        ${V.map(o=>{let n=b(o,"entity_picture"),s=o.state==="home";return d`<div class="person ${s?"home":""}">
            ${n?d`<img src=${this.hass.hassUrl(n)} alt="" />`:d`<span class="avatar">${h(s?d4:l4,28)}</span>`}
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
    `}static{this.styles=[W,q,D`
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
    `]}};U("hp-security-view",W0);var m5=["critical","high","medium","low","unknown"];function l8(a){let e=new Map;for(let V of a){let r=e.get(V.group)??[];r.push(V),e.set(V.group,r)}return[...e.entries()].sort(([V],[r])=>V===""?1:r===""?-1:V.localeCompare(r))}function p5(a){return/^[a-z]+-[a-z]+-([a-z]+\d+)$/i.exec(a)?.[1]??a}function A8(a,e){let V=new Map,r=[];for(let o of e){let n=o.kind==="ping"?a.find(s=>!V.has(s)&&(o.name===s||p5(o.name)===p5(s))):void 0;n?V.set(n,o):r.push(o)}return{pings:V,rest:r}}function p8(a){let e=Math.max(1,...a.filter(V=>V!==null));return a.map(V=>V===null?null:Math.max(.08,V/e))}function U0(a){return a===null?"\u2013":a>=1e3?`${(a/1e3).toFixed(1)} s`:`${Math.round(a)} ms`}function G0(a){return a===null?"\u2013":a===100?"100%":`${a.toFixed(a>=99?2:1)}%`}function m8(a,e=75,V=90){return a===null?"":a>=V?"bad":a>=e?"warm":""}function c8(a){return m5.reduce((e,V)=>e+a.security[V],0)}function u8(a){let e={critical:0,high:0,medium:0,low:0,unknown:0,upgrades:0};for(let V of a){for(let r of m5)e[r]+=V.security[r];e.upgrades+=V.upgrades.major+V.upgrades.minor}return e}function v8(a){return a.days_left<=30?"bad":a.days_left<=60?"warm":"good"}function x8(a){return a<0?`expired ${-a} day${a===-1?"":"s"} ago`:`${a} day${a===1?"":"s"}`}function M3(a){return a===null?"":new Date(a*1e3).toISOString()}var BV=3e4,$V={ping:"Ping",tcp:"TCP",http:"HTTP"},h8=6,Q0=class extends E{static{this.properties={hass:{attribute:!1},now:{attribute:!1},_data:{state:!0},_error:{state:!0},_open:{state:!0},_allCredentials:{state:!0}}}constructor(){super(),this.now=new Date,this._error=!1,this._open=new Set,this._allCredentials=!1}connectedCallback(){super.connectedCallback(),this._load(),this._timer=window.setInterval(()=>{document.visibilityState==="visible"&&this._load()},BV)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer)}async _load(){if(this.hass)try{this._data=await this.hass.callWS({type:"home_panel/servers"}),this._error=!1}catch(e){console.warn("home-panel: servers",e),this._error=!0}}_toggle(e){let V=new Set(this._open);V.has(e)?V.delete(e):V.add(e),this._open=V}_summary(e){let V=e.checks,r=V.filter(f=>f.status==="down").length,o=e.grafana,n=o?.alerts.length??0,s=o?.hosts??[],A=s.filter(f=>!f.reporting).length,p=s.flatMap(f=>f.apps).filter(f=>!f.up).length,c=r===0&&n===0&&A===0&&p===0;return d`<section class="panel card hero ${c?"ok":"bad"}">
      <div class="row">
        <span class=${c?"green":"red"}>${h(J2,30)}</span>
        <div class="grow">
          <h2 class="heading">${c?"Everything is up":"Something needs a look"}</h2>
          <p class="muted small">Checks run from Home Assistant every minute. Grafana metrics refresh every 2 minutes.</p>
        </div>
      </div>
      <div class="chips">
        ${V.length?d`<span class="chip ${r?"bad":"good"}">${V.length-r}/${V.length} checks up</span>`:u}
        ${o?d`<span class="chip ${A?"bad":"good"}">${s.length-A}/${s.length} servers reporting</span>
              <span class="chip ${p?"bad":"good"}">${p?`${p} app${p===1?"":"s"} down`:"All apps up"}</span>
              <span class="chip ${n?"warm":"good"}">${n?`${n} alert${n===1?"":"s"} firing`:"No alerts"}</span>`:u}
      </div>
    </section>`}_alerts(e){return e.alerts.length===0?u:d`<section class="panel card warn">
      <div class="row">
        <span class="red">${h(m4,24)}</span>
        <h2 class="heading">Firing alerts</h2>
      </div>
      <div class="list">
        ${e.alerts.map(V=>d`<div class="item">
            <span class="chip ${V.severity==="critical"?"bad":"warm"}">${V.severity}</span>
            <span class="grow ellipsis"><b>${V.name}</b></span>
            <span class="muted small">${[V.application,V.host?p5(V.host):""].filter(Boolean).join(" \xB7 ")}</span>
          </div>`)}
      </div>
    </section>`}_spark(e){let V=p8(e.history);return d`<div class="spark" aria-hidden="true">
      ${V.map(r=>r===null?d`<i class="fail"></i>`:d`<i style="height:${Math.round(r*100)}%"></i>`)}
    </div>`}_checkDetail(e){if(e.status==="pending")return"Waiting for the first run";let V=e.since?` \xB7 ${e.status==="up"?"up":"down"} since ${x1(M3(e.since),this.now).replace(/ ago$/,"")}`:"";return`${e.detail}${V}`}_checks(e,V){return e.length===0?V?u:d`<section class="panel empty-card">
            Add ping, TCP or HTTP checks in Settings → Devices & services → Home Panel → Configure → <b>Add a server check</b>.
          </section>`:d`<section class="panel card">
      <div class="row">
        <span class="cyan">${h(F4,24)}</span>
        <h2 class="heading">Checks</h2>
        <span class="spacer"></span>
        <span class="label">Latency · last hour</span>
      </div>
      <div class="grid checks" style="--min: 290px">
        ${l8(e).map(([r,o])=>d`<div class="tile group-card ${o.some(n=>n.status==="down")?"has-down":""}">
            <p class="label">${r||"Other"}</p>
            ${o.map(n=>d`<div class="crow check" title="${n.target}\n${this._checkDetail(n)}">
                <span class="dot ${n.status}"></span>
                <span class="grow ellipsis">${n.name} <span class="muted tiny">${$V[n.kind]}</span></span>
                ${n.uptime!==null&&n.uptime<100?d`<span class="amber tiny">${G0(n.uptime)}</span>`:u}
                ${this._spark(n)}
                <b class="lat ${n.status==="down"?"red":""}">${n.status==="down"?"down":U0(n.latency_ms)}</b>
              </div>`)}
          </div>`)}
      </div>
    </section>`}_meter(e,V,r=""){return d`<div class="metric">
      <div class="row"><span class="muted small grow">${e}</span><b class="small">${V===null?"\u2013":`${V.toFixed(0)}%`}</b></div>
      <div class="meter ${m8(V)}"><div style="width:${V??0}%"></div></div>
      ${r?d`<p class="muted tiny">${r}</p>`:u}
    </div>`}_host(e,V){let r=this._open.has(e.host),o=e.apps.filter(A=>!A.up),n=V?.status==="down",s=e.reporting&&!n;return d`<div class="tile host ${s?"":"silent"}">
      <div class="row">
        <span class="dot ${s?"up":"down"}"></span>
        <b class="grow">${p5(e.host)}</b>
        <span class="muted tiny">${e.reporting?e.uptime!==null?`up ${o2(e.uptime)}`:"":"not reporting"}</span>
      </div>
      ${V?d`<div class="crow ping" title="${V.target}\n${this._checkDetail(V)}">
            <span class="muted tiny grow">Ping ${V.uptime!==null?`\xB7 ${G0(V.uptime)}`:""}</span>
            ${this._spark(V)}
            <b class="lat ${n?"red":""}">${n?"down":U0(V.latency_ms)}</b>
          </div>`:u}
      ${this._meter("CPU",e.cpu,e.load!==null?`load ${e.load} \xB7 ${e.cores} cores`:"")}
      ${this._meter("Memory",e.memory,e.memory_total?`of ${w1(e.memory_total)}`:"")}
      ${this._meter("Disk",e.disk,e.disk_total?`of ${w1(e.disk_total)}`:"")}
      ${e.apps.length?d`<div class="apps">
            ${e.apps.map(A=>d`<span class="chip ${A.up?"good":"bad"}">${A.name}</span>`)}
          </div>`:u}
      ${o.length?d`<p class="red tiny">${o.map(A=>A.name).join(", ")} down</p>`:u}
      ${e.containers.length?d`<button class="btn toggle" @click=${()=>this._toggle(e.host)} aria-expanded=${r?"true":"false"}>
              ${h(w4,18)} ${e.containers.length} containers ${h(r?_4:g4,18)}
            </button>
            ${r?d`<div class="containers">
                  ${e.containers.map(A=>d`<div class="crow">
                      <span class="grow ellipsis" title=${A.name}>${A.name}</span>
                      <span class="muted tiny">${A.cpu===null?"\u2013":`${A.cpu}%`}</span>
                      <span class="small">${A.memory===null?"\u2013":w1(A.memory,0)}</span>
                    </div>`)}
                </div>`:u}`:u}
    </div>`}_hosts(e,V){return e.hosts.length===0?u:d`<section class="panel card">
      <div class="row">
        <span class="violet">${h(J2,24)}</span>
        <h2 class="heading">Servers</h2>
      </div>
      <div class="grid" style="--min: 230px">${e.hosts.map(r=>this._host(r,V.get(r.host)))}</div>
    </section>`}_dependencies(e){let V=e.dependencies;if(V.length===0)return u;let r=u8(V);return d`<section class="panel card">
      <div class="row">
        <span class="amber">${h(q4,24)}</span>
        <h2 class="heading">Dependencies</h2>
        <span class="spacer"></span>
        ${e.dependencies_checked?d`<span class="label">Checked ${x1(M3(e.dependencies_checked),this.now)}</span>`:u}
      </div>
      <div class="chips">
        ${m5.filter(o=>r[o]>0).map(o=>d`<span class="chip sev-${o}">${r[o]} ${o}</span>`)}
        <span class="chip">${r.upgrades} upgrades</span>
      </div>
      <div class="list">
        ${V.map(o=>d`<div class="item repo">
            <span class="grow ellipsis"><b>${o.repository}</b> <span class="muted tiny">${o.branch}</span></span>
            <span class="sev">
              ${c8(o)===0?d`<span class="muted tiny">no security fixes</span>`:m5.filter(n=>o.security[n]>0).map(n=>d`<span class="pill sev-${n}" title=${n}>${o.security[n]}</span>`)}
            </span>
            <span class="muted tiny ups">
              ${o.upgrades.major?d`<b class="amber">${o.upgrades.major} major</b> · `:u}${o.upgrades.minor} minor
            </span>
          </div>`)}
      </div>
    </section>`}_credentials(e){let V=e.credentials;if(V.length===0)return u;let r=this._allCredentials?V:V.slice(0,h8);return d`<section class="panel card">
      <div class="row">
        <span class="cyan">${h(R4,24)}</span>
        <h2 class="heading">Entra credentials</h2>
        <span class="spacer"></span>
        ${e.credentials_checked?d`<span class="label">Checked ${x1(M3(e.credentials_checked),this.now)}</span>`:u}
      </div>
      <div class="list">
        ${r.map(o=>d`<div class="item">
            <div class="grow">
              <p class="ellipsis"><b>${o.app}</b></p>
              <p class="muted tiny ellipsis">${o.kind} · ${o.name}</p>
            </div>
            <span class="chip ${v8(o)}">${x8(o.days_left)}</span>
          </div>`)}
      </div>
      ${V.length>h8?d`<button class="btn toggle" @click=${()=>this._allCredentials=!this._allCredentials}>
            ${this._allCredentials?"Show fewer":`Show all ${V.length}`}
          </button>`:u}
    </section>`}render(){let e=this._data;if(!e)return this._error?d`<section class="panel empty-card">Couldn't load the Servers page.</section>`:d`<section class="panel empty-card">Loading servers…</section>`;let V=e.grafana,r=V?.hosts??[],{pings:o,rest:n}=A8(r.map(s=>s.host),e.checks);return d`
      ${this._summary(e)}
      ${V?this._alerts(V):u}
      ${V?this._hosts(V,o):u}
      ${this._checks(n,o.size>0)}
      ${e.grafana_error?d`<section class="panel card warn"><p class="small">Grafana: ${e.grafana_error}</p></section>`:u}
      ${e.grafana_configured?u:d`<section class="panel empty-card">
            Connect Grafana in Home Panel → Configure → <b>Grafana metrics</b> to see server load, containers, alerts,
            dependencies and Entra credentials.
          </section>`}
      ${V?d`<div class="columns">${this._dependencies(V)} ${this._credentials(V)}</div>`:u}
    `}static{this.styles=[W,q,D`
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
    `]}};U("hp-servers-view",Q0);var n3=20;function f8(a){let e=[];for(let V of Object.values(a.states)){if(!V||k(V.entity_id)!=="sensor"||b(V,"device_class")!=="battery")continue;let r=Number.parseFloat(V.state);if(!Number.isFinite(r))continue;let o=a.entities[V.entity_id]?.device_id;e.push({entity:V,name:o?A1(a,o):N(V),level:r})}return e.sort((V,r)=>V.level-r.level)}var EV=new Set(["update","button","event","scene","notify","image","tts","stt"]);function Z8(a){let e=new Map;for(let r of Object.values(a.entities)){if(!r?.device_id||r.entity_category||r.hidden||EV.has(k(r.entity_id)))continue;let o=a.states[r.entity_id];if(!o)continue;let n=e.get(r.device_id)??{total:0,down:[]};n.total+=1,o.state==="unavailable"&&n.down.push(o.entity_id),e.set(r.device_id,n)}let V=[];for(let[r,o]of e)o.total>0&&o.down.length===o.total&&V.push({deviceId:r,name:A1(a,r),entities:o.down});return V.sort((r,o)=>r.name.localeCompare(o.name))}function g8(a){return Object.values(a.states).filter(e=>e!==void 0&&k(e.entity_id)==="update"&&e.state==="on").sort((e,V)=>N(e).localeCompare(N(V)))}var K0=class extends E{static{this.properties={hass:{attribute:!1},now:{attribute:!1}}}constructor(){super(),this.now=new Date}_sensor(e){return this.hass.states[e]}_updates(){let e=g8(this.hass);return d`<section class="panel card">
      <div class="row">
        <span class=${e.length?"amber":"green"}>${h(j4,24)}</span>
        <h2 class="heading">Updates</h2>
        <span class="spacer"></span>
        <span class="chip ${e.length?"warm":"good"}">${e.length||"Up to date"}</span>
      </div>
      ${e.length===0?d`<p class="empty">Everything is up to date.</p>`:d`<div class="list">
            ${e.map(V=>d`<button class="item link" @click=${()=>i1(this,V.entity_id)}>
                <span class="grow ellipsis">${b(V,"title")||N(V)}</span>
                <span class="muted small">${b(V,"installed_version")??""} → <b class="amber">${b(V,"latest_version")??""}</b></span>
              </button>`)}
          </div>
          <p class="muted tiny">Tap an update to read its release notes and install it.</p>`}
    </section>`}_when(e){if(!R(e))return"\u2013";let V=new Date(e.state);if(!Number.isFinite(V.getTime()))return e.state;let r=this.hass.config.time_zone;return`${S2(V,this.now,r)} ${j(V,r)}`}_backups(){let e=this._sensor("sensor.backup_last_successful_automatic_backup"),V=this._sensor("sensor.backup_next_scheduled_automatic_backup"),r=this._sensor("sensor.backup_last_successful_automatic_backup_size"),o=this._sensor("sensor.backup_backup_manager_state");if(!e&&!V)return u;let n=R(e)?new Date(e.state):null,s=!n||this.now.getTime()-n.getTime()>2*864e5,A=p=>p?this.hass.formatEntityState?.(p)??p.state:"\u2013";return d`<section class="panel card">
      <div class="row">
        <span class=${s?"red":"green"}>${h(c4,24)}</span>
        <h2 class="heading">Backups</h2>
        <span class="spacer"></span>
        <span class="chip ${s?"bad":"good"}">${s?"Overdue":"OK"}</span>
      </div>
      <div class="facts">
        <div class="tile"><p class="label">Last backup</p><p class="stat">${n?x1(n.toISOString(),this.now):"Never"}</p></div>
        <div class="tile"><p class="label">Next</p><p class="stat">${this._when(V)}</p></div>
        <div class="tile"><p class="label">Size</p><p class="stat">${R(r)?`${Number(r.state).toFixed(0)} MiB`:"\u2013"}</p></div>
        <div class="tile"><p class="label">Status</p><p class="stat">${A(o)}</p></div>
      </div>
    </section>`}_network(){let e=Object.values(this.hass.states).find(n=>n!==void 0&&k(n.entity_id)==="binary_sensor"&&n.entity_id.includes("wan_status")),V=Object.values(this.hass.states).filter(n=>n!==void 0&&b(n,"device_class")==="data_rate"&&k(n.entity_id)==="sensor");if(!e&&V.length===0)return u;let r=e?.state==="on",o=n=>{let s=Number.parseFloat(n.state),A=b(n,"unit_of_measurement")??"",p={"B/s":1,"KiB/s":1024,"kB/s":1e3,"MiB/s":1024**2,"MB/s":1e3**2};return Number.isFinite(s)?s*(p[A]??1):0};return d`<section class="panel card">
      <div class="row">
        <span class=${r?"green":"red"}>${h(V9,24)}</span>
        <h2 class="heading">Internet</h2>
        <span class="spacer"></span>
        ${e?d`<span class="chip ${r?"good":"bad"}">${r?"Connected":"Down"}</span>`:u}
      </div>
      <div class="facts">
        ${V.map(n=>d`<div class="tile">
            <p class="label">${N(n).replace(/^.*?(download|upload)/i,"$1")}</p>
            <p class="stat">${R(n)?g2(o(n)):"\u2013"}</p>
          </div>`)}
      </div>
    </section>`}_offline(){let e=Z8(this.hass);return d`<section class="panel card">
      <div class="row">
        <span class=${e.length?"red":"green"}>${h(e.length?q3:Z4,24)}</span>
        <h2 class="heading">Devices</h2>
        <span class="spacer"></span>
        <span class="chip ${e.length?"bad":"good"}">${e.length?`${e.length} offline`:"All online"}</span>
      </div>
      ${e.length===0?d`<p class="empty">Every device is responding.</p>`:d`<div class="list">
            ${e.map(V=>d`<button class="item link" @click=${()=>V.entities[0]&&i1(this,V.entities[0])}>
                <span class="red">${h(q3,18)}</span>
                <span class="grow ellipsis">${V.name}</span>
                <span class="muted tiny">${V.entities.length} entit${V.entities.length===1?"y":"ies"}</span>
              </button>`)}
          </div>`}
    </section>`}_batteries(){let e=f8(this.hass);if(e.length===0)return u;let V=e.filter(r=>r.level<=n3).length;return d`<section class="panel card">
      <div class="row">
        <span class=${V?"red":"green"}>${h(V?x4:x2,24)}</span>
        <h2 class="heading">Batteries</h2>
        <span class="spacer"></span>
        <span class="chip ${V?"bad":"good"}">${V?`${V} low`:"All good"}</span>
      </div>
      <div class="list">
        ${e.map(r=>d`<div class="item">
            <div class="grow">
              <div class="row"><span class="grow ellipsis">${r.name}</span><b class=${r.level<=n3?"red":""}>${r.level}%</b></div>
              <div class="meter ${r.level<=n3?"bad":r.level<=40?"warm":""}"><div style="width:${r.level}%"></div></div>
            </div>
          </div>`)}
      </div>
    </section>`}render(){return d`
      <div class="columns">${this._updates()} ${this._backups()}</div>
      <div class="columns">${this._offline()} ${this._batteries()} ${this._network()}</div>
    `}static{this.styles=[W,q,D`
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
    `]}};U("hp-system-view",K0);function q1(a,e){return a?.attributes[e]}var j0=class extends E{static{this.properties={hass:{attribute:!1},config:{attribute:!1},hourly:{attribute:!1},daily:{attribute:!1},nowcast:{attribute:!1}}}constructor(){super(),this.hourly=[],this.daily=[]}_nowcastChart(e){let V=this.hass.config.time_zone,r=Math.max(1,...e.steps.map(o=>o.precipitation));return d`
      <div class="nowcast">
        ${e.steps.map((o,n)=>d`<div class="bar-col" title="${o.precipitation} mm">
            <div class="bar" style="height:${Math.max(2,o.precipitation/r*100)}%"></div>
            <span>${n%2===0?a5(o.time,V):""}</span>
          </div>`)}
      </div>
    `}_daily(){if(this.daily.length===0)return u;let e=this.daily.map(A=>A.templow??A.temperature??0),V=this.daily.map(A=>A.temperature??0),r=Math.min(...e),o=Math.max(...V),n=Math.max(1,o-r),s=this.hass.config.time_zone;return d`
      <section class="panel card">
        <h2 class="heading">Next 7 days</h2>
        <ul class="days">
          ${this.daily.slice(0,7).map((A,p)=>{let c=A.templow??A.temperature??0,f=A.temperature??c;return d`<li>
              <span class="day">${p===0?"Today":j9(A.datetime,s)}</span>
              <span class="dicon">${h(M2(A.condition),22,a2(A.condition))}</span>
              <span class="low">${Math.round(c)}°</span>
              <span class="range">
                <span style="left:${(c-r)/n*100}%;right:${100-(f-r)/n*100}%"></span>
              </span>
              <span class="high">${Math.round(f)}°</span>
              <span class="pp">${A.precipitation?`${A.precipitation} mm`:""}</span>
            </li>`})}
        </ul>
      </section>
    `}render(){let e=this.config.weather_entity?this.hass.states[this.config.weather_entity]:void 0,V=this.hass.config.time_zone,r=q1(e,"wind_bearing");return d`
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
                    <span class="cond">${h(M2(e.state),60)}</span>
                    <div>
                      <p class="display big">${q1(e,"temperature")??"\u2013"}<small> °C</small></p>
                      <p class="muted">${a2(e.state)}</p>
                    </div>
                  </div>
                  <div class="facts">
                    <div class="tile"><p class="label">Humidity</p><p class="stat">${q1(e,"humidity")??"\u2013"} %</p></div>
                    <div class="tile">
                      <p class="label">Wind</p>
                      <p class="stat">${h(C5,16)} ${q1(e,"wind_speed")??"\u2013"} ${q1(e,"wind_speed_unit")??""}${r!==void 0?` ${Y9(r)}`:""}</p>
                    </div>
                    <div class="tile"><p class="label">Pressure</p><p class="stat">${q1(e,"pressure")??"\u2013"} ${q1(e,"pressure_unit")??""}</p></div>
                    <div class="tile"><p class="label">Dew point</p><p class="stat">${q1(e,"dew_point")??"\u2013"}°</p></div>
                  </div>`:d`<p class="empty">Choose a weather entity in the integration's settings.</p>`}
          </section>
          <section class="panel card">
            <div class="row"><h2 class="heading">Rain · next 3 hours</h2>${h(n9,18)}</div>
            ${this.nowcast?d`<p class="summary ${this.nowcast.raining_now?"wet":""}">${this.nowcast.summary}</p>
                  ${this._nowcastChart(this.nowcast)}`:d`<p class="empty">Loading the rain forecast…</p>`}
          </section>
        </div>
      </div>
      ${this.hourly.length?d`<section class="panel card">
            <h2 class="heading">Next 24 hours</h2>
            <div class="hours">
              ${this.hourly.slice(0,24).map(o=>d`<div>
                  <span class="muted">${a5(o.datetime,V)}</span>
                  ${h(M2(o.condition),22)}
                  <b>${o.temperature!==void 0?Math.round(o.temperature):"\u2013"}°</b>
                  <span class="rain">${o.precipitation??0} mm</span>
                </div>`)}
            </div>
          </section>`:u}
      ${this._daily()}
    `}static{this.styles=[W,D`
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
    `]}};U("hp-weather-view",j0);var b8=[{id:"overview",label:"Overview",icon:o9},{id:"lighting",label:"Lighting",icon:D4},{id:"climate",label:"Climate",icon:r9},{id:"appliances",label:"Appliances",icon:G5},{id:"security",label:"Security",icon:L9},{id:"cleaning",label:"Cleaning",icon:X2},{id:"media",label:"Media",icon:Y4},{id:"calendar",label:"Calendar",icon:K2},{id:"weather",label:"Weather",icon:c9},{id:"servers",label:"Servers",icon:J2,admin:!0},{id:"system",label:"System",icon:y4,admin:!0}],S8="home-panel:page";function _8(a){return b8.some(e=>e.id===a)}var RV=15e3,FV=10*6e4,q0=class extends E{constructor(){super();this._unsubs=[];this._started=!1;this.narrow=!1;let V=window.localStorage.getItem(S8);this._page=_8(V)?V:"overview",this._hourly=[],this._daily=[],this._now=new Date,G9()}static{this.properties={hass:{attribute:!1},narrow:{type:Boolean},_page:{state:!0},_config:{state:!0},_configError:{state:!0},_hourly:{state:!0},_daily:{state:!0},_nowcast:{state:!0},_now:{state:!0}}}connectedCallback(){super.connectedCallback(),this._clock=window.setInterval(()=>{this._now=new Date},RV),this._started&&this._start()}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._clock),this._stop()}willUpdate(V){V.has("hass")&&this.hass&&!this._started&&(this._started=!0,this._start())}updated(V){(V.has("_page")||V.has("narrow"))&&this.renderRoot.querySelector(".tabs .active")?.scrollIntoView({inline:"center",block:"nearest"})}_start(){this._loadConfig(),this._loadNowcast(),window.clearInterval(this._nowcastTimer),this._nowcastTimer=window.setInterval(()=>{this._loadNowcast()},FV)}_stop(){window.clearInterval(this._nowcastTimer);for(let V of this._unsubs)V.then(r=>r()).catch(()=>{});this._unsubs=[]}async _loadConfig(){if(this.hass)try{this._config=await this.hass.callWS({type:"home_panel/config"}),this._configError=void 0,this._subscribeForecasts()}catch(V){this._configError="Home Panel isn't set up. Add the Home Panel integration in Settings.",console.warn("home-panel: config",V)}}_subscribeForecasts(){let V=this.hass,r=this._config?.weather_entity;if(!(!V||!r))for(let o of["hourly","daily"])this._unsubs.push(V.connection.subscribeMessage(n=>{let s=n.forecast??[];o==="hourly"?this._hourly=s:this._daily=s},{type:"weather/subscribe_forecast",entity_id:r,forecast_type:o}).catch(n=>(console.warn(`home-panel: ${o} forecast`,n),()=>{})))}async _loadNowcast(){if(this.hass)try{this._nowcast=await this.hass.callWS({type:"home_panel/nowcast"})}catch(V){console.warn("home-panel: nowcast",V)}}_pages(){let V=this.hass?.user?.is_admin===!0;return b8.filter(r=>!r.admin||V)}_go(V){this._page=V,window.localStorage.setItem(S8,V),this.renderRoot.querySelector("main")?.scrollTo({top:0})}_onNavigate(V){_8(V.detail)&&this._go(V.detail)}_toggleMenu(){this.dispatchEvent(new Event("hass-toggle-menu",{bubbles:!0,composed:!0}))}_unavailableCount(){if(!this.hass)return 0;let V=[...this._config?.heater_entities??[],...this._config?.control_entities??[],...this._config?.status_entities??[]];return new Set(V).size===0?0:[...new Set(V)].filter(r=>{let o=this.hass?.states[r]?.state;return o===void 0||o==="unavailable"}).length}_header(){let V=this.hass;if(!V)return u;let r=V.config.time_zone,o=this._config?.weather_entity?V.states[this._config.weather_entity]:void 0,n=V.user?.name?.split(" ")[0];return d`
      <header class="panel header">
        ${this.narrow?d`<button class="icon-btn" @click=${this._toggleMenu} aria-label="Open Home Assistant menu">${h(Q4)}</button>`:u}
        <span class="brand display">${this.narrow?j(this._now,r):"HOME"}</span>
        <span class="muted greet">${q9(this._now,r)}${n?`, ${n}`:""}</span>
        <span class="spacer"></span>
        ${o?d`<span class="fact"><span class="label">Outside</span> ${o.attributes.temperature} °C · ${a2(o.state)}</span>
              <span class="fact wide"><span class="label">Humidity</span> ${o.attributes.humidity} %</span>
              <span class="fact wide"><span class="label">Wind</span> ${o.attributes.wind_speed} ${o.attributes.wind_speed_unit}</span>`:u}
      </header>
    `}_nav(){let V=this.hass?.config.time_zone,r=this._unavailableCount();return d`
      <nav class="panel nav" aria-label="Home Panel pages">
        <div class="logo">${h(E4,40)}</div>
        ${this._pages().map(o=>d`<button
            class="nav-btn ${this._page===o.id?"active":""}"
            aria-current=${this._page===o.id?"page":"false"}
            @click=${()=>this._go(o.id)}
          >
            ${h(o.icon,20)}<span>${o.label}</span>
          </button>`)}
        <span class="spacer"></span>
        <div class="clock">
          <p class="display time">${j(this._now,V)}</p>
          <p class="muted date">${K9(this._now,V)}</p>
        </div>
        <div class="status">
          <span><b class="ok">●</b> Home Assistant connected</span>
          ${r?d`<span><b class="warn">●</b> ${r} panel device${r===1?"":"s"} offline</span>`:d`<span><b class="ok">●</b> All panel devices online</span>`}
        </div>
      </nav>
    `}_view(V){let r=this.hass;if(!r)return u;switch(this._pages().some(n=>n.id===this._page)?this._page:"overview"){case"lighting":return d`<hp-lighting-view .hass=${r}></hp-lighting-view>`;case"climate":return d`<hp-climate-view .hass=${r} .config=${V} .now=${this._now}></hp-climate-view>`;case"appliances":return d`<hp-appliances-view .hass=${r} .config=${V} .now=${this._now}></hp-appliances-view>`;case"security":return d`<hp-security-view .hass=${r} .config=${V} .now=${this._now}></hp-security-view>`;case"cleaning":return d`<hp-cleaning-view .hass=${r}></hp-cleaning-view>`;case"media":return d`<hp-media-view .hass=${r} .config=${V} .now=${this._now}></hp-media-view>`;case"calendar":return d`<hp-calendar-view .hass=${r} .config=${V} .now=${this._now}></hp-calendar-view>`;case"servers":return d`<hp-servers-view .hass=${r} .now=${this._now}></hp-servers-view>`;case"system":return d`<hp-system-view .hass=${r} .now=${this._now}></hp-system-view>`;case"weather":return d`<hp-weather-view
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
        ></hp-overview>`}}render(){if(!this.hass)return u;let V=this._configError?d`<section class="panel notice">${this._configError}</section>`:this._config?this._view(this._config):d`<section class="panel notice">Loading…</section>`;return d`
      <div class="layout ${this.narrow?"narrow":""}">
        ${this.narrow?u:this._nav()}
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
              </div>`:u}
          ${V}
        </main>
      </div>
    `}static{this.styles=[W,D`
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
    `]}};U("home-panel",q0);export{q0 as HomePanel};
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
