const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/webgl-device-jTiWI9k9.js","assets/index-C3k8tA3r.js","assets/index-CE1riiNx.css"])))=>i.map(i=>d[i]);
var $h=Object.defineProperty;var Xh=(t,e,i)=>e in t?$h(t,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):t[e]=i;var S=(t,e,i)=>Xh(t,typeof e!="symbol"?e+"":e,i);import{g as Yh,a as Kh,_ as La}from"./index-C3k8tA3r.js";var Jo="http://www.w3.org/1999/xhtml",Wa={svg:"http://www.w3.org/2000/svg",xhtml:Jo,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function Dr(t){var e=t+="",i=e.indexOf(":");return i>=0&&(e=t.slice(0,i))!=="xmlns"&&(t=t.slice(i+1)),Wa.hasOwnProperty(e)?{space:Wa[e],local:t}:t}function jh(t){return function(){var e=this.ownerDocument,i=this.namespaceURI;return i===Jo&&e.documentElement.namespaceURI===Jo?e.createElement(t):e.createElementNS(i,t)}}function qh(t){return function(){return this.ownerDocument.createElementNS(t.space,t.local)}}function Gc(t){var e=Dr(t);return(e.local?qh:jh)(e)}function Zh(){}function Fs(t){return t==null?Zh:function(){return this.querySelector(t)}}function Gh(t){typeof t!="function"&&(t=Fs(t));for(var e=this._groups,i=e.length,n=new Array(i),r=0;r<i;++r)for(var o=e[r],s=o.length,a=n[r]=new Array(s),l,c,d=0;d<s;++d)(l=o[d])&&(c=t.call(l,l.__data__,d,o))&&("__data__"in l&&(c.__data__=l.__data__),a[d]=c);return new Ve(n,this._parents)}function Qh(t){return t==null?[]:Array.isArray(t)?t:Array.from(t)}function Jh(){return[]}function Qc(t){return t==null?Jh:function(){return this.querySelectorAll(t)}}function ef(t){return function(){return Qh(t.apply(this,arguments))}}function tf(t){typeof t=="function"?t=ef(t):t=Qc(t);for(var e=this._groups,i=e.length,n=[],r=[],o=0;o<i;++o)for(var s=e[o],a=s.length,l,c=0;c<a;++c)(l=s[c])&&(n.push(t.call(l,l.__data__,c,s)),r.push(l));return new Ve(n,r)}function Jc(t){return function(){return this.matches(t)}}function ed(t){return function(e){return e.matches(t)}}var nf=Array.prototype.find;function rf(t){return function(){return nf.call(this.children,t)}}function of(){return this.firstElementChild}function sf(t){return this.select(t==null?of:rf(typeof t=="function"?t:ed(t)))}var af=Array.prototype.filter;function lf(){return Array.from(this.children)}function cf(t){return function(){return af.call(this.children,t)}}function df(t){return this.selectAll(t==null?lf:cf(typeof t=="function"?t:ed(t)))}function uf(t){typeof t!="function"&&(t=Jc(t));for(var e=this._groups,i=e.length,n=new Array(i),r=0;r<i;++r)for(var o=e[r],s=o.length,a=n[r]=[],l,c=0;c<s;++c)(l=o[c])&&t.call(l,l.__data__,c,o)&&a.push(l);return new Ve(n,this._parents)}function td(t){return new Array(t.length)}function hf(){return new Ve(this._enter||this._groups.map(td),this._parents)}function nr(t,e){this.ownerDocument=t.ownerDocument,this.namespaceURI=t.namespaceURI,this._next=null,this._parent=t,this.__data__=e}nr.prototype={constructor:nr,appendChild:function(t){return this._parent.insertBefore(t,this._next)},insertBefore:function(t,e){return this._parent.insertBefore(t,e)},querySelector:function(t){return this._parent.querySelector(t)},querySelectorAll:function(t){return this._parent.querySelectorAll(t)}};function ff(t){return function(){return t}}function pf(t,e,i,n,r,o){for(var s=0,a,l=e.length,c=o.length;s<c;++s)(a=e[s])?(a.__data__=o[s],n[s]=a):i[s]=new nr(t,o[s]);for(;s<l;++s)(a=e[s])&&(r[s]=a)}function gf(t,e,i,n,r,o,s){var a,l,c=new Map,d=e.length,u=o.length,h=new Array(d),p;for(a=0;a<d;++a)(l=e[a])&&(h[a]=p=s.call(l,l.__data__,a,e)+"",c.has(p)?r[a]=l:c.set(p,l));for(a=0;a<u;++a)p=s.call(t,o[a],a,o)+"",(l=c.get(p))?(n[a]=l,l.__data__=o[a],c.delete(p)):i[a]=new nr(t,o[a]);for(a=0;a<d;++a)(l=e[a])&&c.get(h[a])===l&&(r[a]=l)}function mf(t){return t.__data__}function Sf(t,e){if(!arguments.length)return Array.from(this,mf);var i=e?gf:pf,n=this._parents,r=this._groups;typeof t!="function"&&(t=ff(t));for(var o=r.length,s=new Array(o),a=new Array(o),l=new Array(o),c=0;c<o;++c){var d=n[c],u=r[c],h=u.length,p=xf(t.call(d,d&&d.__data__,c,n)),g=p.length,y=a[c]=new Array(g),P=s[c]=new Array(g),b=l[c]=new Array(h);i(d,u,y,P,b,p,e);for(var k=0,I=0,x,T;k<g;++k)if(x=y[k]){for(k>=I&&(I=k+1);!(T=P[I])&&++I<g;);x._next=T||null}}return s=new Ve(s,n),s._enter=a,s._exit=l,s}function xf(t){return typeof t=="object"&&"length"in t?t:Array.from(t)}function vf(){return new Ve(this._exit||this._groups.map(td),this._parents)}function yf(t,e,i){var n=this.enter(),r=this,o=this.exit();return typeof t=="function"?(n=t(n),n&&(n=n.selection())):n=n.append(t+""),e!=null&&(r=e(r),r&&(r=r.selection())),i==null?o.remove():i(o),n&&r?n.merge(r).order():r}function _f(t){for(var e=t.selection?t.selection():t,i=this._groups,n=e._groups,r=i.length,o=n.length,s=Math.min(r,o),a=new Array(r),l=0;l<s;++l)for(var c=i[l],d=n[l],u=c.length,h=a[l]=new Array(u),p,g=0;g<u;++g)(p=c[g]||d[g])&&(h[g]=p);for(;l<r;++l)a[l]=i[l];return new Ve(a,this._parents)}function Tf(){for(var t=this._groups,e=-1,i=t.length;++e<i;)for(var n=t[e],r=n.length-1,o=n[r],s;--r>=0;)(s=n[r])&&(o&&s.compareDocumentPosition(o)^4&&o.parentNode.insertBefore(s,o),o=s);return this}function bf(t){t||(t=Pf);function e(u,h){return u&&h?t(u.__data__,h.__data__):!u-!h}for(var i=this._groups,n=i.length,r=new Array(n),o=0;o<n;++o){for(var s=i[o],a=s.length,l=r[o]=new Array(a),c,d=0;d<a;++d)(c=s[d])&&(l[d]=c);l.sort(e)}return new Ve(r,this._parents).order()}function Pf(t,e){return t<e?-1:t>e?1:t>=e?0:NaN}function Cf(){var t=arguments[0];return arguments[0]=this,t.apply(null,arguments),this}function Af(){return Array.from(this)}function Rf(){for(var t=this._groups,e=0,i=t.length;e<i;++e)for(var n=t[e],r=0,o=n.length;r<o;++r){var s=n[r];if(s)return s}return null}function wf(){let t=0;for(const e of this)++t;return t}function kf(){return!this.node()}function Ef(t){for(var e=this._groups,i=0,n=e.length;i<n;++i)for(var r=e[i],o=0,s=r.length,a;o<s;++o)(a=r[o])&&t.call(a,a.__data__,o,r);return this}function If(t){return function(){this.removeAttribute(t)}}function Df(t){return function(){this.removeAttributeNS(t.space,t.local)}}function Ff(t,e){return function(){this.setAttribute(t,e)}}function Nf(t,e){return function(){this.setAttributeNS(t.space,t.local,e)}}function Mf(t,e){return function(){var i=e.apply(this,arguments);i==null?this.removeAttribute(t):this.setAttribute(t,i)}}function Of(t,e){return function(){var i=e.apply(this,arguments);i==null?this.removeAttributeNS(t.space,t.local):this.setAttributeNS(t.space,t.local,i)}}function Bf(t,e){var i=Dr(t);if(arguments.length<2){var n=this.node();return i.local?n.getAttributeNS(i.space,i.local):n.getAttribute(i)}return this.each((e==null?i.local?Df:If:typeof e=="function"?i.local?Of:Mf:i.local?Nf:Ff)(i,e))}function id(t){return t.ownerDocument&&t.ownerDocument.defaultView||t.document&&t||t.defaultView}function Uf(t){return function(){this.style.removeProperty(t)}}function zf(t,e,i){return function(){this.style.setProperty(t,e,i)}}function Lf(t,e,i){return function(){var n=e.apply(this,arguments);n==null?this.style.removeProperty(t):this.style.setProperty(t,n,i)}}function Wf(t,e,i){return arguments.length>1?this.each((e==null?Uf:typeof e=="function"?Lf:zf)(t,e,i??"")):fi(this.node(),t)}function fi(t,e){return t.style.getPropertyValue(e)||id(t).getComputedStyle(t,null).getPropertyValue(e)}function Vf(t){return function(){delete this[t]}}function Hf(t,e){return function(){this[t]=e}}function $f(t,e){return function(){var i=e.apply(this,arguments);i==null?delete this[t]:this[t]=i}}function Xf(t,e){return arguments.length>1?this.each((e==null?Vf:typeof e=="function"?$f:Hf)(t,e)):this.node()[t]}function nd(t){return t.trim().split(/^|\s+/)}function Ns(t){return t.classList||new rd(t)}function rd(t){this._node=t,this._names=nd(t.getAttribute("class")||"")}rd.prototype={add:function(t){var e=this._names.indexOf(t);e<0&&(this._names.push(t),this._node.setAttribute("class",this._names.join(" ")))},remove:function(t){var e=this._names.indexOf(t);e>=0&&(this._names.splice(e,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(t){return this._names.indexOf(t)>=0}};function od(t,e){for(var i=Ns(t),n=-1,r=e.length;++n<r;)i.add(e[n])}function sd(t,e){for(var i=Ns(t),n=-1,r=e.length;++n<r;)i.remove(e[n])}function Yf(t){return function(){od(this,t)}}function Kf(t){return function(){sd(this,t)}}function jf(t,e){return function(){(e.apply(this,arguments)?od:sd)(this,t)}}function qf(t,e){var i=nd(t+"");if(arguments.length<2){for(var n=Ns(this.node()),r=-1,o=i.length;++r<o;)if(!n.contains(i[r]))return!1;return!0}return this.each((typeof e=="function"?jf:e?Yf:Kf)(i,e))}function Zf(){this.textContent=""}function Gf(t){return function(){this.textContent=t}}function Qf(t){return function(){var e=t.apply(this,arguments);this.textContent=e??""}}function Jf(t){return arguments.length?this.each(t==null?Zf:(typeof t=="function"?Qf:Gf)(t)):this.node().textContent}function ep(){this.innerHTML=""}function tp(t){return function(){this.innerHTML=t}}function ip(t){return function(){var e=t.apply(this,arguments);this.innerHTML=e??""}}function np(t){return arguments.length?this.each(t==null?ep:(typeof t=="function"?ip:tp)(t)):this.node().innerHTML}function rp(){this.nextSibling&&this.parentNode.appendChild(this)}function op(){return this.each(rp)}function sp(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function ap(){return this.each(sp)}function lp(t){var e=typeof t=="function"?t:Gc(t);return this.select(function(){return this.appendChild(e.apply(this,arguments))})}function cp(){return null}function dp(t,e){var i=typeof t=="function"?t:Gc(t),n=e==null?cp:typeof e=="function"?e:Fs(e);return this.select(function(){return this.insertBefore(i.apply(this,arguments),n.apply(this,arguments)||null)})}function up(){var t=this.parentNode;t&&t.removeChild(this)}function hp(){return this.each(up)}function fp(){var t=this.cloneNode(!1),e=this.parentNode;return e?e.insertBefore(t,this.nextSibling):t}function pp(){var t=this.cloneNode(!0),e=this.parentNode;return e?e.insertBefore(t,this.nextSibling):t}function gp(t){return this.select(t?pp:fp)}function mp(t){return arguments.length?this.property("__data__",t):this.node().__data__}function Sp(t){return function(e){t.call(this,e,this.__data__)}}function xp(t){return t.trim().split(/^|\s+/).map(function(e){var i="",n=e.indexOf(".");return n>=0&&(i=e.slice(n+1),e=e.slice(0,n)),{type:e,name:i}})}function vp(t){return function(){var e=this.__on;if(e){for(var i=0,n=-1,r=e.length,o;i<r;++i)o=e[i],(!t.type||o.type===t.type)&&o.name===t.name?this.removeEventListener(o.type,o.listener,o.options):e[++n]=o;++n?e.length=n:delete this.__on}}}function yp(t,e,i){return function(){var n=this.__on,r,o=Sp(e);if(n){for(var s=0,a=n.length;s<a;++s)if((r=n[s]).type===t.type&&r.name===t.name){this.removeEventListener(r.type,r.listener,r.options),this.addEventListener(r.type,r.listener=o,r.options=i),r.value=e;return}}this.addEventListener(t.type,o,i),r={type:t.type,name:t.name,value:e,listener:o,options:i},n?n.push(r):this.__on=[r]}}function _p(t,e,i){var n=xp(t+""),r,o=n.length,s;if(arguments.length<2){var a=this.node().__on;if(a){for(var l=0,c=a.length,d;l<c;++l)for(r=0,d=a[l];r<o;++r)if((s=n[r]).type===d.type&&s.name===d.name)return d.value}return}for(a=e?yp:vp,r=0;r<o;++r)this.each(a(n[r],e,i));return this}function ad(t,e,i){var n=id(t),r=n.CustomEvent;typeof r=="function"?r=new r(e,i):(r=n.document.createEvent("Event"),i?(r.initEvent(e,i.bubbles,i.cancelable),r.detail=i.detail):r.initEvent(e,!1,!1)),t.dispatchEvent(r)}function Tp(t,e){return function(){return ad(this,t,e)}}function bp(t,e){return function(){return ad(this,t,e.apply(this,arguments))}}function Pp(t,e){return this.each((typeof e=="function"?bp:Tp)(t,e))}function*Cp(){for(var t=this._groups,e=0,i=t.length;e<i;++e)for(var n=t[e],r=0,o=n.length,s;r<o;++r)(s=n[r])&&(yield s)}var ld=[null];function Ve(t,e){this._groups=t,this._parents=e}function an(){return new Ve([[document.documentElement]],ld)}function Ap(){return this}Ve.prototype=an.prototype={constructor:Ve,select:Gh,selectAll:tf,selectChild:sf,selectChildren:df,filter:uf,data:Sf,enter:hf,exit:vf,join:yf,merge:_f,selection:Ap,order:Tf,sort:bf,call:Cf,nodes:Af,node:Rf,size:wf,empty:kf,each:Ef,attr:Bf,style:Wf,property:Xf,classed:qf,text:Jf,html:np,raise:op,lower:ap,append:lp,insert:dp,remove:hp,clone:gp,datum:mp,on:_p,dispatch:Pp,[Symbol.iterator]:Cp};function be(t){return typeof t=="string"?new Ve([[document.querySelector(t)]],[document.documentElement]):new Ve([[t]],ld)}var Rp=0;function Va(){this._="@"+(++Rp).toString(36)}Va.prototype={constructor:Va,get:function(t){for(var e=this._;!(e in t);)if(!(t=t.parentNode))return;return t[e]},set:function(t,e){return t[this._]=e},remove:function(t){return this._ in t&&delete t[this._]},toString:function(){return this._}};function wp(t){let e;for(;e=t.sourceEvent;)t=e;return t}function gt(t,e){if(t=wp(t),e===void 0&&(e=t.currentTarget),e){var i=e.ownerSVGElement||e;if(i.createSVGPoint){var n=i.createSVGPoint();return n.x=t.clientX,n.y=t.clientY,n=n.matrixTransform(e.getScreenCTM().inverse()),[n.x,n.y]}if(e.getBoundingClientRect){var r=e.getBoundingClientRect();return[t.clientX-r.left-e.clientLeft,t.clientY-r.top-e.clientTop]}}return[t.pageX,t.pageY]}var kp={value:()=>{}};function Fr(){for(var t=0,e=arguments.length,i={},n;t<e;++t){if(!(n=arguments[t]+"")||n in i||/[\s.]/.test(n))throw new Error("illegal type: "+n);i[n]=[]}return new Hn(i)}function Hn(t){this._=t}function Ep(t,e){return t.trim().split(/^|\s+/).map(function(i){var n="",r=i.indexOf(".");if(r>=0&&(n=i.slice(r+1),i=i.slice(0,r)),i&&!e.hasOwnProperty(i))throw new Error("unknown type: "+i);return{type:i,name:n}})}Hn.prototype=Fr.prototype={constructor:Hn,on:function(t,e){var i=this._,n=Ep(t+"",i),r,o=-1,s=n.length;if(arguments.length<2){for(;++o<s;)if((r=(t=n[o]).type)&&(r=Ip(i[r],t.name)))return r;return}if(e!=null&&typeof e!="function")throw new Error("invalid callback: "+e);for(;++o<s;)if(r=(t=n[o]).type)i[r]=Ha(i[r],t.name,e);else if(e==null)for(r in i)i[r]=Ha(i[r],t.name,null);return this},copy:function(){var t={},e=this._;for(var i in e)t[i]=e[i].slice();return new Hn(t)},call:function(t,e){if((r=arguments.length-2)>0)for(var i=new Array(r),n=0,r,o;n<r;++n)i[n]=arguments[n+2];if(!this._.hasOwnProperty(t))throw new Error("unknown type: "+t);for(o=this._[t],n=0,r=o.length;n<r;++n)o[n].value.apply(e,i)},apply:function(t,e,i){if(!this._.hasOwnProperty(t))throw new Error("unknown type: "+t);for(var n=this._[t],r=0,o=n.length;r<o;++r)n[r].value.apply(e,i)}};function Ip(t,e){for(var i=0,n=t.length,r;i<n;++i)if((r=t[i]).name===e)return r.value}function Ha(t,e,i){for(var n=0,r=t.length;n<r;++n)if(t[n].name===e){t[n]=kp,t=t.slice(0,n).concat(t.slice(n+1));break}return i!=null&&t.push({name:e,value:i}),t}var pi=0,Wi=0,ki=0,cd=1e3,rr,Vi,or=0,$t=0,Nr=0,Zi=typeof performance=="object"&&performance.now?performance:Date,dd=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(t){setTimeout(t,17)};function Ms(){return $t||(dd(Dp),$t=Zi.now()+Nr)}function Dp(){$t=0}function sr(){this._call=this._time=this._next=null}sr.prototype=ud.prototype={constructor:sr,restart:function(t,e,i){if(typeof t!="function")throw new TypeError("callback is not a function");i=(i==null?Ms():+i)+(e==null?0:+e),!this._next&&Vi!==this&&(Vi?Vi._next=this:rr=this,Vi=this),this._call=t,this._time=i,es()},stop:function(){this._call&&(this._call=null,this._time=1/0,es())}};function ud(t,e,i){var n=new sr;return n.restart(t,e,i),n}function Fp(){Ms(),++pi;for(var t=rr,e;t;)(e=$t-t._time)>=0&&t._call.call(void 0,e),t=t._next;--pi}function $a(){$t=(or=Zi.now())+Nr,pi=Wi=0;try{Fp()}finally{pi=0,Mp(),$t=0}}function Np(){var t=Zi.now(),e=t-or;e>cd&&(Nr-=e,or=t)}function Mp(){for(var t,e=rr,i,n=1/0;e;)e._call?(n>e._time&&(n=e._time),t=e,e=e._next):(i=e._next,e._next=null,e=t?t._next=i:rr=i);Vi=t,es(n)}function es(t){if(!pi){Wi&&(Wi=clearTimeout(Wi));var e=t-$t;e>24?(t<1/0&&(Wi=setTimeout($a,Math.ceil(t-Zi.now()-Nr)+1)),ki&&(ki=clearInterval(ki))):(ki||(or=Zi.now(),ki=setInterval(Np,cd)),pi=1,dd($a))}}function Xa(t,e,i){var n=new sr;return e=e==null?0:+e,n.restart(r=>{n.stop(),t(r+e)},e,i),n}function yi(t,e,i){t.prototype=e.prototype=i,i.constructor=t}function ln(t,e){var i=Object.create(t.prototype);for(var n in e)i[n]=e[n];return i}function It(){}var Xt=.7,gi=1/Xt,si="\\s*([+-]?\\d+)\\s*",Gi="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",st="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",Op=/^#([0-9a-f]{3,8})$/,Bp=new RegExp(`^rgb\\(${si},${si},${si}\\)$`),Up=new RegExp(`^rgb\\(${st},${st},${st}\\)$`),zp=new RegExp(`^rgba\\(${si},${si},${si},${Gi}\\)$`),Lp=new RegExp(`^rgba\\(${st},${st},${st},${Gi}\\)$`),Wp=new RegExp(`^hsl\\(${Gi},${st},${st}\\)$`),Vp=new RegExp(`^hsla\\(${Gi},${st},${st},${Gi}\\)$`),Ya={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};yi(It,wt,{copy(t){return Object.assign(new this.constructor,this,t)},displayable(){return this.rgb().displayable()},hex:Ka,formatHex:Ka,formatHex8:Hp,formatHsl:$p,formatRgb:ja,toString:ja});function Ka(){return this.rgb().formatHex()}function Hp(){return this.rgb().formatHex8()}function $p(){return hd(this).formatHsl()}function ja(){return this.rgb().formatRgb()}function wt(t){var e,i;return t=(t+"").trim().toLowerCase(),(e=Op.exec(t))?(i=e[1].length,e=parseInt(e[1],16),i===6?qa(e):i===3?new Pe(e>>8&15|e>>4&240,e>>4&15|e&240,(e&15)<<4|e&15,1):i===8?Cn(e>>24&255,e>>16&255,e>>8&255,(e&255)/255):i===4?Cn(e>>12&15|e>>8&240,e>>8&15|e>>4&240,e>>4&15|e&240,((e&15)<<4|e&15)/255):null):(e=Bp.exec(t))?new Pe(e[1],e[2],e[3],1):(e=Up.exec(t))?new Pe(e[1]*255/100,e[2]*255/100,e[3]*255/100,1):(e=zp.exec(t))?Cn(e[1],e[2],e[3],e[4]):(e=Lp.exec(t))?Cn(e[1]*255/100,e[2]*255/100,e[3]*255/100,e[4]):(e=Wp.exec(t))?Qa(e[1],e[2]/100,e[3]/100,1):(e=Vp.exec(t))?Qa(e[1],e[2]/100,e[3]/100,e[4]):Ya.hasOwnProperty(t)?qa(Ya[t]):t==="transparent"?new Pe(NaN,NaN,NaN,0):null}function qa(t){return new Pe(t>>16&255,t>>8&255,t&255,1)}function Cn(t,e,i,n){return n<=0&&(t=e=i=NaN),new Pe(t,e,i,n)}function Os(t){return t instanceof It||(t=wt(t)),t?(t=t.rgb(),new Pe(t.r,t.g,t.b,t.opacity)):new Pe}function ts(t,e,i,n){return arguments.length===1?Os(t):new Pe(t,e,i,n??1)}function Pe(t,e,i,n){this.r=+t,this.g=+e,this.b=+i,this.opacity=+n}yi(Pe,ts,ln(It,{brighter(t){return t=t==null?gi:Math.pow(gi,t),new Pe(this.r*t,this.g*t,this.b*t,this.opacity)},darker(t){return t=t==null?Xt:Math.pow(Xt,t),new Pe(this.r*t,this.g*t,this.b*t,this.opacity)},rgb(){return this},clamp(){return new Pe(Vt(this.r),Vt(this.g),Vt(this.b),ar(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Za,formatHex:Za,formatHex8:Xp,formatRgb:Ga,toString:Ga}));function Za(){return`#${Lt(this.r)}${Lt(this.g)}${Lt(this.b)}`}function Xp(){return`#${Lt(this.r)}${Lt(this.g)}${Lt(this.b)}${Lt((isNaN(this.opacity)?1:this.opacity)*255)}`}function Ga(){const t=ar(this.opacity);return`${t===1?"rgb(":"rgba("}${Vt(this.r)}, ${Vt(this.g)}, ${Vt(this.b)}${t===1?")":`, ${t})`}`}function ar(t){return isNaN(t)?1:Math.max(0,Math.min(1,t))}function Vt(t){return Math.max(0,Math.min(255,Math.round(t)||0))}function Lt(t){return t=Vt(t),(t<16?"0":"")+t.toString(16)}function Qa(t,e,i,n){return n<=0?t=e=i=NaN:i<=0||i>=1?t=e=NaN:e<=0&&(t=NaN),new qe(t,e,i,n)}function hd(t){if(t instanceof qe)return new qe(t.h,t.s,t.l,t.opacity);if(t instanceof It||(t=wt(t)),!t)return new qe;if(t instanceof qe)return t;t=t.rgb();var e=t.r/255,i=t.g/255,n=t.b/255,r=Math.min(e,i,n),o=Math.max(e,i,n),s=NaN,a=o-r,l=(o+r)/2;return a?(e===o?s=(i-n)/a+(i<n)*6:i===o?s=(n-e)/a+2:s=(e-i)/a+4,a/=l<.5?o+r:2-o-r,s*=60):a=l>0&&l<1?0:s,new qe(s,a,l,t.opacity)}function Yp(t,e,i,n){return arguments.length===1?hd(t):new qe(t,e,i,n??1)}function qe(t,e,i,n){this.h=+t,this.s=+e,this.l=+i,this.opacity=+n}yi(qe,Yp,ln(It,{brighter(t){return t=t==null?gi:Math.pow(gi,t),new qe(this.h,this.s,this.l*t,this.opacity)},darker(t){return t=t==null?Xt:Math.pow(Xt,t),new qe(this.h,this.s,this.l*t,this.opacity)},rgb(){var t=this.h%360+(this.h<0)*360,e=isNaN(t)||isNaN(this.s)?0:this.s,i=this.l,n=i+(i<.5?i:1-i)*e,r=2*i-n;return new Pe(ho(t>=240?t-240:t+120,r,n),ho(t,r,n),ho(t<120?t+240:t-120,r,n),this.opacity)},clamp(){return new qe(Ja(this.h),An(this.s),An(this.l),ar(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){const t=ar(this.opacity);return`${t===1?"hsl(":"hsla("}${Ja(this.h)}, ${An(this.s)*100}%, ${An(this.l)*100}%${t===1?")":`, ${t})`}`}}));function Ja(t){return t=(t||0)%360,t<0?t+360:t}function An(t){return Math.max(0,Math.min(1,t||0))}function ho(t,e,i){return(t<60?e+(i-e)*t/60:t<180?i:t<240?e+(i-e)*(240-t)/60:e)*255}const fd=Math.PI/180,pd=180/Math.PI,lr=18,gd=.96422,md=1,Sd=.82521,xd=4/29,ai=6/29,vd=3*ai*ai,Kp=ai*ai*ai;function yd(t){if(t instanceof at)return new at(t.l,t.a,t.b,t.opacity);if(t instanceof mt)return _d(t);t instanceof Pe||(t=Os(t));var e=mo(t.r),i=mo(t.g),n=mo(t.b),r=fo((.2225045*e+.7168786*i+.0606169*n)/md),o,s;return e===i&&i===n?o=s=r:(o=fo((.4360747*e+.3850649*i+.1430804*n)/gd),s=fo((.0139322*e+.0971045*i+.7141733*n)/Sd)),new at(116*r-16,500*(o-r),200*(r-s),t.opacity)}function jp(t,e,i,n){return arguments.length===1?yd(t):new at(t,e,i,n??1)}function at(t,e,i,n){this.l=+t,this.a=+e,this.b=+i,this.opacity=+n}yi(at,jp,ln(It,{brighter(t){return new at(this.l+lr*(t??1),this.a,this.b,this.opacity)},darker(t){return new at(this.l-lr*(t??1),this.a,this.b,this.opacity)},rgb(){var t=(this.l+16)/116,e=isNaN(this.a)?t:t+this.a/500,i=isNaN(this.b)?t:t-this.b/200;return e=gd*po(e),t=md*po(t),i=Sd*po(i),new Pe(go(3.1338561*e-1.6168667*t-.4906146*i),go(-.9787684*e+1.9161415*t+.033454*i),go(.0719453*e-.2289914*t+1.4052427*i),this.opacity)}}));function fo(t){return t>Kp?Math.pow(t,1/3):t/vd+xd}function po(t){return t>ai?t*t*t:vd*(t-xd)}function go(t){return 255*(t<=.0031308?12.92*t:1.055*Math.pow(t,1/2.4)-.055)}function mo(t){return(t/=255)<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function qp(t){if(t instanceof mt)return new mt(t.h,t.c,t.l,t.opacity);if(t instanceof at||(t=yd(t)),t.a===0&&t.b===0)return new mt(NaN,0<t.l&&t.l<100?0:NaN,t.l,t.opacity);var e=Math.atan2(t.b,t.a)*pd;return new mt(e<0?e+360:e,Math.sqrt(t.a*t.a+t.b*t.b),t.l,t.opacity)}function Zp(t,e,i,n){return arguments.length===1?qp(t):new mt(t,e,i,n??1)}function mt(t,e,i,n){this.h=+t,this.c=+e,this.l=+i,this.opacity=+n}function _d(t){if(isNaN(t.h))return new at(t.l,0,0,t.opacity);var e=t.h*fd;return new at(t.l,Math.cos(e)*t.c,Math.sin(e)*t.c,t.opacity)}yi(mt,Zp,ln(It,{brighter(t){return new mt(this.h,this.c,this.l+lr*(t??1),this.opacity)},darker(t){return new mt(this.h,this.c,this.l-lr*(t??1),this.opacity)},rgb(){return _d(this).rgb()}}));var Td=-.14861,Bs=1.78277,Us=-.29227,Mr=-.90649,Qi=1.97294,el=Qi*Mr,tl=Qi*Bs,il=Bs*Us-Mr*Td;function Gp(t){if(t instanceof Ht)return new Ht(t.h,t.s,t.l,t.opacity);t instanceof Pe||(t=Os(t));var e=t.r/255,i=t.g/255,n=t.b/255,r=(il*n+el*e-tl*i)/(il+el-tl),o=n-r,s=(Qi*(i-r)-Us*o)/Mr,a=Math.sqrt(s*s+o*o)/(Qi*r*(1-r)),l=a?Math.atan2(s,o)*pd-120:NaN;return new Ht(l<0?l+360:l,a,r,t.opacity)}function is(t,e,i,n){return arguments.length===1?Gp(t):new Ht(t,e,i,n??1)}function Ht(t,e,i,n){this.h=+t,this.s=+e,this.l=+i,this.opacity=+n}yi(Ht,is,ln(It,{brighter(t){return t=t==null?gi:Math.pow(gi,t),new Ht(this.h,this.s,this.l*t,this.opacity)},darker(t){return t=t==null?Xt:Math.pow(Xt,t),new Ht(this.h,this.s,this.l*t,this.opacity)},rgb(){var t=isNaN(this.h)?0:(this.h+120)*fd,e=+this.l,i=isNaN(this.s)?0:this.s*e*(1-e),n=Math.cos(t),r=Math.sin(t);return new Pe(255*(e+i*(Td*n+Bs*r)),255*(e+i*(Us*n+Mr*r)),255*(e+i*(Qi*n)),this.opacity)}}));var Or=t=>()=>t;function bd(t,e){return function(i){return t+i*e}}function Qp(t,e,i){return t=Math.pow(t,i),e=Math.pow(e,i)-t,i=1/i,function(n){return Math.pow(t+n*e,i)}}function Jp(t,e){var i=e-t;return i?bd(t,i>180||i<-180?i-360*Math.round(i/360):i):Or(isNaN(t)?e:t)}function eg(t){return(t=+t)==1?li:function(e,i){return i-e?Qp(e,i,t):Or(isNaN(e)?i:e)}}function li(t,e){var i=e-t;return i?bd(t,i):Or(isNaN(t)?e:t)}var cr=(function t(e){var i=eg(e);function n(r,o){var s=i((r=ts(r)).r,(o=ts(o)).r),a=i(r.g,o.g),l=i(r.b,o.b),c=li(r.opacity,o.opacity);return function(d){return r.r=s(d),r.g=a(d),r.b=l(d),r.opacity=c(d),r+""}}return n.gamma=t,n})(1);function tg(t,e){e||(e=[]);var i=t?Math.min(e.length,t.length):0,n=e.slice(),r;return function(o){for(r=0;r<i;++r)n[r]=t[r]*(1-o)+e[r]*o;return n}}function ig(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function ng(t,e){var i=e?e.length:0,n=t?Math.min(i,t.length):0,r=new Array(n),o=new Array(i),s;for(s=0;s<n;++s)r[s]=zs(t[s],e[s]);for(;s<i;++s)o[s]=e[s];return function(a){for(s=0;s<n;++s)o[s]=r[s](a);return o}}function rg(t,e){var i=new Date;return t=+t,e=+e,function(n){return i.setTime(t*(1-n)+e*n),i}}function je(t,e){return t=+t,e=+e,function(i){return t*(1-i)+e*i}}function og(t,e){var i={},n={},r;(t===null||typeof t!="object")&&(t={}),(e===null||typeof e!="object")&&(e={});for(r in e)r in t?i[r]=zs(t[r],e[r]):n[r]=e[r];return function(o){for(r in i)n[r]=i[r](o);return n}}var ns=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,So=new RegExp(ns.source,"g");function sg(t){return function(){return t}}function ag(t){return function(e){return t(e)+""}}function Pd(t,e){var i=ns.lastIndex=So.lastIndex=0,n,r,o,s=-1,a=[],l=[];for(t=t+"",e=e+"";(n=ns.exec(t))&&(r=So.exec(e));)(o=r.index)>i&&(o=e.slice(i,o),a[s]?a[s]+=o:a[++s]=o),(n=n[0])===(r=r[0])?a[s]?a[s]+=r:a[++s]=r:(a[++s]=null,l.push({i:s,x:je(n,r)})),i=So.lastIndex;return i<e.length&&(o=e.slice(i),a[s]?a[s]+=o:a[++s]=o),a.length<2?l[0]?ag(l[0].x):sg(e):(e=l.length,function(c){for(var d=0,u;d<e;++d)a[(u=l[d]).i]=u.x(c);return a.join("")})}function zs(t,e){var i=typeof e,n;return e==null||i==="boolean"?Or(e):(i==="number"?je:i==="string"?(n=wt(e))?(e=n,cr):Pd:e instanceof wt?cr:e instanceof Date?rg:ig(e)?tg:Array.isArray(e)?ng:typeof e.valueOf!="function"&&typeof e.toString!="function"||isNaN(e)?og:je)(t,e)}function lg(t,e){return t=+t,e=+e,function(i){return Math.round(t*(1-i)+e*i)}}var nl=180/Math.PI,rs={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function Cd(t,e,i,n,r,o){var s,a,l;return(s=Math.sqrt(t*t+e*e))&&(t/=s,e/=s),(l=t*i+e*n)&&(i-=t*l,n-=e*l),(a=Math.sqrt(i*i+n*n))&&(i/=a,n/=a,l/=a),t*n<e*i&&(t=-t,e=-e,l=-l,s=-s),{translateX:r,translateY:o,rotate:Math.atan2(e,t)*nl,skewX:Math.atan(l)*nl,scaleX:s,scaleY:a}}var Rn;function cg(t){const e=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(t+"");return e.isIdentity?rs:Cd(e.a,e.b,e.c,e.d,e.e,e.f)}function dg(t){return t==null||(Rn||(Rn=document.createElementNS("http://www.w3.org/2000/svg","g")),Rn.setAttribute("transform",t),!(t=Rn.transform.baseVal.consolidate()))?rs:(t=t.matrix,Cd(t.a,t.b,t.c,t.d,t.e,t.f))}function Ad(t,e,i,n){function r(c){return c.length?c.pop()+" ":""}function o(c,d,u,h,p,g){if(c!==u||d!==h){var y=p.push("translate(",null,e,null,i);g.push({i:y-4,x:je(c,u)},{i:y-2,x:je(d,h)})}else(u||h)&&p.push("translate("+u+e+h+i)}function s(c,d,u,h){c!==d?(c-d>180?d+=360:d-c>180&&(c+=360),h.push({i:u.push(r(u)+"rotate(",null,n)-2,x:je(c,d)})):d&&u.push(r(u)+"rotate("+d+n)}function a(c,d,u,h){c!==d?h.push({i:u.push(r(u)+"skewX(",null,n)-2,x:je(c,d)}):d&&u.push(r(u)+"skewX("+d+n)}function l(c,d,u,h,p,g){if(c!==u||d!==h){var y=p.push(r(p)+"scale(",null,",",null,")");g.push({i:y-4,x:je(c,u)},{i:y-2,x:je(d,h)})}else(u!==1||h!==1)&&p.push(r(p)+"scale("+u+","+h+")")}return function(c,d){var u=[],h=[];return c=t(c),d=t(d),o(c.translateX,c.translateY,d.translateX,d.translateY,u,h),s(c.rotate,d.rotate,u,h),a(c.skewX,d.skewX,u,h),l(c.scaleX,c.scaleY,d.scaleX,d.scaleY,u,h),c=d=null,function(p){for(var g=-1,y=h.length,P;++g<y;)u[(P=h[g]).i]=P.x(p);return u.join("")}}}var ug=Ad(cg,"px, ","px)","deg)"),hg=Ad(dg,", ",")",")"),fg=1e-12;function rl(t){return((t=Math.exp(t))+1/t)/2}function pg(t){return((t=Math.exp(t))-1/t)/2}function gg(t){return((t=Math.exp(2*t))-1)/(t+1)}var mg=(function t(e,i,n){function r(o,s){var a=o[0],l=o[1],c=o[2],d=s[0],u=s[1],h=s[2],p=d-a,g=u-l,y=p*p+g*g,P,b;if(y<fg)b=Math.log(h/c)/e,P=function(w){return[a+w*p,l+w*g,c*Math.exp(e*w*b)]};else{var k=Math.sqrt(y),I=(h*h-c*c+n*y)/(2*c*i*k),x=(h*h-c*c-n*y)/(2*h*i*k),T=Math.log(Math.sqrt(I*I+1)-I),R=Math.log(Math.sqrt(x*x+1)-x);b=(R-T)/e,P=function(w){var F=w*b,L=rl(T),Y=c/(i*k)*(L*gg(e*F+T)-pg(T));return[a+Y*p,l+Y*g,c*L/rl(e*F+T)]}}return P.duration=Math.abs(b)*1e3*e/Math.SQRT2,P}return r.rho=function(o){var s=Math.max(.001,+o),a=s*s,l=a*a;return t(s,a,l)},r})(Math.SQRT2,2,4);function Rd(t){return(function e(i){i=+i;function n(r,o){var s=t((r=is(r)).h,(o=is(o)).h),a=li(r.s,o.s),l=li(r.l,o.l),c=li(r.opacity,o.opacity);return function(d){return r.h=s(d),r.s=a(d),r.l=l(Math.pow(d,i)),r.opacity=c(d),r+""}}return n.gamma=e,n})(1)}Rd(Jp);Rd(li);const wd=t=>+t;function kd(t){return t*t}function Ed(t){return t*(2-t)}function Id(t){return((t*=2)<=1?t*t:--t*(2-t)+1)/2}function Sg(t){return t*t*t}function xg(t){return--t*t*t+1}function Dd(t){return((t*=2)<=1?t*t*t:(t-=2)*t*t+2)/2}var Ls=3;(function t(e){e=+e;function i(n){return Math.pow(n,e)}return i.exponent=t,i})(Ls);(function t(e){e=+e;function i(n){return 1-Math.pow(1-n,e)}return i.exponent=t,i})(Ls);(function t(e){e=+e;function i(n){return((n*=2)<=1?Math.pow(n,e):2-Math.pow(2-n,e))/2}return i.exponent=t,i})(Ls);var Fd=Math.PI,Nd=Fd/2;function vg(t){return+t==1?1:1-Math.cos(t*Nd)}function yg(t){return Math.sin(t*Nd)}function _g(t){return(1-Math.cos(Fd*t))/2}function kt(t){return(Math.pow(2,-10*t)-.0009765625)*1.0009775171065494}function Tg(t){return kt(1-+t)}function bg(t){return 1-kt(t)}function Pg(t){return((t*=2)<=1?kt(1-t):2-kt(t-1))/2}function Cg(t){return 1-Math.sqrt(1-t*t)}function Ag(t){return Math.sqrt(1- --t*t)}function Rg(t){return((t*=2)<=1?1-Math.sqrt(1-t*t):Math.sqrt(1-(t-=2)*t)+1)/2}var Ws=1.70158;(function t(e){e=+e;function i(n){return(n=+n)*n*(e*(n-1)+n)}return i.overshoot=t,i})(Ws);(function t(e){e=+e;function i(n){return--n*n*((n+1)*e+n)+1}return i.overshoot=t,i})(Ws);(function t(e){e=+e;function i(n){return((n*=2)<1?n*n*((e+1)*n-e):(n-=2)*n*((e+1)*n+e)+2)/2}return i.overshoot=t,i})(Ws);var mi=2*Math.PI,Vs=1,Hs=.3;(function t(e,i){var n=Math.asin(1/(e=Math.max(1,e)))*(i/=mi);function r(o){return e*kt(- --o)*Math.sin((n-o)/i)}return r.amplitude=function(o){return t(o,i*mi)},r.period=function(o){return t(e,o)},r})(Vs,Hs);(function t(e,i){var n=Math.asin(1/(e=Math.max(1,e)))*(i/=mi);function r(o){return 1-e*kt(o=+o)*Math.sin((o+n)/i)}return r.amplitude=function(o){return t(o,i*mi)},r.period=function(o){return t(e,o)},r})(Vs,Hs);(function t(e,i){var n=Math.asin(1/(e=Math.max(1,e)))*(i/=mi);function r(o){return((o=o*2-1)<0?e*kt(-o)*Math.sin((n-o)/i):2-e*kt(o)*Math.sin((n+o)/i))/2}return r.amplitude=function(o){return t(o,i*mi)},r.period=function(o){return t(e,o)},r})(Vs,Hs);var wg=Fr("start","end","cancel","interrupt"),kg=[],Md=0,ol=1,os=2,$n=3,sl=4,ss=5,Xn=6;function Br(t,e,i,n,r,o){var s=t.__transition;if(!s)t.__transition={};else if(i in s)return;Eg(t,i,{name:e,index:n,group:r,on:wg,tween:kg,time:o.time,delay:o.delay,duration:o.duration,ease:o.ease,timer:null,state:Md})}function $s(t,e){var i=Ge(t,e);if(i.state>Md)throw new Error("too late; already scheduled");return i}function lt(t,e){var i=Ge(t,e);if(i.state>$n)throw new Error("too late; already running");return i}function Ge(t,e){var i=t.__transition;if(!i||!(i=i[e]))throw new Error("transition not found");return i}function Eg(t,e,i){var n=t.__transition,r;n[e]=i,i.timer=ud(o,0,i.time);function o(c){i.state=ol,i.timer.restart(s,i.delay,i.time),i.delay<=c&&s(c-i.delay)}function s(c){var d,u,h,p;if(i.state!==ol)return l();for(d in n)if(p=n[d],p.name===i.name){if(p.state===$n)return Xa(s);p.state===sl?(p.state=Xn,p.timer.stop(),p.on.call("interrupt",t,t.__data__,p.index,p.group),delete n[d]):+d<e&&(p.state=Xn,p.timer.stop(),p.on.call("cancel",t,t.__data__,p.index,p.group),delete n[d])}if(Xa(function(){i.state===$n&&(i.state=sl,i.timer.restart(a,i.delay,i.time),a(c))}),i.state=os,i.on.call("start",t,t.__data__,i.index,i.group),i.state===os){for(i.state=$n,r=new Array(h=i.tween.length),d=0,u=-1;d<h;++d)(p=i.tween[d].value.call(t,t.__data__,i.index,i.group))&&(r[++u]=p);r.length=u+1}}function a(c){for(var d=c<i.duration?i.ease.call(null,c/i.duration):(i.timer.restart(l),i.state=ss,1),u=-1,h=r.length;++u<h;)r[u].call(t,d);i.state===ss&&(i.on.call("end",t,t.__data__,i.index,i.group),l())}function l(){i.state=Xn,i.timer.stop(),delete n[e];for(var c in n)return;delete t.__transition}}function Yn(t,e){var i=t.__transition,n,r,o=!0,s;if(i){e=e==null?null:e+"";for(s in i){if((n=i[s]).name!==e){o=!1;continue}r=n.state>os&&n.state<ss,n.state=Xn,n.timer.stop(),n.on.call(r?"interrupt":"cancel",t,t.__data__,n.index,n.group),delete i[s]}o&&delete t.__transition}}function Ig(t){return this.each(function(){Yn(this,t)})}function Dg(t,e){var i,n;return function(){var r=lt(this,t),o=r.tween;if(o!==i){n=i=o;for(var s=0,a=n.length;s<a;++s)if(n[s].name===e){n=n.slice(),n.splice(s,1);break}}r.tween=n}}function Fg(t,e,i){var n,r;if(typeof i!="function")throw new Error;return function(){var o=lt(this,t),s=o.tween;if(s!==n){r=(n=s).slice();for(var a={name:e,value:i},l=0,c=r.length;l<c;++l)if(r[l].name===e){r[l]=a;break}l===c&&r.push(a)}o.tween=r}}function Ng(t,e){var i=this._id;if(t+="",arguments.length<2){for(var n=Ge(this.node(),i).tween,r=0,o=n.length,s;r<o;++r)if((s=n[r]).name===t)return s.value;return null}return this.each((e==null?Dg:Fg)(i,t,e))}function Xs(t,e,i){var n=t._id;return t.each(function(){var r=lt(this,n);(r.value||(r.value={}))[e]=i.apply(this,arguments)}),function(r){return Ge(r,n).value[e]}}function Od(t,e){var i;return(typeof e=="number"?je:e instanceof wt?cr:(i=wt(e))?(e=i,cr):Pd)(t,e)}function Mg(t){return function(){this.removeAttribute(t)}}function Og(t){return function(){this.removeAttributeNS(t.space,t.local)}}function Bg(t,e,i){var n,r=i+"",o;return function(){var s=this.getAttribute(t);return s===r?null:s===n?o:o=e(n=s,i)}}function Ug(t,e,i){var n,r=i+"",o;return function(){var s=this.getAttributeNS(t.space,t.local);return s===r?null:s===n?o:o=e(n=s,i)}}function zg(t,e,i){var n,r,o;return function(){var s,a=i(this),l;return a==null?void this.removeAttribute(t):(s=this.getAttribute(t),l=a+"",s===l?null:s===n&&l===r?o:(r=l,o=e(n=s,a)))}}function Lg(t,e,i){var n,r,o;return function(){var s,a=i(this),l;return a==null?void this.removeAttributeNS(t.space,t.local):(s=this.getAttributeNS(t.space,t.local),l=a+"",s===l?null:s===n&&l===r?o:(r=l,o=e(n=s,a)))}}function Wg(t,e){var i=Dr(t),n=i==="transform"?hg:Od;return this.attrTween(t,typeof e=="function"?(i.local?Lg:zg)(i,n,Xs(this,"attr."+t,e)):e==null?(i.local?Og:Mg)(i):(i.local?Ug:Bg)(i,n,e))}function Vg(t,e){return function(i){this.setAttribute(t,e.call(this,i))}}function Hg(t,e){return function(i){this.setAttributeNS(t.space,t.local,e.call(this,i))}}function $g(t,e){var i,n;function r(){var o=e.apply(this,arguments);return o!==n&&(i=(n=o)&&Hg(t,o)),i}return r._value=e,r}function Xg(t,e){var i,n;function r(){var o=e.apply(this,arguments);return o!==n&&(i=(n=o)&&Vg(t,o)),i}return r._value=e,r}function Yg(t,e){var i="attr."+t;if(arguments.length<2)return(i=this.tween(i))&&i._value;if(e==null)return this.tween(i,null);if(typeof e!="function")throw new Error;var n=Dr(t);return this.tween(i,(n.local?$g:Xg)(n,e))}function Kg(t,e){return function(){$s(this,t).delay=+e.apply(this,arguments)}}function jg(t,e){return e=+e,function(){$s(this,t).delay=e}}function qg(t){var e=this._id;return arguments.length?this.each((typeof t=="function"?Kg:jg)(e,t)):Ge(this.node(),e).delay}function Zg(t,e){return function(){lt(this,t).duration=+e.apply(this,arguments)}}function Gg(t,e){return e=+e,function(){lt(this,t).duration=e}}function Qg(t){var e=this._id;return arguments.length?this.each((typeof t=="function"?Zg:Gg)(e,t)):Ge(this.node(),e).duration}function Jg(t,e){if(typeof e!="function")throw new Error;return function(){lt(this,t).ease=e}}function em(t){var e=this._id;return arguments.length?this.each(Jg(e,t)):Ge(this.node(),e).ease}function tm(t,e){return function(){var i=e.apply(this,arguments);if(typeof i!="function")throw new Error;lt(this,t).ease=i}}function im(t){if(typeof t!="function")throw new Error;return this.each(tm(this._id,t))}function nm(t){typeof t!="function"&&(t=Jc(t));for(var e=this._groups,i=e.length,n=new Array(i),r=0;r<i;++r)for(var o=e[r],s=o.length,a=n[r]=[],l,c=0;c<s;++c)(l=o[c])&&t.call(l,l.__data__,c,o)&&a.push(l);return new vt(n,this._parents,this._name,this._id)}function rm(t){if(t._id!==this._id)throw new Error;for(var e=this._groups,i=t._groups,n=e.length,r=i.length,o=Math.min(n,r),s=new Array(n),a=0;a<o;++a)for(var l=e[a],c=i[a],d=l.length,u=s[a]=new Array(d),h,p=0;p<d;++p)(h=l[p]||c[p])&&(u[p]=h);for(;a<n;++a)s[a]=e[a];return new vt(s,this._parents,this._name,this._id)}function om(t){return(t+"").trim().split(/^|\s+/).every(function(e){var i=e.indexOf(".");return i>=0&&(e=e.slice(0,i)),!e||e==="start"})}function sm(t,e,i){var n,r,o=om(e)?$s:lt;return function(){var s=o(this,t),a=s.on;a!==n&&(r=(n=a).copy()).on(e,i),s.on=r}}function am(t,e){var i=this._id;return arguments.length<2?Ge(this.node(),i).on.on(t):this.each(sm(i,t,e))}function lm(t){return function(){var e=this.parentNode;for(var i in this.__transition)if(+i!==t)return;e&&e.removeChild(this)}}function cm(){return this.on("end.remove",lm(this._id))}function dm(t){var e=this._name,i=this._id;typeof t!="function"&&(t=Fs(t));for(var n=this._groups,r=n.length,o=new Array(r),s=0;s<r;++s)for(var a=n[s],l=a.length,c=o[s]=new Array(l),d,u,h=0;h<l;++h)(d=a[h])&&(u=t.call(d,d.__data__,h,a))&&("__data__"in d&&(u.__data__=d.__data__),c[h]=u,Br(c[h],e,i,h,c,Ge(d,i)));return new vt(o,this._parents,e,i)}function um(t){var e=this._name,i=this._id;typeof t!="function"&&(t=Qc(t));for(var n=this._groups,r=n.length,o=[],s=[],a=0;a<r;++a)for(var l=n[a],c=l.length,d,u=0;u<c;++u)if(d=l[u]){for(var h=t.call(d,d.__data__,u,l),p,g=Ge(d,i),y=0,P=h.length;y<P;++y)(p=h[y])&&Br(p,e,i,y,h,g);o.push(h),s.push(d)}return new vt(o,s,e,i)}var hm=an.prototype.constructor;function fm(){return new hm(this._groups,this._parents)}function pm(t,e){var i,n,r;return function(){var o=fi(this,t),s=(this.style.removeProperty(t),fi(this,t));return o===s?null:o===i&&s===n?r:r=e(i=o,n=s)}}function Bd(t){return function(){this.style.removeProperty(t)}}function gm(t,e,i){var n,r=i+"",o;return function(){var s=fi(this,t);return s===r?null:s===n?o:o=e(n=s,i)}}function mm(t,e,i){var n,r,o;return function(){var s=fi(this,t),a=i(this),l=a+"";return a==null&&(l=a=(this.style.removeProperty(t),fi(this,t))),s===l?null:s===n&&l===r?o:(r=l,o=e(n=s,a))}}function Sm(t,e){var i,n,r,o="style."+e,s="end."+o,a;return function(){var l=lt(this,t),c=l.on,d=l.value[o]==null?a||(a=Bd(e)):void 0;(c!==i||r!==d)&&(n=(i=c).copy()).on(s,r=d),l.on=n}}function xm(t,e,i){var n=(t+="")=="transform"?ug:Od;return e==null?this.styleTween(t,pm(t,n)).on("end.style."+t,Bd(t)):typeof e=="function"?this.styleTween(t,mm(t,n,Xs(this,"style."+t,e))).each(Sm(this._id,t)):this.styleTween(t,gm(t,n,e),i).on("end.style."+t,null)}function vm(t,e,i){return function(n){this.style.setProperty(t,e.call(this,n),i)}}function ym(t,e,i){var n,r;function o(){var s=e.apply(this,arguments);return s!==r&&(n=(r=s)&&vm(t,s,i)),n}return o._value=e,o}function _m(t,e,i){var n="style."+(t+="");if(arguments.length<2)return(n=this.tween(n))&&n._value;if(e==null)return this.tween(n,null);if(typeof e!="function")throw new Error;return this.tween(n,ym(t,e,i??""))}function Tm(t){return function(){this.textContent=t}}function bm(t){return function(){var e=t(this);this.textContent=e??""}}function Pm(t){return this.tween("text",typeof t=="function"?bm(Xs(this,"text",t)):Tm(t==null?"":t+""))}function Cm(t){return function(e){this.textContent=t.call(this,e)}}function Am(t){var e,i;function n(){var r=t.apply(this,arguments);return r!==i&&(e=(i=r)&&Cm(r)),e}return n._value=t,n}function Rm(t){var e="text";if(arguments.length<1)return(e=this.tween(e))&&e._value;if(t==null)return this.tween(e,null);if(typeof t!="function")throw new Error;return this.tween(e,Am(t))}function wm(){for(var t=this._name,e=this._id,i=Ud(),n=this._groups,r=n.length,o=0;o<r;++o)for(var s=n[o],a=s.length,l,c=0;c<a;++c)if(l=s[c]){var d=Ge(l,e);Br(l,t,i,c,s,{time:d.time+d.delay+d.duration,delay:0,duration:d.duration,ease:d.ease})}return new vt(n,this._parents,t,i)}function km(){var t,e,i=this,n=i._id,r=i.size();return new Promise(function(o,s){var a={value:s},l={value:function(){--r===0&&o()}};i.each(function(){var c=lt(this,n),d=c.on;d!==t&&(e=(t=d).copy(),e._.cancel.push(a),e._.interrupt.push(a),e._.end.push(l)),c.on=e}),r===0&&o()})}var Em=0;function vt(t,e,i,n){this._groups=t,this._parents=e,this._name=i,this._id=n}function Ud(){return++Em}var ft=an.prototype;vt.prototype={constructor:vt,select:dm,selectAll:um,selectChild:ft.selectChild,selectChildren:ft.selectChildren,filter:nm,merge:rm,selection:fm,transition:wm,call:ft.call,nodes:ft.nodes,node:ft.node,size:ft.size,empty:ft.empty,each:ft.each,on:am,attr:Wg,attrTween:Yg,style:xm,styleTween:_m,text:Pm,textTween:Rm,remove:cm,tween:Ng,delay:qg,duration:Qg,ease:em,easeVarying:im,end:km,[Symbol.iterator]:ft[Symbol.iterator]};var Im={time:null,delay:0,duration:250,ease:Dd};function Dm(t,e){for(var i;!(i=t.__transition)||!(i=i[e]);)if(!(t=t.parentNode))throw new Error(`transition ${e} not found`);return i}function Fm(t){var e,i;t instanceof vt?(e=t._id,t=t._name):(e=Ud(),(i=Im).time=Ms(),t=t==null?null:t+"");for(var n=this._groups,r=n.length,o=0;o<r;++o)for(var s=n[o],a=s.length,l,c=0;c<a;++c)(l=s[c])&&Br(l,t,e,c,s,i||Dm(l,e));return new vt(n,this._parents,t,e)}an.prototype.interrupt=Ig;an.prototype.transition=Fm;const Nm={passive:!1},Ji={capture:!0,passive:!1};function xo(t){t.stopImmediatePropagation()}function ci(t){t.preventDefault(),t.stopImmediatePropagation()}function zd(t){var e=t.document.documentElement,i=be(t).on("dragstart.drag",ci,Ji);"onselectstart"in e?i.on("selectstart.drag",ci,Ji):(e.__noselect=e.style.MozUserSelect,e.style.MozUserSelect="none")}function Ld(t,e){var i=t.document.documentElement,n=be(t).on("dragstart.drag",null);e&&(n.on("click.drag",ci,Ji),setTimeout(function(){n.on("click.drag",null)},0)),"onselectstart"in i?n.on("selectstart.drag",null):(i.style.MozUserSelect=i.__noselect,delete i.__noselect)}var wn=t=>()=>t;function as(t,{sourceEvent:e,subject:i,target:n,identifier:r,active:o,x:s,y:a,dx:l,dy:c,dispatch:d}){Object.defineProperties(this,{type:{value:t,enumerable:!0,configurable:!0},sourceEvent:{value:e,enumerable:!0,configurable:!0},subject:{value:i,enumerable:!0,configurable:!0},target:{value:n,enumerable:!0,configurable:!0},identifier:{value:r,enumerable:!0,configurable:!0},active:{value:o,enumerable:!0,configurable:!0},x:{value:s,enumerable:!0,configurable:!0},y:{value:a,enumerable:!0,configurable:!0},dx:{value:l,enumerable:!0,configurable:!0},dy:{value:c,enumerable:!0,configurable:!0},_:{value:d}})}as.prototype.on=function(){var t=this._.on.apply(this._,arguments);return t===this._?this:t};function Mm(t){return!t.ctrlKey&&!t.button}function Om(){return this.parentNode}function Bm(t,e){return e??{x:t.x,y:t.y}}function Um(){return navigator.maxTouchPoints||"ontouchstart"in this}function zm(){var t=Mm,e=Om,i=Bm,n=Um,r={},o=Fr("start","drag","end"),s=0,a,l,c,d,u=0;function h(x){x.on("mousedown.drag",p).filter(n).on("touchstart.drag",P).on("touchmove.drag",b,Nm).on("touchend.drag touchcancel.drag",k).style("touch-action","none").style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function p(x,T){if(!(d||!t.call(this,x,T))){var R=I(this,e.call(this,x,T),x,T,"mouse");R&&(be(x.view).on("mousemove.drag",g,Ji).on("mouseup.drag",y,Ji),zd(x.view),xo(x),c=!1,a=x.clientX,l=x.clientY,R("start",x))}}function g(x){if(ci(x),!c){var T=x.clientX-a,R=x.clientY-l;c=T*T+R*R>u}r.mouse("drag",x)}function y(x){be(x.view).on("mousemove.drag mouseup.drag",null),Ld(x.view,c),ci(x),r.mouse("end",x)}function P(x,T){if(t.call(this,x,T)){var R=x.changedTouches,w=e.call(this,x,T),F=R.length,L,Y;for(L=0;L<F;++L)(Y=I(this,w,x,T,R[L].identifier,R[L]))&&(xo(x),Y("start",x,R[L]))}}function b(x){var T=x.changedTouches,R=T.length,w,F;for(w=0;w<R;++w)(F=r[T[w].identifier])&&(ci(x),F("drag",x,T[w]))}function k(x){var T=x.changedTouches,R=T.length,w,F;for(d&&clearTimeout(d),d=setTimeout(function(){d=null},500),w=0;w<R;++w)(F=r[T[w].identifier])&&(xo(x),F("end",x,T[w]))}function I(x,T,R,w,F,L){var Y=o.copy(),K=gt(L||R,T),z,j,v;if((v=i.call(x,new as("beforestart",{sourceEvent:R,target:h,identifier:F,active:s,x:K[0],y:K[1],dx:0,dy:0,dispatch:Y}),w))!=null)return z=v.x-K[0]||0,j=v.y-K[1]||0,function N(A,M,H){var $=K,W;switch(A){case"start":r[F]=N,W=s++;break;case"end":delete r[F],--s;case"drag":K=gt(H||M,T),W=s;break}Y.call(A,x,new as(A,{sourceEvent:M,subject:v,target:h,identifier:F,active:W,x:K[0]+z,y:K[1]+j,dx:K[0]-$[0],dy:K[1]-$[1],dispatch:Y}),w)}}return h.filter=function(x){return arguments.length?(t=typeof x=="function"?x:wn(!!x),h):t},h.container=function(x){return arguments.length?(e=typeof x=="function"?x:wn(x),h):e},h.subject=function(x){return arguments.length?(i=typeof x=="function"?x:wn(x),h):i},h.touchable=function(x){return arguments.length?(n=typeof x=="function"?x:wn(!!x),h):n},h.on=function(){var x=o.on.apply(o,arguments);return x===o?h:x},h.clickDistance=function(x){return arguments.length?(u=(x=+x)*x,h):Math.sqrt(u)},h}var kn=t=>()=>t;function Lm(t,{sourceEvent:e,target:i,transform:n,dispatch:r}){Object.defineProperties(this,{type:{value:t,enumerable:!0,configurable:!0},sourceEvent:{value:e,enumerable:!0,configurable:!0},target:{value:i,enumerable:!0,configurable:!0},transform:{value:n,enumerable:!0,configurable:!0},_:{value:r}})}function St(t,e,i){this.k=t,this.x=e,this.y=i}St.prototype={constructor:St,scale:function(t){return t===1?this:new St(this.k*t,this.x,this.y)},translate:function(t,e){return t===0&e===0?this:new St(this.k,this.x+this.k*t,this.y+this.k*e)},apply:function(t){return[t[0]*this.k+this.x,t[1]*this.k+this.y]},applyX:function(t){return t*this.k+this.x},applyY:function(t){return t*this.k+this.y},invert:function(t){return[(t[0]-this.x)/this.k,(t[1]-this.y)/this.k]},invertX:function(t){return(t-this.x)/this.k},invertY:function(t){return(t-this.y)/this.k},rescaleX:function(t){return t.copy().domain(t.range().map(this.invertX,this).map(t.invert,t))},rescaleY:function(t){return t.copy().domain(t.range().map(this.invertY,this).map(t.invert,t))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var di=new St(1,0,0);St.prototype;function vo(t){t.stopImmediatePropagation()}function Ei(t){t.preventDefault(),t.stopImmediatePropagation()}function Wm(t){return(!t.ctrlKey||t.type==="wheel")&&!t.button}function Vm(){var t=this;return t instanceof SVGElement?(t=t.ownerSVGElement||t,t.hasAttribute("viewBox")?(t=t.viewBox.baseVal,[[t.x,t.y],[t.x+t.width,t.y+t.height]]):[[0,0],[t.width.baseVal.value,t.height.baseVal.value]]):[[0,0],[t.clientWidth,t.clientHeight]]}function al(){return this.__zoom||di}function Hm(t){return-t.deltaY*(t.deltaMode===1?.05:t.deltaMode?1:.002)*(t.ctrlKey?10:1)}function $m(){return navigator.maxTouchPoints||"ontouchstart"in this}function Xm(t,e,i){var n=t.invertX(e[0][0])-i[0][0],r=t.invertX(e[1][0])-i[1][0],o=t.invertY(e[0][1])-i[0][1],s=t.invertY(e[1][1])-i[1][1];return t.translate(r>n?(n+r)/2:Math.min(0,n)||Math.max(0,r),s>o?(o+s)/2:Math.min(0,o)||Math.max(0,s))}function Ym(){var t=Wm,e=Vm,i=Xm,n=Hm,r=$m,o=[0,1/0],s=[[-1/0,-1/0],[1/0,1/0]],a=250,l=mg,c=Fr("start","zoom","end"),d,u,h,p=500,g=150,y=0,P=10;function b(v){v.property("__zoom",al).on("wheel.zoom",F,{passive:!1}).on("mousedown.zoom",L).on("dblclick.zoom",Y).filter(r).on("touchstart.zoom",K).on("touchmove.zoom",z).on("touchend.zoom touchcancel.zoom",j).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}b.transform=function(v,N,A,M){var H=v.selection?v.selection():v;H.property("__zoom",al),v!==H?T(v,N,A,M):H.interrupt().each(function(){R(this,arguments).event(M).start().zoom(null,typeof N=="function"?N.apply(this,arguments):N).end()})},b.scaleBy=function(v,N,A,M){b.scaleTo(v,function(){var H=this.__zoom.k,$=typeof N=="function"?N.apply(this,arguments):N;return H*$},A,M)},b.scaleTo=function(v,N,A,M){b.transform(v,function(){var H=e.apply(this,arguments),$=this.__zoom,W=A==null?x(H):typeof A=="function"?A.apply(this,arguments):A,J=$.invert(W),ce=typeof N=="function"?N.apply(this,arguments):N;return i(I(k($,ce),W,J),H,s)},A,M)},b.translateBy=function(v,N,A,M){b.transform(v,function(){return i(this.__zoom.translate(typeof N=="function"?N.apply(this,arguments):N,typeof A=="function"?A.apply(this,arguments):A),e.apply(this,arguments),s)},null,M)},b.translateTo=function(v,N,A,M,H){b.transform(v,function(){var $=e.apply(this,arguments),W=this.__zoom,J=M==null?x($):typeof M=="function"?M.apply(this,arguments):M;return i(di.translate(J[0],J[1]).scale(W.k).translate(typeof N=="function"?-N.apply(this,arguments):-N,typeof A=="function"?-A.apply(this,arguments):-A),$,s)},M,H)};function k(v,N){return N=Math.max(o[0],Math.min(o[1],N)),N===v.k?v:new St(N,v.x,v.y)}function I(v,N,A){var M=N[0]-A[0]*v.k,H=N[1]-A[1]*v.k;return M===v.x&&H===v.y?v:new St(v.k,M,H)}function x(v){return[(+v[0][0]+ +v[1][0])/2,(+v[0][1]+ +v[1][1])/2]}function T(v,N,A,M){v.on("start.zoom",function(){R(this,arguments).event(M).start()}).on("interrupt.zoom end.zoom",function(){R(this,arguments).event(M).end()}).tween("zoom",function(){var H=this,$=arguments,W=R(H,$).event(M),J=e.apply(H,$),ce=A==null?x(J):typeof A=="function"?A.apply(H,$):A,Ce=Math.max(J[1][0]-J[0][0],J[1][1]-J[0][1]),de=H.__zoom,Fe=typeof N=="function"?N.apply(H,$):N,Me=l(de.invert(ce).concat(Ce/de.k),Fe.invert(ce).concat(Ce/Fe.k));return function(we){if(we===1)we=Fe;else{var Oe=Me(we),re=Ce/Oe[2];we=new St(re,ce[0]-Oe[0]*re,ce[1]-Oe[1]*re)}W.zoom(null,we)}})}function R(v,N,A){return!A&&v.__zooming||new w(v,N)}function w(v,N){this.that=v,this.args=N,this.active=0,this.sourceEvent=null,this.extent=e.apply(v,N),this.taps=0}w.prototype={event:function(v){return v&&(this.sourceEvent=v),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(v,N){return this.mouse&&v!=="mouse"&&(this.mouse[1]=N.invert(this.mouse[0])),this.touch0&&v!=="touch"&&(this.touch0[1]=N.invert(this.touch0[0])),this.touch1&&v!=="touch"&&(this.touch1[1]=N.invert(this.touch1[0])),this.that.__zoom=N,this.emit("zoom"),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit("end")),this},emit:function(v){var N=be(this.that).datum();c.call(v,this.that,new Lm(v,{sourceEvent:this.sourceEvent,target:b,transform:this.that.__zoom,dispatch:c}),N)}};function F(v,...N){if(!t.apply(this,arguments))return;var A=R(this,N).event(v),M=this.__zoom,H=Math.max(o[0],Math.min(o[1],M.k*Math.pow(2,n.apply(this,arguments)))),$=gt(v);if(A.wheel)(A.mouse[0][0]!==$[0]||A.mouse[0][1]!==$[1])&&(A.mouse[1]=M.invert(A.mouse[0]=$)),clearTimeout(A.wheel);else{if(M.k===H)return;A.mouse=[$,M.invert($)],Yn(this),A.start()}Ei(v),A.wheel=setTimeout(W,g),A.zoom("mouse",i(I(k(M,H),A.mouse[0],A.mouse[1]),A.extent,s));function W(){A.wheel=null,A.end()}}function L(v,...N){if(h||!t.apply(this,arguments))return;var A=v.currentTarget,M=R(this,N,!0).event(v),H=be(v.view).on("mousemove.zoom",ce,!0).on("mouseup.zoom",Ce,!0),$=gt(v,A),W=v.clientX,J=v.clientY;zd(v.view),vo(v),M.mouse=[$,this.__zoom.invert($)],Yn(this),M.start();function ce(de){if(Ei(de),!M.moved){var Fe=de.clientX-W,Me=de.clientY-J;M.moved=Fe*Fe+Me*Me>y}M.event(de).zoom("mouse",i(I(M.that.__zoom,M.mouse[0]=gt(de,A),M.mouse[1]),M.extent,s))}function Ce(de){H.on("mousemove.zoom mouseup.zoom",null),Ld(de.view,M.moved),Ei(de),M.event(de).end()}}function Y(v,...N){if(t.apply(this,arguments)){var A=this.__zoom,M=gt(v.changedTouches?v.changedTouches[0]:v,this),H=A.invert(M),$=A.k*(v.shiftKey?.5:2),W=i(I(k(A,$),M,H),e.apply(this,N),s);Ei(v),a>0?be(this).transition().duration(a).call(T,W,M,v):be(this).call(b.transform,W,M,v)}}function K(v,...N){if(t.apply(this,arguments)){var A=v.touches,M=A.length,H=R(this,N,v.changedTouches.length===M).event(v),$,W,J,ce;for(vo(v),W=0;W<M;++W)J=A[W],ce=gt(J,this),ce=[ce,this.__zoom.invert(ce),J.identifier],H.touch0?!H.touch1&&H.touch0[2]!==ce[2]&&(H.touch1=ce,H.taps=0):(H.touch0=ce,$=!0,H.taps=1+!!d);d&&(d=clearTimeout(d)),$&&(H.taps<2&&(u=ce[0],d=setTimeout(function(){d=null},p)),Yn(this),H.start())}}function z(v,...N){if(this.__zooming){var A=R(this,N).event(v),M=v.changedTouches,H=M.length,$,W,J,ce;for(Ei(v),$=0;$<H;++$)W=M[$],J=gt(W,this),A.touch0&&A.touch0[2]===W.identifier?A.touch0[0]=J:A.touch1&&A.touch1[2]===W.identifier&&(A.touch1[0]=J);if(W=A.that.__zoom,A.touch1){var Ce=A.touch0[0],de=A.touch0[1],Fe=A.touch1[0],Me=A.touch1[1],we=(we=Fe[0]-Ce[0])*we+(we=Fe[1]-Ce[1])*we,Oe=(Oe=Me[0]-de[0])*Oe+(Oe=Me[1]-de[1])*Oe;W=k(W,Math.sqrt(we/Oe)),J=[(Ce[0]+Fe[0])/2,(Ce[1]+Fe[1])/2],ce=[(de[0]+Me[0])/2,(de[1]+Me[1])/2]}else if(A.touch0)J=A.touch0[0],ce=A.touch0[1];else return;A.zoom("touch",i(I(W,J,ce),A.extent,s))}}function j(v,...N){if(this.__zooming){var A=R(this,N).event(v),M=v.changedTouches,H=M.length,$,W;for(vo(v),h&&clearTimeout(h),h=setTimeout(function(){h=null},p),$=0;$<H;++$)W=M[$],A.touch0&&A.touch0[2]===W.identifier?delete A.touch0:A.touch1&&A.touch1[2]===W.identifier&&delete A.touch1;if(A.touch1&&!A.touch0&&(A.touch0=A.touch1,delete A.touch1),A.touch0)A.touch0[1]=this.__zoom.invert(A.touch0[0]);else if(A.end(),A.taps===2&&(W=gt(W,this),Math.hypot(u[0]-W[0],u[1]-W[1])<P)){var J=be(this).on("dblclick.zoom");J&&J.apply(this,arguments)}}}return b.wheelDelta=function(v){return arguments.length?(n=typeof v=="function"?v:kn(+v),b):n},b.filter=function(v){return arguments.length?(t=typeof v=="function"?v:kn(!!v),b):t},b.touchable=function(v){return arguments.length?(r=typeof v=="function"?v:kn(!!v),b):r},b.extent=function(v){return arguments.length?(e=typeof v=="function"?v:kn([[+v[0][0],+v[0][1]],[+v[1][0],+v[1][1]]]),b):e},b.scaleExtent=function(v){return arguments.length?(o[0]=+v[0],o[1]=+v[1],b):[o[0],o[1]]},b.translateExtent=function(v){return arguments.length?(s[0][0]=+v[0][0],s[1][0]=+v[1][0],s[0][1]=+v[0][1],s[1][1]=+v[1][1],b):[[s[0][0],s[0][1]],[s[1][0],s[1][1]]]},b.constrain=function(v){return arguments.length?(i=v,b):i},b.duration=function(v){return arguments.length?(a=+v,b):a},b.interpolate=function(v){return arguments.length?(l=v,b):l},b.on=function(){var v=c.on.apply(c,arguments);return v===c?b:v},b.clickDistance=function(v){return arguments.length?(y=(v=+v)*v,b):Math.sqrt(y)},b.tapDistance=function(v){return arguments.length?(P=+v,b):P},b}/*! @license DOMPurify 3.5.1 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.1/LICENSE */function ll(t,e){(e==null||e>t.length)&&(e=t.length);for(var i=0,n=Array(e);i<e;i++)n[i]=t[i];return n}function Km(t,e){var i=t==null?null:typeof Symbol<"u"&&t[Symbol.iterator]||t["@@iterator"];if(Array.isArray(t)&&(i==null||i===(typeof Symbol<"u"&&[][Symbol.iterator])||i===[]["@@iterator"]))return t;if(i!=null){var n,r,o,s,a=[],l=!0,c=!1;try{if(o=(i=i.call(t)).next,e!==0)for(;!(l=(n=o.call(i)).done)&&(a.push(n.value),a.length!==e);l=!0);}catch(d){c=!0,r=d}finally{try{if(!l&&i.return!=null&&(s=i.return(),Object(s)!==s))return}finally{if(c)throw r}}return a}}function jm(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */function qm(t,e){return Km(t,e)||Zm(t,e)||jm()}function Zm(t,e){if(t){if(typeof t=="string")return ll(t,e);var i={}.toString.call(t).slice(8,-1);return i==="Object"&&t.constructor&&(i=t.constructor.name),i==="Map"||i==="Set"?Array.from(t):i==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i)?ll(t,e):void 0}}const Wd=Object.entries,Gm=Object.keys,cl=Object.setPrototypeOf,Qm=Object.isFrozen,Vd=Object.getPrototypeOf,Hd=Object.getOwnPropertyDescriptor;let ye=Object.freeze,ge=Object.seal,At=Object.create,$d=typeof Reflect<"u"&&Reflect,dr=$d.apply,ls=$d.construct;ye||(ye=function(e){return e});ge||(ge=function(e){return e});dr||(dr=function(e,i){for(var n=arguments.length,r=new Array(n>2?n-2:0),o=2;o<n;o++)r[o-2]=arguments[o];return e.apply(i,r)});ls||(ls=function(e){for(var i=arguments.length,n=new Array(i>1?i-1:0),r=1;r<i;r++)n[r-1]=arguments[r];return new e(...n)});const Ne=le(Array.prototype.forEach),Jm=le(Array.prototype.lastIndexOf),dl=le(Array.prototype.pop),Ii=le(Array.prototype.push),ul=le(Array.prototype.slice),e0=le(Array.prototype.splice),ui=Array.isArray,yo=Ys(Set),_o=le(Set.prototype.add),Di=le(Set.prototype.has),t0=le(Set.prototype.delete),i0=Ys(Map),hl=le(Map.prototype.get),fl=le(Map.prototype.set),pt=le(String.prototype.toLowerCase),To=le(String.prototype.toString),n0=le(String.prototype.match),Fi=le(String.prototype.replace),bo=le(String.prototype.indexOf),r0=le(String.prototype.trim),o0=le(Number.prototype.toString),s0=le(Boolean.prototype.toString),pl=typeof BigInt>"u"?null:le(BigInt.prototype.toString),gl=typeof Symbol>"u"?null:le(Symbol.prototype.toString),Ie=le(Object.prototype.hasOwnProperty),Ni=le(Object.prototype.toString),a0=RegExp.prototype.test,xe=function(e,i){return e instanceof RegExp&&(e.lastIndex=0),dr(a0,e,[i])},it=Ys(TypeError);function le(t){return function(e){for(var i=arguments.length,n=new Array(i>1?i-1:0),r=1;r<i;r++)n[r-1]=arguments[r];return dr(t,e,n)}}function Ys(t){return function(){for(var e=arguments.length,i=new Array(e),n=0;n<e;n++)i[n]=arguments[n];return ls(t,i)}}function Q(t,e){let i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:pt;if(cl&&cl(t,null),!ui(e))return t;let n=e.length;for(;n--;){let r=e[n];if(typeof r=="string"){const o=i(r);o!==r&&(Qm(e)||(e[n]=o),r=o)}t[r]=!0}return t}function l0(t){for(let e=0;e<t.length;e++)Ie(t,e)||(t[e]=null);return t}function ur(t){const e=At(null);for(const n of Wd(t)){var i=qm(n,2);const r=i[0],o=i[1];Ie(t,r)&&(ui(o)?e[r]=l0(o):o&&typeof o=="object"&&o.constructor===Object?e[r]=ur(o):e[r]=o)}return e}function Hi(t){const e=At(null),i=Gm(t);let n=i.length;for(;n--;)e[i[n]]=t[i[n]];return e}function c0(t){switch(typeof t){case"string":return t;case"number":return o0(t);case"boolean":return s0(t);case"bigint":return pl?pl(t):"0";case"symbol":return gl?gl(t):"Symbol()";case"undefined":return Ni(t);case"function":case"object":{if(t===null)return Ni(t);const e=t,i=He(e,"toString");if(typeof i=="function"){const n=i(e);return typeof n=="string"?n:Ni(n)}return Ni(t)}default:return Ni(t)}}function He(t,e){for(;t!==null;){const n=Hd(t,e);if(n){if(n.get)return le(n.get);if(typeof n.value=="function")return le(n.value)}t=Vd(t)}function i(){return null}return i}function d0(t,e){for(;t!==null;){const i=Hd(t,e);if(i)return i.get?le(i.get):null;t=Vd(t)}return null}function u0(t){if(!t)return!1;try{return xe(t,""),!0}catch{return!1}}const ml=ye(["a","abbr","acronym","address","area","article","aside","audio","b","bdi","bdo","big","blink","blockquote","body","br","button","canvas","caption","center","cite","code","col","colgroup","content","data","datalist","dd","decorator","del","details","dfn","dialog","dir","div","dl","dt","element","em","fieldset","figcaption","figure","font","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","img","input","ins","kbd","label","legend","li","main","map","mark","marquee","menu","menuitem","meter","nav","nobr","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","shadow","slot","small","source","spacer","span","strike","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","track","tt","u","ul","var","video","wbr"]),Po=ye(["svg","a","altglyph","altglyphdef","altglyphitem","animatecolor","animatemotion","animatetransform","circle","clippath","defs","desc","ellipse","filter","font","g","glyph","glyphref","hkern","image","line","lineargradient","marker","mask","metadata","mpath","path","pattern","polygon","polyline","radialgradient","rect","stop","style","switch","symbol","text","textpath","title","tref","tspan","view","vkern"]),Co=ye(["feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence"]),h0=ye(["animate","color-profile","cursor","discard","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignobject","hatch","hatchpath","mesh","meshgradient","meshpatch","meshrow","missing-glyph","script","set","solidcolor","unknown","use"]),Ao=ye(["math","menclose","merror","mfenced","mfrac","mglyph","mi","mlabeledtr","mmultiscripts","mn","mo","mover","mpadded","mphantom","mroot","mrow","ms","mspace","msqrt","mstyle","msub","msup","msubsup","mtable","mtd","mtext","mtr","munder","munderover","mprescripts"]),f0=ye(["maction","maligngroup","malignmark","mlongdiv","mscarries","mscarry","msgroup","mstack","msline","msrow","semantics","annotation","annotation-xml","mprescripts","none"]),Sl=ye(["#text"]),xl=ye(["accept","action","align","alt","autocapitalize","autocomplete","autopictureinpicture","autoplay","background","bgcolor","border","capture","cellpadding","cellspacing","checked","cite","class","clear","color","cols","colspan","command","commandfor","controls","controlslist","coords","crossorigin","datetime","decoding","default","dir","disabled","disablepictureinpicture","disableremoteplayback","download","draggable","enctype","enterkeyhint","exportparts","face","for","headers","height","hidden","high","href","hreflang","id","inert","inputmode","integrity","ismap","kind","label","lang","list","loading","loop","low","max","maxlength","media","method","min","minlength","multiple","muted","name","nonce","noshade","novalidate","nowrap","open","optimum","part","pattern","placeholder","playsinline","popover","popovertarget","popovertargetaction","poster","preload","pubdate","radiogroup","readonly","rel","required","rev","reversed","role","rows","rowspan","spellcheck","scope","selected","shape","size","sizes","slot","span","srclang","start","src","srcset","step","style","summary","tabindex","title","translate","type","usemap","valign","value","width","wrap","xmlns"]),Ro=ye(["accent-height","accumulate","additive","alignment-baseline","amplitude","ascent","attributename","attributetype","azimuth","basefrequency","baseline-shift","begin","bias","by","class","clip","clippathunits","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","cx","cy","d","dx","dy","diffuseconstant","direction","display","divisor","dominant-baseline","dur","edgemode","elevation","end","exponent","fill","fill-opacity","fill-rule","filter","filterunits","flood-color","flood-opacity","font-family","font-size","font-size-adjust","font-stretch","font-style","font-variant","font-weight","fx","fy","g1","g2","glyph-name","glyphref","gradientunits","gradienttransform","height","href","id","image-rendering","in","in2","intercept","k","k1","k2","k3","k4","kerning","keypoints","keysplines","keytimes","lang","lengthadjust","letter-spacing","kernelmatrix","kernelunitlength","lighting-color","local","marker-end","marker-mid","marker-start","markerheight","markerunits","markerwidth","maskcontentunits","maskunits","max","mask","mask-type","media","method","mode","min","name","numoctaves","offset","operator","opacity","order","orient","orientation","origin","overflow","paint-order","path","pathlength","patterncontentunits","patterntransform","patternunits","pointer-events","points","preservealpha","preserveaspectratio","primitiveunits","r","rx","ry","radius","refx","refy","repeatcount","repeatdur","restart","result","rotate","scale","seed","shape-rendering","slope","specularconstant","specularexponent","spreadmethod","startoffset","stddeviation","stitchtiles","stop-color","stop-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke","stroke-width","style","surfacescale","systemlanguage","tabindex","tablevalues","targetx","targety","transform","transform-origin","text-anchor","text-decoration","text-orientation","text-rendering","textlength","type","u1","u2","unicode","values","vector-effect","viewbox","visibility","version","vert-adv-y","vert-origin-x","vert-origin-y","width","word-spacing","wrap","writing-mode","xchannelselector","ychannelselector","x","x1","x2","xmlns","y","y1","y2","z","zoomandpan"]),vl=ye(["accent","accentunder","align","bevelled","close","columnalign","columnlines","columnspacing","columnspan","denomalign","depth","dir","display","displaystyle","encoding","fence","frame","height","href","id","largeop","length","linethickness","lquote","lspace","mathbackground","mathcolor","mathsize","mathvariant","maxsize","minsize","movablelimits","notation","numalign","open","rowalign","rowlines","rowspacing","rowspan","rspace","rquote","scriptlevel","scriptminsize","scriptsizemultiplier","selection","separator","separators","stretchy","subscriptshift","supscriptshift","symmetric","voffset","width","xmlns"]),En=ye(["xlink:href","xml:id","xlink:title","xml:space","xmlns:xlink"]),p0=ge(/{{[\w\W]*|^[\w\W]*}}/g),g0=ge(/<%[\w\W]*|^[\w\W]*%>/g),m0=ge(/\${[\w\W]*/g),yl=ge(/{{|}}|\${|<%|%>/),S0=ge(/[^\t\n\f\r ]/),_l=ge(/\u0000/g),x0=ge(/^data-[\-\w.\u00B7-\uFFFF]+$/),v0=ge(/^aria-[\-\w]+$/),Tl=ge(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),y0=ge(/^(?:\w+script|data):/i),_0=ge(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),T0=ge(/^html$/i),b0=ge(/^[a-z][.\w]*(-[.\w]+)+$/i),wo=ge(/<[/\w!]/g),P0=ge(/<[/\w]/g),C0=ge(/<[/\w]|^-?>|--!?>|<!-$/g),A0=ge(/<\/no(script|embed|frames)/i),bl=ge(/\/>/i),R0=ge(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),w0=ge(/^[\r\n\t ]+/),ae={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},k0=ye(Q({},["style","script","xmp","iframe","noembed","noframes","plaintext","noscript"])),E0=ye(Q({},["textarea","title"])),I0=ye(Q({},["area","base","basefont","bgsound","br","col","embed","frame","hr","img","input","keygen","link","meta","param","source","track","wbr"])),D0=function(){return typeof window>"u"?null:window},F0=function(e,i){if(typeof e!="object"||typeof e.createPolicy!="function")return null;let n=null;const r="data-tt-policy-suffix";i&&i.hasAttribute(r)&&(n=i.getAttribute(r));const o="dompurify"+(n?"#"+n:"");try{return e.createPolicy(o,{createHTML(s){return s},createScriptURL(s){return s}})}catch{return console.warn("TrustedTypes policy "+o+" could not be created."),null}},Pl=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},Tt=function(e,i,n,r){return Ie(e,i)&&ui(e[i])?Q(r.base?Hi(r.base):{},e[i],r.transform):n},ko=function(e,i,n){const r=Ie(e,i)?e[i]:void 0;return r&&typeof r=="object"?ur(r):n};function Xd(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:D0();const e=E=>Xd(E);if(e.version="3.5.1",e.removed=[],!t||!t.document||t.document.nodeType!==ae.document||!t.Element)return e.isSupported=!1,e;let i=t.document;const n=i,r=n.currentScript,o=t.HTMLTemplateElement,s=t.Node,a=t.Element,l=t.NodeFilter,c=t.DOMParser,d=t.MutationObserver,u=t.trustedTypes,h=a.prototype,p=He(h,"remove"),g=He(h,"removeChild"),y=He(h,"removeAttributeNode"),P=He(h,"nextSibling"),b=He(h,"childNodes"),k=He(h,"parentNode"),I=He(h,"shadowRoot"),x=He(h,"attributes"),T=s&&s.prototype?He(s.prototype,"nodeType"):null,R=s&&s.prototype?He(s.prototype,"nodeName"):null,w=s&&s.prototype?He(s.prototype,"ownerDocument"):null,F=function(f){return T?T(f):f.nodeType},L=function(f){return R?R(f):f.nodeName},Y=d0(h,"namespaceURI"),K=function(f){return Y?Y(f):f.namespaceURI},z=function(f){return F(f)===ae.element?x(f):null};if(typeof o=="function"){const E=i.createElement("template");E.content&&E.content.ownerDocument&&(i=E.content.ownerDocument)}let j,v="",N,A=!1,M=0;const H=function(){if(M>0)throw it('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.')},$=function(f){H(),M++;try{return j.createHTML(f)}finally{M--}},W=function(f){return j&&Zr?$(f):f},J=function(f){H(),M++;try{return j.createScriptURL(f)}finally{M--}},ce=function(){return A||(N=F0(u,r),A=!0),N},Ce=i,de=Ce.implementation,Fe=Ce.createNodeIterator,Me=Ce.createDocumentFragment,we=Ce.getElementsByTagName,Oe=n.importNode;let re=Pl();e.isSupported=typeof Wd=="function"&&typeof k=="function"&&de&&de.createHTMLDocument!==void 0;const hn=p0,oh=g0,sh=m0,ah=x0,lh=v0,ch=y0,dh=_0,uh=b0;let fa=Tl,he=null;const Xr=Q({},[...ml,...Po,...Co,...Ao,...Sl]);let fe=null;const Yr=Q({},[...xl,...Ro,...vl,...En]);let Qe=null,bi=null,pa=null;const yt=Object.seal(At(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}}));let ga=!0,Kr=!0,ma=!1,jr=!0,dt=!1,Dt=!0,Ft=!1,fn=!1,pn=null,gn=null,qr=!1,Yt=!1,mn=!1,Zr=!1,Sa=!0,xa=!1;const va="user-content-";let Gr=!0,Qr=!1,ut=null,Nt=null,Kt=!1,Mt=null;const ya=Q({},["annotation-xml","audio","colgroup","desc","foreignobject","head","iframe","math","mi","mn","mo","ms","mtext","noembed","noframes","noscript","plaintext","script","selectedcontent","style","svg","template","thead","title","video","xmp"]);let _a=null;const Ta=Q({},["audio","video","img","source","image","track"]);let ba=null;const Pa=Q({},["alt","class","for","id","label","name","pattern","placeholder","role","summary","title","value","style","xmlns"]),Sn="http://www.w3.org/1998/Math/MathML",xn="http://www.w3.org/2000/svg",Ye="http://www.w3.org/1999/xhtml";let jt=Ye,Jr=!1,Ca=null;const hh=Q({},[Sn,xn,Ye],To),fh=ye(Q({},["mi","mo","mn","ms","mtext"]));let eo=null;const ph=ye(Q({},["annotation-xml"]));let to=null;const gh=ye(At(null)),mh=Q({},["title","style","font","a","script"]);let qt=null;const Sh=["application/xhtml+xml","text/html"],xh="text/html";let me=null,Pi=null,vn=null;const vh=i.createElement("form"),Aa=function(f){return f instanceof RegExp||f instanceof Function},yn=function(){let f=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};(!f||typeof f!="object")&&(f={}),f=ur(f),qt=Sh.indexOf(f.PARSER_MEDIA_TYPE)===-1?xh:f.PARSER_MEDIA_TYPE,me=qt==="application/xhtml+xml"?To:pt,he=Tt(f,"ALLOWED_TAGS",Xr,{transform:me}),fe=Tt(f,"ALLOWED_ATTR",Yr,{transform:me}),Ca=Tt(f,"ALLOWED_NAMESPACES",hh,{transform:To}),ba=Tt(f,"ADD_URI_SAFE_ATTR",Pa,{transform:me,base:Pa}),_a=Tt(f,"ADD_DATA_URI_TAGS",Ta,{transform:me,base:Ta}),Mt=Tt(f,"FORBID_CONTENTS",ya,{transform:me}),bi=Tt(f,"FORBID_TAGS",At(null),{transform:me}),pa=Tt(f,"FORBID_ATTR",At(null),{transform:me}),Kt=Ie(f,"USE_PROFILES")?f.USE_PROFILES&&typeof f.USE_PROFILES=="object"?ur(f.USE_PROFILES):f.USE_PROFILES:!1,ga=f.ALLOW_ARIA_ATTR!==!1,Kr=f.ALLOW_DATA_ATTR!==!1,ma=f.ALLOW_UNKNOWN_PROTOCOLS||!1,jr=f.ALLOW_SELF_CLOSE_IN_ATTR!==!1,dt=f.SAFE_FOR_TEMPLATES||!1,Dt=f.SAFE_FOR_XML!==!1,Ft=f.WHOLE_DOCUMENT||!1,Yt=f.RETURN_DOM||!1,mn=f.RETURN_DOM_FRAGMENT||!1,Zr=f.RETURN_TRUSTED_TYPE||!1,qr=f.FORCE_BODY||!1,Sa=f.SANITIZE_DOM!==!1,xa=f.SANITIZE_NAMED_PROPS||!1,Gr=f.KEEP_CONTENT!==!1,Qr=f.IN_PLACE||!1,fa=u0(f.ALLOWED_URI_REGEXP)?f.ALLOWED_URI_REGEXP:Tl,jt=typeof f.NAMESPACE=="string"?f.NAMESPACE:Ye,eo=ko(f,"MATHML_TEXT_INTEGRATION_POINTS",fh),to=ko(f,"HTML_INTEGRATION_POINTS",ph);const m=ko(f,"CUSTOM_ELEMENT_HANDLING",gh);if(Qe=At(null),Ie(m,"tagNameCheck")&&Aa(m.tagNameCheck)&&(Qe.tagNameCheck=m.tagNameCheck),Ie(m,"attributeNameCheck")&&Aa(m.attributeNameCheck)&&(Qe.attributeNameCheck=m.attributeNameCheck),Ie(m,"allowCustomizedBuiltInElements")&&typeof m.allowCustomizedBuiltInElements=="boolean"&&(Qe.allowCustomizedBuiltInElements=m.allowCustomizedBuiltInElements),ge(Qe),dt&&(Kr=!1),mn&&(Yt=!0),Kt&&((Ie(f,"ALLOWED_TAGS")||Ie(f,"ALLOWED_ATTR"))&&typeof console<"u"&&typeof console.warn=="function"&&console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."),he=Q({},Sl),fe=At(null),Kt.html===!0&&(Q(he,ml),Q(fe,xl)),Kt.svg===!0&&(Q(he,Po),Q(fe,Ro),Q(fe,En)),Kt.svgFilters===!0&&(Q(he,Co),Q(fe,Ro),Q(fe,En)),Kt.mathMl===!0&&(Q(he,Ao),Q(fe,vl),Q(fe,En))),yt.tagCheck=null,yt.attributeCheck=null,Ie(f,"ADD_TAGS")&&(typeof f.ADD_TAGS=="function"?yt.tagCheck=f.ADD_TAGS:ui(f.ADD_TAGS)&&(he===Xr&&(he=Hi(he)),Q(he,f.ADD_TAGS,me))),Ie(f,"ADD_ATTR")&&(typeof f.ADD_ATTR=="function"?yt.attributeCheck=f.ADD_ATTR:ui(f.ADD_ATTR)&&(fe===Yr&&(fe=Hi(fe)),Q(fe,f.ADD_ATTR,me))),Ie(f,"ADD_FORBID_CONTENTS")&&ui(f.ADD_FORBID_CONTENTS)&&(Mt===ya&&(Mt=Hi(Mt)),Q(Mt,f.ADD_FORBID_CONTENTS,me)),Gr&&(he["#text"]=!0),Ft&&Q(he,["html","head","body"]),he.table&&(he.tbody=!0,delete bi.tbody),f.TRUSTED_TYPES_POLICY){if(typeof f.TRUSTED_TYPES_POLICY.createHTML!="function")throw it('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');if(typeof f.TRUSTED_TYPES_POLICY.createScriptURL!="function")throw it('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');const _=j;j=f.TRUSTED_TYPES_POLICY;try{v=$("")}catch(C){throw j=_,C}}else f.TRUSTED_TYPES_POLICY===null?(j=void 0,v=""):(j===void 0&&(j=ce()),j&&typeof v=="string"&&(v=$("")));Pi=ye(f)},Ra=Q({},[...Po,...Co,...h0]),wa=Q({},[...Ao,...f0]),yh=function(f,m,_){return m===Ye?f==="svg":m===Sn?f==="svg"&&(_==="annotation-xml"||eo[_]):!!Ra[f]},_h=function(f,m,_){return m===Ye?f==="math":m===xn?f==="math"&&to[_]:!!wa[f]},Th=function(f,m,_){return m===xn&&!to[_]||m===Sn&&!eo[_]?!1:!wa[f]&&(mh[f]||!Ra[f])},bh=function(f){const m=K(f),_=pt(L(f)),C=k(f);let B=jt,V="template";return C&&F(C)===ae.element&&(B=K(C),V=pt(L(C))),Ca[m]?m===xn?yh(_,B,V):m===Sn?_h(_,B,V):m===Ye?Th(_,B,V):qt==="application/xhtml+xml":!1},_t=function(f){Ii(e.removed,{element:f}),Da(f);try{k(f).removeChild(f)}catch{if(p(f),!k(f))throw it("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place")}},ka=function(f,m,_){try{y(f,m)}catch{try{f.removeAttribute(_)}catch{}}},Ph=function(f){Ci(f);const m=b(f);m&&Ne(ul(m),_=>{try{g(f,_)}catch{}}),F(f)===ae.element&&io(f,!1)},Zt=function(f,m,_){if(!_)try{_=m.getAttributeNode(f)}catch{_=null}if(Ii(e.removed,{attribute:_||null,from:m}),_)ka(m,_,f);else try{m.removeAttribute(f)}catch{}if(f==="is")if(Yt||mn)try{_t(m)}catch{}else try{m.setAttribute(f,"")}catch{}},io=function(f,m){const _=x(f);if(_)for(let C=_.length-1;C>=0;--C){const B=_[C],V=B&&B.name;typeof V=="string"&&!(m&&fe[me(V)])&&ka(f,B,V)}},no=function(f,m){let _=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1;const C=[f];for(;C.length>0;){const B=C.pop();if(m(B)===!1)continue;if(_&&F(B)===ae.element){const X=I(B);Gt(X)&&C.push(X)}const V=b(B);if(V)for(let X=V.length-1;X>=0;--X)C.push(V[X])}},Ci=function(f){no(f,m=>{F(m)===ae.element&&io(m,!0)})},ro=function(f){const m=[];return no(f,_=>{m.push(_)},!0),m},Ch=function(f){let m=null;return d&&Ne(f,_=>{F(_)===ae.element&&me(L(_))==="selectedcontent"&&(m=m||new d(()=>{}),m.observe(_,{childList:!0}))}),m},Ah=function(f){Ne(f.takeRecords(),m=>{Ne(m.addedNodes,Ci),Ne(m.removedNodes,Ci)}),f.disconnect()},Rh=function(f,m){const _=yo();Ne(ro(f),C=>{F(C)===ae.element&&_o(_,C)}),Ne(m,C=>{F(C)===ae.element&&!Di(_,C)&&io(C,!0)})},Ea=function(f,m){let _=!1;return Ne(e.removed,C=>{C.element&&(_=_||C.element===f,Ci(C.element))}),Rh(f,m),_},oo=function(f,m){Ph(f),Ea(f,m)},Ia=8,wh=function(f,m){const _=ut;let C=null;const B=()=>(C||(C=yo(),Ne(m,V=>{_o(C,V)})),C);for(let V=0;;V++){const X=ro(f),se=[f];let ht=!1;if(Ne(X,et=>{F(et)===ae.documentFragment?Ii(se,et):!ht&&!Di(_,et)&&(ht=Di(B(),et))}),!ht)return;if(V>=Ia)throw it("the tree kept changing during in-place sanitization; refusing to return it");Ne(se,(et,tt)=>{kh(et,tt>0,f,B())})}},kh=function(f,m,_,C){const B=_n(f);let V;for(;V=B.nextNode();)!Di(C,V)||Di(ut,V)||(m&&Je(re.uponSanitizeShadowNode,V,null),lo(V,_))},Eh=function(f){if(!ut)return;_o(ut,f);const m=hl(Nt,f);if(m!==void 0){if(m>=Ia)throw it("the tree kept changing during in-place sanitization; refusing to return it");fl(Nt,f,m+1)}},Da=function(f){ut&&(t0(ut,f),hl(Nt,f)===void 0&&fl(Nt,f,0))},Fa=function(f,m){return Dt?f==="patchsrc"?!0:f==="for"&&m!=="label"&&m!=="output":!1},Ih=function(f){Dt&&no(f,m=>{const _=F(m);if(_===ae.processingInstruction||_===ae.comment&&xe(P0,m.data)){try{p(m)}catch{}return!1}if(_===ae.element){const C=m,B=me(L(m));try{C.hasAttribute&&C.hasAttribute("patchsrc")&&C.removeAttribute("patchsrc"),C.hasAttribute&&C.hasAttribute("for")&&Fa("for",B)&&C.removeAttribute("for")}catch{}}return!0})},Na=function(f){let m=null,_=null;if(qr)f="<remove></remove>"+f;else{const V=n0(f,w0);_=V&&V[0]}qt==="application/xhtml+xml"&&jt===Ye&&(f='<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>'+f+"</body></html>");const C=j?$(f):f;if(jt===Ye)try{m=new c().parseFromString(C,qt)}catch{}if(!m||!m.documentElement){m=de.createDocument(jt,"template",null);try{m.documentElement.innerHTML=Jr?v:C}catch{}}const B=m.body||m.documentElement;return f&&_&&B.insertBefore(i.createTextNode(_),B.childNodes[0]||null),jt===Ye?we.call(m,Ft?"html":"body")[0]:Ft?m.documentElement:B},_n=function(f){let m=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;const _=w?w(f):f.ownerDocument;return Fe.call(_||f,f,(m?0:l.SHOW_ELEMENT)|l.SHOW_COMMENT|l.SHOW_TEXT|l.SHOW_PROCESSING_INSTRUCTION|l.SHOW_CDATA_SECTION,null)},Tn=function(f){return f=Fi(f,hn," "),f=Fi(f,oh," "),f=Fi(f,sh," "),f},so=function(f){var m;ao(f);const _=(m=f.querySelectorAll)===null||m===void 0?void 0:m.call(f,"template");_&&Ne(_,C=>{Gt(C.content)&&so(C.content)})},Dh="table,tbody,thead,tfoot,tr,colgroup",Fh=Q({},["caption","colgroup","col","thead","tbody","tfoot","tr","td","th","style","script","template"]),Nh=function(f){var m;if(qt==="application/xhtml+xml")return;const _=(m=f.querySelectorAll)===null||m===void 0?void 0:m.call(f,Dh);!_||_.length===0||Ne(_,C=>{Ne(ul(b(C)),B=>{const V=F(B);if(!(V===ae.text?xe(S0,B.data):V===ae.element&&!Fh[pt(L(B))]))return;let X=C;for(;X&&pt(L(X))!=="table";)X=X===f?null:k(X);const se=X&&X!==f?k(X):null;if(se)try{se.insertBefore(B,X)}catch{}})})},ao=function(f){Nh(f),f.normalize();const m=_n(f,!0);let _=null,C=m.nextNode();for(;C;){let B=C.data;if(xe(_l,B)&&(B=Fi(B,_l,""),C.data=B),xe(yl,B)&&(B=Tn(B),C.data=B),B&&F(C)===ae.text){if(_){const V=_.data,X=V[V.length-1]+B[0];xe(yl,X)&&(_.data=Tn(V+B[0]))}_=C}C=m.nextNode()}},bn=function(f){const m=R?R(f):null;return typeof m!="string"||me(m)!=="form"?!1:typeof f.nodeName!="string"||typeof f.textContent!="string"||typeof f.removeChild!="function"||f.attributes!==x(f)||typeof f.removeAttribute!="function"||typeof f.removeAttributeNode!="function"||typeof f.getAttributeNode!="function"||typeof f.setAttribute!="function"||typeof f.namespaceURI!="string"||typeof f.insertBefore!="function"||typeof f.hasChildNodes!="function"||f.nodeType!==T(f)||f.childNodes!==b(f)},Ma=function(f){if(!T||typeof f!="object"||f===null)return null;try{const m=T(f);return typeof m=="number"?m:null}catch{return null}},Gt=function(f){return Ma(f)===ae.documentFragment},Ai=function(f){return Ma(f)!==null};function Je(E,f,m){E.length!==0&&Ne(E,_=>{_.call(e,f,m,Pi)})}const Mh=function(f,m){const _=!!I0[m],C=!!k0[m];return!_&&!C&&!E0[m]||K(f)!==Ye?!1:_?f.hasChildNodes():Ai(f.firstElementChild)?!0:C&&typeof f.textContent=="string"&&xe(wo,f.textContent)},Oh=function(f,m,_,C){return!!(Dt&&_===ae.element&&!(m==="body"&&k(f)===C)&&f.hasChildNodes()&&!Ai(f.firstElementChild)&&xe(wo,f.textContent)&&xe(wo,f.innerHTML)||Dt&&_===ae.element&&Mh(f,m)||_===ae.processingInstruction||Dt&&_===ae.comment&&xe(C0,f.data))},Pn=function(f,m){if(f instanceof RegExp)return xe(f,m);if(f instanceof Function){for(var _=arguments.length,C=new Array(_>2?_-2:0),B=2;B<_;B++)C[B-2]=arguments[B];return!!f(m,...C)}return!1},Bh=function(f,m,_){if(!bi[m]&&Ua(m)&&Pn(Qe.tagNameCheck,m))return!1;if(Gr&&!Mt[m]&&!Mt[pt(m)]){const C=k(f),B=b(f);if(B&&C&&f!==_){const V=B.length;for(let X=V-1;X>=0;--X)C.insertBefore(B[X],P(f))}}return _t(f),!0},Oa=function(f,m,_,C){return f.length===0?m:m===_||m===C?Hi(m):m},Ri=function(f,m){return f===m||k(f)!==null?!1:(Qr&&Ci(f),Da(f),!0)},Uh=function(f,m){if(Eh(f),Je(re.beforeSanitizeElements,f,null),Ri(f,m))return!0;if(bn(f))return _t(f),!0;const _=me(L(f)),C=F(f);if(he=Oa(re.uponSanitizeElement,he,Xr,pn),Je(re.uponSanitizeElement,f,{tagName:_,allowedTags:he}),Ri(f,m))return!0;if(Oh(f,_,C,m))return _t(f),!0;if((bi[_]||!(yt.tagCheck instanceof Function&&yt.tagCheck(_))&&!he[_])&&Bh(f,_,m))return!0;if(C===ae.element&&!bh(f)||(_==="noscript"||_==="noembed"||_==="noframes")&&xe(A0,f.innerHTML))return _t(f),!0;if(dt&&C===ae.text){const B=f.textContent,V=Tn(B);B!==V&&(Ii(e.removed,{element:f.cloneNode()}),f.textContent=V)}return Je(re.afterSanitizeElements,f,null),Ri(f,m)},Ba=function(f,m,_){if(pa[m]||Fa(m,f)||Sa&&(m==="id"||m==="name")&&(_ in i||_ in vh))return!1;const C=fe[m]||yt.attributeCheck instanceof Function&&yt.attributeCheck(m,f);if(Kr&&xe(ah,m)||ga&&xe(lh,m))return!0;if(!C)return Ua(f)&&Pn(Qe.tagNameCheck,f)&&Pn(Qe.attributeNameCheck,m,f)||m==="is"&&Qe.allowCustomizedBuiltInElements&&Pn(Qe.tagNameCheck,_);if(ba[m])return!0;const B=Fi(_,dh,"");return xe(fa,B)||(m==="src"||m==="xlink:href"||m==="href")&&f!=="script"&&bo(_,"data:")===0&&_a[f]||ma&&!xe(ch,B)?!0:!_},zh=Q({},["annotation-xml","color-profile","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","missing-glyph"]),Ua=function(f){return!zh[pt(f)]&&xe(uh,f)},Lh=function(f,m,_,C){if(j&&typeof u=="object"&&typeof u.getAttributeType=="function"&&!_)switch(u.getAttributeType(f,m)){case"TrustedHTML":return $(C);case"TrustedScriptURL":return J(C)}return C},Wh=function(f,m,_,C){try{return _?f.setAttributeNS(_,m,C):f.setAttribute(m,C),bn(f)?(_t(f),!1):!0}catch{return Zt(m,f),!1}},za=function(f,m){return Dt&&xe(R0,m)?!0:pt(f)==="attributename"&&bo(m,"href")!==-1},Vh=function(f,m){if(Je(re.beforeSanitizeAttributes,f,null),Ri(f,m))return;const _=z(f);if(!_||bn(f))return;fe=Oa(re.uponSanitizeAttribute,fe,Yr,gn);const C={attrName:"",attrValue:"",keepAttr:!0,allowedAttributes:fe,forceKeepAttr:void 0};let B=_.length;const V=me(L(f));for(;B--;){const X=_[B];if(!X)continue;const se=X.name,ht=X.namespaceURI,et=X.value,tt=me(se),Ot=et;let Te=se==="value"?Ot:r0(Ot),ke=!1;if(C.attrName=tt,C.attrValue=Te,C.keepAttr=!0,C.forceKeepAttr=void 0,Je(re.uponSanitizeAttribute,f,C),Te=C.attrValue,xa&&(tt==="id"||tt==="name")&&bo(Te,va)!==0&&(Zt(se,f,X),Te=va+Te,ke=!0),za(se,Te)){Zt(se,f,X);continue}if(!C.forceKeepAttr){if(!C.keepAttr){Zt(se,f,X);continue}if(!jr&&xe(bl,Te)){Zt(se,f,X);continue}if(dt&&(Te=Tn(Te)),!Ba(V,tt,Te)){Zt(se,f,X);continue}Te=Lh(V,tt,ht,Te),Te!==Ot&&Wh(f,se,ht,Te)&&ke&&dl(e.removed)}}Je(re.afterSanitizeAttributes,f,null),Ri(f,m)},lo=function(f,m){Uh(f,m),Vh(f,m),Gt(f.content)&&co(f.content)},co=function(f){let m=null;const _=_n(f);for(Je(re.beforeSanitizeShadowDOM,f,null);m=_.nextNode();)if(Je(re.uponSanitizeShadowNode,m,null),lo(m,f),F(m)===ae.element){const C=I(m);Gt(C)&&(uo(C),co(C))}dt&&ao(f),Je(re.afterSanitizeShadowDOM,f,null)},uo=function(f){const m=[{node:f,shadow:null}];for(;m.length>0;){const _=m.pop();if(_.shadow){co(_.shadow);continue}const C=_.node,B=F(C)===ae.element,V=b(C);if(V)for(let X=V.length-1;X>=0;--X)m.push({node:V[X],shadow:null});if(B){const X=R?R(C):null;if(typeof X=="string"&&me(X)==="template"){const se=C.content;Gt(se)&&m.push({node:se,shadow:null})}}if(B){const X=I(C);Gt(X)&&m.push({node:null,shadow:X},{node:X,shadow:null})}}},Hh=function(f){let m=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},_=null,C=null,B=null,V=null;if(Jr=!f,Jr&&(f="<!-->"),typeof f!="string"&&!Ai(f)&&(f=c0(f),typeof f!="string"))throw it("dirty is not a string, aborting");if(!e.isSupported)return f;fn?(he=pn,fe=gn):yn(m),vn=Pi,e.removed=[];const X=Qr&&typeof f!="string"&&Ai(f);let se=[];const ht=ut,et=Nt;if(X){Ih(f),se=ro(f);const ke=L(f);if(typeof ke=="string"){const wi=me(ke);if(!he[wi]||bi[wi])throw oo(f,se),it("root node is forbidden and cannot be sanitized in-place")}if(bn(f))throw oo(f,se),it("root node is clobbered and cannot be sanitized in-place");ut=yo(),Nt=i0()}else if(Ai(f)){_=Na("<!---->");const ke=_.ownerDocument;C=ke.importNode(f,!0);const wi=C.nodeType===ae.element&&K(C)===Ye;wi&&ke.body&&C.nodeName==="BODY"?(ke.documentElement.replaceChild(C,ke.body),_=C):wi&&C.nodeName==="HTML"?(ke.replaceChild(C,ke.documentElement),_=C):_.appendChild(C),uo(_)}else{if(!Yt&&!dt&&!Ft&&f.indexOf("<")===-1)return W(f);if(_=Na(f),!_)return Yt?null:Zr?v:""}_&&qr&&_t(_.firstChild);const tt=X?f:_;let Ot=null;try{X&&(Ot=Ch(se),uo(f));const ke=_n(tt);for(;B=ke.nextNode();)lo(B,tt);X&&wh(f,se)}catch(ke){throw X&&oo(f,se),ke}finally{Ot&&Ah(Ot),ut=ht,Nt=et}if(X){if(Ea(f,se))throw it("a node selected for removal could not be safely returned; refusing to sanitize in place");return dt&&so(f),f}if(Yt){if(dt&&so(_),mn)for(V=Me.call(_.ownerDocument);_.firstChild;)V.appendChild(_.firstChild);else V=_;return(fe.shadowroot||fe.shadowrootmode)&&(V=Oe.call(n,V,!0)),V}dt&&ao(_);let Te=Ft?_.outerHTML:_.innerHTML;return Ft&&he["!doctype"]&&_.ownerDocument&&_.ownerDocument.doctype&&_.ownerDocument.doctype.name&&xe(T0,_.ownerDocument.doctype.name)&&(Te="<!DOCTYPE "+_.ownerDocument.doctype.name+`>
`+Te),W(Te)};return e.sanitize=function(E){let f=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const m=vn,_=he,C=fe,B=e.removed;vn=null;try{return Hh(E,f)}finally{vn=m,m&&(fn||yn(m),he=_,fe=C,e.removed=B)}},e.setConfig=function(){let E=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};yn(E),fn=!0,pn=he,gn=fe},e.clearConfig=function(){Pi=null,fn=!1,pn=null,gn=null,j=N,v=""},e.isValidAttribute=function(E,f,m){Pi||yn({});const _=me(E),C=me(f);return typeof m=="string"&&(za(f,m)||!jr&&xe(bl,m))?!1:Ba(_,C,m)},e.addHook=function(E,f){typeof f=="function"&&Ie(re,E)&&Ii(re[E],f)},e.removeHook=function(E,f){if(Ie(re,E)){if(f!==void 0){const m=Jm(re[E],f);return m===-1?void 0:e0(re[E],m,1)[0]}return dl(re[E])}},e.removeHooks=function(E){Ie(re,E)&&(re[E]=[])},e.removeAllHooks=function(){re=Pl()},e}var N0=Xd(),Cl=typeof Float32Array<"u"?Float32Array:Array;function M0(){var t=new Cl(9);return Cl!=Float32Array&&(t[1]=0,t[2]=0,t[3]=0,t[5]=0,t[6]=0,t[7]=0),t[0]=1,t[4]=1,t[8]=1,t}function Al(t,e,i){var n=e[0],r=e[1],o=e[2],s=e[3],a=e[4],l=e[5],c=e[6],d=e[7],u=e[8],h=i[0],p=i[1];return t[0]=n,t[1]=r,t[2]=o,t[3]=s,t[4]=a,t[5]=l,t[6]=h*n+p*s+c,t[7]=h*r+p*a+d,t[8]=h*o+p*l+u,t}function Eo(t,e,i){var n=i[0],r=i[1];return t[0]=n*e[0],t[1]=n*e[1],t[2]=n*e[2],t[3]=r*e[3],t[4]=r*e[4],t[5]=r*e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t}function O0(t,e,i){return t[0]=2/e,t[1]=0,t[2]=0,t[3]=0,t[4]=-2/i,t[5]=0,t[6]=-1,t[7]=1,t[8]=1,t}var Kn={exports:{}},B0=Kn.exports,Rl;function U0(){return Rl||(Rl=1,(function(t){(function(e,i,n){function r(l){var c=this,d=a();c.next=function(){var u=2091639*c.s0+c.c*23283064365386963e-26;return c.s0=c.s1,c.s1=c.s2,c.s2=u-(c.c=u|0)},c.c=1,c.s0=d(" "),c.s1=d(" "),c.s2=d(" "),c.s0-=d(l),c.s0<0&&(c.s0+=1),c.s1-=d(l),c.s1<0&&(c.s1+=1),c.s2-=d(l),c.s2<0&&(c.s2+=1),d=null}function o(l,c){return c.c=l.c,c.s0=l.s0,c.s1=l.s1,c.s2=l.s2,c}function s(l,c){var d=new r(l),u=c&&c.state,h=d.next;return h.int32=function(){return d.next()*4294967296|0},h.double=function(){return h()+(h()*2097152|0)*11102230246251565e-32},h.quick=h,u&&(typeof u=="object"&&o(u,d),h.state=function(){return o(d,{})}),h}function a(){var l=4022871197,c=function(d){d=String(d);for(var u=0;u<d.length;u++){l+=d.charCodeAt(u);var h=.02519603282416938*l;l=h>>>0,h-=l,h*=l,l=h>>>0,h-=l,l+=h*4294967296}return(l>>>0)*23283064365386963e-26};return c}i&&i.exports?i.exports=s:this.alea=s})(B0,t)})(Kn)),Kn.exports}var jn={exports:{}},z0=jn.exports,wl;function L0(){return wl||(wl=1,(function(t){(function(e,i,n){function r(a){var l=this,c="";l.x=0,l.y=0,l.z=0,l.w=0,l.next=function(){var u=l.x^l.x<<11;return l.x=l.y,l.y=l.z,l.z=l.w,l.w^=l.w>>>19^u^u>>>8},a===(a|0)?l.x=a:c+=a;for(var d=0;d<c.length+64;d++)l.x^=c.charCodeAt(d)|0,l.next()}function o(a,l){return l.x=a.x,l.y=a.y,l.z=a.z,l.w=a.w,l}function s(a,l){var c=new r(a),d=l&&l.state,u=function(){return(c.next()>>>0)/4294967296};return u.double=function(){do var h=c.next()>>>11,p=(c.next()>>>0)/4294967296,g=(h+p)/(1<<21);while(g===0);return g},u.int32=c.next,u.quick=u,d&&(typeof d=="object"&&o(d,c),u.state=function(){return o(c,{})}),u}i&&i.exports?i.exports=s:this.xor128=s})(z0,t)})(jn)),jn.exports}var qn={exports:{}},W0=qn.exports,kl;function V0(){return kl||(kl=1,(function(t){(function(e,i,n){function r(a){var l=this,c="";l.next=function(){var u=l.x^l.x>>>2;return l.x=l.y,l.y=l.z,l.z=l.w,l.w=l.v,(l.d=l.d+362437|0)+(l.v=l.v^l.v<<4^(u^u<<1))|0},l.x=0,l.y=0,l.z=0,l.w=0,l.v=0,a===(a|0)?l.x=a:c+=a;for(var d=0;d<c.length+64;d++)l.x^=c.charCodeAt(d)|0,d==c.length&&(l.d=l.x<<10^l.x>>>4),l.next()}function o(a,l){return l.x=a.x,l.y=a.y,l.z=a.z,l.w=a.w,l.v=a.v,l.d=a.d,l}function s(a,l){var c=new r(a),d=l&&l.state,u=function(){return(c.next()>>>0)/4294967296};return u.double=function(){do var h=c.next()>>>11,p=(c.next()>>>0)/4294967296,g=(h+p)/(1<<21);while(g===0);return g},u.int32=c.next,u.quick=u,d&&(typeof d=="object"&&o(d,c),u.state=function(){return o(c,{})}),u}i&&i.exports?i.exports=s:this.xorwow=s})(W0,t)})(qn)),qn.exports}var Zn={exports:{}},H0=Zn.exports,El;function $0(){return El||(El=1,(function(t){(function(e,i,n){function r(a){var l=this;l.next=function(){var d=l.x,u=l.i,h,p;return h=d[u],h^=h>>>7,p=h^h<<24,h=d[u+1&7],p^=h^h>>>10,h=d[u+3&7],p^=h^h>>>3,h=d[u+4&7],p^=h^h<<7,h=d[u+7&7],h=h^h<<13,p^=h^h<<9,d[u]=p,l.i=u+1&7,p};function c(d,u){var h,p=[];if(u===(u|0))p[0]=u;else for(u=""+u,h=0;h<u.length;++h)p[h&7]=p[h&7]<<15^u.charCodeAt(h)+p[h+1&7]<<13;for(;p.length<8;)p.push(0);for(h=0;h<8&&p[h]===0;++h);for(h==8?p[7]=-1:p[h],d.x=p,d.i=0,h=256;h>0;--h)d.next()}c(l,a)}function o(a,l){return l.x=a.x.slice(),l.i=a.i,l}function s(a,l){a==null&&(a=+new Date);var c=new r(a),d=l&&l.state,u=function(){return(c.next()>>>0)/4294967296};return u.double=function(){do var h=c.next()>>>11,p=(c.next()>>>0)/4294967296,g=(h+p)/(1<<21);while(g===0);return g},u.int32=c.next,u.quick=u,d&&(d.x&&o(d,c),u.state=function(){return o(c,{})}),u}i&&i.exports?i.exports=s:this.xorshift7=s})(H0,t)})(Zn)),Zn.exports}var Gn={exports:{}},X0=Gn.exports,Il;function Y0(){return Il||(Il=1,(function(t){(function(e,i,n){function r(a){var l=this;l.next=function(){var d=l.w,u=l.X,h=l.i,p,g;return l.w=d=d+1640531527|0,g=u[h+34&127],p=u[h=h+1&127],g^=g<<13,p^=p<<17,g^=g>>>15,p^=p>>>12,g=u[h]=g^p,l.i=h,g+(d^d>>>16)|0};function c(d,u){var h,p,g,y,P,b=[],k=128;for(u===(u|0)?(p=u,u=null):(u=u+"\0",p=0,k=Math.max(k,u.length)),g=0,y=-32;y<k;++y)u&&(p^=u.charCodeAt((y+32)%u.length)),y===0&&(P=p),p^=p<<10,p^=p>>>15,p^=p<<4,p^=p>>>13,y>=0&&(P=P+1640531527|0,h=b[y&127]^=p+P,g=h==0?g+1:0);for(g>=128&&(b[(u&&u.length||0)&127]=-1),g=127,y=512;y>0;--y)p=b[g+34&127],h=b[g=g+1&127],p^=p<<13,h^=h<<17,p^=p>>>15,h^=h>>>12,b[g]=p^h;d.w=P,d.X=b,d.i=g}c(l,a)}function o(a,l){return l.i=a.i,l.w=a.w,l.X=a.X.slice(),l}function s(a,l){a==null&&(a=+new Date);var c=new r(a),d=l&&l.state,u=function(){return(c.next()>>>0)/4294967296};return u.double=function(){do var h=c.next()>>>11,p=(c.next()>>>0)/4294967296,g=(h+p)/(1<<21);while(g===0);return g},u.int32=c.next,u.quick=u,d&&(d.X&&o(d,c),u.state=function(){return o(c,{})}),u}i&&i.exports?i.exports=s:this.xor4096=s})(X0,t)})(Gn)),Gn.exports}var Qn={exports:{}},K0=Qn.exports,Dl;function j0(){return Dl||(Dl=1,(function(t){(function(e,i,n){function r(a){var l=this,c="";l.next=function(){var u=l.b,h=l.c,p=l.d,g=l.a;return u=u<<25^u>>>7^h,h=h-p|0,p=p<<24^p>>>8^g,g=g-u|0,l.b=u=u<<20^u>>>12^h,l.c=h=h-p|0,l.d=p<<16^h>>>16^g,l.a=g-u|0},l.a=0,l.b=0,l.c=-1640531527,l.d=1367130551,a===Math.floor(a)?(l.a=a/4294967296|0,l.b=a|0):c+=a;for(var d=0;d<c.length+20;d++)l.b^=c.charCodeAt(d)|0,l.next()}function o(a,l){return l.a=a.a,l.b=a.b,l.c=a.c,l.d=a.d,l}function s(a,l){var c=new r(a),d=l&&l.state,u=function(){return(c.next()>>>0)/4294967296};return u.double=function(){do var h=c.next()>>>11,p=(c.next()>>>0)/4294967296,g=(h+p)/(1<<21);while(g===0);return g},u.int32=c.next,u.quick=u,d&&(typeof d=="object"&&o(d,c),u.state=function(){return o(c,{})}),u}i&&i.exports?i.exports=s:this.tychei=s})(K0,t)})(Qn)),Qn.exports}var Jn={exports:{}};const q0={},Z0=Object.freeze(Object.defineProperty({__proto__:null,default:q0},Symbol.toStringTag,{value:"Module"})),G0=Yh(Z0);var Q0=Jn.exports,Fl;function J0(){return Fl||(Fl=1,(function(t){(function(e,i,n){var r=256,o=6,s=52,a="random",l=n.pow(r,o),c=n.pow(2,s),d=c*2,u=r-1,h;function p(x,T,R){var w=[];T=T==!0?{entropy:!0}:T||{};var F=b(P(T.entropy?[x,I(i)]:x??k(),3),w),L=new g(w),Y=function(){for(var K=L.g(o),z=l,j=0;K<c;)K=(K+j)*r,z*=r,j=L.g(1);for(;K>=d;)K/=2,z/=2,j>>>=1;return(K+j)/z};return Y.int32=function(){return L.g(4)|0},Y.quick=function(){return L.g(4)/4294967296},Y.double=Y,b(I(L.S),i),(T.pass||R||function(K,z,j,v){return v&&(v.S&&y(v,L),K.state=function(){return y(L,{})}),j?(n[a]=K,z):K})(Y,F,"global"in T?T.global:this==n,T.state)}function g(x){var T,R=x.length,w=this,F=0,L=w.i=w.j=0,Y=w.S=[];for(R||(x=[R++]);F<r;)Y[F]=F++;for(F=0;F<r;F++)Y[F]=Y[L=u&L+x[F%R]+(T=Y[F])],Y[L]=T;(w.g=function(K){for(var z,j=0,v=w.i,N=w.j,A=w.S;K--;)z=A[v=u&v+1],j=j*r+A[u&(A[v]=A[N=u&N+z])+(A[N]=z)];return w.i=v,w.j=N,j})(r)}function y(x,T){return T.i=x.i,T.j=x.j,T.S=x.S.slice(),T}function P(x,T){var R=[],w=typeof x,F;if(T&&w=="object")for(F in x)try{R.push(P(x[F],T-1))}catch{}return R.length?R:w=="string"?x:x+"\0"}function b(x,T){for(var R=x+"",w,F=0;F<R.length;)T[u&F]=u&(w^=T[u&F]*19)+R.charCodeAt(F++);return I(T)}function k(){try{var x;return h&&(x=h.randomBytes)?x=x(r):(x=new Uint8Array(r),(e.crypto||e.msCrypto).getRandomValues(x)),I(x)}catch{var T=e.navigator,R=T&&T.plugins;return[+new Date,e,R,e.screen,I(i)]}}function I(x){return String.fromCharCode.apply(0,x)}if(b(n.random(),i),t.exports){t.exports=p;try{h=G0}catch{}}else n["seed"+a]=p})(typeof self<"u"?self:Q0,[],Math)})(Jn)),Jn.exports}var Io,Nl;function eS(){if(Nl)return Io;Nl=1;var t=U0(),e=L0(),i=V0(),n=$0(),r=Y0(),o=j0(),s=J0();return s.alea=t,s.xor128=e,s.xorwow=i,s.xorshift7=n,s.xor4096=r,s.tychei=o,Io=s,Io}var tS=eS();const iS=Kh(tS);function nS(t,e){for(var i=0;i<e.length;i++){var n=e[i];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,oS(n.key),n)}}function Ks(t,e,i){return e&&nS(t.prototype,e),Object.defineProperty(t,"prototype",{writable:!1}),t}function Yd(t,e){t.prototype=Object.create(e.prototype),t.prototype.constructor=t,cs(t,e)}function cs(t,e){return cs=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,r){return n.__proto__=r,n},cs(t,e)}function rS(t,e){if(typeof t!="object"||t===null)return t;var i=t[Symbol.toPrimitive];if(i!==void 0){var n=i.call(t,e);if(typeof n!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(t)}function oS(t){var e=rS(t,"string");return typeof e=="symbol"?e:String(e)}var Ur=(function(){function t(){}var e=t.prototype;return e._seed=function(n,r){if(n===(n||0))return n;for(var o=""+n,s=0,a=0;a<o.length;++a)s^=o.charCodeAt(a)|0;return s},t})(),Ml=(function(t){Yd(e,t);function e(n,r){var o;return o=t.call(this)||this,o._rng=void 0,o.seed(n,r),o}var i=e.prototype;return i.next=function(){return this._rng()},i.seed=function(r,o){this._rng=r},i.clone=function(r,o){return new e(this._rng,o)},Ks(e,[{key:"name",get:function(){return"function"}}]),e})(Ur),Ol=(function(){var t=[].slice.call(arguments),e=t,i=e[0],n=i===void 0?"default":i;switch(typeof n){case"object":if(n instanceof Ur)return n;break;case"function":return new Ml(n);case"number":case"string":default:return new Ml(iS.apply(void 0,t))}throw new Error('invalid RNG "'+n+'"')}),sS=(function(t,e,i){return e===void 0&&(e=0),i===void 0&&(i=1),function(){return t.next()*(i-e)+e}});function Ze(t){return new aS(t)}var aS=function(e){var i=this;this.n=void 0,this.isInt=function(){if(Number.isInteger(i.n))return i;throw new Error("Expected number to be an integer, got "+i.n)},this.isPositive=function(){if(i.n>0)return i;throw new Error("Expected number to be positive, got "+i.n)},this.lessThan=function(n){if(i.n<n)return i;throw new Error("Expected number to be less than "+n+", got "+i.n)},this.greaterThanOrEqual=function(n){if(i.n>=n)return i;throw new Error("Expected number to be greater than or equal to "+n+", got "+i.n)},this.greaterThan=function(n){if(i.n>n)return i;throw new Error("Expected number to be greater than "+n+", got "+i.n)},this.n=e},lS=(function(t,e,i){return e===void 0&&(e=0),i===void 0&&(i=1),i===void 0&&(i=e===void 0?1:e,e=0),Ze(e).isInt(),Ze(i).isInt(),function(){return Math.floor(t.next()*(i-e+1)+e)}}),cS=(function(t){return function(){return t.next()>=.5}}),dS=(function(t,e,i){return e===void 0&&(e=0),i===void 0&&(i=1),function(){var n,r,o;do n=t.next()*2-1,r=t.next()*2-1,o=n*n+r*r;while(!o||o>1);return e+i*r*Math.sqrt(-2*Math.log(o)/o)}}),uS=(function(t,e,i){e===void 0&&(e=0),i===void 0&&(i=1);var n=t.normal(e,i);return function(){return Math.exp(n())}}),hS=(function(t,e){return e===void 0&&(e=.5),Ze(e).greaterThanOrEqual(0).lessThan(1),function(){return Math.floor(t.next()+e)}}),fS=(function(t,e,i){return e===void 0&&(e=1),i===void 0&&(i=.5),Ze(e).isInt().isPositive(),Ze(i).greaterThanOrEqual(0).lessThan(1),function(){for(var n=0,r=0;n++<e;)t.next()<i&&r++;return r}}),pS=(function(t,e){e===void 0&&(e=.5),Ze(e).greaterThan(0).lessThan(1);var i=1/Math.log(1-e);return function(){return Math.floor(1+Math.log(t.next())*i)}}),gS=[0,0,.6931471805599453,1.791759469228055,3.1780538303479458,4.787491742782046,6.579251212010101,8.525161361065415,10.60460290274525,12.801827480081469],mS=function(e){return gS[e]},SS=.9189385332046727,xS=(function(t,e){if(e===void 0&&(e=1),Ze(e).isPositive(),e<10){var i=Math.exp(-e);return function(){for(var l=i,c=0,d=t.next();d>l;)d=d-l,l=e*l/++c;return c}}else{var n=Math.sqrt(e),r=.931+2.53*n,o=-.059+.02483*r,s=1.1239+1.1328/(r-3.4),a=.9277-3.6224/(r-2);return function(){for(;;){var l=void 0,c=t.next();if(c<=.86*a)return l=c/a-.43,Math.floor((2*o/(.5-Math.abs(l))+r)*l+e+.445);c>=a?l=t.next()-.5:(l=c/a-.93,l=(l<0?-.5:.5)-l,c=t.next()*a);var d=.5-Math.abs(l);if(!(d<.013&&c>d)){var u=Math.floor((2*o/d+r)*l+e+.445);if(c=c*s/(o/(d*d)+r),u>=10){var h=(u+.5)*Math.log(e/u)-e-SS+u-(.08333333333333333-(.002777777777777778-1/(1260*u*u))/(u*u))/u;if(Math.log(c*n)<=h)return u}else if(u>=0){var p,g=(p=mS(u))!=null?p:0;if(Math.log(c)<=u*Math.log(e)-e-g)return u}}}}}}),vS=(function(t,e){return e===void 0&&(e=1),Ze(e).isPositive(),function(){return-Math.log(1-t.next())/e}}),yS=(function(t,e){return e===void 0&&(e=1),Ze(e).isInt().greaterThanOrEqual(0),function(){for(var i=0,n=0;n<e;++n)i+=t.next();return i}}),_S=(function(t,e){e===void 0&&(e=1),Ze(e).isInt().isPositive();var i=t.irwinHall(e);return function(){return i()/e}}),TS=(function(t,e){e===void 0&&(e=1),Ze(e).greaterThanOrEqual(0);var i=1/e;return function(){return 1/Math.pow(1-t.next(),i)}}),bS=(function(t){Yd(e,t);function e(){return t.apply(this,arguments)||this}var i=e.prototype;return i.next=function(){return Math.random()},i.seed=function(r,o){},i.clone=function(){return new e},Ks(e,[{key:"name",get:function(){return"default"}}]),e})(Ur),Kd=(function(){function t(i){var n=this;this._rng=void 0,this._patch=void 0,this._cache={},this.next=function(){return n._rng.next()},this.float=function(r,o){return n.uniform(r,o)()},this.int=function(r,o){return n.uniformInt(r,o)()},this.integer=function(r,o){return n.uniformInt(r,o)()},this.bool=function(){return n.uniformBoolean()()},this.boolean=function(){return n.uniformBoolean()()},this.uniform=function(r,o){return n._memoize("uniform",sS,r,o)},this.uniformInt=function(r,o){return n._memoize("uniformInt",lS,r,o)},this.uniformBoolean=function(){return n._memoize("uniformBoolean",cS)},this.normal=function(r,o){return dS(n,r,o)},this.logNormal=function(r,o){return uS(n,r,o)},this.bernoulli=function(r){return hS(n,r)},this.binomial=function(r,o){return fS(n,r,o)},this.geometric=function(r){return pS(n,r)},this.poisson=function(r){return xS(n,r)},this.exponential=function(r){return vS(n,r)},this.irwinHall=function(r){return yS(n,r)},this.bates=function(r){return _S(n,r)},this.pareto=function(r){return TS(n,r)},i&&i instanceof Ur?this.use(i):this.use(new bS),this._cache={}}var e=t.prototype;return e.clone=function(){var n=[].slice.call(arguments);return n.length?new t(Ol.apply(void 0,n)):new t(this.rng.clone())},e.use=function(){this._rng=Ol.apply(void 0,[].slice.call(arguments))},e.patch=function(){if(this._patch)throw new Error("Math.random already patched");this._patch=Math.random,Math.random=this.uniform()},e.unpatch=function(){this._patch&&(Math.random=this._patch,delete this._patch)},e.choice=function(n){if(!Array.isArray(n))throw new Error("Random.choice expected input to be an array, got "+typeof n);var r=n==null?void 0:n.length;if(r>0){var o=this.uniformInt(0,r-1)();return n[o]}else return},e._memoize=function(n,r){var o=[].slice.call(arguments,2),s=""+o.join(";"),a=this._cache[n];return(a===void 0||a.key!==s)&&(a={key:s,distribution:r.apply(void 0,[this].concat(o))},this._cache[n]=a),a.distribution},Ks(t,[{key:"rng",get:function(){return this._rng}}]),t})();new Kd;var PS=`<div class="gl-box">
  <svg viewBox="0 0 55 60">
    <text x="27" y="56" class="gl-fps">00 FPS</text>
    <text x="28" y="8" class="gl-mem"></text>
    <rect x="0" y="14" rx="4" ry="4" width="55" height="32"></rect>
    <polyline class="gl-chart"></polyline>
  </svg>
  <svg viewBox="0 0 14 60" class="gl-cpu-svg">
    <line x1="7" y1="38" x2="7" y2="11" class="opacity"/>
    <line x1="7" y1="38" x2="7" y2="11" class="gl-cpu" stroke-dasharray="0 27"/>
    <path d="M5.35 43c-.464 0-.812.377-.812.812v1.16c-.783.1972-1.421.812-1.595 1.624h-1.16c-.435 0-.812.348-.812.812s.348.812.812.812h1.102v1.653H1.812c-.464 0-.812.377-.812.812 0 .464.377.812.812.812h1.131c.1943.783.812 1.392 1.595 1.595v1.131c0 .464.377.812.812.812.464 0 .812-.377.812-.812V53.15h1.653v1.073c0 .464.377.812.812.812.464 0 .812-.377.812-.812v-1.131c.783-.1943 1.392-.812 1.595-1.595h1.131c.464 0 .812-.377.812-.812 0-.464-.377-.812-.812-.812h-1.073V48.22h1.102c.435 0 .812-.348.812-.812s-.348-.812-.812-.812h-1.16c-.1885-.783-.812-1.421-1.595-1.624v-1.131c0-.464-.377-.812-.812-.812-.464 0-.812.377-.812.812v1.073H6.162v-1.073c0-.464-.377-.812-.812-.812zm.58 3.48h2.088c.754 0 1.363.609 1.363 1.363v2.088c0 .754-.609 1.363-1.363 1.363H5.93c-.754 0-1.363-.609-1.363-1.363v-2.088c0-.754.609-1.363 1.363-1.363z"/>
  </svg>
  <svg viewBox="0 0 14 60" class="gl-gpu-svg">
    <line x1="7" y1="38" x2="7" y2="11" class="opacity"/>
    <line x1="7" y1="38" x2="7" y2="11" class="gl-gpu" stroke-dasharray="0 27"/>
    <path d="M1.94775 43.3772a.736.736 0 10-.00416 1.472c.58535.00231.56465.1288.6348.3197.07015.18975.04933.43585.04933.43585l-.00653.05405v8.671a.736.736 0 101.472 0v-1.4145c.253.09522.52785.1495.81765.1495h5.267c1.2535 0 2.254-.9752 2.254-2.185v-3.105c0-1.2075-1.00625-2.185-2.254-2.185h-5.267c-.28865 0-.5635.05405-.8165.1495.01806-.16445.04209-.598-.1357-1.0787-.22425-.6072-.9499-1.2765-2.0125-1.2765zm2.9095 3.6455c.42435 0 .7659.36225.7659.8119v2.9785c0 .44965-.34155.8119-.7659.8119s-.7659-.36225-.7659-.8119v-2.9785c0-.44965.34155-.8119.7659-.8119zm4.117 0a2.3 2.3 0 012.3 2.3 2.3 2.3 0 01-2.3 2.3 2.3 2.3 0 01-2.3-2.3 2.3 2.3 0 012.3-2.3z"/>
  </svg>
</div>`,CS=`#gl-bench {
  position:absolute;
  left:0;
  top:0;
  z-index:1000;
  -webkit-user-select: none;
  -moz-user-select: none;
  user-select: none;
}

#gl-bench div {
  position: relative;
  display: block;
  margin: 4px;
  padding: 0 7px 0 10px;
  background: #6c6;
  border-radius: 15px;
  cursor: pointer;
  opacity: 0.9;
}

#gl-bench svg {
  height: 60px;
  margin: 0 -1px;
}

#gl-bench text {
  font-size: 12px;
  font-family: Helvetica,Arial,sans-serif;
  font-weight: 700;
  dominant-baseline: middle;
  text-anchor: middle;
}

#gl-bench .gl-mem {
  font-size: 9px;
}

#gl-bench line {
  stroke-width: 5;
  stroke: #112211;
  stroke-linecap: round;
}

#gl-bench polyline {
  fill: none;
  stroke: #112211;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 3.5;
}

#gl-bench rect {
  fill: #448844;
}

#gl-bench .opacity {
  stroke: #448844;
}
`;class AS{constructor(e,i={}){this.css=CS,this.svg=PS,this.paramLogger=()=>{},this.chartLogger=()=>{},this.chartLen=20,this.chartHz=20,this.names=[],this.cpuAccums=[],this.gpuAccums=[],this.activeAccums=[],this.chart=new Array(this.chartLen),this.now=()=>performance&&performance.now?performance.now():Date.now(),this.updateUI=()=>{[].forEach.call(this.nodes["gl-gpu-svg"],a=>{a.style.display=this.trackGPU?"inline":"none"})},Object.assign(this,i),this.detected=0,this.finished=[],this.isFramebuffer=0,this.frameId=0;let n,r=0,o,s=a=>{++r<20?n=requestAnimationFrame(s):(this.detected=Math.ceil(1e3*r/(a-o)/70),cancelAnimationFrame(n)),o||(o=a)};if(requestAnimationFrame(s),e){const a=async(c,d)=>Promise.resolve(setTimeout(()=>{e.getError();const u=this.now()-c;d.forEach((h,p)=>{h&&(this.gpuAccums[p]+=u)})},0)),l=(c,d,u)=>function(){const h=d.now();c.apply(u,arguments),d.trackGPU&&d.finished.push(a(h,d.activeAccums.slice(0)))};["drawArrays","drawElements","drawArraysInstanced","drawBuffers","drawElementsInstanced","drawRangeElements"].forEach(c=>{e[c]&&(e[c]=l(e[c],this,e))}),e.getExtension=((c,d)=>function(){let u=c.apply(e,arguments);return u&&["drawElementsInstancedANGLE","drawBuffersWEBGL"].forEach(h=>{u[h]&&(u[h]=l(u[h],d,u))}),u})(e.getExtension,this)}if(!this.withoutUI){this.dom||(this.dom=document.body);let a=document.createElement("div");a.id="gl-bench",this.dom.appendChild(a),this.dom.insertAdjacentHTML("afterbegin",'<style id="gl-bench-style">'+this.css+"</style>"),this.dom=a,this.dom.addEventListener("click",()=>{this.trackGPU=!this.trackGPU,this.updateUI()}),this.paramLogger=((l,c,d)=>{const u=["gl-cpu","gl-gpu","gl-mem","gl-fps","gl-gpu-svg","gl-chart"],h=Object.assign({},u);return u.forEach(p=>h[p]=c.getElementsByClassName(p)),this.nodes=h,(p,g,y,P,b,k,I)=>{h["gl-cpu"][p].style.strokeDasharray=(g*.27).toFixed(0)+" 100",h["gl-gpu"][p].style.strokeDasharray=(y*.27).toFixed(0)+" 100",h["gl-mem"][p].innerHTML=d[p]?d[p]:P?"mem: "+P.toFixed(0)+"mb":"",h["gl-fps"][p].innerHTML=b.toFixed(0)+" FPS",l(d[p],g,y,P,b,k,I)}})(this.paramLogger,this.dom,this.names),this.chartLogger=((l,c)=>{let d={"gl-chart":c.getElementsByClassName("gl-chart")};return(u,h,p)=>{let g="",y=h.length;for(let P=0;P<y;P++){let b=(p+P+1)%y;h[b]!=null&&(g=g+" "+(55*P/(y-1)).toFixed(1)+","+(45-h[b]*22/60/this.detected).toFixed(1))}d["gl-chart"][u].setAttribute("points",g),l(this.names[u],h,p)}})(this.chartLogger,this.dom)}}addUI(e){this.names.indexOf(e)==-1&&(this.names.push(e),this.dom&&(this.dom.insertAdjacentHTML("beforeend",this.svg),this.updateUI()),this.cpuAccums.push(0),this.gpuAccums.push(0),this.activeAccums.push(!1))}nextFrame(e){this.frameId++;const i=e||this.now();if(this.frameId<=1)this.paramFrame=this.frameId,this.paramTime=i;else{let n=i-this.paramTime;if(n>=1e3){const r=this.frameId-this.paramFrame,o=r/n*1e3;for(let s=0;s<this.names.length;s++){const a=this.cpuAccums[s]/n*100,l=this.gpuAccums[s]/n*100,c=performance&&performance.memory?performance.memory.usedJSHeapSize/(1<<20):0;this.paramLogger(s,a,l,c,o,n,r),this.cpuAccums[s]=0,Promise.all(this.finished).then(()=>{this.gpuAccums[s]=0,this.finished=[]})}this.paramFrame=this.frameId,this.paramTime=i}}if(!this.detected||!this.chartFrame)this.chartFrame=this.frameId,this.chartTime=i,this.circularId=0;else{let n=i-this.chartTime,r=this.chartHz*n/1e3;for(;--r>0&&this.detected;){const s=(this.frameId-this.chartFrame)/n*1e3;this.chart[this.circularId%this.chartLen]=s;for(let a=0;a<this.names.length;a++)this.chartLogger(a,this.chart,this.circularId);this.circularId++,this.chartFrame=this.frameId,this.chartTime=i}}}begin(e){this.updateAccums(e)}end(e){this.updateAccums(e)}updateAccums(e){let i=this.names.indexOf(e);i==-1&&(i=this.names.length,this.addUI(e));const n=this.now(),r=n-this.t0;for(let o=0;o<i+1;o++)this.activeAccums[o]&&(this.cpuAccums[o]+=r);this.activeAccums[i]=!this.activeAccums[i],this.t0=n}}function Bl(){let t;if(typeof window<"u"&&window.performance)t=window.performance.now();else if(typeof process<"u"&&process.hrtime){const e=process.hrtime();t=e[0]*1e3+e[1]/1e6}else t=Date.now();return t}class Ul{constructor(e,i){this.sampleSize=1,this.time=0,this.count=0,this.samples=0,this.lastTiming=0,this.lastSampleTime=0,this.lastSampleCount=0,this._count=0,this._time=0,this._samples=0,this._startTime=0,this._timerPending=!1,this.name=e,this.type=i,this.reset()}reset(){return this.time=0,this.count=0,this.samples=0,this.lastTiming=0,this.lastSampleTime=0,this.lastSampleCount=0,this._count=0,this._time=0,this._samples=0,this._startTime=0,this._timerPending=!1,this}setSampleSize(e){return this.sampleSize=e,this}incrementCount(){return this.addCount(1),this}decrementCount(){return this.subtractCount(1),this}addCount(e){return this._count+=e,this._samples++,this._checkSampling(),this}subtractCount(e){return this._count-=e,this._samples++,this._checkSampling(),this}addTime(e){return this._time+=e,this.lastTiming=e,this._samples++,this._checkSampling(),this}timeStart(){return this._startTime=Bl(),this._timerPending=!0,this}timeEnd(){return this._timerPending?(this.addTime(Bl()-this._startTime),this._timerPending=!1,this._checkSampling(),this):this}getSampleAverageCount(){return this.sampleSize>0?this.lastSampleCount/this.sampleSize:0}getSampleAverageTime(){return this.sampleSize>0?this.lastSampleTime/this.sampleSize:0}getSampleHz(){return this.lastSampleTime>0?this.sampleSize/(this.lastSampleTime/1e3):0}getAverageCount(){return this.samples>0?this.count/this.samples:0}getAverageTime(){return this.samples>0?this.time/this.samples:0}getHz(){return this.time>0?this.samples/(this.time/1e3):0}_checkSampling(){this._samples===this.sampleSize&&(this.lastSampleTime=this._time,this.lastSampleCount=this._count,this.count+=this._count,this.time+=this._time,this.samples+=this._samples,this._time=0,this._count=0,this._samples=0)}}class RS{constructor(e){this.stats={},this.id=e.id,this.stats={},this._initializeStats(e.stats),Object.seal(this)}get(e,i="count"){return this._getOrCreate({name:e,type:i})}get size(){return Object.keys(this.stats).length}reset(){for(const e of Object.values(this.stats))e.reset();return this}forEach(e){for(const i of Object.values(this.stats))e(i)}getTable(){const e={};return this.forEach(i=>{e[i.name]={time:i.time||0,count:i.count||0,average:i.getAverageTime()||0,hz:i.getHz()||0}}),e}_initializeStats(e=[]){e.forEach(i=>this._getOrCreate(i))}_getOrCreate(e){const{name:i,type:n}=e;let r=this.stats[i];return r||(e instanceof Ul?r=e:r=new Ul(i,n),this.stats[i]=r),r}}const wS="GPU Time and Memory",kS=["Adapter","GPU","GPU Type","GPU Backend","Frame Rate","CPU Time","GPU Time","GPU Memory","Buffer Memory","Texture Memory","Referenced Buffer Memory","Referenced Texture Memory","Swap Chain Texture"],zl=new WeakMap,Ll=new WeakMap;class ES{constructor(){S(this,"stats",new Map)}getStats(e){return this.get(e)}get(e){this.stats.has(e)||this.stats.set(e,new RS({id:e}));const i=this.stats.get(e);return e===wS&&IS(i,kS),i}}const jd=new ES;function IS(t,e){const i=t.stats;let n=!1;for(const l of e)i[l]||(t.get(l),n=!0);const r=Object.keys(i).length,o=zl.get(t);if(!n&&(o==null?void 0:o.orderedStatNames)===e&&o.statCount===r)return;const s={};let a=Ll.get(e);a||(a=new Set(e),Ll.set(e,a));for(const l of e)i[l]&&(s[l]=i[l]);for(const[l,c]of Object.entries(i))a.has(l)||(s[l]=c);for(const l of Object.keys(i))delete i[l];Object.assign(i,s),zl.set(t,{orderedStatNames:e,statCount:r})}const Bt=globalThis,Qt=globalThis.process||{},Zb=globalThis.navigator||{};function DS(t){var n,r;if(typeof window<"u"&&((n=window.process)==null?void 0:n.type)==="renderer"||typeof process<"u"&&((r=process.versions)!=null&&r.electron))return!0;const i=typeof navigator<"u"&&navigator.userAgent;return!!(i&&i.indexOf("Electron")>=0)}function cn(){return!(typeof process=="object"&&String(process)==="[object process]"&&!(process!=null&&process.browser))||DS()}const qd="4.1.2";function js(t,e){if(!t)throw new Error("Assertion failed")}function Zd(t){if(!t)return 0;let e;switch(typeof t){case"number":e=t;break;case"object":e=t.logLevel||t.priority||0;break;default:return 0}return js(Number.isFinite(e)&&e>=0),e}function FS(t){const{logLevel:e,message:i}=t;t.logLevel=Zd(e);const n=t.args?Array.from(t.args):[];for(;n.length&&n.shift()!==i;);switch(typeof e){case"string":case"function":i!==void 0&&n.unshift(i),t.message=e;break;case"object":Object.assign(t,e);break}typeof t.message=="function"&&(t.message=t.message());const r=typeof t.message;return js(r==="string"||r==="object"),Object.assign(t,{args:n},t.opts)}const ti=()=>{};class NS{constructor({level:e=0}={}){this.userData={},this._onceCache=new Set,this._level=e}set level(e){this.setLevel(e)}get level(){return this.getLevel()}setLevel(e){return this._level=e,this}getLevel(){return this._level}warn(e,...i){return this._log("warn",0,e,i,{once:!0})}error(e,...i){return this._log("error",0,e,i)}log(e,i,...n){return this._log("log",e,i,n)}info(e,i,...n){return this._log("info",e,i,n)}once(e,i,...n){return this._log("once",e,i,n,{once:!0})}_log(e,i,n,r,o={}){const s=FS({logLevel:i,message:n,args:this._buildArgs(i,n,r),opts:o});return this._createLogFunction(e,s,o)}_buildArgs(e,i,n){return[e,i,...n]}_createLogFunction(e,i,n){if(!this._shouldLog(i.logLevel))return ti;const r=this._getOnceTag(n.tag??i.tag??i.message);if((n.once||i.once)&&r!==void 0){if(this._onceCache.has(r))return ti;this._onceCache.add(r)}return this._emit(e,i)}_shouldLog(e){return this.getLevel()>=Zd(e)}_getOnceTag(e){if(e!==void 0)try{return typeof e=="string"?e:String(e)}catch{return}}}function MS(t){try{const e=window[t],i="__storage_test__";return e.setItem(i,i),e.removeItem(i),e}catch{return null}}class OS{constructor(e,i,n="sessionStorage"){this.storage=MS(n),this.id=e,this.config=i,this._loadConfiguration()}getConfiguration(){return this.config}setConfiguration(e){if(Object.assign(this.config,e),this.storage){const i=JSON.stringify(this.config);this.storage.setItem(this.id,i)}}_loadConfiguration(){let e={};if(this.storage){const i=this.storage.getItem(this.id);e=i?JSON.parse(i):{}}return Object.assign(this.config,e),this}}function BS(t){let e;return t<10?e=`${t.toFixed(2)}ms`:t<100?e=`${t.toFixed(1)}ms`:t<1e3?e=`${t.toFixed(0)}ms`:e=`${(t/1e3).toFixed(2)}s`,e}function US(t,e=8){const i=Math.max(e-t.length,0);return`${" ".repeat(i)}${t}`}var hr;(function(t){t[t.BLACK=30]="BLACK",t[t.RED=31]="RED",t[t.GREEN=32]="GREEN",t[t.YELLOW=33]="YELLOW",t[t.BLUE=34]="BLUE",t[t.MAGENTA=35]="MAGENTA",t[t.CYAN=36]="CYAN",t[t.WHITE=37]="WHITE",t[t.BRIGHT_BLACK=90]="BRIGHT_BLACK",t[t.BRIGHT_RED=91]="BRIGHT_RED",t[t.BRIGHT_GREEN=92]="BRIGHT_GREEN",t[t.BRIGHT_YELLOW=93]="BRIGHT_YELLOW",t[t.BRIGHT_BLUE=94]="BRIGHT_BLUE",t[t.BRIGHT_MAGENTA=95]="BRIGHT_MAGENTA",t[t.BRIGHT_CYAN=96]="BRIGHT_CYAN",t[t.BRIGHT_WHITE=97]="BRIGHT_WHITE"})(hr||(hr={}));const zS=10;function Wl(t){return typeof t!="string"?t:(t=t.toUpperCase(),hr[t]||hr.WHITE)}function LS(t,e,i){return!cn&&typeof t=="string"&&(e&&(t=`\x1B[${Wl(e)}m${t}\x1B[39m`),i&&(t=`\x1B[${Wl(i)+zS}m${t}\x1B[49m`)),t}function WS(t,e=["constructor"]){const i=Object.getPrototypeOf(t),n=Object.getOwnPropertyNames(i),r=t;for(const o of n){const s=r[o];typeof s=="function"&&(e.find(a=>o===a)||(r[o]=s.bind(t)))}}class Gd{getHighResolutionTimer(){var i,n,r;let e;if(cn()&&Bt.performance)e=(n=(i=Bt==null?void 0:Bt.performance)==null?void 0:i.now)==null?void 0:n.call(i);else if("hrtime"in Qt){const o=(r=Qt==null?void 0:Qt.hrtime)==null?void 0:r.call(Qt);e=o[0]*1e3+o[1]/1e6}else e=Date.now();return e}getMemoryUsageMB(){var n;const e=Bt==null?void 0:Bt.performance,i=(n=e==null?void 0:e.memory)==null?void 0:n.usedJSHeapSize;return i==null?null:Math.trunc(i/1024/1024)}}const Ut=new Gd;globalThis.Probe=Gd;globalThis.probe=Ut;const Jt={debug:cn()&&console.debug||console.log,log:console.log,info:console.info,warn:console.warn,error:console.error},Do={enabled:!0,level:0};class Qd extends NS{constructor({id:e}={id:""}){super({level:0}),this.VERSION=qd,this._startTs=Ut.getHighResolutionTimer(),this._deltaTs=Ut.getHighResolutionTimer(),this.userData={},this.LOG_THROTTLE_TIMEOUT=0,this.id=e,this.userData={},this._storage=new OS(`__probe-${this.id}__`,{[this.id]:Do}),this.timeStamp(`${this.id} started`),WS(this),Object.seal(this)}isEnabled(){return this._getConfiguration().enabled}getLevel(){return this._getConfiguration().level}getTotal(){return Number((Ut.getHighResolutionTimer()-this._startTs).toPrecision(10))}getDelta(){return Number((Ut.getHighResolutionTimer()-this._deltaTs).toPrecision(10))}set priority(e){this.level=e}get priority(){return this.level}getPriority(){return this.level}enable(e=!0){return this._updateConfiguration({enabled:e}),this}setLevel(e){return this._updateConfiguration({level:e}),this}get(e){return this._getConfiguration()[e]}set(e,i){this._updateConfiguration({[e]:i})}settings(){console.table?console.table(this._storage.config):console.log(this._storage.config)}assert(e,i){if(!e)throw new Error(i||"Assertion failed")}warn(e,...i){return this._log("warn",0,e,i,{method:Jt.warn,once:!0})}error(e,...i){return this._log("error",0,e,i,{method:Jt.error})}deprecated(e,i){return this.warn(`\`${e}\` is deprecated and will be removed in a later version. Use \`${i}\` instead`)}removed(e,i){return this.error(`\`${e}\` has been removed. Use \`${i}\` instead`)}probe(e,i,...n){const r=Ut.getMemoryUsageMB();if(r!==null){const o=`${r}MB `;typeof i=="function"?i=()=>`${o}${i()}`:typeof i=="string"&&(i=`${o}${i}`)}return this._log("log",e,i,n,{method:Jt.log,time:!0,once:!0})}log(e,i,...n){return this._log("log",e,i,n,{method:Jt.debug})}info(e,i,...n){return this._log("info",e,i,n,{method:console.info})}once(e,i,...n){return this._log("once",e,i,n,{method:Jt.debug||Jt.info,once:!0})}table(e,i,n){return i?this._log("table",e,i,n&&[n]||[],{method:console.table||ti,tag:HS(i)}):ti}time(e,i){return this._log("time",e,i,[],{method:console.time?console.time:console.info})}timeEnd(e,i){return this._log("time",e,i,[],{method:console.timeEnd?console.timeEnd:console.info})}timeStamp(e,i){return this._log("time",e,i,[],{method:console.timeStamp||ti})}group(e,i,n={collapsed:!1}){const r=(n.collapsed?console.groupCollapsed:console.group)||console.info;return this._log("group",e,i,[],{method:r})}groupCollapsed(e,i,n={}){return this.group(e,i,Object.assign({},n,{collapsed:!0}))}groupEnd(e){return this._log("groupEnd",e,"",[],{method:console.groupEnd||ti})}withGroup(e,i,n){this.group(e,i)();try{n()}finally{this.groupEnd(e)()}}trace(){console.trace&&console.trace()}_shouldLog(e){return this.isEnabled()&&super._shouldLog(e)}_emit(e,i){const n=i.method;js(n),i.total=this.getTotal(),i.delta=this.getDelta(),this._deltaTs=Ut.getHighResolutionTimer();const r=VS(this.id,i.message,i);return n.bind(console,r,...i.args)}_getConfiguration(){return this._storage.config[this.id]||this._updateConfiguration(Do),this._storage.config[this.id]}_updateConfiguration(e){const i=this._storage.config[this.id]||{...Do};this._storage.setConfiguration({[this.id]:{...i,...e}})}}Qd.VERSION=qd;function VS(t,e,i){if(typeof e=="string"){const n=i.time?US(BS(i.total)):"";e=i.time?`${t}: ${n}  ${e}`:`${t}: ${e}`,e=LS(e,i.color,i.background)}return e}function HS(t){for(const e in t)for(const i in t[e])return i||"untitled";return"empty"}const D=new Qd({id:"luma.gl"}),Fo={};function zr(t="id"){Fo[t]=Fo[t]||1;const e=Fo[t]++;return`${t}-${e}`}const $S="cpu-hotspot-profiler",Vl="GPU Resource Counts",Hl="Resource Counts",$l="GPU Time and Memory",XS=["Resources","Buffers","Textures","Samplers","TextureViews","Framebuffers","QuerySets","Shaders","RenderPipelines","ComputePipelines","PipelineLayouts","VertexArrays","RenderPasss","ComputePasss","CommandEncoders","CommandBuffers"],YS=["Resources","Buffers","Textures","Samplers","TextureViews","Framebuffers","QuerySets","Shaders","RenderPipelines","SharedRenderPipelines","ComputePipelines","PipelineLayouts","VertexArrays","RenderPasss","ComputePasss","CommandEncoders","CommandBuffers"],KS=XS.flatMap(t=>[`${t} Created`,`${t} Active`]),jS=YS.flatMap(t=>[`${t} Created`,`${t} Active`]),Xl=new WeakMap,Yl=new WeakMap;class De{constructor(e,i,n){S(this,"id");S(this,"props");S(this,"userData",{});S(this,"_device");S(this,"destroyed",!1);S(this,"allocatedBytes",0);S(this,"allocatedBytesName",null);S(this,"_attachedResources",new Set);if(!e)throw new Error("no device");this._device=e,this.props=qS(i,n);const r=this.props.id!=="undefined"?this.props.id:zr(this[Symbol.toStringTag]);this.props.id=r,this.id=r,this.userData=this.props.userData||{},this.addStats()}toString(){return`${this[Symbol.toStringTag]||this.constructor.name}:"${this.id}"`}destroy(){this.destroyed||this.destroyResource()}delete(){return this.destroy(),this}getProps(){return this.props}attachResource(e){this._attachedResources.add(e)}detachResource(e){this._attachedResources.delete(e)}destroyAttachedResource(e){this._attachedResources.delete(e)&&e.destroy()}destroyAttachedResources(){for(const e of this._attachedResources)e.destroy();this._attachedResources=new Set}destroyResource(){this.destroyed||(this.destroyAttachedResources(),this.removeStats(),this.destroyed=!0)}removeStats(){const e=$i(this._device),i=e?bt():0,n=[this._device.statsManager.getStats(Vl),this._device.statsManager.getStats(Hl)],r=jl(this._device);for(const s of n)Kl(s,r);const o=this.getStatsName();for(const s of n)s.get("Resources Active").decrementCount(),s.get(`${o}s Active`).decrementCount();e&&(e.statsBookkeepingCalls=(e.statsBookkeepingCalls||0)+1,e.statsBookkeepingTimeMs=(e.statsBookkeepingTimeMs||0)+(bt()-i))}trackAllocatedMemory(e,i=this.getStatsName()){const n=$i(this._device),r=n?bt():0,o=this._device.statsManager.getStats($l);this.allocatedBytes>0&&this.allocatedBytesName&&(o.get("GPU Memory").subtractCount(this.allocatedBytes),o.get(`${this.allocatedBytesName} Memory`).subtractCount(this.allocatedBytes)),o.get("GPU Memory").addCount(e),o.get(`${i} Memory`).addCount(e),n&&(n.statsBookkeepingCalls=(n.statsBookkeepingCalls||0)+1,n.statsBookkeepingTimeMs=(n.statsBookkeepingTimeMs||0)+(bt()-r)),this.allocatedBytes=e,this.allocatedBytesName=i}trackReferencedMemory(e,i=this.getStatsName()){this.trackAllocatedMemory(e,`Referenced ${i}`)}trackDeallocatedMemory(e=this.getStatsName()){if(this.allocatedBytes===0){this.allocatedBytesName=null;return}const i=$i(this._device),n=i?bt():0,r=this._device.statsManager.getStats($l);r.get("GPU Memory").subtractCount(this.allocatedBytes),r.get(`${this.allocatedBytesName||e} Memory`).subtractCount(this.allocatedBytes),i&&(i.statsBookkeepingCalls=(i.statsBookkeepingCalls||0)+1,i.statsBookkeepingTimeMs=(i.statsBookkeepingTimeMs||0)+(bt()-n)),this.allocatedBytes=0,this.allocatedBytesName=null}trackDeallocatedReferencedMemory(e=this.getStatsName()){this.trackDeallocatedMemory(`Referenced ${e}`)}addStats(){const e=this.getStatsName(),i=$i(this._device),n=i?bt():0,r=[this._device.statsManager.getStats(Vl),this._device.statsManager.getStats(Hl)],o=jl(this._device);for(const s of r)Kl(s,o);for(const s of r)s.get("Resources Created").incrementCount(),s.get("Resources Active").incrementCount(),s.get(`${e}s Created`).incrementCount(),s.get(`${e}s Active`).incrementCount();i&&(i.statsBookkeepingCalls=(i.statsBookkeepingCalls||0)+1,i.statsBookkeepingTimeMs=(i.statsBookkeepingTimeMs||0)+(bt()-n)),ZS(this._device,e)}getStatsName(){return GS(this)}}S(De,"defaultProps",{id:"undefined",handle:void 0,userData:void 0});function qS(t,e){const i={...e};for(const n in t)t[n]!==void 0&&(i[n]=t[n]);return i}function Kl(t,e){const i=t.stats;let n=!1;for(const l of e)i[l]||(t.get(l),n=!0);const r=Object.keys(i).length,o=Xl.get(t);if(!n&&(o==null?void 0:o.orderedStatNames)===e&&o.statCount===r)return;const s={};let a=Yl.get(e);a||(a=new Set(e),Yl.set(e,a));for(const l of e)i[l]&&(s[l]=i[l]);for(const[l,c]of Object.entries(i))a.has(l)||(s[l]=c);for(const l of Object.keys(i))delete i[l];Object.assign(i,s),Xl.set(t,{orderedStatNames:e,statCount:r})}function jl(t){return t.type==="webgl"?jS:KS}function $i(t){const e=t.userData[$S];return e!=null&&e.enabled?e:null}function bt(){var t,e;return((e=(t=globalThis.performance)==null?void 0:t.now)==null?void 0:e.call(t))??Date.now()}function ZS(t,e){const i=$i(t);if(!(!i||!i.activeDefaultFramebufferAcquireDepth))switch(i.transientCanvasResourceCreates=(i.transientCanvasResourceCreates||0)+1,e){case"Texture":i.transientCanvasTextureCreates=(i.transientCanvasTextureCreates||0)+1;break;case"TextureView":i.transientCanvasTextureViewCreates=(i.transientCanvasTextureViewCreates||0)+1;break;case"Sampler":i.transientCanvasSamplerCreates=(i.transientCanvasSamplerCreates||0)+1;break;case"Framebuffer":i.transientCanvasFramebufferCreates=(i.transientCanvasFramebufferCreates||0)+1;break}}function GS(t){let e=Object.getPrototypeOf(t);for(;e;){const i=Object.getPrototypeOf(e);if(!i||i===De.prototype)return QS(e)||t[Symbol.toStringTag]||t.constructor.name;e=i}return t[Symbol.toStringTag]||t.constructor.name}function QS(t){const e=Object.getOwnPropertyDescriptor(t,Symbol.toStringTag);return typeof(e==null?void 0:e.get)=="function"?e.get.call(t):typeof(e==null?void 0:e.value)=="string"?e.value:null}const Ae=class Ae extends De{constructor(i,n){const r={...n};(n.usage||0)&Ae.INDEX&&!n.indexType&&(n.data instanceof Uint32Array?r.indexType="uint32":n.data instanceof Uint16Array?r.indexType="uint16":n.data instanceof Uint8Array&&(r.indexType="uint8")),delete r.data;super(i,r,Ae.defaultProps);S(this,"usage");S(this,"indexType");S(this,"updateTimestamp");S(this,"debugData",new ArrayBuffer(0));this.usage=r.usage||0,this.indexType=r.indexType,this.updateTimestamp=i.incrementTimestamp()}get[Symbol.toStringTag](){return"Buffer"}clone(i){return this.device.createBuffer({...this.props,...i})}_setDebugData(i,n,r){let o=null,s;ArrayBuffer.isView(i)?(o=i,s=i.buffer):s=i;const a=Math.min(i?i.byteLength:r,Ae.DEBUG_DATA_MAX_LENGTH);if(s===null)this.debugData=new ArrayBuffer(a);else{const l=Math.min((o==null?void 0:o.byteOffset)||0,s.byteLength),c=Math.max(0,s.byteLength-l),d=Math.min(a,c);this.debugData=new Uint8Array(s,l,d).slice().buffer}}};S(Ae,"INDEX",16),S(Ae,"VERTEX",32),S(Ae,"UNIFORM",64),S(Ae,"STORAGE",128),S(Ae,"INDIRECT",256),S(Ae,"QUERY_RESOLVE",512),S(Ae,"MAP_READ",1),S(Ae,"MAP_WRITE",2),S(Ae,"COPY_SRC",4),S(Ae,"COPY_DST",8),S(Ae,"DEBUG_DATA_MAX_LENGTH",32),S(Ae,"defaultProps",{...De.defaultProps,usage:0,byteLength:0,byteOffset:0,data:null,indexType:"uint16",onMapped:void 0});let U=Ae;class JS{getDataTypeInfo(e){const[i,n,r]=No[e],o=e.includes("norm"),s=!o&&!e.startsWith("float"),a=e.startsWith("s");return{signedType:i,primitiveType:n,byteLength:r,normalized:o,integer:s,signed:a}}getNormalizedDataType(e){const i=e;switch(i){case"uint8":return"unorm8";case"sint8":return"snorm8";case"uint16":return"unorm16";case"sint16":return"snorm16";default:return i}}alignTo(e,i){switch(i){case 1:return e;case 2:return e+e%2;default:return e+(4-e%4)%4}}getDataType(e){const i=ArrayBuffer.isView(e)?e.constructor:e;if(i===Uint8ClampedArray)return"uint8";const n=Object.values(No).find(r=>i===r[4]);if(!n)throw new Error(i.name);return n[0]}getTypedArrayConstructor(e){const[,,,,i]=No[e];return i}}const Xi=new JS,No={uint8:["uint8","u32",1,!1,Uint8Array],sint8:["sint8","i32",1,!1,Int8Array],unorm8:["uint8","f32",1,!0,Uint8Array],snorm8:["sint8","f32",1,!0,Int8Array],uint16:["uint16","u32",2,!1,Uint16Array],sint16:["sint16","i32",2,!1,Int16Array],unorm16:["uint16","u32",2,!0,Uint16Array],snorm16:["sint16","i32",2,!0,Int16Array],float16:["float16","f16",2,!1,Uint16Array],float32:["float32","f32",4,!1,Float32Array],uint32:["uint32","u32",4,!1,Uint32Array],sint32:["sint32","i32",4,!1,Int32Array]};class ex{getVertexFormatInfo(e){let i;e.endsWith("-webgl")&&(e.replace("-webgl",""),i=!0);const[n,r]=e.split("x"),o=n,s=r?parseInt(r):1,a=Xi.getDataTypeInfo(o),l={type:o,components:s,byteLength:a.byteLength*s,integer:a.integer,signed:a.signed,normalized:a.normalized};return i&&(l.webglOnly=!0),l}makeVertexFormat(e,i,n){const r=n?Xi.getNormalizedDataType(e):e;switch(r){case"unorm8":return i===1?"unorm8":i===3?"unorm8x3-webgl":`${r}x${i}`;case"snorm8":return i===1?"snorm8":i===3?"snorm8x3-webgl":`${r}x${i}`;case"uint8":case"sint8":if(i===1||i===3)throw new Error(`size: ${i}`);return`${r}x${i}`;case"uint16":return i===1?"uint16":i===3?"uint16x3-webgl":`${r}x${i}`;case"sint16":return i===1?"sint16":i===3?"sint16x3-webgl":`${r}x${i}`;case"unorm16":return i===1?"unorm16":i===3?"unorm16x3-webgl":`${r}x${i}`;case"snorm16":return i===1?"snorm16":i===3?"snorm16x3-webgl":`${r}x${i}`;case"float16":if(i===1||i===3)throw new Error(`size: ${i}`);return`${r}x${i}`;default:return i===1?r:`${r}x${i}`}}getVertexFormatFromAttribute(e,i,n){if(!i||i>4)throw new Error(`size ${i}`);const r=i,o=Xi.getDataType(e);return this.makeVertexFormat(o,r,n)}getCompatibleVertexFormat(e){let i;switch(e.primitiveType){case"f32":i="float32";break;case"i32":i="sint32";break;case"u32":i="uint32";break;case"f16":return e.components<=2?"float16x2":"float16x4"}return e.components===1?i:`${i}x${e.components}`}}const en=new ex,Ee="texture-compression-bc",ne="texture-compression-astc",nt="texture-compression-etc2",tx="texture-compression-etc1-webgl",In="texture-compression-pvrtc-webgl",Mo="texture-compression-atc-webgl",Dn="float32-renderable-webgl",Oo="float16-renderable-webgl",ix="rgb9e5ufloat-renderable-webgl",Bo="snorm8-renderable-webgl",Pt="norm16-webgl",Uo="norm16-renderable-webgl",zo="snorm16-renderable-webgl",Fn="float32-filterable",ql="float16-filterable-webgl";function Jd(t){const e=eu[t];if(!e)throw new Error(`Unsupported texture format ${t}`);return e}function nx(){return eu}const rx={r8unorm:{},rg8unorm:{},"rgb8unorm-webgl":{},rgba8unorm:{},"rgba8unorm-srgb":{},r8snorm:{render:Bo},rg8snorm:{render:Bo},"rgb8snorm-webgl":{},rgba8snorm:{render:Bo},r8uint:{},rg8uint:{},rgba8uint:{},r8sint:{},rg8sint:{},rgba8sint:{},bgra8unorm:{},"bgra8unorm-srgb":{},r16unorm:{f:Pt,render:Uo},rg16unorm:{f:Pt,render:Uo},"rgb16unorm-webgl":{f:Pt,render:!1},rgba16unorm:{f:Pt,render:Uo},r16snorm:{f:Pt,render:zo},rg16snorm:{f:Pt,render:zo},"rgb16snorm-webgl":{f:Pt,render:!1},rgba16snorm:{f:Pt,render:zo},r16uint:{},rg16uint:{},rgba16uint:{},r16sint:{},rg16sint:{},rgba16sint:{},r16float:{render:Oo,filter:"float16-filterable-webgl"},rg16float:{render:Oo,filter:ql},rgba16float:{render:Oo,filter:ql},r32uint:{},rg32uint:{},rgba32uint:{},r32sint:{},rg32sint:{},rgba32sint:{},r32float:{render:Dn,filter:Fn},rg32float:{render:!1,filter:Fn},"rgb32float-webgl":{render:Dn,filter:Fn},rgba32float:{render:Dn,filter:Fn},"rgba4unorm-webgl":{channels:"rgba",bitsPerChannel:[4,4,4,4],packed:!0},"rgb565unorm-webgl":{channels:"rgb",bitsPerChannel:[5,6,5,0],packed:!0},"rgb5a1unorm-webgl":{channels:"rgba",bitsPerChannel:[5,5,5,1],packed:!0},rgb9e5ufloat:{channels:"rgb",packed:!0,render:ix},rg11b10ufloat:{channels:"rgb",bitsPerChannel:[11,11,10,0],packed:!0,p:1,render:Dn},rgb10a2unorm:{channels:"rgba",bitsPerChannel:[10,10,10,2],packed:!0,p:1},rgb10a2uint:{channels:"rgba",bitsPerChannel:[10,10,10,2],packed:!0,p:1},stencil8:{attachment:"stencil",bitsPerChannel:[8,0,0,0],dataType:"uint8"},depth16unorm:{attachment:"depth",bitsPerChannel:[16,0,0,0],dataType:"uint16"},depth24plus:{attachment:"depth",bitsPerChannel:[24,0,0,0],dataType:"uint32"},depth32float:{attachment:"depth",bitsPerChannel:[32,0,0,0],dataType:"float32"},"depth24plus-stencil8":{attachment:"depth-stencil",bitsPerChannel:[24,8,0,0],packed:!0},"depth32float-stencil8":{attachment:"depth-stencil",bitsPerChannel:[32,8,0,0],packed:!0}},ox={"bc1-rgb-unorm-webgl":{f:Ee},"bc1-rgb-unorm-srgb-webgl":{f:Ee},"bc1-rgba-unorm":{f:Ee},"bc1-rgba-unorm-srgb":{f:Ee},"bc2-rgba-unorm":{f:Ee},"bc2-rgba-unorm-srgb":{f:Ee},"bc3-rgba-unorm":{f:Ee},"bc3-rgba-unorm-srgb":{f:Ee},"bc4-r-unorm":{f:Ee},"bc4-r-snorm":{f:Ee},"bc5-rg-unorm":{f:Ee},"bc5-rg-snorm":{f:Ee},"bc6h-rgb-ufloat":{f:Ee},"bc6h-rgb-float":{f:Ee},"bc7-rgba-unorm":{f:Ee},"bc7-rgba-unorm-srgb":{f:Ee},"etc2-rgb8unorm":{f:nt},"etc2-rgb8unorm-srgb":{f:nt},"etc2-rgb8a1unorm":{f:nt},"etc2-rgb8a1unorm-srgb":{f:nt},"etc2-rgba8unorm":{f:nt},"etc2-rgba8unorm-srgb":{f:nt},"eac-r11unorm":{f:nt},"eac-r11snorm":{f:nt},"eac-rg11unorm":{f:nt},"eac-rg11snorm":{f:nt},"astc-4x4-unorm":{f:ne},"astc-4x4-unorm-srgb":{f:ne},"astc-5x4-unorm":{f:ne},"astc-5x4-unorm-srgb":{f:ne},"astc-5x5-unorm":{f:ne},"astc-5x5-unorm-srgb":{f:ne},"astc-6x5-unorm":{f:ne},"astc-6x5-unorm-srgb":{f:ne},"astc-6x6-unorm":{f:ne},"astc-6x6-unorm-srgb":{f:ne},"astc-8x5-unorm":{f:ne},"astc-8x5-unorm-srgb":{f:ne},"astc-8x6-unorm":{f:ne},"astc-8x6-unorm-srgb":{f:ne},"astc-8x8-unorm":{f:ne},"astc-8x8-unorm-srgb":{f:ne},"astc-10x5-unorm":{f:ne},"astc-10x5-unorm-srgb":{f:ne},"astc-10x6-unorm":{f:ne},"astc-10x6-unorm-srgb":{f:ne},"astc-10x8-unorm":{f:ne},"astc-10x8-unorm-srgb":{f:ne},"astc-10x10-unorm":{f:ne},"astc-10x10-unorm-srgb":{f:ne},"astc-12x10-unorm":{f:ne},"astc-12x10-unorm-srgb":{f:ne},"astc-12x12-unorm":{f:ne},"astc-12x12-unorm-srgb":{f:ne},"pvrtc-rgb4unorm-webgl":{f:In},"pvrtc-rgba4unorm-webgl":{f:In},"pvrtc-rgb2unorm-webgl":{f:In},"pvrtc-rgba2unorm-webgl":{f:In},"etc1-rbg-unorm-webgl":{f:tx},"atc-rgb-unorm-webgl":{f:Mo},"atc-rgba-unorm-webgl":{f:Mo},"atc-rgbai-unorm-webgl":{f:Mo}},eu={...rx,...ox},sx=/^(r|rg|rgb|rgba|bgra)([0-9]*)([a-z]*)(-srgb)?(-webgl)?$/,ax=["rgb","rgba","bgra"],lx=["depth","stencil"],cx=["bc1","bc2","bc3","bc4","bc5","bc6","bc7","etc1","etc2","eac","atc","astc","pvrtc"];class dx{isColor(e){return ax.some(i=>e.startsWith(i))}isDepthStencil(e){return lx.some(i=>e.startsWith(i))}isCompressed(e){return cx.some(i=>e.startsWith(i))}getInfo(e){return tu(e)}getCapabilities(e){return hx(e)}computeMemoryLayout(e){return ux(e)}}const ot=new dx;function ux({format:t,width:e,height:i,depth:n,byteAlignment:r}){const o=ot.getInfo(t),{bytesPerPixel:s,bytesPerBlock:a=s,blockWidth:l=1,blockHeight:c=1,compressed:d=!1}=o,u=d?Math.ceil(e/l):e,h=d?Math.ceil(i/c):i,p=u*a,g=Math.ceil(p/r)*r,y=h,P=g*y*n;return{bytesPerPixel:s,bytesPerRow:g,rowsPerImage:y,depthOrArrayLayers:n,bytesPerImage:g*y,byteLength:P}}function hx(t){const e=Jd(t),i={format:t,create:e.f??!0,render:e.render??!0,filter:e.filter??!0,blend:e.blend??!0,store:e.store??!0},n=tu(t),r=t.startsWith("depth")||t.startsWith("stencil"),o=n==null?void 0:n.signed,s=n==null?void 0:n.integer,a=n==null?void 0:n.webgl,l=!!(n!=null&&n.compressed);return i.render&&(i.render=!r&&!l),i.filter&&(i.filter=!r&&!o&&!s&&!a),i}function tu(t){let e=fx(t);if(ot.isCompressed(t)){e.channels="rgb",e.components=3,e.bytesPerPixel=1,e.srgb=!1,e.compressed=!0,e.bytesPerBlock=gx(t);const n=px(t);n&&(e.blockWidth=n.blockWidth,e.blockHeight=n.blockHeight)}const i=e.packed?null:sx.exec(t);if(i){const[,n,r,o,s,a]=i,l=`${o}${r}`,c=Xi.getDataTypeInfo(l),d=c.byteLength*8,u=(n==null?void 0:n.length)??1,h=[d,u>=2?d:0,u>=3?d:0,u>=4?d:0];e={format:t,attachment:e.attachment,dataType:c.signedType,components:u,channels:n,integer:c.integer,signed:c.signed,normalized:c.normalized,bitsPerChannel:h,bytesPerPixel:c.byteLength*u,packed:e.packed,srgb:e.srgb},a==="-webgl"&&(e.webgl=!0),s==="-srgb"&&(e.srgb=!0)}return t.endsWith("-webgl")&&(e.webgl=!0),t.endsWith("-srgb")&&(e.srgb=!0),e}function fx(t){var o;const e=Jd(t),i=e.bytesPerPixel||1,n=e.bitsPerChannel||[8,8,8,8];return delete e.bitsPerChannel,delete e.bytesPerPixel,delete e.f,delete e.render,delete e.filter,delete e.blend,delete e.store,{...e,format:t,attachment:e.attachment||"color",channels:e.channels||"r",components:e.components||((o=e.channels)==null?void 0:o.length)||1,bytesPerPixel:i,bitsPerChannel:n,dataType:e.dataType||"uint8",srgb:e.srgb??!1,packed:e.packed??!1,webgl:e.webgl??!1,integer:e.integer??!1,signed:e.signed??!1,normalized:e.normalized??!1,compressed:e.compressed??!1}}function px(t){const i=/.*-(\d+)x(\d+)-.*/.exec(t);if(i){const[,n,r]=i;return{blockWidth:Number(n),blockHeight:Number(r)}}return t.startsWith("bc")||t.startsWith("etc1")||t.startsWith("etc2")||t.startsWith("eac")||t.startsWith("atc")?{blockWidth:4,blockHeight:4}:t.startsWith("pvrtc-rgb4")||t.startsWith("pvrtc-rgba4")?{blockWidth:4,blockHeight:4}:t.startsWith("pvrtc-rgb2")||t.startsWith("pvrtc-rgba2")?{blockWidth:8,blockHeight:4}:null}function gx(t){return t.startsWith("bc1")||t.startsWith("bc4")||t.startsWith("etc1")||t.startsWith("etc2-rgb8")||t.startsWith("etc2-rgb8a1")||t.startsWith("eac-r11")||t==="atc-rgb-unorm-webgl"?8:t.startsWith("bc2")||t.startsWith("bc3")||t.startsWith("bc5")||t.startsWith("bc6h")||t.startsWith("bc7")||t.startsWith("etc2-rgba8")||t.startsWith("eac-rg11")||t.startsWith("astc")||t==="atc-rgba-unorm-webgl"||t==="atc-rgbai-unorm-webgl"?16:t.startsWith("pvrtc")?8:16}function qs(t){return typeof ImageData<"u"&&t instanceof ImageData||typeof ImageBitmap<"u"&&t instanceof ImageBitmap||typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement||typeof VideoFrame<"u"&&t instanceof VideoFrame||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&t instanceof OffscreenCanvas}function iu(t){if(typeof ImageData<"u"&&t instanceof ImageData||typeof ImageBitmap<"u"&&t instanceof ImageBitmap||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&t instanceof OffscreenCanvas)return{width:t.width,height:t.height};if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement)return{width:t.naturalWidth,height:t.naturalHeight};if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)return{width:t.videoWidth,height:t.videoHeight};if(typeof VideoFrame<"u"&&t instanceof VideoFrame)return{width:t.displayWidth,height:t.displayHeight};throw new Error("Unknown image type")}class Gb{}function mx(t,e){const i=ds(t),n=e.map(ds).filter(r=>r!==void 0);return[i,...n].filter(r=>r!==void 0)}function ds(t){var e;if(t!==void 0){if(t===null||typeof t=="string"||typeof t=="number"||typeof t=="boolean")return t;if(t instanceof Error)return t.message;if(Array.isArray(t))return t.map(ds);if(typeof t=="object"){if(Sx(t)){const i=String(t);if(i!=="[object Object]")return i}return xx(t)?vx(t):((e=t.constructor)==null?void 0:e.name)||"Object"}return String(t)}}function Sx(t){return"toString"in t&&typeof t.toString=="function"&&t.toString!==Object.prototype.toString}function xx(t){return"message"in t&&"type"in t}function vx(t){const e=typeof t.type=="string"?t.type:"message",i=typeof t.message=="string"?t.message:"",n=typeof t.lineNum=="number"?t.lineNum:null,r=typeof t.linePos=="number"?t.linePos:null,o=n!==null&&r!==null?` @ ${n}:${r}`:n!==null?` @ ${n}`:"";return`${e}${o}: ${i}`.trim()}class Qb{constructor(e=[],i){S(this,"features");S(this,"disabledFeatures");this.features=new Set(e),this.disabledFeatures=i||{}}*[Symbol.iterator](){yield*this.features}has(e){var i;return!((i=this.disabledFeatures)!=null&&i[e])&&this.features.has(e)}}const br=class br{constructor(e){S(this,"id");S(this,"props");S(this,"userData",{});S(this,"statsManager",jd);S(this,"_factories",{});S(this,"timestamp",0);S(this,"_reused",!1);S(this,"_moduleData",{});S(this,"_textureCaps",{});S(this,"_debugGPUTimeQuery",null);this.props={...br.defaultProps,...e},this.id=this.props.id||zr(this[Symbol.toStringTag].toLowerCase())}get[Symbol.toStringTag](){return"Device"}toString(){return`Device(${this.id})`}getVertexFormatInfo(e){return en.getVertexFormatInfo(e)}isVertexFormatSupported(e){return!0}getTextureFormatInfo(e){return ot.getInfo(e)}getTextureFormatCapabilities(e){let i=this._textureCaps[e];if(!i){const n=this._getDeviceTextureFormatCapabilities(e);i=this._getDeviceSpecificTextureFormatCapabilities(n),this._textureCaps[e]=i}return i}getMipLevelCount(e,i,n=1){const r=Math.max(e,i,n);return 1+Math.floor(Math.log2(r))}isExternalImage(e){return qs(e)}getExternalImageSize(e){return iu(e)}isTextureFormatSupported(e){return this.getTextureFormatCapabilities(e).create}isTextureFormatFilterable(e){return this.getTextureFormatCapabilities(e).filter}isTextureFormatRenderable(e){return this.getTextureFormatCapabilities(e).render}isTextureFormatCompressed(e){return ot.isCompressed(e)}getSupportedCompressedTextureFormats(){const e=[];for(const i of Object.keys(nx()))this.isTextureFormatCompressed(i)&&this.isTextureFormatSupported(i)&&e.push(i);return e}pushDebugGroup(e){this.commandEncoder.pushDebugGroup(e)}popDebugGroup(){var e;(e=this.commandEncoder)==null||e.popDebugGroup()}insertDebugMarker(e){var i;(i=this.commandEncoder)==null||i.insertDebugMarker(e)}loseDevice(){return!1}incrementTimestamp(){return this.timestamp++}reportError(e,i,...n){if(!this.props.onError(e,i)){const o=mx(i,n);return D.error(this.type==="webgl"?"%cWebGL":"%cWebGPU","color: white; background: red; padding: 2px 6px; border-radius: 3px;",e.message,...o)}return()=>{}}debug(){if(this.props.debug)debugger;else D.once(0,`'Type luma.log.set({debug: true}) in console to enable debug breakpoints',
or create a device with the 'debug: true' prop.`)()}getDefaultCanvasContext(){if(!this.canvasContext)throw new Error("Device has no default CanvasContext. See props.createCanvasContext");return this.canvasContext}createFence(){throw new Error("createFence() not implemented")}beginRenderPass(e){return this.commandEncoder.beginRenderPass(e)}beginComputePass(e){return this.commandEncoder.beginComputePass(e)}generateMipmapsWebGPU(e){throw new Error("not implemented")}_createSharedRenderPipelineWebGL(e){throw new Error("_createSharedRenderPipelineWebGL() not implemented")}_createBindGroupLayoutWebGPU(e,i){throw new Error("_createBindGroupLayoutWebGPU() not implemented")}_createBindGroupWebGPU(e,i,n,r,o){throw new Error("_createBindGroupWebGPU() not implemented")}_supportsDebugGPUTime(){return this.features.has("timestamp-query")&&!!(this.props.debug||this.props.debugGPUTime)}_enableDebugGPUTime(e=256){if(!this._supportsDebugGPUTime())return null;if(this._debugGPUTimeQuery)return this._debugGPUTimeQuery;try{this._debugGPUTimeQuery=this.createQuerySet({type:"timestamp",count:e}),this.commandEncoder=this.createCommandEncoder({id:this.commandEncoder.props.id,timeProfilingQuerySet:this._debugGPUTimeQuery})}catch{this._debugGPUTimeQuery=null}return this._debugGPUTimeQuery}_disableDebugGPUTime(){this._debugGPUTimeQuery&&(this.commandEncoder.getTimeProfilingQuerySet()===this._debugGPUTimeQuery&&(this.commandEncoder=this.createCommandEncoder({id:this.commandEncoder.props.id})),this._debugGPUTimeQuery.destroy(),this._debugGPUTimeQuery=null)}_isDebugGPUTimeEnabled(){return this._debugGPUTimeQuery!==null}getCanvasContext(){return this.getDefaultCanvasContext()}readPixelsToArrayWebGL(e,i){throw new Error("not implemented")}readPixelsToBufferWebGL(e,i){throw new Error("not implemented")}setParametersWebGL(e){throw new Error("not implemented")}getParametersWebGL(e){throw new Error("not implemented")}withParametersWebGL(e,i){throw new Error("not implemented")}clearWebGL(e){throw new Error("not implemented")}resetWebGL(){throw new Error("not implemented")}getModuleData(e){var i;return(i=this._moduleData)[e]||(i[e]={}),this._moduleData[e]}static _getCanvasContextProps(e){return e.createCanvasContext===!0?{}:e.createCanvasContext}_getDeviceTextureFormatCapabilities(e){const i=ot.getCapabilities(e),n=o=>(typeof o=="string"?this.features.has(o):o)??!0,r=n(i.create);return{format:e,create:r,render:r&&n(i.render),filter:r&&n(i.filter),blend:r&&n(i.blend),store:r&&n(i.store)}}_normalizeBufferProps(e){(e instanceof ArrayBuffer||ArrayBuffer.isView(e))&&(e={data:e});const i={...e};if((e.usage||0)&U.INDEX&&(e.indexType||(e.data instanceof Uint32Array?i.indexType="uint32":e.data instanceof Uint16Array?i.indexType="uint16":e.data instanceof Uint8Array&&(i.data=new Uint16Array(e.data),i.indexType="uint16")),!i.indexType))throw new Error("indices buffer content must be of type uint16 or uint32");return i}};S(br,"defaultProps",{id:null,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!1,createCanvasContext:void 0,webgl:{},onError:(e,i)=>{},onResize:(e,i)=>{const[n,r]=e.getDevicePixelSize();D.log(1,`${e} resized => ${n}x${r}px`)()},onPositionChange:(e,i)=>{const[n,r]=e.getPosition();D.log(1,`${e} repositioned => ${n},${r}`)()},onVisibilityChange:e=>D.log(1,`${e} Visibility changed ${e.isVisible}`)(),onDevicePixelRatioChange:(e,i)=>D.log(1,`${e} DPR changed ${i.oldRatio} => ${e.devicePixelRatio}`)(),debug:_x(),debugGPUTime:!1,debugShaders:D.get("debug-shaders")||void 0,debugFramebuffers:!!D.get("debug-framebuffers"),debugFactories:!!D.get("debug-factories"),debugWebGL:!!D.get("debug-webgl"),debugSpectorJS:void 0,debugSpectorJSUrl:void 0,_reuseDevices:!1,_requestMaxLimits:!0,_cacheShaders:!0,_destroyShaders:!1,_cachePipelines:!0,_sharePipelines:!0,_destroyPipelines:!1,_initializeFeatures:!0,_disabledFeatures:{"compilation-status-async-webgl":!0},_handle:void 0});let tn=br;function yx(t,e){return t!=null?!!t:e!==void 0?e!=="production":!1}function _x(){return yx(D.get("debug"),Tx())}function Tx(){const t=globalThis.process;if(t!=null&&t.env)return t.env.NODE_ENV}const bx="set luma.log.level=1 (or higher) to trace rendering",Zl="No matching device found. Ensure `@luma.gl/webgl` and/or `@luma.gl/webgpu` modules are imported.",ji=class ji{constructor(){S(this,"stats",jd);S(this,"log",D);S(this,"VERSION","9.3.6");S(this,"spector");S(this,"preregisteredAdapters",new Map);if(globalThis.luma){if(globalThis.luma.VERSION!==this.VERSION)throw D.error(`Found luma.gl ${globalThis.luma.VERSION} while initialzing ${this.VERSION}`)(),D.error("'yarn why @luma.gl/core' can help identify the source of the conflict")(),new Error("luma.gl - multiple versions detected: see console log");D.error("This version of luma.gl has already been initialized")()}D.log(1,`${this.VERSION} - ${bx}`)(),globalThis.luma=this}async createDevice(e={}){const i={...ji.defaultProps,...e},n=this.selectAdapter(i.type,i.adapters);if(!n)throw new Error(Zl);return i.waitForPageLoad&&await n.pageLoaded,await n.create(i)}async attachDevice(e,i){var o;const n=this._getTypeFromHandle(e,i.adapters),r=n&&this.selectAdapter(n,i.adapters);if(!r)throw new Error(Zl);return await((o=r==null?void 0:r.attach)==null?void 0:o.call(r,e,i))}registerAdapters(e){for(const i of e)this.preregisteredAdapters.set(i.type,i)}getSupportedAdapters(e=[]){const i=this._getAdapterMap(e);return Array.from(i).map(([,n])=>n).filter(n=>{var r;return(r=n.isSupported)==null?void 0:r.call(n)}).map(n=>n.type)}getBestAvailableAdapterType(e=[]){var r,o;const i=["webgpu","webgl","null"],n=this._getAdapterMap(e);for(const s of i)if((o=(r=n.get(s))==null?void 0:r.isSupported)!=null&&o.call(r))return s;return null}selectAdapter(e,i=[]){let n=e;e==="best-available"&&(n=this.getBestAvailableAdapterType(i));const r=this._getAdapterMap(i);return n&&r.get(n)||null}enforceWebGL2(e=!0,i=[]){var o;const r=this._getAdapterMap(i).get("webgl");r||D.warn("enforceWebGL2: webgl adapter not found")(),(o=r==null?void 0:r.enforceWebGL2)==null||o.call(r,e)}setDefaultDeviceProps(e){Object.assign(ji.defaultProps,e)}_getAdapterMap(e=[]){const i=new Map(this.preregisteredAdapters);for(const n of e)i.set(n.type,n);return i}_getTypeFromHandle(e,i=[]){return e instanceof WebGL2RenderingContext?"webgl":typeof GPUDevice<"u"&&e instanceof GPUDevice||e!=null&&e.queue?"webgpu":e===null?"null":(e instanceof WebGLRenderingContext?D.warn("WebGL1 is not supported",e)():D.warn("Unknown handle type",e)(),null)}};S(ji,"defaultProps",{...tn.defaultProps,type:"best-available",adapters:void 0,waitForPageLoad:!0});let us=ji;const Px=new us;class Cx{get pageLoaded(){return wx()}}const Ax=cn()&&typeof document<"u",Rx=()=>Ax&&document.readyState==="complete";let Nn=null;function wx(){return Nn||(Rx()||typeof window>"u"?Nn=Promise.resolve():Nn=new Promise(t=>window.addEventListener("load",()=>t()))),Nn}const qi=class qi extends De{get[Symbol.toStringTag](){return"Sampler"}constructor(e,i){i=qi.normalizeProps(e,i),super(e,i,qi.defaultProps)}static normalizeProps(e,i){return i}};S(qi,"defaultProps",{...De.defaultProps,type:"color-sampler",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",addressModeW:"clamp-to-edge",magFilter:"nearest",minFilter:"nearest",mipmapFilter:"none",lodMinClamp:0,lodMaxClamp:32,compare:"less-equal",maxAnisotropy:1});let nn=qi;const kx={"1d":"1d","2d":"2d","2d-array":"2d",cube:"2d","cube-array":"2d","3d":"3d"},ue=class ue extends De{constructor(i,n,r){n=ue.normalizeProps(i,n);super(i,n,ue.defaultProps);S(this,"dimension");S(this,"baseDimension");S(this,"format");S(this,"width");S(this,"height");S(this,"depth");S(this,"mipLevels");S(this,"samples");S(this,"byteAlignment");S(this,"ready",Promise.resolve(this));S(this,"isReady",!0);S(this,"updateTimestamp");if(this.dimension=this.props.dimension,this.baseDimension=kx[this.dimension],this.format=this.props.format,this.width=this.props.width,this.height=this.props.height,this.depth=this.props.depth,this.mipLevels=this.props.mipLevels,this.samples=this.props.samples||1,this.dimension==="cube"&&(this.depth=6),this.props.width===void 0||this.props.height===void 0)if(i.isExternalImage(n.data)){const o=i.getExternalImageSize(n.data);this.width=(o==null?void 0:o.width)||1,this.height=(o==null?void 0:o.height)||1}else this.width=1,this.height=1,(this.props.width===void 0||this.props.height===void 0)&&D.warn(`${this} created with undefined width or height. This is deprecated. Use DynamicTexture instead.`)();this.byteAlignment=(r==null?void 0:r.byteAlignment)||1,this.updateTimestamp=i.incrementTimestamp()}get[Symbol.toStringTag](){return"Texture"}toString(){return`Texture(${this.id},${this.format},${this.width}x${this.height})`}clone(i){return this.device.createTexture({...this.props,...i})}setSampler(i){this.sampler=i instanceof nn?i:this.device.createSampler(i)}copyImageData(i){const{data:n,depth:r,...o}=i;this.writeData(n,{...o,depthOrArrayLayers:o.depthOrArrayLayers??r})}computeMemoryLayout(i={}){const n=this._normalizeTextureReadOptions(i),{width:r=this.width,height:o=this.height,depthOrArrayLayers:s=this.depth}=n,{format:a,byteAlignment:l}=this;return ot.computeMemoryLayout({format:a,width:r,height:o,depth:s,byteAlignment:l})}readBuffer(i,n){throw new Error("readBuffer not implemented")}readDataAsync(i){throw new Error("readBuffer not implemented")}writeBuffer(i,n){throw new Error("readBuffer not implemented")}writeData(i,n){throw new Error("readBuffer not implemented")}readDataSyncWebGL(i){throw new Error("readDataSyncWebGL not available")}generateMipmapsWebGL(){throw new Error("generateMipmapsWebGL not available")}static normalizeProps(i,n){const r={...n},{width:o,height:s}=r;return typeof o=="number"&&(r.width=Math.max(1,Math.ceil(o))),typeof s=="number"&&(r.height=Math.max(1,Math.ceil(s))),r}_initializeData(i){this.device.isExternalImage(i)?this.copyExternalImage({image:i,width:this.width,height:this.height,depth:this.depth,mipLevel:0,x:0,y:0,z:0,aspect:"all",colorSpace:"srgb",premultipliedAlpha:!1,flipY:!1}):i&&this.copyImageData({data:i,mipLevel:0,x:0,y:0,z:0,aspect:"all"})}_normalizeCopyImageDataOptions(i){const{data:n,depth:r,...o}=i,s=this._normalizeTextureWriteOptions({...o,depthOrArrayLayers:o.depthOrArrayLayers??r});return{data:n,depth:s.depthOrArrayLayers,...s}}_normalizeCopyExternalImageOptions(i){const n=ue._omitUndefined(i),r=n.mipLevel??0,o=this._getMipLevelSize(r),s=this.device.getExternalImageSize(i.image),a={...ue.defaultCopyExternalImageOptions,...o,...s,...n};return a.width=Math.min(a.width,o.width-a.x),a.height=Math.min(a.height,o.height-a.y),a.depth=Math.min(a.depth,o.depthOrArrayLayers-a.z),a}_normalizeTextureReadOptions(i){const n=ue._omitUndefined(i),r=n.mipLevel??0,o=this._getMipLevelSize(r),s={...ue.defaultTextureReadOptions,...o,...n};return s.width=Math.min(s.width,o.width-s.x),s.height=Math.min(s.height,o.height-s.y),s.depthOrArrayLayers=Math.min(s.depthOrArrayLayers,o.depthOrArrayLayers-s.z),s}_getSupportedColorReadOptions(i){const n=this._normalizeTextureReadOptions(i),r=ot.getInfo(this.format);switch(this._validateColorReadAspect(n),this._validateColorReadFormat(r),this.dimension){case"2d":case"cube":case"cube-array":case"2d-array":case"3d":return n;default:throw new Error(`${this} color readback does not support ${this.dimension} textures`)}}_validateColorReadAspect(i){if(i.aspect!=="all")throw new Error(`${this} color readback only supports aspect 'all'`)}_validateColorReadFormat(i){if(i.compressed)throw new Error(`${this} color readback does not support compressed formats (${this.format})`);switch(i.attachment){case"color":return;case"depth":throw new Error(`${this} color readback does not support depth formats (${this.format})`);case"stencil":throw new Error(`${this} color readback does not support stencil formats (${this.format})`);case"depth-stencil":throw new Error(`${this} color readback does not support depth-stencil formats (${this.format})`);default:throw new Error(`${this} color readback does not support format ${this.format}`)}}_normalizeTextureWriteOptions(i){const n=ue._omitUndefined(i),r=n.mipLevel??0,o=this._getMipLevelSize(r),s={...ue.defaultTextureWriteOptions,...o,...n};s.width=Math.min(s.width,o.width-s.x),s.height=Math.min(s.height,o.height-s.y),s.depthOrArrayLayers=Math.min(s.depthOrArrayLayers,o.depthOrArrayLayers-s.z);const a=ot.computeMemoryLayout({format:this.format,width:s.width,height:s.height,depth:s.depthOrArrayLayers,byteAlignment:this.byteAlignment}),l=a.bytesPerPixel*s.width;if(s.bytesPerRow=n.bytesPerRow??a.bytesPerRow,s.rowsPerImage=n.rowsPerImage??s.height,s.bytesPerRow<l)throw new Error(`bytesPerRow (${s.bytesPerRow}) must be at least ${l} for ${this.format}`);if(s.rowsPerImage<s.height)throw new Error(`rowsPerImage (${s.rowsPerImage}) must be at least ${s.height} for ${this.format}`);const c=this.device.getTextureFormatInfo(this.format).bytesPerPixel;if(c&&s.bytesPerRow%c!==0)throw new Error(`bytesPerRow (${s.bytesPerRow}) must be a multiple of bytesPerPixel (${c}) for ${this.format}`);return s}_getMipLevelSize(i){const n=Math.max(1,this.width>>i),r=this.baseDimension==="1d"?1:Math.max(1,this.height>>i),o=this.dimension==="3d"?Math.max(1,this.depth>>i):this.depth;return{width:n,height:r,depthOrArrayLayers:o}}getAllocatedByteLength(){let i=0;for(let n=0;n<this.mipLevels;n++){const{width:r,height:o,depthOrArrayLayers:s}=this._getMipLevelSize(n);i+=ot.computeMemoryLayout({format:this.format,width:r,height:o,depth:s,byteAlignment:1}).byteLength}return i*this.samples}static _omitUndefined(i){return Object.fromEntries(Object.entries(i).filter(([,n])=>n!==void 0))}};S(ue,"SAMPLE",4),S(ue,"STORAGE",8),S(ue,"RENDER",16),S(ue,"COPY_SRC",1),S(ue,"COPY_DST",2),S(ue,"TEXTURE",4),S(ue,"RENDER_ATTACHMENT",16),S(ue,"defaultProps",{...De.defaultProps,data:null,dimension:"2d",format:"rgba8unorm",usage:ue.SAMPLE|ue.RENDER|ue.COPY_DST,width:void 0,height:void 0,depth:1,mipLevels:1,samples:void 0,sampler:{},view:void 0}),S(ue,"defaultCopyDataOptions",{data:void 0,byteOffset:0,bytesPerRow:void 0,rowsPerImage:void 0,width:void 0,height:void 0,depthOrArrayLayers:void 0,depth:1,mipLevel:0,x:0,y:0,z:0,aspect:"all"}),S(ue,"defaultCopyExternalImageOptions",{image:void 0,sourceX:0,sourceY:0,width:void 0,height:void 0,depth:1,mipLevel:0,x:0,y:0,z:0,aspect:"all",colorSpace:"srgb",premultipliedAlpha:!1,flipY:!1}),S(ue,"defaultTextureReadOptions",{x:0,y:0,z:0,width:void 0,height:void 0,depthOrArrayLayers:1,mipLevel:0,aspect:"all"}),S(ue,"defaultTextureWriteOptions",{byteOffset:0,bytesPerRow:void 0,rowsPerImage:void 0,x:0,y:0,z:0,width:void 0,height:void 0,depthOrArrayLayers:1,mipLevel:0,aspect:"all"});let O=ue;const Pr=class Pr extends De{get[Symbol.toStringTag](){return"TextureView"}constructor(e,i){super(e,i,Pr.defaultProps)}};S(Pr,"defaultProps",{...De.defaultProps,format:void 0,dimension:void 0,aspect:"all",baseMipLevel:0,mipLevelCount:void 0,baseArrayLayer:0,arrayLayerCount:void 0});let hs=Pr;function Ex(t,e,i){let n="";const r=e.split(/\r?\n/),o=t.slice().sort((s,a)=>s.lineNum-a.lineNum);switch((i==null?void 0:i.showSourceCode)||"no"){case"all":let s=0;for(let a=1;a<=r.length;a++){const l=r[a-1],c=o[s];for(l&&c&&(n+=nu(l,a,i));o.length>s&&c.lineNum===a;){const d=o[s++];d&&(n+=Lo(d,r,d.lineNum,{...i,inlineSource:!1}))}}for(;o.length>s;){const a=o[s++];a&&(n+=Lo(a,[],0,{...i,inlineSource:!1}))}return n;case"issues":case"no":for(const a of t)n+=Lo(a,r,a.lineNum,{inlineSource:(i==null?void 0:i.showSourceCode)!=="no"});return n}}function Lo(t,e,i,n){if(n!=null&&n.inlineSource){const o=Ix(e,i),s=t.linePos>0?`${" ".repeat(t.linePos+5)}^^^
`:"";return`
${o}${s}${t.type.toUpperCase()}: ${t.message}

`}const r=t.type==="error"?"red":"orange";return n!=null&&n.html?`<div class='luma-compiler-log-${t.type}' style="color:${r};"><b> ${t.type.toUpperCase()}: ${t.message}</b></div>`:`${t.type.toUpperCase()}: ${t.message}`}function Ix(t,e,i){let n="";for(let r=e-2;r<=e;r++){const o=t[r-1];o!==void 0&&(n+=nu(o,e,i))}return n}function nu(t,e,i){const n=i!=null&&i.html?Fx(t):t;return`${Dx(String(e),4)}: ${n}${i!=null&&i.html?"<br/>":`
`}`}function Dx(t,e){let i="";for(let n=t.length;n<e;++n)i+=" ";return i+t}function Fx(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;")}const Cr=class Cr extends De{constructor(i,n){n={...n,debugShaders:n.debugShaders||i.props.debugShaders||"errors"};super(i,{id:Nx(n),...n},Cr.defaultProps);S(this,"stage");S(this,"source");S(this,"compilationStatus","pending");this.stage=this.props.stage,this.source=this.props.source}get[Symbol.toStringTag](){return"Shader"}getCompilationInfoSync(){return null}getTranslatedSource(){return null}async debugShader(){const i=this.props.debugShaders;switch(i){case"never":return;case"errors":if(this.compilationStatus==="success")return;break}const n=await this.getCompilationInfo();i==="warnings"&&(n==null?void 0:n.length)===0||this._displayShaderLog(n,this.id)}_displayShaderLog(i,n){if(typeof document>"u"||!(document!=null&&document.createElement))return;const r=n,o=`${this.stage} shader "${r}"`,s=Ex(i,this.source,{showSourceCode:"all",html:!0}),a=this.getTranslatedSource(),l=document.createElement("div");l.innerHTML=`<h1>Compilation error in ${o}</h1>
<div style="display:flex;position:fixed;top:10px;right:20px;gap:2px;">
<button id="copy">Copy source</button><br/>
<button id="close">Close</button>
</div>
<code><pre>${s}</pre></code>`,a&&(l.innerHTML+=`<br /><h1>Translated Source</h1><br /><br /><code><pre>${a}</pre></code>`),l.style.top="0",l.style.left="0",l.style.background="white",l.style.position="fixed",l.style.zIndex="9999",l.style.maxWidth="100vw",l.style.maxHeight="100vh",l.style.overflowY="auto",document.body.appendChild(l);const c=l.querySelector(".luma-compiler-log-error");c==null||c.scrollIntoView(),l.querySelector("button#close").onclick=()=>{l.remove()},l.querySelector("button#copy").onclick=()=>{navigator.clipboard.writeText(this.source)}}};S(Cr,"defaultProps",{...De.defaultProps,language:"auto",stage:void 0,source:"",sourceMap:null,entryPoint:"main",debugShaders:void 0});let fs=Cr;function Nx(t){return Mx(t.source)||t.id||zr(`unnamed ${t.stage}-shader`)}function Mx(t,e="unnamed"){const n=/#define[\s*]SHADER_NAME[\s*]([A-Za-z0-9_-]+)[\s*]/.exec(t);return(n==null?void 0:n[1])??e}const Ar=class Ar extends De{constructor(i,n){super(i,n,Ar.defaultProps);S(this,"shaderLayout");S(this,"bufferLayout");S(this,"linkStatus","pending");S(this,"hash","");S(this,"sharedRenderPipeline",null);this.shaderLayout=this.props.shaderLayout,this.bufferLayout=this.props.bufferLayout||[],this.sharedRenderPipeline=this.props._sharedRenderPipeline||null}get[Symbol.toStringTag](){return"RenderPipeline"}get isPending(){var i;return this.linkStatus==="pending"||this.vs.compilationStatus==="pending"||((i=this.fs)==null?void 0:i.compilationStatus)==="pending"}get isErrored(){var i;return this.linkStatus==="error"||this.vs.compilationStatus==="error"||((i=this.fs)==null?void 0:i.compilationStatus)==="error"}};S(Ar,"defaultProps",{...De.defaultProps,vs:null,vertexEntryPoint:"vertexMain",vsConstants:{},fs:null,fragmentEntryPoint:"fragmentMain",fsConstants:{},shaderLayout:null,bufferLayout:[],topology:"triangle-list",colorAttachmentFormats:void 0,depthStencilAttachmentFormat:void 0,parameters:{},varyings:void 0,bufferMode:void 0,disableWarnings:!1,_sharedRenderPipeline:void 0,bindings:void 0,bindGroups:void 0});let Wt=Ar;const Rr=class Rr extends De{constructor(i,n){super(i,n,Rr.defaultProps);S(this,"hash","");S(this,"shaderLayout");this.shaderLayout=n.shaderLayout}get[Symbol.toStringTag](){return"ComputePipeline"}};S(Rr,"defaultProps",{...De.defaultProps,shader:void 0,entryPoint:void 0,constants:{},shaderLayout:void 0});let fr=Rr;const wr=class wr{constructor(e){S(this,"device");S(this,"_hashCounter",0);S(this,"_hashes",{});S(this,"_renderPipelineCache",{});S(this,"_computePipelineCache",{});S(this,"_sharedRenderPipelineCache",{});this.device=e}static getDefaultPipelineFactory(e){const i=e.getModuleData("@luma.gl/core");return i.defaultPipelineFactory||(i.defaultPipelineFactory=new wr(e)),i.defaultPipelineFactory}get[Symbol.toStringTag](){return"PipelineFactory"}toString(){return`PipelineFactory(${this.device.id})`}createRenderPipeline(e){var s;if(!this.device.props._cachePipelines)return this.device.createRenderPipeline(e);const i={...Wt.defaultProps,...e},n=this._renderPipelineCache,r=this._hashRenderPipeline(i);let o=(s=n[r])==null?void 0:s.resource;if(o)n[r].useCount++,this.device.props.debugFactories&&D.log(3,`${this}: ${n[r].resource} reused, count=${n[r].useCount}, (id=${e.id})`)();else{const a=this.device.type==="webgl"&&this.device.props._sharePipelines?this.createSharedRenderPipeline(i):void 0;o=this.device.createRenderPipeline({...i,id:i.id?`${i.id}-cached`:zr("unnamed-cached"),_sharedRenderPipeline:a}),o.hash=r,n[r]={resource:o,useCount:1},this.device.props.debugFactories&&D.log(3,`${this}: ${o} created, count=${n[r].useCount}`)()}return o}createComputePipeline(e){var s;if(!this.device.props._cachePipelines)return this.device.createComputePipeline(e);const i={...fr.defaultProps,...e},n=this._computePipelineCache,r=this._hashComputePipeline(i);let o=(s=n[r])==null?void 0:s.resource;return o?(n[r].useCount++,this.device.props.debugFactories&&D.log(3,`${this}: ${n[r].resource} reused, count=${n[r].useCount}, (id=${e.id})`)()):(o=this.device.createComputePipeline({...i,id:i.id?`${i.id}-cached`:void 0}),o.hash=r,n[r]={resource:o,useCount:1},this.device.props.debugFactories&&D.log(3,`${this}: ${o} created, count=${n[r].useCount}`)()),o}release(e){if(!this.device.props._cachePipelines){e.destroy();return}const i=this._getCache(e),n=e.hash;i[n].useCount--,i[n].useCount===0?(this._destroyPipeline(e),this.device.props.debugFactories&&D.log(3,`${this}: ${e} released and destroyed`)()):i[n].useCount<0?(D.error(`${this}: ${e} released, useCount < 0, resetting`)(),i[n].useCount=0):this.device.props.debugFactories&&D.log(3,`${this}: ${e} released, count=${i[n].useCount}`)()}createSharedRenderPipeline(e){const i=this._hashSharedRenderPipeline(e);let n=this._sharedRenderPipelineCache[i];return n||(n={resource:this.device._createSharedRenderPipelineWebGL(e),useCount:0},this._sharedRenderPipelineCache[i]=n),n.useCount++,n.resource}releaseSharedRenderPipeline(e){if(!e.sharedRenderPipeline)return;const i=this._hashSharedRenderPipeline(e.sharedRenderPipeline.props),n=this._sharedRenderPipelineCache[i];n&&(n.useCount--,n.useCount===0&&(n.resource.destroy(),delete this._sharedRenderPipelineCache[i]))}_destroyPipeline(e){const i=this._getCache(e);return this.device.props._destroyPipelines?(delete i[e.hash],e.destroy(),e instanceof Wt&&this.releaseSharedRenderPipeline(e),!0):!1}_getCache(e){let i;if(e instanceof fr&&(i=this._computePipelineCache),e instanceof Wt&&(i=this._renderPipelineCache),!i)throw new Error(`${this}`);if(!i[e.hash])throw new Error(`${this}: ${e} matched incorrect entry`);return i}_hashComputePipeline(e){const{type:i}=this.device,n=this._getHash(e.shader.source),r=this._getHash(JSON.stringify(e.shaderLayout));return`${i}/C/${n}SL${r}`}_hashRenderPipeline(e){const i=e.vs?this._getHash(e.vs.source):0,n=e.fs?this._getHash(e.fs.source):0,r=this._getWebGLVaryingHash(e),o=this._getHash(JSON.stringify(e.shaderLayout)),s=this._getHash(JSON.stringify(e.bufferLayout)),{type:a}=this.device;switch(a){case"webgl":const l=this._getHash(JSON.stringify(e.parameters));return`${a}/R/${i}/${n}V${r}T${e.topology}P${l}SL${o}BL${s}`;case"webgpu":default:const c=this._getHash(JSON.stringify({vertexEntryPoint:e.vertexEntryPoint,fragmentEntryPoint:e.fragmentEntryPoint})),d=this._getHash(JSON.stringify(e.parameters)),u=this._getWebGPUAttachmentHash(e);return`${a}/R/${i}/${n}V${r}T${e.topology}EP${c}P${d}SL${o}BL${s}A${u}`}}_hashSharedRenderPipeline(e){const i=e.vs?this._getHash(e.vs.source):0,n=e.fs?this._getHash(e.fs.source):0,r=this._getWebGLVaryingHash(e);return`webgl/S/${i}/${n}V${r}`}_getHash(e){return this._hashes[e]===void 0&&(this._hashes[e]=this._hashCounter++),this._hashes[e]}_getWebGLVaryingHash(e){const{varyings:i=[],bufferMode:n=null}=e;return this._getHash(JSON.stringify({varyings:i,bufferMode:n}))}_getWebGPUAttachmentHash(e){var r;const i=e.colorAttachmentFormats??[this.device.preferredColorFormat],n=(r=e.parameters)!=null&&r.depthWriteEnabled?e.depthStencilAttachmentFormat||this.device.preferredDepthFormat:null;return this._getHash(JSON.stringify({colorAttachmentFormats:i,depthStencilAttachmentFormat:n}))}};S(wr,"defaultProps",{...Wt.defaultProps});let ps=wr;const kr=class kr{constructor(e){S(this,"device");S(this,"_cache",{});this.device=e}static getDefaultShaderFactory(e){const i=e.getModuleData("@luma.gl/core");return i.defaultShaderFactory||(i.defaultShaderFactory=new kr(e)),i.defaultShaderFactory}get[Symbol.toStringTag](){return"ShaderFactory"}toString(){return`${this[Symbol.toStringTag]}(${this.device.id})`}createShader(e){if(!this.device.props._cacheShaders)return this.device.createShader(e);const i=this._hashShader(e);let n=this._cache[i];if(n)n.useCount++,this.device.props.debugFactories&&D.log(3,`${this}: Reusing shader ${n.resource.id} count=${n.useCount}`)();else{const r=this.device.createShader({...e,id:e.id?`${e.id}-cached`:void 0});this._cache[i]=n={resource:r,useCount:1},this.device.props.debugFactories&&D.log(3,`${this}: Created new shader ${r.id}`)()}return n.resource}release(e){if(!this.device.props._cacheShaders){e.destroy();return}const i=this._hashShader(e),n=this._cache[i];if(n)if(n.useCount--,n.useCount===0)this.device.props._destroyShaders&&(delete this._cache[i],n.resource.destroy(),this.device.props.debugFactories&&D.log(3,`${this}: Releasing shader ${e.id}, destroyed`)());else{if(n.useCount<0)throw new Error(`ShaderFactory: Shader ${e.id} released too many times`);this.device.props.debugFactories&&D.log(3,`${this}: Releasing shader ${e.id} count=${n.useCount}`)()}}_hashShader(e){return`${e.stage}:${e.source}`}};S(kr,"defaultProps",{...fs.defaultProps});let gs=kr;function Ox(t,e,i){const n=t.bindings.find(r=>r.name===e||`${r.name.toLocaleLowerCase()}uniforms`===e.toLocaleLowerCase());return n||D.warn(`Binding ${e} not set: Not found in shader layout.`)(),n||null}function Bx(t,e){if(!e)return{};if(Ux(e))return Object.fromEntries(Object.entries(e).map(([r,o])=>[Number(r),{...o}]));const i={};for(const[n,r]of Object.entries(e)){const o=Ox(t,n),s=(o==null?void 0:o.group)??0;i[s]||(i[s]={}),i[s][n]=r}return i}function Jb(t){const e={};for(const i of Object.values(t))Object.assign(e,i);return e}function Ux(t){const e=Object.keys(t);return e.length>0&&e.every(i=>/^\d+$/.test(i))}function ru(t){const e=Zs(t),i=Xx[e];if(!i)throw new Error(`Unsupported variable shader type: ${t}`);return i}function zx(t){const e=ou(t),i=$x[e];if(!i)throw new Error(`Unsupported attribute shader type: ${t}`);const[n,r]=i,o=n==="i32"||n==="u32",s=n!=="u32",a=Hx[n]*r;return{primitiveType:n,components:r,byteLength:a,integer:o,signed:s}}class Lx{getVariableShaderTypeInfo(e){return ru(e)}getAttributeShaderTypeInfo(e){return zx(e)}makeShaderAttributeType(e,i){return Wx(e,i)}resolveAttributeShaderTypeAlias(e){return ou(e)}resolveVariableShaderTypeAlias(e){return Zs(e)}}function Wx(t,e){return e===1?t:`vec${e}<${t}>`}function ou(t){return Yx[t]||t}function Zs(t){return Kx[t]||t}const Vx=new Lx,Hx={f32:4,f16:2,i32:4,u32:4},$x={f32:["f32",1],"vec2<f32>":["f32",2],"vec3<f32>":["f32",3],"vec4<f32>":["f32",4],f16:["f16",1],"vec2<f16>":["f16",2],"vec3<f16>":["f16",3],"vec4<f16>":["f16",4],i32:["i32",1],"vec2<i32>":["i32",2],"vec3<i32>":["i32",3],"vec4<i32>":["i32",4],u32:["u32",1],"vec2<u32>":["u32",2],"vec3<u32>":["u32",3],"vec4<u32>":["u32",4]},Xx={f32:{type:"f32",components:1},f16:{type:"f16",components:1},i32:{type:"i32",components:1},u32:{type:"u32",components:1},"vec2<f32>":{type:"f32",components:2},"vec3<f32>":{type:"f32",components:3},"vec4<f32>":{type:"f32",components:4},"vec2<f16>":{type:"f16",components:2},"vec3<f16>":{type:"f16",components:3},"vec4<f16>":{type:"f16",components:4},"vec2<i32>":{type:"i32",components:2},"vec3<i32>":{type:"i32",components:3},"vec4<i32>":{type:"i32",components:4},"vec2<u32>":{type:"u32",components:2},"vec3<u32>":{type:"u32",components:3},"vec4<u32>":{type:"u32",components:4},"mat2x2<f32>":{type:"f32",components:4},"mat2x3<f32>":{type:"f32",components:6},"mat2x4<f32>":{type:"f32",components:8},"mat3x2<f32>":{type:"f32",components:6},"mat3x3<f32>":{type:"f32",components:9},"mat3x4<f32>":{type:"f32",components:12},"mat4x2<f32>":{type:"f32",components:8},"mat4x3<f32>":{type:"f32",components:12},"mat4x4<f32>":{type:"f32",components:16},"mat2x2<f16>":{type:"f16",components:4},"mat2x3<f16>":{type:"f16",components:6},"mat2x4<f16>":{type:"f16",components:8},"mat3x2<f16>":{type:"f16",components:6},"mat3x3<f16>":{type:"f16",components:9},"mat3x4<f16>":{type:"f16",components:12},"mat4x2<f16>":{type:"f16",components:8},"mat4x3<f16>":{type:"f16",components:12},"mat4x4<f16>":{type:"f16",components:16},"mat2x2<i32>":{type:"i32",components:4},"mat2x3<i32>":{type:"i32",components:6},"mat2x4<i32>":{type:"i32",components:8},"mat3x2<i32>":{type:"i32",components:6},"mat3x3<i32>":{type:"i32",components:9},"mat3x4<i32>":{type:"i32",components:12},"mat4x2<i32>":{type:"i32",components:8},"mat4x3<i32>":{type:"i32",components:12},"mat4x4<i32>":{type:"i32",components:16},"mat2x2<u32>":{type:"u32",components:4},"mat2x3<u32>":{type:"u32",components:6},"mat2x4<u32>":{type:"u32",components:8},"mat3x2<u32>":{type:"u32",components:6},"mat3x3<u32>":{type:"u32",components:9},"mat3x4<u32>":{type:"u32",components:12},"mat4x2<u32>":{type:"u32",components:8},"mat4x3<u32>":{type:"u32",components:12},"mat4x4<u32>":{type:"u32",components:16}},Yx={vec2i:"vec2<i32>",vec3i:"vec3<i32>",vec4i:"vec4<i32>",vec2u:"vec2<u32>",vec3u:"vec3<u32>",vec4u:"vec4<u32>",vec2f:"vec2<f32>",vec3f:"vec3<f32>",vec4f:"vec4<f32>",vec2h:"vec2<f16>",vec3h:"vec3<f16>",vec4h:"vec4<f16>"},Kx={vec2i:"vec2<i32>",vec3i:"vec3<i32>",vec4i:"vec4<i32>",vec2u:"vec2<u32>",vec3u:"vec3<u32>",vec4u:"vec4<u32>",vec2f:"vec2<f32>",vec3f:"vec3<f32>",vec4f:"vec4<f32>",vec2h:"vec2<f16>",vec3h:"vec3<f16>",vec4h:"vec4<f16>",mat2x2f:"mat2x2<f32>",mat2x3f:"mat2x3<f32>",mat2x4f:"mat2x4<f32>",mat3x2f:"mat3x2<f32>",mat3x3f:"mat3x3<f32>",mat3x4f:"mat3x4<f32>",mat4x2f:"mat4x2<f32>",mat4x3f:"mat4x3<f32>",mat4x4f:"mat4x4<f32>",mat2x2i:"mat2x2<i32>",mat2x3i:"mat2x3<i32>",mat2x4i:"mat2x4<i32>",mat3x2i:"mat3x2<i32>",mat3x3i:"mat3x3<i32>",mat3x4i:"mat3x4<i32>",mat4x2i:"mat4x2<i32>",mat4x3i:"mat4x3<i32>",mat4x4i:"mat4x4<i32>",mat2x2u:"mat2x2<u32>",mat2x3u:"mat2x3<u32>",mat2x4u:"mat2x4<u32>",mat3x2u:"mat3x2<u32>",mat3x3u:"mat3x3<u32>",mat3x4u:"mat3x4<u32>",mat4x2u:"mat4x2<u32>",mat4x3u:"mat4x3<u32>",mat4x4u:"mat4x4<u32>",mat2x2h:"mat2x2<f16>",mat2x3h:"mat2x3<f16>",mat2x4h:"mat2x4<f16>",mat3x2h:"mat3x2<f16>",mat3x3h:"mat3x3<f16>",mat3x4h:"mat3x4<f16>",mat4x2h:"mat4x2<f16>",mat4x3h:"mat4x3<f16>",mat4x4h:"mat4x4<f16>"};function su(t,e){const i={};for(const n of t.attributes){const r=jx(t,e,n.name);r&&(i[n.name]=r)}return i}function eP(t,e,i=16){const n=su(t,e),r=new Array(i).fill(null);for(const o of Object.values(n))r[o.location]=o;return r}function jx(t,e,i){const n=qx(t,i),r=Zx(e,i);if(!n)return null;const o=Vx.getAttributeShaderTypeInfo(n.type),s=en.getCompatibleVertexFormat(o),a=(r==null?void 0:r.vertexFormat)||s,l=en.getVertexFormatInfo(a);return{attributeName:(r==null?void 0:r.attributeName)||n.name,bufferName:(r==null?void 0:r.bufferName)||n.name,location:n.location,shaderType:n.type,primitiveType:o.primitiveType,shaderComponents:o.components,vertexFormat:a,bufferDataType:l.type,bufferComponents:l.components,normalized:l.normalized,integer:o.integer,stepMode:(r==null?void 0:r.stepMode)||n.stepMode||"vertex",byteOffset:(r==null?void 0:r.byteOffset)||0,byteStride:(r==null?void 0:r.byteStride)||0}}function qx(t,e){const i=t.attributes.find(n=>n.name===e);return i||D.warn(`shader layout attribute "${e}" not present in shader`),i||null}function Zx(t,e){Gx(t);let i=Qx(t,e);return i||(i=Jx(t,e),i)?i:(D.warn(`layout for attribute "${e}" not present in buffer layout`),null)}function Gx(t){for(const e of t)(e.attributes&&e.format||!e.attributes&&!e.format)&&D.warn(`BufferLayout ${name} must have either 'attributes' or 'format' field`)}function Qx(t,e){for(const i of t)if(i.format&&i.name===e)return{attributeName:i.name,bufferName:e,stepMode:i.stepMode,vertexFormat:i.format,byteOffset:0,byteStride:i.byteStride||0};return null}function Jx(t,e){var i;for(const n of t){let r=n.byteStride;if(typeof n.byteStride!="number")for(const s of n.attributes||[]){const a=en.getVertexFormatInfo(s.format);r+=a.byteLength}const o=(i=n.attributes)==null?void 0:i.find(s=>s.attribute===e);if(o)return{attributeName:o.attribute,bufferName:n.name,stepMode:n.stepMode,vertexFormat:o.format,byteOffset:o.byteOffset,byteStride:r}}return null}function xt(t,e){switch(e){case 1:return t;case 2:return t+t%2;default:return t+(4-t%4)%4}}function tP(t){const[,,,,e]=ev[t];return e}const ev={uint8:["uint8","u32",1,!1,Uint8Array],sint8:["sint8","i32",1,!1,Int8Array],unorm8:["uint8","f32",1,!0,Uint8Array],snorm8:["sint8","f32",1,!0,Int8Array],uint16:["uint16","u32",2,!1,Uint16Array],sint16:["sint16","i32",2,!1,Int16Array],unorm16:["uint16","u32",2,!0,Uint16Array],snorm16:["sint16","i32",2,!0,Int16Array],float16:["float16","f16",2,!1,Uint16Array],float32:["float32","f32",4,!1,Float32Array],uint32:["uint32","u32",4,!1,Uint32Array],sint32:["sint32","i32",4,!1,Int32Array]};function tv(t,e={}){const i={...t},n=e.layout??"std140",r={};let o=0;for(const[s,a]of Object.entries(i))o=ms(r,s,a,o,n);return o=xt(o,Et(i,n)),{layout:n,byteLength:o*4,uniformTypes:i,fields:r}}function Lr(t,e){const i=Zs(t),n=ru(i),r=/^mat(\d)x(\d)<.+>$/.exec(i);if(r){const s=Number(r[1]),a=Number(r[2]),l=Gl(a,i,n.type),c=nv(l.size,l.alignment,e);return{alignment:l.alignment,size:s*c,components:s*a,columns:s,rows:a,columnStride:c,shaderType:i,type:n.type}}const o=/^vec(\d)<.+>$/.exec(i);return o?Gl(Number(o[1]),i,n.type):{alignment:1,size:1,components:1,columns:1,rows:1,columnStride:1,shaderType:i,type:n.type}}function au(t){return!!t&&typeof t=="object"&&!Array.isArray(t)}function ms(t,e,i,n,r){if(typeof i=="string"){const o=Lr(i,r),s=xt(n,o.alignment);return t[e]={offset:s,...o},s+o.size}if(Array.isArray(i)){if(Array.isArray(i[0]))throw new Error(`Nested arrays are not supported for ${e}`);const o=i[0],s=i[1],a=cu(o,r),l=xt(n,Et(i,r));for(let c=0;c<s;c++)ms(t,`${e}[${c}]`,o,l+c*a,r);return l+a*s}if(au(i)){const o=Et(i,r);let s=xt(n,o);for(const[a,l]of Object.entries(i))s=ms(t,`${e}.${a}`,l,s,r);return xt(s,o)}throw new Error(`Unsupported CompositeShaderType for ${e}`)}function lu(t,e){if(typeof t=="string")return Lr(t,e).size;if(Array.isArray(t)){const n=t[0],r=t[1];if(Array.isArray(n))throw new Error("Nested arrays are not supported");return cu(n,e)*r}let i=0;for(const n of Object.values(t)){const r=n;i=xt(i,Et(r,e)),i+=lu(r,e)}return xt(i,Et(t,e))}function Et(t,e){if(typeof t=="string")return Lr(t,e).alignment;if(Array.isArray(t)){const n=t[0],r=Et(n,e);return du(e)?Math.max(r,4):r}let i=1;for(const n of Object.values(t)){const r=Et(n,e);i=Math.max(i,r)}return rv(e)?Math.max(i,4):i}function Gl(t,e,i,n){return{alignment:t===2?2:4,size:t===3?3:t,components:t,columns:1,rows:t,columnStride:t===3?3:t,shaderType:e,type:i}}function cu(t,e){const i=lu(t,e),n=Et(t,e);return iv(i,n,e)}function iv(t,e,i){return xt(t,du(i)?4:e)}function nv(t,e,i){return i==="std140"?4:xt(t,e)}function du(t){return t==="std140"||t==="wgsl-uniform"}function rv(t){return t==="std140"||t==="wgsl-uniform"}let Mn;function uu(t){return(!Mn||Mn.byteLength<t)&&(Mn=new ArrayBuffer(t)),Mn}function iP(t,e){const i=uu(t.BYTES_PER_ELEMENT*e);return new t(i,0,e)}function ov(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function pr(t){return Array.isArray(t)?t.length===0||typeof t[0]=="number":ov(t)}class sv{constructor(e){S(this,"layout");this.layout=e}has(e){return!!this.layout.fields[e]}get(e){const i=this.layout.fields[e];return i?{offset:i.offset,size:i.size}:void 0}getFlatUniformValues(e){const i={};for(const[n,r]of Object.entries(e)){const o=this.layout.uniformTypes[n];o?this._flattenCompositeValue(i,n,o,r):this.layout.fields[n]&&(i[n]=r)}return i}getData(e){const i=uu(this.layout.byteLength);new Uint8Array(i,0,this.layout.byteLength).fill(0);const n={i32:new Int32Array(i),u32:new Uint32Array(i),f32:new Float32Array(i),f16:new Uint16Array(i)},r=this.getFlatUniformValues(e);for(const[o,s]of Object.entries(r))this._writeLeafValue(n,o,s);return new Uint8Array(i,0,this.layout.byteLength)}_flattenCompositeValue(e,i,n,r){if(r!==void 0){if(typeof n=="string"||this.layout.fields[i]){e[i]=r;return}if(Array.isArray(n)){const o=n[0],s=n[1];if(Array.isArray(o))throw new Error(`Nested arrays are not supported for ${i}`);if(typeof o=="string"&&pr(r)){this._flattenPackedArray(e,i,o,s,r);return}if(!Array.isArray(r)){D.warn(`Unsupported uniform array value for ${i}:`,r)();return}for(let a=0;a<Math.min(r.length,s);a++){const l=r[a];l!==void 0&&this._flattenCompositeValue(e,`${i}[${a}]`,o,l)}return}if(au(n)&&av(r)){for(const[o,s]of Object.entries(r)){if(s===void 0)continue;const a=`${i}.${o}`;this._flattenCompositeValue(e,a,n[o],s)}return}D.warn(`Unsupported uniform value for ${i}:`,r)()}}_flattenPackedArray(e,i,n,r,o){const s=o,l=Lr(n,this.layout.layout).components;for(let c=0;c<r;c++){const d=c*l;if(d>=s.length)break;l===1?e[`${i}[${c}]`]=Number(s[d]):e[`${i}[${c}]`]=lv(o,d,d+l)}}_writeLeafValue(e,i,n){const r=this.layout.fields[i];if(!r){D.warn(`Uniform ${i} not found in layout`)();return}const{type:o,components:s,columns:a,rows:l,offset:c,columnStride:d}=r,u=e[o];if(s===1){u[c]=Number(n);return}const h=n;if(a===1){for(let g=0;g<s;g++)u[c+g]=Number(h[g]??0);return}let p=0;for(let g=0;g<a;g++){const y=c+g*d;for(let P=0;P<l;P++)u[y+P]=Number(h[p++]??0)}}}function av(t){return!!t&&typeof t=="object"&&!Array.isArray(t)&&!ArrayBuffer.isView(t)}function lv(t,e,i){return Array.prototype.slice.call(t,e,i)}const cv=128;function dv(t,e,i=16){if(t===e)return!0;const n=t,r=e;if(!pr(n)||!pr(r)||n.length!==r.length)return!1;const o=Math.min(i,cv);if(n.length>o)return!1;for(let s=0;s<n.length;++s)if(r[s]!==n[s])return!1;return!0}function uv(t){return pr(t)?t.slice():t}class hv{constructor(e){S(this,"name");S(this,"uniforms",{});S(this,"modifiedUniforms",{});S(this,"modified",!0);S(this,"bindingLayout",{});S(this,"needsRedraw","initialized");var i;if(this.name=(e==null?void 0:e.name)||"unnamed",e!=null&&e.name&&(e!=null&&e.shaderLayout)){const n=(i=e==null?void 0:e.shaderLayout.bindings)==null?void 0:i.find(o=>o.type==="uniform"&&o.name===(e==null?void 0:e.name));if(!n)throw new Error(e==null?void 0:e.name);const r=n;for(const o of r.uniforms||[])this.bindingLayout[o.name]=o}}setUniforms(e){for(const[i,n]of Object.entries(e))this._setUniform(i,n),this.needsRedraw||this.setNeedsRedraw(`${this.name}.${i}=${n}`)}setNeedsRedraw(e){this.needsRedraw=this.needsRedraw||e}getAllUniforms(){return this.modifiedUniforms={},this.needsRedraw=!1,this.uniforms||{}}_setUniform(e,i){dv(this.uniforms[e],i)||(this.uniforms[e]=uv(i),this.modifiedUniforms[e]=!0,this.modified=!0)}}const fv=1024;class ee{constructor(e,i){S(this,"device");S(this,"uniformBlocks",new Map);S(this,"shaderBlockLayouts",new Map);S(this,"shaderBlockWriters",new Map);S(this,"uniformBuffers",new Map);this.device=e;for(const[n,r]of Object.entries(i)){const o=n,s=tv(r.uniformTypes??{},{layout:r.layout??pv(e)}),a=new sv(s);this.shaderBlockLayouts.set(o,s),this.shaderBlockWriters.set(o,a);const l=new hv({name:n});l.setUniforms(a.getFlatUniformValues(r.defaultUniforms||{})),this.uniformBlocks.set(o,l)}}destroy(){for(const e of this.uniformBuffers.values())e.destroy()}setUniforms(e){var i;for(const[n,r]of Object.entries(e)){const o=n,s=this.shaderBlockWriters.get(o),a=s==null?void 0:s.getFlatUniformValues(r||{});(i=this.uniformBlocks.get(o))==null||i.setUniforms(a||{})}this.updateUniformBuffers()}getUniformBufferByteLength(e){var n;const i=((n=this.shaderBlockLayouts.get(e))==null?void 0:n.byteLength)||0;return Math.max(i,fv)}getUniformBufferData(e){var r;const i=((r=this.uniformBlocks.get(e))==null?void 0:r.getAllUniforms())||{},n=this.shaderBlockWriters.get(e);return(n==null?void 0:n.getData(i))||new Uint8Array(0)}createUniformBuffer(e,i){i&&this.setUniforms(i);const n=this.getUniformBufferByteLength(e),r=this.device.createBuffer({usage:U.UNIFORM|U.COPY_DST,byteLength:n}),o=this.getUniformBufferData(e);return r.write(o),r}getManagedUniformBuffer(e){if(!this.uniformBuffers.get(e)){const i=this.getUniformBufferByteLength(e),n=this.device.createBuffer({usage:U.UNIFORM|U.COPY_DST,byteLength:i});this.uniformBuffers.set(e,n)}return this.uniformBuffers.get(e)}updateUniformBuffers(){let e=!1;for(const i of this.uniformBlocks.keys()){const n=this.updateUniformBuffer(i);e||(e=n)}return e&&D.log(3,`UniformStore.updateUniformBuffers(): ${e}`)(),e}updateUniformBuffer(e){var o;const i=this.uniformBlocks.get(e);let n=this.uniformBuffers.get(e),r=!1;if(n&&(i!=null&&i.needsRedraw)){r||(r=i.needsRedraw);const s=this.getUniformBufferData(e);n=this.uniformBuffers.get(e),n==null||n.write(s);const a=(o=this.uniformBlocks.get(e))==null?void 0:o.getAllUniforms();D.log(4,`Writing to uniform buffer ${String(e)}`,s,a)()}return r}}function pv(t){return t.type==="webgpu"?"wgsl-uniform":"std140"}function dn(t,e){var i;if(!t){const n=new Error(e||"shadertools: assertion failed.");throw(i=Error.captureStackTrace)==null||i.call(Error,n,dn),n}}const Wo={number:{type:"number",validate(t,e){return Number.isFinite(t)&&typeof e=="object"&&(e.max===void 0||t<=e.max)&&(e.min===void 0||t>=e.min)}},array:{type:"array",validate(t,e){return Array.isArray(t)||ArrayBuffer.isView(t)}}};function gv(t){const e={};for(const[i,n]of Object.entries(t))e[i]=mv(n);return e}function mv(t){let e=Ql(t);if(e!=="object")return{value:t,...Wo[e],type:e};if(typeof t=="object")return t?t.type!==void 0?{...t,...Wo[t.type],type:t.type}:t.value===void 0?{type:"object",value:t}:(e=Ql(t.value),{...t,...Wo[e],type:e}):{type:"object",value:null};throw new Error("props")}function Ql(t){return Array.isArray(t)||ArrayBuffer.isView(t)?"array":typeof t}const Sv=`#ifdef MODULE_LOGDEPTH
  logdepth_adjustPosition(gl_Position);
#endif
`,xv=`#ifdef MODULE_MATERIAL
  fragColor = material_filterColor(fragColor);
#endif

#ifdef MODULE_LIGHTING
  fragColor = lighting_filterColor(fragColor);
#endif

#ifdef MODULE_FOG
  fragColor = fog_filterColor(fragColor);
#endif

#ifdef MODULE_PICKING
  fragColor = picking_filterHighlightColor(fragColor);
  fragColor = picking_filterPickingColor(fragColor);
#endif

#ifdef MODULE_LOGDEPTH
  logdepth_setFragDepth();
#endif
`,vv={vertex:Sv,fragment:xv},Jl=/void\s+main\s*\([^)]*\)\s*\{\n?/,ec=/}\n?[^{}]*$/,Vo=[],er="__LUMA_INJECT_DECLARATIONS__";function yv(t){const e={vertex:{},fragment:{}};for(const i in t){let n=t[i];const r=_v(i);typeof n=="string"&&(n={order:0,injection:n}),e[r][i]=n}return e}function _v(t){const e=t.slice(0,2);switch(e){case"vs":return"vertex";case"fs":return"fragment";default:throw new Error(e)}}function gr(t,e,i,n=!1){const r=e==="vertex";for(const o in i){const s=i[o];s.sort((l,c)=>l.order-c.order),Vo.length=s.length;for(let l=0,c=s.length;l<c;++l)Vo[l]=s[l].injection;const a=`${Vo.join(`
`)}
`;switch(o){case"vs:#decl":r&&(t=t.replace(er,a));break;case"vs:#main-start":r&&(t=t.replace(Jl,l=>l+a));break;case"vs:#main-end":r&&(t=t.replace(ec,l=>a+l));break;case"fs:#decl":r||(t=t.replace(er,a));break;case"fs:#main-start":r||(t=t.replace(Jl,l=>l+a));break;case"fs:#main-end":r||(t=t.replace(ec,l=>a+l));break;default:t=t.replace(o,l=>l+a)}}return t=t.replace(er,""),n&&(t=t.replace(/\}\s*$/,o=>o+vv[e])),t}function mr(t){t.map(e=>Tv(e))}function Tv(t){if(t.instance)return;mr(t.dependencies||[]);const{propTypes:e={},deprecations:i=[],inject:n={}}=t,r={normalizedInjections:yv(n),parsedDeprecations:bv(i)};e&&(r.propValidators=gv(e)),t.instance=r;let o={};e&&(o=Object.entries(e).reduce((s,[a,l])=>{const c=l==null?void 0:l.value;return c&&(s[a]=c),s},{})),t.defaultUniforms={...t.defaultUniforms,...o}}function hu(t,e,i){var n;(n=t.deprecations)==null||n.forEach(r=>{var o;(o=r.regex)!=null&&o.test(e)&&(r.deprecated?i.deprecated(r.old,r.new)():i.removed(r.old,r.new)())})}function bv(t){return t.forEach(e=>{switch(e.type){case"function":e.regex=new RegExp(`\\b${e.old}\\(`);break;default:e.regex=new RegExp(`${e.type} ${e.old};`)}}),t}function Gs(t){mr(t);const e={},i={};fu({modules:t,level:0,moduleMap:e,moduleDepth:i});const n=Object.keys(i).sort((r,o)=>i[o]-i[r]).map(r=>e[r]);return mr(n),n}function fu(t){const{modules:e,level:i,moduleMap:n,moduleDepth:r}=t;if(i>=5)throw new Error("Possible loop in shader dependency graph");for(const o of e)n[o.name]=o,(r[o.name]===void 0||r[o.name]<i)&&(r[o.name]=i);for(const o of e)o.dependencies&&fu({modules:o.dependencies,level:i+1,moduleMap:n,moduleDepth:r})}const Pv=/^(?:uniform\s+)?(?:(?:lowp|mediump|highp)\s+)?[A-Za-z0-9_]+(?:<[^>]+>)?\s+([A-Za-z0-9_]+)(?:\s*\[[^\]]+\])?\s*;/,Cv=/((?:layout\s*\([^)]*\)\s*)*)uniform\s+([A-Za-z_][A-Za-z0-9_]*)\s*\{([\s\S]*?)\}\s*([A-Za-z_][A-Za-z0-9_]*)?\s*;/g;function pu(t){return`${t.name}Uniforms`}function Av(t,e){const i=e==="wgsl"?t.source:e==="vertex"?t.vs:t.fs;if(!i)return null;const n=pu(t);return Ev(i,e==="wgsl"?"wgsl":"glsl",n)}function Rv(t,e){const i=Object.keys(t.uniformTypes||{});if(!i.length)return null;const n=Av(t,e);return n?{moduleName:t.name,uniformBlockName:pu(t),stage:e,expectedUniformNames:i,actualUniformNames:n,matches:Fv(i,n)}:null}function wv(t,e,i={}){var o,s;const n=Rv(t,e);if(!n||n.matches)return n;const r=Nv(n);return(s=(o=i.log)==null?void 0:o.error)==null||s.call(o,r,n)(),i.throwOnError!==!1&&dn(!1,r),n}function gu(t){var n;const e=[],i=Mv(t);for(const r of i.matchAll(Cv)){const o=((n=r[1])==null?void 0:n.trim())||null;e.push({blockName:r[2],body:r[3],instanceName:r[4]||null,layoutQualifier:o,hasLayoutQualifier:!!o,isStd140:!!(o&&/\blayout\s*\([^)]*\bstd140\b[^)]*\)/.exec(o))})}return e}function kv(t,e,i,n){var s;const r=gu(t).filter(a=>!a.isStd140),o=new Set;for(const a of r){if(o.has(a.blockName))continue;o.add(a.blockName);const l="",c=a.hasLayoutQualifier?`declares ${Ov(a.layoutQualifier)} instead of layout(std140)`:"does not declare layout(std140)",d=`${l}${e} shader uniform block ${a.blockName} ${c}. luma.gl host-side shader block packing assumes explicit layout(std140) for GLSL uniform blocks. Add \`layout(std140)\` to the block declaration.`;(s=i==null?void 0:i.warn)==null||s.call(i,d,a)()}return r}function Ev(t,e,i){const n=e==="wgsl"?Iv(t,i):Dv(t,i);if(!n)return null;const r=[];for(const o of n.split(`
`)){const s=o.replace(/\/\/.*$/,"").trim();if(!s||s.startsWith("#"))continue;const a=e==="wgsl"?s.match(/^([A-Za-z0-9_]+)\s*:/):s.match(Pv);a&&r.push(a[1])}return r}function Iv(t,e){const i=new RegExp(`\\bstruct\\s+${e}\\b`,"m").exec(t);if(!i)return null;const n=t.indexOf("{",i.index);if(n<0)return null;let r=0;for(let o=n;o<t.length;o++){const s=t[o];if(s==="{"){r++;continue}if(s==="}"&&(r--,r===0))return t.slice(n+1,o)}return null}function Dv(t,e){const i=gu(t).find(n=>n.blockName===e);return(i==null?void 0:i.body)||null}function Fv(t,e){if(t.length!==e.length)return!1;for(let i=0;i<t.length;i++)if(t[i]!==e[i])return!1;return!0}function Nv(t){const{expectedUniformNames:e,actualUniformNames:i}=t,n=e.filter(a=>!i.includes(a)),r=i.filter(a=>!e.includes(a)),o=[`Expected ${e.length} fields, found ${i.length}.`],s=Bv(e,i);return s&&o.push(s),n.length&&o.push(`Missing from shader block (${n.length}): ${tc(n)}.`),r.length&&o.push(`Unexpected in shader block (${r.length}): ${tc(r)}.`),e.length<=12&&i.length<=12&&(n.length||r.length)&&(o.push(`Expected: ${e.join(", ")}.`),o.push(`Actual: ${i.join(", ")}.`)),`${t.moduleName}: ${t.stage} shader uniform block ${t.uniformBlockName} does not match module.uniformTypes. ${o.join(" ")}`}function Mv(t){return t.replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/.*$/gm,"")}function Ov(t){return t.replace(/\s+/g," ").trim()}function Bv(t,e){const i=Math.min(t.length,e.length);for(let n=0;n<i;n++)if(t[n]!==e[n])return`First mismatch at field ${n+1}: expected ${t[n]}, found ${e[n]}.`;return t.length>e.length?`Shader block ends after field ${e.length}; expected next field ${t[e.length]}.`:e.length>t.length?`Shader block has extra field ${e.length}: ${e[t.length]}.`:null}function tc(t,e=8){if(t.length<=e)return t.join(", ");const i=t.length-e;return`${t.slice(0,e).join(", ")}, ... (${i} more)`}function Uv(t){switch(t==null?void 0:t.gpu.toLowerCase()){case"apple":return`#define APPLE_GPU
// Apple optimizes away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
#define LUMA_FP32_TAN_PRECISION_WORKAROUND 1
// Intel GPU doesn't have full 32 bits precision in same cases, causes overflow
#define LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND 1
`;case"nvidia":return`#define NVIDIA_GPU
// Nvidia optimizes away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
`;case"intel":return`#define INTEL_GPU
// Intel optimizes away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
// Intel's built-in 'tan' function doesn't have acceptable precision
#define LUMA_FP32_TAN_PRECISION_WORKAROUND 1
// Intel GPU doesn't have full 32 bits precision in same cases, causes overflow
#define LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND 1
`;case"amd":return`#define AMD_GPU
`;default:return`#define DEFAULT_GPU
// Prevent driver from optimizing away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
// Headless Chrome's software shader 'tan' function doesn't have acceptable precision
#define LUMA_FP32_TAN_PRECISION_WORKAROUND 1
// If the GPU doesn't have full 32 bits precision, will causes overflow
#define LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND 1
`}}function zv(t,e){var n;if(Number(((n=t.match(/^#version[ \t]+(\d+)/m))==null?void 0:n[1])||100)!==300)throw new Error("luma.gl v9 only supports GLSL 3.00 shader sources");switch(e){case"vertex":return t=ic(t,Lv),t;case"fragment":return t=ic(t,Wv),t;default:throw new Error(e)}}const mu=[[/^(#version[ \t]+(100|300[ \t]+es))?[ \t]*\n/,`#version 300 es
`],[/\btexture(2D|2DProj|Cube)Lod(EXT)?\(/g,"textureLod("],[/\btexture(2D|2DProj|Cube)(EXT)?\(/g,"texture("]],Lv=[...mu,[Ss("attribute"),"in $1"],[Ss("varying"),"out $1"]],Wv=[...mu,[Ss("varying"),"in $1"]];function ic(t,e){for(const[i,n]of e)t=t.replace(i,n);return t}function Ss(t){return new RegExp(`\\b${t}[ \\t]+(\\w+[ \\t]+\\w+(\\[\\w+\\])?;)`,"g")}function Su(t,e){let i="";for(const n in t){const r=t[n];if(i+=`void ${r.signature} {
`,r.header&&(i+=`  ${r.header}`),e[n]){const o=e[n];o.sort((s,a)=>s.order-a.order);for(const s of o)i+=`  ${s.injection}
`}r.footer&&(i+=`  ${r.footer}`),i+=`}
`}return i}function xu(t){const e={vertex:{},fragment:{}};for(const i of t){let n,r;typeof i!="string"?(n=i,r=n.hook):(n={},r=i),r=r.trim();const[o,s]=r.split(":"),a=r.replace(/\(.+/,""),l=Object.assign(n,{signature:s});switch(o){case"vs":e.vertex[a]=l;break;case"fs":e.fragment[a]=l;break;default:throw new Error(o)}}return e}function Vv(t,e){return{name:Hv(t,e),language:"glsl",version:$v(t)}}function Hv(t,e="unnamed"){const n=/#define[^\S\r\n]*SHADER_NAME[^\S\r\n]*([A-Za-z0-9_-]+)\s*/.exec(t);return n?n[1]:e}function $v(t){let e=100;const i=t.match(/[^\s]+/g);if(i&&i.length>=2&&i[0]==="#version"){const n=parseInt(i[1],10);Number.isFinite(n)&&(e=n)}if(e!==100&&e!==300)throw new Error(`Invalid GLSL version ${e}`);return e}const $e="(?:var<\\s*(uniform|storage(?:\\s*,\\s*[A-Za-z_][A-Za-z0-9_]*)?)\\s*>|var)\\s+([A-Za-z_][A-Za-z0-9_]*)",Xe="\\s*",rn=[new RegExp(`@binding\\(\\s*(auto|\\d+)\\s*\\)${Xe}@group\\(\\s*(\\d+)\\s*\\)${Xe}${$e}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)${Xe}@binding\\(\\s*(auto|\\d+)\\s*\\)${Xe}${$e}`,"g")],xs=[new RegExp(`@binding\\(\\s*(auto|\\d+)\\s*\\)${Xe}@group\\(\\s*(\\d+)\\s*\\)${Xe}${$e}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)${Xe}@binding\\(\\s*(auto|\\d+)\\s*\\)${Xe}${$e}`,"g")],Xv=[new RegExp(`@binding\\(\\s*(\\d+)\\s*\\)${Xe}@group\\(\\s*(\\d+)\\s*\\)${Xe}${$e}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)${Xe}@binding\\(\\s*(\\d+)\\s*\\)${Xe}${$e}`,"g")],Yv=[new RegExp(`@binding\\(\\s*(auto)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${$e}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto)\\s*\\)\\s*${$e}`,"g"),new RegExp(`@binding\\(\\s*(auto)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)(?:[\\s\\n\\r]*@[A-Za-z_][^\\n\\r]*)*[\\s\\n\\r]*${$e}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto)\\s*\\)(?:[\\s\\n\\r]*@[A-Za-z_][^\\n\\r]*)*[\\s\\n\\r]*${$e}`,"g")];function Qs(t){const e=t.split("");let i=0,n=0,r=!1,o=!1,s=!1;for(;i<t.length;){const a=t[i],l=t[i+1];if(o){s?s=!1:a==="\\"?s=!0:a==='"'&&(o=!1),i++;continue}if(r){a===`
`||a==="\r"?r=!1:e[i]=" ",i++;continue}if(n>0){if(a==="/"&&l==="*"){e[i]=" ",e[i+1]=" ",n++,i+=2;continue}if(a==="*"&&l==="/"){e[i]=" ",e[i+1]=" ",n--,i+=2;continue}a!==`
`&&a!=="\r"&&(e[i]=" "),i++;continue}if(a==='"'){o=!0,i++;continue}if(a==="/"&&l==="/"){e[i]=" ",e[i+1]=" ",r=!0,i+=2;continue}if(a==="/"&&l==="*"){e[i]=" ",e[i+1]=" ",n=1,i+=2;continue}i++}return e.join("")}function _i(t,e){var r;const i=Qs(t),n=[];for(const o of e){o.lastIndex=0;let s;for(s=o.exec(i);s;){const a=o===e[0],l=s.index,c=s[0].length;n.push({match:t.slice(l,l+c),index:l,length:c,bindingToken:s[a?1:2],groupToken:s[a?2:1],accessDeclaration:(r=s[3])==null?void 0:r.trim(),name:s[4]}),s=o.exec(i)}}return n.sort((o,s)=>o.index-s.index)}function vu(t,e,i){const n=_i(t,e);if(!n.length)return t;let r="",o=0;for(const s of n)r+=t.slice(o,s.index),r+=i(s),o=s.index+s.length;return r+=t.slice(o),r}function yu(t){return/@binding\(\s*auto\s*\)/.test(Qs(t))}function Kv(t,e){return _i(t,e===rn||e===xs?Yv:e).find(n=>n.bindingToken==="auto")}const nc=[new RegExp(`@binding\\(\\s*(\\d+)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${$e}\\s*:\\s*([^;]+);`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(\\d+)\\s*\\)\\s*${$e}\\s*:\\s*([^;]+);`,"g")];function _u(t,e=[]){var o;const i=Qs(t),n=new Map;for(const s of e)n.set(rc(s.name,s.group,s.location),s.moduleName);const r=[];for(const s of nc){s.lastIndex=0;let a;for(a=s.exec(i);a;){const l=s===nc[0],c=Number(a[l?1:2]),d=Number(a[l?2:1]),u=(o=a[3])==null?void 0:o.trim(),h=a[4],p=a[5].trim(),g=n.get(rc(h,d,c));r.push(jv({name:h,group:d,binding:c,owner:g?"module":"application",moduleName:g,accessDeclaration:u,resourceType:p})),a=s.exec(i)}}return r.sort((s,a)=>s.group!==a.group?s.group-a.group:s.binding!==a.binding?s.binding-a.binding:s.name.localeCompare(a.name))}function jv(t){const e={name:t.name,group:t.group,binding:t.binding,owner:t.owner,kind:"unknown",moduleName:t.moduleName,resourceType:t.resourceType};if(t.accessDeclaration){const i=t.accessDeclaration.split(",").map(n=>n.trim());if(i[0]==="uniform")return{...e,kind:"uniform",access:"uniform"};if(i[0]==="storage"){const n=i[1]||"read_write";return{...e,kind:n==="read"?"read-only-storage":"storage",access:n}}}return t.resourceType==="sampler"||t.resourceType==="sampler_comparison"?{...e,kind:"sampler",samplerKind:t.resourceType==="sampler_comparison"?"comparison":"filtering"}:t.resourceType.startsWith("texture_storage_")?{...e,kind:"storage-texture",access:Zv(t.resourceType),viewDimension:oc(t.resourceType)}:t.resourceType.startsWith("texture_")?{...e,kind:"texture",viewDimension:oc(t.resourceType),sampleType:qv(t.resourceType),multisampled:t.resourceType.startsWith("texture_multisampled_")}:e}function rc(t,e,i){return`${e}:${i}:${t}`}function oc(t){if(t.includes("cube_array"))return"cube-array";if(t.includes("2d_array"))return"2d-array";if(t.includes("cube"))return"cube";if(t.includes("3d"))return"3d";if(t.includes("2d"))return"2d";if(t.includes("1d"))return"1d"}function qv(t){if(t.startsWith("texture_depth_"))return"depth";if(t.includes("<i32>"))return"sint";if(t.includes("<u32>"))return"uint";if(t.includes("<f32>"))return"float"}function Zv(t){const e=/,\s*([A-Za-z_][A-Za-z0-9_]*)\s*>$/.exec(t);return e==null?void 0:e[1]}const Js=`

${er}
`,on=100,Gv=`precision highp float;
`;function Qv(t){const e=Gs(t.modules||[]),{source:i,bindingAssignments:n}=ey(t.platformInfo,{...t,source:t.source,stage:"vertex",modules:e});return{source:i,getUniforms:Tu(e),bindingAssignments:n,bindingTable:_u(i,n)}}function Jv(t){const{vs:e,fs:i}=t,n=Gs(t.modules||[]);return{vs:sc(t.platformInfo,{...t,source:e,stage:"vertex",modules:n}),fs:sc(t.platformInfo,{...t,source:i,stage:"fragment",modules:n}),getUniforms:Tu(n)}}function ey(t,e){var I;const{source:i,stage:n,modules:r,hookFunctions:o=[],inject:s={},log:a}=e;dn(typeof i=="string","shader source must be a string");const l=i;let c="";const d=xu(o),u={},h={},p={};for(const x in s){const T=typeof s[x]=="string"?{injection:s[x],order:0}:s[x],R=/^(v|f)s:(#)?([\w-]+)$/.exec(x);if(R){const w=R[2],F=R[3];w?F==="decl"?h[x]=[T]:p[x]=[T]:u[x]=[T]}else p[x]=[T]}const g=r,y=ny(l),P=iy(y.source),b=ay(g,e._bindingRegistry,P),k=[];for(const x of g){a&&hu(x,l,a);const T=ry(bu(x,"wgsl",a),x,{usedBindingsByGroup:P,bindingRegistry:e._bindingRegistry,reservedBindingKeysByGroup:b});k.push(...T.bindingAssignments);const R=T.source;c+=R;const w=((I=x.injections)==null?void 0:I[n])||{};for(const F in w){const L=/^(v|f)s:#([\w-]+)$/.exec(F);if(L){const K=L[2]==="decl"?h:p;K[F]=K[F]||[],K[F].push(w[F])}else u[F]=u[F]||[],u[F].push(w[F])}}return c+=Js,c=gr(c,n,h),c+=Su(d[n],u),c+=hy(k),c+=y.source,c=gr(c,n,p),uy(c),{source:c,bindingAssignments:k}}function sc(t,e){var R;const{source:i,stage:n,language:r="glsl",modules:o,defines:s={},hookFunctions:a=[],inject:l={},prologue:c=!0,log:d}=e;dn(typeof i=="string","shader source must be a string");const u=r==="glsl"?Vv(i).version:-1,h=t.shaderLanguageVersion,p=u===100?"#version 100":"#version 300 es",y=i.split(`
`).slice(1).join(`
`),P={};o.forEach(w=>{Object.assign(P,w.defines)}),Object.assign(P,s);let b="";switch(r){case"wgsl":break;case"glsl":b=c?`${p}

// ----- PROLOGUE -------------------------
${`#define SHADER_TYPE_${n.toUpperCase()}`}

${Uv(t)}
${n==="fragment"?Gv:""}

// ----- APPLICATION DEFINES -------------------------

${ty(P)}

`:`${p}
`;break}const k=xu(a),I={},x={},T={};for(const w in l){const F=typeof l[w]=="string"?{injection:l[w],order:0}:l[w],L=/^(v|f)s:(#)?([\w-]+)$/.exec(w);if(L){const Y=L[2],K=L[3];Y?K==="decl"?x[w]=[F]:T[w]=[F]:I[w]=[F]}else T[w]=[F]}for(const w of o){d&&hu(w,y,d);const F=bu(w,n,d);b+=F;const L=((R=w.instance)==null?void 0:R.normalizedInjections[n])||{};for(const Y in L){const K=/^(v|f)s:#([\w-]+)$/.exec(Y);if(K){const j=K[2]==="decl"?x:T;j[Y]=j[Y]||[],j[Y].push(L[Y])}else I[Y]=I[Y]||[],I[Y].push(L[Y])}}return b+="// ----- MAIN SHADER SOURCE -------------------------",b+=Js,b=gr(b,n,x),b+=Su(k[n],I),b+=y,b=gr(b,n,T),r==="glsl"&&u!==h&&(b=zv(b,n)),r==="glsl"&&kv(b,n,d),b.trim()}function Tu(t){return function(i){var r;const n={};for(const o of t){const s=(r=o.getUniforms)==null?void 0:r.call(o,i,n);Object.assign(n,s)}return n}}function ty(t={}){let e="";for(const i in t){const n=t[i];(n||Number.isFinite(n))&&(e+=`#define ${i.toUpperCase()} ${t[i]}
`)}return e}function bu(t,e,i){let n;switch(e){case"vertex":n=t.vs||"";break;case"fragment":n=t.fs||"";break;case"wgsl":n=t.source||"";break;default:dn(!1)}if(!t.name)throw new Error("Shader module must have a name");wv(t,e,{log:i});const r=t.name.toUpperCase().replace(/[^0-9a-z]/gi,"_");let o=`// ----- MODULE ${t.name} ---------------

`;return e!=="wgsl"&&(o+=`#define MODULE_${r}
`),o+=`${n}
`,o}function iy(t){const e=new Map;for(const i of _i(t,Xv)){const n=Number(i.bindingToken),r=Number(i.groupToken);ea(r,n,i.name),Si(e,r,n,`application binding "${i.name}"`)}return e}function ny(t){const e=_i(t,xs),i=new Map;for(const o of e){if(o.bindingToken==="auto")continue;const s=Number(o.bindingToken),a=Number(o.groupToken);ea(a,s,o.name),Si(i,a,s,`application binding "${o.name}"`)}const n={sawSupportedBindingDeclaration:e.length>0},r=vu(t,xs,o=>sy(o,i,n));if(yu(t)&&!n.sawSupportedBindingDeclaration)throw new Error('Unsupported @binding(auto) declaration form in application WGSL. Use adjacent "@group(N)" and "@binding(auto)" decorators followed by a bindable "var" declaration.');return{source:r}}function ry(t,e,i){const n=[],o={sawSupportedBindingDeclaration:_i(t,rn).length>0,nextHintedBindingLocation:typeof e.firstBindingSlot=="number"?e.firstBindingSlot:null},s=vu(t,rn,a=>oy(a,{module:e,context:i,bindingAssignments:n,relocationState:o}));if(yu(t)&&!o.sawSupportedBindingDeclaration)throw new Error(`Unsupported @binding(auto) declaration form in module "${e.name}". Use adjacent "@group(N)" and "@binding(auto)" decorators followed by a bindable "var" declaration.`);return{source:s,bindingAssignments:n}}function oy(t,e){var h,p;const{module:i,context:n,bindingAssignments:r,relocationState:o}=e,{match:s,bindingToken:a,groupToken:l,name:c}=t,d=Number(l);if(a==="auto"){const g=Pu(d,i.name,c),y=(h=n.bindingRegistry)==null?void 0:h.get(g),P=y!==void 0?y:o.nextHintedBindingLocation===null?lc(d,n.usedBindingsByGroup):lc(d,n.usedBindingsByGroup,o.nextHintedBindingLocation);return ac(i.name,d,P,c),y!==void 0&&ly(n.reservedBindingKeysByGroup,d,P,g)?(r.push({moduleName:i.name,name:c,group:d,location:P}),s.replace(/@binding\(\s*auto\s*\)/,`@binding(${P})`)):(Si(n.usedBindingsByGroup,d,P,`module "${i.name}" binding "${c}"`),(p=n.bindingRegistry)==null||p.set(g,P),r.push({moduleName:i.name,name:c,group:d,location:P}),o.nextHintedBindingLocation!==null&&y===void 0&&(o.nextHintedBindingLocation=P+1),s.replace(/@binding\(\s*auto\s*\)/,`@binding(${P})`))}const u=Number(a);return ac(i.name,d,u,c),Si(n.usedBindingsByGroup,d,u,`module "${i.name}" binding "${c}"`),r.push({moduleName:i.name,name:c,group:d,location:u}),s}function sy(t,e,i){const{match:n,bindingToken:r,groupToken:o,name:s}=t,a=Number(o);if(r==="auto"){const l=dy(a,e);return ea(a,l,s),Si(e,a,l,`application binding "${s}"`),n.replace(/@binding\(\s*auto\s*\)/,`@binding(${l})`)}return i.sawSupportedBindingDeclaration=!0,n}function ay(t,e,i){const n=new Map;if(!e)return n;for(const r of t)for(const o of cy(r)){const s=Pu(o.group,r.name,o.name),a=e.get(s);if(a!==void 0){const l=n.get(o.group)||new Map,c=l.get(a);if(c&&c!==s)throw new Error(`Duplicate WGSL binding reservation for modules "${c}" and "${s}": group ${o.group}, binding ${a}.`);Si(i,o.group,a,`registered module binding "${s}"`),l.set(a,s),n.set(o.group,l)}}return n}function ly(t,e,i,n){const r=t.get(e);if(!r)return!1;const o=r.get(i);if(!o)return!1;if(o!==n)throw new Error(`Registered module binding "${n}" collided with "${o}": group ${e}, binding ${i}.`);return!0}function cy(t){const e=[],i=t.source||"";for(const n of _i(i,rn))e.push({name:n.name,group:Number(n.groupToken)});return e}function ea(t,e,i){if(t===0&&e>=on)throw new Error(`Application binding "${i}" in group 0 uses reserved binding ${e}. Application-owned explicit group-0 bindings must stay below ${on}.`)}function ac(t,e,i,n){if(e===0&&i<on)throw new Error(`Module "${t}" binding "${n}" in group 0 uses reserved application binding ${i}. Module-owned explicit group-0 bindings must be ${on} or higher.`)}function Si(t,e,i,n){const r=t.get(e)||new Set;if(r.has(i))throw new Error(`Duplicate WGSL binding assignment for ${n}: group ${e}, binding ${i}.`);r.add(i),t.set(e,r)}function lc(t,e,i){const n=e.get(t)||new Set;let r=i??(t===0?on:n.size>0?Math.max(...n)+1:0);for(;n.has(r);)r++;return r}function dy(t,e){const i=e.get(t)||new Set;let n=0;for(;i.has(n);)n++;return n}function uy(t){const e=Kv(t,rn);if(!e)return;const i=fy(t,e.index);throw i?new Error(`Unresolved @binding(auto) for module "${i}" binding "${e.name}" remained in assembled WGSL source.`):py(t,e.index)?new Error(`Unresolved @binding(auto) for application binding "${e.name}" remained in assembled WGSL source.`):new Error(`Unresolved @binding(auto) remained in assembled WGSL source near "${gy(e.match)}".`)}function hy(t){if(t.length===0)return"";let e=`// ----- MODULE WGSL BINDING ASSIGNMENTS ---------------
`;for(const i of t)e+=`// ${i.moduleName}.${i.name} -> @group(${i.group}) @binding(${i.location})
`;return e+=`
`,e}function Pu(t,e,i){return`${t}:${e}:${i}`}function fy(t,e){const i=/^\/\/ ----- MODULE ([^\n]+) ---------------$/gm;let n,r;for(r=i.exec(t);r&&r.index<=e;)n=r[1],r=i.exec(t);return n}function py(t,e){const i=t.indexOf(Js);return i>=0?e>i:!0}function gy(t){return t.replace(/\s+/g," ").trim()}const ta="([a-zA-Z_][a-zA-Z0-9_]*)",my=new RegExp(`^\\s*\\#\\s*ifdef\\s*${ta}\\s*$`),Sy=new RegExp(`^\\s*\\#\\s*ifndef\\s*${ta}\\s*(?:\\/\\/.*)?$`),xy=/^\s*\#\s*else\s*(?:\/\/.*)?$/,vy=/^\s*\#\s*endif\s*$/,yy=new RegExp(`^\\s*\\#\\s*ifdef\\s*${ta}\\s*(?:\\/\\/.*)?$`),_y=/^\s*\#\s*endif\s*(?:\/\/.*)?$/;function Ty(t,e){var s,a;const i=t.split(`
`),n=[],r=[];let o=!0;for(const l of i){const c=l.match(yy)||l.match(my),d=l.match(Sy),u=l.match(xy),h=l.match(_y)||l.match(vy);if(c||d){const p=(s=c||d)==null?void 0:s[1],g=!!((a=e==null?void 0:e.defines)!=null&&a[p]),y=c?g:!g,P=o&&y;r.push({parentActive:o,branchTaken:y,active:P}),o=P}else if(u){const p=r[r.length-1];if(!p)throw new Error("Encountered #else without matching #ifdef or #ifndef");p.active=p.parentActive&&!p.branchTaken,p.branchTaken=!0,o=p.active}else h?(r.pop(),o=r.length?r[r.length-1].active:!0):o&&n.push(l)}if(r.length>0)throw new Error("Unterminated conditional block in shader source");return n.join(`
`)}const zt=class zt{constructor(){S(this,"_hookFunctions",[]);S(this,"_defaultModules",[]);S(this,"_wgslBindingRegistry",new Map)}static getDefaultShaderAssembler(){return zt.defaultShaderAssembler=zt.defaultShaderAssembler||new zt,zt.defaultShaderAssembler}addDefaultModule(e){this._defaultModules.find(i=>i.name===(typeof e=="string"?e:e.name))||this._defaultModules.push(e)}removeDefaultModule(e){const i=typeof e=="string"?e:e.name;this._defaultModules=this._defaultModules.filter(n=>n.name!==i)}addShaderHook(e,i){i&&(e=Object.assign(i,{hook:e})),this._hookFunctions.push(e)}assembleWGSLShader(e){const i=this._getModuleList(e.modules),n=this._hookFunctions,{source:r,getUniforms:o,bindingAssignments:s}=Qv({...e,source:e.source,_bindingRegistry:this._wgslBindingRegistry,modules:i,hookFunctions:n}),a={...i.reduce((c,d)=>(Object.assign(c,d.defines),c),{}),...e.defines},l=e.platformInfo.shaderLanguage==="wgsl"?Ty(r,{defines:a}):r;return{source:l,getUniforms:o,modules:i,bindingAssignments:s,bindingTable:_u(l,s)}}assembleGLSLShaderPair(e){const i=this._getModuleList(e.modules),n=this._hookFunctions;return{...Jv({...e,vs:e.vs,fs:e.fs,modules:i,hookFunctions:n}),modules:i}}_getModuleList(e=[]){const i=new Array(this._defaultModules.length+e.length),n={};let r=0;for(let o=0,s=this._defaultModules.length;o<s;++o){const a=this._defaultModules[o],l=a.name;i[r++]=a,n[l]=!0}for(let o=0,s=e.length;o<s;++o){const a=e[o],l=a.name;n[l]||(i[r++]=a,n[l]=!0)}return i.length=r,mr(i),i}};S(zt,"defaultShaderAssembler");let vs=zt;const Ho={};function ia(t="id"){Ho[t]=Ho[t]||1;const e=Ho[t]++;return`${t}-${e}`}class cc{constructor(e){S(this,"id");S(this,"userData",{});S(this,"topology");S(this,"bufferLayout",[]);S(this,"vertexCount");S(this,"indices");S(this,"attributes");if(this.id=e.id||ia("geometry"),this.topology=e.topology,this.indices=e.indices||null,this.attributes=e.attributes,this.vertexCount=e.vertexCount,this.bufferLayout=e.bufferLayout||[],this.indices&&!(this.indices.usage&U.INDEX))throw new Error("Index buffer must have INDEX usage")}destroy(){var e;(e=this.indices)==null||e.destroy();for(const i of Object.values(this.attributes))i.destroy()}getVertexCount(){return this.vertexCount}getAttributes(){return this.attributes}getIndexes(){return this.indices||null}_calculateVertexCount(e){return e.byteLength/12}}function by(t,e){if(e instanceof cc)return e;const i=Py(t,e),{attributes:n,bufferLayout:r}=Cy(t,e);return new cc({topology:e.topology||"triangle-list",bufferLayout:r,vertexCount:e.vertexCount,indices:i,attributes:n})}function Py(t,e){if(!e.indices)return;const i=e.indices.value;return t.createBuffer({usage:U.INDEX,data:i})}function Cy(t,e){const i=[],n={};for(const[o,s]of Object.entries(e.attributes)){let a=o;switch(o){case"POSITION":a="positions";break;case"NORMAL":a="normals";break;case"TEXCOORD_0":a="texCoords";break;case"TEXCOORD_1":a="texCoords1";break;case"COLOR_0":a="colors";break}if(s){n[a]=t.createBuffer({data:s.value,id:`${o}-buffer`});const{value:l,size:c,normalized:d}=s;if(c===void 0)throw new Error(`Attribute ${o} is missing a size`);i.push({name:a,format:en.getVertexFormatFromAttribute(l,c,d)})}}const r=e._calculateVertexCount(e.attributes,e.indices);return{attributes:n,bufferLayout:i,vertexCount:r}}function Ay(t,e){var r;const i={},n="Values";if(t.attributes.length===0&&!((r=t.varyings)!=null&&r.length))return{"No attributes or varyings":{[n]:"N/A"}};for(const o of t.attributes)if(o){const s=`${o.location} ${o.name}: ${o.type}`;i[`in ${s}`]={[n]:o.stepMode||"vertex"}}for(const o of t.varyings||[]){const s=`${o.location} ${o.name}`;i[`out ${s}`]={[n]:JSON.stringify(o)}}return i}const On="__debugFramebufferState",$o=8;function Ry(t,e,i){if(t.device.type!=="webgl")return;const n=Ey(t.device);if(!n.flushing){if(Dy(t)){wy(t,i,n);return}e&&Iy(e)&&e.handle!==null&&(n.queuedFramebuffers.includes(e)||n.queuedFramebuffers.push(e))}}function wy(t,e,i){if(i.queuedFramebuffers.length===0)return;const n=t.device,{gl:r}=n,o=r.getParameter(36010),s=r.getParameter(36006),[a,l]=t.device.getDefaultCanvasContext().getDrawingBufferSize();let c=dc(e.top,$o);const d=dc(e.left,$o);i.flushing=!0;try{for(const u of i.queuedFramebuffers){const[h,p,g,y,P]=ky({framebuffer:u,targetWidth:a,targetHeight:l,topPx:c,leftPx:d,minimap:e.minimap});r.bindFramebuffer(36008,u.handle),r.bindFramebuffer(36009,null),r.blitFramebuffer(0,0,u.width,u.height,h,p,g,y,16384,9728),c+=P+$o}}finally{r.bindFramebuffer(36008,o),r.bindFramebuffer(36009,s),i.flushing=!1}}function ky(t){const{framebuffer:e,targetWidth:i,targetHeight:n,topPx:r,leftPx:o}=t,s=Math.max(Math.floor(i/4),1),a=Math.max(Math.floor(n/4),1),l=Math.min(s/e.width,a/e.height),c=Math.max(Math.floor(e.width*l),1),d=Math.max(Math.floor(e.height*l),1),u=o,h=Math.max(n-r-d,0),p=u+c,g=h+d;return[u,h,p,g,d]}function Ey(t){var e;return(e=t.userData)[On]||(e[On]={flushing:!1,queuedFramebuffers:[]}),t.userData[On]}function Iy(t){return"colorAttachments"in t}function Dy(t){const e=t.props.framebuffer;return!e||e.handle===null}function dc(t,e){if(!t)return e;const i=Number.parseInt(t,10);return Number.isFinite(i)?i:e}function ys(t,e,i){if(t===e)return!0;if(!i||!t||!e)return!1;if(Array.isArray(t)){if(!Array.isArray(e)||t.length!==e.length)return!1;for(let n=0;n<t.length;n++)if(!ys(t[n],e[n],i-1))return!1;return!0}if(Array.isArray(e))return!1;if(typeof t=="object"&&typeof e=="object"){const n=Object.keys(t),r=Object.keys(e);if(n.length!==r.length)return!1;for(const o of n)if(!e.hasOwnProperty(o)||!ys(t[o],e[o],i-1))return!1;return!0}return!1}class Xo{constructor(e){S(this,"bufferLayouts");this.bufferLayouts=e}getBufferLayout(e){return this.bufferLayouts.find(i=>i.name===e)||null}getAttributeNamesForBuffer(e){var i;return e.attributes?(i=e.attributes)==null?void 0:i.map(n=>n.attribute):[e.name]}mergeBufferLayouts(e,i){const n=[...e];for(const r of i){const o=n.findIndex(s=>s.name===r.name);o<0?n.push(r):n[o]=r}return n}getBufferIndex(e){const i=this.bufferLayouts.findIndex(n=>n.name===e);return i===-1&&D.warn(`BufferLayout: Missing buffer for "${e}".`)(),i}}function uc(t,e){let i=1/0;for(const n of t){const r=e[n];r!==void 0&&(i=Math.min(i,r))}return i}function Fy(t,e){const i=Object.fromEntries(t.attributes.map(r=>[r.name,r.location])),n=e.slice();return n.sort((r,o)=>{const s=r.attributes?r.attributes.map(d=>d.attribute):[r.name],a=o.attributes?o.attributes.map(d=>d.attribute):[o.name],l=uc(s,i),c=uc(a,i);return l-c}),n}function hc(t,e){if(!t||!e.some(n=>{var r;return(r=n.bindingLayout)==null?void 0:r.length}))return t;const i={...t,bindings:t.bindings.map(n=>({...n}))};"attributes"in(t||{})&&(i.attributes=(t==null?void 0:t.attributes)||[]);for(const n of e)for(const r of n.bindingLayout||[])for(const o of My(r.name)){const s=i.bindings.find(a=>a.name===o);(s==null?void 0:s.group)===0&&(s.group=r.group)}return i}function Ny(t){return!!(t.uniformTypes&&!Oy(t.uniformTypes))}function My(t){const e=new Set([t,`${t}Uniforms`]);return t.endsWith("Uniforms")||e.add(`${t}Sampler`),[...e]}function Oy(t){for(const e in t)return!1;return!0}function By(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Uy(t){return Array.isArray(t)?t.length===0||typeof t[0]=="number":!1}function zy(t){return By(t)||Uy(t)}function Ly(t){return zy(t)||typeof t=="number"||typeof t=="boolean"}function Wy(t,e={}){const i={bindings:{},uniforms:{}};return Object.keys(t).forEach(n=>{const r=t[n];Object.prototype.hasOwnProperty.call(e,n)||Ly(r)?i.uniforms[n]=r:i.bindings[n]=r}),i}class Vy{constructor(e,i){S(this,"options",{disableWarnings:!1});S(this,"modules");S(this,"moduleUniforms");S(this,"moduleBindings");Object.assign(this.options,i);const n=Gs(Object.values(e).filter(Hy));for(const r of n)e[r.name]=r;D.log(1,"Creating ShaderInputs with modules",Object.keys(e))(),this.modules=e,this.moduleUniforms={},this.moduleBindings={};for(const[r,o]of Object.entries(e))o&&(this._addModule(o),o.name&&r!==o.name&&!this.options.disableWarnings&&D.warn(`Module name: ${r} vs ${o.name}`)())}destroy(){}setProps(e){var i;for(const n of Object.keys(e)){const r=n,o=e[r]||{},s=this.modules[r];if(!s)this.options.disableWarnings||D.warn(`Module ${n} not found`)();else{const a=this.moduleUniforms[r],l=this.moduleBindings[r],c=((i=s.getUniforms)==null?void 0:i.call(s,o,a))||o,{uniforms:d,bindings:u}=Wy(c,s.uniformTypes);this.moduleUniforms[r]=fc(a,d,s.uniformTypes),this.moduleBindings[r]={...l,...u}}}}getModules(){return Object.values(this.modules)}getUniformValues(){return this.moduleUniforms}getBindingValues(){const e={};for(const i of Object.values(this.moduleBindings))Object.assign(e,i);return e}getDebugTable(){var i;const e={};for(const[n,r]of Object.entries(this.moduleUniforms))for(const[o,s]of Object.entries(r))e[`${n}.${o}`]={type:(i=this.modules[n].uniformTypes)==null?void 0:i[o],value:String(s)};return e}_addModule(e){const i=e.name;this.moduleUniforms[i]=fc({},e.defaultUniforms||{},e.uniformTypes),this.moduleBindings[i]={}}}function fc(t={},e={},i={}){const n={...t};for(const[r,o]of Object.entries(e))o!==void 0&&(n[r]=_s(t[r],o,i[r]));return n}function _s(t,e,i){if(!i||typeof i=="string")return Yi(e);if(Array.isArray(i)){if(Ts(e)||!Array.isArray(e))return Yi(e);const s=Array.isArray(t)&&!Ts(t)?[...t]:[],a=s.slice();for(let l=0;l<e.length;l++){const c=e[l];c!==void 0&&(a[l]=_s(s[l],c,i[0]))}return a}if(!bs(e))return Yi(e);const n=i,r=bs(t)?t:{},o={...r};for(const[s,a]of Object.entries(e))a!==void 0&&(o[s]=_s(r[s],a,n[s]));return o}function Yi(t){return ArrayBuffer.isView(t)?Array.prototype.slice.call(t):Array.isArray(t)?Ts(t)?t.slice():t.map(i=>i===void 0?void 0:Yi(i)):bs(t)?Object.fromEntries(Object.entries(t).map(([e,i])=>[e,i===void 0?void 0:Yi(i)])):t}function Ts(t){return ArrayBuffer.isView(t)||Array.isArray(t)&&(t.length===0||typeof t[0]=="number")}function bs(t){return!!t&&typeof t=="object"&&!Array.isArray(t)&&!ArrayBuffer.isView(t)}function Hy(t){return!!(t!=null&&t.dependencies)}const Cu={"+X":0,"-X":1,"+Y":2,"-Y":3,"+Z":4,"-Z":5};function Mi(t){return t?Array.isArray(t)?t[0]??null:t:null}function $y(t){const{dimension:e,data:i}=t;if(!i)return null;switch(e){case"1d":{const n=Mi(i);if(!n)return null;const{width:r}=Oi(n);return{width:r,height:1}}case"2d":{const n=Mi(i);return n?Oi(n):null}case"3d":case"2d-array":{if(!Array.isArray(i)||i.length===0)return null;const n=Mi(i[0]);return n?Oi(n):null}case"cube":{const n=Object.keys(i)[0]??null;if(!n)return null;const r=i[n],o=Mi(r);return o?Oi(o):null}case"cube-array":{if(!Array.isArray(i)||i.length===0)return null;const n=i[0],r=Object.keys(n)[0]??null;if(!r)return null;const o=Mi(n[r]);return o?Oi(o):null}default:return null}}function Oi(t){if(qs(t))return iu(t);if(typeof t=="object"&&"width"in t&&"height"in t)return{width:t.width,height:t.height};throw new Error("Unsupported mip-level data")}function Xy(t){return typeof t=="object"&&t!==null&&"data"in t&&"width"in t&&"height"in t}function Yy(t){return ArrayBuffer.isView(t)}function Au(t){const{textureFormat:e,format:i}=t;if(e&&i&&e!==i)throw new Error(`Conflicting texture formats "${e}" and "${i}" provided for the same mip level`);return e??i}function Ru(t){const e=Cu[t];if(e===void 0)throw new Error(`Invalid cube face: ${t}`);return e}function Ky(t,e){return 6*t+Ru(e)}function wu(t){throw new Error("setTexture1DData not supported in WebGL.")}function jy(t){return Array.isArray(t)?t:[t]}function Ti(t,e,i,n){const r=jy(e),o=t,s=[];for(let a=0;a<r.length;a++){const l=r[a];if(qs(l))s.push({type:"external-image",image:l,z:o,mipLevel:a});else if(Xy(l))s.push({type:"texture-data",data:l,textureFormat:Au(l),z:o,mipLevel:a});else if(Yy(l)&&i)s.push({type:"texture-data",data:{data:l,width:Math.max(1,i.width>>a),height:Math.max(1,i.height>>a),...n?{format:n}:{}},textureFormat:n,z:o,mipLevel:a});else throw new Error("Unsupported 2D mip-level payload")}return s}function ku(t){const e=[];for(let i=0;i<t.length;i++)e.push(...Ti(i,t[i]));return e}function Eu(t){const e=[];for(let i=0;i<t.length;i++)e.push(...Ti(i,t[i]));return e}function Iu(t){const e=[];for(const[i,n]of Object.entries(t)){const r=Ru(i);e.push(...Ti(r,n))}return e}function Du(t){const e=[];return t.forEach((i,n)=>{for(const[r,o]of Object.entries(i)){const s=Ky(n,r);e.push(...Ti(s,o))}}),e}const Er=class Er{constructor(e,i){S(this,"device");S(this,"id");S(this,"props");S(this,"_texture",null);S(this,"_sampler",null);S(this,"_view",null);S(this,"ready");S(this,"isReady",!1);S(this,"destroyed",!1);S(this,"resolveReady",()=>{});S(this,"rejectReady",()=>{});this.device=e;const n=ia("dynamic-texture"),r=i;this.props={...Er.defaultProps,id:n,...i,data:null},this.id=this.props.id,this.ready=new Promise((o,s)=>{this.resolveReady=o,this.rejectReady=s}),this.initAsync(r)}get texture(){if(!this._texture)throw new Error("Texture not initialized yet");return this._texture}get sampler(){if(!this._sampler)throw new Error("Sampler not initialized yet");return this._sampler}get view(){if(!this._view)throw new Error("View not initialized yet");return this._view}get[Symbol.toStringTag](){return"DynamicTexture"}toString(){var n,r;const e=((n=this._texture)==null?void 0:n.width)??this.props.width??"?",i=((r=this._texture)==null?void 0:r.height)??this.props.height??"?";return`DynamicTexture:"${this.id}":${e}x${i}px:(${this.isReady?"ready":"loading..."})`}async initAsync(e){try{const i=await this._loadAllData(e);this._checkNotDestroyed();const n=i.data?qy({...i,width:e.width,height:e.height,format:e.format}):[],r="format"in e&&e.format!==void 0,o="usage"in e&&e.usage!==void 0,a=(()=>{if(this.props.width&&this.props.height)return{width:this.props.width,height:this.props.height};const y=$y(i);return y||{width:this.props.width||1,height:this.props.height||1}})();if(!a||a.width<=0||a.height<=0)throw new Error(`${this} size could not be determined or was zero`);const l=Zy(this.device,n,a,{format:r?e.format:void 0}),c=l.format??this.props.format,d={...this.props,...a,format:c,mipLevels:1,data:void 0};this.device.isTextureFormatCompressed(c)&&!o&&(d.usage=O.SAMPLE|O.COPY_DST);const u=this.props.mipmaps&&!l.hasExplicitMipChain&&!this.device.isTextureFormatCompressed(c);if(this.device.type==="webgpu"&&u){const y=this.props.dimension==="3d"?O.SAMPLE|O.STORAGE|O.COPY_DST|O.COPY_SRC:O.SAMPLE|O.RENDER|O.COPY_DST|O.COPY_SRC;d.usage|=y}const h=this.device.getMipLevelCount(d.width,d.height),p=l.hasExplicitMipChain?l.mipLevels:this.props.mipLevels==="auto"?h:Math.max(1,Math.min(h,this.props.mipLevels??1)),g={...d,mipLevels:p};this._texture=this.device.createTexture(g),this._sampler=this.texture.sampler,this._view=this.texture.view,l.subresources.length&&this._setTextureSubresources(l.subresources),this.props.mipmaps&&!l.hasExplicitMipChain&&!u&&D.warn(`${this} skipping auto-generated mipmaps for compressed texture format`)(),u&&this.generateMipmaps(),this.isReady=!0,this.resolveReady(this.texture),D.info(0,`${this} created`)()}catch(i){const n=i instanceof Error?i:new Error(String(i));this.rejectReady(n)}}destroy(){this._texture&&(this._texture.destroy(),this._texture=null,this._sampler=null,this._view=null),this.destroyed=!0}generateMipmaps(){this.device.type==="webgl"?this.texture.generateMipmapsWebGL():this.device.type==="webgpu"?this.device.generateMipmapsWebGPU(this.texture):D.warn(`${this} mipmaps not supported on ${this.device.type}`)}setSampler(e={}){this._checkReady();const i=e instanceof nn?e:this.device.createSampler(e);this.texture.setSampler(i),this._sampler=i}async readBuffer(e={}){this.isReady||await this.ready;const i=e.width??this.texture.width,n=e.height??this.texture.height,r=e.depthOrArrayLayers??this.texture.depth,o=this.texture.computeMemoryLayout({width:i,height:n,depthOrArrayLayers:r}),s=this.device.createBuffer({byteLength:o.byteLength,usage:U.COPY_DST|U.MAP_READ});this.texture.readBuffer({...e,width:i,height:n,depthOrArrayLayers:r},s);const a=this.device.createFence();return await a.signaled,a.destroy(),s}async readAsync(e={}){this.isReady||await this.ready;const i=e.width??this.texture.width,n=e.height??this.texture.height,r=e.depthOrArrayLayers??this.texture.depth,o=this.texture.computeMemoryLayout({width:i,height:n,depthOrArrayLayers:r}),s=await this.readBuffer(e),a=await s.readAsync(0,o.byteLength);return s.destroy(),a.buffer}resize(e){if(this._checkReady(),e.width===this.texture.width&&e.height===this.texture.height)return!1;const i=this.texture;return this._texture=i.clone(e),this._sampler=this.texture.sampler,this._view=this.texture.view,i.destroy(),D.info(`${this} resized`),!0}getCubeFaceIndex(e){const i=Cu[e];if(i===void 0)throw new Error(`Invalid cube face: ${e}`);return i}getCubeArrayFaceIndex(e,i){return 6*e+this.getCubeFaceIndex(i)}setTexture1DData(e){if(this._checkReady(),this.texture.props.dimension!=="1d")throw new Error(`${this} is not 1d`);const i=wu();this._setTextureSubresources(i)}setTexture2DData(e,i=0){if(this._checkReady(),this.texture.props.dimension!=="2d")throw new Error(`${this} is not 2d`);const n=Ti(i,e);this._setTextureSubresources(n)}setTexture3DData(e){if(this.texture.props.dimension!=="3d")throw new Error(`${this} is not 3d`);const i=ku(e);this._setTextureSubresources(i)}setTextureArrayData(e){if(this.texture.props.dimension!=="2d-array")throw new Error(`${this} is not 2d-array`);const i=Eu(e);this._setTextureSubresources(i)}setTextureCubeData(e){if(this.texture.props.dimension!=="cube")throw new Error(`${this} is not cube`);const i=Iu(e);this._setTextureSubresources(i)}setTextureCubeArrayData(e){if(this.texture.props.dimension!=="cube-array")throw new Error(`${this} is not cube-array`);const i=Du(e);this._setTextureSubresources(i)}_setTextureSubresources(e){for(const i of e){const{z:n,mipLevel:r}=i;switch(i.type){case"external-image":const{image:o,flipY:s}=i;this.texture.copyExternalImage({image:o,z:n,mipLevel:r,flipY:s});break;case"texture-data":const{data:a,textureFormat:l}=i;if(l&&l!==this.texture.format)throw new Error(`${this} mip level ${r} uses format "${l}" but texture format is "${this.texture.format}"`);this.texture.writeData(a.data,{x:0,y:0,z:n,width:a.width,height:a.height,depthOrArrayLayers:1,mipLevel:r});break;default:throw new Error("Unsupported 2D mip-level payload")}}}async _loadAllData(e){const i=await Ps(e.data);return{dimension:e.dimension??"2d",data:i??null}}_checkNotDestroyed(){this.destroyed&&D.warn(`${this} already destroyed`)}_checkReady(){this.isReady||D.warn(`${this} Cannot perform this operation before ready`)}};S(Er,"defaultProps",{...O.defaultProps,dimension:"2d",data:null,mipmaps:!1});let ii=Er;function qy(t){if(!t.data)return[];const e=t.width&&t.height?{width:t.width,height:t.height}:void 0,i="format"in t?t.format:void 0;switch(t.dimension){case"1d":return wu();case"2d":return Ti(0,t.data,e,i);case"3d":return ku(t.data);case"2d-array":return Eu(t.data);case"cube":return Iu(t.data);case"cube-array":return Du(t.data);default:throw new Error(`Unhandled dimension ${t.dimension}`)}}function Zy(t,e,i,n){if(e.length===0)return{subresources:e,mipLevels:1,format:n.format,hasExplicitMipChain:!1};const r=new Map;for(const d of e){const u=r.get(d.z)??[];u.push(d),r.set(d.z,u)}const o=e.some(d=>d.mipLevel>0);let s=n.format,a=Number.POSITIVE_INFINITY;const l=[];for(const[d,u]of r){const h=[...u].sort((k,I)=>k.mipLevel-I.mipLevel),p=h[0];if(!p||p.mipLevel!==0)throw new Error(`DynamicTexture: slice ${d} is missing mip level 0`);const g=gc(t,p);if(g.width!==i.width||g.height!==i.height)throw new Error(`DynamicTexture: slice ${d} base level dimensions ${g.width}x${g.height} do not match expected ${i.width}x${i.height}`);const y=pc(p);if(y){if(s&&s!==y)throw new Error(`DynamicTexture: slice ${d} base level format "${y}" does not match texture format "${s}"`);s=y}const P=s&&t.isTextureFormatCompressed(s)?Gy(t,g.width,g.height,s):t.getMipLevelCount(g.width,g.height);let b=0;for(let k=0;k<h.length;k++){const I=h[k];if(!I||I.mipLevel!==k||k>=P)break;const x=gc(t,I),T=Math.max(1,g.width>>k),R=Math.max(1,g.height>>k);if(x.width!==T||x.height!==R)break;const w=pc(I);if(w&&(s||(s=w),w!==s))break;b++,l.push(I)}a=Math.min(a,b)}const c=Number.isFinite(a)?Math.max(1,a):1;return{subresources:l.filter(d=>d.mipLevel<c),mipLevels:c,format:s,hasExplicitMipChain:o}}function pc(t){if(t.type==="texture-data")return t.textureFormat??Au(t.data)}function gc(t,e){switch(e.type){case"external-image":return t.getExternalImageSize(e.image);case"texture-data":return{width:e.data.width,height:e.data.height};default:throw new Error("Unsupported texture subresource")}}function Gy(t,e,i,n){const{blockWidth:r=1,blockHeight:o=1}=t.getTextureFormatInfo(n);let s=1;for(let a=1;;a++){const l=Math.max(1,e>>a),c=Math.max(1,i>>a);if(l<r||c<o)break;s++}return s}async function Ps(t){if(t=await t,Array.isArray(t))return await Promise.all(t.map(Ps));if(t&&typeof t=="object"&&t.constructor===Object){const e=t,i=await Promise.all(Object.values(e).map(Ps)),n=Object.keys(e),r={};for(let o=0;o<n.length;o++)r[n[o]]=i[o];return r}return t}const Ct=2,Qy=1e4,mc="render pipeline initialization failed",Ir=class Ir{constructor(e,i){S(this,"device");S(this,"id");S(this,"source");S(this,"vs");S(this,"fs");S(this,"pipelineFactory");S(this,"shaderFactory");S(this,"userData",{});S(this,"parameters");S(this,"topology");S(this,"bufferLayout");S(this,"isInstanced");S(this,"instanceCount",0);S(this,"vertexCount");S(this,"indexBuffer",null);S(this,"bufferAttributes",{});S(this,"constantAttributes",{});S(this,"bindings",{});S(this,"vertexArray");S(this,"transformFeedback",null);S(this,"pipeline");S(this,"shaderInputs");S(this,"material",null);S(this,"_uniformStore");S(this,"_attributeInfos",{});S(this,"_gpuGeometry",null);S(this,"props");S(this,"_pipelineNeedsUpdate","newly created");S(this,"_needsRedraw","initializing");S(this,"_destroyed",!1);S(this,"_lastDrawTimestamp",-1);S(this,"_bindingTable",[]);S(this,"_lastLogTime",0);S(this,"_logOpen",!1);S(this,"_drawCount",0);var l,c,d,u;this.props={...Ir.defaultProps,...i},i=this.props,this.id=i.id||ia("model"),this.device=e,Object.assign(this.userData,i.userData),this.material=i.material||null;const n=Object.fromEntries(((l=this.props.modules)==null?void 0:l.map(h=>[h.name,h]))||[]),r=i.shaderInputs||new Vy(n,{disableWarnings:this.props.disableWarnings});this.setShaderInputs(r);const o=Jy(e),s=(((c=this.props.modules)==null?void 0:c.length)>0?this.props.modules:(d=this.shaderInputs)==null?void 0:d.getModules())||[];if(this.props.shaderLayout=hc(this.props.shaderLayout,s)||null,this.device.type==="webgpu"&&this.props.source){const{source:h,getUniforms:p,bindingTable:g}=this.props.shaderAssembler.assembleWGSLShader({platformInfo:o,...this.props,modules:s});this.source=h,this._getModuleUniforms=p,this._bindingTable=g;const y=(u=e.getShaderLayout)==null?void 0:u.call(e,this.source);this.props.shaderLayout=hc(this.props.shaderLayout||y||null,s)||null}else{const{vs:h,fs:p,getUniforms:g}=this.props.shaderAssembler.assembleGLSLShaderPair({platformInfo:o,...this.props,modules:s});this.vs=h,this.fs=p,this._getModuleUniforms=g,this._bindingTable=[]}this.vertexCount=this.props.vertexCount,this.instanceCount=this.props.instanceCount,this.topology=this.props.topology,this.bufferLayout=this.props.bufferLayout,this.parameters=this.props.parameters,i.geometry&&this.setGeometry(i.geometry),this.pipelineFactory=i.pipelineFactory||ps.getDefaultPipelineFactory(this.device),this.shaderFactory=i.shaderFactory||gs.getDefaultShaderFactory(this.device),this.pipeline=this._updatePipeline(),this.vertexArray=e.createVertexArray({shaderLayout:this.pipeline.shaderLayout,bufferLayout:this.pipeline.bufferLayout}),this._gpuGeometry&&this._setGeometryAttributes(this._gpuGeometry),"isInstanced"in i&&(this.isInstanced=i.isInstanced),i.instanceCount&&this.setInstanceCount(i.instanceCount),i.vertexCount&&this.setVertexCount(i.vertexCount),i.indexBuffer&&this.setIndexBuffer(i.indexBuffer),i.attributes&&this.setAttributes(i.attributes),i.constantAttributes&&this.setConstantAttributes(i.constantAttributes),i.bindings&&this.setBindings(i.bindings),i.transformFeedback&&(this.transformFeedback=i.transformFeedback)}get[Symbol.toStringTag](){return"Model"}toString(){return`Model(${this.id})`}destroy(){var e;this._destroyed||(this.pipelineFactory.release(this.pipeline),this.shaderFactory.release(this.pipeline.vs),this.pipeline.fs&&this.pipeline.fs!==this.pipeline.vs&&this.shaderFactory.release(this.pipeline.fs),this._uniformStore.destroy(),(e=this._gpuGeometry)==null||e.destroy(),this._destroyed=!0)}needsRedraw(){this._getBindingsUpdateTimestamp()>this._lastDrawTimestamp&&this.setNeedsRedraw("contents of bound textures or buffers updated");const e=this._needsRedraw;return this._needsRedraw=!1,e}setNeedsRedraw(e){this._needsRedraw||(this._needsRedraw=e)}getBindingDebugTable(){return this._bindingTable}predraw(){this.updateShaderInputs(),this.pipeline=this._updatePipeline()}draw(e){const i=this._areBindingsLoading();if(i)return D.info(Ct,`>>> DRAWING ABORTED ${this.id}: ${i} not loaded`)(),!1;try{e.pushDebugGroup(`${this}.predraw(${e})`),this.predraw()}finally{e.popDebugGroup()}let n,r=this.pipeline.isErrored;try{if(e.pushDebugGroup(`${this}.draw(${e})`),this._logDrawCallStart(),this.pipeline=this._updatePipeline(),r=this.pipeline.isErrored,r)D.info(Ct,`>>> DRAWING ABORTED ${this.id}: ${mc}`)(),n=!1;else{const o=this._getBindings(),s=this._getBindGroups(),{indexBuffer:a}=this.vertexArray,l=a?a.byteLength/(a.indexType==="uint32"?4:2):void 0;n=this.pipeline.draw({renderPass:e,vertexArray:this.vertexArray,isInstanced:this.isInstanced,vertexCount:this.vertexCount,instanceCount:this.instanceCount,indexCount:l,transformFeedback:this.transformFeedback||void 0,bindings:o,bindGroups:s,_bindGroupCacheKeys:this._getBindGroupCacheKeys(),uniforms:this.props.uniforms,parameters:this.parameters,topology:this.topology})}}finally{e.popDebugGroup(),this._logDrawCallEnd()}return this._logFramebuffer(e),n?(this._lastDrawTimestamp=this.device.timestamp,this._needsRedraw=!1):r?this._needsRedraw=mc:this._needsRedraw="waiting for resource initialization",n}setGeometry(e){var n;(n=this._gpuGeometry)==null||n.destroy();const i=e&&by(this.device,e);if(i){this.setTopology(i.topology||"triangle-list");const r=new Xo(this.bufferLayout);this.bufferLayout=r.mergeBufferLayouts(i.bufferLayout,this.bufferLayout),this.vertexArray&&this._setGeometryAttributes(i)}this._gpuGeometry=i}setTopology(e){e!==this.topology&&(this.topology=e,this._setPipelineNeedsUpdate("topology"))}setBufferLayout(e){const i=new Xo(this.bufferLayout);this.bufferLayout=this._gpuGeometry?i.mergeBufferLayouts(e,this._gpuGeometry.bufferLayout):e,this._setPipelineNeedsUpdate("bufferLayout"),this.pipeline=this._updatePipeline(),this.vertexArray=this.device.createVertexArray({shaderLayout:this.pipeline.shaderLayout,bufferLayout:this.pipeline.bufferLayout}),this._gpuGeometry&&this._setGeometryAttributes(this._gpuGeometry)}setParameters(e){ys(e,this.parameters,2)||(this.parameters=e,this._setPipelineNeedsUpdate("parameters"))}setInstanceCount(e){this.instanceCount=e,this.isInstanced===void 0&&e>0&&(this.isInstanced=!0),this.setNeedsRedraw("instanceCount")}setVertexCount(e){this.vertexCount=e,this.setNeedsRedraw("vertexCount")}setShaderInputs(e){var i;this.shaderInputs=e,this._uniformStore=new ee(this.device,this.shaderInputs.modules);for(const[n,r]of Object.entries(this.shaderInputs.modules))if(Ny(r)&&!((i=this.material)!=null&&i.ownsModule(n))){const o=this._uniformStore.getManagedUniformBuffer(n);this.bindings[`${n}Uniforms`]=o}this.setNeedsRedraw("shaderInputs")}setMaterial(e){this.material=e,this.setNeedsRedraw("material")}updateShaderInputs(){this._uniformStore.setUniforms(this.shaderInputs.getUniformValues()),this.setBindings(this._getNonMaterialBindings(this.shaderInputs.getBindingValues())),this.setNeedsRedraw("shaderInputs")}setBindings(e){Object.assign(this.bindings,e),this.setNeedsRedraw("bindings")}setTransformFeedback(e){this.transformFeedback=e,this.setNeedsRedraw("transformFeedback")}setIndexBuffer(e){this.vertexArray.setIndexBuffer(e),this.setNeedsRedraw("indexBuffer")}setAttributes(e,i){const n=(i==null?void 0:i.disableWarnings)??this.props.disableWarnings;e.indices&&D.warn(`Model:${this.id} setAttributes() - indexBuffer should be set using setIndexBuffer()`)(),this.bufferLayout=Fy(this.pipeline.shaderLayout,this.bufferLayout);const r=new Xo(this.bufferLayout);for(const[o,s]of Object.entries(e)){const a=r.getBufferLayout(o);if(!a){n||D.warn(`Model(${this.id}): Missing layout for buffer "${o}".`)();continue}const l=r.getAttributeNamesForBuffer(a);let c=!1;for(const d of l){const u=this._attributeInfos[d];if(u){const h=this.device.type==="webgpu"?r.getBufferIndex(u.bufferName):u.location;this.vertexArray.setBuffer(h,s),c=!0}}!c&&!n&&D.warn(`Model(${this.id}): Ignoring buffer "${s.id}" for unknown attribute "${o}"`)()}this.setNeedsRedraw("attributes")}setConstantAttributes(e,i){for(const[n,r]of Object.entries(e)){const o=this._attributeInfos[n];o?this.vertexArray.setConstantWebGL(o.location,r):((i==null?void 0:i.disableWarnings)??this.props.disableWarnings)||D.warn(`Model "${this.id}: Ignoring constant supplied for unknown attribute "${n}"`)()}this.setNeedsRedraw("constants")}_areBindingsLoading(){var e;for(const i of Object.values(this.bindings))if(i instanceof ii&&!i.isReady)return i.id;for(const i of Object.values(((e=this.material)==null?void 0:e.bindings)||{}))if(i instanceof ii&&!i.isReady)return i.id;return!1}_getBindings(){const e={};for(const[i,n]of Object.entries(this.bindings))n instanceof ii?n.isReady&&(e[i]=n.texture):e[i]=n;return e}_getBindGroups(){var n;const e=((n=this.pipeline)==null?void 0:n.shaderLayout)||this.props.shaderLayout||{bindings:[]},i=e.bindings.length?Bx(e,this._getBindings()):{0:this._getBindings()};if(!this.material)return i;for(const[r,o]of Object.entries(this.material.getBindingsByGroup())){const s=Number(r);i[s]={...i[s]||{},...o}}return i}_getBindGroupCacheKeys(){var i;const e=(i=this.material)==null?void 0:i.getBindGroupCacheKey(3);return e?{3:e}:{}}_getBindingsUpdateTimestamp(){var i;let e=0;for(const n of Object.values(this.bindings))n instanceof hs?e=Math.max(e,n.texture.updateTimestamp):n instanceof U||n instanceof O?e=Math.max(e,n.updateTimestamp):n instanceof ii?e=n.texture?Math.max(e,n.texture.updateTimestamp):1/0:n instanceof nn||(e=Math.max(e,n.buffer.updateTimestamp));return Math.max(e,((i=this.material)==null?void 0:i.getBindingsUpdateTimestamp())||0)}_setGeometryAttributes(e){const i={...e.attributes};for(const[n]of Object.entries(i))!this.pipeline.shaderLayout.attributes.find(r=>r.name===n)&&n!=="positions"&&delete i[n];this.vertexCount=e.vertexCount,this.setIndexBuffer(e.indices||null),this.setAttributes(e.attributes,{disableWarnings:!0}),this.setAttributes(i,{disableWarnings:this.props.disableWarnings}),this.setNeedsRedraw("geometry attributes")}_setPipelineNeedsUpdate(e){this._pipelineNeedsUpdate||(this._pipelineNeedsUpdate=e),this.setNeedsRedraw(e)}_updatePipeline(){if(this._pipelineNeedsUpdate){let e=null,i=null;this.pipeline&&(D.log(1,`Model ${this.id}: Recreating pipeline because "${this._pipelineNeedsUpdate}".`)(),e=this.pipeline.vs,i=this.pipeline.fs),this._pipelineNeedsUpdate=!1;const n=this.shaderFactory.createShader({id:`${this.id}-vertex`,stage:"vertex",source:this.source||this.vs,debugShaders:this.props.debugShaders});let r=null;this.source?r=n:this.fs&&(r=this.shaderFactory.createShader({id:`${this.id}-fragment`,stage:"fragment",source:this.source||this.fs,debugShaders:this.props.debugShaders})),this.pipeline=this.pipelineFactory.createRenderPipeline({...this.props,bindings:void 0,bufferLayout:this.bufferLayout,topology:this.topology,parameters:this.parameters,bindGroups:this._getBindGroups(),vs:n,fs:r}),this._attributeInfos=su(this.pipeline.shaderLayout,this.bufferLayout),e&&this.shaderFactory.release(e),i&&i!==e&&this.shaderFactory.release(i)}return this.pipeline}_logDrawCallStart(){const e=D.level>3?0:Qy;D.level<2||Date.now()-this._lastLogTime<e||(this._lastLogTime=Date.now(),this._logOpen=!0,D.group(Ct,`>>> DRAWING MODEL ${this.id}`,{collapsed:D.level<=2})())}_logDrawCallEnd(){if(this._logOpen){const e=Ay(this.pipeline.shaderLayout,this.id);D.table(Ct,e)();const i=this.shaderInputs.getDebugTable();D.table(Ct,i)();const n=this._getAttributeDebugTable();D.table(Ct,this._attributeInfos)(),D.table(Ct,n)(),D.groupEnd(Ct)(),this._logOpen=!1}}_logFramebuffer(e){const i=this.device.props.debugFramebuffers;if(this._drawCount++,!i)return;const n=e.props.framebuffer;Ry(e,n,{id:(n==null?void 0:n.id)||`${this.id}-framebuffer`,minimap:!0})}_getAttributeDebugTable(){const e={};for(const[i,n]of Object.entries(this._attributeInfos)){const r=this.vertexArray.attributes[n.location];e[n.location]={name:i,type:n.shaderType,values:r?this._getBufferOrConstantValues(r,n.bufferDataType):"null"}}if(this.vertexArray.indexBuffer){const{indexBuffer:i}=this.vertexArray,n=i.indexType==="uint32"?new Uint32Array(i.debugData):new Uint16Array(i.debugData);e.indices={name:"indices",type:i.indexType,values:n.toString()}}return e}_getBufferOrConstantValues(e,i){const n=Xi.getTypedArrayConstructor(i);return(e instanceof U?new n(e.debugData):e).toString()}_getNonMaterialBindings(e){if(!this.material)return e;const i={};for(const[n,r]of Object.entries(e))this.material.ownsBinding(n)||(i[n]=r);return i}};S(Ir,"defaultProps",{...Wt.defaultProps,source:void 0,vs:null,fs:null,id:"unnamed",handle:void 0,userData:{},defines:{},modules:[],geometry:null,indexBuffer:null,attributes:{},constantAttributes:{},bindings:{},uniforms:{},varyings:[],isInstanced:void 0,instanceCount:0,vertexCount:0,shaderInputs:void 0,material:void 0,pipelineFactory:void 0,shaderFactory:void 0,transformFeedback:void 0,shaderAssembler:vs.getDefaultShaderAssembler(),debugShaders:void 0,disableWarnings:void 0});let Z=Ir;function Jy(t){return{type:t.type,shaderLanguage:t.info.shadingLanguage,shaderLanguageVersion:t.info.shadingLanguageVersion,gpu:t.info.gpu,features:t.features}}function tr(t,e){return t==null||e==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function e_(t,e){return t==null||e==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function Fu(t){let e,i,n;t.length!==2?(e=tr,i=(a,l)=>tr(t(a),l),n=(a,l)=>t(a)-l):(e=t===tr||t===e_?t:t_,i=t,n=t);function r(a,l,c=0,d=a.length){if(c<d){if(e(l,l)!==0)return d;do{const u=c+d>>>1;i(a[u],l)<0?c=u+1:d=u}while(c<d)}return c}function o(a,l,c=0,d=a.length){if(c<d){if(e(l,l)!==0)return d;do{const u=c+d>>>1;i(a[u],l)<=0?c=u+1:d=u}while(c<d)}return c}function s(a,l,c=0,d=a.length){const u=r(a,l,c,d-1);return u>c&&n(a[u-1],l)>-n(a[u],l)?u-1:u}return{left:r,center:s,right:o}}function t_(){return 0}function i_(t){return t===null?NaN:+t}const n_=Fu(tr),r_=n_.right;Fu(i_).center;const o_=Math.sqrt(50),s_=Math.sqrt(10),a_=Math.sqrt(2);function Sr(t,e,i){const n=(e-t)/Math.max(0,i),r=Math.floor(Math.log10(n)),o=n/Math.pow(10,r),s=o>=o_?10:o>=s_?5:o>=a_?2:1;let a,l,c;return r<0?(c=Math.pow(10,-r)/s,a=Math.round(t*c),l=Math.round(e*c),a/c<t&&++a,l/c>e&&--l,c=-c):(c=Math.pow(10,r)*s,a=Math.round(t/c),l=Math.round(e/c),a*c<t&&++a,l*c>e&&--l),l<a&&.5<=i&&i<2?Sr(t,e,i*2):[a,l,c]}function l_(t,e,i){if(e=+e,t=+t,i=+i,!(i>0))return[];if(t===e)return[t];const n=e<t,[r,o,s]=n?Sr(e,t,i):Sr(t,e,i);if(!(o>=r))return[];const a=o-r+1,l=new Array(a);if(n)if(s<0)for(let c=0;c<a;++c)l[c]=(o-c)/-s;else for(let c=0;c<a;++c)l[c]=(o-c)*s;else if(s<0)for(let c=0;c<a;++c)l[c]=(r+c)/-s;else for(let c=0;c<a;++c)l[c]=(r+c)*s;return l}function Cs(t,e,i){return e=+e,t=+t,i=+i,Sr(t,e,i)[2]}function c_(t,e,i){e=+e,t=+t,i=+i;const n=e<t,r=n?Cs(e,t,i):Cs(t,e,i);return(n?-1:1)*(r<0?1/-r:r)}function d_(t,e,i){t=+t,e=+e,i=(r=arguments.length)<2?(e=t,t=0,1):r<3?1:+i;for(var n=-1,r=Math.max(0,Math.ceil((e-t)/i))|0,o=new Array(r);++n<r;)o[n]=t+n*i;return o}function u_(t){return Math.abs(t=Math.round(t))>=1e21?t.toLocaleString("en").replace(/,/g,""):t.toString(10)}function xr(t,e){if(!isFinite(t)||t===0)return null;var i=(t=e?t.toExponential(e-1):t.toExponential()).indexOf("e"),n=t.slice(0,i);return[n.length>1?n[0]+n.slice(2):n,+t.slice(i+1)]}function xi(t){return t=xr(Math.abs(t)),t?t[1]:NaN}function h_(t,e){return function(i,n){for(var r=i.length,o=[],s=0,a=t[0],l=0;r>0&&a>0&&(l+a+1>n&&(a=Math.max(1,n-l)),o.push(i.substring(r-=a,r+a)),!((l+=a+1)>n));)a=t[s=(s+1)%t.length];return o.reverse().join(e)}}function f_(t){return function(e){return e.replace(/[0-9]/g,function(i){return t[+i]})}}var p_=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function vr(t){if(!(e=p_.exec(t)))throw new Error("invalid format: "+t);var e;return new na({fill:e[1],align:e[2],sign:e[3],symbol:e[4],zero:e[5],width:e[6],comma:e[7],precision:e[8]&&e[8].slice(1),trim:e[9],type:e[10]})}vr.prototype=na.prototype;function na(t){this.fill=t.fill===void 0?" ":t.fill+"",this.align=t.align===void 0?">":t.align+"",this.sign=t.sign===void 0?"-":t.sign+"",this.symbol=t.symbol===void 0?"":t.symbol+"",this.zero=!!t.zero,this.width=t.width===void 0?void 0:+t.width,this.comma=!!t.comma,this.precision=t.precision===void 0?void 0:+t.precision,this.trim=!!t.trim,this.type=t.type===void 0?"":t.type+""}na.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?"0":"")+(this.width===void 0?"":Math.max(1,this.width|0))+(this.comma?",":"")+(this.precision===void 0?"":"."+Math.max(0,this.precision|0))+(this.trim?"~":"")+this.type};function g_(t){e:for(var e=t.length,i=1,n=-1,r;i<e;++i)switch(t[i]){case".":n=r=i;break;case"0":n===0&&(n=i),r=i;break;default:if(!+t[i])break e;n>0&&(n=0);break}return n>0?t.slice(0,n)+t.slice(r+1):t}var yr;function m_(t,e){var i=xr(t,e);if(!i)return yr=void 0,t.toPrecision(e);var n=i[0],r=i[1],o=r-(yr=Math.max(-8,Math.min(8,Math.floor(r/3)))*3)+1,s=n.length;return o===s?n:o>s?n+new Array(o-s+1).join("0"):o>0?n.slice(0,o)+"."+n.slice(o):"0."+new Array(1-o).join("0")+xr(t,Math.max(0,e+o-1))[0]}function Sc(t,e){var i=xr(t,e);if(!i)return t+"";var n=i[0],r=i[1];return r<0?"0."+new Array(-r).join("0")+n:n.length>r+1?n.slice(0,r+1)+"."+n.slice(r+1):n+new Array(r-n.length+2).join("0")}var xc={"%":(t,e)=>(t*100).toFixed(e),b:t=>Math.round(t).toString(2),c:t=>t+"",d:u_,e:(t,e)=>t.toExponential(e),f:(t,e)=>t.toFixed(e),g:(t,e)=>t.toPrecision(e),o:t=>Math.round(t).toString(8),p:(t,e)=>Sc(t*100,e),r:Sc,s:m_,X:t=>Math.round(t).toString(16).toUpperCase(),x:t=>Math.round(t).toString(16)};function vc(t){return t}var yc=Array.prototype.map,_c=["y","z","a","f","p","n","µ","m","","k","M","G","T","P","E","Z","Y"];function S_(t){var e=t.grouping===void 0||t.thousands===void 0?vc:h_(yc.call(t.grouping,Number),t.thousands+""),i=t.currency===void 0?"":t.currency[0]+"",n=t.currency===void 0?"":t.currency[1]+"",r=t.decimal===void 0?".":t.decimal+"",o=t.numerals===void 0?vc:f_(yc.call(t.numerals,String)),s=t.percent===void 0?"%":t.percent+"",a=t.minus===void 0?"−":t.minus+"",l=t.nan===void 0?"NaN":t.nan+"";function c(u,h){u=vr(u);var p=u.fill,g=u.align,y=u.sign,P=u.symbol,b=u.zero,k=u.width,I=u.comma,x=u.precision,T=u.trim,R=u.type;R==="n"?(I=!0,R="g"):xc[R]||(x===void 0&&(x=12),T=!0,R="g"),(b||p==="0"&&g==="=")&&(b=!0,p="0",g="=");var w=(h&&h.prefix!==void 0?h.prefix:"")+(P==="$"?i:P==="#"&&/[boxX]/.test(R)?"0"+R.toLowerCase():""),F=(P==="$"?n:/[%p]/.test(R)?s:"")+(h&&h.suffix!==void 0?h.suffix:""),L=xc[R],Y=/[defgprs%]/.test(R);x=x===void 0?6:/[gprs]/.test(R)?Math.max(1,Math.min(21,x)):Math.max(0,Math.min(20,x));function K(z){var j=w,v=F,N,A,M;if(R==="c")v=L(z)+v,z="";else{z=+z;var H=z<0||1/z<0;if(z=isNaN(z)?l:L(Math.abs(z),x),T&&(z=g_(z)),H&&+z==0&&y!=="+"&&(H=!1),j=(H?y==="("?y:a:y==="-"||y==="("?"":y)+j,v=(R==="s"&&!isNaN(z)&&yr!==void 0?_c[8+yr/3]:"")+v+(H&&y==="("?")":""),Y){for(N=-1,A=z.length;++N<A;)if(M=z.charCodeAt(N),48>M||M>57){v=(M===46?r+z.slice(N+1):z.slice(N))+v,z=z.slice(0,N);break}}}I&&!b&&(z=e(z,1/0));var $=j.length+z.length+v.length,W=$<k?new Array(k-$+1).join(p):"";switch(I&&b&&(z=e(W+z,W.length?k-v.length:1/0),W=""),g){case"<":z=j+z+v+W;break;case"=":z=j+W+z+v;break;case"^":z=W.slice(0,$=W.length>>1)+j+z+v+W.slice($);break;default:z=W+j+z+v;break}return o(z)}return K.toString=function(){return u+""},K}function d(u,h){var p=Math.max(-8,Math.min(8,Math.floor(xi(h)/3)))*3,g=Math.pow(10,-p),y=c((u=vr(u),u.type="f",u),{suffix:_c[8+p/3]});return function(P){return y(g*P)}}return{format:c,formatPrefix:d}}var Bn,Nu,Mu;x_({thousands:",",grouping:[3],currency:["$",""]});function x_(t){return Bn=S_(t),Nu=Bn.format,Mu=Bn.formatPrefix,Bn}function v_(t){return Math.max(0,-xi(Math.abs(t)))}function y_(t,e){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(xi(e)/3)))*3-xi(Math.abs(t)))}function __(t,e){return t=Math.abs(t),e=Math.abs(e)-t,Math.max(0,xi(e)-xi(t))+1}function T_(t,e){switch(arguments.length){case 0:break;case 1:this.range(t);break;default:this.range(e).domain(t);break}return this}function b_(t){return function(){return t}}function P_(t){return+t}var Tc=[0,1];function Rt(t){return t}function As(t,e){return(e-=t=+t)?function(i){return(i-t)/e}:b_(isNaN(e)?NaN:.5)}function C_(t,e){var i;return t>e&&(i=t,t=e,e=i),function(n){return Math.max(t,Math.min(e,n))}}function A_(t,e,i){var n=t[0],r=t[1],o=e[0],s=e[1];return r<n?(n=As(r,n),o=i(s,o)):(n=As(n,r),o=i(o,s)),function(a){return o(n(a))}}function R_(t,e,i){var n=Math.min(t.length,e.length)-1,r=new Array(n),o=new Array(n),s=-1;for(t[n]<t[0]&&(t=t.slice().reverse(),e=e.slice().reverse());++s<n;)r[s]=As(t[s],t[s+1]),o[s]=i(e[s],e[s+1]);return function(a){var l=r_(t,a,1,n)-1;return o[l](r[l](a))}}function w_(t,e){return e.domain(t.domain()).range(t.range()).interpolate(t.interpolate()).clamp(t.clamp()).unknown(t.unknown())}function k_(){var t=Tc,e=Tc,i=zs,n,r,o,s=Rt,a,l,c;function d(){var h=Math.min(t.length,e.length);return s!==Rt&&(s=C_(t[0],t[h-1])),a=h>2?R_:A_,l=c=null,u}function u(h){return h==null||isNaN(h=+h)?o:(l||(l=a(t.map(n),e,i)))(n(s(h)))}return u.invert=function(h){return s(r((c||(c=a(e,t.map(n),je)))(h)))},u.domain=function(h){return arguments.length?(t=Array.from(h,P_),d()):t.slice()},u.range=function(h){return arguments.length?(e=Array.from(h),d()):e.slice()},u.rangeRound=function(h){return e=Array.from(h),i=lg,d()},u.clamp=function(h){return arguments.length?(s=h?!0:Rt,d()):s!==Rt},u.interpolate=function(h){return arguments.length?(i=h,d()):i},u.unknown=function(h){return arguments.length?(o=h,u):o},function(h,p){return n=h,r=p,d()}}function E_(t,e,i,n){var r=c_(t,e,i),o;switch(n=vr(n??",f"),n.type){case"s":{var s=Math.max(Math.abs(t),Math.abs(e));return n.precision==null&&!isNaN(o=y_(r,s))&&(n.precision=o),Mu(n,s)}case"":case"e":case"g":case"p":case"r":{n.precision==null&&!isNaN(o=__(r,Math.max(Math.abs(t),Math.abs(e))))&&(n.precision=o-(n.type==="e"));break}case"f":case"%":{n.precision==null&&!isNaN(o=v_(r))&&(n.precision=o-(n.type==="%")*2);break}}return Nu(n)}function I_(t){var e=t.domain;return t.ticks=function(i){var n=e();return l_(n[0],n[n.length-1],i??10)},t.tickFormat=function(i,n){var r=e();return E_(r[0],r[r.length-1],i??10,n)},t.nice=function(i){i==null&&(i=10);var n=e(),r=0,o=n.length-1,s=n[r],a=n[o],l,c,d=10;for(a<s&&(c=s,s=a,a=c,c=r,r=o,o=c);d-- >0;){if(c=Cs(s,a,i),c===l)return n[r]=s,n[o]=a,e(n);if(c>0)s=Math.floor(s/c)*c,a=Math.ceil(a/c)*c;else if(c<0)s=Math.ceil(s*c)/c,a=Math.floor(a*c)/c;else break;l=c}return t},t}function bc(t){return function(e){return e<0?-Math.pow(-e,t):Math.pow(e,t)}}function D_(t){return t<0?-Math.sqrt(-t):Math.sqrt(t)}function F_(t){return t<0?-t*t:t*t}function N_(t){var e=t(Rt,Rt),i=1;function n(){return i===1?t(Rt,Rt):i===.5?t(D_,F_):t(bc(i),bc(1/i))}return e.exponent=function(r){return arguments.length?(i=+r,n()):i},I_(e)}function Ou(){var t=N_(k_());return t.copy=function(){return w_(t,Ou()).exponent(t.exponent())},T_.apply(t,arguments),t}var ni;(function(t){t[t.DEPTH_BUFFER_BIT=256]="DEPTH_BUFFER_BIT",t[t.STENCIL_BUFFER_BIT=1024]="STENCIL_BUFFER_BIT",t[t.COLOR_BUFFER_BIT=16384]="COLOR_BUFFER_BIT",t[t.POINTS=0]="POINTS",t[t.LINES=1]="LINES",t[t.LINE_LOOP=2]="LINE_LOOP",t[t.LINE_STRIP=3]="LINE_STRIP",t[t.TRIANGLES=4]="TRIANGLES",t[t.TRIANGLE_STRIP=5]="TRIANGLE_STRIP",t[t.TRIANGLE_FAN=6]="TRIANGLE_FAN",t[t.ZERO=0]="ZERO",t[t.ONE=1]="ONE",t[t.SRC_COLOR=768]="SRC_COLOR",t[t.ONE_MINUS_SRC_COLOR=769]="ONE_MINUS_SRC_COLOR",t[t.SRC_ALPHA=770]="SRC_ALPHA",t[t.ONE_MINUS_SRC_ALPHA=771]="ONE_MINUS_SRC_ALPHA",t[t.DST_ALPHA=772]="DST_ALPHA",t[t.ONE_MINUS_DST_ALPHA=773]="ONE_MINUS_DST_ALPHA",t[t.DST_COLOR=774]="DST_COLOR",t[t.ONE_MINUS_DST_COLOR=775]="ONE_MINUS_DST_COLOR",t[t.SRC_ALPHA_SATURATE=776]="SRC_ALPHA_SATURATE",t[t.CONSTANT_COLOR=32769]="CONSTANT_COLOR",t[t.ONE_MINUS_CONSTANT_COLOR=32770]="ONE_MINUS_CONSTANT_COLOR",t[t.CONSTANT_ALPHA=32771]="CONSTANT_ALPHA",t[t.ONE_MINUS_CONSTANT_ALPHA=32772]="ONE_MINUS_CONSTANT_ALPHA",t[t.FUNC_ADD=32774]="FUNC_ADD",t[t.FUNC_SUBTRACT=32778]="FUNC_SUBTRACT",t[t.FUNC_REVERSE_SUBTRACT=32779]="FUNC_REVERSE_SUBTRACT",t[t.BLEND_EQUATION=32777]="BLEND_EQUATION",t[t.BLEND_EQUATION_RGB=32777]="BLEND_EQUATION_RGB",t[t.BLEND_EQUATION_ALPHA=34877]="BLEND_EQUATION_ALPHA",t[t.BLEND_DST_RGB=32968]="BLEND_DST_RGB",t[t.BLEND_SRC_RGB=32969]="BLEND_SRC_RGB",t[t.BLEND_DST_ALPHA=32970]="BLEND_DST_ALPHA",t[t.BLEND_SRC_ALPHA=32971]="BLEND_SRC_ALPHA",t[t.BLEND_COLOR=32773]="BLEND_COLOR",t[t.ARRAY_BUFFER_BINDING=34964]="ARRAY_BUFFER_BINDING",t[t.ELEMENT_ARRAY_BUFFER_BINDING=34965]="ELEMENT_ARRAY_BUFFER_BINDING",t[t.LINE_WIDTH=2849]="LINE_WIDTH",t[t.ALIASED_POINT_SIZE_RANGE=33901]="ALIASED_POINT_SIZE_RANGE",t[t.ALIASED_LINE_WIDTH_RANGE=33902]="ALIASED_LINE_WIDTH_RANGE",t[t.CULL_FACE_MODE=2885]="CULL_FACE_MODE",t[t.FRONT_FACE=2886]="FRONT_FACE",t[t.DEPTH_RANGE=2928]="DEPTH_RANGE",t[t.DEPTH_WRITEMASK=2930]="DEPTH_WRITEMASK",t[t.DEPTH_CLEAR_VALUE=2931]="DEPTH_CLEAR_VALUE",t[t.DEPTH_FUNC=2932]="DEPTH_FUNC",t[t.STENCIL_CLEAR_VALUE=2961]="STENCIL_CLEAR_VALUE",t[t.STENCIL_FUNC=2962]="STENCIL_FUNC",t[t.STENCIL_FAIL=2964]="STENCIL_FAIL",t[t.STENCIL_PASS_DEPTH_FAIL=2965]="STENCIL_PASS_DEPTH_FAIL",t[t.STENCIL_PASS_DEPTH_PASS=2966]="STENCIL_PASS_DEPTH_PASS",t[t.STENCIL_REF=2967]="STENCIL_REF",t[t.STENCIL_VALUE_MASK=2963]="STENCIL_VALUE_MASK",t[t.STENCIL_WRITEMASK=2968]="STENCIL_WRITEMASK",t[t.STENCIL_BACK_FUNC=34816]="STENCIL_BACK_FUNC",t[t.STENCIL_BACK_FAIL=34817]="STENCIL_BACK_FAIL",t[t.STENCIL_BACK_PASS_DEPTH_FAIL=34818]="STENCIL_BACK_PASS_DEPTH_FAIL",t[t.STENCIL_BACK_PASS_DEPTH_PASS=34819]="STENCIL_BACK_PASS_DEPTH_PASS",t[t.STENCIL_BACK_REF=36003]="STENCIL_BACK_REF",t[t.STENCIL_BACK_VALUE_MASK=36004]="STENCIL_BACK_VALUE_MASK",t[t.STENCIL_BACK_WRITEMASK=36005]="STENCIL_BACK_WRITEMASK",t[t.VIEWPORT=2978]="VIEWPORT",t[t.SCISSOR_BOX=3088]="SCISSOR_BOX",t[t.COLOR_CLEAR_VALUE=3106]="COLOR_CLEAR_VALUE",t[t.COLOR_WRITEMASK=3107]="COLOR_WRITEMASK",t[t.UNPACK_ALIGNMENT=3317]="UNPACK_ALIGNMENT",t[t.PACK_ALIGNMENT=3333]="PACK_ALIGNMENT",t[t.MAX_TEXTURE_SIZE=3379]="MAX_TEXTURE_SIZE",t[t.MAX_VIEWPORT_DIMS=3386]="MAX_VIEWPORT_DIMS",t[t.SUBPIXEL_BITS=3408]="SUBPIXEL_BITS",t[t.RED_BITS=3410]="RED_BITS",t[t.GREEN_BITS=3411]="GREEN_BITS",t[t.BLUE_BITS=3412]="BLUE_BITS",t[t.ALPHA_BITS=3413]="ALPHA_BITS",t[t.DEPTH_BITS=3414]="DEPTH_BITS",t[t.STENCIL_BITS=3415]="STENCIL_BITS",t[t.POLYGON_OFFSET_UNITS=10752]="POLYGON_OFFSET_UNITS",t[t.POLYGON_OFFSET_FACTOR=32824]="POLYGON_OFFSET_FACTOR",t[t.TEXTURE_BINDING_2D=32873]="TEXTURE_BINDING_2D",t[t.SAMPLE_BUFFERS=32936]="SAMPLE_BUFFERS",t[t.SAMPLES=32937]="SAMPLES",t[t.SAMPLE_COVERAGE_VALUE=32938]="SAMPLE_COVERAGE_VALUE",t[t.SAMPLE_COVERAGE_INVERT=32939]="SAMPLE_COVERAGE_INVERT",t[t.COMPRESSED_TEXTURE_FORMATS=34467]="COMPRESSED_TEXTURE_FORMATS",t[t.VENDOR=7936]="VENDOR",t[t.RENDERER=7937]="RENDERER",t[t.VERSION=7938]="VERSION",t[t.IMPLEMENTATION_COLOR_READ_TYPE=35738]="IMPLEMENTATION_COLOR_READ_TYPE",t[t.IMPLEMENTATION_COLOR_READ_FORMAT=35739]="IMPLEMENTATION_COLOR_READ_FORMAT",t[t.BROWSER_DEFAULT_WEBGL=37444]="BROWSER_DEFAULT_WEBGL",t[t.STATIC_DRAW=35044]="STATIC_DRAW",t[t.STREAM_DRAW=35040]="STREAM_DRAW",t[t.DYNAMIC_DRAW=35048]="DYNAMIC_DRAW",t[t.ARRAY_BUFFER=34962]="ARRAY_BUFFER",t[t.ELEMENT_ARRAY_BUFFER=34963]="ELEMENT_ARRAY_BUFFER",t[t.BUFFER_SIZE=34660]="BUFFER_SIZE",t[t.BUFFER_USAGE=34661]="BUFFER_USAGE",t[t.CURRENT_VERTEX_ATTRIB=34342]="CURRENT_VERTEX_ATTRIB",t[t.VERTEX_ATTRIB_ARRAY_ENABLED=34338]="VERTEX_ATTRIB_ARRAY_ENABLED",t[t.VERTEX_ATTRIB_ARRAY_SIZE=34339]="VERTEX_ATTRIB_ARRAY_SIZE",t[t.VERTEX_ATTRIB_ARRAY_STRIDE=34340]="VERTEX_ATTRIB_ARRAY_STRIDE",t[t.VERTEX_ATTRIB_ARRAY_TYPE=34341]="VERTEX_ATTRIB_ARRAY_TYPE",t[t.VERTEX_ATTRIB_ARRAY_NORMALIZED=34922]="VERTEX_ATTRIB_ARRAY_NORMALIZED",t[t.VERTEX_ATTRIB_ARRAY_POINTER=34373]="VERTEX_ATTRIB_ARRAY_POINTER",t[t.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING=34975]="VERTEX_ATTRIB_ARRAY_BUFFER_BINDING",t[t.CULL_FACE=2884]="CULL_FACE",t[t.FRONT=1028]="FRONT",t[t.BACK=1029]="BACK",t[t.FRONT_AND_BACK=1032]="FRONT_AND_BACK",t[t.BLEND=3042]="BLEND",t[t.DEPTH_TEST=2929]="DEPTH_TEST",t[t.DITHER=3024]="DITHER",t[t.POLYGON_OFFSET_FILL=32823]="POLYGON_OFFSET_FILL",t[t.SAMPLE_ALPHA_TO_COVERAGE=32926]="SAMPLE_ALPHA_TO_COVERAGE",t[t.SAMPLE_COVERAGE=32928]="SAMPLE_COVERAGE",t[t.SCISSOR_TEST=3089]="SCISSOR_TEST",t[t.STENCIL_TEST=2960]="STENCIL_TEST",t[t.NO_ERROR=0]="NO_ERROR",t[t.INVALID_ENUM=1280]="INVALID_ENUM",t[t.INVALID_VALUE=1281]="INVALID_VALUE",t[t.INVALID_OPERATION=1282]="INVALID_OPERATION",t[t.OUT_OF_MEMORY=1285]="OUT_OF_MEMORY",t[t.CONTEXT_LOST_WEBGL=37442]="CONTEXT_LOST_WEBGL",t[t.CW=2304]="CW",t[t.CCW=2305]="CCW",t[t.DONT_CARE=4352]="DONT_CARE",t[t.FASTEST=4353]="FASTEST",t[t.NICEST=4354]="NICEST",t[t.GENERATE_MIPMAP_HINT=33170]="GENERATE_MIPMAP_HINT",t[t.BYTE=5120]="BYTE",t[t.UNSIGNED_BYTE=5121]="UNSIGNED_BYTE",t[t.SHORT=5122]="SHORT",t[t.UNSIGNED_SHORT=5123]="UNSIGNED_SHORT",t[t.INT=5124]="INT",t[t.UNSIGNED_INT=5125]="UNSIGNED_INT",t[t.FLOAT=5126]="FLOAT",t[t.DOUBLE=5130]="DOUBLE",t[t.DEPTH_COMPONENT=6402]="DEPTH_COMPONENT",t[t.ALPHA=6406]="ALPHA",t[t.RGB=6407]="RGB",t[t.RGBA=6408]="RGBA",t[t.LUMINANCE=6409]="LUMINANCE",t[t.LUMINANCE_ALPHA=6410]="LUMINANCE_ALPHA",t[t.UNSIGNED_SHORT_4_4_4_4=32819]="UNSIGNED_SHORT_4_4_4_4",t[t.UNSIGNED_SHORT_5_5_5_1=32820]="UNSIGNED_SHORT_5_5_5_1",t[t.UNSIGNED_SHORT_5_6_5=33635]="UNSIGNED_SHORT_5_6_5",t[t.FRAGMENT_SHADER=35632]="FRAGMENT_SHADER",t[t.VERTEX_SHADER=35633]="VERTEX_SHADER",t[t.COMPILE_STATUS=35713]="COMPILE_STATUS",t[t.DELETE_STATUS=35712]="DELETE_STATUS",t[t.LINK_STATUS=35714]="LINK_STATUS",t[t.VALIDATE_STATUS=35715]="VALIDATE_STATUS",t[t.ATTACHED_SHADERS=35717]="ATTACHED_SHADERS",t[t.ACTIVE_ATTRIBUTES=35721]="ACTIVE_ATTRIBUTES",t[t.ACTIVE_UNIFORMS=35718]="ACTIVE_UNIFORMS",t[t.MAX_VERTEX_ATTRIBS=34921]="MAX_VERTEX_ATTRIBS",t[t.MAX_VERTEX_UNIFORM_VECTORS=36347]="MAX_VERTEX_UNIFORM_VECTORS",t[t.MAX_VARYING_VECTORS=36348]="MAX_VARYING_VECTORS",t[t.MAX_COMBINED_TEXTURE_IMAGE_UNITS=35661]="MAX_COMBINED_TEXTURE_IMAGE_UNITS",t[t.MAX_VERTEX_TEXTURE_IMAGE_UNITS=35660]="MAX_VERTEX_TEXTURE_IMAGE_UNITS",t[t.MAX_TEXTURE_IMAGE_UNITS=34930]="MAX_TEXTURE_IMAGE_UNITS",t[t.MAX_FRAGMENT_UNIFORM_VECTORS=36349]="MAX_FRAGMENT_UNIFORM_VECTORS",t[t.SHADER_TYPE=35663]="SHADER_TYPE",t[t.SHADING_LANGUAGE_VERSION=35724]="SHADING_LANGUAGE_VERSION",t[t.CURRENT_PROGRAM=35725]="CURRENT_PROGRAM",t[t.NEVER=512]="NEVER",t[t.LESS=513]="LESS",t[t.EQUAL=514]="EQUAL",t[t.LEQUAL=515]="LEQUAL",t[t.GREATER=516]="GREATER",t[t.NOTEQUAL=517]="NOTEQUAL",t[t.GEQUAL=518]="GEQUAL",t[t.ALWAYS=519]="ALWAYS",t[t.KEEP=7680]="KEEP",t[t.REPLACE=7681]="REPLACE",t[t.INCR=7682]="INCR",t[t.DECR=7683]="DECR",t[t.INVERT=5386]="INVERT",t[t.INCR_WRAP=34055]="INCR_WRAP",t[t.DECR_WRAP=34056]="DECR_WRAP",t[t.NEAREST=9728]="NEAREST",t[t.LINEAR=9729]="LINEAR",t[t.NEAREST_MIPMAP_NEAREST=9984]="NEAREST_MIPMAP_NEAREST",t[t.LINEAR_MIPMAP_NEAREST=9985]="LINEAR_MIPMAP_NEAREST",t[t.NEAREST_MIPMAP_LINEAR=9986]="NEAREST_MIPMAP_LINEAR",t[t.LINEAR_MIPMAP_LINEAR=9987]="LINEAR_MIPMAP_LINEAR",t[t.TEXTURE_MAG_FILTER=10240]="TEXTURE_MAG_FILTER",t[t.TEXTURE_MIN_FILTER=10241]="TEXTURE_MIN_FILTER",t[t.TEXTURE_WRAP_S=10242]="TEXTURE_WRAP_S",t[t.TEXTURE_WRAP_T=10243]="TEXTURE_WRAP_T",t[t.TEXTURE_2D=3553]="TEXTURE_2D",t[t.TEXTURE=5890]="TEXTURE",t[t.TEXTURE_CUBE_MAP=34067]="TEXTURE_CUBE_MAP",t[t.TEXTURE_BINDING_CUBE_MAP=34068]="TEXTURE_BINDING_CUBE_MAP",t[t.TEXTURE_CUBE_MAP_POSITIVE_X=34069]="TEXTURE_CUBE_MAP_POSITIVE_X",t[t.TEXTURE_CUBE_MAP_NEGATIVE_X=34070]="TEXTURE_CUBE_MAP_NEGATIVE_X",t[t.TEXTURE_CUBE_MAP_POSITIVE_Y=34071]="TEXTURE_CUBE_MAP_POSITIVE_Y",t[t.TEXTURE_CUBE_MAP_NEGATIVE_Y=34072]="TEXTURE_CUBE_MAP_NEGATIVE_Y",t[t.TEXTURE_CUBE_MAP_POSITIVE_Z=34073]="TEXTURE_CUBE_MAP_POSITIVE_Z",t[t.TEXTURE_CUBE_MAP_NEGATIVE_Z=34074]="TEXTURE_CUBE_MAP_NEGATIVE_Z",t[t.MAX_CUBE_MAP_TEXTURE_SIZE=34076]="MAX_CUBE_MAP_TEXTURE_SIZE",t[t.TEXTURE0=33984]="TEXTURE0",t[t.ACTIVE_TEXTURE=34016]="ACTIVE_TEXTURE",t[t.REPEAT=10497]="REPEAT",t[t.CLAMP_TO_EDGE=33071]="CLAMP_TO_EDGE",t[t.MIRRORED_REPEAT=33648]="MIRRORED_REPEAT",t[t.TEXTURE_WIDTH=4096]="TEXTURE_WIDTH",t[t.TEXTURE_HEIGHT=4097]="TEXTURE_HEIGHT",t[t.FLOAT_VEC2=35664]="FLOAT_VEC2",t[t.FLOAT_VEC3=35665]="FLOAT_VEC3",t[t.FLOAT_VEC4=35666]="FLOAT_VEC4",t[t.INT_VEC2=35667]="INT_VEC2",t[t.INT_VEC3=35668]="INT_VEC3",t[t.INT_VEC4=35669]="INT_VEC4",t[t.BOOL=35670]="BOOL",t[t.BOOL_VEC2=35671]="BOOL_VEC2",t[t.BOOL_VEC3=35672]="BOOL_VEC3",t[t.BOOL_VEC4=35673]="BOOL_VEC4",t[t.FLOAT_MAT2=35674]="FLOAT_MAT2",t[t.FLOAT_MAT3=35675]="FLOAT_MAT3",t[t.FLOAT_MAT4=35676]="FLOAT_MAT4",t[t.SAMPLER_2D=35678]="SAMPLER_2D",t[t.SAMPLER_CUBE=35680]="SAMPLER_CUBE",t[t.LOW_FLOAT=36336]="LOW_FLOAT",t[t.MEDIUM_FLOAT=36337]="MEDIUM_FLOAT",t[t.HIGH_FLOAT=36338]="HIGH_FLOAT",t[t.LOW_INT=36339]="LOW_INT",t[t.MEDIUM_INT=36340]="MEDIUM_INT",t[t.HIGH_INT=36341]="HIGH_INT",t[t.FRAMEBUFFER=36160]="FRAMEBUFFER",t[t.RENDERBUFFER=36161]="RENDERBUFFER",t[t.RGBA4=32854]="RGBA4",t[t.RGB5_A1=32855]="RGB5_A1",t[t.RGB565=36194]="RGB565",t[t.DEPTH_COMPONENT16=33189]="DEPTH_COMPONENT16",t[t.STENCIL_INDEX=6401]="STENCIL_INDEX",t[t.STENCIL_INDEX8=36168]="STENCIL_INDEX8",t[t.DEPTH_STENCIL=34041]="DEPTH_STENCIL",t[t.RENDERBUFFER_WIDTH=36162]="RENDERBUFFER_WIDTH",t[t.RENDERBUFFER_HEIGHT=36163]="RENDERBUFFER_HEIGHT",t[t.RENDERBUFFER_INTERNAL_FORMAT=36164]="RENDERBUFFER_INTERNAL_FORMAT",t[t.RENDERBUFFER_RED_SIZE=36176]="RENDERBUFFER_RED_SIZE",t[t.RENDERBUFFER_GREEN_SIZE=36177]="RENDERBUFFER_GREEN_SIZE",t[t.RENDERBUFFER_BLUE_SIZE=36178]="RENDERBUFFER_BLUE_SIZE",t[t.RENDERBUFFER_ALPHA_SIZE=36179]="RENDERBUFFER_ALPHA_SIZE",t[t.RENDERBUFFER_DEPTH_SIZE=36180]="RENDERBUFFER_DEPTH_SIZE",t[t.RENDERBUFFER_STENCIL_SIZE=36181]="RENDERBUFFER_STENCIL_SIZE",t[t.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE=36048]="FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE",t[t.FRAMEBUFFER_ATTACHMENT_OBJECT_NAME=36049]="FRAMEBUFFER_ATTACHMENT_OBJECT_NAME",t[t.FRAMEBUFFER_ATTACHMENT_TEXTURE_LEVEL=36050]="FRAMEBUFFER_ATTACHMENT_TEXTURE_LEVEL",t[t.FRAMEBUFFER_ATTACHMENT_TEXTURE_CUBE_MAP_FACE=36051]="FRAMEBUFFER_ATTACHMENT_TEXTURE_CUBE_MAP_FACE",t[t.COLOR_ATTACHMENT0=36064]="COLOR_ATTACHMENT0",t[t.DEPTH_ATTACHMENT=36096]="DEPTH_ATTACHMENT",t[t.STENCIL_ATTACHMENT=36128]="STENCIL_ATTACHMENT",t[t.DEPTH_STENCIL_ATTACHMENT=33306]="DEPTH_STENCIL_ATTACHMENT",t[t.NONE=0]="NONE",t[t.FRAMEBUFFER_COMPLETE=36053]="FRAMEBUFFER_COMPLETE",t[t.FRAMEBUFFER_INCOMPLETE_ATTACHMENT=36054]="FRAMEBUFFER_INCOMPLETE_ATTACHMENT",t[t.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT=36055]="FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT",t[t.FRAMEBUFFER_INCOMPLETE_DIMENSIONS=36057]="FRAMEBUFFER_INCOMPLETE_DIMENSIONS",t[t.FRAMEBUFFER_UNSUPPORTED=36061]="FRAMEBUFFER_UNSUPPORTED",t[t.FRAMEBUFFER_BINDING=36006]="FRAMEBUFFER_BINDING",t[t.RENDERBUFFER_BINDING=36007]="RENDERBUFFER_BINDING",t[t.READ_FRAMEBUFFER=36008]="READ_FRAMEBUFFER",t[t.DRAW_FRAMEBUFFER=36009]="DRAW_FRAMEBUFFER",t[t.MAX_RENDERBUFFER_SIZE=34024]="MAX_RENDERBUFFER_SIZE",t[t.INVALID_FRAMEBUFFER_OPERATION=1286]="INVALID_FRAMEBUFFER_OPERATION",t[t.UNPACK_FLIP_Y_WEBGL=37440]="UNPACK_FLIP_Y_WEBGL",t[t.UNPACK_PREMULTIPLY_ALPHA_WEBGL=37441]="UNPACK_PREMULTIPLY_ALPHA_WEBGL",t[t.UNPACK_COLORSPACE_CONVERSION_WEBGL=37443]="UNPACK_COLORSPACE_CONVERSION_WEBGL",t[t.READ_BUFFER=3074]="READ_BUFFER",t[t.UNPACK_ROW_LENGTH=3314]="UNPACK_ROW_LENGTH",t[t.UNPACK_SKIP_ROWS=3315]="UNPACK_SKIP_ROWS",t[t.UNPACK_SKIP_PIXELS=3316]="UNPACK_SKIP_PIXELS",t[t.PACK_ROW_LENGTH=3330]="PACK_ROW_LENGTH",t[t.PACK_SKIP_ROWS=3331]="PACK_SKIP_ROWS",t[t.PACK_SKIP_PIXELS=3332]="PACK_SKIP_PIXELS",t[t.TEXTURE_BINDING_3D=32874]="TEXTURE_BINDING_3D",t[t.UNPACK_SKIP_IMAGES=32877]="UNPACK_SKIP_IMAGES",t[t.UNPACK_IMAGE_HEIGHT=32878]="UNPACK_IMAGE_HEIGHT",t[t.MAX_3D_TEXTURE_SIZE=32883]="MAX_3D_TEXTURE_SIZE",t[t.MAX_ELEMENTS_VERTICES=33e3]="MAX_ELEMENTS_VERTICES",t[t.MAX_ELEMENTS_INDICES=33001]="MAX_ELEMENTS_INDICES",t[t.MAX_TEXTURE_LOD_BIAS=34045]="MAX_TEXTURE_LOD_BIAS",t[t.MAX_FRAGMENT_UNIFORM_COMPONENTS=35657]="MAX_FRAGMENT_UNIFORM_COMPONENTS",t[t.MAX_VERTEX_UNIFORM_COMPONENTS=35658]="MAX_VERTEX_UNIFORM_COMPONENTS",t[t.MAX_ARRAY_TEXTURE_LAYERS=35071]="MAX_ARRAY_TEXTURE_LAYERS",t[t.MIN_PROGRAM_TEXEL_OFFSET=35076]="MIN_PROGRAM_TEXEL_OFFSET",t[t.MAX_PROGRAM_TEXEL_OFFSET=35077]="MAX_PROGRAM_TEXEL_OFFSET",t[t.MAX_VARYING_COMPONENTS=35659]="MAX_VARYING_COMPONENTS",t[t.FRAGMENT_SHADER_DERIVATIVE_HINT=35723]="FRAGMENT_SHADER_DERIVATIVE_HINT",t[t.RASTERIZER_DISCARD=35977]="RASTERIZER_DISCARD",t[t.VERTEX_ARRAY_BINDING=34229]="VERTEX_ARRAY_BINDING",t[t.MAX_VERTEX_OUTPUT_COMPONENTS=37154]="MAX_VERTEX_OUTPUT_COMPONENTS",t[t.MAX_FRAGMENT_INPUT_COMPONENTS=37157]="MAX_FRAGMENT_INPUT_COMPONENTS",t[t.MAX_SERVER_WAIT_TIMEOUT=37137]="MAX_SERVER_WAIT_TIMEOUT",t[t.MAX_ELEMENT_INDEX=36203]="MAX_ELEMENT_INDEX",t[t.RED=6403]="RED",t[t.RGB8=32849]="RGB8",t[t.RGBA8=32856]="RGBA8",t[t.RGB10_A2=32857]="RGB10_A2",t[t.TEXTURE_3D=32879]="TEXTURE_3D",t[t.TEXTURE_WRAP_R=32882]="TEXTURE_WRAP_R",t[t.TEXTURE_MIN_LOD=33082]="TEXTURE_MIN_LOD",t[t.TEXTURE_MAX_LOD=33083]="TEXTURE_MAX_LOD",t[t.TEXTURE_BASE_LEVEL=33084]="TEXTURE_BASE_LEVEL",t[t.TEXTURE_MAX_LEVEL=33085]="TEXTURE_MAX_LEVEL",t[t.TEXTURE_COMPARE_MODE=34892]="TEXTURE_COMPARE_MODE",t[t.TEXTURE_COMPARE_FUNC=34893]="TEXTURE_COMPARE_FUNC",t[t.SRGB=35904]="SRGB",t[t.SRGB8=35905]="SRGB8",t[t.SRGB8_ALPHA8=35907]="SRGB8_ALPHA8",t[t.COMPARE_REF_TO_TEXTURE=34894]="COMPARE_REF_TO_TEXTURE",t[t.RGBA32F=34836]="RGBA32F",t[t.RGB32F=34837]="RGB32F",t[t.RGBA16F=34842]="RGBA16F",t[t.RGB16F=34843]="RGB16F",t[t.TEXTURE_2D_ARRAY=35866]="TEXTURE_2D_ARRAY",t[t.TEXTURE_BINDING_2D_ARRAY=35869]="TEXTURE_BINDING_2D_ARRAY",t[t.R11F_G11F_B10F=35898]="R11F_G11F_B10F",t[t.RGB9_E5=35901]="RGB9_E5",t[t.RGBA32UI=36208]="RGBA32UI",t[t.RGB32UI=36209]="RGB32UI",t[t.RGBA16UI=36214]="RGBA16UI",t[t.RGB16UI=36215]="RGB16UI",t[t.RGBA8UI=36220]="RGBA8UI",t[t.RGB8UI=36221]="RGB8UI",t[t.RGBA32I=36226]="RGBA32I",t[t.RGB32I=36227]="RGB32I",t[t.RGBA16I=36232]="RGBA16I",t[t.RGB16I=36233]="RGB16I",t[t.RGBA8I=36238]="RGBA8I",t[t.RGB8I=36239]="RGB8I",t[t.RED_INTEGER=36244]="RED_INTEGER",t[t.RGB_INTEGER=36248]="RGB_INTEGER",t[t.RGBA_INTEGER=36249]="RGBA_INTEGER",t[t.R8=33321]="R8",t[t.RG8=33323]="RG8",t[t.R16F=33325]="R16F",t[t.R32F=33326]="R32F",t[t.RG16F=33327]="RG16F",t[t.RG32F=33328]="RG32F",t[t.R8I=33329]="R8I",t[t.R8UI=33330]="R8UI",t[t.R16I=33331]="R16I",t[t.R16UI=33332]="R16UI",t[t.R32I=33333]="R32I",t[t.R32UI=33334]="R32UI",t[t.RG8I=33335]="RG8I",t[t.RG8UI=33336]="RG8UI",t[t.RG16I=33337]="RG16I",t[t.RG16UI=33338]="RG16UI",t[t.RG32I=33339]="RG32I",t[t.RG32UI=33340]="RG32UI",t[t.R8_SNORM=36756]="R8_SNORM",t[t.RG8_SNORM=36757]="RG8_SNORM",t[t.RGB8_SNORM=36758]="RGB8_SNORM",t[t.RGBA8_SNORM=36759]="RGBA8_SNORM",t[t.RGB10_A2UI=36975]="RGB10_A2UI",t[t.TEXTURE_IMMUTABLE_FORMAT=37167]="TEXTURE_IMMUTABLE_FORMAT",t[t.TEXTURE_IMMUTABLE_LEVELS=33503]="TEXTURE_IMMUTABLE_LEVELS",t[t.UNSIGNED_INT_2_10_10_10_REV=33640]="UNSIGNED_INT_2_10_10_10_REV",t[t.UNSIGNED_INT_10F_11F_11F_REV=35899]="UNSIGNED_INT_10F_11F_11F_REV",t[t.UNSIGNED_INT_5_9_9_9_REV=35902]="UNSIGNED_INT_5_9_9_9_REV",t[t.FLOAT_32_UNSIGNED_INT_24_8_REV=36269]="FLOAT_32_UNSIGNED_INT_24_8_REV",t[t.UNSIGNED_INT_24_8=34042]="UNSIGNED_INT_24_8",t[t.HALF_FLOAT=5131]="HALF_FLOAT",t[t.RG=33319]="RG",t[t.RG_INTEGER=33320]="RG_INTEGER",t[t.INT_2_10_10_10_REV=36255]="INT_2_10_10_10_REV",t[t.CURRENT_QUERY=34917]="CURRENT_QUERY",t[t.QUERY_RESULT=34918]="QUERY_RESULT",t[t.QUERY_RESULT_AVAILABLE=34919]="QUERY_RESULT_AVAILABLE",t[t.ANY_SAMPLES_PASSED=35887]="ANY_SAMPLES_PASSED",t[t.ANY_SAMPLES_PASSED_CONSERVATIVE=36202]="ANY_SAMPLES_PASSED_CONSERVATIVE",t[t.MAX_DRAW_BUFFERS=34852]="MAX_DRAW_BUFFERS",t[t.DRAW_BUFFER0=34853]="DRAW_BUFFER0",t[t.DRAW_BUFFER1=34854]="DRAW_BUFFER1",t[t.DRAW_BUFFER2=34855]="DRAW_BUFFER2",t[t.DRAW_BUFFER3=34856]="DRAW_BUFFER3",t[t.DRAW_BUFFER4=34857]="DRAW_BUFFER4",t[t.DRAW_BUFFER5=34858]="DRAW_BUFFER5",t[t.DRAW_BUFFER6=34859]="DRAW_BUFFER6",t[t.DRAW_BUFFER7=34860]="DRAW_BUFFER7",t[t.DRAW_BUFFER8=34861]="DRAW_BUFFER8",t[t.DRAW_BUFFER9=34862]="DRAW_BUFFER9",t[t.DRAW_BUFFER10=34863]="DRAW_BUFFER10",t[t.DRAW_BUFFER11=34864]="DRAW_BUFFER11",t[t.DRAW_BUFFER12=34865]="DRAW_BUFFER12",t[t.DRAW_BUFFER13=34866]="DRAW_BUFFER13",t[t.DRAW_BUFFER14=34867]="DRAW_BUFFER14",t[t.DRAW_BUFFER15=34868]="DRAW_BUFFER15",t[t.MAX_COLOR_ATTACHMENTS=36063]="MAX_COLOR_ATTACHMENTS",t[t.COLOR_ATTACHMENT1=36065]="COLOR_ATTACHMENT1",t[t.COLOR_ATTACHMENT2=36066]="COLOR_ATTACHMENT2",t[t.COLOR_ATTACHMENT3=36067]="COLOR_ATTACHMENT3",t[t.COLOR_ATTACHMENT4=36068]="COLOR_ATTACHMENT4",t[t.COLOR_ATTACHMENT5=36069]="COLOR_ATTACHMENT5",t[t.COLOR_ATTACHMENT6=36070]="COLOR_ATTACHMENT6",t[t.COLOR_ATTACHMENT7=36071]="COLOR_ATTACHMENT7",t[t.COLOR_ATTACHMENT8=36072]="COLOR_ATTACHMENT8",t[t.COLOR_ATTACHMENT9=36073]="COLOR_ATTACHMENT9",t[t.COLOR_ATTACHMENT10=36074]="COLOR_ATTACHMENT10",t[t.COLOR_ATTACHMENT11=36075]="COLOR_ATTACHMENT11",t[t.COLOR_ATTACHMENT12=36076]="COLOR_ATTACHMENT12",t[t.COLOR_ATTACHMENT13=36077]="COLOR_ATTACHMENT13",t[t.COLOR_ATTACHMENT14=36078]="COLOR_ATTACHMENT14",t[t.COLOR_ATTACHMENT15=36079]="COLOR_ATTACHMENT15",t[t.SAMPLER_3D=35679]="SAMPLER_3D",t[t.SAMPLER_2D_SHADOW=35682]="SAMPLER_2D_SHADOW",t[t.SAMPLER_2D_ARRAY=36289]="SAMPLER_2D_ARRAY",t[t.SAMPLER_2D_ARRAY_SHADOW=36292]="SAMPLER_2D_ARRAY_SHADOW",t[t.SAMPLER_CUBE_SHADOW=36293]="SAMPLER_CUBE_SHADOW",t[t.INT_SAMPLER_2D=36298]="INT_SAMPLER_2D",t[t.INT_SAMPLER_3D=36299]="INT_SAMPLER_3D",t[t.INT_SAMPLER_CUBE=36300]="INT_SAMPLER_CUBE",t[t.INT_SAMPLER_2D_ARRAY=36303]="INT_SAMPLER_2D_ARRAY",t[t.UNSIGNED_INT_SAMPLER_2D=36306]="UNSIGNED_INT_SAMPLER_2D",t[t.UNSIGNED_INT_SAMPLER_3D=36307]="UNSIGNED_INT_SAMPLER_3D",t[t.UNSIGNED_INT_SAMPLER_CUBE=36308]="UNSIGNED_INT_SAMPLER_CUBE",t[t.UNSIGNED_INT_SAMPLER_2D_ARRAY=36311]="UNSIGNED_INT_SAMPLER_2D_ARRAY",t[t.MAX_SAMPLES=36183]="MAX_SAMPLES",t[t.SAMPLER_BINDING=35097]="SAMPLER_BINDING",t[t.PIXEL_PACK_BUFFER=35051]="PIXEL_PACK_BUFFER",t[t.PIXEL_UNPACK_BUFFER=35052]="PIXEL_UNPACK_BUFFER",t[t.PIXEL_PACK_BUFFER_BINDING=35053]="PIXEL_PACK_BUFFER_BINDING",t[t.PIXEL_UNPACK_BUFFER_BINDING=35055]="PIXEL_UNPACK_BUFFER_BINDING",t[t.COPY_READ_BUFFER=36662]="COPY_READ_BUFFER",t[t.COPY_WRITE_BUFFER=36663]="COPY_WRITE_BUFFER",t[t.COPY_READ_BUFFER_BINDING=36662]="COPY_READ_BUFFER_BINDING",t[t.COPY_WRITE_BUFFER_BINDING=36663]="COPY_WRITE_BUFFER_BINDING",t[t.FLOAT_MAT2x3=35685]="FLOAT_MAT2x3",t[t.FLOAT_MAT2x4=35686]="FLOAT_MAT2x4",t[t.FLOAT_MAT3x2=35687]="FLOAT_MAT3x2",t[t.FLOAT_MAT3x4=35688]="FLOAT_MAT3x4",t[t.FLOAT_MAT4x2=35689]="FLOAT_MAT4x2",t[t.FLOAT_MAT4x3=35690]="FLOAT_MAT4x3",t[t.UNSIGNED_INT_VEC2=36294]="UNSIGNED_INT_VEC2",t[t.UNSIGNED_INT_VEC3=36295]="UNSIGNED_INT_VEC3",t[t.UNSIGNED_INT_VEC4=36296]="UNSIGNED_INT_VEC4",t[t.UNSIGNED_NORMALIZED=35863]="UNSIGNED_NORMALIZED",t[t.SIGNED_NORMALIZED=36764]="SIGNED_NORMALIZED",t[t.VERTEX_ATTRIB_ARRAY_INTEGER=35069]="VERTEX_ATTRIB_ARRAY_INTEGER",t[t.VERTEX_ATTRIB_ARRAY_DIVISOR=35070]="VERTEX_ATTRIB_ARRAY_DIVISOR",t[t.TRANSFORM_FEEDBACK_BUFFER_MODE=35967]="TRANSFORM_FEEDBACK_BUFFER_MODE",t[t.MAX_TRANSFORM_FEEDBACK_SEPARATE_COMPONENTS=35968]="MAX_TRANSFORM_FEEDBACK_SEPARATE_COMPONENTS",t[t.TRANSFORM_FEEDBACK_VARYINGS=35971]="TRANSFORM_FEEDBACK_VARYINGS",t[t.TRANSFORM_FEEDBACK_BUFFER_START=35972]="TRANSFORM_FEEDBACK_BUFFER_START",t[t.TRANSFORM_FEEDBACK_BUFFER_SIZE=35973]="TRANSFORM_FEEDBACK_BUFFER_SIZE",t[t.TRANSFORM_FEEDBACK_PRIMITIVES_WRITTEN=35976]="TRANSFORM_FEEDBACK_PRIMITIVES_WRITTEN",t[t.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS=35978]="MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS",t[t.MAX_TRANSFORM_FEEDBACK_SEPARATE_ATTRIBS=35979]="MAX_TRANSFORM_FEEDBACK_SEPARATE_ATTRIBS",t[t.INTERLEAVED_ATTRIBS=35980]="INTERLEAVED_ATTRIBS",t[t.SEPARATE_ATTRIBS=35981]="SEPARATE_ATTRIBS",t[t.TRANSFORM_FEEDBACK_BUFFER=35982]="TRANSFORM_FEEDBACK_BUFFER",t[t.TRANSFORM_FEEDBACK_BUFFER_BINDING=35983]="TRANSFORM_FEEDBACK_BUFFER_BINDING",t[t.TRANSFORM_FEEDBACK=36386]="TRANSFORM_FEEDBACK",t[t.TRANSFORM_FEEDBACK_PAUSED=36387]="TRANSFORM_FEEDBACK_PAUSED",t[t.TRANSFORM_FEEDBACK_ACTIVE=36388]="TRANSFORM_FEEDBACK_ACTIVE",t[t.TRANSFORM_FEEDBACK_BINDING=36389]="TRANSFORM_FEEDBACK_BINDING",t[t.FRAMEBUFFER_ATTACHMENT_COLOR_ENCODING=33296]="FRAMEBUFFER_ATTACHMENT_COLOR_ENCODING",t[t.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE=33297]="FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE",t[t.FRAMEBUFFER_ATTACHMENT_RED_SIZE=33298]="FRAMEBUFFER_ATTACHMENT_RED_SIZE",t[t.FRAMEBUFFER_ATTACHMENT_GREEN_SIZE=33299]="FRAMEBUFFER_ATTACHMENT_GREEN_SIZE",t[t.FRAMEBUFFER_ATTACHMENT_BLUE_SIZE=33300]="FRAMEBUFFER_ATTACHMENT_BLUE_SIZE",t[t.FRAMEBUFFER_ATTACHMENT_ALPHA_SIZE=33301]="FRAMEBUFFER_ATTACHMENT_ALPHA_SIZE",t[t.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE=33302]="FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE",t[t.FRAMEBUFFER_ATTACHMENT_STENCIL_SIZE=33303]="FRAMEBUFFER_ATTACHMENT_STENCIL_SIZE",t[t.FRAMEBUFFER_DEFAULT=33304]="FRAMEBUFFER_DEFAULT",t[t.DEPTH24_STENCIL8=35056]="DEPTH24_STENCIL8",t[t.DRAW_FRAMEBUFFER_BINDING=36006]="DRAW_FRAMEBUFFER_BINDING",t[t.READ_FRAMEBUFFER_BINDING=36010]="READ_FRAMEBUFFER_BINDING",t[t.RENDERBUFFER_SAMPLES=36011]="RENDERBUFFER_SAMPLES",t[t.FRAMEBUFFER_ATTACHMENT_TEXTURE_LAYER=36052]="FRAMEBUFFER_ATTACHMENT_TEXTURE_LAYER",t[t.FRAMEBUFFER_INCOMPLETE_MULTISAMPLE=36182]="FRAMEBUFFER_INCOMPLETE_MULTISAMPLE",t[t.UNIFORM_BUFFER=35345]="UNIFORM_BUFFER",t[t.UNIFORM_BUFFER_BINDING=35368]="UNIFORM_BUFFER_BINDING",t[t.UNIFORM_BUFFER_START=35369]="UNIFORM_BUFFER_START",t[t.UNIFORM_BUFFER_SIZE=35370]="UNIFORM_BUFFER_SIZE",t[t.MAX_VERTEX_UNIFORM_BLOCKS=35371]="MAX_VERTEX_UNIFORM_BLOCKS",t[t.MAX_FRAGMENT_UNIFORM_BLOCKS=35373]="MAX_FRAGMENT_UNIFORM_BLOCKS",t[t.MAX_COMBINED_UNIFORM_BLOCKS=35374]="MAX_COMBINED_UNIFORM_BLOCKS",t[t.MAX_UNIFORM_BUFFER_BINDINGS=35375]="MAX_UNIFORM_BUFFER_BINDINGS",t[t.MAX_UNIFORM_BLOCK_SIZE=35376]="MAX_UNIFORM_BLOCK_SIZE",t[t.MAX_COMBINED_VERTEX_UNIFORM_COMPONENTS=35377]="MAX_COMBINED_VERTEX_UNIFORM_COMPONENTS",t[t.MAX_COMBINED_FRAGMENT_UNIFORM_COMPONENTS=35379]="MAX_COMBINED_FRAGMENT_UNIFORM_COMPONENTS",t[t.UNIFORM_BUFFER_OFFSET_ALIGNMENT=35380]="UNIFORM_BUFFER_OFFSET_ALIGNMENT",t[t.ACTIVE_UNIFORM_BLOCKS=35382]="ACTIVE_UNIFORM_BLOCKS",t[t.UNIFORM_TYPE=35383]="UNIFORM_TYPE",t[t.UNIFORM_SIZE=35384]="UNIFORM_SIZE",t[t.UNIFORM_BLOCK_INDEX=35386]="UNIFORM_BLOCK_INDEX",t[t.UNIFORM_OFFSET=35387]="UNIFORM_OFFSET",t[t.UNIFORM_ARRAY_STRIDE=35388]="UNIFORM_ARRAY_STRIDE",t[t.UNIFORM_MATRIX_STRIDE=35389]="UNIFORM_MATRIX_STRIDE",t[t.UNIFORM_IS_ROW_MAJOR=35390]="UNIFORM_IS_ROW_MAJOR",t[t.UNIFORM_BLOCK_BINDING=35391]="UNIFORM_BLOCK_BINDING",t[t.UNIFORM_BLOCK_DATA_SIZE=35392]="UNIFORM_BLOCK_DATA_SIZE",t[t.UNIFORM_BLOCK_ACTIVE_UNIFORMS=35394]="UNIFORM_BLOCK_ACTIVE_UNIFORMS",t[t.UNIFORM_BLOCK_ACTIVE_UNIFORM_INDICES=35395]="UNIFORM_BLOCK_ACTIVE_UNIFORM_INDICES",t[t.UNIFORM_BLOCK_REFERENCED_BY_VERTEX_SHADER=35396]="UNIFORM_BLOCK_REFERENCED_BY_VERTEX_SHADER",t[t.UNIFORM_BLOCK_REFERENCED_BY_FRAGMENT_SHADER=35398]="UNIFORM_BLOCK_REFERENCED_BY_FRAGMENT_SHADER",t[t.OBJECT_TYPE=37138]="OBJECT_TYPE",t[t.SYNC_CONDITION=37139]="SYNC_CONDITION",t[t.SYNC_STATUS=37140]="SYNC_STATUS",t[t.SYNC_FLAGS=37141]="SYNC_FLAGS",t[t.SYNC_FENCE=37142]="SYNC_FENCE",t[t.SYNC_GPU_COMMANDS_COMPLETE=37143]="SYNC_GPU_COMMANDS_COMPLETE",t[t.UNSIGNALED=37144]="UNSIGNALED",t[t.SIGNALED=37145]="SIGNALED",t[t.ALREADY_SIGNALED=37146]="ALREADY_SIGNALED",t[t.TIMEOUT_EXPIRED=37147]="TIMEOUT_EXPIRED",t[t.CONDITION_SATISFIED=37148]="CONDITION_SATISFIED",t[t.WAIT_FAILED=37149]="WAIT_FAILED",t[t.SYNC_FLUSH_COMMANDS_BIT=1]="SYNC_FLUSH_COMMANDS_BIT",t[t.COLOR=6144]="COLOR",t[t.DEPTH=6145]="DEPTH",t[t.STENCIL=6146]="STENCIL",t[t.MIN=32775]="MIN",t[t.MAX=32776]="MAX",t[t.DEPTH_COMPONENT24=33190]="DEPTH_COMPONENT24",t[t.STREAM_READ=35041]="STREAM_READ",t[t.STREAM_COPY=35042]="STREAM_COPY",t[t.STATIC_READ=35045]="STATIC_READ",t[t.STATIC_COPY=35046]="STATIC_COPY",t[t.DYNAMIC_READ=35049]="DYNAMIC_READ",t[t.DYNAMIC_COPY=35050]="DYNAMIC_COPY",t[t.DEPTH_COMPONENT32F=36012]="DEPTH_COMPONENT32F",t[t.DEPTH32F_STENCIL8=36013]="DEPTH32F_STENCIL8",t[t.INVALID_INDEX=4294967295]="INVALID_INDEX",t[t.TIMEOUT_IGNORED=-1]="TIMEOUT_IGNORED",t[t.MAX_CLIENT_WAIT_TIMEOUT_WEBGL=37447]="MAX_CLIENT_WAIT_TIMEOUT_WEBGL",t[t.UNMASKED_VENDOR_WEBGL=37445]="UNMASKED_VENDOR_WEBGL",t[t.UNMASKED_RENDERER_WEBGL=37446]="UNMASKED_RENDERER_WEBGL",t[t.MAX_TEXTURE_MAX_ANISOTROPY_EXT=34047]="MAX_TEXTURE_MAX_ANISOTROPY_EXT",t[t.TEXTURE_MAX_ANISOTROPY_EXT=34046]="TEXTURE_MAX_ANISOTROPY_EXT",t[t.R16_EXT=33322]="R16_EXT",t[t.RG16_EXT=33324]="RG16_EXT",t[t.RGB16_EXT=32852]="RGB16_EXT",t[t.RGBA16_EXT=32859]="RGBA16_EXT",t[t.R16_SNORM_EXT=36760]="R16_SNORM_EXT",t[t.RG16_SNORM_EXT=36761]="RG16_SNORM_EXT",t[t.RGB16_SNORM_EXT=36762]="RGB16_SNORM_EXT",t[t.RGBA16_SNORM_EXT=36763]="RGBA16_SNORM_EXT",t[t.COMPRESSED_RGB_S3TC_DXT1_EXT=33776]="COMPRESSED_RGB_S3TC_DXT1_EXT",t[t.COMPRESSED_RGBA_S3TC_DXT1_EXT=33777]="COMPRESSED_RGBA_S3TC_DXT1_EXT",t[t.COMPRESSED_RGBA_S3TC_DXT3_EXT=33778]="COMPRESSED_RGBA_S3TC_DXT3_EXT",t[t.COMPRESSED_RGBA_S3TC_DXT5_EXT=33779]="COMPRESSED_RGBA_S3TC_DXT5_EXT",t[t.COMPRESSED_SRGB_S3TC_DXT1_EXT=35916]="COMPRESSED_SRGB_S3TC_DXT1_EXT",t[t.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT=35917]="COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT",t[t.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT=35918]="COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT",t[t.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT=35919]="COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT",t[t.COMPRESSED_RED_RGTC1_EXT=36283]="COMPRESSED_RED_RGTC1_EXT",t[t.COMPRESSED_SIGNED_RED_RGTC1_EXT=36284]="COMPRESSED_SIGNED_RED_RGTC1_EXT",t[t.COMPRESSED_RED_GREEN_RGTC2_EXT=36285]="COMPRESSED_RED_GREEN_RGTC2_EXT",t[t.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT=36286]="COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT",t[t.COMPRESSED_RGBA_BPTC_UNORM_EXT=36492]="COMPRESSED_RGBA_BPTC_UNORM_EXT",t[t.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT=36493]="COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT",t[t.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT=36494]="COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT",t[t.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT=36495]="COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT",t[t.COMPRESSED_R11_EAC=37488]="COMPRESSED_R11_EAC",t[t.COMPRESSED_SIGNED_R11_EAC=37489]="COMPRESSED_SIGNED_R11_EAC",t[t.COMPRESSED_RG11_EAC=37490]="COMPRESSED_RG11_EAC",t[t.COMPRESSED_SIGNED_RG11_EAC=37491]="COMPRESSED_SIGNED_RG11_EAC",t[t.COMPRESSED_RGB8_ETC2=37492]="COMPRESSED_RGB8_ETC2",t[t.COMPRESSED_RGBA8_ETC2_EAC=37493]="COMPRESSED_RGBA8_ETC2_EAC",t[t.COMPRESSED_SRGB8_ETC2=37494]="COMPRESSED_SRGB8_ETC2",t[t.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC=37495]="COMPRESSED_SRGB8_ALPHA8_ETC2_EAC",t[t.COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2=37496]="COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2",t[t.COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2=37497]="COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2",t[t.COMPRESSED_RGB_PVRTC_4BPPV1_IMG=35840]="COMPRESSED_RGB_PVRTC_4BPPV1_IMG",t[t.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG=35842]="COMPRESSED_RGBA_PVRTC_4BPPV1_IMG",t[t.COMPRESSED_RGB_PVRTC_2BPPV1_IMG=35841]="COMPRESSED_RGB_PVRTC_2BPPV1_IMG",t[t.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG=35843]="COMPRESSED_RGBA_PVRTC_2BPPV1_IMG",t[t.COMPRESSED_RGB_ETC1_WEBGL=36196]="COMPRESSED_RGB_ETC1_WEBGL",t[t.COMPRESSED_RGB_ATC_WEBGL=35986]="COMPRESSED_RGB_ATC_WEBGL",t[t.COMPRESSED_RGBA_ATC_EXPLICIT_ALPHA_WEBGL=35986]="COMPRESSED_RGBA_ATC_EXPLICIT_ALPHA_WEBGL",t[t.COMPRESSED_RGBA_ATC_INTERPOLATED_ALPHA_WEBGL=34798]="COMPRESSED_RGBA_ATC_INTERPOLATED_ALPHA_WEBGL",t[t.COMPRESSED_RGBA_ASTC_4x4_KHR=37808]="COMPRESSED_RGBA_ASTC_4x4_KHR",t[t.COMPRESSED_RGBA_ASTC_5x4_KHR=37809]="COMPRESSED_RGBA_ASTC_5x4_KHR",t[t.COMPRESSED_RGBA_ASTC_5x5_KHR=37810]="COMPRESSED_RGBA_ASTC_5x5_KHR",t[t.COMPRESSED_RGBA_ASTC_6x5_KHR=37811]="COMPRESSED_RGBA_ASTC_6x5_KHR",t[t.COMPRESSED_RGBA_ASTC_6x6_KHR=37812]="COMPRESSED_RGBA_ASTC_6x6_KHR",t[t.COMPRESSED_RGBA_ASTC_8x5_KHR=37813]="COMPRESSED_RGBA_ASTC_8x5_KHR",t[t.COMPRESSED_RGBA_ASTC_8x6_KHR=37814]="COMPRESSED_RGBA_ASTC_8x6_KHR",t[t.COMPRESSED_RGBA_ASTC_8x8_KHR=37815]="COMPRESSED_RGBA_ASTC_8x8_KHR",t[t.COMPRESSED_RGBA_ASTC_10x5_KHR=37816]="COMPRESSED_RGBA_ASTC_10x5_KHR",t[t.COMPRESSED_RGBA_ASTC_10x6_KHR=37817]="COMPRESSED_RGBA_ASTC_10x6_KHR",t[t.COMPRESSED_RGBA_ASTC_10x8_KHR=37818]="COMPRESSED_RGBA_ASTC_10x8_KHR",t[t.COMPRESSED_RGBA_ASTC_10x10_KHR=37819]="COMPRESSED_RGBA_ASTC_10x10_KHR",t[t.COMPRESSED_RGBA_ASTC_12x10_KHR=37820]="COMPRESSED_RGBA_ASTC_12x10_KHR",t[t.COMPRESSED_RGBA_ASTC_12x12_KHR=37821]="COMPRESSED_RGBA_ASTC_12x12_KHR",t[t.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR=37840]="COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR",t[t.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR=37841]="COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR",t[t.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR=37842]="COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR",t[t.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR=37843]="COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR",t[t.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR=37844]="COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR",t[t.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR=37845]="COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR",t[t.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR=37846]="COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR",t[t.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR=37847]="COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR",t[t.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR=37848]="COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR",t[t.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR=37849]="COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR",t[t.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR=37850]="COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR",t[t.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR=37851]="COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR",t[t.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR=37852]="COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR",t[t.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR=37853]="COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR",t[t.QUERY_COUNTER_BITS_EXT=34916]="QUERY_COUNTER_BITS_EXT",t[t.CURRENT_QUERY_EXT=34917]="CURRENT_QUERY_EXT",t[t.QUERY_RESULT_EXT=34918]="QUERY_RESULT_EXT",t[t.QUERY_RESULT_AVAILABLE_EXT=34919]="QUERY_RESULT_AVAILABLE_EXT",t[t.TIME_ELAPSED_EXT=35007]="TIME_ELAPSED_EXT",t[t.TIMESTAMP_EXT=36392]="TIMESTAMP_EXT",t[t.GPU_DISJOINT_EXT=36795]="GPU_DISJOINT_EXT",t[t.COMPLETION_STATUS_KHR=37297]="COMPLETION_STATUS_KHR",t[t.DEPTH_CLAMP_EXT=34383]="DEPTH_CLAMP_EXT",t[t.FIRST_VERTEX_CONVENTION_WEBGL=36429]="FIRST_VERTEX_CONVENTION_WEBGL",t[t.LAST_VERTEX_CONVENTION_WEBGL=36430]="LAST_VERTEX_CONVENTION_WEBGL",t[t.PROVOKING_VERTEX_WEBL=36431]="PROVOKING_VERTEX_WEBL",t[t.POLYGON_MODE_WEBGL=2880]="POLYGON_MODE_WEBGL",t[t.POLYGON_OFFSET_LINE_WEBGL=10754]="POLYGON_OFFSET_LINE_WEBGL",t[t.LINE_WEBGL=6913]="LINE_WEBGL",t[t.FILL_WEBGL=6914]="FILL_WEBGL",t[t.MAX_CLIP_DISTANCES_WEBGL=3378]="MAX_CLIP_DISTANCES_WEBGL",t[t.MAX_CULL_DISTANCES_WEBGL=33529]="MAX_CULL_DISTANCES_WEBGL",t[t.MAX_COMBINED_CLIP_AND_CULL_DISTANCES_WEBGL=33530]="MAX_COMBINED_CLIP_AND_CULL_DISTANCES_WEBGL",t[t.CLIP_DISTANCE0_WEBGL=12288]="CLIP_DISTANCE0_WEBGL",t[t.CLIP_DISTANCE1_WEBGL=12289]="CLIP_DISTANCE1_WEBGL",t[t.CLIP_DISTANCE2_WEBGL=12290]="CLIP_DISTANCE2_WEBGL",t[t.CLIP_DISTANCE3_WEBGL=12291]="CLIP_DISTANCE3_WEBGL",t[t.CLIP_DISTANCE4_WEBGL=12292]="CLIP_DISTANCE4_WEBGL",t[t.CLIP_DISTANCE5_WEBGL=12293]="CLIP_DISTANCE5_WEBGL",t[t.CLIP_DISTANCE6_WEBGL=12294]="CLIP_DISTANCE6_WEBGL",t[t.CLIP_DISTANCE7_WEBGL=12295]="CLIP_DISTANCE7_WEBGL",t[t.POLYGON_OFFSET_CLAMP_EXT=36379]="POLYGON_OFFSET_CLAMP_EXT",t[t.LOWER_LEFT_EXT=36001]="LOWER_LEFT_EXT",t[t.UPPER_LEFT_EXT=36002]="UPPER_LEFT_EXT",t[t.NEGATIVE_ONE_TO_ONE_EXT=37726]="NEGATIVE_ONE_TO_ONE_EXT",t[t.ZERO_TO_ONE_EXT=37727]="ZERO_TO_ONE_EXT",t[t.CLIP_ORIGIN_EXT=37724]="CLIP_ORIGIN_EXT",t[t.CLIP_DEPTH_MODE_EXT=37725]="CLIP_DEPTH_MODE_EXT",t[t.SRC1_COLOR_WEBGL=35065]="SRC1_COLOR_WEBGL",t[t.SRC1_ALPHA_WEBGL=34185]="SRC1_ALPHA_WEBGL",t[t.ONE_MINUS_SRC1_COLOR_WEBGL=35066]="ONE_MINUS_SRC1_COLOR_WEBGL",t[t.ONE_MINUS_SRC1_ALPHA_WEBGL=35067]="ONE_MINUS_SRC1_ALPHA_WEBGL",t[t.MAX_DUAL_SOURCE_DRAW_BUFFERS_WEBGL=35068]="MAX_DUAL_SOURCE_DRAW_BUFFERS_WEBGL",t[t.MIRROR_CLAMP_TO_EDGE_EXT=34627]="MIRROR_CLAMP_TO_EDGE_EXT"})(ni||(ni={}));const M_={WEBGL_depth_texture:{UNSIGNED_INT_24_8_WEBGL:34042},OES_element_index_uint:{},OES_texture_float:{},OES_texture_half_float:{HALF_FLOAT_OES:5131},EXT_color_buffer_float:{},OES_standard_derivatives:{FRAGMENT_SHADER_DERIVATIVE_HINT_OES:35723},EXT_frag_depth:{},EXT_blend_minmax:{MIN_EXT:32775,MAX_EXT:32776},EXT_shader_texture_lod:{}},O_=t=>({drawBuffersWEBGL(e){return t.drawBuffers(e)},COLOR_ATTACHMENT0_WEBGL:36064,COLOR_ATTACHMENT1_WEBGL:36065,COLOR_ATTACHMENT2_WEBGL:36066,COLOR_ATTACHMENT3_WEBGL:36067}),B_=t=>({VERTEX_ARRAY_BINDING_OES:34229,createVertexArrayOES(){return t.createVertexArray()},deleteVertexArrayOES(e){return t.deleteVertexArray(e)},isVertexArrayOES(e){return t.isVertexArray(e)},bindVertexArrayOES(e){return t.bindVertexArray(e)}}),U_=t=>({VERTEX_ATTRIB_ARRAY_DIVISOR_ANGLE:35070,drawArraysInstancedANGLE(...e){return t.drawArraysInstanced(...e)},drawElementsInstancedANGLE(...e){return t.drawElementsInstanced(...e)},vertexAttribDivisorANGLE(...e){return t.vertexAttribDivisor(...e)}});function z_(t=!0){const e=HTMLCanvasElement.prototype;if(!t&&e.originalGetContext){e.getContext=e.originalGetContext,e.originalGetContext=void 0;return}e.originalGetContext=e.getContext,e.getContext=function(i,n){if(i==="webgl"||i==="experimental-webgl"){const r=this.originalGetContext("webgl2",n);return r instanceof HTMLElement&&L_(r),r}return this.originalGetContext(i,n)}}function L_(t){t.getExtension("EXT_color_buffer_float");const e={...M_,WEBGL_disjoint_timer_query:t.getExtension("EXT_disjoint_timer_query_webgl2"),WEBGL_draw_buffers:O_(t),OES_vertex_array_object:B_(t),ANGLE_instanced_arrays:U_(t)},i=t.getExtension;t.getExtension=function(r){const o=i.call(t,r);return o||(r in e?e[r]:null)};const n=t.getSupportedExtensions;t.getSupportedExtensions=function(){const r=n.apply(t)||[];return r==null?void 0:r.concat(Object.keys(e))}}async function Bu(t,e){const i=document.getElementsByTagName("head")[0];if(!i)throw new Error("loadScript");const n=document.createElement("script");return n.setAttribute("type","text/javascript"),n.setAttribute("src",t),new Promise((r,o)=>{n.onload=r,n.onerror=s=>o(new Error(`Unable to load script '${t}': ${s}`)),i.appendChild(n)})}function W_(t){const e=t.luma||{_polyfilled:!1,extensions:{},softwareRenderer:!1};return e._polyfilled??(e._polyfilled=!1),e.extensions||(e.extensions={}),t.luma=e,e}const V_=1;let oe=null,Pc=!1;const ra={debugSpectorJS:D.get("debug-spectorjs"),debugSpectorJSUrl:"https://cdn.jsdelivr.net/npm/spectorjs@0.9.30/dist/spector.bundle.js",gl:void 0};async function H_(t){if(!globalThis.SPECTOR)try{await Bu(t.debugSpectorJSUrl||ra.debugSpectorJSUrl)}catch(e){D.warn(String(e))}}function nP(t){var e;if(t={...ra,...t},!t.debugSpectorJS)return null;if(!oe&&globalThis.SPECTOR&&!((e=globalThis.luma)!=null&&e.spector)){D.probe(V_,"SPECTOR found and initialized. Start with `luma.spector.displayUI()`")();const{Spector:i}=globalThis.SPECTOR;oe=new i,globalThis.luma&&(globalThis.luma.spector=oe)}if(!oe)return null;if(Pc||(Pc=!0,oe.spyCanvases(),oe==null||oe.onCaptureStarted.add(i=>D.info("Spector capture started:",i)()),oe==null||oe.onCapture.add(i=>{D.info("Spector capture complete:",i)(),oe==null||oe.getResultUI(),oe==null||oe.resultView.display(),oe==null||oe.resultView.addCapture(i)})),t.gl){const i=t.gl,n=W_(i),r=n.device;oe==null||oe.startCapture(t.gl,500),n.device=r,new Promise(o=>setTimeout(o,2e3)).then(o=>{D.info("Spector capture stopped after 2 seconds")(),oe==null||oe.stopCapture()})}return oe}const $_="https://unpkg.com/webgl-debug@2.0.1/index.js";function Uu(t){return t.luma=t.luma||{},t.luma}async function X_(){cn()&&!globalThis.WebGLDebugUtils&&(globalThis.global=globalThis.global||globalThis,globalThis.global.module={},await Bu($_))}function rP(t,e={}){return e.debugWebGL||e.traceWebGL?K_(t,e):Y_(t)}function Y_(t){const e=Uu(t);return e.realContext?e.realContext:t}function K_(t,e){if(!globalThis.WebGLDebugUtils)return D.warn("webgl-debug not loaded")(),t;const i=Uu(t);if(i.debugContext)return i.debugContext;globalThis.WebGLDebugUtils.init({...ni,...t});const n=globalThis.WebGLDebugUtils.makeDebugContext(t,j_.bind(null,e),q_.bind(null,e));for(const s in ni)!(s in n)&&typeof ni[s]=="number"&&(n[s]=ni[s]);class r{}Object.setPrototypeOf(n,Object.getPrototypeOf(t)),Object.setPrototypeOf(r,n);const o=Object.create(r);return i.realContext=t,i.debugContext=o,o.luma=i,o.debug=!0,o}function Cc(t,e){e=Array.from(e).map(n=>n===void 0?"undefined":n);let i=globalThis.WebGLDebugUtils.glFunctionArgsToString(t,e);return i=`${i.slice(0,100)}${i.length>100?"...":""}`,`gl.${t}(${i})`}function j_(t,e,i,n){n=Array.from(n).map(a=>a===void 0?"undefined":a);const r=globalThis.WebGLDebugUtils.glEnumToString(e),o=globalThis.WebGLDebugUtils.glFunctionArgsToString(i,n),s=`${r} in gl.${i}(${o})`;D.error("%cWebGL","color: white; background: red; padding: 2px 6px; border-radius: 3px;",s)();debugger;throw new Error(s)}function q_(t,e,i){let n="";t.traceWebGL&&D.level>=1&&(n=Cc(e,i),D.info(1,"%cWebGL","color: white; background: blue; padding: 2px 6px; border-radius: 3px;",n)());for(const r of i)if(r===void 0){n=n||Cc(e,i);debugger}}const Bi=1;class Z_ extends Cx{constructor(){super();S(this,"type","webgl");tn.defaultProps={...tn.defaultProps,...ra}}enforceWebGL2(i){z_(i)}isSupported(){return typeof WebGL2RenderingContext<"u"}isDeviceHandle(i){return typeof WebGL2RenderingContext<"u"&&i instanceof WebGL2RenderingContext?!0:(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext&&D.warn("WebGL1 is not supported",i)(),!1)}async attach(i,n={}){const{WebGLDevice:r}=await La(async()=>{const{WebGLDevice:a}=await import("./webgl-device-jTiWI9k9.js");return{WebGLDevice:a}},__vite__mapDeps([0,1,2]));if(i instanceof r)return i;const o=r.getDeviceFromContext(i);if(o)return o;if(!G_(i))throw new Error("Invalid WebGL2RenderingContext");const s=n.createCanvasContext===!0?{}:n.createCanvasContext;return new r({...n,_handle:i,createCanvasContext:{canvas:i.canvas,autoResize:!1,...s}})}async create(i={}){const{WebGLDevice:n}=await La(async()=>{const{WebGLDevice:s}=await import("./webgl-device-jTiWI9k9.js");return{WebGLDevice:s}},__vite__mapDeps([0,1,2])),r=[];(i.debugWebGL||i.debug)&&r.push(X_()),i.debugSpectorJS&&r.push(H_(i));const o=await Promise.allSettled(r);for(const s of o)s.status==="rejected"&&D.error(`Failed to initialize debug libraries ${s.reason}`)();try{const s=new n(i);D.groupCollapsed(Bi,`WebGLDevice ${s.id} created`)();const a=`${s._reused?"Reusing":"Created"} device with WebGL2 ${s.props.debug?"debug ":""}context: ${s.info.vendor}, ${s.info.renderer} for canvas: ${s.canvasContext.id}`;return D.probe(Bi,a)(),D.table(Bi,s.info)(),s}finally{D.groupEnd(Bi)(),D.info(Bi,"%cWebGL call tracing: luma.log.set('debug-webgl') ","color: white; background: blue; padding: 2px 6px; border-radius: 3px;")()}}}function G_(t){return typeof WebGL2RenderingContext<"u"&&t instanceof WebGL2RenderingContext?!0:!!(t&&typeof t.createVertexArray=="function")}const Q_=new Z_,oa={3042:!1,32773:new Float32Array([0,0,0,0]),32777:32774,34877:32774,32969:1,32968:0,32971:1,32970:0,3106:new Float32Array([0,0,0,0]),3107:[!0,!0,!0,!0],2884:!1,2885:1029,2929:!1,2931:1,2932:513,2928:new Float32Array([0,1]),2930:!0,3024:!0,35725:null,36006:null,36007:null,34229:null,34964:null,2886:2305,33170:4352,2849:1,32823:!1,32824:0,10752:0,32926:!1,32928:!1,32938:1,32939:!1,3089:!1,3088:new Int32Array([0,0,1024,1024]),2960:!1,2961:0,2968:4294967295,36005:4294967295,2962:519,2967:0,2963:4294967295,34816:519,36003:0,36004:4294967295,2964:7680,2965:7680,2966:7680,34817:7680,34818:7680,34819:7680,2978:[0,0,1024,1024],36389:null,36662:null,36663:null,35053:null,35055:null,35723:4352,36010:null,35977:!1,3333:4,3317:4,37440:!1,37441:!1,37443:37444,3330:0,3332:0,3331:0,3314:0,32878:0,3316:0,3315:0,32877:0},ve=(t,e,i)=>e?t.enable(i):t.disable(i),Ac=(t,e,i)=>t.hint(i,e),Le=(t,e,i)=>t.pixelStorei(i,e),Rc=(t,e,i)=>{const n=i===36006?36009:36008;return t.bindFramebuffer(n,e)},Ui=(t,e,i)=>{const r={34964:34962,36662:36662,36663:36663,35053:35051,35055:35052}[i];t.bindBuffer(r,e)};function Yo(t){return Array.isArray(t)||ArrayBuffer.isView(t)&&!(t instanceof DataView)}const J_={3042:ve,32773:(t,e)=>t.blendColor(...e),32777:"blendEquation",34877:"blendEquation",32969:"blendFunc",32968:"blendFunc",32971:"blendFunc",32970:"blendFunc",3106:(t,e)=>t.clearColor(...e),3107:(t,e)=>t.colorMask(...e),2884:ve,2885:(t,e)=>t.cullFace(e),2929:ve,2931:(t,e)=>t.clearDepth(e),2932:(t,e)=>t.depthFunc(e),2928:(t,e)=>t.depthRange(...e),2930:(t,e)=>t.depthMask(e),3024:ve,35723:Ac,35725:(t,e)=>t.useProgram(e),36007:(t,e)=>t.bindRenderbuffer(36161,e),36389:(t,e)=>{var i;return(i=t.bindTransformFeedback)==null?void 0:i.call(t,36386,e)},34229:(t,e)=>t.bindVertexArray(e),36006:Rc,36010:Rc,34964:Ui,36662:Ui,36663:Ui,35053:Ui,35055:Ui,2886:(t,e)=>t.frontFace(e),33170:Ac,2849:(t,e)=>t.lineWidth(e),32823:ve,32824:"polygonOffset",10752:"polygonOffset",35977:ve,32926:ve,32928:ve,32938:"sampleCoverage",32939:"sampleCoverage",3089:ve,3088:(t,e)=>t.scissor(...e),2960:ve,2961:(t,e)=>t.clearStencil(e),2968:(t,e)=>t.stencilMaskSeparate(1028,e),36005:(t,e)=>t.stencilMaskSeparate(1029,e),2962:"stencilFuncFront",2967:"stencilFuncFront",2963:"stencilFuncFront",34816:"stencilFuncBack",36003:"stencilFuncBack",36004:"stencilFuncBack",2964:"stencilOpFront",2965:"stencilOpFront",2966:"stencilOpFront",34817:"stencilOpBack",34818:"stencilOpBack",34819:"stencilOpBack",2978:(t,e)=>t.viewport(...e),34383:ve,10754:ve,12288:ve,12289:ve,12290:ve,12291:ve,12292:ve,12293:ve,12294:ve,12295:ve,3333:Le,3317:Le,37440:Le,37441:Le,37443:Le,3330:Le,3332:Le,3331:Le,3314:Le,32878:Le,3316:Le,3315:Le,32877:Le,framebuffer:(t,e)=>{const i=e&&"handle"in e?e.handle:e;return t.bindFramebuffer(36160,i)},blend:(t,e)=>e?t.enable(3042):t.disable(3042),blendColor:(t,e)=>t.blendColor(...e),blendEquation:(t,e)=>{const i=typeof e=="number"?[e,e]:e;t.blendEquationSeparate(...i)},blendFunc:(t,e)=>{const i=(e==null?void 0:e.length)===2?[...e,...e]:e;t.blendFuncSeparate(...i)},clearColor:(t,e)=>t.clearColor(...e),clearDepth:(t,e)=>t.clearDepth(e),clearStencil:(t,e)=>t.clearStencil(e),colorMask:(t,e)=>t.colorMask(...e),cull:(t,e)=>e?t.enable(2884):t.disable(2884),cullFace:(t,e)=>t.cullFace(e),depthTest:(t,e)=>e?t.enable(2929):t.disable(2929),depthFunc:(t,e)=>t.depthFunc(e),depthMask:(t,e)=>t.depthMask(e),depthRange:(t,e)=>t.depthRange(...e),dither:(t,e)=>e?t.enable(3024):t.disable(3024),derivativeHint:(t,e)=>{t.hint(35723,e)},frontFace:(t,e)=>t.frontFace(e),mipmapHint:(t,e)=>t.hint(33170,e),lineWidth:(t,e)=>t.lineWidth(e),polygonOffsetFill:(t,e)=>e?t.enable(32823):t.disable(32823),polygonOffset:(t,e)=>t.polygonOffset(...e),sampleCoverage:(t,e)=>t.sampleCoverage(e[0],e[1]||!1),scissorTest:(t,e)=>e?t.enable(3089):t.disable(3089),scissor:(t,e)=>t.scissor(...e),stencilTest:(t,e)=>e?t.enable(2960):t.disable(2960),stencilMask:(t,e)=>{e=Yo(e)?e:[e,e];const[i,n]=e;t.stencilMaskSeparate(1028,i),t.stencilMaskSeparate(1029,n)},stencilFunc:(t,e)=>{e=Yo(e)&&e.length===3?[...e,...e]:e;const[i,n,r,o,s,a]=e;t.stencilFuncSeparate(1028,i,n,r),t.stencilFuncSeparate(1029,o,s,a)},stencilOp:(t,e)=>{e=Yo(e)&&e.length===3?[...e,...e]:e;const[i,n,r,o,s,a]=e;t.stencilOpSeparate(1028,i,n,r),t.stencilOpSeparate(1029,o,s,a)},viewport:(t,e)=>t.viewport(...e)};function Se(t,e,i){return e[t]!==void 0?e[t]:i[t]}const eT={blendEquation:(t,e,i)=>t.blendEquationSeparate(Se(32777,e,i),Se(34877,e,i)),blendFunc:(t,e,i)=>t.blendFuncSeparate(Se(32969,e,i),Se(32968,e,i),Se(32971,e,i),Se(32970,e,i)),polygonOffset:(t,e,i)=>t.polygonOffset(Se(32824,e,i),Se(10752,e,i)),sampleCoverage:(t,e,i)=>t.sampleCoverage(Se(32938,e,i),Se(32939,e,i)),stencilFuncFront:(t,e,i)=>t.stencilFuncSeparate(1028,Se(2962,e,i),Se(2967,e,i),Se(2963,e,i)),stencilFuncBack:(t,e,i)=>t.stencilFuncSeparate(1029,Se(34816,e,i),Se(36003,e,i),Se(36004,e,i)),stencilOpFront:(t,e,i)=>t.stencilOpSeparate(1028,Se(2964,e,i),Se(2965,e,i),Se(2966,e,i)),stencilOpBack:(t,e,i)=>t.stencilOpSeparate(1029,Se(34817,e,i),Se(34818,e,i),Se(34819,e,i))},wc={enable:(t,e)=>t({[e]:!0}),disable:(t,e)=>t({[e]:!1}),pixelStorei:(t,e,i)=>t({[e]:i}),hint:(t,e,i)=>t({[e]:i}),useProgram:(t,e)=>t({35725:e}),bindRenderbuffer:(t,e,i)=>t({36007:i}),bindTransformFeedback:(t,e,i)=>t({36389:i}),bindVertexArray:(t,e)=>t({34229:e}),bindFramebuffer:(t,e,i)=>{switch(e){case 36160:return t({36006:i,36010:i});case 36009:return t({36006:i});case 36008:return t({36010:i});default:return null}},bindBuffer:(t,e,i)=>{const n={34962:[34964],36662:[36662],36663:[36663],35051:[35053],35052:[35055]}[e];return n?t({[n]:i}):{valueChanged:!0}},blendColor:(t,e,i,n,r)=>t({32773:new Float32Array([e,i,n,r])}),blendEquation:(t,e)=>t({32777:e,34877:e}),blendEquationSeparate:(t,e,i)=>t({32777:e,34877:i}),blendFunc:(t,e,i)=>t({32969:e,32968:i,32971:e,32970:i}),blendFuncSeparate:(t,e,i,n,r)=>t({32969:e,32968:i,32971:n,32970:r}),clearColor:(t,e,i,n,r)=>t({3106:new Float32Array([e,i,n,r])}),clearDepth:(t,e)=>t({2931:e}),clearStencil:(t,e)=>t({2961:e}),colorMask:(t,e,i,n,r)=>t({3107:[e,i,n,r]}),cullFace:(t,e)=>t({2885:e}),depthFunc:(t,e)=>t({2932:e}),depthRange:(t,e,i)=>t({2928:new Float32Array([e,i])}),depthMask:(t,e)=>t({2930:e}),frontFace:(t,e)=>t({2886:e}),lineWidth:(t,e)=>t({2849:e}),polygonOffset:(t,e,i)=>t({32824:e,10752:i}),sampleCoverage:(t,e,i)=>t({32938:e,32939:i}),scissor:(t,e,i,n,r)=>t({3088:new Int32Array([e,i,n,r])}),stencilMask:(t,e)=>t({2968:e,36005:e}),stencilMaskSeparate:(t,e,i)=>t({[e===1028?2968:36005]:i}),stencilFunc:(t,e,i,n)=>t({2962:e,2967:i,2963:n,34816:e,36003:i,36004:n}),stencilFuncSeparate:(t,e,i,n,r)=>t({[e===1028?2962:34816]:i,[e===1028?2967:36003]:n,[e===1028?2963:36004]:r}),stencilOp:(t,e,i,n)=>t({2964:e,2965:i,2966:n,34817:e,34818:i,34819:n}),stencilOpSeparate:(t,e,i,n,r)=>t({[e===1028?2964:34817]:i,[e===1028?2965:34818]:n,[e===1028?2966:34819]:r}),viewport:(t,e,i,n,r)=>t({2978:[e,i,n,r]})},rt=(t,e)=>t.isEnabled(e),kc={3042:rt,2884:rt,2929:rt,3024:rt,32823:rt,32926:rt,32928:rt,3089:rt,2960:rt,35977:rt},tT=new Set([34016,36388,36387,35983,35368,34965,35739,35738,3074,34853,34854,34855,34856,34857,34858,34859,34860,34861,34862,34863,34864,34865,34866,34867,34868,35097,32873,35869,32874,34068]);function zu(t,e){var r;if(nT(e))return;const i={};for(const o in e){const s=Number(o),a=J_[o];a&&(typeof a=="string"?i[a]=!0:a(t,e[o],s))}const n=(r=t.lumaState)==null?void 0:r.cache;if(n)for(const o in i){const s=eT[o];s(t,e,n)}}function iT(t,e=oa){if(typeof e=="number"){const r=e,o=kc[r];return o?o(t,r):t.getParameter(r)}const i=Array.isArray(e)?e:Object.keys(e),n={};for(const r of i){const o=kc[r];n[r]=o?o(t,Number(r)):t.getParameter(Number(r))}return n}function oP(t){zu(t,oa)}function nT(t){for(const e in t)return!1;return!0}function rT(t,e){if(t===e)return!0;if(Ec(t)&&Ec(e)&&t.length===e.length){for(let i=0;i<t.length;++i)if(t[i]!==e[i])return!1;return!0}return!1}function Ec(t){return Array.isArray(t)||ArrayBuffer.isView(t)}class Wr{constructor(e,i){S(this,"gl");S(this,"program",null);S(this,"stateStack",[]);S(this,"enable",!0);S(this,"cache",null);S(this,"log");S(this,"initialized",!1);this.gl=e,this.log=(i==null?void 0:i.log)||(()=>{}),this._updateCache=this._updateCache.bind(this),Object.seal(this)}static get(e){return e.lumaState}push(e={}){this.stateStack.push({})}pop(){const e=this.stateStack[this.stateStack.length-1];zu(this.gl,e),this.stateStack.pop()}trackState(e,i){if(this.cache=i!=null&&i.copyState?iT(e):Object.assign({},oa),this.initialized)throw new Error("WebGLStateTracker");this.initialized=!0,this.gl.lumaState=this,sT(e);for(const n in wc){const r=wc[n];oT(e,n,r)}Ic(e,"getParameter"),Ic(e,"isEnabled")}_updateCache(e){let i=!1,n;const r=this.stateStack.length>0?this.stateStack[this.stateStack.length-1]:null;for(const o in e){const s=e[o],a=this.cache[o];rT(s,a)||(i=!0,n=a,r&&!(o in r)&&(r[o]=a),this.cache[o]=s)}return{valueChanged:i,oldValue:n}}}function Ic(t,e){const i=t[e].bind(t);t[e]=function(r){if(r===void 0||tT.has(r))return i(r);const o=Wr.get(t);return r in o.cache||(o.cache[r]=i(r)),o.enable?o.cache[r]:i(r)},Object.defineProperty(t[e],"name",{value:`${e}-from-cache`,configurable:!1})}function oT(t,e,i){if(!t[e])return;const n=t[e].bind(t);t[e]=function(...o){const s=Wr.get(t),{valueChanged:a,oldValue:l}=i(s._updateCache,...o);return a&&n(...o),l},Object.defineProperty(t[e],"name",{value:`${e}-to-cache`,configurable:!1})}function sT(t){const e=t.useProgram.bind(t);t.useProgram=function(n){const r=Wr.get(t);r.program!==n&&(e(n),r.program=n)}}const hi=.001,ir=64,Dc=2**21,aT=1,lT=1e3,Lu=8,cT=4,Un=2;class dT{constructor(){this.pointsTextureSize=0,this.linksTextureSize=0,this.alpha=1,this.transform=M0(),this.screenSize=[0,0],this.mousePosition=[0,0],this.screenMousePosition=[0,0],this.searchArea=[[0,0],[0,0]],this.isSimulationRunning=!1,this.simulationProgress=0,this.maxPointSize=ir,this.hoveredPoint=void 0,this.focusedPoint=void 0,this.draggingPointIndex=void 0,this.hoveredLinkIndex=void 0,this.hostHoveredPointIndex=void 0,this.hostHoveredLinkIndex=void 0,this.worldOrigin=[Re.spaceSize/2,Re.spaceSize/2],this.isSpaceKeyPressed=!1,this.webglMaxTextureSize=16384,this.hoveredPointRingColor=[1,1,1,Yu],this.focusedPointRingColor=[1,1,1,Ku],this.outlinedPointRingColor=[1,1,1,1],this.outlinedPointRingShade=2,this.pointDefaultStrokeShade=0,this.pointDefaultStrokeRgba=void 0,this.hoveredLinkColor=[-1,-1,-1,-1],this.greyoutPointColor=[-1,-1,-1,-1],this.isDarkenGreyout=!1,this.isLinkHoveringEnabled=!1,this.alphaTarget=0,this.random=new Kd,this._referenceLength=Re.spaceSize,this._backgroundColor=[0,0,0,0],this.alphaDecay=e=>1-Math.pow(hi,1/e)}get referenceLength(){return this._referenceLength}get stepGuard(){return this._referenceLength}get kickSpan(){return 2*this._referenceLength}get infiniteInputEdge(){return this._referenceLength}get backgroundColor(){return this._backgroundColor}get transformationMatrix4x4(){const e=this.transform;if(e.length!==9)throw new Error(`Transform must be a 9-element array (3x3 matrix), got ${e.length} elements`);return[e[0],e[1],e[2],0,e[3],e[4],e[5],0,e[6],e[7],e[8],0,0,0,0,1]}set backgroundColor(e){this._backgroundColor=e;const i=Vu(e[0],e[1],e[2]);if(this.div){const n=i>.65?"black":"white";this.div.style.setProperty("--cosmosgl-attribution-color",n),this.div.style.setProperty("--cosmosgl-error-message-color",n),this.div.style.backgroundColor=`rgba(${e[0]*255}, ${e[1]*255}, ${e[2]*255}, ${e[3]})`}this.isDarkenGreyout=i<.65}addRandomSeed(e){this.random=this.random.clone(e)}getRandomFloat(e,i){return this.random.float(e,i)}adjustSpaceSize(e){(e<=0||!isFinite(e))&&(console.error(`Invalid spaceSize value: ${e}. Using default value of ${Re.spaceSize}`),e=Re.spaceSize);const i=2;e<i&&(console.warn(`spaceSize (${e}) is too small. Using minimum value of ${i}`),e=i),e!==Re.spaceSize&&console.warn(`spaceSize (${e}) is deprecated and goes away in the next major. It bounds nothing: it places the world origin, where gravity pulls, at spaceSize / 2, and scales the initial rescale and a few step guards. Leave it at the default (${Re.spaceSize}); a layout saved around another origin will need shifting when the key goes.`),e>Dc&&console.warn(`spaceSize (${e}) puts the world origin at ${e/2}, where float32 positions are too coarse for the simulation; keep spaceSize at most ${Dc}`),this._referenceLength=e,this.worldOrigin=[e/2,e/2]}setWebGLMaxTextureSize(e){this.webglMaxTextureSize=e}updateScreenSize(e,i){this.screenSize=[e,i]}scaleX(e){return e-this.worldOrigin[0]+this.screenSize[0]/2}scaleY(e){return this.worldOrigin[1]-e+this.screenSize[1]/2}setHoveredPointRingColor(e){const i=We(e);this.hoveredPointRingColor[0]=i[0],this.hoveredPointRingColor[1]=i[1],this.hoveredPointRingColor[2]=i[2]}setFocusedPointRingColor(e){const i=We(e);this.focusedPointRingColor[0]=i[0],this.focusedPointRingColor[1]=i[1],this.focusedPointRingColor[2]=i[2]}setOutlinedPointRingColor(e){if(this.outlinedPointRingShade=e==="auto"?0:e==="darken"?-1:e==="lighten"?1:2,this.outlinedPointRingShade!==2)return;const i=We(e);this.outlinedPointRingColor[0]=i[0],this.outlinedPointRingColor[1]=i[1],this.outlinedPointRingColor[2]=i[2],this.outlinedPointRingColor[3]=i[3]}setPointDefaultStrokeColor(e){e==="auto"||e==="darken"||e==="lighten"?(this.pointDefaultStrokeShade=e==="auto"?0:e==="darken"?-1:1,this.pointDefaultStrokeRgba=void 0):(this.pointDefaultStrokeShade=2,this.pointDefaultStrokeRgba=We(e))}setGreyoutPointColor(e){if(e===void 0){this.greyoutPointColor=[-1,-1,-1,-1];return}const i=We(e);this.greyoutPointColor[0]=i[0],this.greyoutPointColor[1]=i[1],this.greyoutPointColor[2]=i[2],this.greyoutPointColor[3]=i[3]}updateLinkHoveringEnabled(e){this.isLinkHoveringEnabled=!!(e.onLinkClick||e.onLinkContextMenu||e.onLinkMouseOver||e.onLinkMouseOut),this.isLinkHoveringEnabled||(this.hoveredLinkIndex=void 0)}setHoveredLinkColor(e){if(e===void 0){this.hoveredLinkColor=[-1,-1,-1,-1];return}const i=We(e);this.hoveredLinkColor[0]=i[0],this.hoveredLinkColor[1]=i[1],this.hoveredLinkColor[2]=i[2],this.hoveredLinkColor[3]=i[3]}setFocusedPoint(e){e!==void 0?this.focusedPoint={index:e}:this.focusedPoint=void 0}addAlpha(e){return(this.alphaTarget-this.alpha)*this.alphaDecay(e)}}const Wu=t=>Array.isArray(t);function We(t){let e;if(Wu(t))e=t;else{const i=wt(t),n=i==null?void 0:i.rgb();e=[((n==null?void 0:n.r)??0)/255,((n==null?void 0:n.g)??0)/255,((n==null?void 0:n.b)??0)/255,(i==null?void 0:i.opacity)??1]}return e}function Vu(t,e,i){return .2126*t+.7152*e+.0722*i}function ze(t,e,i=0,n=0,r,o){return t.readPixelsToArrayWebGL(e,{sourceX:i,sourceY:n,sourceWidth:r,sourceHeight:o})}function Hu(){const t=new Uint32Array(2);return crypto.getRandomValues(t),Array.from(t,e=>e.toString(36).padStart(7,"0")).join("")}function Rs(t,e){const i=[],n=Math.min(t.length/4,e??1/0);for(let r=0;r<n;r+=1)t[r*4]!==0&&i.push(r);return i}function sa(t,e){switch(t.info.type){case"webgl":{const i=t.gl,n=i.getParameter(i.ALIASED_POINT_SIZE_RANGE);return((n==null?void 0:n[1])??ir)/e}case"webgpu":return ir/e;default:return ir/e}}function $u(t,e,i){return Math.min(Math.max(t,e),i)}function ei(t){return t!=null&&!Number.isNaN(t)}function Ue(t,e){return Number.isNaN(t[e*2])||Number.isNaN(t[e*2+1])}function Xu(t,e){return N0.sanitize(t,{ALLOWED_TAGS:["a","b","i","em","strong","span","div","p","br"],ALLOWED_ATTR:["href","target","class","id","style"],ALLOW_DATA_ATTR:!1,...e})}var Vr=(t=>(t[t.Circle=0]="Circle",t[t.Square=1]="Square",t[t.Triangle=2]="Triangle",t[t.Diamond=3]="Diamond",t[t.Pentagon=4]="Pentagon",t[t.Hexagon=5]="Hexagon",t[t.Star=6]="Star",t[t.Cross=7]="Cross",t[t.None=8]="None",t))(Vr||{}),aa=(t=>(t[t.Solid=0]="Solid",t[t.Dashed=1]="Dashed",t[t.Dotted=2]="Dotted",t))(aa||{});const Fc=t=>{if(!t)return;const{offsets:e,neighbors:i,linkIndices:n}=t,r=new Array(e.length-1).fill(void 0);for(let o=0;o<r.length;o++){const s=e[o],a=e[o+1];if(s===a)continue;const l=new Array(a-s);for(let c=s;c<a;c++)l[c-s]=[i[c],n[c]];r[o]=l}return r};class uT{constructor(e){this.hasPositiveStrokeWidth=!1,this.sourcePointsNumber=0,this.targetPointsNumber=0,this._isLinkGroupingStale=!0,this._isPointRenderOrderStale=!0,this._config=e}get hasPointStroke(){return this._config.pointDefaultStrokeWidth>0||this.hasPositiveStrokeWidth}get pointsNumber(){return this.pointPositions&&this.pointPositions.length/2}get linksNumber(){return this.links&&this.links.length/2}get sourceIndexToTargetIndices(){return this._sourceIndexToTargetIndices??(this._sourceIndexToTargetIndices=Fc(this.linksBySource)),this._sourceIndexToTargetIndices}get targetIndexToSourceIndices(){return this._targetIndexToSourceIndices??(this._targetIndexToSourceIndices=Fc(this.linksByTarget)),this._targetIndexToSourceIndices}get defaultRgba(){return this._defaultRgba??(this._defaultRgba=We(this._config.pointDefaultColor)),this._defaultRgba}get inputLinks(){return this._inputLinks}get inputPointRenderOrder(){return this._inputPointRenderOrder}get linkDefaultRgba(){return this._linkDefaultRgba??(this._linkDefaultRgba=[...We(this._config.linkDefaultColor)]),this._linkDefaultRgba}set inputLinks(e){this._inputLinks=e,this._isLinkGroupingStale=!0}set inputPointRenderOrder(e){this._inputPointRenderOrder=e,this._isPointRenderOrderStale=!0}invalidateLinkDefaultColor(){this._linkDefaultRgba=void 0}getResolvedLinkColorChannel(e,i){var n;const r=(n=this.linkColors)==null?void 0:n[e*4+i];return ei(r)?r:this.linkDefaultRgba[i]}getResolvedLinkWidth(e){var i;const n=(i=this.linkWidths)==null?void 0:i[e];return ei(n)?n:this._config.linkDefaultWidth}updatePoints(){this.inputPointPositions!==void 0&&this.inputPointPositions.length%2!==0&&(console.warn(`Invalid point positions length: ${this.inputPointPositions.length}. The array must hold [x, y] pairs — the trailing value was ignored.`),this.inputPointPositions=this.inputPointPositions.subarray(0,this.inputPointPositions.length-1)),this.pointPositions!==this.inputPointPositions&&(this.sourcePointsNumber=this.pointPositions?this.pointPositions.length/2:0,this.pointPositions=this.inputPointPositions,this.targetPointsNumber=this.pointPositions?this.pointPositions.length/2:0)}updatePointColor(){if(this.pointsNumber===void 0){this.pointColors=void 0;return}this._defaultRgba=void 0,this.inputPointColors===void 0||this.inputPointColors.length/4!==this.pointsNumber?this.pointColors=new Float32Array(this.pointsNumber*4).fill(NaN):this.pointColors=this.inputPointColors}getResolvedPointColorChannel(e,i){var n;const r=(n=this.pointColors)==null?void 0:n[e*4+i];return ei(r)?r:this.pointPositions&&Ue(this.pointPositions,e)?Hr:this.defaultRgba[i]}updatePointSize(){if(this.pointsNumber===void 0){this.pointSizes=void 0;return}this.inputPointSizes===void 0||this.inputPointSizes.length!==this.pointsNumber?this.pointSizes=new Float32Array(this.pointsNumber).fill(NaN):this.pointSizes=this.inputPointSizes}getResolvedPointSize(e){var i;return this.resolvePointSize(e,(i=this.pointSizes)==null?void 0:i[e])}resolvePointSize(e,i){return ei(i)?i:this.pointPositions&&Ue(this.pointPositions,e)?ca:this._config.pointDefaultSize}updatePointStrokeColor(){if(this.pointsNumber===void 0){this.pointStrokeColors=void 0;return}this.inputPointStrokeColors===void 0||this.inputPointStrokeColors.length/4!==this.pointsNumber?this.pointStrokeColors=new Float32Array(this.pointsNumber*4).fill(NaN):this.pointStrokeColors=this.inputPointStrokeColors}updatePointStrokeWidth(){if(this.pointsNumber===void 0){this.pointStrokeWidths=void 0;return}this.inputPointStrokeWidths===void 0||this.inputPointStrokeWidths.length!==this.pointsNumber?(this.pointStrokeWidths=new Float32Array(this.pointsNumber).fill(NaN),this.hasPositiveStrokeWidth=!1):(this.pointStrokeWidths=this.inputPointStrokeWidths,this.hasPositiveStrokeWidth=this.pointStrokeWidths.some(e=>e>0))}updatePointShape(){if(this.pointsNumber===void 0){this.pointShapes=void 0;return}const{pointDefaultShape:e}=this._config,i=typeof e=="string"?Number(e):e,n=Number.isInteger(i)&&i>=0&&i<=8?i:Re.pointDefaultShape;if(this.inputPointShapes===void 0||this.inputPointShapes.length!==this.pointsNumber)this.pointShapes=new Float32Array(this.pointsNumber).fill(n);else{this.pointShapes=new Float32Array(this.inputPointShapes);const r=this.pointShapes;for(let o=0;o<r.length;o++){const s=r[o]??-1;(!Number.isInteger(s)||s<0||s>8)&&(r[o]=n)}}}updatePointImageIndices(){if(this.pointsNumber===void 0){this.pointImageIndices=void 0;return}if(this.inputPointImageIndices===void 0||this.inputPointImageIndices.length!==this.pointsNumber)this.pointImageIndices=new Float32Array(this.pointsNumber).fill(-1);else{const e=new Float32Array(this.inputPointImageIndices);for(let i=0;i<e.length;i++){const n=e[i],r=n===void 0?NaN:n;!Number.isFinite(r)||r<0?e[i]=-1:e[i]=Math.trunc(r)}this.pointImageIndices=e}}updatePointImageSizes(){if(this.pointsNumber===void 0){this.pointImageSizes=void 0;return}if(this.inputPointImageSizes===void 0||this.inputPointImageSizes.length!==this.pointsNumber){this.pointImageSizes=new Float32Array(this.pointsNumber);for(let e=0;e<this.pointsNumber;e++)this.pointImageSizes[e]=this.getResolvedPointSize(e)}else{this.pointImageSizes=new Float32Array(this.inputPointImageSizes);for(let e=0;e<this.pointImageSizes.length;e++)ei(this.pointImageSizes[e])||(this.pointImageSizes[e]=this.getResolvedPointSize(e))}}updatePointRenderOrder(){if(!this._isPointRenderOrderStale&&this._pointRenderOrderPointsNumber===this.pointsNumber)return;this._isPointRenderOrderStale=!1,this._pointRenderOrderPointsNumber=this.pointsNumber;const e=this.pointsNumber??0,i=this._inputPointRenderOrder;if(!i||i.length===0||e===0){this.pointRenderOrder=void 0;return}const n=new Uint32Array(e),r=new Uint8Array(e);let o=e;for(let l=i.length-1;l>=0;l--){const c=i[l];!this.isPointIndex(c)||r[c]||(r[c]=1,n[--o]=c)}let s=0;for(let l=0;l<e&&s<o;l++)r[l]||(n[s++]=l);let a=!0;for(let l=0;l<e;l++)if(n[l]!==l){a=!1;break}this.pointRenderOrder=a?void 0:n}pointDrawsImage(e){var i,n;const r=((i=this.pointImageIndices)==null?void 0:i[e])??-1;return r>=0&&r<(((n=this.inputImageData)==null?void 0:n.length)??0)}getResolvedPointFootprint(e,i){var n;const r=this.pointDrawsImage(e)?(n=this.pointImageSizes)==null?void 0:n[e]:void 0;return Math.max(i??this.getResolvedPointSize(e),r??0)}isPointIndex(e){return e!==void 0&&Number.isInteger(e)&&e>=0&&e<(this.pointsNumber??0)}updateLinks(){this.inputLinks!==void 0&&this.inputLinks.length%2!==0&&(console.warn(`Invalid links length: ${this.inputLinks.length}. The array must hold [source, target] pairs — the trailing value was ignored.`),this.inputLinks=this.inputLinks.subarray(0,this.inputLinks.length-1)),this.links=this.inputLinks}updateLinkColor(){var e;if(this.linksNumber===void 0){this.linkColors=void 0;return}this.linkColors=((e=this.inputLinkColors)==null?void 0:e.length)===this.linksNumber*4?this.inputLinkColors:new Float32Array(this.linksNumber*4).fill(NaN)}updateLinkWidth(){var e;if(this.linksNumber===void 0){this.linkWidths=void 0;return}this.linkWidths=((e=this.inputLinkWidths)==null?void 0:e.length)===this.linksNumber?this.inputLinkWidths:new Float32Array(this.linksNumber).fill(NaN)}updateLinkStyles(){if(this.linksNumber===void 0){this.linkStyles=void 0;return}const{linkDefaultStyle:e}=this._config,i=typeof e=="string"?Number(e):e,n=Number.isInteger(i)&&i>=0&&i<=2?i:Re.linkDefaultStyle;if(this.inputLinkStyles===void 0||this.inputLinkStyles.length!==this.linksNumber)this.linkStyles=new Float32Array(this.linksNumber).fill(n);else{this.linkStyles=new Float32Array(this.inputLinkStyles);const r=this.linkStyles;for(let o=0;o<r.length;o++){const s=r[o]??-1;(!Number.isInteger(s)||s<0||s>2)&&(r[o]=n)}}}updateArrows(){if(this.linksNumber===void 0){this.linkArrows=void 0;return}const e=this._config.linkDefaultArrows;this.linkArrowsBoolean===void 0||this.linkArrowsBoolean.length!==this.linksNumber?this.linkArrows=new Array(this.linksNumber).fill(+e):this.linkArrows=this.linkArrowsBoolean.map(i=>+i)}updateLinkStrength(){this.linksNumber===void 0&&(this.linkStrength=void 0),this.inputLinkStrength===void 0||this.inputLinkStrength.length!==this.linksNumber?this.linkStrength=void 0:this.linkStrength=this.inputLinkStrength}updateClusters(){if(this.pointsNumber===void 0){this.pointClusters=void 0,this.clusterPositions=void 0;return}this.inputPointClusters===void 0||this.inputPointClusters.length!==this.pointsNumber?this.pointClusters=void 0:this.pointClusters=this.inputPointClusters,this.inputClusterPositions===void 0?this.clusterPositions=void 0:this.clusterPositions=this.inputClusterPositions,this.inputClusterStrength===void 0||this.inputClusterStrength.length!==this.pointsNumber?this.clusterStrength=void 0:this.clusterStrength=this.inputClusterStrength}updateAttractors(){if(this.pointsNumber===void 0){this.pointAttractors=void 0,this.pointAttractorStrength=void 0;return}this.inputPointAttractors===void 0||this.inputPointAttractors.length!==this.pointsNumber*2?this.pointAttractors=void 0:this.pointAttractors=this.inputPointAttractors,this.inputPointAttractorStrength===void 0||this.inputPointAttractorStrength.length!==this.pointsNumber?this.pointAttractorStrength=void 0:this.pointAttractorStrength=this.inputPointAttractorStrength}update(){this.updatePoints(),this.updatePointColor(),this.updatePointSize(),this.updatePointStrokeColor(),this.updatePointStrokeWidth(),this.updatePointShape(),this.updatePointImageIndices(),this.updatePointImageSizes(),this.updatePointRenderOrder(),this.updateLinks(),this.updateLinkColor(),this.updateLinkWidth(),this.updateArrows(),this.updateLinkStyles(),this.updateLinkStrength(),this.updateClusters(),this.updateAttractors(),(this._isLinkGroupingStale||this._linkGroupingPointsNumber!==this.pointsNumber)&&(this._groupLinksByPoint(),this._calculateDegrees())}getNeighboringPointIndices(e){const i=Array.isArray(e)?e:[e],n=new Set,r=[this.linksBySource,this.linksByTarget];for(const o of i)if(this.isPointIndex(o))for(const s of r){if(!s)continue;const{offsets:a,neighbors:l}=s,c=a[o+1];for(let d=a[o];d<c;d++)n.add(l[d])}return[...n]}getConnectedLinkIndices(e){const i=Array.isArray(e)?e:[e],n=new Set(i),r=[];if(!this.linksBySource)return r;const{offsets:o,neighbors:s,linkIndices:a}=this.linksBySource;for(const l of n){if(!this.isPointIndex(l))continue;const c=o[l+1];for(let d=o[l];d<c;d++)n.has(s[d])&&r.push(a[d])}return r}getConnectedPointIndices(e){const i=Array.isArray(e)?e:[e],n=new Set;if(this.links===void 0)return[];const r=this.linksNumber??0;for(const o of i){if(!Number.isInteger(o)||o<0||o>=r)continue;const s=this.links[o*2],a=this.links[o*2+1];!this.isPointIndex(s)||!this.isPointIndex(a)||(n.add(s),n.add(a))}return[...n]}_groupLinksByPoint(){const{links:e,linksNumber:i,pointsNumber:n}=this;if(this._isLinkGroupingStale=!1,this._linkGroupingPointsNumber=n,this._sourceIndexToTargetIndices=void 0,this._targetIndexToSourceIndices=void 0,e===void 0||i===void 0||n===void 0){this.linksBySource=void 0,this.linksByTarget=void 0;return}const r=new Uint32Array(n+1),o=new Uint32Array(n+1);for(let u=0;u<i;u++){const h=e[u*2],p=e[u*2+1];!this.isPointIndex(h)||!this.isPointIndex(p)||(r[h+1]=r[h+1]+1,o[p+1]=o[p+1]+1)}for(let u=0;u<n;u++)r[u+1]=r[u+1]+r[u],o[u+1]=o[u+1]+o[u];const s=r[n],a={offsets:r,neighbors:new Uint32Array(s),linkIndices:new Uint32Array(s)},l={offsets:o,neighbors:new Uint32Array(s),linkIndices:new Uint32Array(s)},c=r.slice(0,n),d=o.slice(0,n);for(let u=0;u<i;u++){const h=e[u*2],p=e[u*2+1];if(!this.isPointIndex(h)||!this.isPointIndex(p))continue;const g=c[h];c[h]=g+1,a.neighbors[g]=p,a.linkIndices[g]=u;const y=d[p];d[p]=y+1,l.neighbors[y]=h,l.linkIndices[y]=u}this.linksBySource=a,this.linksByTarget=l}_calculateDegrees(){var e,i;const n=this.pointsNumber;if(n===void 0){this.degree=void 0,this.inDegree=void 0,this.outDegree=void 0;return}this.degree=new Array(n).fill(0),this.inDegree=new Array(n).fill(0),this.outDegree=new Array(n).fill(0);const r=(e=this.linksBySource)==null?void 0:e.offsets,o=(i=this.linksByTarget)==null?void 0:i.offsets;if(!(!r||!o))for(let s=0;s<n;s++){const a=o[s+1]-o[s],l=r[s+1]-r[s];this.inDegree[s]=a,this.outDegree[s]=l,this.degree[s]=a+l}}}var te=(t=>(t.Positions="positions",t.PointColors="pointColors",t.PointSizes="pointSizes",t.PointStrokeColors="pointStrokeColors",t.PointStrokeWidths="pointStrokeWidths",t.LinkColors="linkColors",t.LinkWidths="linkWidths",t))(te||{}),la=(t=>(t.Linear="linear",t.QuadIn="quad-in",t.QuadOut="quad-out",t.QuadInOut="quad-in-out",t.CubicIn="cubic-in",t.CubicOut="cubic-out",t.CubicInOut="cubic-in-out",t.SinIn="sin-in",t.SinOut="sin-out",t.SinInOut="sin-in-out",t.ExpIn="exp-in",t.ExpOut="exp-out",t.ExpInOut="exp-in-out",t.CircleIn="circle-in",t.CircleOut="circle-out",t.CircleInOut="circle-in-out",t))(la||{});const hT={linear:wd,"quad-in":kd,"quad-out":Ed,"quad-in-out":Id,"cubic-in":Sg,"cubic-out":xg,"cubic-in-out":Dd,"sin-in":vg,"sin-out":yg,"sin-in-out":_g,"exp-in":Tg,"exp-out":bg,"exp-in-out":Pg,"circle-in":Cg,"circle-out":Ag,"circle-in-out":Rg};class fT{constructor(e){this.progress=1,this.startTime=0,this.pendingProperties=new Set,this.activeProperties=new Set,this.activeDuration=0,this.config=e}get duration(){return this.overrideDuration??this.config.transitionDuration}get isPending(){return this.pendingProperties.size>0}get isActive(){return this.activeProperties.size>0}setDurationOverride(e){this.overrideDuration=e!==void 0&&Number.isFinite(e)?e:void 0}isPendingFor(e){return this.pendingProperties.has(e)}isActiveFor(e){return this.activeProperties.has(e)}queue(e){this.pendingProperties.add(e)}dequeueAll(){this.pendingProperties.clear()}dequeue(e){this.pendingProperties.delete(e)}start(){var e,i,n,r;const o=this.duration;if(this.overrideDuration=void 0,!!this.isPending){if(o<=0){const s=this.isActive;this.pendingProperties.clear(),this.clearActiveCycle(),s&&((i=(e=this.config).onTransitionEnd)==null||i.call(e,!0));return}this.isActive&&this.end(!0),this.activeDuration=o,this.startTime=performance.now(),this.progress=0,this.activeProperties=new Set(this.pendingProperties),this.pendingProperties.clear(),(r=(n=this.config).onTransitionStart)==null||r.call(n)}}step(){var e,i;if(!this.isActive)return;const n=this.activeDuration;if(n<=0){this.end(!0);return}const r=Math.min((performance.now()-this.startTime)/n,1),o=this.applyEasing(r);this.progress=o,(i=(e=this.config).onTransition)==null||i.call(e,o),r>=1&&this.end(!1)}end(e){var i,n;this.isActive&&(this.clearActiveCycle(),(n=(i=this.config).onTransitionEnd)==null||n.call(i,e))}abort(){this.pendingProperties.clear(),this.overrideDuration=void 0,this.clearActiveCycle()}applyEasing(e){return(hT[this.config.transitionEasing]??wd)(e)}clearActiveCycle(){this.startTime=0,this.progress=1,this.activeProperties.clear()}}const Re={enableSimulation:!0,enableRenderLoop:!0,transitionDuration:800,transitionEasing:la.CubicInOut,backgroundColor:"#222222",spaceSize:4096,pointDefaultColor:"#b3b3b3",pointDefaultSize:4,pointDefaultShape:Vr.Circle,pointOpacity:1,pointGreyoutOpacity:void 0,pointGreyoutColor:void 0,pointSizeScale:1,pointDefaultStrokeWidth:0,pointDefaultStrokeColor:"auto",pointStrokeContrast:.03,pointOcclusionCulling:!0,scalePointsOnZoom:!1,hoveredPointCursor:"auto",renderHoveredPointRing:!1,hoveredPointRingColor:"white",focusedPointRingColor:"white",focusedPointIndex:void 0,pointSelectionMode:"touch",highlightedPointIndices:void 0,outlinedPointIndices:void 0,outlinedPointRingColor:"white",outlinedPointRingContrast:.1,renderLinks:!0,linkDefaultColor:"#666666",linkDefaultWidth:1,linkDefaultStyle:aa.Solid,linkDashLength:8,linkDashGap:4,linkColorInterpolateFromEndpoints:!1,linkOpacity:1,linkGreyoutOpacity:.1,linkWidthScale:1,scaleLinksOnZoom:!1,linkBlending:!0,curvedLinks:!1,curvedLinkSegments:19,curvedLinkWeight:.8,curvedLinkControlPointDistance:.5,linkDefaultArrows:!1,linkArrowsSizeScale:1,linkVisibilityDistanceRange:[50,150],linkVisibilityMinTransparency:.25,hoveredLinkCursor:"auto",hoveredLinkColor:void 0,hoveredLinkWidthIncrease:5,highlightedLinkIndices:void 0,focusedLinkIndex:void 0,focusedLinkWidthIncrease:5,simulationDecay:5e3,simulationGravity:.25,simulationCenter:0,simulationRepulsion:1,simulationRepulsionSamples:void 0,simulationRepulsionTheta:1.15,simulationRepulsionQuality:"auto",simulationLinkSpring:1,simulationLinkDistance:10,simulationLinkDistRandomVariationRange:[1,1.2],simulationRepulsionFromMouse:2,simulationFriction:.85,simulationCluster:.1,simulationAttractor:.1,simulationCollision:0,simulationCollisionRadius:void 0,simulationCollisionPadding:0,simulationCollisionIterations:1,simulationCollisionCooling:0,enableRightClickRepulsion:!1,onSimulationStart:void 0,onSimulationTick:void 0,onSimulationEnd:void 0,onSimulationPause:void 0,onSimulationUnpause:void 0,onTransitionStart:void 0,onTransition:void 0,onTransitionEnd:void 0,onClick:void 0,onPointClick:void 0,onLinkClick:void 0,onBackgroundClick:void 0,onContextMenu:void 0,onPointContextMenu:void 0,onLinkContextMenu:void 0,onBackgroundContextMenu:void 0,onMouseMove:void 0,onPointMouseOver:void 0,onPointMouseOut:void 0,onLinkMouseOver:void 0,onLinkMouseOut:void 0,onZoomStart:void 0,onZoom:void 0,onZoomEnd:void 0,onDragStart:void 0,onDrag:void 0,onDragEnd:void 0,showFPSMonitor:!1,pixelRatio:typeof window<"u"&&window.devicePixelRatio||2,enableZoom:!0,enableSimulationDuringZoom:!1,initialZoomLevel:void 0,enableDrag:!1,fitViewOnInit:!0,fitViewDelay:250,fitViewPadding:.1,fitViewDuration:250,fitViewByPointsInRect:void 0,fitViewByPointIndices:void 0,pointSamplingDistance:100,linkSamplingDistance:100,randomSeed:void 0,rescalePositions:void 0,attribution:""},Yu=.7,Ku=.95,ca=0,Hr=0,da=1,ju=1.3,ua=64,qu=2;function ha(){const t={};for(const[e,i]of Object.entries(Re))t[e]=Array.isArray(i)?[...i]:i;return t}function pT(t){Object.assign(t,ha())}const ws=t=>typeof t=="number"&&Number.isSafeInteger(t)&&t>=qu&&t<=ua;function _r(t){const e=t.simulationRepulsionSamples;if(e!==void 0&&!ws(e))throw new RangeError(`simulationRepulsionSamples must be an integer from ${qu} to ${ua}`)}function Ki(t,e,i=!1){_r(e);const n={};for(const[r,o]of Object.entries(e))if(o!==void 0)n[r]=o;else if(i){const s=Re[r];n[r]=Array.isArray(s)?[...s]:s}Object.assign(t,n)}const gT=`
  #gl-bench {
    position:absolute;
    right:0;
    top:0;
    z-index:1000;
    -webkit-user-select: none;
    -moz-user-select: none;
    user-select: none;
  }
  #gl-bench div {
    position: relative;
    display: block;
    margin: 4px;
    padding: 0 7px 0 10px;
    background: #5f69de;
    border-radius: 15px;
    cursor: pointer;
    opacity: 0.9;
  }
  #gl-bench svg {
    height: 60px;
    margin: 0 -1px;
  }
  #gl-bench text {
    font-size: 12px;
    font-family: Helvetica,Arial,sans-serif;
    font-weight: 700;
    dominant-baseline: middle;
    text-anchor: middle;
  }
  #gl-bench .gl-mem {
    font-size: 9px;
  }
  #gl-bench line {
    stroke-width: 5;
    stroke: #112211;
    stroke-linecap: round;
  }
  #gl-bench polyline {
    fill: none;
    stroke: #112211;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-width: 3.5;
  }
  #gl-bench rect {
    fill: #8288e4;
  }
  #gl-bench .opacity {
    stroke: #8288e4;
  }
`;class Nc{constructor(e,i){this.container=i??document.body,this.destroy();const n=e.getContext("webgl")||e.getContext("experimental-webgl");this.bench=new AS(n,{css:gT,dom:this.container})}begin(){var e;(e=this.bench)==null||e.begin("frame")}end(e){var i,n;(i=this.bench)==null||i.end("frame"),(n=this.bench)==null||n.nextFrame(e)}destroy(){var e,i;this.bench=void 0,(e=this.container.querySelector(":scope > #gl-bench"))==null||e.remove(),(i=this.container.querySelector(":scope > #gl-bench-style"))==null||i.remove()}}const G=Object.freeze({blend:!1,depthWriteEnabled:!1,depthCompare:"always",stencilCompare:"always",cullMode:"none",frontFace:"ccw"});class ct{constructor(e,i,n,r,o){this._debugRandomNumber=Math.floor(Math.random()*1e3),this.device=e,this.config=i,this.store=n,this.data=r,o&&(this.points=o)}}const mT=`
vec2 conicParametricCurve(vec2 A, vec2 B, vec2 ControlPoint, float t, float w) {
  vec2 divident = (1.0 - t) * (1.0 - t) * A + 2.0 * (1.0 - t) * t * w * ControlPoint + t * t * B;
  float divisor = (1.0 - t) * (1.0 - t) + 2.0 * (1.0 - t) * t * w + t * t;
  return divident / divisor;
}
`,Mc={name:"conicParametricCurve",vs:mT},ST=`
vec3 encodePickingColor(float index) {
  float i = index + 1.0;
  return vec3(mod(i, 256.0), mod(floor(i / 256.0), 256.0), floor(i / 65536.0)) / 255.0;
}
`,Zu={name:"pickingColor",fs:ST},xT=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec4 rgbaColor;
in vec2 pos;
in float arrowLength;
in float useArrow;
in float smoothing;
in float arrowWidthFactor;
in float linkIndex;
flat in float vLinkStyle;
flat in float vLinkDashSpan;
flat in float vLinkDashWidth;
flat in vec4 vEndpointColorA;
flat in vec4 vEndpointColorB;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform drawLineFragmentUniforms {
  float renderMode;
  float linkDashLength;
  float linkDashGap;
  float linkColorInterpolateFromEndpoints;
  float hoveredLinkIndex;
  vec4 hoveredLinkColor;
  float linkBlending;
  float pickingAlpha;
  float pickingIndexOffset;
} drawLineFrag;

#define renderMode drawLineFrag.renderMode
#define linkDashLength drawLineFrag.linkDashLength
#define linkDashGap drawLineFrag.linkDashGap
#define linkColorInterpolateFromEndpoints drawLineFrag.linkColorInterpolateFromEndpoints
#define hoveredLinkIndex drawLineFrag.hoveredLinkIndex
#define hoveredLinkColor drawLineFrag.hoveredLinkColor
#define linkBlending drawLineFrag.linkBlending
#define pickingAlpha drawLineFrag.pickingAlpha
#define pickingIndexOffset drawLineFrag.pickingIndexOffset
#else
// renderMode: 0.0 = normal rendering, 1.0 = index buffer rendering for picking, 3.0 = host picking colors
uniform float renderMode;
uniform float linkDashLength;
uniform float linkDashGap;
uniform float linkColorInterpolateFromEndpoints;
uniform float hoveredLinkIndex;
uniform vec4 hoveredLinkColor;
uniform float linkBlending;
uniform float pickingAlpha;
uniform float pickingIndexOffset;
#endif

out vec4 fragColor;

float map(float value, float min1, float max1, float min2, float max2) {
  return min2 + (value - min1) * (max2 - min2) / (max1 - min1);
}

// LinkStyle enum values (must match \`LinkStyle\` in modules/GraphData). Compared with
// exact equality, like the point shapes: the CPU sanitizer guarantees exact integers
// and vLinkStyle is flat, so an unknown future style matches nothing and renders solid.
const float LINK_STYLE_DASHED = 1.0;
const float LINK_STYLE_DOTTED = 2.0;

// Anti-aliased on/off mask for one dash period. \`phase\` is distance-along-line in px,
// \`on\` is the lit dash length, \`period\` is on + gap, \`aa\` is the smoothing half-width in px.
float strokeMask(float phase, float on, float period, float aa) {
  float m = mod(phase, period);
  return smoothstep(-aa, aa, m) * (1.0 - smoothstep(on - aa, on + aa, m));
}

void main() {
  // Geometric coverage only (stroke / arrow / dash). Color alpha is applied after.
  float coverage = 1.0;
  vec3 color = rgbaColor.rgb;

  // Arrowhead extent along the link (pos.x space) — used by the arrow rendering
  // and by the dash mask, which leaves the arrowhead solid.
  float end_arrow = 0.5 + arrowLength / 2.0;
  float start_arrow = end_arrow - arrowLength;

  // Gradient links: interpolate RGB from the source point color to the target point color
  // along the link. Opacity (visibility / greyout) still comes from rgbaColor.a.
  if (linkColorInterpolateFromEndpoints > 0.5) {
    color = mix(vEndpointColorA.rgb, vEndpointColorB.rgb, clamp(pos.x, 0.0, 1.0));
  }

  if (useArrow > 0.5) {
    // pos.y spans the quad, which is the arrow width plus a ramp. arrowWidthFactor is a fraction
    // of the arrow width alone, so edges derived from it scale by (1 - smoothing) = arrow / quad.
    float preRamp = 1.0 - smoothing;
    float bodyEdge = (0.5 - arrowWidthFactor / 2.0) * preRamp;
    float headBase = 0.5 * preRamp;
    // Body edge, ramp centred on it as for the plain stroke.
    float linkCoverage = smoothstep(bodyEdge + smoothing / 2.0, bodyEdge - smoothing / 2.0, abs(pos.y));
    float arrowCoverage = 1.0;
    if (pos.x > start_arrow && pos.x < start_arrow + arrowLength) {
      // Arrowhead taper, from headBase at its base to the centreline at its tip; ramp centred on it.
      float taper = headBase * (1.0 - map(pos.x, start_arrow, end_arrow, 0.0, 1.0));
      arrowCoverage = 1.0 - smoothstep(taper - smoothing / 2.0, taper + smoothing / 2.0, abs(pos.y));
      if (linkCoverage != arrowCoverage) {
        linkCoverage = max(linkCoverage, arrowCoverage);
      }
    }
    coverage = linkCoverage;
  } else coverage = smoothstep(0.5, 0.5 - smoothing, abs(pos.y));

  // Dashed / dotted stroke patterns. Applied to the visible pass only (renderMode == 0.0)
  // so that gaps stay fully pickable in the index pass. The arrowhead region is left solid.
  if (renderMode < 0.5 && (vLinkStyle == LINK_STYLE_DASHED || vLinkStyle == LINK_STYLE_DOTTED)) {
    bool inArrowHead = (useArrow > 0.5) && (pos.x > start_arrow) && (pos.x < end_arrow);
    if (!inArrowHead) {
      // Distance along the link in the dash pattern's space (screen px or world units; see the vertex shader).
      // fwidth() gives the screen-space rate of change, so the ramp is EDGE_RAMP_PX device pixels in either space.
      float phase = clamp(pos.x, 0.0, 1.0) * vLinkDashSpan;
      if (vLinkStyle == LINK_STYLE_DASHED) {
        float period = max(linkDashLength + linkDashGap, 0.001);
        // Half a ramp in the pattern's units: fwidth(phase) is the change in phase per device pixel.
        float aa = max(fwidth(phase), 1e-4) * (EDGE_RAMP_PX * 0.5);
        coverage *= strokeMask(phase, linkDashLength, period, aa);
      } else {
        // Dotted: round dots sized to the stroke, the quad less its ramp; spaced by diameter + gap.
        float diameter = vLinkDashWidth * (1.0 - smoothing);
        if (linkBlending < 0.5) {
          // Unblended keeps only pixels whose centre is inside the dot. A dot under √2 device
          // px can miss every pixel centre and vanish; at √2 it always holds one. Pattern units
          // per device pixel from the phase's gradient (the pattern space is isotropic).
          float pxInPattern = max(length(vec2(dFdx(phase), dFdy(phase))), 1e-4);
          diameter = max(diameter, 1.4142136 * pxInPattern);
        }
        float period = max(diameter + linkDashGap, 0.001);
        float localX = mod(phase, period) - period * 0.5;
        float localY = pos.y * vLinkDashWidth;
        float r = length(vec2(localX, localY));
        // Half a ramp in the pattern's units: fwidth(r) is the change in r per device pixel.
        float aa = max(fwidth(r), 1e-4) * (EDGE_RAMP_PX * 0.5);
        coverage *= 1.0 - smoothstep(diameter * 0.5 - aa, diameter * 0.5 + aa, r);
      }
    }
  }

  float opacity = rgbaColor.a * coverage;

  // Apply hover color if this is the hovered link and hover color is defined.
  // Done last — after the gradient and the dash mask — so hover wins over every
  // color source (per-link color from the vertex stage and the endpoint gradient
  // alike), while the dash pattern and AA stay intact in the hover color.
  if (hoveredLinkIndex == linkIndex && hoveredLinkColor.a > -0.5) {
    color = hoveredLinkColor.rgb;
    opacity *= hoveredLinkColor.a;
  }

  if (renderMode > 2.5) {
    // Host picking: the link's index and the host's alpha, where the stroke covers at
    // least half the fragment and the link is not fully transparent; dash gaps stay
    // pickable, as in the engine's own index pass
    if (coverage < 0.5 || rgbaColor.a <= 0.0) discard;
    fragColor = vec4(encodePickingColor(linkIndex + pickingIndexOffset), pickingAlpha);
  } else if (renderMode > 0.0) {
    if (opacity <= 0.0) discard;
    fragColor = vec4(linkIndex, 0.0, 0.0, 1.0);
  } else if (linkBlending < 0.5) {
    // Unblended: opaque, hard edges. Soft fringes would write full RGB with partial
    // alpha; canvas compositing treats that as premultiplied and the edge reads
    // brighter than the solid core. Every fade is centred on its geometric edge, so
    // coverage 0.5 is that edge: keep the pixels whose centre is inside the stroke.
    // The vertex stage keeps unblended strokes at least a device pixel wide.
    if (coverage < 0.5 || opacity <= 0.0) discard;
    fragColor = vec4(color, 1.0);
  } else {
    fragColor = vec4(color, opacity);
  }

}
`,vT=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec2 position, pointA, pointB;
in vec4 sourceColor;
in vec4 targetColor;
in float sourceWidth;
in float targetWidth;
in float arrow;
in float linkIndices;
in float linkStyle;

uniform highp sampler2D positionsTexture;
uniform highp sampler2D linkStatus;
uniform highp sampler2D exitTexture;
uniform highp sampler2D pointColorsTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform drawLineUniforms {
  mat4 transformationMatrix;
  float widthScale;
  float linkArrowsSizeScale;
  vec2 worldOrigin;
  vec2 screenSize;
  vec2 linkVisibilityDistanceRange;
  float linkVisibilityMinTransparency;
  float linkOpacity;
  float greyoutOpacity;
  float curvedWeight;
  float curvedLinkControlPointDistance;
  float curvedLinkSegments;
  float scaleLinksOnZoom;
  float maxPointSize;
  float renderMode;
  float hoveredLinkIndex;
  float hoveredLinkWidthIncrease;
  float isLinkHighlightingActive;
  float linkStatusTextureSize;
  float focusedLinkIndex;
  float focusedLinkWidthIncrease;
  float transitionProgress;
  float animateColors;
  float animateWidths;
  float animatePositions;
  vec4 pointDefaultColor;
  vec4 linkDefaultColor;
  float linkDefaultWidth;
  float linkColorInterpolateFromEndpoints;
  float linkBlending;
  float pixelRatio;
} drawLine;

#define transformationMatrix drawLine.transformationMatrix
#define widthScale drawLine.widthScale
#define linkArrowsSizeScale drawLine.linkArrowsSizeScale
#define worldOrigin drawLine.worldOrigin
#define screenSize drawLine.screenSize
#define linkVisibilityDistanceRange drawLine.linkVisibilityDistanceRange
#define linkVisibilityMinTransparency drawLine.linkVisibilityMinTransparency
#define linkOpacity drawLine.linkOpacity
#define greyoutOpacity drawLine.greyoutOpacity
#define curvedWeight drawLine.curvedWeight
#define curvedLinkControlPointDistance drawLine.curvedLinkControlPointDistance
#define curvedLinkSegments drawLine.curvedLinkSegments
#define scaleLinksOnZoom drawLine.scaleLinksOnZoom
#define maxPointSize drawLine.maxPointSize
#define renderMode drawLine.renderMode
#define hoveredLinkIndex drawLine.hoveredLinkIndex
#define hoveredLinkWidthIncrease drawLine.hoveredLinkWidthIncrease
#define isLinkHighlightingActive drawLine.isLinkHighlightingActive
#define linkStatusTextureSize drawLine.linkStatusTextureSize
#define focusedLinkIndex drawLine.focusedLinkIndex
#define focusedLinkWidthIncrease drawLine.focusedLinkWidthIncrease
#define transitionProgress drawLine.transitionProgress
#define animateColors drawLine.animateColors
#define animateWidths drawLine.animateWidths
#define animatePositions drawLine.animatePositions
#define pointDefaultColor drawLine.pointDefaultColor
#define linkDefaultColor drawLine.linkDefaultColor
#define linkDefaultWidth drawLine.linkDefaultWidth
#define linkColorInterpolateFromEndpoints drawLine.linkColorInterpolateFromEndpoints
#define linkBlending drawLine.linkBlending
#define pixelRatio drawLine.pixelRatio
#else
uniform mat3 transformationMatrix;
uniform float widthScale;
uniform float linkArrowsSizeScale;
uniform vec2 worldOrigin;
uniform vec2 screenSize;
uniform vec2 linkVisibilityDistanceRange;
uniform float linkVisibilityMinTransparency;
uniform float linkOpacity;
uniform float greyoutOpacity;
uniform float curvedWeight;
uniform float curvedLinkControlPointDistance;
uniform float curvedLinkSegments;
uniform bool scaleLinksOnZoom;
uniform float maxPointSize;
// renderMode: 0.0 = normal rendering, 1.0 = index buffer rendering for picking
uniform float renderMode;
uniform float hoveredLinkIndex;
uniform float hoveredLinkWidthIncrease;
uniform float isLinkHighlightingActive;
uniform float linkStatusTextureSize;
uniform float focusedLinkIndex;
uniform float focusedLinkWidthIncrease;
uniform float transitionProgress;
uniform float animateColors;
uniform float animateWidths;
uniform float animatePositions;
uniform vec4 pointDefaultColor;
uniform vec4 linkDefaultColor;
uniform float linkDefaultWidth;
uniform float linkColorInterpolateFromEndpoints;
uniform float linkBlending;
uniform float pixelRatio;
#endif

out vec4 rgbaColor;
out vec2 pos;
out float arrowLength;
out float useArrow;
out float smoothing;
out float arrowWidthFactor;
out float linkIndex;
// Per-instance constants (no per-vertex variation), so \`flat\` skips interpolation.
flat out float vLinkStyle;
flat out float vLinkDashSpan;
flat out float vLinkDashWidth;
flat out vec4 vEndpointColorA;
flat out vec4 vEndpointColorB;

float map(float value, float min1, float max1, float min2, float max2) {
  return min2 + (value - min1) * (max2 - min2) / (max1 - min1);
}

// Resolves NaN color channels the way the point draw shader does: NaN means "use the
// default" — the config default, blended toward the exit default as the endpoint fades
// out. Mirrors resolveColor in draw-points.vert.
vec4 resolveColor(vec4 color, float exitRamp) {
  vec4 defaultColor = mix(pointDefaultColor, vec4(EXIT_DEFAULT_COLOR_CHANNEL), exitRamp);
  return mix(color, defaultColor, isnan(color));
}

float calculateLinkWidth(float width) {
  float linkWidth;
  if (scaleLinksOnZoom > 0.0) {
    // Use original width if links should scale with zoom
    linkWidth = width;
  } else {
    // Adjust width based on zoom level to maintain visual size
    linkWidth = width / transformationMatrix[0][0];
    // Apply a non-linear scaling to avoid extreme widths
    linkWidth *= min(5.0, max(1.0, transformationMatrix[0][0] * 0.01));
  }
  // Limit link width based on whether it has an arrow
  if (useArrow > 0.5) {
    return min(linkWidth, (maxPointSize * 2.0) / transformationMatrix[0][0]);
  } else {
    return min(linkWidth, maxPointSize / transformationMatrix[0][0]);
  }
}

float calculateArrowWidth(float arrowWidth) {
  if (scaleLinksOnZoom > 0.0) {
    return arrowWidth;
  } else {
    // Apply the same scaling logic as calculateLinkWidth to maintain proportionality
    arrowWidth = arrowWidth / transformationMatrix[0][0];
    // Apply the same non-linear scaling to avoid extreme widths
    arrowWidth *= min(5.0, max(1.0, transformationMatrix[0][0] * 0.01));
    return arrowWidth;
  }
}

void main() {
  pos = position;
  linkIndex = linkIndices;
  vLinkStyle = linkStyle;

  ivec2 pointTexelA = ivec2(pointA);
  ivec2 pointTexelB = ivec2(pointB);

  vec4 pointPositionA = texelFetch(positionsTexture, pointTexelA, 0);
  vec4 pointPositionB = texelFetch(positionsTexture, pointTexelB, 0);
  vec2 a = pointPositionA.xy;
  vec2 b = pointPositionB.xy;

  // Skip links touching an absent (NaN position) point — interpolating from a NaN
  // endpoint would produce garbage geometry. Collapse the link off-screen. This only
  // catches snap removals: an animated removal freezes the endpoint at its last real
  // position, so absence must be read from the exit texture below.
  if (isnan(a.x) || isnan(a.y) || isnan(b.x) || isnan(b.y)) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  // Exit status of both endpoints (R = previous absence, G = current absence). A link
  // is only as present as its endpoints.
  vec4 exitStatusA = texelFetch(exitTexture, pointTexelA, 0);
  vec4 exitStatusB = texelFetch(exitTexture, pointTexelB, 0);

  // Picking must not report a link to a removed point even mid-fade — same rule as
  // point picking, which excludes on current absence.
  if (renderMode > 0.0 && (exitStatusA.g > 0.5 || exitStatusB.g > 0.5)) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  // Visible pass: fade the link with the same animated exit ramp the point fade uses
  // (blend R→G during a position transition, settled G otherwise), so a removed
  // point's links fade out in sync with it instead of dangling at full opacity.
  float exitA = animatePositions > 0.0 ? mix(exitStatusA.r, exitStatusA.g, transitionProgress) : exitStatusA.g;
  float exitB = animatePositions > 0.0 ? mix(exitStatusB.r, exitStatusB.g, transitionProgress) : exitStatusB.g;
  float exitPresence = (1.0 - exitA) * (1.0 - exitB);
  if (exitPresence <= 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  // Sample the source/target point colors so the fragment shader can build a gradient
  // along the link. Skipped entirely when the gradient is off — the fragment shader
  // only reads these varyings inside its own gradient branch, keyed on the same flag.
  // The texture mirrors GraphData.pointColors, so channels may be NaN ("use the
  // default") — resolve them with the endpoint's exit ramp, like the point draw.
  if (linkColorInterpolateFromEndpoints > 0.5) {
    vEndpointColorA = resolveColor(texelFetch(pointColorsTexture, pointTexelA, 0), exitA);
    vEndpointColorB = resolveColor(texelFetch(pointColorsTexture, pointTexelB, 0), exitB);
  }

  // Calculate direction vector and its perpendicular
  vec2 xBasis = b - a;
  vec2 yBasis = normalize(vec2(-xBasis.y, xBasis.x));

  // Calculate link distance and control point for curved link
  float linkDist = length(xBasis);
  float h = curvedLinkControlPointDistance;
  vec2 controlPoint = (a + b) / 2.0 + yBasis * linkDist * h;

  // Convert link distance to screen pixels
  float linkDistPx = linkDist * transformationMatrix[0][0];

  // Dash/dot pattern space. When links keep a constant on-screen size (scaleLinksOnZoom = false)
  // the pattern is measured in screen pixels (fixed dash size, but it slides as the link's
  // on-screen length changes with zoom). When links scale with zoom it is measured in world units,
  // which locks the pattern to the link so it scales with zoom instead of crawling.
  float dashUnitScale = scaleLinksOnZoom > 0.0 ? 1.0 : transformationMatrix[0][0];
  vLinkDashSpan = linkDist * dashUnitScale;

  // Defaults stay live during a data transition, matching point fill, size, and stroke
  // channels: a config change applies immediately rather than becoming part of the queued
  // data transition. Capturing only the source default here would still let a NaN target
  // move, and would make links disagree with points.
  float lineWidthBase = animateWidths > 0.0
    ? mix(isnan(sourceWidth) ? linkDefaultWidth : sourceWidth, isnan(targetWidth) ? linkDefaultWidth : targetWidth, transitionProgress)
    : (isnan(targetWidth) ? linkDefaultWidth : targetWidth);
  vec4 lineColor = animateColors > 0.0
    ? mix(mix(sourceColor, linkDefaultColor, isnan(sourceColor)), mix(targetColor, linkDefaultColor, isnan(targetColor)), transitionProgress)
    : mix(targetColor, linkDefaultColor, isnan(targetColor));
  
  // Calculate line width using the width scale
  float linkWidth = lineWidthBase * widthScale;
  // A width of 0 draws nothing, as a point of size 0 does: culled here, before the hover and
  // focus increases and the one-pixel floor could widen an absent link. Not pickable either.
  if (linkWidth <= 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
  float k = 2.0;
  // Arrow width is proportionally larger than the line width
  float arrowWidth = linkWidth * k;
  arrowWidth *= linkArrowsSizeScale;

  // Ensure arrow width difference is non-negative to prevent unwanted changes to link width
  float arrowWidthDifference = max(0.0, arrowWidth - linkWidth);

  // Calculate arrow width in pixels
  float arrowWidthPx = calculateArrowWidth(arrowWidth);

  // Calculate arrow length proportional to its width
  // 0.866 is approximately sqrt(3)/2 - related to equilateral triangle geometry
  // Cap the length to avoid overly long arrows on short links
  arrowLength = min(0.3, (0.866 * arrowWidthPx * 2.0) / linkDist);

  useArrow = arrow;
  if (useArrow > 0.5) {
    linkWidth += arrowWidthDifference;
  }

  arrowWidthFactor = arrowWidthDifference / linkWidth;

  // Calculate final link width in pixels with smoothing
  float linkWidthPx = calculateLinkWidth(linkWidth);
    
  if (renderMode > 0.0) {
    // Add 5 pixels padding for better hover detection
    linkWidthPx += 5.0 / transformationMatrix[0][0];
    // Match the visible-pass width increases so the pickable area covers the full rendered link
    if (hoveredLinkIndex == linkIndex) {
      linkWidthPx += hoveredLinkWidthIncrease / transformationMatrix[0][0];
    }
    if (focusedLinkIndex == linkIndex) {
      linkWidthPx += focusedLinkWidthIncrease / transformationMatrix[0][0];
    }
  } else {
    // Add pixel increase if this is the hovered link
    if (hoveredLinkIndex == linkIndex) {
      linkWidthPx += hoveredLinkWidthIncrease / transformationMatrix[0][0];
    }
    // Add pixel increase if this is the focused link
    if (focusedLinkIndex == linkIndex) {
      linkWidthPx += focusedLinkWidthIncrease / transformationMatrix[0][0];
    }
  }
  // Center a one-ramp-wide fade on each stroke edge.
  // Strokes thinner than the ramp use the ramp width with reduced alpha.
  // Units: EDGE_RAMP_PX is device px; / pixelRatio → CSS px; / k → world, k = transformationMatrix[0][0]
  // (the matrix carries no DPR). Widths are extruded in world space, so unlike gl_PointSize they
  // never multiply by pixelRatio. The *Px values below are world units.
  float smoothingPx = (EDGE_RAMP_PX / pixelRatio) / transformationMatrix[0][0];
  float thinAlpha = min(linkWidthPx / smoothingPx, 1.0);
  float minWidthPx = smoothingPx;
  if (linkBlending < 0.5) {
    // Unblended strokes cannot be dimmed: the fragment cuts them at the edge instead, and a
    // stroke under a device pixel is drawn one pixel wide (its body, when it has an arrowhead).
    thinAlpha = 1.0;
    float bodyShare = useArrow > 0.5 ? 1.0 - arrowWidthFactor : 1.0;
    // One device px → world, the same chain as the ramp.
    minWidthPx = (1.0 / pixelRatio) / transformationMatrix[0][0] / bodyShare;
  }
  linkWidthPx = max(linkWidthPx, minWidthPx) + smoothingPx;
  smoothing = smoothingPx / linkWidthPx;

  // Quad width (stroke + ramp) in vLinkDashSpan's pattern-space units; the fragment takes the ramp back off.
  vLinkDashWidth = linkWidthPx * dashUnitScale;



  // Calculate final color with opacity based on link distance
  vec3 rgbColor = lineColor.rgb;
  // Adjust opacity based on link distance
  float opacity = lineColor.a * linkOpacity * max(linkVisibilityMinTransparency, map(linkDistPx, linkVisibilityDistanceRange.g, linkVisibilityDistanceRange.r, 0.0, 1.0));
  // Fade with the exit ramp of the endpoints (1 = both fully present).
  opacity *= exitPresence;
  // A stroke drawn at ramp width: alpha scales it back to its true width.
  opacity *= thinAlpha;

  // Apply greyed-out status from the link status texture. Blended rendering dims
  // greyed links by greyoutOpacity. Unblended rendering hides them instead: alpha is
  // ignored at write time, links render opaque and can only overwrite each other, so a
  // dimmed link drawn later would cut into highlighted links; collapsing the instance
  // also skips its fill cost. Runs in the picking pass too — a hidden link is not
  // hoverable, matching what is on screen.
  if (isLinkHighlightingActive > 0.0 && linkStatusTextureSize > 0.0) {
    int statusTexSize = int(linkStatusTextureSize);
    int statusIndex = int(linkIndices);
    ivec2 statusTexel = ivec2(statusIndex % statusTexSize, statusIndex / statusTexSize);
    vec4 linkStatusValue = texelFetch(linkStatus, statusTexel, 0);
    if (linkStatusValue.r > 0.0) {
      if (linkBlending < 0.5) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        return;
      }
      opacity *= greyoutOpacity;
    }
  }

  // Pass final color to fragment shader. Hover color is applied in the fragment
  // shader, after the endpoint gradient, so it wins for gradient links too.
  rgbaColor = vec4(rgbColor, opacity);

  // Calculate position on the curved path
  float t = position.x;
  float w = curvedWeight;
  
  float tPrev = t - 1.0 / curvedLinkSegments;
  float tNext = t + 1.0 / curvedLinkSegments;
  
  vec2 pointCurr = conicParametricCurve(a, b, controlPoint, t, w);
  
  vec2 pointPrev = conicParametricCurve(a, b, controlPoint, max(0.0, tPrev), w);
  vec2 pointNext = conicParametricCurve(a, b, controlPoint, min(tNext, 1.0), w);
  
  vec2 xBasisCurved = pointNext - pointPrev;
  vec2 yBasisCurved = normalize(vec2(-xBasisCurved.y, xBasisCurved.x));
  
  pointCurr += yBasisCurved * linkWidthPx * position.y;
  
  // World space to normalized device coordinates (worldOrigin at the screen centre)
  vec2 p = (pointCurr - worldOrigin) * (2.0 / screenSize);
  
  #ifdef USE_UNIFORM_BUFFERS
  mat3 transformMat3 = mat3(transformationMatrix);
  vec3 final = transformMat3 * vec3(p, 1);
  #else
  vec3 final = transformationMatrix * vec3(p, 1);
  #endif
  
  gl_Position = vec4(final.rg, 0, 1);
}
`,yT=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec4 rgba;

out vec4 fragColor;

void main() {
  fragColor = rgba;
}
`,_T=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec2 pointA;
in vec2 pointB;
in float linkIndices;

uniform highp sampler2D positionsTexture;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform fillSampledLinksUniforms {
  mat4 transformationMatrix;
  vec2 worldOrigin;
  vec2 screenSize;
  float curvedWeight;
  float curvedLinkControlPointDistance;
  float curvedLinkSegments;
} fillSampledLinks;

#define transformationMatrix fillSampledLinks.transformationMatrix
#define worldOrigin fillSampledLinks.worldOrigin
#define screenSize fillSampledLinks.screenSize
#define curvedWeight fillSampledLinks.curvedWeight
#define curvedLinkControlPointDistance fillSampledLinks.curvedLinkControlPointDistance
#define curvedLinkSegments fillSampledLinks.curvedLinkSegments
#else
uniform vec2 worldOrigin;
uniform vec2 screenSize;
uniform float curvedWeight;
uniform float curvedLinkControlPointDistance;
uniform float curvedLinkSegments;
uniform mat3 transformationMatrix;
#endif

out vec4 rgba;

void main() {
  ivec2 pointTexelA = ivec2(pointA);
  ivec2 pointTexelB = ivec2(pointB);

  // Skip a link touching an absent (faded-out) point. exit.G = current absence.
  if (texelFetch(exitTexture, pointTexelA, 0).g > 0.5 ||
      texelFetch(exitTexture, pointTexelB, 0).g > 0.5) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  vec4 posA = texelFetch(positionsTexture, pointTexelA, 0);
  vec4 posB = texelFetch(positionsTexture, pointTexelB, 0);
  vec2 a = posA.rg;
  vec2 b = posB.rg;

  vec2 tangent = b - a;
  float angle = -atan(tangent.y, tangent.x);

  vec2 mid;
  if (curvedLinkSegments <= 1.0) {
    mid = (a + b) * 0.5;
  } else if (curvedLinkControlPointDistance != 0.0 && curvedWeight != 0.0) {
    vec2 xBasis = b - a;
    vec2 yBasis = normalize(vec2(-xBasis.y, xBasis.x));
    float linkDist = length(xBasis);
    float h = curvedLinkControlPointDistance;
    vec2 controlPoint = (a + b) / 2.0 + yBasis * linkDist * h;
    mid = conicParametricCurve(a, b, controlPoint, 0.5, curvedWeight);
  } else {
    mid = (a + b) * 0.5;
  }

  // World space to normalized device coordinates (worldOrigin at the screen centre)
  vec2 p = (mid - worldOrigin) * (2.0 / screenSize);
  #ifdef USE_UNIFORM_BUFFERS
  mat3 transformMat3 = mat3(transformationMatrix);
  vec3 final = transformMat3 * vec3(p, 1);
  #else
  vec3 final = transformationMatrix * vec3(p, 1);
  #endif

  vec2 pointScreenPosition = (final.xy + 1.0) * screenSize / 2.0;
  rgba = vec4(linkIndices, mid.x, mid.y, angle);
  float i = (pointScreenPosition.x + 0.5) / screenSize.x;
  float j = (pointScreenPosition.y + 0.5) / screenSize.y;
  gl_Position = vec4(2.0 * vec2(i, j) - 1.0, 0.0, 1.0);

  gl_PointSize = 1.0;
}
`;class vi{constructor(e,i){this.buffer=null,this.sync=null,this.isInFlight=!1,this.gl=e,this.data=new Float32Array(i)}get inFlight(){return this.isInFlight}get isPending(){return!this.isInFlight||!this.sync?!1:this.gl.clientWaitSync(this.sync,0,0)===this.gl.TIMEOUT_EXPIRED}issue(e,i,n,r,o){if(this.isInFlight)return!1;const{gl:s}=this;if(r*o*4>this.data.length||(this.buffer||(this.buffer=s.createBuffer()),!this.buffer))return!1;const a=s.getParameter(s.READ_FRAMEBUFFER_BINDING);return s.bindFramebuffer(s.READ_FRAMEBUFFER,e),s.bindBuffer(s.PIXEL_PACK_BUFFER,this.buffer),s.bufferData(s.PIXEL_PACK_BUFFER,this.data.byteLength,s.STREAM_READ),s.readPixels(i,n,r,o,s.RGBA,s.FLOAT,0),s.bindBuffer(s.PIXEL_PACK_BUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,a),this.sync=s.fenceSync(s.SYNC_GPU_COMMANDS_COMPLETE,0),s.flush(),this.isInFlight=this.sync!==null,this.isInFlight}poll(){if(!this.isInFlight||!this.sync||!this.buffer)return null;const{gl:e}=this,i=e.clientWaitSync(this.sync,0,0);return i===e.TIMEOUT_EXPIRED||(e.deleteSync(this.sync),this.sync=null,this.isInFlight=!1,i!==e.ALREADY_SIGNALED&&i!==e.CONDITION_SATISFIED)?null:(e.bindBuffer(e.PIXEL_PACK_BUFFER,this.buffer),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,this.data),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),this.data)}cancel(){this.sync&&(this.gl.deleteSync(this.sync),this.sync=null),this.isInFlight=!1}destroy(){this.cancel(),this.buffer&&(this.gl.deleteBuffer(this.buffer),this.buffer=null)}}const ks=.5,TT=1536,Be=9;function bT(t,e){if(t.length!==e.length)return!1;for(const[i,n]of t.entries())if(n!==e[i])return!1;return!0}function PT(t,e){const i=Math.min(ks,TT/Math.max(t,e));return{width:Math.max(Be,Math.ceil(t*i)),height:Math.max(Be,Math.ceil(e*i))}}function CT(t,e,i,n,r,o){const s=i*(t/r),a=n*(e/o),l=Math.floor(Be/2),c=Math.min(Math.max(Math.round(s)-l,0),t-Be),d=Math.min(Math.max(Math.round(a)-l,0),e-Be);return{x:c,y:d,centerX:s,centerY:a}}function Oc(t){const e=t[0];return t[3]>0&&e>=0?e:void 0}function Bc(t,e,i){let n=-1,r=[0,0],o=1/0;for(let s=0;s<Be;s+=1)for(let a=0;a<Be;a+=1){const l=(s*Be+a)*4,c=t[l];if(c<0)continue;const d=a+.5-e,u=s+.5-i,h=d*d+u*u;h<o&&(o=h,n=c,r=[t[l+1],t[l+2]])}if(!(n<0))return{index:n,position:r}}const AT=t=>{const e=Ou().exponent(2).range([0,1]).domain([-1,1]),i=d_(0,t).map(r=>-.5+r/t);i.push(.5);const n=new Array(i.length*2);return i.forEach((r,o)=>{n[o*2]=[e(r*2),.5],n[o*2+1]=[e(r*2),-.5]}),n};function un(t){const e=new Float32Array(t*t*2);for(let i=0;i<t;i++)for(let n=0;n<t;n++){const r=i*t*2+n*2;e[r+0]=n,e[r+1]=i}return e}function Es(t,e,i){return!e||e.byteLength!==i.byteLength?(e&&!e.destroyed&&e.destroy(),t.createBuffer({data:i,usage:U.VERTEX|U.COPY_DST})):(e.write(i),e)}function ri(t,e,i,n,r,o){const s=r?r.length/o:0,a=e.length/o;if(s===a&&i&&!i.destroyed&&n&&!n.destroyed){const d=n,u=i;return u.write(e),{source:d,target:u,previous:new Float32Array(e),sourceData:r??new Float32Array(e)}}const l=new Float32Array(e.length),c=Math.min(s,a);for(let d=0;d<c*o;d+=1)l[d]=(r==null?void 0:r[d])??e[d]??0;for(let d=c*o;d<e.length;d+=1)l[d]=e[d]??0;return i&&!i.destroyed&&i.destroy(),n&&!n.destroyed&&n.destroy(),{source:t.createBuffer({data:l,usage:U.VERTEX|U.COPY_DST}),target:t.createBuffer({data:e,usage:U.VERTEX|U.COPY_DST}),previous:new Float32Array(e),sourceData:l}}function q(t,e){const i=ot.getInfo(t);return e*(i.bytesPerPixel??0)}function ie(t,e){return!t||t.length!==2?e:[t[0],t[1]]}function pe(t,e){return!t||t.length!==4?e:[t[0],t[1],t[2],t[3]]}const oi=t=>Number.isInteger(t)?t.toFixed(1):String(t);class RT extends ct{constructor(){super(...arguments),this.isLinkIndexBufferStale=!0,this.linkStatusTextureSize=0,this.transitionProgress=1,this.shouldAnimateLinkColors=!1,this.shouldAnimateLinkWidths=!1,this.shouldAnimatePositions=!1}get hasPendingPickReadback(){var e;return((e=this.pickingReadback)==null?void 0:e.inFlight)??!1}get isPickReadbackPending(){var e;return((e=this.pickingReadback)==null?void 0:e.isPending)??!1}initPrograms(){const{device:e,config:i,store:n,data:r}=this;this.updateLinkIndexFbo(),this.isLinkIndexBufferStale=!0,this.curveLineGeometry||this.updateCurveLineGeometry();const o=this.data.linksNumber??0;this.pointABuffer||(this.pointABuffer=e.createBuffer({data:new Float32Array(o*2),usage:U.VERTEX|U.COPY_DST})),this.pointBBuffer||(this.pointBBuffer=e.createBuffer({data:new Float32Array(o*2),usage:U.VERTEX|U.COPY_DST})),this.arrowBuffer||(this.arrowBuffer=e.createBuffer({data:new Float32Array(o),usage:U.VERTEX|U.COPY_DST})),this.linkStyleBuffer||(this.linkStyleBuffer=e.createBuffer({data:new Float32Array(o),usage:U.VERTEX|U.COPY_DST})),this.linkIndexBuffer||(this.linkIndexBuffer=e.createBuffer({data:new Float32Array(o),usage:U.VERTEX|U.COPY_DST})),this.drawLineUniformStore||(this.drawLineUniformStore=new ee(e,{drawLineUniforms:{uniformTypes:{transformationMatrix:"mat4x4<f32>",widthScale:"f32",linkArrowsSizeScale:"f32",worldOrigin:"vec2<f32>",screenSize:"vec2<f32>",linkVisibilityDistanceRange:"vec2<f32>",linkVisibilityMinTransparency:"f32",linkOpacity:"f32",greyoutOpacity:"f32",curvedWeight:"f32",curvedLinkControlPointDistance:"f32",curvedLinkSegments:"f32",scaleLinksOnZoom:"f32",maxPointSize:"f32",renderMode:"f32",hoveredLinkIndex:"f32",hoveredLinkWidthIncrease:"f32",isLinkHighlightingActive:"f32",linkStatusTextureSize:"f32",focusedLinkIndex:"f32",focusedLinkWidthIncrease:"f32",transitionProgress:"f32",animateColors:"f32",animateWidths:"f32",animatePositions:"f32",pointDefaultColor:"vec4<f32>",linkDefaultColor:"vec4<f32>",linkDefaultWidth:"f32",linkColorInterpolateFromEndpoints:"f32",linkBlending:"f32",pixelRatio:"f32"},defaultUniforms:{transformationMatrix:n.transformationMatrix4x4,widthScale:i.linkWidthScale,linkArrowsSizeScale:i.linkArrowsSizeScale,worldOrigin:n.worldOrigin,screenSize:ie(n.screenSize,[0,0]),linkVisibilityDistanceRange:ie(i.linkVisibilityDistanceRange,[0,0]),linkVisibilityMinTransparency:i.linkVisibilityMinTransparency,linkOpacity:i.linkOpacity,greyoutOpacity:i.linkGreyoutOpacity,curvedWeight:i.curvedLinkWeight,curvedLinkControlPointDistance:i.curvedLinkControlPointDistance,curvedLinkSegments:i.curvedLinks?i.curvedLinkSegments:1,scaleLinksOnZoom:i.scaleLinksOnZoom?1:0,maxPointSize:n.maxPointSize,renderMode:0,hoveredLinkIndex:n.hoveredLinkIndex??-1,hoveredLinkWidthIncrease:i.hoveredLinkWidthIncrease,isLinkHighlightingActive:0,linkStatusTextureSize:0,focusedLinkIndex:i.focusedLinkIndex??-1,focusedLinkWidthIncrease:i.focusedLinkWidthIncrease,transitionProgress:1,animateColors:0,animateWidths:0,animatePositions:0,pointDefaultColor:pe(We(i.pointDefaultColor),[0,0,0,1]),linkDefaultColor:pe(this.data.linkDefaultRgba,[0,0,0,1]),linkDefaultWidth:i.linkDefaultWidth,linkColorInterpolateFromEndpoints:i.linkColorInterpolateFromEndpoints?1:0,linkBlending:i.linkBlending?1:0,pixelRatio:i.pixelRatio}},drawLineFragmentUniforms:{uniformTypes:{renderMode:"f32",linkDashLength:"f32",linkDashGap:"f32",linkColorInterpolateFromEndpoints:"f32",hoveredLinkIndex:"f32",hoveredLinkColor:"vec4<f32>",linkBlending:"f32",pickingAlpha:"f32",pickingIndexOffset:"f32"},defaultUniforms:{pickingAlpha:1,pickingIndexOffset:0,renderMode:0,linkDashLength:i.linkDashLength,linkDashGap:i.linkDashGap,linkColorInterpolateFromEndpoints:i.linkColorInterpolateFromEndpoints?1:0,hoveredLinkIndex:n.hoveredLinkIndex??-1,hoveredLinkColor:pe(n.hoveredLinkColor,[-1,-1,-1,-1]),linkBlending:i.linkBlending?1:0}}})),this.drawCurveCommand||(this.drawCurveCommand=this.createDrawCurveCommand(this.getLinkBlendParameters(this.config.linkBlending))),this.isLinkBlendingActive=this.config.linkBlending,this.fillSampledLinksUniformStore||(this.fillSampledLinksUniformStore=new ee(e,{fillSampledLinksUniforms:{uniformTypes:{transformationMatrix:"mat4x4<f32>",worldOrigin:"vec2<f32>",screenSize:"vec2<f32>",curvedWeight:"f32",curvedLinkControlPointDistance:"f32",curvedLinkSegments:"f32"},defaultUniforms:{transformationMatrix:n.transformationMatrix4x4,worldOrigin:n.worldOrigin,screenSize:ie(n.screenSize,[0,0]),curvedWeight:i.curvedLinkWeight,curvedLinkControlPointDistance:i.curvedLinkControlPointDistance,curvedLinkSegments:i.curvedLinks?i.curvedLinkSegments:1}}})),this.fillSampledLinksFboCommand||(this.fillSampledLinksFboCommand=new Z(e,{fs:yT,vs:_T,modules:[Mc],topology:"point-list",vertexCount:r.linksNumber??0,attributes:{...this.pointABuffer&&{pointA:this.pointABuffer},...this.pointBBuffer&&{pointB:this.pointBBuffer},...this.linkIndexBuffer&&{linkIndices:this.linkIndexBuffer}},bufferLayout:[{name:"pointA",format:"float32x2"},{name:"pointB",format:"float32x2"},{name:"linkIndices",format:"float32"}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{fillSampledLinksUniforms:this.fillSampledLinksUniformStore.getManagedUniformBuffer("fillSampledLinksUniforms")},parameters:G})),this.updateSampledLinksGrid(),this.updateLinkStatus()}drawPicking(e,i,n=0){var r;const{points:o}=this;if(!o||!o.currentPositionTexture||o.currentPositionTexture.destroyed||(o.exitTexture||o.updateExit(),!o.exitTexture||o.exitTexture.destroyed)||((!this.pointABuffer||!this.pointBBuffer)&&this.updatePointsBuffer(),this.targetColorBuffer||this.updateColor(),this.targetWidthBuffer||this.updateWidth(),this.arrowBuffer||this.updateArrow(),this.linkStyleBuffer||this.updateStyle(),this.curveLineGeometry||this.updateCurveLineGeometry(),!this.drawLineUniformStore||!this.linkStatusTexture)||!this.data.linksNumber)return;this.drawPickingCommand||(this.drawPickingCommand=this.createDrawCurveCommand(G)),this.drawPickingCommand.setAttributes(this.getDrawCurveCommandAttributes()),this.drawPickingCommand.setVertexCount(((r=this.curveLineGeometry)==null?void 0:r.length)??0);const s=this.getDrawUniforms();this.drawLineUniformStore.setUniforms({drawLineUniforms:{...s.drawLineUniforms,renderMode:3},drawLineFragmentUniforms:{...s.drawLineFragmentUniforms,renderMode:3,pickingAlpha:i,pickingIndexOffset:n}}),this.drawPickingCommand.setBindings(this.getDrawBindings(o)),this.drawPickingCommand.setInstanceCount(this.data.linksNumber),this.drawPickingCommand.draw(e)}draw(e){const{points:i}=this;i&&(!i.currentPositionTexture||i.currentPositionTexture.destroyed||(i.exitTexture||i.updateExit(),!(!i.exitTexture||i.exitTexture.destroyed)&&((!this.pointABuffer||!this.pointBBuffer)&&this.updatePointsBuffer(),this.targetColorBuffer||this.updateColor(),this.targetWidthBuffer||this.updateWidth(),this.arrowBuffer||this.updateArrow(),this.linkStyleBuffer||this.updateStyle(),this.curveLineGeometry||this.updateCurveLineGeometry(),!(!this.drawCurveCommand||!this.drawLineUniformStore||!this.linkStatusTexture)&&(this.updateLinkBlending(),this.drawLineUniformStore.setUniforms(this.getDrawUniforms()),this.drawCurveCommand.setBindings(this.getDrawBindings(i)),this.drawCurveCommand.setInstanceCount(this.data.linksNumber??0),this.drawCurveCommand.draw(e)))))}updateLinkIndexFbo(){var e,i,n;const{device:r,store:o}=this;if(!this.store.isLinkHoveringEnabled)return;const s=o.screenSize??[0,0],a=s[0],l=s[1];if(!a||!l)return;const c=((e=this.previousScreenSize)==null?void 0:e[0])!==a||((i=this.previousScreenSize)==null?void 0:i[1])!==l;(!this.linkIndexTexture||c)&&((n=this.pickingReadback)==null||n.cancel(),this.linkIndexFbo&&!this.linkIndexFbo.destroyed&&this.linkIndexFbo.destroy(),this.linkIndexTexture&&!this.linkIndexTexture.destroyed&&this.linkIndexTexture.destroy(),this.linkIndexTexture=r.createTexture({width:a,height:l,format:"rgba32float",usage:O.SAMPLE|O.RENDER|O.COPY_DST}),this.linkIndexTexture.copyImageData({data:new Float32Array(a*l*4).fill(0),bytesPerRow:q("rgba32float",a),mipLevel:0,x:0,y:0}),this.linkIndexFbo=r.createFramebuffer({width:a,height:l,colorAttachments:[this.linkIndexTexture]}),this.previousScreenSize=[a,l],this.isLinkIndexBufferStale=!0)}updateSampledLinksGrid(){const{store:{screenSize:e},config:{linkSamplingDistance:i},device:n}=this;let r=i??Math.min(...e)/2;r===0&&(r=Re.linkSamplingDistance);const o=Math.ceil(e[0]/r),s=Math.ceil(e[1]/r);o===0||s===0||(!this.sampledLinksFbo||this.sampledLinksFbo.width!==o||this.sampledLinksFbo.height!==s)&&(this.sampledLinksFbo&&!this.sampledLinksFbo.destroyed&&this.sampledLinksFbo.destroy(),this.sampledLinksFbo=n.createFramebuffer({width:o,height:s,colorAttachments:["rgba32float"]}))}updatePointsBuffer(){var e;const{device:i,data:n,store:r}=this;if((!n.linksNumber||!n.pointsNumber)&&this.releaseStatusState(),n.linksNumber===void 0||n.links===void 0||!r.pointsTextureSize)return;this.isLinkIndexBufferStale=!0,this.discardPendingPick();const o=new Float32Array(n.linksNumber*2),s=new Float32Array(n.linksNumber*2);for(let c=0;c<n.linksNumber;c++){const d=n.links[c*2],u=n.links[c*2+1],h=n.isPointIndex(d)&&n.isPointIndex(u),p=h?d:0,g=h?u:0,y=p%r.pointsTextureSize,P=Math.floor(p/r.pointsTextureSize),b=g%r.pointsTextureSize,k=Math.floor(g/r.pointsTextureSize);o[c*2]=y,o[c*2+1]=P,s[c*2]=b,s[c*2+1]=k}const a=(((e=this.pointABuffer)==null?void 0:e.byteLength)??0)/(Float32Array.BYTES_PER_ELEMENT*2);!this.pointABuffer||a!==n.linksNumber?(this.pointABuffer&&!this.pointABuffer.destroyed&&this.pointABuffer.destroy(),this.pointABuffer=i.createBuffer({data:o,usage:U.VERTEX|U.COPY_DST})):this.pointABuffer.write(o),!this.pointBBuffer||a!==n.linksNumber?(this.pointBBuffer&&!this.pointBBuffer.destroyed&&this.pointBBuffer.destroy(),this.pointBBuffer=i.createBuffer({data:s,usage:U.VERTEX|U.COPY_DST})):this.pointBBuffer.write(s);const l=new Float32Array(n.linksNumber);for(let c=0;c<n.linksNumber;c++)l[c]=c;!this.linkIndexBuffer||a!==n.linksNumber?(this.linkIndexBuffer&&!this.linkIndexBuffer.destroyed&&this.linkIndexBuffer.destroy(),this.linkIndexBuffer=i.createBuffer({data:l,usage:U.VERTEX|U.COPY_DST})):this.linkIndexBuffer.write(l),this.setDrawCurveCommandAttributes({pointA:this.pointABuffer,pointB:this.pointBBuffer,linkIndices:this.linkIndexBuffer}),this.fillSampledLinksFboCommand&&this.fillSampledLinksFboCommand.setAttributes({pointA:this.pointABuffer,pointB:this.pointBBuffer,linkIndices:this.linkIndexBuffer}),this.updateSampledLinksGrid(),this.config.highlightedLinkIndices!==void 0&&this.updateLinkStatus()}updateColor(){const{data:e}=this,i=e.linksNumber??0;this.isLinkIndexBufferStale=!0;const n=e.linkColors??new Float32Array(i*4).fill(0),{source:r,target:o,previous:s}=ri(this.device,n,this.sourceColorBuffer,this.targetColorBuffer,this.previousColorData,4);this.sourceColorBuffer=r,this.targetColorBuffer=o,this.previousColorData=s,this.setDrawCurveCommandAttributes({...this.sourceColorBuffer&&{sourceColor:this.sourceColorBuffer},...this.targetColorBuffer&&{targetColor:this.targetColorBuffer}})}updateWidth(){const{data:e}=this,i=e.linksNumber??0;this.isLinkIndexBufferStale=!0;const n=e.linkWidths??new Float32Array(i).fill(0),{source:r,target:o,previous:s,sourceData:a}=ri(this.device,n,this.sourceWidthBuffer,this.targetWidthBuffer,this.previousWidthData,1);this.sourceWidthBuffer=r,this.targetWidthBuffer=o,this.previousWidthData=s,this.sourceWidthData=a,this.setDrawCurveCommandAttributes({...this.sourceWidthBuffer&&{sourceWidth:this.sourceWidthBuffer},...this.targetWidthBuffer&&{targetWidth:this.targetWidthBuffer}})}updateArrow(){const{device:e,data:i}=this;this.isLinkIndexBufferStale=!0;const n=i.linksNumber??0,r=i.linkArrows?new Float32Array(i.linkArrows):new Float32Array(n);this.arrowBuffer=Es(e,this.arrowBuffer,r),this.setDrawCurveCommandAttributes({arrow:this.arrowBuffer})}updateStyle(){const{device:e,data:i}=this;i.linksNumber===void 0||i.linkStyles===void 0||(this.linkStyleBuffer=Es(e,this.linkStyleBuffer,i.linkStyles),this.setDrawCurveCommandAttributes({linkStyle:this.linkStyleBuffer}))}releaseStatusState(){this.linkStatusState=void 0}updateLinkStatus(){var e;const{device:i,config:n,data:r}=this,o=r.linksNumber??0;if(this.isLinkIndexBufferStale=!0,!o||!r.pointsNumber){this.releaseStatusState(),this.linkStatusTexture||this.ensureLinkStatusPlaceholder();return}const{highlightedLinkIndices:s}=n;if(s===void 0){this.releaseStatusState(),this.linkStatusTexture||this.ensureLinkStatusPlaceholder(),this.linkStatusTextureSize=0;return}const a=Math.ceil(Math.sqrt(o));this.linkStatusTextureSize=a;const l=a*a*4;((e=this.linkStatusState)==null?void 0:e.length)!==l&&(this.linkStatusState=new Float32Array(l));const c=this.linkStatusState;for(let u=0;u<o;u++)c[u*4]=1;for(const u of s)Number.isInteger(u)&&u>=0&&u<o&&(c[u*4]=0);const d={data:c,bytesPerRow:q("rgba32float",a),mipLevel:0,x:0,y:0};!this.linkStatusTexture||this.linkStatusTexture.width!==a||this.linkStatusTexture.height!==a?(this.linkStatusTexture&&!this.linkStatusTexture.destroyed&&this.linkStatusTexture.destroy(),this.linkStatusTexture=i.createTexture({width:a,height:a,format:"rgba32float",usage:O.SAMPLE|O.RENDER|O.COPY_DST}),this.linkStatusTexture.copyImageData(d)):this.linkStatusTexture.copyImageData(d)}updateCurveLineGeometry(){var e,i;const{device:n,config:{curvedLinks:r,curvedLinkSegments:o}}=this;this.isLinkIndexBufferStale=!0,this.curveLineGeometry=AT(r?o:1);const s=new Float32Array(this.curveLineGeometry.length*2);for(let a=0;a<this.curveLineGeometry.length;a++)s[a*2]=this.curveLineGeometry[a][0],s[a*2+1]=this.curveLineGeometry[a][1];!this.curveLineBuffer||this.curveLineBuffer.byteLength!==s.byteLength?(this.curveLineBuffer&&!this.curveLineBuffer.destroyed&&this.curveLineBuffer.destroy(),this.curveLineBuffer=n.createBuffer({data:s,usage:U.VERTEX|U.COPY_DST})):this.curveLineBuffer.write(s),this.setDrawCurveCommandAttributes({position:this.curveLineBuffer}),(e=this.drawCurveCommand)==null||e.setVertexCount(this.curveLineGeometry.length),(i=this.drawCurvePickingCommand)==null||i.setVertexCount(this.curveLineGeometry.length)}updateLinkBlending(){var e;const i=this.config.linkBlending;i!==this.isLinkBlendingActive&&((e=this.drawCurveCommand)==null||e.setParameters(this.getLinkBlendParameters(i)),this.isLinkBlendingActive=i,this.isLinkIndexBufferStale=!0)}getSampledLinkPositionsMap(){const e=new Map;if(!this.sampledLinksFbo||this.sampledLinksFbo.destroyed)return e;const i=this.points;if(!(i!=null&&i.currentPositionTexture)||i.currentPositionTexture.destroyed||!i.exitTexture||i.exitTexture.destroyed)return e;if(this.fillSampledLinksFboCommand&&this.fillSampledLinksUniformStore&&this.sampledLinksFbo){this.fillSampledLinksFboCommand.setVertexCount(this.data.linksNumber??0),this.fillSampledLinksUniformStore.setUniforms({fillSampledLinksUniforms:{transformationMatrix:this.store.transformationMatrix4x4,worldOrigin:this.store.worldOrigin,screenSize:ie(this.store.screenSize,[0,0]),curvedWeight:this.config.curvedLinkWeight,curvedLinkControlPointDistance:this.config.curvedLinkControlPointDistance,curvedLinkSegments:this.config.curvedLinks?this.config.curvedLinkSegments:1}}),this.fillSampledLinksFboCommand.setBindings({positionsTexture:i.currentPositionTexture,exitTexture:i.exitTexture});const r=this.device.beginRenderPass({framebuffer:this.sampledLinksFbo,clearColor:[-1,-1,-1,-1]});this.fillSampledLinksFboCommand.draw(r),r.end()}const n=ze(this.device,this.sampledLinksFbo);for(let r=0;r<n.length/4;r++){const o=n[r*4],s=n[r*4+1],a=n[r*4+2],l=n[r*4+3];o!==void 0&&o>=0&&s!==void 0&&a!==void 0&&l!==void 0&&e.set(Math.round(o),[s,a,l])}return e}getSampledLinks(){const e=[],i=[],n=[];if(!this.sampledLinksFbo||this.sampledLinksFbo.destroyed)return{indices:e,positions:i,angles:n};const r=this.points;if(!(r!=null&&r.currentPositionTexture)||r.currentPositionTexture.destroyed)return{indices:e,positions:i,angles:n};if(!r.exitTexture||r.exitTexture.destroyed)return{indices:e,positions:i,angles:n};if(this.fillSampledLinksFboCommand&&this.fillSampledLinksUniformStore&&this.sampledLinksFbo){this.fillSampledLinksFboCommand.setVertexCount(this.data.linksNumber??0),this.fillSampledLinksUniformStore.setUniforms({fillSampledLinksUniforms:{transformationMatrix:this.store.transformationMatrix4x4,worldOrigin:this.store.worldOrigin,screenSize:ie(this.store.screenSize,[0,0]),curvedWeight:this.config.curvedLinkWeight,curvedLinkControlPointDistance:this.config.curvedLinkControlPointDistance,curvedLinkSegments:this.config.curvedLinks?this.config.curvedLinkSegments:1}}),this.fillSampledLinksFboCommand.setBindings({positionsTexture:r.currentPositionTexture,exitTexture:r.exitTexture});const s=this.device.beginRenderPass({framebuffer:this.sampledLinksFbo,clearColor:[-1,-1,-1,-1]});this.fillSampledLinksFboCommand.draw(s),s.end()}const o=ze(this.device,this.sampledLinksFbo);for(let s=0;s<o.length/4;s++){const a=o[s*4],l=o[s*4+1],c=o[s*4+2],d=o[s*4+3];a!==void 0&&a>=0&&l!==void 0&&c!==void 0&&d!==void 0&&(e.push(Math.round(a)),i.push(l,c),n.push(d))}return{indices:e,positions:i,angles:n}}updateLinkIndexBuffer(){if(!this.isLinkIndexBufferStale)return;this.updateLinkIndexFbo();const{config:e,points:i,store:n}=this;if(!i||!i.currentPositionTexture||i.currentPositionTexture.destroyed||(i.exitTexture||i.updateExit(),!i.exitTexture||i.exitTexture.destroyed)||!this.data.linksNumber||!this.store.isLinkHoveringEnabled||!this.linkIndexFbo||!this.drawLineUniformStore||!this.linkStatusTexture||!this.linkIndexTexture||this.linkIndexTexture.destroyed)return;this.drawCurvePickingCommand||(this.drawCurvePickingCommand=this.createDrawCurveCommand(this.getLinkBlendParameters(!1)));const r=e.highlightedLinkIndices!==void 0;this.drawLineUniformStore.setUniforms({drawLineUniforms:{transformationMatrix:n.transformationMatrix4x4,widthScale:e.linkWidthScale,linkArrowsSizeScale:e.linkArrowsSizeScale,worldOrigin:n.worldOrigin,screenSize:ie(n.screenSize,[0,0]),linkVisibilityDistanceRange:ie(e.linkVisibilityDistanceRange,[0,0]),linkVisibilityMinTransparency:e.linkVisibilityMinTransparency,linkOpacity:e.linkOpacity,greyoutOpacity:e.linkGreyoutOpacity,curvedWeight:e.curvedLinkWeight,curvedLinkControlPointDistance:e.curvedLinkControlPointDistance,curvedLinkSegments:e.curvedLinks?e.curvedLinkSegments:1,scaleLinksOnZoom:e.scaleLinksOnZoom?1:0,maxPointSize:n.maxPointSize,renderMode:1,hoveredLinkIndex:n.hoveredLinkIndex??-1,hoveredLinkWidthIncrease:e.hoveredLinkWidthIncrease,isLinkHighlightingActive:r?1:0,linkStatusTextureSize:this.linkStatusTextureSize,focusedLinkIndex:e.focusedLinkIndex??-1,focusedLinkWidthIncrease:e.focusedLinkWidthIncrease,transitionProgress:this.transitionProgress,animateColors:this.shouldAnimateLinkColors?1:0,animateWidths:this.shouldAnimateLinkWidths?1:0,animatePositions:this.shouldAnimatePositions?1:0,pointDefaultColor:pe(this.data.defaultRgba,[0,0,0,1]),linkDefaultColor:pe(this.data.linkDefaultRgba,[0,0,0,1]),linkDefaultWidth:e.linkDefaultWidth,linkColorInterpolateFromEndpoints:e.linkColorInterpolateFromEndpoints?1:0,linkBlending:e.linkBlending?1:0,pixelRatio:e.pixelRatio},drawLineFragmentUniforms:{renderMode:1,linkDashLength:e.linkDashLength,linkDashGap:e.linkDashGap,linkColorInterpolateFromEndpoints:e.linkColorInterpolateFromEndpoints?1:0,hoveredLinkIndex:n.hoveredLinkIndex??-1,hoveredLinkColor:pe(n.hoveredLinkColor,[-1,-1,-1,-1]),linkBlending:e.linkBlending?1:0}}),this.drawCurvePickingCommand.setBindings({positionsTexture:i.currentPositionTexture,linkStatus:this.linkStatusTexture,exitTexture:i.exitTexture,pointColorsTexture:i.pointColorsTexture??i.currentPositionTexture}),this.drawCurvePickingCommand.setInstanceCount(this.data.linksNumber??0);const o=this.device.beginRenderPass({framebuffer:this.linkIndexFbo,clearColor:[0,0,0,0]});this.drawCurvePickingCommand.draw(o),o.end(),this.isLinkIndexBufferStale=!1}pickLinkSync(){this.updateLinkIndexBuffer();const e=this.getCursorPickingPixel();if(!e||!this.linkIndexFbo||this.linkIndexFbo.destroyed)return;const i=ze(this.device,this.linkIndexFbo,e.x,e.y,1,1);return Oc(i)}requestPickLink(){var e;if((e=this.pickingReadback)!=null&&e.inFlight)return!1;if(this.updateLinkIndexBuffer(),!this.linkIndexFbo||this.linkIndexFbo.destroyed)return!0;const i=this.device.gl,n=this.linkIndexFbo.handle;if(!i||!n)return!0;this.pickingReadback||(this.pickingReadback=new vi(i,4));const r=this.getCursorPickingPixel();return r?this.pickingReadback.issue(n,r.x,r.y,1,1):!0}discardPendingPick(){var e;(e=this.pickingReadback)==null||e.cancel()}takePickLinkResult(){if(!this.pickingReadback)return;const e=this.pickingReadback.poll();if(e)return Oc(e)??null}getAnimatedWidth(e,i){var n;const r=this.data.getResolvedLinkWidth(e),o=(n=this.sourceWidthData)==null?void 0:n[e],s=o===void 0||Number.isNaN(o)?this.config.linkDefaultWidth:o;return o===void 0?r:s+(r-s)*i}setTransitionProgress(e,i=!1,n=!1,r=!1){e!==this.transitionProgress&&(i||n||r)&&(this.isLinkIndexBufferStale=!0),this.transitionProgress=e,this.shouldAnimateLinkColors=i,this.shouldAnimateLinkWidths=n,this.shouldAnimatePositions=r}destroy(){var e,i,n,r,o,s,a;(e=this.drawCurveCommand)==null||e.destroy(),this.drawCurveCommand=void 0,(i=this.drawPickingCommand)==null||i.destroy(),this.drawPickingCommand=void 0,(n=this.drawCurvePickingCommand)==null||n.destroy(),this.drawCurvePickingCommand=void 0,this.isLinkBlendingActive=void 0,(r=this.fillSampledLinksFboCommand)==null||r.destroy(),this.fillSampledLinksFboCommand=void 0,(o=this.pickingReadback)==null||o.destroy(),this.pickingReadback=void 0,this.linkIndexFbo&&!this.linkIndexFbo.destroyed&&this.linkIndexFbo.destroy(),this.linkIndexFbo=void 0,this.sampledLinksFbo&&!this.sampledLinksFbo.destroyed&&this.sampledLinksFbo.destroy(),this.sampledLinksFbo=void 0,this.linkIndexTexture&&!this.linkIndexTexture.destroyed&&this.linkIndexTexture.destroy(),this.linkIndexTexture=void 0,this.linkStatusTexture&&!this.linkStatusTexture.destroyed&&this.linkStatusTexture.destroy(),this.linkStatusTexture=void 0,this.linkStatusState=void 0,this.linkStatusTextureSize=0,(s=this.drawLineUniformStore)==null||s.destroy(),this.drawLineUniformStore=void 0,(a=this.fillSampledLinksUniformStore)==null||a.destroy(),this.fillSampledLinksUniformStore=void 0,this.pointABuffer&&!this.pointABuffer.destroyed&&this.pointABuffer.destroy(),this.pointABuffer=void 0,this.pointBBuffer&&!this.pointBBuffer.destroyed&&this.pointBBuffer.destroy(),this.pointBBuffer=void 0,this.sourceColorBuffer&&!this.sourceColorBuffer.destroyed&&this.sourceColorBuffer.destroy(),this.sourceColorBuffer=void 0,this.targetColorBuffer&&!this.targetColorBuffer.destroyed&&this.targetColorBuffer.destroy(),this.targetColorBuffer=void 0,this.previousColorData=void 0,this.sourceWidthBuffer&&!this.sourceWidthBuffer.destroyed&&this.sourceWidthBuffer.destroy(),this.sourceWidthBuffer=void 0,this.targetWidthBuffer&&!this.targetWidthBuffer.destroyed&&this.targetWidthBuffer.destroy(),this.targetWidthBuffer=void 0,this.previousWidthData=void 0,this.sourceWidthData=void 0,this.arrowBuffer&&!this.arrowBuffer.destroyed&&this.arrowBuffer.destroy(),this.arrowBuffer=void 0,this.linkStyleBuffer&&!this.linkStyleBuffer.destroyed&&this.linkStyleBuffer.destroy(),this.linkStyleBuffer=void 0,this.curveLineBuffer&&!this.curveLineBuffer.destroyed&&this.curveLineBuffer.destroy(),this.curveLineBuffer=void 0,this.linkIndexBuffer&&!this.linkIndexBuffer.destroyed&&this.linkIndexBuffer.destroy(),this.linkIndexBuffer=void 0}getCursorPickingPixel(){if(!this.linkIndexFbo||this.linkIndexFbo.destroyed)return;const[e,i]=this.store.screenSize;if(!e||!i)return;const n=Math.floor(this.store.screenMousePosition[0]*(this.linkIndexFbo.width/e)),r=Math.floor(this.store.screenMousePosition[1]*(this.linkIndexFbo.height/i));return{x:Math.min(Math.max(n,0),this.linkIndexFbo.width-1),y:Math.min(Math.max(r,0),this.linkIndexFbo.height-1)}}createDrawCurveCommand(e){var i;if(!this.drawLineUniformStore)throw new Error("Draw line uniforms must be initialized before creating link draw commands");return new Z(this.device,{vs:vT,fs:xT,modules:[Mc,Zu],topology:"triangle-strip",vertexCount:((i=this.curveLineGeometry)==null?void 0:i.length)??0,attributes:this.getDrawCurveCommandAttributes(),bufferLayout:[{name:"position",format:"float32x2"},{name:"pointA",format:"float32x2",stepMode:"instance"},{name:"pointB",format:"float32x2",stepMode:"instance"},{name:"sourceColor",format:"float32x4",stepMode:"instance"},{name:"targetColor",format:"float32x4",stepMode:"instance"},{name:"sourceWidth",format:"float32",stepMode:"instance"},{name:"targetWidth",format:"float32",stepMode:"instance"},{name:"arrow",format:"float32",stepMode:"instance"},{name:"linkIndices",format:"float32",stepMode:"instance"},{name:"linkStyle",format:"float32",stepMode:"instance"}],defines:{USE_UNIFORM_BUFFERS:!0,EXIT_DEFAULT_COLOR_CHANNEL:oi(Hr),EDGE_RAMP_PX:oi(da)},bindings:{drawLineUniforms:this.drawLineUniformStore.getManagedUniformBuffer("drawLineUniforms"),drawLineFragmentUniforms:this.drawLineUniformStore.getManagedUniformBuffer("drawLineFragmentUniforms")},parameters:e})}getDrawCurveCommandAttributes(){const e={};return this.curveLineBuffer&&(e.position=this.curveLineBuffer),this.pointABuffer&&(e.pointA=this.pointABuffer),this.pointBBuffer&&(e.pointB=this.pointBBuffer),this.sourceColorBuffer&&(e.sourceColor=this.sourceColorBuffer),this.targetColorBuffer&&(e.targetColor=this.targetColorBuffer),this.sourceWidthBuffer&&(e.sourceWidth=this.sourceWidthBuffer),this.targetWidthBuffer&&(e.targetWidth=this.targetWidthBuffer),this.arrowBuffer&&(e.arrow=this.arrowBuffer),this.linkIndexBuffer&&(e.linkIndices=this.linkIndexBuffer),this.linkStyleBuffer&&(e.linkStyle=this.linkStyleBuffer),e}setDrawCurveCommandAttributes(e){var i,n;(i=this.drawCurveCommand)==null||i.setAttributes(e),(n=this.drawCurvePickingCommand)==null||n.setAttributes(e)}getLinkBlendParameters(e){const i={...G,cullMode:"back"};return e?{...i,blend:!0,blendColorOperation:"add",blendColorSrcFactor:"src-alpha",blendColorDstFactor:"one-minus-src-alpha",blendAlphaOperation:"add",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one-minus-src-alpha"}:{...i,blend:!1}}ensureLinkStatusPlaceholder(){this.linkStatusTexture&&!this.linkStatusTexture.destroyed||(this.linkStatusTexture=this.device.createTexture({width:1,height:1,format:"rgba32float",usage:O.SAMPLE|O.RENDER|O.COPY_DST,data:new Float32Array(4).fill(0)}),this.linkStatusTextureSize=0)}getDrawUniforms(){const{config:e,store:i}=this,n=e.highlightedLinkIndices!==void 0,r=i.hostHoveredLinkIndex??i.hoveredLinkIndex??-1;return{drawLineUniforms:{transformationMatrix:i.transformationMatrix4x4,widthScale:e.linkWidthScale,linkArrowsSizeScale:e.linkArrowsSizeScale,worldOrigin:i.worldOrigin,screenSize:ie(i.screenSize,[0,0]),linkVisibilityDistanceRange:ie(e.linkVisibilityDistanceRange,[0,0]),linkVisibilityMinTransparency:e.linkVisibilityMinTransparency,linkOpacity:e.linkOpacity,greyoutOpacity:e.linkGreyoutOpacity,curvedWeight:e.curvedLinkWeight,curvedLinkControlPointDistance:e.curvedLinkControlPointDistance,curvedLinkSegments:e.curvedLinks?e.curvedLinkSegments:1,scaleLinksOnZoom:e.scaleLinksOnZoom?1:0,maxPointSize:i.maxPointSize,renderMode:0,hoveredLinkIndex:r,hoveredLinkWidthIncrease:e.hoveredLinkWidthIncrease,isLinkHighlightingActive:n?1:0,linkStatusTextureSize:this.linkStatusTextureSize,focusedLinkIndex:e.focusedLinkIndex??-1,focusedLinkWidthIncrease:e.focusedLinkWidthIncrease,transitionProgress:this.transitionProgress,animateColors:this.shouldAnimateLinkColors?1:0,animateWidths:this.shouldAnimateLinkWidths?1:0,animatePositions:this.shouldAnimatePositions?1:0,pointDefaultColor:pe(this.data.defaultRgba,[0,0,0,1]),linkDefaultColor:pe(this.data.linkDefaultRgba,[0,0,0,1]),linkDefaultWidth:e.linkDefaultWidth,linkColorInterpolateFromEndpoints:e.linkColorInterpolateFromEndpoints?1:0,linkBlending:e.linkBlending?1:0,pixelRatio:e.pixelRatio},drawLineFragmentUniforms:{renderMode:0,linkDashLength:e.linkDashLength,linkDashGap:e.linkDashGap,linkColorInterpolateFromEndpoints:e.linkColorInterpolateFromEndpoints?1:0,hoveredLinkIndex:r,hoveredLinkColor:pe(i.hoveredLinkColor,[-1,-1,-1,-1]),linkBlending:e.linkBlending?1:0}}}getDrawBindings(e){return{positionsTexture:e.currentPositionTexture,linkStatus:this.linkStatusTexture,exitTexture:e.exitTexture,pointColorsTexture:e.pointColorsTexture??e.currentPositionTexture}}}class wT{constructor(e,i){this.eventTransform=di,this.behavior=Ym().scaleExtent([1e-6,1/0]).filter(n=>!this.config.enableZoom&&(n.type==="wheel"||n.type==="dblclick"||n.type==="touchend"||"touches"in n&&n.touches.length>1)?!1:(!n.ctrlKey||n.type==="wheel")&&(n.button??0)===0).on("start",n=>{var r,o;this.isRunning=!0;const s=!!n.sourceEvent;s&&(this.shouldEnableSimulationDuringZoomOverride=void 0),(o=(r=this.config).onZoomStart)==null||o.call(r,n,s)}).on("zoom",n=>{var r,o;this.applyEventTransform(n.transform);const s=!!n.sourceEvent;(o=(r=this.config).onZoom)==null||o.call(r,n,s)}).on("end",n=>{var r,o;this.isRunning=!1;const s=!!n.sourceEvent;(o=(r=this.config).onZoomEnd)==null||o.call(r,n,s)}),this.isRunning=!1,this.shouldEnableSimulationDuringZoomOverride=void 0,this.store=e,this.config=i}applyEventTransform(e){this.eventTransform=e;const{eventTransform:{x:i,y:n,k:r},store:{transform:o,screenSize:s}}=this,a=s[0],l=s[1];!a||!l||(O0(o,a,l),Al(o,o,[i,n]),Eo(o,o,[r,r]),Al(o,o,[a/2,l/2]),Eo(o,o,[a/2,l/2]),Eo(o,o,[1,-1]))}getTransform(e,i,n=.1){if(e.length===0)return this.eventTransform;const{store:{screenSize:r}}=this,o=r[0],s=r[1];let a=1/0,l=-1/0,c=1/0,d=-1/0;for(let x=0;x<e.length;x+=2){const T=e[x],R=e[x+1];!Number.isFinite(T)||!Number.isFinite(R)||(T<a&&(a=T),T>l&&(l=T),R<c&&(c=R),R>d&&(d=R))}if(!Number.isFinite(a)||!Number.isFinite(c))return this.eventTransform;const u=[this.store.scaleX(a),this.store.scaleX(l)],h=[this.store.scaleY(c),this.store.scaleY(d)];u[0]===u[1]&&(u[0]-=.5,u[1]+=.5),h[0]===h[1]&&(h[0]+=.5,h[1]-=.5);const p=o*(1-n*2)/(u[1]-u[0]),g=s*(1-n*2)/(h[0]-h[1]),y=$u(i??Math.min(p,g),...this.behavior.scaleExtent()),P=(u[1]+u[0])/2,b=(h[1]+h[0])/2,k=o/2-P*y,I=s/2-b*y;return di.translate(k,I).scale(y)}getDistanceToPoint(e){const{x:i,y:n,k:r}=this.eventTransform,o=this.getTransform(e,r),s=i-o.x,a=n-o.y;return Math.sqrt(s*s+a*a)}getMiddlePointTransform(e){if(!Number.isFinite(e[0])||!Number.isFinite(e[1]))return this.eventTransform;const{store:{screenSize:i},eventTransform:{x:n,y:r,k:o}}=this,s=i[0],a=i[1],l=(s/2-n)/o,c=(a/2-r)/o,d=this.store.scaleX(e[0]),u=this.store.scaleY(e[1]),h=(l+d)/2,p=(c+u)/2,g=1,y=s/2-h*g,P=a/2-p*g;return di.translate(y,P).scale(g)}convertScreenToSpacePosition(e){const{eventTransform:{x:i,y:n,k:r},store:{screenSize:o,worldOrigin:s}}=this,a=o[0],l=o[1],c=(e[0]-i)/r,d=(e[1]-n)/r,u=s[0]-a/2,h=s[1]+l/2;return[u+c,h-d]}convertSpaceToScreenPosition(e){const i=this.eventTransform.applyX(this.store.scaleX(e[0])),n=this.eventTransform.applyY(this.store.scaleY(e[1]));return[i,n]}convertSpaceToScreenRadius(e){const{config:{scalePointsOnZoom:i,pixelRatio:n},store:{maxPointSize:r},eventTransform:{k:o}}=this;let s=e*2;return i?s*=o:s*=Math.min(5,Math.max(1,o*.01)),s<=0?0:Math.min(Math.max(s,1/n),r)/2}}class kT{constructor(e,i,n){this.isActive=!1,this.behavior=zm().subject(r=>{if(!(this.transition.isActiveFor(te.Positions)||this.transition.isActiveFor(te.PointSizes)))return this.store.hoveredPoint&&!this.store.isSpaceKeyPressed?{x:r.x,y:r.y}:void 0}).on("start",r=>{var o,s;this.store.hoveredPoint&&(this.store.draggingPointIndex=this.store.hoveredPoint.index,this.isActive=!0,(s=(o=this.config).onDragStart)==null||s.call(o,r))}).on("drag",r=>{var o,s;(s=(o=this.config).onDrag)==null||s.call(o,r)}).on("end",r=>{var o,s;this.isActive=!1,this.store.draggingPointIndex=void 0,(s=(o=this.config).onDragEnd)==null||s.call(o,r)}),this.store=e,this.config=i,this.transition=n}}const ET=`#version 300 es
precision highp float;

uniform highp sampler2D positionsTexture;
// Per point: (targetX, targetY, strength, hasTarget). \`hasTarget\` is 0 for a point
// without an attractor, so the pass writes zero velocity for it.
uniform highp sampler2D attractorTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform forceAttractorUniforms {
  float alpha;
  float attractorCoefficient;
} forceAttractor;

#define alpha forceAttractor.alpha
#define attractorCoefficient forceAttractor.attractorCoefficient
#else
uniform float alpha;
uniform float attractorCoefficient;
#endif

out vec4 fragColor;

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vec4 attractor = texelFetch(attractorTexture, pointTexel, 0);
  vec4 velocity = vec4(0.0);

  // no attractor, so no force
  if (attractor.a > 0.5) {
    vec2 distVector = attractor.xy - pointPosition.xy;
    float dist = length(distVector);
    // A point sitting on its target has no direction to normalize; the same test is
    // false for a NaN position, which the integrator leaves untouched anyway.
    if (dist > 0.0) {
      float addV = alpha * dist * attractorCoefficient * attractor.b;
      velocity.rg += addV * normalize(distVector);
    }
  }

  fragColor = velocity;
}
`,_e=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec2 vertexCoord; // Vertex coordinates in normalized device coordinates

void main() {
    gl_Position = vec4(vertexCoord, 0, 1);
}
`;class IT extends ct{constructor(){super(...arguments),this.hasTargets=!1}get isActive(){return this.data.pointAttractors!==void 0&&this.hasTargets}create(){const{device:e,store:i,data:n}=this,{pointsTextureSize:r}=i,{pointsNumber:o,pointAttractors:s,pointAttractorStrength:a}=n;if(this.hasTargets=!1,o===void 0||!r||s===void 0)return;const l=new Float32Array(r*r*4);for(let d=0;d<o;++d){const u=s[d*2],h=s[d*2+1];if(u===void 0||h===void 0||!Number.isFinite(u)||!Number.isFinite(h))continue;const p=a==null?void 0:a[d];l[d*4+0]=u,l[d*4+1]=h,l[d*4+2]=p!==void 0&&Number.isFinite(p)?p:1,l[d*4+3]=1,this.hasTargets=!0}const c=this.previousPointsTextureSize!==r;(!this.attractorTexture||this.attractorTexture.destroyed||c)&&(this.attractorTexture&&!this.attractorTexture.destroyed&&this.attractorTexture.destroy(),this.attractorTexture=e.createTexture({width:r,height:r,format:"rgba32float",usage:O.SAMPLE|O.COPY_DST})),this.attractorTexture.copyImageData({data:l,bytesPerRow:q("rgba32float",r),mipLevel:0,x:0,y:0}),this.previousPointsTextureSize=r}initPrograms(){const{device:e,points:i,store:n}=this;!i||!n.pointsTextureSize||(this.vertexCoordBuffer||(this.vertexCoordBuffer=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.uniformStore||(this.uniformStore=new ee(e,{forceAttractorUniforms:{uniformTypes:{alpha:"f32",attractorCoefficient:"f32"}}})),this.runCommand||(this.runCommand=new Z(e,{fs:ET,vs:_e,topology:"triangle-strip",vertexCount:4,attributes:{vertexCoord:this.vertexCoordBuffer},bufferLayout:[{name:"vertexCoord",format:"float32x2"}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{forceAttractorUniforms:this.uniformStore.getManagedUniformBuffer("forceAttractorUniforms")},parameters:G})))}run(){const{device:e,points:i,store:n}=this;if(!i||!this.isActive||!this.runCommand||!this.uniformStore||!this.attractorTexture||this.attractorTexture.destroyed||!i.previousPositionTexture||i.previousPositionTexture.destroyed||!i.velocityFbo||i.velocityFbo.destroyed)return;this.uniformStore.setUniforms({forceAttractorUniforms:{alpha:n.alpha,attractorCoefficient:this.config.simulationAttractor}}),this.runCommand.setBindings({positionsTexture:i.previousPositionTexture,attractorTexture:this.attractorTexture});const r=e.beginRenderPass({framebuffer:i.velocityFbo,clearColor:[0,0,0,0]});this.runCommand.draw(r),r.end()}destroy(){var e,i;(e=this.runCommand)==null||e.destroy(),this.runCommand=void 0,this.attractorTexture&&!this.attractorTexture.destroyed&&this.attractorTexture.destroy(),this.attractorTexture=void 0,this.previousPointsTextureSize=void 0,this.hasTargets=!1,(i=this.uniformStore)==null||i.destroy(),this.uniformStore=void 0,this.vertexCoordBuffer&&!this.vertexCoordBuffer.destroyed&&this.vertexCoordBuffer.destroy(),this.vertexCoordBuffer=void 0}}const DT=`#version 300 es
precision highp float;

in vec4 rgba;
out vec4 fragColor;

void main() {
  fragColor = rgba;
}`,FT=`#version 300 es
precision highp float;

uniform highp sampler2D positionsTexture;
uniform highp sampler2D exitTexture;

in vec2 pointIndices;

out vec4 rgba;

void main() {
  rgba = vec4(0.0);

  ivec2 pointTexel = ivec2(pointIndices);

  // Absent points must not contribute to the centroid — a NaN position would
  // poison the sum and break the force for every point. (exit.G = current absence)
  vec4 exitStatus = texelFetch(exitTexture, pointTexel, 0);
  if (exitStatus.g > 0.5) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  rgba = vec4(pointPosition.xy, 1.0, 0.0);

  gl_Position = vec4(0.0, 0.0, 0.0, 1.0);
  gl_PointSize = 1.0;
}
`,NT=`#version 300 es
precision highp float;

uniform highp sampler2D positionsTexture;
uniform highp sampler2D centermassTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform forceCenterUniforms {
  float centerForce;
  float alpha;
} forceCenter;

#define centerForce forceCenter.centerForce
#define alpha forceCenter.alpha
#else
uniform float centerForce;
uniform float alpha;
#endif

out vec4 fragColor;

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vec4 velocity = vec4(0.0);
  vec4 centermassValues = texelFetch(centermassTexture, ivec2(0), 0);
  vec2 centermassPosition = centermassValues.xy / centermassValues.b;
  vec2 distVector = centermassPosition - pointPosition.xy;
  float dist = sqrt(dot(distVector, distVector));
  if (dist > 0.0) {
    float angle = atan(distVector.y, distVector.x);
    float addV = alpha * centerForce * dist * 0.01;
    velocity.rg += addV * vec2(cos(angle), sin(angle));
  }

  fragColor = velocity;
}`;class MT extends ct{create(){var e;const{device:i,store:n}=this,{pointsTextureSize:r}=n;if(r){if(this.centermassTexture||(this.centermassTexture=i.createTexture({width:1,height:1,format:"rgba32float",usage:O.SAMPLE|O.RENDER|O.COPY_DST})),this.centermassTexture.copyImageData({data:new Float32Array(4).fill(0),bytesPerRow:q("rgba32float",1),mipLevel:0,x:0,y:0}),this.centermassFbo||(this.centermassFbo=i.createFramebuffer({width:1,height:1,colorAttachments:[this.centermassTexture]})),!this.pointIndices||this.previousPointsTextureSize!==n.pointsTextureSize){this.pointIndices&&!this.pointIndices.destroyed&&this.pointIndices.destroy();const o=un(n.pointsTextureSize);this.pointIndices=i.createBuffer({data:o,usage:U.VERTEX|U.COPY_DST}),(e=this.calculateCentermassCommand)==null||e.setAttributes({pointIndices:this.pointIndices})}this.previousPointsTextureSize=r}}initPrograms(){const{device:e,store:i,points:n}=this;!n||!i.pointsTextureSize||!this.centermassFbo||this.centermassFbo.destroyed||!this.centermassTexture||this.centermassTexture.destroyed||(this.forceVertexCoordBuffer||(this.forceVertexCoordBuffer=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.forceUniformStore||(this.forceUniformStore=new ee(e,{forceCenterUniforms:{uniformTypes:{centerForce:"f32",alpha:"f32"}}})),this.calculateCentermassCommand||(this.calculateCentermassCommand=new Z(e,{fs:DT,vs:FT,topology:"point-list",attributes:{...this.pointIndices&&{pointIndices:this.pointIndices}},bufferLayout:[{name:"pointIndices",format:"float32x2"}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{},parameters:{...G,blend:!0,blendColorOperation:"add",blendColorSrcFactor:"one",blendColorDstFactor:"one",blendAlphaOperation:"add",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one",depthWriteEnabled:!1,depthCompare:"always"}})),this.calculateCentermassCommand.setVertexCount(this.data.pointsNumber??0),this.runCommand||(this.runCommand=new Z(e,{fs:NT,vs:_e,topology:"triangle-strip",vertexCount:4,attributes:{vertexCoord:this.forceVertexCoordBuffer},bufferLayout:[{name:"vertexCoord",format:"float32x2"}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{forceCenterUniforms:this.forceUniformStore.getManagedUniformBuffer("forceCenterUniforms")},parameters:G})))}run(){const{device:e,store:i,points:n}=this;if(!n||!this.calculateCentermassCommand||!this.runCommand||!this.forceUniformStore||!this.centermassFbo||!this.centermassTexture||!n.previousPositionTexture||n.previousPositionTexture.destroyed||!n.velocityFbo||n.velocityFbo.destroyed||!n.exitTexture||n.exitTexture.destroyed||i.pointsTextureSize!==this.previousPointsTextureSize||!this.pointIndices)return;const r=e.beginRenderPass({framebuffer:this.centermassFbo,clearColor:[0,0,0,0]});this.calculateCentermassCommand.setBindings({positionsTexture:n.previousPositionTexture,exitTexture:n.exitTexture}),this.calculateCentermassCommand.draw(r),r.end(),this.forceUniformStore.setUniforms({forceCenterUniforms:{centerForce:this.config.simulationCenter,alpha:i.alpha}}),this.runCommand.setBindings({positionsTexture:n.previousPositionTexture,centermassTexture:this.centermassTexture});const o=e.beginRenderPass({framebuffer:n.velocityFbo,clearColor:[0,0,0,0]});this.runCommand.draw(o),o.end()}destroy(){var e,i,n;(e=this.calculateCentermassCommand)==null||e.destroy(),this.calculateCentermassCommand=void 0,(i=this.runCommand)==null||i.destroy(),this.runCommand=void 0,this.centermassFbo&&!this.centermassFbo.destroyed&&this.centermassFbo.destroy(),this.centermassFbo=void 0,this.centermassTexture&&!this.centermassTexture.destroyed&&this.centermassTexture.destroy(),this.centermassTexture=void 0,(n=this.forceUniformStore)==null||n.destroy(),this.forceUniformStore=void 0,this.pointIndices&&!this.pointIndices.destroyed&&this.pointIndices.destroy(),this.pointIndices=void 0,this.forceVertexCoordBuffer&&!this.forceVertexCoordBuffer.destroyed&&this.forceVertexCoordBuffer.destroy(),this.forceVertexCoordBuffer=void 0,this.previousPointsTextureSize=void 0}}const OT=`#version 300 es
precision highp float;
// Fragment shaders default int to mediump, guaranteed only to 32767 —
// point indices go far higher.
precision highp int;

// Exact pairwise collision for small graphs: one fragment per point, looping
// over every other point. Used at or below ALL_PAIRS_MAX_POINTS (index.ts);
// above it, force-collision-slots.frag tests real per-cell neighbours instead.
//
// Both replaced a grid that reacted to each cell's *average* occupant. In a
// dense pile that stalled: a point got no push unless it overlapped an
// average, so two points could sit inside each other while every cell mean was
// out of range, and near-coincident points saw the same field and never parted.
// Here every overlapping pair is resolved directly, d3-force style: the pair
// is projected to contact along the line between the centers, and the
// correction is split by r² so the smaller disc yields to the bigger one.
//
// The output is a position correction, not a force: by default it is not
// scaled by alpha (collision is a constraint that must hold while the layout
// cools; \`collisionCooling\` opts into alpha^cooling), the integrator applies it
// with friction 1, and its magnitude is capped at one own radius per pass so a
// deep pile unwinds over a few passes instead of flinging apart.
// \`collisionStrength\` is the relaxation factor (1 = full projection per pass).

uniform highp sampler2D positionsTexture;
uniform highp sampler2D sizeTexture;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform forceCollisionAllPairsUniforms {
  float pointsTextureSize;
  float pointsNumber;
  float collisionStrength;
  float collisionRadius;
  float collisionPadding;
  float maxRadius; // the largest effective radius in the graph: the pair-reject bound
  float alpha;
  float collisionCooling; // 0: full strength at every alpha; 1: scaled by alpha like the other forces
} forceCollisionAllPairs;

#define pointsTextureSize forceCollisionAllPairs.pointsTextureSize
#define pointsNumber forceCollisionAllPairs.pointsNumber
#define collisionStrength forceCollisionAllPairs.collisionStrength
#define collisionRadius forceCollisionAllPairs.collisionRadius
#define collisionPadding forceCollisionAllPairs.collisionPadding
#define maxRadius forceCollisionAllPairs.maxRadius
#define alpha forceCollisionAllPairs.alpha
#define collisionCooling forceCollisionAllPairs.collisionCooling
#else
uniform float pointsTextureSize;
uniform float pointsNumber;
uniform float collisionStrength;
uniform float collisionRadius;
uniform float collisionPadding;
uniform float maxRadius;
uniform float alpha;
uniform float collisionCooling;
#endif

out vec4 fragColor;

// Effective collision radius: the fixed radius or half the size, plus padding.
// Must match the grid path and the link force's rest-length floor.
float effectiveRadius(float size) {
  return (collisionRadius > 0.0 ? collisionRadius : size * 0.5) + collisionPadding;
}

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);
  int size = int(pointsTextureSize);
  int selfIndex = pointTexel.y * size + pointTexel.x;
  int count = int(pointsNumber);

  // Fragments beyond the point count are unused texture pixels.
  if (selfIndex >= count) {
    fragColor = vec4(0.0);
    return;
  }

  // An absent point neither moves nor blocks (its position is NaN).
  if (texelFetch(exitTexture, pointTexel, 0).g > 0.5) {
    fragColor = vec4(0.0);
    return;
  }

  vec2 position = texelFetch(positionsTexture, pointTexel, 0).rg;
  float selfRadius = effectiveRadius(texelFetch(sizeTexture, pointTexel, 0).r);
  float selfRadius2 = selfRadius * selfRadius;

  // No pair can touch beyond selfRadius + maxRadius: reject on the position
  // alone before paying for the size and exit fetches.
  float rejectDistance = selfRadius + maxRadius;
  float rejectDistance2 = rejectDistance * rejectDistance;

  vec2 correction = vec2(0.0);
  for (int i = 0; i < count; i += 1) {
    if (i == selfIndex) continue;
    ivec2 texel = ivec2(i % size, i / size);
    vec2 otherPosition = texelFetch(positionsTexture, texel, 0).rg;
    vec2 distVector = position - otherPosition;
    float dist2 = dot(distVector, distVector);
    // Written as \`!(dist2 < bound)\` so a NaN position is rejected too — a NaN
    // fails every comparison, and \`>=\` would let it through.
    if (!(dist2 < rejectDistance2)) continue;
    // Absent points are skipped through exit.G, never by their position: a point
    // removed with an animated setPointPositions keeps its last finite position
    // on the GPU after the fade. Same test as the slot peel and the many-body pass.
    if (texelFetch(exitTexture, texel, 0).g > 0.5) continue;

    float otherRadius = effectiveRadius(texelFetch(sizeTexture, texel, 0).r);
    float contact = selfRadius + otherRadius;
    if (dist2 >= contact * contact) continue;

    float dist = sqrt(dist2);
    vec2 direction;
    if (dist > 1e-4) {
      direction = distVector / dist;
    } else {
      // Coincident points have no separation direction. Push along a
      // per-point golden-angle direction: consecutive indices fan out in
      // well-separated directions, so a stack disperses deterministically.
      float angle = float(selfIndex) * 2.399963229728653;
      direction = vec2(cos(angle), sin(angle));
      dist = 0.0;
    }

    // Project the pair to contact; the bigger disc yields less (d3's r² split).
    float otherRadius2 = otherRadius * otherRadius;
    float overlap = contact - dist;
    correction += direction * (overlap * otherRadius2 / (selfRadius2 + otherRadius2));
  }

  // Optional cooling: alpha^cooling, 1 at cooling 0 (the branch avoids pow(0, 0)).
  float cooling = collisionCooling > 0.0 ? pow(max(alpha, 0.0), collisionCooling) : 1.0;
  correction *= collisionStrength * cooling;

  // Cap the per-pass correction at one own radius. A point deep in a pile sums
  // many overlapping pairs into one large vector; the cap keeps the direction
  // (away from where the pile is densest) and bounds the step, so the pile
  // inflates over a few passes instead of exploding and ping-ponging back.
  float maxStep = selfRadius;
  float speed = length(correction);
  if (speed > maxStep) correction *= maxStep / speed;

  fragColor = vec4(correction, 0.0, 0.0);
}
`,BT=`#version 300 es
precision highp float;
// Fragment shaders default int to mediump, guaranteed only to 32767 —
// point indices go far higher.
precision highp int;

// Pairwise collision for large graphs, against depth-peeled per-cell slots.
// Used above ALL_PAIRS_MAX_POINTS (index.ts); below it the all-pairs pass tests
// every pair instead.
//
// The grid cell spans the contact range (≥ 2 × the largest radius), so every
// point this one can touch is in the 3×3 block around its cell. Each hash
// bucket's K slots hold a uniform random K-subset of its occupants, re-drawn
// every pass (build-nearfield-slots.vert). A bucket with K or fewer points is
// listed in full; denser buckets supply a fresh sample. Distant cells share
// this slot budget; the world-cell check below rejects aliased candidates.
// The cap below keeps each step bounded. No cell mean is ever used — a contact test
// against a mean cannot see a pair that overlaps while the mean sits out of
// range, which is how the previous grid path stalled in dense piles.
//
// The pairwise response is the all-pairs shader's and must stay identical to
// it: project the pair to contact along the line of centers, split by r² so
// the smaller disc yields, scale by \`collisionStrength\`, cap at one own radius
// per pass. Like it, this is a position correction and not a force: no alpha
// unless \`collisionCooling\` opts in, integrated with friction 1.

uniform highp sampler2D positionsTexture;
uniform highp sampler2D sizeTexture;
uniform highp sampler2D exitTexture;
// One layer per peeling pass, [point index, hash] per cell. Float data —
// highp, the default sampler precision is lowp.
uniform highp sampler2DArray slotsTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform forceCollisionSlotsUniforms {
  float pointsTextureSize;
  float gridSize;
  float slotCount;
  float collisionStrength;
  float collisionRadius;
  float collisionPadding;
  float alpha;
  float collisionCooling; // 0: full strength at every alpha; 1: scaled by alpha like the other forces
  float cellsPerUnit;
  float rotationSeed;
  vec2 collisionOrigin; // the world origin: where cells are counted from (collision-grid.ts)
} forceCollisionSlots;

#define pointsTextureSize forceCollisionSlots.pointsTextureSize
#define gridSize forceCollisionSlots.gridSize
#define slotCount forceCollisionSlots.slotCount
#define collisionStrength forceCollisionSlots.collisionStrength
#define collisionRadius forceCollisionSlots.collisionRadius
#define collisionPadding forceCollisionSlots.collisionPadding
#define alpha forceCollisionSlots.alpha
#define collisionCooling forceCollisionSlots.collisionCooling
#define cellsPerUnit forceCollisionSlots.cellsPerUnit
#define rotationSeed forceCollisionSlots.rotationSeed
#define collisionOrigin forceCollisionSlots.collisionOrigin
#else
uniform float pointsTextureSize;
uniform float gridSize;
uniform float slotCount;
uniform float collisionStrength;
uniform float collisionRadius;
uniform float collisionPadding;
uniform float alpha;
uniform float collisionCooling;
uniform float cellsPerUnit;
uniform float rotationSeed;
uniform vec2 collisionOrigin;
#endif

// @collision-grid

out vec4 fragColor;

// Effective collision radius: the fixed radius or half the size, plus padding.
// Must match the all-pairs path and the link force's rest-length floor.
float effectiveRadius(float size) {
  return (collisionRadius > 0.0 ? collisionRadius : size * 0.5) + collisionPadding;
}

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);
  int size = int(pointsTextureSize);
  int selfIndex = pointTexel.y * size + pointTexel.x;

  // An absent point neither moves nor blocks (its position is NaN).
  if (texelFetch(exitTexture, pointTexel, 0).g > 0.5) {
    fragColor = vec4(0.0);
    return;
  }

  vec2 position = texelFetch(positionsTexture, pointTexel, 0).rg;
  float selfRadius = effectiveRadius(texelFetch(sizeTexture, pointTexel, 0).r);
  float selfRadius2 = selfRadius * selfRadius;

  // Must match the cell formula of the peel pass exactly.
  int cells = int(gridSize);
  highp ivec2 pointCell = collisionCell(position, collisionOrigin, cellsPerUnit);

  vec2 correction = vec2(0.0);
  int slots = int(slotCount);

  for (int j = -1; j <= 1; j += 1) {
    for (int i = -1; i <= 1; i += 1) {
      highp ivec2 cell = pointCell + ivec2(i, j);
      ivec2 slotCell = collisionTexel(cell, rotationSeed, cells);

      // An exhausted cell peels empty slots (index -1) for the remaining
      // layers; empty layers can't be followed by occupied ones within a cell.
      for (int s = 0; s < slots; s += 1) {
        float slotIndex = texelFetch(slotsTexture, ivec3(slotCell, s), 0).r;
        if (slotIndex < 0.0) break;
        // Exact \`==\` on a float-stored index holds for whole numbers below 2^24
        // — every realistic graph (a points texture bigger than 4096²).
        int other = int(slotIndex);
        if (other == selfIndex) continue;

        ivec2 otherTexel = ivec2(other % size, other / size);
        vec2 otherPosition = texelFetch(positionsTexture, otherTexel, 0).rg;
        // Hash aliases share the slot budget, but never create a phantom contact
        // or count one neighbour twice when two scanned cells share a texel.
        if (any(notEqual(collisionCell(otherPosition, collisionOrigin, cellsPerUnit), cell))) continue;
        vec2 distVector = position - otherPosition;
        float dist2 = dot(distVector, distVector);

        float otherRadius = effectiveRadius(texelFetch(sizeTexture, otherTexel, 0).r);
        float contact = selfRadius + otherRadius;
        if (dist2 >= contact * contact) continue;

        float dist = sqrt(dist2);
        vec2 direction;
        if (dist > 1e-4) {
          direction = distVector / dist;
        } else {
          // Coincident points have no separation direction. Push along a
          // per-point golden-angle direction: consecutive indices fan out in
          // well-separated directions, so a stack disperses deterministically.
          float angle = float(selfIndex) * 2.399963229728653;
          direction = vec2(cos(angle), sin(angle));
          dist = 0.0;
        }

        // Project the pair to contact; the bigger disc yields less (d3's r² split).
        float otherRadius2 = otherRadius * otherRadius;
        float overlap = contact - dist;
        correction += direction * (overlap * otherRadius2 / (selfRadius2 + otherRadius2));
      }
    }
  }

  // Optional cooling: alpha^cooling, 1 at cooling 0 (the branch avoids pow(0, 0)).
  float cooling = collisionCooling > 0.0 ? pow(max(alpha, 0.0), collisionCooling) : 1.0;
  correction *= collisionStrength * cooling;

  // Cap the per-pass correction at one own radius. A point deep in a pile sums
  // many overlapping pairs into one large vector; the cap keeps the direction
  // (away from where the pile is densest) and bounds the step, so the pile
  // inflates over a few passes instead of exploding and ping-ponging back.
  float maxStep = selfRadius;
  float speed = length(correction);
  if (speed > maxStep) correction *= maxStep / speed;

  fragColor = vec4(correction, 0.0, 0.0);
}
`,Gu=`#version 300 es
precision highp float;

// One depth-peeling pass of a per-cell point-slot build. Shared by the
// many-body near field and the collision force (ForceCollision/index.ts),
// which bind their own grid size, splice in their own cell formula, and hand
// the previous pass over in their own kind of target (COLLISION_SLOTS).
//
// A grid's near field needs actual point-to-point interactions (cell centroids
// alone exert a purely radial force that flattens dense hubs into disks and
// spikes, and a contact test against a centroid cannot see a pair that overlaps
// while the cell mean sits out of range). Each peeling pass selects, per cell,
// the not-yet-peeled point with the smallest per-tick random hash: the depth
// test keeps the smallest \`hashValue\` among eligible points, and eligibility
// excludes points already captured by the previous slot (hash <= previous
// slot's hash). Running K passes yields a uniform random K-subset per cell,
// re-randomized every tick via \`randomSeed\`; force-nearfield.frag turns it into
// an unbiased estimate of the cell's exact all-pairs repulsion (Monte-Carlo
// P3M), and force-collision-slots.frag resolves contacts against it directly.

uniform highp sampler2D positionsTexture;
#ifdef COLLISION_SLOTS
// The collision force peels into a pair of 2D targets and copies each pass into
// its layer of the array it reads (ForceCollision/index.ts): pass k−1's target.
uniform highp sampler2D previousSlot;
#else
// The slot array holding pass k−1 (the other one of the two, see NearFieldSlots
// in index.ts); previousLayer is its layer. Float data — highp.
uniform highp sampler2DArray previousSlot;
#endif
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform buildNearFieldSlotsUniforms {
  float pointsTextureSize;
  float levelGridSize;
  float hasPreviousSlot;
  float randomSeed;
#ifdef COLLISION_SLOTS
  float cellsPerUnit;
  float rotationSeed;
  vec2 collisionOrigin; // the world origin: where cells are counted from (collision-grid.ts)
#else
  float previousLayer;
#endif
} buildNearFieldSlots;

#define pointsTextureSize buildNearFieldSlots.pointsTextureSize
#define levelGridSize buildNearFieldSlots.levelGridSize
#define hasPreviousSlot buildNearFieldSlots.hasPreviousSlot
#define randomSeed buildNearFieldSlots.randomSeed
#ifdef COLLISION_SLOTS
#define collisionScale buildNearFieldSlots.cellsPerUnit
#define rotationSeed buildNearFieldSlots.rotationSeed
#define collisionOrigin buildNearFieldSlots.collisionOrigin
#else
#define previousLayer buildNearFieldSlots.previousLayer
#endif
#else
uniform float pointsTextureSize;
uniform float levelGridSize;
uniform float hasPreviousSlot;
uniform float randomSeed;
#ifdef COLLISION_SLOTS
uniform float collisionScale;
uniform float rotationSeed;
uniform vec2 collisionOrigin;
#else
uniform float previousLayer;
#endif
#endif

#ifdef COLLISION_SLOTS
// @collision-grid
#else
// @grid-cell
#endif

in vec2 pointIndices;

out vec2 slotData; // [point index, hash]

void main() {
  ivec2 pointTexel = ivec2(pointIndices);

  // Absent points must not be captured as neighbors — a NaN position bins to an
  // undefined cell and its distance poisons the force of every point sampling
  // that slot. Same guard as calculate-level.vert. (exit.G = absent)
  vec4 exitStatus = texelFetch(exitTexture, pointTexel, 0);
  if (exitStatus.g > 0.5) {
    slotData = vec2(-1.0, 1.0);
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 1.0;
    return;
  }

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  float index = pointIndices.y * pointsTextureSize + pointIndices.x;

  // Per-tick random ordering via an integer hash (lowbias32). A fract(sin(...))
  // hash breaks down here: at large point indices GPU sin() loses precision
  // (differently per vendor), producing correlated or colliding hashes — and a
  // hash collision makes the peeling test below silently drop a point from the
  // sample. Integer ops are exact everywhere, and both inputs are exact (the
  // index is an integer-valued float; floatBitsToUint reinterprets seed bits).
  uint h = uint(index) ^ floatBitsToUint(randomSeed);
  h ^= h >> 16u;
  h *= 0x7feb352du;
  h ^= h >> 15u;
  h *= 0x846ca68bu;
  h ^= h >> 16u;
  // Top 24 bits only, so the value is exactly representable in a float32 and
  // round-trips bit-exactly through the slot texture into the next pass's
  // comparison. Kept strictly inside (0, 1) so the depth range is safe.
  float hashValue = (float(h >> 8u) + 0.5) / 16777216.0;
  hashValue = 0.001 + hashValue * 0.998;

  // The cell formula shared with the aggregation and force shaders (grid-cell.ts).
#ifdef COLLISION_SLOTS
  highp ivec2 worldCell = collisionCell(pointPosition.rg, collisionOrigin, collisionScale);
  ivec2 cell = collisionTexel(worldCell, rotationSeed, int(levelGridSize));
#else
  ivec2 cell = gridCell(pointPosition.rg, levelGridSize);
#endif

  if (hasPreviousSlot > 0.5) {
#ifdef COLLISION_SLOTS
    vec2 previous = texelFetch(previousSlot, cell, 0).rg;
#else
    vec2 previous = texelFetch(previousSlot, ivec3(cell, int(previousLayer)), 0).rg;
#endif
    // Eligible only if the previous slot captured a point with a smaller hash.
    // An empty previous slot (index -1) means the cell is exhausted — otherwise
    // this pass would re-capture already-peeled points and double-count them.
    if (previous.x < 0.0 || hashValue <= previous.y) {
      slotData = vec2(-1.0, 1.0);
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 1.0;
      return;
    }
  }

  slotData = vec2(index, hashValue);
  vec2 ndc = 2.0 * (vec2(cell) + 0.5) / levelGridSize - 1.0;
  // The depth test (less) keeps the eligible point with the smallest hash.
  gl_Position = vec4(ndc, hashValue * 2.0 - 1.0, 1.0);
  gl_PointSize = 1.0;
}
`,Qu=`#version 300 es
precision highp float;

in vec2 slotData;
out vec4 fragColor;

void main() {
  fragColor = vec4(slotData, 0.0, 0.0);
}
`,UT=1024,zn=[[667,902],[155,118]],zT=t=>t*397&UT-1,Ko="// @collision-grid",Ju=`
// The cell holding a world position, counted from the anchor — the world
// origin, bound by the host as a uniform and passed in — unbounded:
// collisionTexel wraps it onto the grid. contactPerUnit is 1 / the cell size,
// the same bits in every program.
highp ivec2 collisionCell(vec2 worldPosition, vec2 anchor, float contactPerUnit) {
  // The only rounded steps: one subtraction, one multiplication, one floor.
  vec2 cell = floor((worldPosition - anchor) * contactPerUnit);
  // Bounded to whole numbers an int holds exactly, so an infinite position
  // lands on a cell instead of an undefined conversion.
  return ivec2(clamp(cell, vec2(-16777216.0), vec2(16777216.0)));
}

// How far one axis of a cell's texel is rotated: by r(k) = a·k² + b·k (mod the
// grid), k the cell's block along the OTHER axis, counted from the anchor's
// block (whose r is 0). Quadratic, so the centroid of two cells symmetric
// about a third never lands on it. uint arithmetic: it wraps modulo 2^32,
// which keeps the low bits — all the mask keeps — exact.
highp int collisionRotation(highp int block, highp uint square, highp uint linear, highp int texelMask) {
  highp uint k = uint(block);
  return int((square * k * k + linear * k) & uint(texelMask));
}

// The texel a cell hashes to this tick: the cell, rotated by its blocks,
// modulo the grid per axis — in [0, texelsPerAxis - 1] for any cell, negative
// ones included. Inside the anchor's block it is the cell itself. tickSeed is
// this tick's collisionRotationSeed, the same bits in every program.
highp ivec2 collisionTexel(highp ivec2 cell, float tickSeed, highp int texelsPerAxis) {
  highp int texelMask = texelsPerAxis - 1;
  highp ivec2 block = cell >> int(log2(float(texelsPerAxis)) + 0.5);
  highp uint tick = uint(tickSeed);
  highp ivec2 rotation = ivec2(
    collisionRotation(block.y, ${zn[0][0]}u, ${zn[0][1]}u + tick, texelMask),
    collisionRotation(block.x, ${zn[1][0]}u, ${zn[1][1]}u + tick, texelMask));
  return (cell + rotation) & texelMask;
}
`,LT=new Set(Ju.replace(/\/\/.*$/gm,"").match(/\b[A-Za-z_]\w*\b/g));function Uc(t){if(!t.includes(Ko))throw new Error(`Shader is missing the "${Ko}" marker for the shared collision-grid code`);for(const e of t.match(/^[ \t]*#define[ \t]+\w+/gm)??[]){const i=e.replace(/^[ \t]*#define[ \t]+/,"");if(LT.has(i))throw new Error(`Shader macro "${i}" collides with an identifier of the shared collision-grid code`)}return t.replace(Ko,Ju)}const WT=512,sn=t=>Math.min(WT,Math.max(8,Math.pow(2,Math.ceil(Math.log2(2*Math.sqrt(t)))))),eh=t=>t<=16384?32:t<=65536?16:8,VT=4096,zi=2;class HT extends ct{constructor(){super(...arguments),this.tick=0,this.slotCount=0,this.peelTargets=[],this.gridSize=0,this.cellSize=0,this.maxRadius=0}get resolvedSizeTexture(){if(!(!this.sizeTexture||this.sizeTexture.destroyed))return this.sizeTexture}get usesAllPairs(){return(this.data.pointsNumber??0)<=VT}create(){var e;const{device:i,store:n,data:r,config:o}=this;if(!n.pointsTextureSize||r.pointsNumber===void 0)return;let s=o.pointDefaultSize??Re.pointDefaultSize;if(r.pointSizes&&r.pointsNumber!==void 0)for(let d=0;d<r.pointsNumber;d++)s=Math.max(s,r.getResolvedPointSize(d));const a=o.simulationCollisionRadius??0,l=o.simulationCollisionPadding??0;this.maxRadius=(a>0?a:s*.5)+l,this.usesAllPairs?(this.destroySlotTargets(),this.gridSize=0,this.cellSize=0):(this.gridSize=sn(r.pointsNumber),this.cellSize=Math.max(this.maxRadius*2,8),this.createSlotTargets());const c=new Float32Array(n.pointsTextureSize*n.pointsTextureSize*4);for(let d=0;d<r.pointsNumber;d++)c[d*4]=r.getResolvedPointSize(d);(!this.sizeTexture||this.sizeTexture.destroyed||this.sizeTexture.width!==n.pointsTextureSize||this.sizeTexture.height!==n.pointsTextureSize)&&(this.sizeTexture&&!this.sizeTexture.destroyed&&this.sizeTexture.destroy(),this.sizeTexture=i.createTexture({width:n.pointsTextureSize,height:n.pointsTextureSize,format:"rgba32float",usage:O.SAMPLE|O.COPY_DST})),this.sizeTexture.copyImageData({data:c,bytesPerRow:q("rgba32float",n.pointsTextureSize),mipLevel:0,x:0,y:0}),(!this.pointIndices||this.previousPointsTextureSize!==n.pointsTextureSize)&&(this.pointIndices&&!this.pointIndices.destroyed&&this.pointIndices.destroy(),this.pointIndices=i.createBuffer({data:un(n.pointsTextureSize),usage:U.VERTEX|U.COPY_DST}),(e=this.peelCommand)==null||e.setAttributes({pointIndices:this.pointIndices})),this.previousPointsTextureSize=n.pointsTextureSize}initPrograms(){const{device:e,store:i,data:n}=this;!n.pointsNumber||!i.pointsTextureSize||(this.vertexCoordBuffer||(this.vertexCoordBuffer=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.forceAllPairsUniformStore||(this.forceAllPairsUniformStore=new ee(e,{forceCollisionAllPairsUniforms:{uniformTypes:{pointsTextureSize:"f32",pointsNumber:"f32",collisionStrength:"f32",collisionRadius:"f32",collisionPadding:"f32",maxRadius:"f32",alpha:"f32",collisionCooling:"f32"}}})),this.forceAllPairsCommand||(this.forceAllPairsCommand=new Z(e,{fs:OT,vs:_e,topology:"triangle-strip",vertexCount:4,attributes:{vertexCoord:this.vertexCoordBuffer},bufferLayout:[{name:"vertexCoord",format:"float32x2"}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{forceCollisionAllPairsUniforms:this.forceAllPairsUniformStore.getManagedUniformBuffer("forceCollisionAllPairsUniforms")},parameters:G})),this.peelUniformStore||(this.peelUniformStore=new ee(e,{buildNearFieldSlotsUniforms:{uniformTypes:{pointsTextureSize:"f32",levelGridSize:"f32",hasPreviousSlot:"f32",randomSeed:"f32",cellsPerUnit:"f32",rotationSeed:"f32",collisionOrigin:"vec2<f32>"}}})),this.peelCommand||(this.peelCommand=new Z(e,{fs:Qu,vs:Uc(Gu),topology:"point-list",vertexCount:n.pointsNumber,attributes:{...this.pointIndices&&{pointIndices:this.pointIndices}},bufferLayout:[{name:"pointIndices",format:"float32x2"}],defines:{USE_UNIFORM_BUFFERS:!0,COLLISION_SLOTS:!0},bindings:{buildNearFieldSlotsUniforms:this.peelUniformStore.getManagedUniformBuffer("buildNearFieldSlotsUniforms")},parameters:{...G,blend:!1,depthWriteEnabled:!0,depthCompare:"less"}})),this.forceSlotsUniformStore||(this.forceSlotsUniformStore=new ee(e,{forceCollisionSlotsUniforms:{uniformTypes:{pointsTextureSize:"f32",gridSize:"f32",slotCount:"f32",collisionStrength:"f32",collisionRadius:"f32",collisionPadding:"f32",alpha:"f32",collisionCooling:"f32",cellsPerUnit:"f32",rotationSeed:"f32",collisionOrigin:"vec2<f32>"}}})),this.forceSlotsCommand||(this.forceSlotsCommand=new Z(e,{fs:Uc(BT),vs:_e,topology:"triangle-strip",vertexCount:4,attributes:{vertexCoord:this.vertexCoordBuffer},bufferLayout:[{name:"vertexCoord",format:"float32x2"}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{forceCollisionSlotsUniforms:this.forceSlotsUniformStore.getManagedUniformBuffer("forceCollisionSlotsUniforms")},parameters:G})))}run(){const{store:e,data:i,points:n}=this;n&&i.pointsNumber!==void 0&&(!n.previousPositionTexture||n.previousPositionTexture.destroyed||!n.exitTexture||n.exitTexture.destroyed||!n.velocityFbo||n.velocityFbo.destroyed||!this.sizeTexture||this.sizeTexture.destroyed||e.pointsTextureSize===this.previousPointsTextureSize&&(this.usesAllPairs?this.drawAllPairs():this.drawSlots()))}destroy(){var e,i,n,r,o,s;(e=this.peelCommand)==null||e.destroy(),this.peelCommand=void 0,(i=this.forceSlotsCommand)==null||i.destroy(),this.forceSlotsCommand=void 0,(n=this.forceAllPairsCommand)==null||n.destroy(),this.forceAllPairsCommand=void 0,this.destroySlotTargets(),this.sizeTexture&&!this.sizeTexture.destroyed&&this.sizeTexture.destroy(),this.sizeTexture=void 0,(r=this.peelUniformStore)==null||r.destroy(),this.peelUniformStore=void 0,(o=this.forceSlotsUniformStore)==null||o.destroy(),this.forceSlotsUniformStore=void 0,(s=this.forceAllPairsUniformStore)==null||s.destroy(),this.forceAllPairsUniformStore=void 0,this.pointIndices&&!this.pointIndices.destroyed&&this.pointIndices.destroy(),this.pointIndices=void 0,this.vertexCoordBuffer&&!this.vertexCoordBuffer.destroyed&&this.vertexCoordBuffer.destroy(),this.vertexCoordBuffer=void 0}drawAllPairs(){const{device:e,store:i,data:n,points:r,config:o}=this;if(!r||!r.previousPositionTexture||!r.exitTexture||!r.velocityFbo||!this.sizeTexture||!this.forceAllPairsCommand||!this.forceAllPairsUniformStore||!n.pointsNumber)return;this.forceAllPairsUniformStore.setUniforms({forceCollisionAllPairsUniforms:{pointsTextureSize:i.pointsTextureSize??0,pointsNumber:n.pointsNumber,collisionStrength:o.simulationCollision??0,collisionRadius:o.simulationCollisionRadius??0,collisionPadding:o.simulationCollisionPadding??0,maxRadius:this.maxRadius,alpha:i.alpha,collisionCooling:o.simulationCollisionCooling??0}}),this.forceAllPairsCommand.setBindings({positionsTexture:r.previousPositionTexture,sizeTexture:this.sizeTexture,exitTexture:r.exitTexture});const s=e.beginRenderPass({framebuffer:r.velocityFbo,clearColor:[0,0,0,0]});this.forceAllPairsCommand.draw(s),s.end()}drawSlots(){const{device:e,store:i,data:n,points:r,config:o}=this;if(!r||!r.previousPositionTexture||!r.exitTexture||!r.velocityFbo||!this.sizeTexture||!this.peelCommand||!this.peelUniformStore||!this.forceSlotsCommand||!this.forceSlotsUniformStore||!this.pointIndices||!n.pointsNumber||this.peelTargets.length!==zi||!this.slotsArrayTexture||this.slotsArrayTexture.destroyed||!this.gridSize||!this.slotCount)return;const s=1/this.cellSize,a=zT(this.tick++),l=i.getRandomFloat(0,1);this.peelCommand.setVertexCount(n.pointsNumber);for(let d=0;d<this.slotCount;d+=1){const u=this.peelTargets[d%zi],h=this.peelTargets[(d+1)%zi];if(!u||u.fbo.destroyed||!h||h.texture.destroyed)continue;this.peelUniformStore.setUniforms({buildNearFieldSlotsUniforms:{pointsTextureSize:i.pointsTextureSize??0,levelGridSize:this.gridSize,hasPreviousSlot:d===0?0:1,randomSeed:l,cellsPerUnit:s,rotationSeed:a,collisionOrigin:i.worldOrigin}}),this.peelCommand.setBindings({positionsTexture:r.previousPositionTexture,exitTexture:r.exitTexture,previousSlot:d===0?r.previousPositionTexture:h.texture});const p=e.beginRenderPass({framebuffer:u.fbo,clearColor:[-1,1,0,0],clearDepth:1});this.peelCommand.draw(p),p.end();const g=e.createCommandEncoder();g.copyTextureToTexture({sourceTexture:u.texture,destinationTexture:this.slotsArrayTexture,destinationOrigin:[0,0,d],width:this.gridSize,height:this.gridSize}),e.submit(g.finish())}this.forceSlotsUniformStore.setUniforms({forceCollisionSlotsUniforms:{pointsTextureSize:i.pointsTextureSize??0,gridSize:this.gridSize,slotCount:this.slotCount,collisionStrength:o.simulationCollision??0,collisionRadius:o.simulationCollisionRadius??0,collisionPadding:o.simulationCollisionPadding??0,alpha:i.alpha,collisionCooling:o.simulationCollisionCooling??0,cellsPerUnit:s,rotationSeed:a,collisionOrigin:i.worldOrigin}}),this.forceSlotsCommand.setBindings({positionsTexture:r.previousPositionTexture,sizeTexture:this.sizeTexture,exitTexture:r.exitTexture,slotsTexture:this.slotsArrayTexture});const c=e.beginRenderPass({framebuffer:r.velocityFbo,clearColor:[0,0,0,0]});this.forceSlotsCommand.draw(c),c.end()}createSlotTargets(){const{device:e}=this,i=eh(this.data.pointsNumber??0),n=this.peelTargets[0];if(!(n&&!n.texture.destroyed&&n.texture.width===this.gridSize&&n.texture.height===this.gridSize&&this.peelTargets.length===zi&&this.slotsArrayTexture&&!this.slotsArrayTexture.destroyed&&this.slotCount===i)){this.destroySlotTargets(),this.slotCount=i;for(let r=0;r<zi;r+=1){const o=e.createTexture({width:this.gridSize,height:this.gridSize,format:"rg32float",usage:O.SAMPLE|O.RENDER|O.COPY_SRC}),s=e.createFramebuffer({width:this.gridSize,height:this.gridSize,colorAttachments:[o],depthStencilAttachment:"depth24plus"});this.peelTargets.push({texture:o,fbo:s})}this.slotsArrayTexture=e.createTexture({dimension:"2d-array",width:this.gridSize,height:this.gridSize,depth:i,format:"rg32float",usage:O.SAMPLE|O.COPY_DST})}}destroySlotTargets(){for(const e of this.peelTargets)e.fbo.destroyed||e.fbo.destroy();for(const e of this.peelTargets)e.texture.destroyed||e.texture.destroy();this.peelTargets=[],this.slotsArrayTexture&&!this.slotsArrayTexture.destroyed&&this.slotsArrayTexture.destroy(),this.slotsArrayTexture=void 0,this.slotCount=0}}const $T=`#version 300 es
precision highp float;

uniform highp sampler2D positionsTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform forceGravityUniforms {
  float gravity;
  vec2 worldOrigin;
  float alpha;
} forceGravity;

#define gravity forceGravity.gravity
#define worldOrigin forceGravity.worldOrigin
#define alpha forceGravity.alpha
#else
uniform float gravity;
uniform vec2 worldOrigin;
uniform float alpha;
#endif

out vec4 fragColor;

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);

  vec4 velocity = vec4(0.0);

  // A linear spring toward the fixed world origin (the centre of the space)
  vec2 distVector = worldOrigin - pointPosition.rg;
  float dist = sqrt(dot(distVector, distVector));
  if (dist > 0.0) {
    float angle = atan(distVector.y, distVector.x);
    float additionalVelocity = alpha * gravity * dist * 0.1;
    velocity.rg += additionalVelocity * vec2(cos(angle), sin(angle));
  }

  fragColor = velocity;
}`;class XT extends ct{initPrograms(){const{device:e,points:i,store:n}=this;!i||!n.pointsTextureSize||(this.vertexCoordBuffer||(this.vertexCoordBuffer=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.uniformStore||(this.uniformStore=new ee(e,{forceGravityUniforms:{uniformTypes:{gravity:"f32",worldOrigin:"vec2<f32>",alpha:"f32"}}})),this.runCommand||(this.runCommand=new Z(e,{fs:$T,vs:_e,topology:"triangle-strip",vertexCount:4,attributes:{vertexCoord:this.vertexCoordBuffer},bufferLayout:[{name:"vertexCoord",format:"float32x2"}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{forceGravityUniforms:this.uniformStore.getManagedUniformBuffer("forceGravityUniforms")},parameters:G})))}run(){const{device:e,points:i,store:n}=this;if(!i||!this.runCommand||!this.uniformStore||!i.previousPositionTexture||i.previousPositionTexture.destroyed||!i.velocityFbo||i.velocityFbo.destroyed)return;this.uniformStore.setUniforms({forceGravityUniforms:{gravity:this.config.simulationGravity,worldOrigin:n.worldOrigin,alpha:n.alpha}}),this.runCommand.setBindings({positionsTexture:i.previousPositionTexture});const r=e.beginRenderPass({framebuffer:i.velocityFbo,clearColor:[0,0,0,0]});this.runCommand.draw(r),r.end()}destroy(){var e,i;(e=this.runCommand)==null||e.destroy(),this.runCommand=void 0,(i=this.uniformStore)==null||i.destroy(),this.uniformStore=void 0,this.vertexCoordBuffer&&!this.vertexCoordBuffer.destroyed&&this.vertexCoordBuffer.destroy(),this.vertexCoordBuffer=void 0}}function YT(t){return`#version 300 es
precision highp float;

uniform highp sampler2D positionsTexture;
uniform highp sampler2D exitTexture;
uniform highp sampler2D linkInfoTexture; // Texture storing first link indices and amount
uniform highp sampler2D linkNeighborAndSpringTexture; // Neighbor texel in RG, bias and strength in BA
uniform highp sampler2D linkRandomDistanceTexture;
// Resolved point sizes (r channel), laid out like the positions texture. Only
// read while useCollisionRadii is set; otherwise a placeholder is bound.
uniform highp sampler2D sizeTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform forceLinkUniforms {
  float linkSpring;
  float linkDistance;
  vec2 linkDistRandomVariationRange;
  float linksTextureSize;
  float alpha;
  float collisionRadius;   // > 0: one fixed radius for every point; 0: size / 2
  float collisionPadding;
  float useCollisionRadii; // 1 while collision is on: rest length >= contact distance
} forceLink;

#define linkSpring forceLink.linkSpring
#define linkDistance forceLink.linkDistance
#define linkDistRandomVariationRange forceLink.linkDistRandomVariationRange
#define linksTextureSize forceLink.linksTextureSize
#define alpha forceLink.alpha
#define collisionRadius forceLink.collisionRadius
#define collisionPadding forceLink.collisionPadding
#define useCollisionRadii forceLink.useCollisionRadii
#else
uniform float linkSpring;
uniform float linkDistance;
uniform vec2 linkDistRandomVariationRange;
uniform float linksTextureSize;
uniform float alpha;
uniform float collisionRadius;
uniform float collisionPadding;
uniform float useCollisionRadii;
#endif

out vec4 fragColor;

const float MAX_LINKS = ${t}.0;

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vec4 velocity = vec4(0.0);

  // This point's collision radius, for the rest-length floor below.
  float selfRadius = 0.0;
  if (useCollisionRadii > 0.5) {
    float selfSize = texelFetch(sizeTexture, pointTexel, 0).r;
    selfRadius = (collisionRadius > 0.0 ? collisionRadius : selfSize * 0.5) + collisionPadding;
  }

  vec4 linkInfo = texelFetch(linkInfoTexture, pointTexel, 0);
  float iCount = linkInfo.r;
  float jCount = linkInfo.g;
  float linkAmount = linkInfo.b;
  if (linkAmount > 0.0) {
    for (float i = 0.0; i < MAX_LINKS; i += 1.0) {
      if (i < linkAmount) {
        if (iCount >= linksTextureSize) {
          iCount = 0.0;
          jCount += 1.0;
        }
        ivec2 linkTexel = ivec2(iCount, jCount);
        vec4 neighborAndSpring = texelFetch(linkNeighborAndSpringTexture, linkTexel, 0);
        float randomMinDistance = texelFetch(linkRandomDistanceTexture, linkTexel, 0).r;
        float bias = neighborAndSpring.b;
        float strength = neighborAndSpring.a;
        float randomMinLinkDist = randomMinDistance * (linkDistRandomVariationRange.g - linkDistRandomVariationRange.r) + linkDistRandomVariationRange.r;
        randomMinLinkDist *= linkDistance;

        iCount += 1.0;

        ivec2 connectedTexel = ivec2(neighborAndSpring.rg);

        // Skip a link to an absent point — its position would poison the spring
        // force. (exit.G = current absence)
        vec4 connectedExit = texelFetch(exitTexture, connectedTexel, 0);
        if (connectedExit.g > 0.5) {
          continue;
        }

        // While collision is on, a spring must never ask for less than the
        // contact distance: a rest length inside the two radii pulls the pair
        // into overlap every tick, and the two forces settle wherever they
        // balance — a guaranteed partial overlap. Lifting the rest length to the
        // contact distance removes the fight instead of relying on collision to
        // win it; collision then only cleans up transients.
        if (useCollisionRadii > 0.5) {
          float otherSize = texelFetch(sizeTexture, connectedTexel, 0).r;
          float otherRadius = (collisionRadius > 0.0 ? collisionRadius : otherSize * 0.5) + collisionPadding;
          randomMinLinkDist = max(randomMinLinkDist, selfRadius + otherRadius);
        }

        vec4 connectedPointPosition = texelFetch(positionsTexture, connectedTexel, 0);
        float x = connectedPointPosition.x - (pointPosition.x + velocity.x);
        float y = connectedPointPosition.y - (pointPosition.y + velocity.y);
        float l = sqrt(x * x + y * y);

        // Apply the link force
        l = max(l, randomMinLinkDist * 0.99);
        l = (l - randomMinLinkDist) / l;
        l *= linkSpring * alpha;
        l *= strength;
        l *= bias;
        x *= l;
        y *= l;
        velocity.x += x;
        velocity.y += y;
      }
    }
  }

  fragColor = vec4(velocity.rg, 0.0, 0.0);
}
  `}var Is=(t=>(t.OUTGOING="outgoing",t.INCOMING="incoming",t))(Is||{});class zc extends ct{constructor(){super(...arguments),this.linkFirstIndicesAndAmount=new Float32Array,this.maxPointDegree=0}create(e){var i,n,r,o;const{device:s,store:{pointsTextureSize:a,linksTextureSize:l},data:c}=this;if(!a||!l)return;this.linkFirstIndicesAndAmount=new Float32Array(a*a*4);const d=l*l,u=new Float32Array(d*4),h=new Float32Array(d),p=e==="incoming"?c.linksBySource:c.linksByTarget;if(this.maxPointDegree=0,p){const{offsets:P,neighbors:b,linkIndices:k}=p;for(let I=0;I<P.length-1;I++){const x=P[I],T=P[I+1],R=T-x;if(R!==0){this.linkFirstIndicesAndAmount[I*4+0]=x%l,this.linkFirstIndicesAndAmount[I*4+1]=Math.floor(x/l),this.linkFirstIndicesAndAmount[I*4+2]=R;for(let w=x;w<T;w++){const F=b[w],L=k[w],Y=w*4;u[Y]=F%a,u[Y+1]=Math.floor(F/a);const K=((i=c.degree)==null?void 0:i[F])??0,z=((n=c.degree)==null?void 0:n[I])??0,j=K+z,v=j!==0?K/j:.5,N=Math.min(K,z);let A=(r=c.linkStrength)==null?void 0:r[L];(A===void 0||!Number.isFinite(A)||A<0)&&(A=1/Math.max(N,1)),u[Y+2]=v,u[Y+3]=Math.sqrt(A),h[w]=this.store.getRandomFloat(0,1)}this.maxPointDegree=Math.max(this.maxPointDegree,R)}}}const g=!this.linkFirstIndicesAndAmountTexture||this.linkFirstIndicesAndAmountTexture.width!==a||this.linkFirstIndicesAndAmountTexture.height!==a,y=!this.neighborAndSpringTexture||!this.randomDistanceTexture||this.neighborAndSpringTexture.destroyed||this.neighborAndSpringTexture.width!==l||this.neighborAndSpringTexture.height!==l||this.randomDistanceTexture.destroyed;g&&(this.linkFirstIndicesAndAmountTexture&&!this.linkFirstIndicesAndAmountTexture.destroyed&&this.linkFirstIndicesAndAmountTexture.destroy(),this.linkFirstIndicesAndAmountTexture=s.createTexture({width:a,height:a,format:"rgba32float",usage:O.SAMPLE|O.COPY_DST})),this.linkFirstIndicesAndAmountTexture.copyImageData({data:this.linkFirstIndicesAndAmount,bytesPerRow:q("rgba32float",a),mipLevel:0,x:0,y:0}),y&&(this.neighborAndSpringTexture&&!this.neighborAndSpringTexture.destroyed&&this.neighborAndSpringTexture.destroy(),this.randomDistanceTexture&&!this.randomDistanceTexture.destroyed&&this.randomDistanceTexture.destroy(),this.neighborAndSpringTexture=s.createTexture({width:l,height:l,format:"rgba32float",usage:O.SAMPLE|O.COPY_DST}),this.randomDistanceTexture=s.createTexture({width:l,height:l,format:"r32float",usage:O.SAMPLE|O.COPY_DST})),this.neighborAndSpringTexture.copyImageData({data:u,bytesPerRow:q("rgba32float",l),mipLevel:0,x:0,y:0}),this.randomDistanceTexture.copyImageData({data:h,bytesPerRow:q("r32float",l),mipLevel:0,x:0,y:0}),this.previousMaxPointDegree!==void 0&&this.previousMaxPointDegree!==this.maxPointDegree&&((o=this.runCommand)==null||o.destroy(),this.runCommand=void 0),this.previousMaxPointDegree=this.maxPointDegree,this.previousPointsTextureSize=a,this.previousLinksTextureSize=l}initPrograms(){const{device:e,store:i,points:n}=this;!n||!i.pointsTextureSize||!i.linksTextureSize||!this.linkFirstIndicesAndAmountTexture||!this.neighborAndSpringTexture||!this.randomDistanceTexture||(this.vertexCoordBuffer||(this.vertexCoordBuffer=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.uniformStore||(this.uniformStore=new ee(e,{forceLinkUniforms:{uniformTypes:{linkSpring:"f32",linkDistance:"f32",linkDistRandomVariationRange:"vec2<f32>",linksTextureSize:"f32",alpha:"f32",collisionRadius:"f32",collisionPadding:"f32",useCollisionRadii:"f32"}}})),this.runCommand||(this.runCommand=new Z(e,{fs:YT(this.maxPointDegree),vs:_e,topology:"triangle-strip",vertexCount:4,attributes:{vertexCoord:this.vertexCoordBuffer},bufferLayout:[{name:"vertexCoord",format:"float32x2"}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{forceLinkUniforms:this.uniformStore.getManagedUniformBuffer("forceLinkUniforms")},parameters:G})))}run(e){const{device:i,store:n,points:r,config:o}=this;if(!r||!this.runCommand||!this.uniformStore||!r.previousPositionTexture||r.previousPositionTexture.destroyed||!r.exitTexture||r.exitTexture.destroyed||!this.linkFirstIndicesAndAmountTexture||!this.neighborAndSpringTexture||!this.randomDistanceTexture||!r.velocityFbo||r.velocityFbo.destroyed||n.pointsTextureSize!==this.previousPointsTextureSize||n.linksTextureSize!==this.previousLinksTextureSize)return;const s=(o.simulationCollision??0)>0&&e!==void 0&&!e.destroyed;this.uniformStore.setUniforms({forceLinkUniforms:{linkSpring:o.simulationLinkSpring,linkDistance:o.simulationLinkDistance,linkDistRandomVariationRange:ie(o.simulationLinkDistRandomVariationRange,[0,0]),linksTextureSize:n.linksTextureSize,alpha:n.alpha,collisionRadius:o.simulationCollisionRadius??0,collisionPadding:o.simulationCollisionPadding??0,useCollisionRadii:s?1:0}}),this.runCommand.setBindings({positionsTexture:r.previousPositionTexture,exitTexture:r.exitTexture,linkInfoTexture:this.linkFirstIndicesAndAmountTexture,linkNeighborAndSpringTexture:this.neighborAndSpringTexture,linkRandomDistanceTexture:this.randomDistanceTexture,sizeTexture:s?e:r.previousPositionTexture});const a=i.beginRenderPass({framebuffer:r.velocityFbo,clearColor:[0,0,0,0]});this.runCommand.draw(a),a.end()}destroy(){var e,i;(e=this.runCommand)==null||e.destroy(),this.runCommand=void 0,this.linkFirstIndicesAndAmountTexture&&!this.linkFirstIndicesAndAmountTexture.destroyed&&this.linkFirstIndicesAndAmountTexture.destroy(),this.linkFirstIndicesAndAmountTexture=void 0,this.neighborAndSpringTexture&&!this.neighborAndSpringTexture.destroyed&&this.neighborAndSpringTexture.destroy(),this.neighborAndSpringTexture=void 0,this.randomDistanceTexture&&!this.randomDistanceTexture.destroyed&&this.randomDistanceTexture.destroy(),this.randomDistanceTexture=void 0,(i=this.uniformStore)==null||i.destroy(),this.uniformStore=void 0,this.vertexCoordBuffer&&!this.vertexCoordBuffer.destroyed&&this.vertexCoordBuffer.destroy(),this.vertexCoordBuffer=void 0}}const KT=`#version 300 es
precision highp float;

in vec4 vColor;
out vec4 fragColor;

void main() {
  fragColor = vColor;
}`,jT=`#version 300 es
precision highp float;

// Aggregates each point into its grid cell. A level is a plain 2D grid of
// \`levelGridSize\` cells per axis over this tick's data bounds, rendered one
// texel per cell; additive blending accumulates [sum(x), sum(y), count, 0] per
// cell via calculate-level.frag.

uniform highp sampler2D positionsTexture;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform calculateLevelsPreciseUniforms {
  float levelGridSize;
} calculateLevelsPrecise;

#define levelGridSize calculateLevelsPrecise.levelGridSize
#else
uniform float levelGridSize;
#endif

// @grid-cell

in vec2 pointIndices;

out vec4 vColor;

void main() {
  vColor = vec4(0.0);

  ivec2 pointTexel = ivec2(pointIndices);

  // Absent points must not enter the grid — a NaN position bins to a NaN cell and
  // poisons the centermass that drives repulsion for every point. (exit.G = absent)
  vec4 exitStatus = texelFetch(exitTexture, pointTexel, 0);
  if (exitStatus.g > 0.5) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vColor = vec4(pointPosition.rg, 1.0, 0.0);

  // The shared cell formula (grid-cell.ts): the force shaders must bin every
  // point exactly as the aggregation does, or it falls out of the level
  // decomposition's exactly-once coverage.
  ivec2 cell = gridCell(pointPosition.rg, levelGridSize);

  vec2 levelPosition = 2.0 * (vec2(cell) + 0.5) / levelGridSize - 1.0;
  gl_Position = vec4(levelPosition, 0.0, 1.0);
  gl_PointSize = 1.0;
}
`,qT=`#version 300 es
precision highp float;

// One grid level of precise many-body repulsion (Barnes-Hut-style approximation).
//
// Levels are 2D grids of increasing resolution (8², 16², …) holding
// [sum(x), sum(y), count, 0] per cell. The decomposition tiles space exactly
// once across the level passes: after level L the only un-accumulated region is
// a shell of Chebyshev radius r around the point's cell — 5×5 or 3×3 on every
// level but the finest by simulationRepulsionQuality, 3×3 there (getShellRadius
// in index.ts) — which the next level
// refines as its aligned (4r+2)² child block, and which force-nearfield.frag
// finally covers at the finest level. Every level divides this tick's data
// bounds (grid-cell.ts), not the space, shifted by a fresh random offset every
// tick so the boundaries where that split changes never stay on one line
// (ForceManyBody's class doc).

uniform highp sampler2D positionsTexture;
uniform highp sampler2D levelTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform forceLevelPreciseUniforms {
  float levelGridSize;
  float isFirstLevel;
  float alpha;
  float repulsion;
  float shellRadius;
  float parentShellRadius;
} forceLevelPrecise;

#define levelGridSize forceLevelPrecise.levelGridSize
#define isFirstLevel forceLevelPrecise.isFirstLevel
#define alpha forceLevelPrecise.alpha
#define repulsion forceLevelPrecise.repulsion
#define shellRadius forceLevelPrecise.shellRadius
#define parentShellRadius forceLevelPrecise.parentShellRadius
#else
uniform float levelGridSize;
uniform float isFirstLevel;
uniform float alpha;
uniform float repulsion;
// Chebyshev radius of the shell this level leaves to the next (2 = 5×5,
// 1 = 3×3), and the radius the coarser level left, which sizes the child block
// refined here (0 on the coarsest level, which has no parent).
uniform float shellRadius;
uniform float parentShellRadius;
#endif

// @grid-cell

out vec4 fragColor;

// Repulsion from one cell's center of mass — a d3-style clamped
// inverse-distance falloff.
vec2 cellVelocity(ivec2 cell, vec2 position) {
  vec4 centermass = texelFetch(levelTexture, cell, 0);
  // Count-only guard: zero coordinate sums are legitimate, but dividing by a zero
  // count would produce NaN that additive blending propagates into the velocity FBO.
  if (centermass.b <= 0.0) return vec2(0.0);
  vec2 centermassPosition = centermass.rg / centermass.b;
  vec2 distVector = position - centermassPosition;
  float l = dot(distVector, distVector);
  if (l <= 0.0) return vec2(0.0);
  float distanceMin2 = 1.0;
  if (l < distanceMin2) l = sqrt(distanceMin2 * l);
  float addV = alpha * repulsion * centermass.b / sqrt(l);
  return addV * normalize(distVector);
}

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vec2 position = pointPosition.rg;

  int gridSize = int(levelGridSize);
  // The aggregation shader's cell formula (grid-cell.ts), shared exactly.
  ivec2 pointCell = gridCell(position, levelGridSize);

  vec2 velocity = vec2(0.0);

  // The shell is the cells left to the next level. A centroid is only ever used
  // from outside it, so from at least shellRadius cells away.
  int shell = int(shellRadius);
  if (isFirstLevel > 0.5) {
    // Coarsest level: every cell except the shell, which finer levels refine.
    for (int j = 0; j < gridSize; j += 1) {
      for (int i = 0; i < gridSize; i += 1) {
        ivec2 cell = ivec2(i, j);
        ivec2 cellDist = abs(cell - pointCell);
        if (max(cellDist.x, cellDist.y) <= shell) continue;
        velocity += cellVelocity(cell, position);
      }
    }
  } else {
    // The coarser level left its (2r+1)² shell unhandled; those cells refine to
    // the aligned (4r+2)² child block at this level. Sample it minus this
    // level's own shell (always strictly inside the block).
    int parentShell = int(parentShellRadius);
    int blockSize = 2 * (2 * parentShell + 1);
    ivec2 base = (pointCell / 2) * 2 - 2 * parentShell;
    for (int j = 0; j < blockSize; j += 1) {
      for (int i = 0; i < blockSize; i += 1) {
        ivec2 cell = base + ivec2(i, j);
        // Bounds check must precede texelFetch (out-of-range fetches are undefined).
        if (any(lessThan(cell, ivec2(0))) || any(greaterThanEqual(cell, ivec2(gridSize)))) continue;
        ivec2 cellDist = abs(cell - pointCell);
        if (max(cellDist.x, cellDist.y) <= shell) continue;
        velocity += cellVelocity(cell, position);
      }
    }
  }

  fragColor = vec4(velocity, 0.0, 0.0);
}
`,ZT=`#version 300 es
precision highp float;
// Fragment shaders default int to mediump, guaranteed only to 32767 —
// point indices go far higher.
precision highp int;

// Near-field pass of the precise grid repulsion (P3M-style). After the finest
// level pass, the only un-accumulated region is the 3×3 neighborhood of the
// point's cell.
//
// Cell centroids exert a purely radial force there, which flattens dense hubs
// into disks and petals — even as a residual for unsampled mass, the centroid
// bias dominates (tangential repulsion scaled by ~K/n never spreads a dense
// clump before alpha decays). So the near field is a pure Monte-Carlo estimator
// instead: the K depth-peeled points of a cell are a uniform random subset
// (re-drawn every tick by build-nearfield-slots.vert), and weighting each
// sampled pairwise force by count/sampled makes the expected force equal the
// exact all-pairs sum — unbiased, no centroid term. Cells holding ≤ K points
// are sampled exhaustively, so their forces are exact. The per-tick sampling
// noise acts as annealed jitter: it shrinks with alpha and is precisely what
// breaks clumps apart. The point itself is excluded from both the sample and
// the count.

uniform highp sampler2D positionsTexture;
uniform highp sampler2D levelTexture;
uniform highp sampler2D randomValues;
// The near-field slots live in two array textures (one layer per depth-peeling
// pass), so the slot count is a runtime uniform instead of a hard-wired list
// of sampler2Ds: even slots in one array, odd slots in the other, slot s at
// layer s / 2 (see NearFieldSlots in index.ts). Float data — highp, the
// default sampler precision is lowp.
uniform highp sampler2DArray slotsEven;
uniform highp sampler2DArray slotsOdd;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform forceNearFieldUniforms {
  float pointsTextureSize;
  float levelGridSize;
  float maxStep;
  float alpha;
  float repulsion;
  float slotCount;
} forceNearField;

#define pointsTextureSize forceNearField.pointsTextureSize
#define levelGridSize forceNearField.levelGridSize
#define maxStep forceNearField.maxStep
#define alpha forceNearField.alpha
#define repulsion forceNearField.repulsion
#define slotCount forceNearField.slotCount
#else
uniform float pointsTextureSize;
uniform float levelGridSize;
uniform float maxStep;
uniform float alpha;
uniform float repulsion;
uniform float slotCount;
#endif

// @grid-cell

out vec4 fragColor;

// Same clamped inverse-distance falloff as the level passes (must stay identical).
vec2 pairwiseVelocity(vec2 position, vec2 otherPosition, vec2 randomDir) {
  vec2 distVector = position - otherPosition;
  float l = dot(distVector, distVector);
  if (l <= 0.0) {
    // Exactly coincident points have no separation direction, so an inverse-distance
    // force is undefined and they would stay stacked forever — a stack's cell count
    // then repels everything around it, carving a void ring. Kick along this point's
    // random vector instead (each point has a different one, so a pile disperses).
    distVector = randomDir;
    l = dot(distVector, distVector);
    if (l <= 0.0) return vec2(0.0);
  }
  float distanceMin2 = 1.0;
  if (l < distanceMin2) l = sqrt(distanceMin2 * l);
  float addV = alpha * repulsion / sqrt(l);
  return addV * normalize(distVector);
}

// One peeled slot of a cell: the unweighted pairwise force from the sampled
// point, counting it toward the sample size. Empty slots and the point itself
// contribute nothing.
vec2 slotVelocity(vec2 slot, vec2 position, float selfIndex, vec2 randomDir, inout float sampled) {
  float index = slot.x;
  // Skip empty slots (index -1) and the point itself. This exact \`==\` — and the
  // texel math just below — count on a point index fitting exactly in a float,
  // which only holds for whole numbers up to ~16.7M (2^24). That's every
  // realistic graph; you'd need a points texture bigger than 4096² to get there.
  // Past that, indices start rounding, so a point could sample the wrong texel or
  // fail to skip itself — but you'd hit memory limits long before it matters.
  if (index < 0.0 || index == selfIndex) return vec2(0.0);
  int size = int(pointsTextureSize);
  int i = int(index);
  vec4 other = texelFetch(positionsTexture, ivec2(i % size, i / size), 0);
  sampled += 1.0;
  return pairwiseVelocity(position, other.rg, randomDir);
}

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vec2 position = pointPosition.rg;
  // One fragment per point: the fragment's pixel is the point's texel.
  float selfIndex = floor(gl_FragCoord.y) * pointsTextureSize + floor(gl_FragCoord.x);
  vec4 random = texelFetch(randomValues, pointTexel, 0);

  int gridSize = int(levelGridSize);
  ivec2 pointCell = gridCell(position, levelGridSize);

  vec2 velocity = vec2(0.0);

  for (int j = -1; j <= 1; j += 1) {
    for (int i = -1; i <= 1; i += 1) {
      ivec2 cell = pointCell + ivec2(i, j);
      if (any(lessThan(cell, ivec2(0))) || any(greaterThanEqual(cell, ivec2(gridSize)))) continue;

      // [sum(x), sum(y), count, 0] — only the count is used here.
      vec4 aggregate = texelFetch(levelTexture, cell, 0);
      // The count never includes the point itself in the estimate.
      bool ownCell = (i == 0 && j == 0);
      float others = aggregate.b - (ownCell ? 1.0 : 0.0);
      if (others <= 0.0) continue;

      vec2 pairSum = vec2(0.0);
      float sampled = 0.0;
      // One layer per depth-peeling pass. An exhausted cell peels empty slots
      // (index -1) for the remaining layers; the early break skips them —
      // empty layers can't be followed by occupied ones within a cell.
      int slots = int(slotCount);
      for (int s = 0; s < slots; s += 1) {
        ivec3 layer = ivec3(cell, s >> 1);
        vec2 slot = (s & 1) == 0 ? texelFetch(slotsEven, layer, 0).rg : texelFetch(slotsOdd, layer, 0).rg;
        if (slot.x < 0.0) break;
        pairSum += slotVelocity(slot, position, selfIndex, random.rg, sampled);
      }

      // Horvitz–Thompson weighting: the sample is uniform among the cell's
      // other points (conditioned on whether the point itself was peeled),
      // so scaling by others/sampled gives E[force] = exact all-pairs sum.
      // Exhaustively peeled cells (others == sampled) are exact. The
      // conditioning needs a sampled other whenever the cell has one, which
      // two or more slots guarantee (MIN_REPULSION_SAMPLES): a single slot can
      // hold the point itself, and skipping that tick would bias the sum low.
      if (sampled > 0.0) velocity += (others / sampled) * pairSum;
    }
  }

  // Random jitter proportional to the velocity, to keep points from sticking.
  velocity += velocity * random.rg;

  // Bound the per-tick kick to a fixed length. The estimator is unbiased
  // but high-variance: in a cell holding far more points than sampled slots, the
  // count/sampled weight can turn a few close samples into a huge one-tick kick.
  // Unbounded, that flings points across the screen at startup and — because the
  // weight is largest where density is highest — ejects points from dense cluster
  // centers, leaving voids. Clamping the magnitude keeps the spreading direction
  // while capping the fling; genuine spreading kicks are far below this bound and
  // pass through untouched. The far-field grid levels still drive bulk expansion.
  //
  // maxStep is 2 × spaceSize / the finest grid size (getMaxStep, index.ts), not
  // 2 × this tick's cell: the grid follows the data, and a cell-relative
  // bound would tighten as a layout contracts — throttling the kicks that break
  // dense clumps apart exactly when they are needed — and would stop matching
  // the all-pairs pass's bound, which keeps the dynamics continuous across the
  // point-count threshold between the two paths.
  float speed = length(velocity);
  if (speed > maxStep) velocity *= maxStep / speed;

  fragColor = vec4(velocity, 0.0, 0.0);
}
`,GT=`#version 300 es
precision highp float;
// Fragment shaders default int to mediump, guaranteed only to 32767 —
// point indices go far higher.
precision highp int;

// Exact all-pairs repulsion for small graphs. One fragment per point, looping
// over every other point — O(n²) total, but below the brute-force threshold a
// single pass is both cheaper than the grid pyramid's sequential depth-peeling
// passes and exact at any cell occupancy: no Monte-Carlo sampling, hence none
// of the per-tick re-sampling noise that shows up as shimmer in dense layouts
// (see force-nearfield.frag for the sampled path used above the threshold).

uniform highp sampler2D positionsTexture;
uniform highp sampler2D randomValues;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform forceAllPairsUniforms {
  float pointsTextureSize;
  float pointsNumber;
  float alpha;
  float repulsion;
  float maxStep;
} forceAllPairs;

#define pointsTextureSize forceAllPairs.pointsTextureSize
#define pointsNumber forceAllPairs.pointsNumber
#define alpha forceAllPairs.alpha
#define repulsion forceAllPairs.repulsion
#define maxStep forceAllPairs.maxStep
#else
uniform float pointsTextureSize;
uniform float pointsNumber;
uniform float alpha;
uniform float repulsion;
uniform float maxStep;
#endif

out vec4 fragColor;

// Same clamped inverse-distance falloff as the grid-path shaders (must stay identical).
vec2 pairwiseVelocity(vec2 position, vec2 otherPosition, vec2 randomDir) {
  vec2 distVector = position - otherPosition;
  float l = dot(distVector, distVector);
  if (l <= 0.0) {
    // Exactly coincident points have no separation direction, so an
    // inverse-distance force is undefined and they would stay stacked forever.
    // Kick along this point's random vector instead (each point has a
    // different one, so a pile disperses).
    distVector = randomDir;
    l = dot(distVector, distVector);
    if (l <= 0.0) return vec2(0.0);
  }
  float distanceMin2 = 1.0;
  if (l < distanceMin2) l = sqrt(distanceMin2 * l);
  float addV = alpha * repulsion / sqrt(l);
  return addV * normalize(distVector);
}

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);
  int size = int(pointsTextureSize);
  int selfIndex = pointTexel.y * size + pointTexel.x;
  int count = int(pointsNumber);

  // Fragments beyond the point count are unused texture pixels.
  if (selfIndex >= count) {
    fragColor = vec4(0.0);
    return;
  }

  // An absent point must neither move nor repel (its position is NaN).
  vec4 selfExit = texelFetch(exitTexture, pointTexel, 0);
  if (selfExit.g > 0.5) {
    fragColor = vec4(0.0);
    return;
  }

  vec2 position = texelFetch(positionsTexture, pointTexel, 0).rg;
  vec4 random = texelFetch(randomValues, pointTexel, 0);

  // Pairs are split at maxStep (getMaxStep in index.ts): 2 × the finest cell
  // of a layout spanning the space at this point count, the fixed length the
  // grid path's near-field pass bounds its kick with. Closer pairs are treated
  // the way that pass treats its sum — jittered and bounded below — farther
  // pairs the way its level passes are, unbounded. Sharing that length keeps
  // the dynamics continuous across the point-count threshold between the two
  // paths.
  vec2 nearVelocity = vec2(0.0);
  vec2 farVelocity = vec2(0.0);
  float nearRadius2 = maxStep * maxStep;
  for (int i = 0; i < count; i += 1) {
    if (i == selfIndex) continue;
    ivec2 texel = ivec2(i % size, i / size);
    if (texelFetch(exitTexture, texel, 0).g > 0.5) continue;
    vec2 otherPosition = texelFetch(positionsTexture, texel, 0).rg;
    vec2 distVector = position - otherPosition;
    vec2 pairVelocity = pairwiseVelocity(position, otherPosition, random.rg);
    if (dot(distVector, distVector) < nearRadius2) nearVelocity += pairVelocity;
    else farVelocity += pairVelocity;
  }

  // Random jitter proportional to the near velocity, to keep points from
  // sticking (same as the near-field pass).
  nearVelocity += nearVelocity * random.rg;

  // Bound the per-tick near kick. Exactness alone does not bound it: the
  // falloff still diverges at near-zero separations, and a coincident stack
  // sums n−1 same-direction random kicks into one fling. The clamp caps the
  // magnitude and keeps the direction.
  float speed = length(nearVelocity);
  if (speed > maxStep) nearVelocity *= maxStep / speed;

  fragColor = vec4(farVelocity + nearVelocity, 0.0, 0.0);
}
`,QT=`#version 300 es
precision highp float;
precision highp int;
// @min-auto-slots

// Finest-cell occupancy statistics for the near-field sample count. The
// finest level texture holds [sum(x), sum(y), count, …] per cell; this pass
// reduces its count channel over blocks of cells, one fragment per block, into
// [points, points in cells of more than MIN_AUTO_SLOTS, twice and four times it].
// A point in a cell fuller than the sample count is sampled rather than listed,
// and its force jitters from tick to tick; the CPU sums the blocks and picks the
// smallest count that leaves few enough points so (getWantedSlotCount). The
// thresholds are the automatic counts below the ceiling of 64: MIN_AUTO_SLOTS,
// defined from index.ts at the marker above, and its doublings. One pass over 512² cells into 16² blocks is
// 1024 fetches per fragment, well under a tenth of a millisecond.

uniform highp sampler2D levelTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform occupancyUniforms {
  float levelTextureWidth;
  float levelTextureHeight;
  float blockWidth;
  float blockHeight;
} occupancy;

#define levelTextureWidth occupancy.levelTextureWidth
#define levelTextureHeight occupancy.levelTextureHeight
#define blockWidth occupancy.blockWidth
#define blockHeight occupancy.blockHeight
#else
uniform float levelTextureWidth;
uniform float levelTextureHeight;
uniform float blockWidth;
uniform float blockHeight;
#endif

out vec4 fragColor;

void main() {
  ivec2 block = ivec2(gl_FragCoord.xy);
  ivec2 size = ivec2(levelTextureWidth, levelTextureHeight);
  ivec2 origin = block * ivec2(blockWidth, blockHeight);
  ivec2 end = min(origin + ivec2(blockWidth, blockHeight), size);

  vec4 points = vec4(0.0);
  for (int y = origin.y; y < end.y; y += 1) {
    for (int x = origin.x; x < end.x; x += 1) {
      float count = texelFetch(levelTexture, ivec2(x, y), 0).b;
      if (count <= 0.0) continue;
      // Counts are whole numbers: a step at n + 0.5 is "more than n"
      points += count * vec4(1.0, step(float(MIN_AUTO_SLOTS) + 0.5, count),
        step(float(MIN_AUTO_SLOTS * 2) + 0.5, count), step(float(MIN_AUTO_SLOTS * 4) + 0.5, count));
    }
  }

  fragColor = points;
}
`,jo="// @grid-cell",th=`
// This tick's data bounds, one texel: [originX, originY, extent, 1 / extent]
// (DataBounds). Float data — highp, the default sampler precision is lowp.
uniform highp sampler2D dataBoundsTexture;

// The cell holding a world position on a level of cellsPerAxis² cells covering
// the data bounds. Positions outside the box clamp to the edge cells. No
// division: see grid-cell.ts for why every operation here is correctly rounded.
ivec2 gridCell(vec2 worldPosition, float cellsPerAxis) {
  vec4 dataBox = texelFetch(dataBoundsTexture, ivec2(0), 0);
  // Cells per world unit: the shared reciprocal times a power of two — exact.
  float cellsPerUnit = dataBox.w * cellsPerAxis;
  ivec2 lastCell = ivec2(int(cellsPerAxis) - 1);
  return clamp(ivec2(floor((worldPosition - dataBox.xy) * cellsPerUnit)), ivec2(0), lastCell);
}
`,JT=new Set(th.replace(/\/\/.*$/gm,"").match(/\b[A-Za-z_]\w*\b/g));function Ln(t){if(!t.includes(jo))throw new Error(`Shader is missing the "${jo}" marker for the shared grid-cell code`);for(const e of t.match(/^[ \t]*#define[ \t]+\w+/gm)??[]){const i=e.replace(/^[ \t]*#define[ \t]+/,"");if(JT.has(i))throw new Error(`Shader macro "${i}" collides with an identifier of the shared grid-cell code`)}return t.replace(jo,th)}const eb=`#version 300 es
precision highp float;
// Fragment shaders default int to mediump, guaranteed only to 32767 — the
// point index below runs up to the point count.
precision highp int;

// First pass of the data-bounds reduction (see data-bounds.ts): every live
// point folded into a small grid of partial boxes, one per fragment. Each
// fragment strides through the point list (bucket b takes points b, b + B²,
// b + 2·B², …), so the work splits evenly however the points are laid out in
// the texture or in space.

uniform highp sampler2D positionsTexture;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform reduceBoundsBucketsUniforms {
  float pointsTextureSize;
  float pointsNumber;
  float bucketGridSize;
} reduceBoundsBuckets;

#define pointsTextureSize reduceBoundsBuckets.pointsTextureSize
#define pointsNumber reduceBoundsBuckets.pointsNumber
#define bucketGridSize reduceBoundsBuckets.bucketGridSize
#else
uniform float pointsTextureSize;
uniform float pointsNumber;
uniform float bucketGridSize;
#endif

// Larger than any coordinate a layout can usefully reach (float32 resolves
// nothing near the force kernel's 1-unit scale past ~1e7), small enough that
// the last pass's sums and differences of two such values stay finite.
const float BOUNDS_LIMIT = 1.0e30;

out vec4 bounds; // [minX, minY, maxX, maxY]

// A coordinate the box may include: finite and within BOUNDS_LIMIT. The
// infinity/NaN test reads the exponent bits rather than comparing: a compiler
// allowed to assume no NaNs may fold a comparison-based test away, and a
// single NaN taken into the box would make every cell index of the whole grid
// undefined.
bool isUsable(vec2 position) {
  uvec2 exponent = floatBitsToUint(position) & 0x7f800000u;
  if (any(equal(exponent, uvec2(0x7f800000u)))) return false;
  return all(lessThanEqual(abs(position), vec2(BOUNDS_LIMIT)));
}

void main() {
  int size = int(pointsTextureSize);
  int buckets = int(bucketGridSize);
  int count = int(pointsNumber);

  ivec2 bucket = ivec2(gl_FragCoord.xy);
  int stride = buckets * buckets;

  // An empty bucket stays neutral under the second pass's min/max.
  vec2 lo = vec2(BOUNDS_LIMIT);
  vec2 hi = vec2(-BOUNDS_LIMIT);

  for (int i = bucket.y * buckets + bucket.x; i < count; i += stride) {
    ivec2 texel = ivec2(i % size, i / size);

    // Absent points hold no live coordinate (NaN, or a stale last position).
    // Same guard as calculate-level.vert. (exit.G = absent)
    if (texelFetch(exitTexture, texel, 0).g > 0.5) continue;

    vec2 position = texelFetch(positionsTexture, texel, 0).rg;
    if (!isUsable(position)) continue;

    lo = min(lo, position);
    hi = max(hi, position);
  }

  bounds = vec4(lo, hi);
}
`,tb=`#version 300 es
precision highp float;
// Fragment shaders default int to mediump; keep the loop counters highp like
// the other two passes'.
precision highp int;

// Middle pass of the data-bounds reduction (see data-bounds.ts): each fragment
// folds one blockSize × blockSize block of the first pass's partial boxes into
// one, so the final pass's single fragment reads a handful of texels instead of
// every partial box in sequence.

uniform highp sampler2D partialsTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform reduceBoundsBlocksUniforms {
  float blockSize;
} reduceBoundsBlocks;

#define blockSize reduceBoundsBlocks.blockSize
#else
uniform float blockSize;
#endif

// The first pass's empty-bucket sentinel (must match reduce-bounds-buckets.frag).
const float BOUNDS_LIMIT = 1.0e30;

out vec4 bounds; // [minX, minY, maxX, maxY]

void main() {
  int size = int(blockSize);
  ivec2 first = ivec2(gl_FragCoord.xy) * size;

  // Empty partial boxes carry [+limit, +limit, -limit, -limit], neutral here.
  vec2 lo = vec2(BOUNDS_LIMIT);
  vec2 hi = vec2(-BOUNDS_LIMIT);
  for (int y = 0; y < size; y += 1) {
    for (int x = 0; x < size; x += 1) {
      vec4 partial = texelFetch(partialsTexture, first + ivec2(x, y), 0);
      lo = min(lo, partial.xy);
      hi = max(hi, partial.zw);
    }
  }

  bounds = vec4(lo, hi);
}
`,ib=`#version 300 es
precision highp float;
// Fragment shaders default int to mediump; keep the loop counters highp like
// the other two passes'.
precision highp int;

// Last pass of the data-bounds reduction (see data-bounds.ts): the middle
// pass's partial boxes folded into the one texel every consumer reads,
// [originX, originY, extent, 1 / extent] — a square of side \`extent\` whose
// lower-left corner is the origin. Optionally padded by one cell of the
// consumer's coarsest grid and shifted by the part of it the consumer asks for
// (DataBoundsRunOptions.originShift).

uniform highp sampler2D partialsTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform reduceBoundsFinalUniforms {
  float partialGridSize;
  float minExtent;
  float shiftCellsPerAxis;
  float shiftOffsetX;
  float shiftOffsetY;
} reduceBoundsFinal;

#define partialGridSize reduceBoundsFinal.partialGridSize
#define minExtent reduceBoundsFinal.minExtent
#define shiftCellsPerAxis reduceBoundsFinal.shiftCellsPerAxis
#define shiftOffsetX reduceBoundsFinal.shiftOffsetX
#define shiftOffsetY reduceBoundsFinal.shiftOffsetY
#else
uniform float partialGridSize;
uniform float minExtent;
// 0 = no shift: the box is fitted to the points.
uniform float shiftCellsPerAxis;
// How far the origin slides back inside the padding cell, per axis, in [0, 1).
uniform float shiftOffsetX;
uniform float shiftOffsetY;
#endif

// The first pass's empty-bucket sentinel (must match reduce-bounds-buckets.frag).
const float BOUNDS_LIMIT = 1.0e30;

out vec4 bounds; // [originX, originY, extent, 1 / extent]

void main() {
  int size = int(partialGridSize);

  // Empty partial boxes carry [+limit, +limit, -limit, -limit], neutral here.
  vec2 lo = vec2(BOUNDS_LIMIT);
  vec2 hi = vec2(-BOUNDS_LIMIT);
  for (int y = 0; y < size; y += 1) {
    for (int x = 0; x < size; x += 1) {
      vec4 partial = texelFetch(partialsTexture, ivec2(x, y), 0);
      lo = min(lo, partial.xy);
      hi = max(hi, partial.zw);
    }
  }

  // No usable point at all (every point absent or non-finite): collapse to a
  // degenerate box at the origin rather than turning the sentinels into an
  // extent; the floor below makes it a valid grid.
  if (hi.x < lo.x) {
    lo = vec2(0.0);
    hi = vec2(0.0);
  }

  // Square, because the consumers' grids are square and halve exactly level
  // to level; a non-square box would give non-square cells.
  vec2 centre = 0.5 * (lo + hi);
  float span = max(hi.x - lo.x, hi.y - lo.y);

  // Fitted to the points, with no margin: the outermost points sit on the
  // box's edge, where the consumers' edge clamp files them into the last cell
  // the same way on every level. A margin would only widen the cells over the
  // data and leave the layout's edge mid-cell on every level, which measurably
  // costs the far field accuracy at the edge. The origin shift below accepts
  // that cost to move the cell boundaries off fixed lines.
  //
  // The floor is what makes a zero-size box (one point, or every point
  // stacked) usable: consumers divide the extent into cells and need a
  // non-zero cell size. The caller sets it from its own smallest meaningful
  // cell.
  float extent = max(span, minExtent);
  vec2 origin = centre - 0.5 * extent;

  // Origin shift: grow the box by one cell of the consumer's coarsest grid and
  // slide it back by the given part of that cell. The fitted square stays
  // inside whatever the offset, since the padding is exactly the slide's range,
  // while every cell boundary of every level lands somewhere new. With G cells
  // per axis over the padded box, one cell is extent / (G - 1) of the fitted one.
  if (shiftCellsPerAxis > 1.0) {
    float cell = extent / (shiftCellsPerAxis - 1.0);
    origin -= vec2(shiftOffsetX, shiftOffsetY) * cell;
    extent += cell;
  }

  // The reciprocal is the one inexact step of the consumers' cell formula,
  // taken once here so every shader that bins a point reads the same bits
  // (grid-cell.ts).
  bounds = vec4(origin, extent, 1.0 / extent);
}
`,Wn=8,Ds=64,nb=128,rb=64,ob=t=>Math.max(Ds,Math.min(nb,2**Math.ceil(Math.log2(Math.sqrt(t/rb)))));class sb{constructor(e){this.device=e}get texture(){var e;const i=(e=this.boundsTarget)==null?void 0:e.texture;return i&&!i.destroyed?i:void 0}run(e){const{device:i}=this,{positionsTexture:n,exitTexture:r,pointsTextureSize:o,pointsNumber:s,minExtent:a,originShift:l}=e;if(!s||!o||n.destroyed||r.destroyed)return;const c=ob(s),d=c/Wn;this.ensureResources(c,d);const u=this.bucketsTarget,h=this.blocksTarget,p=this.boundsTarget;if(!u||u.fbo.destroyed||!h||h.fbo.destroyed||!p||p.fbo.destroyed||!this.bucketsCommand||!this.bucketsUniformStore||!this.blocksCommand||!this.blocksUniformStore||!this.finalCommand||!this.finalUniformStore)return;this.bucketsUniformStore.setUniforms({reduceBoundsBucketsUniforms:{pointsTextureSize:o,pointsNumber:s,bucketGridSize:c}}),this.bucketsCommand.setBindings({positionsTexture:n,exitTexture:r});const g=i.beginRenderPass({framebuffer:u.fbo,clearColor:[0,0,0,0]});this.bucketsCommand.draw(g),g.end(),this.blocksUniformStore.setUniforms({reduceBoundsBlocksUniforms:{blockSize:Wn}}),this.blocksCommand.setBindings({partialsTexture:u.texture});const y=i.beginRenderPass({framebuffer:h.fbo,clearColor:[0,0,0,0]});this.blocksCommand.draw(y),y.end(),this.finalUniformStore.setUniforms({reduceBoundsFinalUniforms:{partialGridSize:d,minExtent:a,shiftCellsPerAxis:(l==null?void 0:l.cellsPerAxis)??0,shiftOffsetX:(l==null?void 0:l.offset[0])??0,shiftOffsetY:(l==null?void 0:l.offset[1])??0}}),this.finalCommand.setBindings({partialsTexture:h.texture});const P=i.beginRenderPass({framebuffer:p.fbo,clearColor:[0,0,0,0]});this.finalCommand.draw(P),P.end()}destroy(){var e,i,n,r,o,s;(e=this.bucketsCommand)==null||e.destroy(),this.bucketsCommand=void 0,(i=this.blocksCommand)==null||i.destroy(),this.blocksCommand=void 0,(n=this.finalCommand)==null||n.destroy(),this.finalCommand=void 0;for(const a of[this.bucketsTarget,this.blocksTarget,this.boundsTarget])a&&(a.fbo.destroyed||a.fbo.destroy(),a.texture.destroyed||a.texture.destroy());this.bucketsTarget=void 0,this.blocksTarget=void 0,this.boundsTarget=void 0,(r=this.bucketsUniformStore)==null||r.destroy(),this.bucketsUniformStore=void 0,(o=this.blocksUniformStore)==null||o.destroy(),this.blocksUniformStore=void 0,(s=this.finalUniformStore)==null||s.destroy(),this.finalUniformStore=void 0,this.vertexCoordBuffer&&!this.vertexCoordBuffer.destroyed&&this.vertexCoordBuffer.destroy(),this.vertexCoordBuffer=void 0}ensureResources(e,i){const{device:n}=this;this.bucketsTarget=this.ensureTarget(this.bucketsTarget,e),this.blocksTarget=this.ensureTarget(this.blocksTarget,i),this.boundsTarget=this.ensureTarget(this.boundsTarget,1),this.vertexCoordBuffer||(this.vertexCoordBuffer=n.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.bucketsUniformStore||(this.bucketsUniformStore=new ee(n,{reduceBoundsBucketsUniforms:{uniformTypes:{pointsTextureSize:"f32",pointsNumber:"f32",bucketGridSize:"f32"},defaultUniforms:{pointsTextureSize:0,pointsNumber:0,bucketGridSize:Ds}}})),this.bucketsCommand||(this.bucketsCommand=this.createPass(eb,{reduceBoundsBucketsUniforms:this.bucketsUniformStore.getManagedUniformBuffer("reduceBoundsBucketsUniforms")})),this.blocksUniformStore||(this.blocksUniformStore=new ee(n,{reduceBoundsBlocksUniforms:{uniformTypes:{blockSize:"f32"},defaultUniforms:{blockSize:Wn}}})),this.blocksCommand||(this.blocksCommand=this.createPass(tb,{reduceBoundsBlocksUniforms:this.blocksUniformStore.getManagedUniformBuffer("reduceBoundsBlocksUniforms")})),this.finalUniformStore||(this.finalUniformStore=new ee(n,{reduceBoundsFinalUniforms:{uniformTypes:{partialGridSize:"f32",minExtent:"f32",shiftCellsPerAxis:"f32",shiftOffsetX:"f32",shiftOffsetY:"f32"},defaultUniforms:{partialGridSize:Ds/Wn,minExtent:1,shiftCellsPerAxis:0,shiftOffsetX:0,shiftOffsetY:0}}})),this.finalCommand||(this.finalCommand=this.createPass(ib,{reduceBoundsFinalUniforms:this.finalUniformStore.getManagedUniformBuffer("reduceBoundsFinalUniforms")}))}ensureTarget(e,i){return e&&!e.texture.destroyed&&!e.fbo.destroyed&&e.texture.width===i?e:(e&&(e.fbo.destroyed||e.fbo.destroy(),e.texture.destroyed||e.texture.destroy()),this.createTarget(i))}createTarget(e){const i=this.device.createTexture({width:e,height:e,format:"rgba32float",usage:O.SAMPLE|O.RENDER}),n=this.device.createFramebuffer({width:e,height:e,colorAttachments:[i]});return{texture:i,fbo:n}}createPass(e,i){return new Z(this.device,{fs:e,vs:_e,topology:"triangle-strip",vertexCount:4,attributes:{vertexCoord:this.vertexCoordBuffer},bufferLayout:[{name:"vertexCoord",format:"float32x2"}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:i,parameters:G})}}const qo=8,ab=25e3,Lc=(t,e,i)=>i&&t!==e-1?2:1,Wc=(t,e)=>t/sn(e),lb=.25,$r=8,ih=ua,cb=16e5,db=32*1024*1024,ub=30,hb=.01,fb=.01,pb=QT.replace("// @min-auto-slots",`#define MIN_AUTO_SLOTS ${$r}`),Ke=16,gb=(t,e,i)=>Math.min(i,Math.max(e,Math.pow(2,Math.floor(Math.log2(t))))),Vc=t=>{const e=sn(t)**2*8,i=Math.min(cb/Math.max(1,t),db/e);return gb(i,$r,ih)},mb=(t,e)=>{let i=$r;for(const n of e){if(n<=fb*t)return i;i*=2}return Math.min(i,ih)},Sb=4096,Vn=2;class xb extends ct{constructor(){super(...arguments),this.levels=0,this.levelTargets=new Map,this.isOccupancyIssueWanted=!1,this.occupancyTick=0,this.occupancyNotBefore=0}get isOccupancyReadbackPending(){var e;return((e=this.occupancyReadback)==null?void 0:e.isPending)??!1}get hasPendingOccupancyReadback(){var e;return((e=this.occupancyReadback)==null?void 0:e.inFlight)??!1}get usesAllPairs(){return(this.data.pointsNumber??0)<=Sb}get preciseFarField(){const e=this.config.simulationRepulsionQuality;return e==="precise"?!0:e==="fast"?!1:(this.data.pointsNumber??0)<=ab}get nearFieldSlotCount(){const e=this.config.simulationRepulsionSamples;if(ws(e))return e;const i=this.data.pointsNumber??0;return Math.min(this.autoSlotCount??eh(i),Vc(i))}get usesAutoSlotCount(){return!ws(this.config.simulationRepulsionSamples)}create(){var e,i;const{device:n,store:r}=this;if(!r.pointsTextureSize)return;this.data.pointsNumber!==this.previousPointsNumber&&this.restartOccupancyMeasurement(),this.usesAllPairs?(this.destroyLevelTargets(),this.levels=0):this.createLevels();const o=r.pointsTextureSize*r.pointsTextureSize,s=new Float32Array(o*4);for(let a=0;a<o;++a)s[a*4]=r.getRandomFloat(-1,1)*1e-5,s[a*4+1]=r.getRandomFloat(-1,1)*1e-5;if((!this.randomValuesTexture||this.randomValuesTexture.destroyed||this.randomValuesTexture.width!==r.pointsTextureSize||this.randomValuesTexture.height!==r.pointsTextureSize)&&(this.randomValuesTexture&&!this.randomValuesTexture.destroyed&&this.randomValuesTexture.destroy(),this.randomValuesTexture=n.createTexture({width:r.pointsTextureSize,height:r.pointsTextureSize,format:"rgba32float",usage:O.SAMPLE|O.COPY_DST})),this.randomValuesTexture.copyImageData({data:s,bytesPerRow:q("rgba32float",r.pointsTextureSize),mipLevel:0,x:0,y:0}),!this.pointIndices||this.previousPointsTextureSize!==r.pointsTextureSize){this.pointIndices&&!this.pointIndices.destroyed&&this.pointIndices.destroy();const a=un(r.pointsTextureSize);this.pointIndices=n.createBuffer({data:a,usage:U.VERTEX|U.COPY_DST}),(e=this.calculateLevelsCommand)==null||e.setAttributes({pointIndices:this.pointIndices}),(i=this.buildNearFieldSlotsCommand)==null||i.setAttributes({pointIndices:this.pointIndices})}this.previousPointsTextureSize=r.pointsTextureSize,this.previousPointsNumber=this.data.pointsNumber}initPrograms(){const{device:e,store:i,data:n,points:r}=this;if(!(!n.pointsNumber||!r||!i.pointsTextureSize)){if(this.forceVertexCoordBuffer||(this.forceVertexCoordBuffer=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.dataBounds||(this.dataBounds=new sb(e)),this.occupancyUniformStore||(this.occupancyUniformStore=new ee(e,{occupancyUniforms:{uniformTypes:{levelTextureWidth:"f32",levelTextureHeight:"f32",blockWidth:"f32",blockHeight:"f32"},defaultUniforms:{levelTextureWidth:0,levelTextureHeight:0,blockWidth:0,blockHeight:0}}})),this.occupancyCommand||(this.occupancyCommand=new Z(e,{fs:pb,vs:_e,topology:"triangle-strip",vertexCount:4,attributes:{vertexCoord:this.forceVertexCoordBuffer},bufferLayout:[{name:"vertexCoord",format:"float32x2"}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{occupancyUniforms:this.occupancyUniformStore.getManagedUniformBuffer("occupancyUniforms")},parameters:{...G,depthWriteEnabled:!1,depthCompare:"always"}})),!this.occupancyTarget||this.occupancyTarget.texture.destroyed){const o=e.createTexture({width:Ke,height:Ke,format:"rgba32float",usage:O.SAMPLE|O.RENDER}),s=e.createFramebuffer({width:Ke,height:Ke,colorAttachments:[o]});this.occupancyTarget={texture:o,fbo:s}}this.calculateLevelsUniformStore||(this.calculateLevelsUniformStore=new ee(e,{calculateLevelsPreciseUniforms:{uniformTypes:{levelGridSize:"f32"},defaultUniforms:{levelGridSize:0}}})),this.calculateLevelsCommand||(this.calculateLevelsCommand=new Z(e,{fs:KT,vs:Ln(jT),topology:"point-list",vertexCount:n.pointsNumber,attributes:{...this.pointIndices&&{pointIndices:this.pointIndices}},bufferLayout:[{name:"pointIndices",format:"float32x2"}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{calculateLevelsPreciseUniforms:this.calculateLevelsUniformStore.getManagedUniformBuffer("calculateLevelsPreciseUniforms")},parameters:{...G,blend:!0,blendColorOperation:"add",blendColorSrcFactor:"one",blendColorDstFactor:"one",blendAlphaOperation:"add",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one",depthWriteEnabled:!1,depthCompare:"always"}})),this.forceLevelUniformStore||(this.forceLevelUniformStore=new ee(e,{forceLevelPreciseUniforms:{uniformTypes:{levelGridSize:"f32",isFirstLevel:"f32",alpha:"f32",repulsion:"f32",shellRadius:"f32",parentShellRadius:"f32"},defaultUniforms:{levelGridSize:0,isFirstLevel:0,alpha:i.alpha,repulsion:this.config.simulationRepulsion,shellRadius:2,parentShellRadius:0}}})),this.forceLevelCommand||(this.forceLevelCommand=new Z(e,{fs:Ln(qT),vs:_e,topology:"triangle-strip",vertexCount:4,attributes:{vertexCoord:this.forceVertexCoordBuffer},bufferLayout:[{name:"vertexCoord",format:"float32x2"}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{forceLevelPreciseUniforms:this.forceLevelUniformStore.getManagedUniformBuffer("forceLevelPreciseUniforms")},parameters:{...G,blend:!0,blendColorOperation:"add",blendColorSrcFactor:"one",blendColorDstFactor:"one",blendAlphaOperation:"add",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one",depthWriteEnabled:!1,depthCompare:"always"}})),this.buildNearFieldSlotsUniformStore||(this.buildNearFieldSlotsUniformStore=new ee(e,{buildNearFieldSlotsUniforms:{uniformTypes:{pointsTextureSize:"f32",levelGridSize:"f32",hasPreviousSlot:"f32",randomSeed:"f32",previousLayer:"f32"},defaultUniforms:{pointsTextureSize:i.pointsTextureSize,levelGridSize:0,hasPreviousSlot:0,randomSeed:0,previousLayer:0}}})),this.buildNearFieldSlotsCommand||(this.buildNearFieldSlotsCommand=new Z(e,{fs:Qu,vs:Ln(Gu),topology:"point-list",vertexCount:n.pointsNumber,attributes:{...this.pointIndices&&{pointIndices:this.pointIndices}},bufferLayout:[{name:"pointIndices",format:"float32x2"}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{buildNearFieldSlotsUniforms:this.buildNearFieldSlotsUniformStore.getManagedUniformBuffer("buildNearFieldSlotsUniforms")},parameters:{...G,blend:!1,depthWriteEnabled:!0,depthCompare:"less"}})),this.forceNearFieldUniformStore||(this.forceNearFieldUniformStore=new ee(e,{forceNearFieldUniforms:{uniformTypes:{pointsTextureSize:"f32",levelGridSize:"f32",maxStep:"f32",alpha:"f32",repulsion:"f32",slotCount:"f32"},defaultUniforms:{pointsTextureSize:i.pointsTextureSize,levelGridSize:0,maxStep:0,alpha:i.alpha,repulsion:this.config.simulationRepulsion,slotCount:0}}})),this.forceAllPairsUniformStore||(this.forceAllPairsUniformStore=new ee(e,{forceAllPairsUniforms:{uniformTypes:{pointsTextureSize:"f32",pointsNumber:"f32",alpha:"f32",repulsion:"f32",maxStep:"f32"},defaultUniforms:{pointsTextureSize:i.pointsTextureSize,pointsNumber:n.pointsNumber,alpha:i.alpha,repulsion:this.config.simulationRepulsion,maxStep:0}}})),this.forceAllPairsCommand||(this.forceAllPairsCommand=new Z(e,{fs:GT,vs:_e,topology:"triangle-strip",vertexCount:4,attributes:{vertexCoord:this.forceVertexCoordBuffer},bufferLayout:[{name:"vertexCoord",format:"float32x2"}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{forceAllPairsUniforms:this.forceAllPairsUniformStore.getManagedUniformBuffer("forceAllPairsUniforms")},parameters:G})),this.forceNearFieldCommand||(this.forceNearFieldCommand=new Z(e,{fs:Ln(ZT),vs:_e,topology:"triangle-strip",vertexCount:4,attributes:{vertexCoord:this.forceVertexCoordBuffer},bufferLayout:[{name:"vertexCoord",format:"float32x2"}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{forceNearFieldUniforms:this.forceNearFieldUniformStore.getManagedUniformBuffer("forceNearFieldUniforms")},parameters:{...G,blend:!0,blendColorOperation:"add",blendColorSrcFactor:"one",blendColorDstFactor:"one",blendAlphaOperation:"add",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one",depthWriteEnabled:!1,depthCompare:"always"}}))}}run(e=!1){var i;if(this.store.pointsTextureSize!==this.previousPointsTextureSize||this.data.pointsNumber!==this.previousPointsNumber)return;if(this.usesAllPairs){this.drawAllPairsForce();return}this.nearField&&this.nearField.count!==this.nearFieldSlotCount&&this.createLevels();const n=this.levelTargets.get(this.levels-1);!n||!this.nearField||(this.drawBounds(),(i=this.dataBounds)!=null&&i.texture&&(this.drawLevels(),this.measureOccupancy(n.texture,n.gridSize,e),this.drawNearFieldSlots(),this.drawForces()))}destroy(){var e,i,n,r,o,s,a,l,c,d,u,h,p,g;(e=this.calculateLevelsCommand)==null||e.destroy(),this.calculateLevelsCommand=void 0,(i=this.forceLevelCommand)==null||i.destroy(),this.forceLevelCommand=void 0,(n=this.buildNearFieldSlotsCommand)==null||n.destroy(),this.buildNearFieldSlotsCommand=void 0,(r=this.forceNearFieldCommand)==null||r.destroy(),this.forceNearFieldCommand=void 0,(o=this.forceAllPairsCommand)==null||o.destroy(),this.forceAllPairsCommand=void 0,(s=this.occupancyCommand)==null||s.destroy(),this.occupancyCommand=void 0,(a=this.occupancyReadback)==null||a.destroy(),this.occupancyReadback=void 0,this.randomValuesTexture&&!this.randomValuesTexture.destroyed&&this.randomValuesTexture.destroy(),this.randomValuesTexture=void 0,this.destroyLevelTargets(),this.occupancyTarget&&(this.occupancyTarget.fbo.destroyed||this.occupancyTarget.fbo.destroy(),this.occupancyTarget.texture.destroyed||this.occupancyTarget.texture.destroy(),this.occupancyTarget=void 0),(l=this.dataBounds)==null||l.destroy(),this.dataBounds=void 0,(c=this.calculateLevelsUniformStore)==null||c.destroy(),this.calculateLevelsUniformStore=void 0,(d=this.forceLevelUniformStore)==null||d.destroy(),this.forceLevelUniformStore=void 0,(u=this.buildNearFieldSlotsUniformStore)==null||u.destroy(),this.buildNearFieldSlotsUniformStore=void 0,(h=this.forceNearFieldUniformStore)==null||h.destroy(),this.forceNearFieldUniformStore=void 0,(p=this.forceAllPairsUniformStore)==null||p.destroy(),this.forceAllPairsUniformStore=void 0,(g=this.occupancyUniformStore)==null||g.destroy(),this.occupancyUniformStore=void 0,this.pointIndices&&!this.pointIndices.destroyed&&this.pointIndices.destroy(),this.pointIndices=void 0,this.forceVertexCoordBuffer&&!this.forceVertexCoordBuffer.destroyed&&this.forceVertexCoordBuffer.destroy(),this.forceVertexCoordBuffer=void 0}issueOccupancy(){var e;if(!this.isOccupancyIssueWanted||(e=this.occupancyReadback)!=null&&e.inFlight||(this.isOccupancyIssueWanted=!1,!this.occupancyTarget||this.occupancyTarget.fbo.destroyed))return;const i=this.device.gl,n=this.occupancyTarget.fbo.handle;!i||!n||(this.occupancyReadback||(this.occupancyReadback=new vi(i,Ke*Ke*4)),this.occupancyReadback.issue(n,0,0,Ke,Ke))}collectOccupancy(e=0){var i;const n=(i=this.occupancyReadback)==null?void 0:i.poll();if((n||e>0)&&(this.occupancyNotBefore=performance.now()+e/hb),!n)return;let r=0;const o=[0,0,0];for(let a=0;a<Ke*Ke;a+=1){r+=n[a*4];for(let l=0;l<o.length;l+=1)o[l]=o[l]+n[a*4+1+l]}if(!(r>0)||!o.every(Number.isFinite))return;const s=mb(r,o);this.autoSlotCount===void 0||s===this.proposedSlotCount?(this.autoSlotCount=s,this.proposedSlotCount=void 0):s!==this.autoSlotCount?this.proposedSlotCount=s:this.proposedSlotCount=void 0}cancelOccupancyReadback(){var e;(e=this.occupancyReadback)==null||e.cancel()}restartOccupancyMeasurement(){var e;(e=this.occupancyReadback)==null||e.cancel(),this.isOccupancyIssueWanted=!1,this.occupancyTick=0,this.lastOccupancyTick=void 0,this.proposedSlotCount=void 0,this.autoSlotCount=void 0}measureOccupancy(e,i,n){var r;const{device:o}=this;if(!this.usesAutoSlotCount||!n||Vc(this.data.pointsNumber??0)<=$r)return;const s=this.occupancyTick;if(this.occupancyTick+=1,this.lastOccupancyTick!==void 0&&s-this.lastOccupancyTick<ub||performance.now()<this.occupancyNotBefore||!this.occupancyCommand||!this.occupancyUniformStore||!this.occupancyTarget||this.occupancyTarget.fbo.destroyed||e.destroyed||(r=this.occupancyReadback)!=null&&r.inFlight)return;const a=Math.ceil(i/Ke);this.occupancyUniformStore.setUniforms({occupancyUniforms:{levelTextureWidth:i,levelTextureHeight:i,blockWidth:a,blockHeight:a}}),this.occupancyCommand.setBindings({levelTexture:e});const l=o.beginRenderPass({framebuffer:this.occupancyTarget.fbo,clearColor:[0,0,0,0]});this.occupancyCommand.draw(l),l.end(),this.lastOccupancyTick=s,this.isOccupancyIssueWanted=!0}drawAllPairsForce(){const{device:e,store:i,data:n,points:r}=this;if(!r||!this.forceAllPairsCommand||!this.forceAllPairsUniformStore||!r.previousPositionTexture||r.previousPositionTexture.destroyed||!r.exitTexture||r.exitTexture.destroyed||!this.randomValuesTexture||this.randomValuesTexture.destroyed||!r.velocityFbo||r.velocityFbo.destroyed||!n.pointsNumber)return;this.forceAllPairsUniformStore.setUniforms({forceAllPairsUniforms:{pointsTextureSize:i.pointsTextureSize??0,pointsNumber:n.pointsNumber,alpha:i.alpha,repulsion:this.config.simulationRepulsion,maxStep:Wc(i.kickSpan,n.pointsNumber)}}),this.forceAllPairsCommand.setBindings({positionsTexture:r.previousPositionTexture,randomValues:this.randomValuesTexture,exitTexture:r.exitTexture});const o=e.beginRenderPass({framebuffer:r.velocityFbo,clearColor:[0,0,0,0]});this.forceAllPairsCommand.draw(o),o.end()}drawBounds(){const{store:e,data:i,points:n}=this;!n||!this.dataBounds||!n.previousPositionTexture||n.previousPositionTexture.destroyed||!n.exitTexture||n.exitTexture.destroyed||!i.pointsNumber||!e.pointsTextureSize||this.dataBounds.run({positionsTexture:n.previousPositionTexture,exitTexture:n.exitTexture,pointsTextureSize:e.pointsTextureSize,pointsNumber:i.pointsNumber,minExtent:sn(i.pointsNumber)*lb,originShift:{cellsPerAxis:qo,offset:[e.getRandomFloat(0,1),e.getRandomFloat(0,1)]}})}drawLevels(){var e;const{device:i,data:n,points:r}=this;if(!r||!this.calculateLevelsCommand||!this.calculateLevelsUniformStore)return;const o=(e=this.dataBounds)==null?void 0:e.texture;if(o&&!(!r.previousPositionTexture||r.previousPositionTexture.destroyed)&&!(!r.exitTexture||r.exitTexture.destroyed)&&n.pointsNumber&&this.pointIndices)for(let s=0;s<this.levels;s+=1){const a=this.levelTargets.get(s);if(!a||a.fbo.destroyed||a.texture.destroyed)continue;this.calculateLevelsUniformStore.setUniforms({calculateLevelsPreciseUniforms:{levelGridSize:a.gridSize}}),this.calculateLevelsCommand.setVertexCount(n.pointsNumber),this.calculateLevelsCommand.setBindings({positionsTexture:r.previousPositionTexture,exitTexture:r.exitTexture,dataBoundsTexture:o});const l=i.beginRenderPass({framebuffer:a.fbo,clearColor:[0,0,0,0]});this.calculateLevelsCommand.draw(l),l.end()}}drawNearFieldSlots(){var e;const{device:i,store:n,data:r,points:o,nearField:s}=this;if(!o||!this.buildNearFieldSlotsCommand||!this.buildNearFieldSlotsUniformStore||!o.previousPositionTexture||o.previousPositionTexture.destroyed||!o.exitTexture||o.exitTexture.destroyed||!r.pointsNumber||!this.pointIndices||!s||s.arrays.some(d=>d.destroyed))return;const a=this.levelTargets.get(this.levels-1);if(!a||a.texture.destroyed)return;const l=(e=this.dataBounds)==null?void 0:e.texture;if(!l)return;const c=n.getRandomFloat(0,1);for(let d=0;d<s.count;d+=1){const u=s.fbos[d],h=s.arrays[(d+1)%Vn];if(!u||u.destroyed||!h)continue;this.buildNearFieldSlotsUniformStore.setUniforms({buildNearFieldSlotsUniforms:{pointsTextureSize:n.pointsTextureSize??0,levelGridSize:a.gridSize,hasPreviousSlot:d===0?0:1,randomSeed:c,previousLayer:Math.max(0,d-1)>>1}}),this.buildNearFieldSlotsCommand.setVertexCount(r.pointsNumber),this.buildNearFieldSlotsCommand.setBindings({positionsTexture:o.previousPositionTexture,exitTexture:o.exitTexture,previousSlot:h,dataBoundsTexture:l});const p=i.beginRenderPass({framebuffer:u,clearColor:[-1,1,0,0],clearDepth:1});this.buildNearFieldSlotsCommand.draw(p),p.end()}}drawForces(){var e;const{device:i,store:n,data:r,points:o,nearField:s}=this;if(!o||!this.forceLevelCommand||!this.forceLevelUniformStore||!this.forceNearFieldCommand||!this.forceNearFieldUniformStore||!s||s.arrays.some(d=>d.destroyed)||!o.previousPositionTexture||o.previousPositionTexture.destroyed||!this.randomValuesTexture||this.randomValuesTexture.destroyed||!o.velocityFbo||o.velocityFbo.destroyed)return;const a=(e=this.dataBounds)==null?void 0:e.texture;if(!a)return;const l=i.beginRenderPass({framebuffer:o.velocityFbo,clearColor:[0,0,0,0]}),c=this.preciseFarField;for(let d=0;d<this.levels;d+=1){const u=this.levelTargets.get(d);!u||u.texture.destroyed||(this.forceLevelUniformStore.setUniforms({forceLevelPreciseUniforms:{levelGridSize:u.gridSize,isFirstLevel:d===0?1:0,alpha:n.alpha,repulsion:this.config.simulationRepulsion,shellRadius:Lc(d,this.levels,c),parentShellRadius:d===0?0:Lc(d-1,this.levels,c)}}),this.forceLevelCommand.setBindings({positionsTexture:o.previousPositionTexture,levelTexture:u.texture,dataBoundsTexture:a}),this.forceLevelCommand.draw(l),d===this.levels-1&&(this.forceNearFieldUniformStore.setUniforms({forceNearFieldUniforms:{pointsTextureSize:n.pointsTextureSize??0,levelGridSize:u.gridSize,maxStep:Wc(n.kickSpan,r.pointsNumber??0),alpha:n.alpha,repulsion:this.config.simulationRepulsion,slotCount:s.count}}),this.forceNearFieldCommand.setBindings({positionsTexture:o.previousPositionTexture,levelTexture:u.texture,randomValues:this.randomValuesTexture,slotsEven:s.arrays[0],slotsOdd:s.arrays[1],dataBoundsTexture:a}),this.forceNearFieldCommand.draw(l)))}l.end()}createLevels(){const{device:e}=this,i=this.data.pointsNumber??0,n=sn(i);this.levels=Math.log2(n/qo)+1;for(let o=0;o<this.levels;o+=1){if(this.levelTargets.has(o))continue;const s=qo*Math.pow(2,o),a=e.createTexture({width:s,height:s,format:"rgba32float",usage:O.SAMPLE|O.RENDER}),l=e.createFramebuffer({width:s,height:s,colorAttachments:[a]});this.levelTargets.set(o,{texture:a,fbo:l,gridSize:s})}for(const[o,s]of Array.from(this.levelTargets.entries()))o>=this.levels&&(s.fbo.destroyed||s.fbo.destroy(),s.texture.destroyed||s.texture.destroy(),this.levelTargets.delete(o));const r=this.levelTargets.get(this.levels-1);r&&this.createNearFieldSlots(r)}createNearFieldSlots(e){const{device:i}=this,n=this.nearFieldSlotCount,r=this.nearField;if(r&&r.gridSize===e.gridSize&&r.count===n&&r.fbos.every(d=>!d.destroyed)&&r.arrays.every(d=>!d.destroyed)&&!r.depth.destroyed)return;this.destroyNearFieldSlots();const o=Math.ceil(n/Vn),s=[];for(let d=0;d<Vn;d+=1)s.push(i.createTexture({dimension:"2d-array",width:e.gridSize,height:e.gridSize,depth:o,format:"rg32float",usage:O.SAMPLE|O.RENDER}));const a=i.createTexture({width:e.gridSize,height:e.gridSize,format:"depth24plus",usage:O.RENDER}),l=[],c=[];for(let d=0;d<n;d+=1){const u=s[d%Vn].createView({dimension:"2d",baseArrayLayer:d>>1,arrayLayerCount:1,mipLevelCount:1});l.push(u),c.push(i.createFramebuffer({width:e.gridSize,height:e.gridSize,colorAttachments:[u],depthStencilAttachment:a}))}this.nearField={count:n,gridSize:e.gridSize,arrays:s,depth:a,views:l,fbos:c}}destroyNearFieldSlots(){const{nearField:e}=this;if(e){for(const i of e.fbos)i.destroyed||i.destroy();for(const i of e.views)i.destroyed||i.destroy();for(const i of e.arrays)i.destroyed||i.destroy();e.depth.destroyed||e.depth.destroy(),this.nearField=void 0}}destroyLevelTargets(){for(const e of this.levelTargets.values())e.fbo.destroyed||e.fbo.destroy(),e.texture.destroyed||e.texture.destroy();this.levelTargets.clear(),this.destroyNearFieldSlots()}}const vb=`#version 300 es
precision highp float;

uniform highp sampler2D positionsTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform forceMouseUniforms {
  float repulsion;
  vec2 mousePos;
} forceMouse;

#define repulsion forceMouse.repulsion
#define mousePos forceMouse.mousePos
#else
uniform float repulsion;
uniform vec2 mousePos;
#endif

out vec4 fragColor;

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vec4 velocity = vec4(0.0);
  vec2 mouse = mousePos;
  // Move particles away from the mouse position using a repulsive force
  vec2 distVector = mouse - pointPosition.rg;
  float dist = sqrt(dot(distVector, distVector));
  dist = max(dist, 10.0);
  float angle = atan(distVector.y, distVector.x);
  float addV = 100.0 * repulsion / (dist * dist);
  velocity.rg -= addV * vec2(cos(angle), sin(angle));

  fragColor = velocity;
}`;class yb extends ct{initPrograms(){const{device:e,points:i}=this;i&&(this.vertexCoordBuffer||(this.vertexCoordBuffer=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.uniformStore||(this.uniformStore=new ee(e,{forceMouseUniforms:{uniformTypes:{repulsion:"f32",mousePos:"vec2<f32>"}}})),this.runCommand||(this.runCommand=new Z(e,{fs:vb,vs:_e,topology:"triangle-strip",vertexCount:4,attributes:{vertexCoord:this.vertexCoordBuffer},bufferLayout:[{name:"vertexCoord",format:"float32x2"}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{forceMouseUniforms:this.uniformStore.getManagedUniformBuffer("forceMouseUniforms")},parameters:G})))}run(){const{device:e,points:i,store:n}=this;if(!i||!this.runCommand||!this.uniformStore||!i.previousPositionTexture||i.previousPositionTexture.destroyed||!i.velocityFbo||i.velocityFbo.destroyed)return;this.uniformStore.setUniforms({forceMouseUniforms:{repulsion:this.config.simulationRepulsionFromMouse,mousePos:ie(n.mousePosition,[0,0])}}),this.runCommand.setBindings({positionsTexture:i.previousPositionTexture});const r=e.beginRenderPass({framebuffer:i.velocityFbo,clearColor:[0,0,0,0]});this.runCommand.draw(r),r.end()}destroy(){var e,i;(e=this.runCommand)==null||e.destroy(),this.runCommand=void 0,(i=this.uniformStore)==null||i.destroy(),this.uniformStore=void 0,this.vertexCoordBuffer&&!this.vertexCoordBuffer.destroyed&&this.vertexCoordBuffer.destroy(),this.vertexCoordBuffer=void 0}}const _b=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec4 rgba;

out vec4 fragColor;

void main() {
  fragColor = rgba;
}`,Tb=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

uniform highp sampler2D positionsTexture;
uniform highp sampler2D clusterTexture;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform calculateCentermassUniforms {
  float clustersTextureSize;
} calculateCentermass;

#define clustersTextureSize calculateCentermass.clustersTextureSize
#else
uniform float clustersTextureSize;
#endif

in vec2 pointIndices;

out vec4 rgba;

void main() {
  rgba = vec4(0.0);

  ivec2 pointTexel = ivec2(pointIndices);

  // Absent points must not contribute to their cluster's centroid. (exit.G = absent)
  vec4 exitStatus = texelFetch(exitTexture, pointTexel, 0);
  if (exitStatus.g > 0.5) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  // Unclustered points ([-1, -1]) must not contribute mass to any cluster —
  // a default position of (0, 0) is the framebuffer's center texel, a real
  // cluster's slot, so cull them off-screen instead.
  vec4 pointClusterIndices = texelFetch(clusterTexture, pointTexel, 0);
  if (pointClusterIndices.x < 0.0 || pointClusterIndices.y < 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  rgba = vec4(pointPosition.xy, 1.0, 0.0);

  vec2 xy = 2.0 * (pointClusterIndices.xy + 0.5) / clustersTextureSize - 1.0;
  gl_Position = vec4(xy, 0.0, 1.0);
  gl_PointSize = 1.0;
}
`,bb=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

uniform highp sampler2D positionsTexture;
uniform highp sampler2D centermassTexture;
uniform highp sampler2D clusterTexture;
uniform highp sampler2D clusterPositionsTexture;
uniform highp sampler2D clusterForceCoefficient;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform applyForcesUniforms {
  float alpha;
  float clusterCoefficient;
} applyForces;

#define alpha applyForces.alpha
#define clusterCoefficient applyForces.clusterCoefficient
#else
uniform float alpha;
uniform float clusterCoefficient;
#endif

out vec4 fragColor;


void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vec4 velocity = vec4(0.0);
  vec4 pointClusterIndices = texelFetch(clusterTexture, pointTexel, 0);
  // no cluster, so no forces
  if (pointClusterIndices.x >= 0.0 && pointClusterIndices.y >= 0.0) {
    // clusterTexture stores whole texel coordinates, so truncating to int is exact.
    ivec2 clusterTexel = ivec2(pointClusterIndices.xy);
    // Pulled to the cluster's custom position if it has one (.z = 1, set on the CPU:
    // any coordinate, negative ones included, is a position), else to its centre of mass
    vec3 clusterPosition = texelFetch(clusterPositionsTexture, clusterTexel, 0).xyz;
    vec2 clusterPositions = clusterPosition.xy;
    if (clusterPosition.z < 0.5) {
      vec4 centermassValues = texelFetch(centermassTexture, clusterTexel, 0);
      clusterPositions = centermassValues.xy / centermassValues.b;
    }
    vec4 clusterCustomCoeff = texelFetch(clusterForceCoefficient, pointTexel, 0);
    vec2 distVector = clusterPositions.xy - pointPosition.xy;
    float dist = length(distVector);
    if (dist > 0.0) {
      float addV = alpha * dist * clusterCoefficient * clusterCustomCoeff.r;
      velocity.rg += addV * normalize(distVector);
    }
  }

  fragColor = velocity;
}`;class Pb extends ct{constructor(){super(...arguments),this.cachedCentroidPositions=null,this.isCentroidReadbackWanted=!1,this.lastCentroidReadStep=-1}get hasPendingCentroidReadback(){var e;return((e=this.centroidReadback)==null?void 0:e.inFlight)??!1}get isCentroidReadbackPending(){var e;return((e=this.centroidReadback)==null?void 0:e.isPending)??!1}get needsCentroidReadback(){var e;return this.isCentroidReadbackWanted&&((e=this.points)==null?void 0:e.areClusterCentroidsUpToDate)===!1}cancelCentroidReadback(){var e;(e=this.centroidReadback)!=null&&e.inFlight&&(this.centroidReadback.cancel(),this.points&&(this.points.areClusterCentroidsUpToDate=!1))}create(){var e,i,n;this.cachedCentroidPositions=null,(e=this.centroidReadback)==null||e.destroy(),this.centroidReadback=void 0;const{device:r,store:o,data:s}=this,{pointsTextureSize:a}=o;if(s.pointsNumber===void 0||!s.pointClusters&&!s.clusterPositions)return;this.clusterCount=(s.pointClusters??[]).reduce((g,y)=>y===void 0||y<0?g:Math.max(g,y),0)+1,this.clustersTextureSize=Math.ceil(Math.sqrt(this.clusterCount));const l=this.previousPointsTextureSize!==a||this.previousClustersTextureSize!==this.clustersTextureSize||this.previousClusterCount!==this.clusterCount,c=a*a*4,d=this.clustersTextureSize*this.clustersTextureSize*4,u=new Float32Array(c),h=new Float32Array(d),p=new Float32Array(c).fill(1);if(s.clusterPositions)for(let g=0;g<this.clusterCount;++g){const y=s.clusterPositions[g*2+0],P=s.clusterPositions[g*2+1];!Number.isFinite(y)||!Number.isFinite(P)||(h[g*4+0]=y,h[g*4+1]=P,h[g*4+2]=1)}for(let g=0;g<s.pointsNumber;++g){const y=(i=s.pointClusters)==null?void 0:i[g];y===void 0?(u[g*4+0]=-1,u[g*4+1]=-1):(u[g*4+0]=y%this.clustersTextureSize,u[g*4+1]=Math.floor(y/this.clustersTextureSize)),s.clusterStrength&&(p[g*4+0]=s.clusterStrength[g]??1)}if(!this.clusterTexture||l?(this.clusterTexture&&!this.clusterTexture.destroyed&&this.clusterTexture.destroy(),this.clusterTexture=r.createTexture({width:a,height:a,format:"rgba32float",usage:O.SAMPLE|O.RENDER|O.COPY_DST}),this.clusterTexture.copyImageData({data:u,bytesPerRow:q("rgba32float",a),mipLevel:0,x:0,y:0})):this.clusterTexture.copyImageData({data:u,bytesPerRow:q("rgba32float",a),mipLevel:0,x:0,y:0}),!this.clusterPositionsTexture||l?(this.clusterPositionsTexture&&!this.clusterPositionsTexture.destroyed&&this.clusterPositionsTexture.destroy(),this.clusterPositionsTexture=r.createTexture({width:this.clustersTextureSize,height:this.clustersTextureSize,format:"rgba32float",usage:O.SAMPLE|O.RENDER|O.COPY_DST}),this.clusterPositionsTexture.copyImageData({data:h,bytesPerRow:q("rgba32float",this.clustersTextureSize),mipLevel:0,x:0,y:0})):this.clusterPositionsTexture.copyImageData({data:h,bytesPerRow:q("rgba32float",this.clustersTextureSize),mipLevel:0,x:0,y:0}),!this.clusterForceCoefficientTexture||l?(this.clusterForceCoefficientTexture&&!this.clusterForceCoefficientTexture.destroyed&&this.clusterForceCoefficientTexture.destroy(),this.clusterForceCoefficientTexture=r.createTexture({width:a,height:a,format:"rgba32float",usage:O.SAMPLE|O.RENDER|O.COPY_DST}),this.clusterForceCoefficientTexture.copyImageData({data:p,bytesPerRow:q("rgba32float",a),mipLevel:0,x:0,y:0})):this.clusterForceCoefficientTexture.copyImageData({data:p,bytesPerRow:q("rgba32float",a),mipLevel:0,x:0,y:0}),!this.centermassTexture||this.previousClustersTextureSize!==this.clustersTextureSize?(this.centermassFbo&&!this.centermassFbo.destroyed&&this.centermassFbo.destroy(),this.centermassTexture&&!this.centermassTexture.destroyed&&this.centermassTexture.destroy(),this.centermassTexture=r.createTexture({width:this.clustersTextureSize,height:this.clustersTextureSize,format:"rgba32float",usage:O.SAMPLE|O.RENDER|O.COPY_DST}),this.centermassTexture.copyImageData({data:new Float32Array(d).fill(0),bytesPerRow:q("rgba32float",this.clustersTextureSize),mipLevel:0,x:0,y:0}),this.centermassFbo=r.createFramebuffer({width:this.clustersTextureSize,height:this.clustersTextureSize,colorAttachments:[this.centermassTexture]})):this.centermassTexture.copyImageData({data:new Float32Array(d).fill(0),bytesPerRow:q("rgba32float",this.clustersTextureSize),mipLevel:0,x:0,y:0}),!this.pointIndices||this.previousPointsTextureSize!==a){this.pointIndices&&!this.pointIndices.destroyed&&this.pointIndices.destroy();const g=un(o.pointsTextureSize);this.pointIndices=r.createBuffer({data:g,usage:U.VERTEX|U.COPY_DST}),(n=this.calculateCentermassCommand)==null||n.setAttributes({pointIndices:this.pointIndices})}this.previousPointsTextureSize=a,this.previousClustersTextureSize=this.clustersTextureSize,this.previousClusterCount=this.clusterCount}initPrograms(){const{device:e,store:i,data:n}=this;n.pointsNumber===void 0||!n.pointClusters&&!n.clusterPositions||(this.calculateCentermassUniformStore||(this.calculateCentermassUniformStore=new ee(e,{calculateCentermassUniforms:{uniformTypes:{clustersTextureSize:"f32"},defaultUniforms:{clustersTextureSize:this.clustersTextureSize??0}}})),this.calculateCentermassCommand||(this.calculateCentermassCommand=new Z(e,{fs:_b,vs:Tb,topology:"point-list",vertexCount:n.pointsNumber??0,attributes:{...this.pointIndices&&{pointIndices:this.pointIndices}},bufferLayout:[{name:"pointIndices",format:"float32x2"}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{calculateCentermassUniforms:this.calculateCentermassUniformStore.getManagedUniformBuffer("calculateCentermassUniforms")},parameters:{...G,blend:!0,blendColorOperation:"add",blendColorSrcFactor:"one",blendColorDstFactor:"one",blendAlphaOperation:"add",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one",depthWriteEnabled:!1,depthCompare:"always"}})),this.applyForcesUniformStore||(this.applyForcesUniformStore=new ee(e,{applyForcesUniforms:{uniformTypes:{alpha:"f32",clusterCoefficient:"f32"},defaultUniforms:{alpha:i.alpha,clusterCoefficient:this.config.simulationCluster}}})),this.applyForcesVertexCoordBuffer||(this.applyForcesVertexCoordBuffer=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.applyForcesCommand||(this.applyForcesCommand=new Z(e,{fs:bb,vs:_e,topology:"triangle-strip",vertexCount:4,attributes:{vertexCoord:this.applyForcesVertexCoordBuffer},bufferLayout:[{name:"vertexCoord",format:"float32x2"}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{applyForcesUniforms:this.applyForcesUniformStore.getManagedUniformBuffer("applyForcesUniforms")},parameters:G})))}calculateCentermass(e){const{device:i,points:n}=this;if(!n||!this.calculateCentermassCommand||!this.calculateCentermassUniformStore||!this.pointIndices||!this.centermassFbo||this.centermassFbo.destroyed||!this.clusterTexture||this.clusterTexture.destroyed||!e||e.destroyed||!n.exitTexture||n.exitTexture.destroyed)return!1;this.calculateCentermassCommand.setVertexCount(this.data.pointsNumber??0),this.calculateCentermassUniformStore.setUniforms({calculateCentermassUniforms:{clustersTextureSize:this.clustersTextureSize??0}}),this.calculateCentermassCommand.setBindings({clusterTexture:this.clusterTexture,positionsTexture:e,exitTexture:n.exitTexture});const r=i.beginRenderPass({framebuffer:this.centermassFbo,clearColor:[0,0,0,0]});return this.calculateCentermassCommand.draw(r),r.end(),!0}getCentroidPositions(e=!1){var i,n,r,o;const s=((i=this.points)==null?void 0:i.stepVersion)??0,a=s-this.lastCentroidReadStep>Lu;if(this.lastCentroidReadStep=s,(n=this.points)!=null&&n.areClusterCentroidsUpToDate&&this.cachedCentroidPositions&&!this.hasPendingCentroidReadback)return this.cachedCentroidPositions;if(e&&this.cachedCentroidPositions&&!a)return this.isCentroidReadbackWanted=!0,this.cachedCentroidPositions;if(this.isCentroidReadbackWanted=!1,(r=this.centroidReadback)==null||r.cancel(),this.calculateCentermass((o=this.points)==null?void 0:o.currentPositionTexture),!this.centermassFbo||this.centermassFbo.destroyed||this.clusterCount===void 0)return[];const l=this.cacheCentroidPositions(ze(this.device,this.centermassFbo));return this.points&&(this.points.areClusterCentroidsUpToDate=!0),l}requestCentroidReadback(){var e,i,n;if(!this.isCentroidReadbackWanted||((e=this.points)==null?void 0:e.areClusterCentroidsUpToDate)!==!1||(i=this.centroidReadback)!=null&&i.inFlight||!this.centermassFbo||this.centermassFbo.destroyed||this.clusterCount===void 0)return;const r=this.device.gl,o=this.centermassFbo.handle;if(!r||!o||!this.calculateCentermass((n=this.points)==null?void 0:n.currentPositionTexture))return;const{width:s,height:a}=this.centermassFbo;this.centroidReadback||(this.centroidReadback=new vi(r,s*a*4)),this.centroidReadback.issue(o,0,0,s,a)&&(this.isCentroidReadbackWanted=!1,this.points&&(this.points.areClusterCentroidsUpToDate=!0))}resolveCentroidReadback(){var e;if(!((e=this.centroidReadback)!=null&&e.inFlight))return;const i=this.centroidReadback.poll();i?this.cacheCentroidPositions(i):!this.centroidReadback.inFlight&&this.points&&(this.points.areClusterCentroidsUpToDate=!1)}run(){var e,i;if(!this.data.pointClusters&&!this.data.clusterPositions||(this.calculateCentermass((e=this.points)==null?void 0:e.previousPositionTexture),!this.applyForcesCommand||!this.applyForcesUniformStore)||!this.clusterTexture||this.clusterTexture.destroyed||!this.centermassTexture||this.centermassTexture.destroyed||!this.clusterPositionsTexture||this.clusterPositionsTexture.destroyed||!this.clusterForceCoefficientTexture||this.clusterForceCoefficientTexture.destroyed||!((i=this.points)!=null&&i.previousPositionTexture)||this.points.previousPositionTexture.destroyed||!this.points.velocityFbo||this.points.velocityFbo.destroyed)return;this.applyForcesUniformStore.setUniforms({applyForcesUniforms:{alpha:this.store.alpha,clusterCoefficient:this.config.simulationCluster}}),this.applyForcesCommand.setBindings({clusterTexture:this.clusterTexture,centermassTexture:this.centermassTexture,clusterPositionsTexture:this.clusterPositionsTexture,clusterForceCoefficient:this.clusterForceCoefficientTexture,positionsTexture:this.points.previousPositionTexture});const n=this.device.beginRenderPass({framebuffer:this.points.velocityFbo,clearColor:[0,0,0,0]});this.applyForcesCommand.draw(n),n.end()}destroy(){var e,i,n,r,o;this.cachedCentroidPositions=null,(e=this.centroidReadback)==null||e.destroy(),this.centroidReadback=void 0,(i=this.calculateCentermassCommand)==null||i.destroy(),this.calculateCentermassCommand=void 0,(n=this.applyForcesCommand)==null||n.destroy(),this.applyForcesCommand=void 0,this.centermassFbo&&!this.centermassFbo.destroyed&&this.centermassFbo.destroy(),this.centermassFbo=void 0,this.clusterTexture&&!this.clusterTexture.destroyed&&this.clusterTexture.destroy(),this.clusterTexture=void 0,this.clusterPositionsTexture&&!this.clusterPositionsTexture.destroyed&&this.clusterPositionsTexture.destroy(),this.clusterPositionsTexture=void 0,this.clusterForceCoefficientTexture&&!this.clusterForceCoefficientTexture.destroyed&&this.clusterForceCoefficientTexture.destroy(),this.clusterForceCoefficientTexture=void 0,this.centermassTexture&&!this.centermassTexture.destroyed&&this.centermassTexture.destroy(),this.centermassTexture=void 0,(r=this.calculateCentermassUniformStore)==null||r.destroy(),this.calculateCentermassUniformStore=void 0,(o=this.applyForcesUniformStore)==null||o.destroy(),this.applyForcesUniformStore=void 0,this.pointIndices&&!this.pointIndices.destroyed&&this.pointIndices.destroy(),this.pointIndices=void 0,this.applyForcesVertexCoordBuffer&&!this.applyForcesVertexCoordBuffer.destroyed&&this.applyForcesVertexCoordBuffer.destroy(),this.applyForcesVertexCoordBuffer=void 0}cacheCentroidPositions(e){const i=[];i.length=(this.clusterCount??0)*2;for(let n=0;n<i.length/2;n+=1){const r=e[n*4+0],o=e[n*4+1],s=e[n*4+2];r!==void 0&&o!==void 0&&s!==void 0&&(i[n*2]=r/s,i[n*2+1]=o/s)}return this.cachedCentroidPositions=i,i}}const Zo=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

uniform sampler2D imageAtlasTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform drawFragmentUniforms {
  float greyoutOpacity;
  float pointOpacity;
  float isDarkenGreyout;
  vec4 backgroundColor;
  float outlineWidth;
  float renderMode;
  float pickingAlpha;
  float pickingIndexOffset;
} drawFragment;

#define greyoutOpacity drawFragment.greyoutOpacity
#define pointOpacity drawFragment.pointOpacity
#define isDarkenGreyout drawFragment.isDarkenGreyout
#define backgroundColor drawFragment.backgroundColor
#define outlineWidth drawFragment.outlineWidth
#define renderMode drawFragment.renderMode
#define pickingAlpha drawFragment.pickingAlpha
#define pickingIndexOffset drawFragment.pickingIndexOffset
#else
uniform float greyoutOpacity;
uniform float pointOpacity;
uniform float isDarkenGreyout;
uniform vec4 backgroundColor;
uniform float outlineWidth;
uniform float renderMode;
uniform float pickingAlpha;
uniform float pickingIndexOffset;
#endif


in vec4 resolvedRingColor;
in float pointShape;
in float isGreyedOut;
in float isOutlined;
in vec4 shapeColor;
in vec4 imageAtlasUV;
in float shapeSize;
in float imageSizeVarying;
in float overallSize;
#ifdef POINT_STROKE
in vec4 strokeColor;
in float strokeWidthPx;
#endif
flat in float vPointIndex;

out vec4 fragColor;

// Occlusion culling splits fragments between the opaque core pass (renderMode 1)
// and the blended fringe pass (renderMode 2) at this final-alpha threshold
const float OPAQUE_ALPHA_THRESHOLD = 0.999;

// Shape constants
const float CIRCLE = 0.0;
const float SQUARE = 1.0;
const float TRIANGLE = 2.0;
const float DIAMOND = 3.0;
const float PENTAGON = 4.0;
const float HEXAGON = 5.0;
const float STAR = 6.0;
const float CROSS = 7.0;
const float NONE = 8.0;

// Distance functions for different shapes
float circleDistance(vec2 p) {
    return dot(p, p);
}

// Function to apply greyout logic to image colors
vec4 applyGreyoutToImage(vec4 imageColor, float isGreyedOutValue) {
    vec3 finalColor = imageColor.rgb;
    float finalAlpha = imageColor.a;
    
    if (isGreyedOutValue > 0.0) {
        float blendFactor = 0.65; // Controls how much to modify (0.0 = original, 1.0 = target color)
        
        if (isDarkenGreyout > 0.0) {
            finalColor = mix(finalColor, vec3(0.2), blendFactor);
        } else {
            finalColor = mix(finalColor, max(backgroundColor.rgb, vec3(0.8)), blendFactor);
        }
    }
    
    return vec4(finalColor, finalAlpha);
}

// The shapes' sizes (SQUARE_HALF_SIZE, …) come from the shapeGeometry module, shared with the
// vertex stage, which caps the stroke by each shape's inradius. Every function returns the exact
// Euclidean distance to the shape's edge in core units (negative inside), so the edge ramp and
// the stroke band can scale it to pixels by the core's size alone (see edgeDistancePx).
float squareDistance(vec2 p) {
    vec2 d = abs(p) - vec2(SQUARE_HALF_SIZE);
    return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}

float triangleDistance(vec2 p) {
    const float k = sqrt(3.0);   // ≈1.732; slope of 60° lines for an equilateral triangle
    const float r = TRIANGLE_HALF_EDGE; // half the edge length; each edge is 2r
    p.x = abs(p.x) - r;          // fold the X axis and shift: the base corner is at the origin
    p.y += 0.55;                 // move the base (y = -0.55 in the core) to y = 0. The centred offset is
                                 // r/k = 0.52; 0.55 keeps the apex at 1.01 rather than 1.04

    // Reflect across the corner's bisector: the slanted edge maps onto the x axis,
    // corner at x = 0, apex at x = -2r
    if (p.x + k * p.y > 0.0)
        p = vec2(p.x - k * p.y,  -k * p.x - p.y) / 2.0;

    // Distance to the edge as the segment [-2r, 0] on the x axis
    p.x -= clamp(p.x, -2.0 * r, 0.0);

    // Return signed distance: negative = inside; positive = outside
    return -length(p) * sign(p.y);
}

float diamondDistance(vec2 p) {
    // Rhombus signed-distance (Inigo Quilez): b holds the half-diagonals
    const vec2 b = vec2(DIAMOND_HALF_WIDTH, DIAMOND_HALF_WIDTH * DIAMOND_ASPECT);
    p = abs(p);
    float h = clamp(((b.x - 2.0 * p.x) * b.x - (b.y - 2.0 * p.y) * b.y) / dot(b, b), -1.0, 1.0);
    float d = length(p - 0.5 * b * vec2(1.0 - h, 1.0 + h));
    return d * sign(p.x * b.y + p.y * b.x - b.x * b.y);
}

float pentagonDistance(vec2 p) {
    // Regular pentagon signed-distance (Inigo Quilez)
    const vec3 k = vec3(0.809016994, 0.587785252, 0.726542528); // cos 36°, sin 36°, tan 36°
    const float r = PENTAGON_APOTHEM;                           // the flat edge is at y = r; equal to k.z by
                                                                // coincidence of the chosen size, not by construction
    p.x = abs(p.x);

    // Reflect across the two tilted edges ─ only if point is outside
    p -= 2.0 * min(dot(vec2(-k.x, k.y), p), 0.0) * vec2(-k.x, k.y);
    p -= 2.0 * min(dot(vec2( k.x, k.y), p), 0.0) * vec2( k.x, k.y);

    // distance to the flat edge as a segment: every corner folds onto x = ±r·tan 36°
    p -= vec2(clamp(p.x, -r * k.z, r * k.z), r);

    // Return signed distance (negative → inside, positive → outside)
    return length(p) * sign(p.y);
}

float hexagonDistance(vec2 p) {
    const vec3 k = vec3(-0.866025404, 0.5, 0.577350269);
    p = abs(p);
    p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy;
    p -= vec2(clamp(p.x, -k.z * HEXAGON_APOTHEM, k.z * HEXAGON_APOTHEM), HEXAGON_APOTHEM);
    return length(p) * sign(p.y);
}

float starDistance(vec2 p) {
    // 5-point star signed-distance function (adapted from Inigo Quilez)
    // r  – outer radius, rf – inner/outer radius ratio
    const float r  = STAR_OUTER_RADIUS;
    const float rf = STAR_INNER_RATIO;

    // Pre-computed rotation vectors for the star arms (36° increments)
    const vec2 k1 = vec2(0.809016994, -0.587785252);
    const vec2 k2 = vec2(-k1.x, k1.y);

    // Fold the plane into a single arm sector
    p.x = abs(p.x);
    p -= 2.0 * max(dot(k1, p), 0.0) * k1;
    p -= 2.0 * max(dot(k2, p), 0.0) * k2;
    p.x = abs(p.x);

    // Translate so the top tip of the star lies on the X-axis
    p.y -= r;

    // Vector describing the edge between an outer tip and its adjacent inner point
    vec2 ba = rf * vec2(-k1.y, k1.x) - vec2(0.0, 1.0);
    // Project the point onto that edge and clamp the projection to the segment
    float h = clamp(dot(p, ba) / dot(ba, ba), 0.0, r);

    // Return signed distance (negative => inside, positive => outside)
    return length(p - ba * h) * sign(p.y * ba.x - p.x * ba.y);
}

float crossDistance(vec2 p) {
    // Signed distance function for a cross (union of two rectangles)
    // Adapted from Inigo Quilez (https://iquilezles.org/)
    // Each arm has half-sizes CROSS_HALF_THICKNESS and CROSS_HALF_LENGTH
    p = abs(p);
    if (p.y > p.x) p = p.yx;       // exploit symmetry

    vec2 q = p - vec2(CROSS_HALF_LENGTH, CROSS_HALF_THICKNESS); // subtract half-sizes (length, thickness)

    // Standard rectangle SDF, then take union of the two arms
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}

float getShapeDistance(vec2 p, float shape) {
    if (shape == SQUARE) return squareDistance(p);
    else if (shape == TRIANGLE) return triangleDistance(p);
    else if (shape == DIAMOND) return diamondDistance(p);
    else if (shape == PENTAGON) return pentagonDistance(p);
    else if (shape == HEXAGON) return hexagonDistance(p);
    else if (shape == STAR) return starDistance(p);
    else if (shape == CROSS) return crossDistance(p);
    else return circleDistance(p); // Default to circle
}

void main() {
    // Discard the fragment if the point is fully transparent and has no image
    if (shapeColor.a == 0.0 && imageAtlasUV.x == -1.0) {
        discard;
    }

    // Discard the fragment if the point has no shape and no image
    if (pointShape == NONE && imageAtlasUV.x == -1.0) {
        discard;
    }

    // Calculate coordinates within the point
    vec2 pointCoord = 2.0 * gl_PointCoord - 1.0;

    // pointCoord covers the full sprite, which is larger than the shape when the point is
    // outlined, carries a bigger image, or is under a pixel. Rescale it so the shape keeps
    // its intended size.
    vec2 shapeCoord = pointCoord;
    float shapeDiameterPx = overallSize;
    if (overallSize > shapeSize && shapeSize > 0.0) {
        shapeCoord = pointCoord * (overallSize / shapeSize);
        shapeDiameterPx = shapeSize;
    }

    vec4 finalShapeColor = vec4(0.0);
    vec4 finalImageColor = vec4(0.0);
    // Geometric coverage, before color alpha: what the host picking pass decides on
    float shapeCoverage = 0.0;
    bool imageCovered = false;
    
    // Ramp of EDGE_RAMP_PX device pixels centred on the shape edge. The sprite is the shape's own
    // size: the outer half of the ramp is clipped only where the shape touches the sprite's sides.
    // A shape under one device pixel is drawn as a one-pixel core with alpha shape² / core², the
    // ink of its true area; a size of 0 has no shape.
    if (pointShape != NONE && shapeSize > 0.0) {
        float coreDiameterPx = max(shapeDiameterPx, 1.0);
        float smallAlpha = min(1.0, (shapeDiameterPx * shapeDiameterPx) / (coreDiameterPx * coreDiameterPx));
        vec2 coreCoord = shapeCoord * (shapeDiameterPx / coreDiameterPx); // -1..1 across the core
        float halfRampPx = EDGE_RAMP_PX * 0.5;

        // Signed distance to the edge in device pixels (negative inside). The fill ramp and the
        // stroke band below are both read off it, so they anti-alias identically.
        float edgeDistancePx;
        if (pointShape == CIRCLE) {
            // Along the radius: a ramp in r² skews coverage outward on small discs.
            float rPx = length(coreCoord) * coreDiameterPx * 0.5;
            edgeDistancePx = rPx - coreDiameterPx * 0.5;
        } else {
            // The field is a true distance in core units, and the core spans -1..1 over
            // coreDiameterPx, so the pixel distance is the field times the core's radius. No
            // screen-space derivative: one taken across a fold of the field (a corner diagonal,
            // where the nearest edge changes) comes out short and would push band pixels to fill.
            edgeDistancePx = getShapeDistance(coreCoord, pointShape) * coreDiameterPx * 0.5;
        }
        float opacity = 1.0 - smoothstep(-halfRampPx, halfRampPx, edgeDistancePx);
        shapeCoverage = opacity;
        opacity *= smallAlpha * shapeColor.a;

        // Edge stroke: an inset band [-strokeWidthPx, 0] along the edge in the per-point stroke
        // color (resolved in the vertex stage: explicit, or a lightness step from the fill).
        // Inset, so the point never grows and the sprite needs no room for it. The width arrives
        // already capped by the shape's depth (vertex stage), so fill always remains inside it.
        vec3 shapeRgb = shapeColor.rgb;
#ifdef POINT_STROKE
        if (strokeWidthPx > 0.0) {
            float bandDistancePx = abs(edgeDistancePx + strokeWidthPx * 0.5) - strokeWidthPx * 0.5;
            float stroke = 1.0 - smoothstep(-halfRampPx, halfRampPx, bandDistancePx);
            shapeRgb = mix(shapeRgb, strokeColor.rgb, stroke * strokeColor.a);
        }
#endif

        finalShapeColor = vec4(shapeRgb, opacity);
    }

    // Handle image rendering with centering logic
    if (imageAtlasUV.x != -1.0) {
        // Calculate image coordinates with centering
        vec2 imageCoord = pointCoord;
        if (overallSize > imageSizeVarying && imageSizeVarying > 0.0) {
            // Image is smaller than overall size, center it
            float scale = imageSizeVarying / overallSize;
            imageCoord = pointCoord / scale;
            
            // Check if we're outside the valid image area
            if (abs(imageCoord.x) > 1.0 || abs(imageCoord.y) > 1.0) {
                // We're outside the image bounds, don't render the image
                finalImageColor = vec4(0.0);
            } else {
                // Sample from texture atlas
                vec2 atlasUV = mix(imageAtlasUV.xy, imageAtlasUV.zw, (imageCoord + 1.0) * 0.5);
                vec4 imageColor = texture(imageAtlasTexture, atlasUV);
                finalImageColor = applyGreyoutToImage(imageColor, isGreyedOut);
                imageCovered = true;
            }
        } else {
            // Image is same size or larger than overall size, no scaling needed
            // Sample from texture atlas
            vec2 atlasUV = mix(imageAtlasUV.xy, imageAtlasUV.zw, (imageCoord + 1.0) * 0.5);
            vec4 imageColor = texture(imageAtlasTexture, atlasUV);
            finalImageColor = applyGreyoutToImage(imageColor, isGreyedOut);
            imageCovered = true;
        }
    }

    // Host picking: a fragment counts where the shape covers at least half of it (and the
    // point is not fully transparent) or an image does; it carries the index and the host's
    // alpha, with no blending and no ramp — the hard edge is the picked outline
    if (renderMode > 2.5) {
        bool covered = (shapeCoverage >= 0.5 && shapeColor.a > 0.0) || imageCovered;
        if (!covered) discard;
        fragColor = vec4(encodePickingColor(vPointIndex + pickingIndexOffset), pickingAlpha);
        return;
    }

    float finalPointAlpha = max(finalShapeColor.a, finalImageColor.a);
    if (isGreyedOut > 0.0 && greyoutOpacity != -1.0) {
        finalPointAlpha *= greyoutOpacity;
    } else {
        finalPointAlpha *= pointOpacity;
    }

    // Blend image color above point color
    fragColor = vec4(
        mix(finalShapeColor.rgb, finalImageColor.rgb, finalImageColor.a),
        finalPointAlpha
    );

    // Outline ring: band [outlineWidth × R, R], R = POINT_RING_SCALE × point radius, device px.
    // Core at least a ramp wide, centred on the band, ramp centred on both edges. A ring is an
    // interface mark: thinner than the ramp it is widened at full alpha, not dimmed.
    //
    //          inner R      outer R
    //   ────────░░┤░░████████░░├░░────────
    //            fade  core   fade
    if (isOutlined > 0.0) {
        // Sized from the drawn core (a shape under a pixel is drawn as one), inside the sprite,
        // which the hardware cap can clamp: the ring then tightens onto the body.
        float ringOuterPx = min(POINT_RING_SCALE * max(max(shapeSize, 1.0), imageSizeVarying), overallSize - EDGE_RAMP_PX) * 0.5;
        float ringInnerPx = outlineWidth * ringOuterPx;
        float ringCentrePx = (ringOuterPx + ringInnerPx) * 0.5;
        float ringHalfCorePx = max(ringOuterPx - ringInnerPx, EDGE_RAMP_PX) * 0.5;
        float rPx = length(pointCoord) * overallSize * 0.5;
        float ringAlpha = 1.0 - smoothstep(-EDGE_RAMP_PX * 0.5, EDGE_RAMP_PX * 0.5, abs(rPx - ringCentrePx) - ringHalfCorePx);

        // Grey out the ring color when the point is greyed
        vec3 ringColor = resolvedRingColor.rgb;
        if (isGreyedOut > 0.0) {
            float blendFactor = 0.65;
            if (isDarkenGreyout > 0.0) {
                ringColor = mix(ringColor, vec3(0.2), blendFactor);
            } else {
                ringColor = mix(ringColor, max(backgroundColor.rgb, vec3(0.8)), blendFactor);
            }
        }

        float ringOpacity = ringAlpha * resolvedRingColor.a;
        // Source-over of the ring onto the fragment. A plain mix would tint the ring with a
        // transparent body's colour, and the blend would then apply the ring's alpha twice.
        float outAlpha = ringOpacity + fragColor.a * (1.0 - ringOpacity);
        vec3 outRgb = outAlpha > 0.0
            ? (ringColor * ringOpacity + fragColor.rgb * fragColor.a * (1.0 - ringOpacity)) / outAlpha
            : fragColor.rgb;
        fragColor = vec4(outRgb, outAlpha);
    }

    // Occlusion culling: split every fragment between the opaque core pass
    // (depth-writing, unblended) and the blended fringe pass. The same
    // final-alpha rule runs in both passes so each fragment renders exactly once.
    if (renderMode > 1.5) {
        if (fragColor.a >= OPAQUE_ALPHA_THRESHOLD) discard; // already drawn by core pass
    } else if (renderMode > 0.5) {
        if (fragColor.a < OPAQUE_ALPHA_THRESHOLD) discard;  // left for fringe pass
    }
}
`,Go=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec2 pointIndices;
in float sourceSize;
in float targetSize;
in vec4 sourceColor;
in vec4 targetColor;
in float shape;
in float imageIndex;
in float imageSize;
#ifdef POINT_STROKE
in vec4 sourceStrokeColor;
in vec4 targetStrokeColor;
in float sourceStrokeWidth;
in float targetStrokeWidth;
#endif
// Position of this point in the render order: 0 is drawn first (bottom)
in float renderRank;
#ifdef POINT_RING_COLORS
in vec4 pointRingColor;
#endif
out vec4 resolvedRingColor;

uniform highp sampler2D positionsTexture;
uniform highp sampler2D pointStatus;
uniform highp sampler2D exitTexture;
uniform highp sampler2D imageAtlasCoords;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform drawVertexUniforms {
  float ratio;
  mat4 transformationMatrix;
  float pointsTextureSize;
  float sizeScale;
  vec2 worldOrigin;
  vec2 screenSize;
  vec4 greyoutColor;
  vec4 backgroundColor;
  float scalePointsOnZoom;
  float maxPointSize;
  float isDarkenGreyout;
  float skipHighlighted;
  float skipGreyed;
  float hasImages;
  float imageCount;
  float imageAtlasCoordsTextureSize;
  float transitionProgress;
  float animateColors;
  float animateSizes;
  float animatePositions;
  vec4 pointDefaultColor;
  float pointDefaultSize;
  float pointsNumber;
  float strokeContrast;
  float strokeDefaultShade;
  float strokeDefaultWidth;
  vec4 strokeDefaultColor;
  float animateStrokeColors;
  float animateStrokeWidths;
  vec4 ringDefaultColor;
  float ringDefaultShade;
  float ringContrast;
} drawVertex;

#define ratio drawVertex.ratio
#define transformationMatrix drawVertex.transformationMatrix
#define pointsTextureSize drawVertex.pointsTextureSize
#define sizeScale drawVertex.sizeScale
#define worldOrigin drawVertex.worldOrigin
#define screenSize drawVertex.screenSize
#define greyoutColor drawVertex.greyoutColor
#define backgroundColor drawVertex.backgroundColor
#define scalePointsOnZoom drawVertex.scalePointsOnZoom
#define maxPointSize drawVertex.maxPointSize
#define isDarkenGreyout drawVertex.isDarkenGreyout
#define skipHighlighted drawVertex.skipHighlighted
#define skipGreyed drawVertex.skipGreyed
#define hasImages drawVertex.hasImages
#define imageCount drawVertex.imageCount
#define imageAtlasCoordsTextureSize drawVertex.imageAtlasCoordsTextureSize
#define transitionProgress drawVertex.transitionProgress
#define animateColors drawVertex.animateColors
#define animateSizes drawVertex.animateSizes
#define animatePositions drawVertex.animatePositions
#define pointDefaultColor drawVertex.pointDefaultColor
#define pointDefaultSize drawVertex.pointDefaultSize
#define pointsNumber drawVertex.pointsNumber
#define strokeContrast drawVertex.strokeContrast
#define strokeDefaultShade drawVertex.strokeDefaultShade
#define strokeDefaultWidth drawVertex.strokeDefaultWidth
#define strokeDefaultColor drawVertex.strokeDefaultColor
#define animateStrokeColors drawVertex.animateStrokeColors
#define animateStrokeWidths drawVertex.animateStrokeWidths
#define ringDefaultColor drawVertex.ringDefaultColor
#define ringDefaultShade drawVertex.ringDefaultShade
#define ringContrast drawVertex.ringContrast
#else
uniform float ratio;
uniform mat3 transformationMatrix;
uniform float pointsTextureSize;
uniform float sizeScale;
uniform vec2 worldOrigin;
uniform vec2 screenSize;
uniform vec4 greyoutColor;
uniform vec4 backgroundColor;
uniform float scalePointsOnZoom;
uniform float maxPointSize;
uniform float isDarkenGreyout;
uniform float skipHighlighted;
uniform float skipGreyed;
uniform float hasImages;
uniform float imageCount;
uniform float imageAtlasCoordsTextureSize;
uniform float transitionProgress;
uniform float animateColors;
uniform float animateSizes;
uniform float animatePositions;
uniform vec4 pointDefaultColor;
uniform float pointDefaultSize;
uniform float pointsNumber;
uniform float strokeContrast;
uniform float strokeDefaultShade;
uniform float strokeDefaultWidth;
uniform vec4 strokeDefaultColor;
uniform float animateStrokeColors;
uniform float animateStrokeWidths;
uniform vec4 ringDefaultColor;
uniform float ringDefaultShade;
uniform float ringContrast;
#endif

out float pointShape;
out float isGreyedOut;
out float isOutlined;
out vec4 shapeColor;
out vec4 imageAtlasUV;
out float shapeSize;
out float imageSizeVarying;
out float overallSize;
// Fills above this OKLab lightness darken in auto mode; darker fills lighten.
const float AUTO_LIGHTNESS_THRESHOLD = 0.6;

// A perceptual lightness step that preserves hue by reducing out-of-gamut chroma.
// Direction: -1 darken, 1 lighten, 0 choose from the fill. The gamut helper clamps lightness.
vec3 shadeColor(vec3 fill, float direction, float contrast) {
  vec3 lab = srgbToOklab(fill);
  if (direction == 0.0) direction = lab.x > AUTO_LIGHTNESS_THRESHOLD ? -1.0 : 1.0;
  lab.x += direction * contrast;
  return oklabToSrgb(oklabClampChroma(lab));
}

// The stroke is compiled in only while some point can have one (POINT_STROKE, see
// Points.isStrokeWanted): without it the draw carries no stroke attributes, varyings or
// per-fragment branch, so a graph that never strokes pays nothing for the feature.
#ifdef POINT_STROKE
out vec4 strokeColor;
out float strokeWidthPx;

// Per-point stroke color. An explicit per-point color (no NaN channel) wins; otherwise the
// default: an explicit default color (shade 2), or a shade derived from the fill. A greyed-out
// point always gets the derived shade of its greyed fill, so the stroke fades with the point
// instead of staying a bright rim. Per point in the vertex stage: the color depends on nothing
// the fragment knows.
vec4 resolveStrokeColor(vec4 explicit, vec3 fill, float greyed) {
  if (greyed <= 0.0) {
    if (!any(isnan(explicit))) return explicit;
    if (strokeDefaultShade > 1.5) return strokeDefaultColor;
  }
  float direction = strokeDefaultShade > 1.5 ? 0.0 : strokeDefaultShade;
  return vec4(shadeColor(fill, direction, strokeContrast), 1.0);
}

// Per-point stroke width in CSS px; NaN = the config default.
float resolveStrokeWidth(float width) {
  return isnan(width) ? strokeDefaultWidth : width;
}
#endif
// The point's index, for the host picking pass
flat out float vPointIndex;

// The size rule is the shared pointSize module, so drawing, picking and selection agree on it.
float calculatePointSize(float size) {
  return pointSizePx(size, ratio, transformationMatrix[0][0], scalePointsOnZoom, maxPointSize);
}

// Read-time resolution of NaN channels — input arrays are used verbatim and never
// edited, so "use the default" stays encoded as NaN all the way to the GPU. A NaN
// resolves to the config default blended toward the exit default along the animated
// exit ramp (0 = present, 1 = gone), so the enter/exit fade of default-valued
// channels drives itself — no size/color transition needed for a removal. Explicit
// (real) values pass through. EXIT_DEFAULT_* are #defines injected from variables.ts,
// shared with the CPU resolvers (GraphData.getResolvedPoint*). The ramp and the size
// rule are the shared exitRamp module (exit-ramp.glsl), which the hover/focus ring
// draws by too; only the sprite resolves colors.
vec4 resolveColor(vec4 color, float exit) {
  vec4 defaultColor = mix(pointDefaultColor, vec4(EXIT_DEFAULT_COLOR_CHANNEL), exit);
  return mix(color, defaultColor, isnan(color));
}

void main() {
  ivec2 pointTexel = ivec2(pointIndices);

  // Read point status texture: R = greyout, G = outlined
  vec4 status = texelFetch(pointStatus, pointTexel, 0);
  isGreyedOut = status.r;
  isOutlined = status.g;
  float isHighlighted = (status.r == 0.0) ? 1.0 : 0.0;

  // Discard point based on rendering mode
  if (skipHighlighted > 0.0 && isHighlighted > 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  if (skipGreyed > 0.0 && isHighlighted <= 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  // Exit ramp (exit-ramp.glsl): 0 = present, 1 = gone. The caller drives the visual
  // fade via setPointSizes/setPointColors; here we only remove the point once it is
  // fully gone.
  float exit = exitRamp(texelFetch(exitTexture, pointTexel, 0), animatePositions, transitionProgress);
  if (exit >= 1.0) {
    // Fully gone — skip. Also avoids using a NaN position on the snapped path.
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  // Position
  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vec2 point = pointPosition.rg;

  // World space to normalized device coordinates: worldOrigin lands at the centre of
  // the screen and one world unit spans one CSS pixel at zoom 1, whatever the space
  // size. The transformation matrix applies zoom and pan on top.
  vec2 normalizedPosition = (point - worldOrigin) * (2.0 / screenSize);

  #ifdef USE_UNIFORM_BUFFERS
  mat3 transformMat3 = mat3(transformationMatrix);
  vec3 finalPosition = transformMat3 * vec3(normalizedPosition, 1);
  #else
  vec3 finalPosition = transformationMatrix * vec3(normalizedPosition, 1);
  #endif
  vPointIndex = pointIndices.y * pointsTextureSize + pointIndices.x;
  // Depth encodes stacking order: later in the render order = drawn on top = nearer
  // (smaller z). The rank equals the point index unless setPointRenderOrder is used.
  // Harmless when depth testing is off (depthCompare 'always').
  float depthZ = 1.0 - 2.0 * (renderRank + 0.5) / max(pointsNumber, 1.0);
  gl_Position = vec4(finalPosition.rg, depthZ, 1.0);

  // Resolve NaN channels against the animated exit ramp before mixing — default
  // sizes/colors of an entering or leaving point fade with the ramp regardless of
  // whether a size/color transition is active.
  float pointSize = transitionedSize(sourceSize, targetSize, animateSizes, transitionProgress, exit, pointDefaultSize);
  vec4 pointColor = animateColors > 0.0
    ? mix(resolveColor(sourceColor, exit), resolveColor(targetColor, exit), transitionProgress)
    : resolveColor(targetColor, exit);


  // Calculate sizes for shape and image. A point without an image has no image
  // size: the attribute still holds a value (a copy of the target point size when
  // none was given), and letting it into the sprite footprint would hold the
  // outline ring at the target while the shape is still transitioning.
  bool hasImage = hasImages > 0.0 && imageIndex >= 0.0 && imageIndex < imageCount;
  float shapeSizeValue = calculatePointSize(pointSize * sizeScale);
  float imageSizeValue = hasImage ? calculatePointSize(imageSize * sizeScale) : 0.0;

  // A size of 0 draws nothing; the sprite below is never smaller than a pixel.
  if (max(shapeSizeValue, imageSizeValue) <= 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  // Use the larger of the shape, image, and 1-pixel minimum. The sprite is the shape's own size:
  // the ramp stays centred on the edge, and its outer half is clipped where the shape meets the
  // sprite's sides.
  float overallSizeValue = max(max(shapeSizeValue, 1.0), imageSizeValue);

  // Outlined: scale the drawn core (a shape is never under a pixel) to the ring size, then add
  // ramp room on both sides.
  if (isOutlined > 0.0) {
    overallSizeValue = POINT_RING_SCALE * max(max(shapeSizeValue, 1.0), imageSizeValue) + 2.0 * EDGE_RAMP_PX;
  }
  // Clamp to the hardware limit; the fragment shader preserves the shape size.
  overallSizeValue = min(overallSizeValue, maxPointSize * ratio);

  gl_PointSize = overallSizeValue;

  // Pass size information to fragment shader
  shapeSize = shapeSizeValue;
  imageSizeVarying = imageSizeValue;
  overallSize = overallSizeValue;

  shapeColor = pointColor;
  pointShape = shape;

  resolvedRingColor = ringDefaultColor;
  if (isOutlined > 0.0) {
#ifdef POINT_RING_COLORS
    if (!any(isnan(pointRingColor))) resolvedRingColor = pointRingColor;
    else
#endif
    if (ringDefaultShade != 2.0) {
      resolvedRingColor = vec4(shadeColor(pointColor.rgb, ringDefaultShade, ringContrast), 1.0);
    }
  }

  // Adjust color of greyed-out points
  if (isGreyedOut > 0.0) {
    if (greyoutColor[0] != -1.0) {
      shapeColor = greyoutColor;
    } else {
      // If greyoutColor is not set, make color lighter or darker based on isDarkenGreyout
      float blendFactor = 0.65;

      if (isDarkenGreyout > 0.0) {
        shapeColor.rgb = mix(shapeColor.rgb, vec3(0.2), blendFactor);
      } else {
        shapeColor.rgb = mix(shapeColor.rgb, max(backgroundColor.rgb, vec3(0.8)), blendFactor);
      }
    }
  }

#ifdef POINT_STROKE
  // Stroke: the per-point channels have their own transition properties, so a stroke change
  // never restarts the fill's transition (whose source buffer holds older colors) and vice versa.
  float strokeWidth = animateStrokeWidths > 0.0
    ? mix(resolveStrokeWidth(sourceStrokeWidth), resolveStrokeWidth(targetStrokeWidth), transitionProgress)
    : resolveStrokeWidth(targetStrokeWidth);
  // Capped at STROKE_MAX_DEPTH of the shape's depth (shapeGeometry module): a small point keeps
  // a narrower band and its fill, and the band never switches off as a point shrinks.
  strokeWidthPx = min(max(strokeWidth, 0.0) * ratio, shapeSizeValue * 0.5 * shapeInradius(shape) * STROKE_MAX_DEPTH);
  strokeColor = vec4(0.0);
  if (strokeWidthPx > 0.0) {
    strokeColor = animateStrokeColors > 0.0
      ? mix(resolveStrokeColor(sourceStrokeColor, shapeColor.rgb, isGreyedOut),
            resolveStrokeColor(targetStrokeColor, shapeColor.rgb, isGreyedOut), transitionProgress)
      : resolveStrokeColor(targetStrokeColor, shapeColor.rgb, isGreyedOut);
  }
#endif

  if (!hasImage) {
    imageAtlasUV = vec4(-1.0);
  } else {
    int atlasTexSize = int(imageAtlasCoordsTextureSize);
    int atlasCoordIndex = int(imageIndex);
    ivec2 atlasTexel = ivec2(atlasCoordIndex % atlasTexSize, atlasCoordIndex / atlasTexSize);
    vec4 atlasCoords = texelFetch(imageAtlasCoords, atlasTexel, 0);
    imageAtlasUV = atlasCoords;
  }
}
`,Hc=`
vec3 srgbToLinear(vec3 c) {
  vec3 lo = c / 12.92;
  vec3 hi = pow((c + 0.055) / 1.055, vec3(2.4));
  return mix(lo, hi, step(0.04045, c));
}

vec3 linearToSrgb(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  vec3 lo = c * 12.92;
  vec3 hi = 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055;
  return mix(lo, hi, step(0.0031308, c));
}

vec3 linearToOklab(vec3 c) {
  const mat3 rgbToLms = mat3(
    0.4122214708, 0.2119034982, 0.0883024619,
    0.5363325363, 0.6806995451, 0.2817188376,
    0.0514459929, 0.1073969566, 0.6299787005
  );
  const mat3 lmsToLab = mat3(
     0.2104542553,  1.9779984951,  0.0259040371,
     0.7936177850, -2.4285922050,  0.7827717662,
    -0.0040720468,  0.4505937099, -0.8086757660
  );
  vec3 lms = rgbToLms * c;
  lms = sign(lms) * pow(abs(lms), vec3(1.0 / 3.0)); // cube root, safe for tiny negatives
  return lmsToLab * lms;
}

vec3 oklabToLinear(vec3 lab) {
  const mat3 labToLms = mat3(
    1.0,           1.0,           1.0,
    0.3963377774, -0.1055613458, -0.0894841775,
    0.2158037573, -0.0638541728, -1.2914855480
  );
  const mat3 lmsToRgb = mat3(
     4.0767416621, -1.2684380046, -0.0041960863,
    -3.3077115913,  2.6097574011, -0.7034186147,
     0.2309699292, -0.3413193965,  1.7076147010
  );
  vec3 lms = labToLms * lab;
  return lmsToRgb * (lms * lms * lms);
}

vec3 srgbToOklab(vec3 srgb) { return linearToOklab(srgbToLinear(srgb)); }
vec3 oklabToSrgb(vec3 lab) { return linearToSrgb(oklabToLinear(lab)); }

bool isInSrgbGamut(vec3 linear) {
  const float eps = 1e-4;
  return all(greaterThanEqual(linear, vec3(-eps))) && all(lessThanEqual(linear, vec3(1.0 + eps)));
}

// Gamut mapping that keeps lightness and hue: scale chroma down until the color fits in
// sRGB. The grey axis (chroma 0) is always in gamut for L in 0..1, so the bisection always
// converges; 8 steps give a chroma scale accurate to 1/256.
vec3 oklabClampChroma(vec3 lab) {
  lab.x = clamp(lab.x, 0.0, 1.0);
  if (isInSrgbGamut(oklabToLinear(lab))) return lab;
  float lo = 0.0;
  float hi = 1.0;
  for (int i = 0; i < 8; i++) {
    float mid = 0.5 * (lo + hi);
    if (isInSrgbGamut(oklabToLinear(vec3(lab.x, lab.yz * mid)))) lo = mid; else hi = mid;
  }
  return vec3(lab.x, lab.yz * lo);
}
`,Cb={name:"oklab",vs:Hc,fs:Hc},$c=`
const float SQUARE_HALF_SIZE = 0.8;
const float TRIANGLE_HALF_EDGE = 0.9;
const float DIAMOND_HALF_WIDTH = 0.8;
const float DIAMOND_ASPECT = 1.2;        // > 1: taller than wide
const float PENTAGON_APOTHEM = 0.726542528;
const float HEXAGON_APOTHEM = 0.8;
const float STAR_OUTER_RADIUS = 0.9;
const float STAR_INNER_RATIO = 0.45;     // inner / outer radius
const float CROSS_HALF_LENGTH = 0.8;
const float CROSS_HALF_THICKNESS = 0.3;

// The stroke band takes at most this fraction of a shape's depth, so a point is never more
// than half stroke: a small point keeps a narrower band and its fill rather than losing the
// stroke, and nothing switches on or off while zooming.
const float STROKE_MAX_DEPTH = 0.5;

// Depth of a shape's deepest interior point, as a fraction of the sprite radius: how far the
// centre of the fill sits from the nearest edge (a circle's centre is a full radius in; a cross
// arm is only its half-thickness). Shape ids as in the PointShape enum.
float shapeInradius(float shape) {
  if (shape == 1.0) return SQUARE_HALF_SIZE;
  else if (shape == 2.0) return TRIANGLE_HALF_EDGE / sqrt(3.0);     // equilateral: inradius = edge / (2 sqrt 3)
  else if (shape == 3.0) return DIAMOND_HALF_WIDTH * DIAMOND_ASPECT / sqrt(DIAMOND_ASPECT * DIAMOND_ASPECT + 1.0);
  else if (shape == 4.0) return PENTAGON_APOTHEM;
  else if (shape == 5.0) return HEXAGON_APOTHEM;
  else if (shape == 6.0) return STAR_OUTER_RADIUS * STAR_INNER_RATIO;   // the inner vertices
  else if (shape == 7.0) return CROSS_HALF_THICKNESS;
  else return 1.0;                                                        // circle
}
`,Qo={name:"shapeGeometry",vs:$c,fs:$c},Ab=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

uniform highp sampler2D positionsTexture;
uniform highp sampler2D pointSize;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform findPointsInRectUniforms {
  float sizeScale;
  vec2 worldOrigin;
  vec2 screenSize;
  float ratio;
  mat4 transformationMatrix;
  vec2 rect0;
  vec2 rect1;
  float scalePointsOnZoom;
  float maxPointSize;
  float centerOnly;
} findPointsInRect;

#define sizeScale findPointsInRect.sizeScale
#define worldOrigin findPointsInRect.worldOrigin
#define screenSize findPointsInRect.screenSize
#define ratio findPointsInRect.ratio
#define transformationMatrix findPointsInRect.transformationMatrix
#define rect0 findPointsInRect.rect0
#define rect1 findPointsInRect.rect1
#define scalePointsOnZoom findPointsInRect.scalePointsOnZoom
#define maxPointSize findPointsInRect.maxPointSize
#define centerOnly findPointsInRect.centerOnly
#else
uniform float sizeScale;
uniform vec2 worldOrigin;
uniform vec2 screenSize;
uniform float ratio;
uniform mat3 transformationMatrix;
uniform vec2 rect0;
uniform vec2 rect1;
uniform float scalePointsOnZoom;
uniform float maxPointSize;
uniform float centerOnly;
#endif

out vec4 fragColor;

// Base selection diameter with the draw shader's one-device-pixel floor.
// Uses target sizes, excludes outline rings, and returns CSS pixels like rect0/rect1.
float pointSizeF(float size) {
  return max(pointSizePx(size, ratio, transformationMatrix[0][0], scalePointsOnZoom, maxPointSize), 1.0) / ratio;
}

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  // Skip absent (faded-out) points — never select a removed point. exit.G = absent.
  if (texelFetch(exitTexture, pointTexel, 0).g > 0.5) {
    fragColor = vec4(0.0);
    return;
  }

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  // World space to normalized device coordinates (worldOrigin at the screen centre)
  vec2 p = (pointPosition.rg - worldOrigin) * (2.0 / screenSize);
  #ifdef USE_UNIFORM_BUFFERS
  // Convert mat4 to mat3 for vec3 multiplication
  mat3 transformMat3 = mat3(transformationMatrix);
  vec3 final = transformMat3 * vec3(p, 1);
  #else
  vec3 final = transformationMatrix * vec3(p, 1);
  #endif

  vec4 pSize = texelFetch(pointSize, pointTexel, 0);
  float size = pSize.r * sizeScale;
  // A size of 0 draws nothing (draw-points.vert), so it is not selectable either.
  if (size <= 0.0) {
    fragColor = vec4(0.0);
    return;
  }

  vec2 screenPos = (final.xy + 1.0) * screenSize / 2.0;
  vec2 closest = clamp(screenPos, rect0, rect1);
  fragColor = vec4(0.0, 0.0, pointPosition.r, pointPosition.g);
  if (centerOnly > 0.5) {
    fragColor.r = float(all(equal(screenPos, closest)));
    return;
  }

  vec2 delta = screenPos - closest;
  float radius = 0.5 * pointSizeF(size);

  bool overlaps = pSize.g > 0.5
    ? all(lessThanEqual(abs(delta), vec2(radius * SQUARE_HALF_SIZE)))
    : dot(delta, delta) <= radius * radius;
  if (overlaps) {
    fragColor.r = 1.0;
  }
}
`,Rb=`#version 300 es
#ifdef GL_ES
precision highp float;
precision highp int;
#endif

uniform highp sampler2D positionsTexture;
uniform highp sampler2D polygonPathTexture; // Segment endpoints in XY and ZW
uniform highp sampler2D exitTexture;
uniform highp sampler2D pointSize;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform findPointsInPolygonUniforms {
  vec2 worldOrigin;
  vec2 screenSize;
  mat4 transformationMatrix;
  float polygonPathLength;
  float sizeScale;
  float ratio;
  float scalePointsOnZoom;
  float maxPointSize;
  vec2 polygonBounds0;
  vec2 polygonBounds1;
  float centerOnly;
} findPointsInPolygon;

#define worldOrigin findPointsInPolygon.worldOrigin
#define screenSize findPointsInPolygon.screenSize
#define transformationMatrix findPointsInPolygon.transformationMatrix
#define polygonPathLength int(findPointsInPolygon.polygonPathLength)
#define sizeScale findPointsInPolygon.sizeScale
#define ratio findPointsInPolygon.ratio
#define scalePointsOnZoom findPointsInPolygon.scalePointsOnZoom
#define maxPointSize findPointsInPolygon.maxPointSize
#define polygonBounds0 findPointsInPolygon.polygonBounds0
#define polygonBounds1 findPointsInPolygon.polygonBounds1
#define centerOnly findPointsInPolygon.centerOnly
#else
uniform vec2 polygonBounds0;
uniform vec2 polygonBounds1;
uniform float centerOnly;
uniform float sizeScale;
uniform float ratio;
uniform float scalePointsOnZoom;
uniform float maxPointSize;
uniform int polygonPathLength;
uniform vec2 worldOrigin;
uniform vec2 screenSize;
uniform mat3 transformationMatrix;
#endif

out vec4 fragColor;

// Separating-axis test for a segment and an axis-aligned square.
// Includes endpoints, tangency and zero-length segments.
bool segmentTouchesSquare(vec2 a, vec2 b, vec2 center, float halfSize) {
  // Work relative to the center so even a very narrow edge preserves its endpoints.
  vec2 start = a - center;
  vec2 end = b - center;
  if (any(greaterThan(min(start, end), vec2(halfSize))) ||
      any(lessThan(max(start, end), vec2(-halfSize)))) return false;
  vec2 edge = abs(b - a);
  return abs(start.x * end.y - start.y * end.x) <= halfSize * (edge.x + edge.y);
}

// Edge intersection or center containment by ray casting.
bool overlapsPolygon(vec2 point, float extent, bool square, highp sampler2D pathTexture, int pathLength) {
  bool inside = false;
  int width = textureSize(pathTexture, 0).x;
  ivec2 texel = ivec2(0);

  for (int i = 0; i < pathLength; i++) {
    
    // Advance the row-major cursor without per-edge integer division/modulo.
    vec4 segment = texelFetch(pathTexture, texel, 0);
    texel.x++;
    if (texel.x == width) {
      texel.x = 0;
      texel.y++;
    }
    vec2 pi = segment.xy;
    vec2 pj = segment.zw;
    
    // A circle touches an edge when its centre is within its radius of
    // the nearest point on that segment. Repeated vertices are valid.
    if (square) {
      if (segmentTouchesSquare(pi, pj, point, extent)) return true;
    } else {
      vec2 edge = pj - pi;
      float lengthSquared = dot(edge, edge);
      float t = lengthSquared > 0.0 ? clamp(dot(point - pi, edge) / lengthSquared, 0.0, 1.0) : 0.0;
      vec2 delta = point - (pi + t * edge);
      if (dot(delta, delta) <= extent * extent) return true;
    }

    if (((pi.y > point.y) != (pj.y > point.y)) &&
        (point.x < (pj.x - pi.x) * (point.y - pi.y) / (pj.y - pi.y) + pi.x)) {
      inside = !inside;
    }
  }
  
  return inside;
}

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  // Skip absent (faded-out) points — never select a removed point. exit.G = absent.
  if (texelFetch(exitTexture, pointTexel, 0).g > 0.5) {
    fragColor = vec4(0.0);
    return;
  }

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  // World space to normalized device coordinates (worldOrigin at the screen centre)
  vec2 p = (pointPosition.rg - worldOrigin) * (2.0 / screenSize);
  #ifdef USE_UNIFORM_BUFFERS
  // Convert mat4 to mat3 for vec3 multiplication
  mat3 transformMat3 = mat3(transformationMatrix);
  vec3 final = transformMat3 * vec3(p, 1);
  #else
  vec3 final = transformationMatrix * vec3(p, 1);
  #endif

  vec4 footprint = texelFetch(pointSize, pointTexel, 0);
  float size = footprint.r * sizeScale;
  if (size <= 0.0) {
    fragColor = vec4(0.0);
    return;
  }
  // A square with zero half-width tests whether the center lies on an edge.
  bool center = centerOnly > 0.5;
  bool square = center || footprint.g > 0.5;
  float radius = center ? 0.0
    : 0.5 * max(pointSizePx(size, ratio, transformationMatrix[0][0], scalePointsOnZoom, maxPointSize), 1.0) / ratio;
  float extent = square ? radius * SQUARE_HALF_SIZE : radius;

  // Convert to screen coordinates for polygon check
  vec2 screenPos = (final.xy + 1.0) * screenSize / 2.0;
  
  fragColor = vec4(0.0, 0.0, pointPosition.r, pointPosition.g);
  
  // Only points whose footprints reach the polygon's bounds need to scan
  // its edges. Strict comparisons preserve tangency at the bounds.
  if (any(lessThan(screenPos + extent, polygonBounds0)) ||
      any(greaterThan(screenPos - extent, polygonBounds1))) return;

  if (overlapsPolygon(screenPos, extent, square, polygonPathTexture, polygonPathLength)) {
    fragColor.r = 1.0;
  }
}
`,wb=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform drawHighlightedUniforms {
  float sourceSize;
  float targetSize;
  float imageSize;
  mat4 transformationMatrix;
  float pointsTextureSize;
  float sizeScale;
  vec2 worldOrigin;
  vec2 screenSize;
  float scalePointsOnZoom;
  float pointIndex;
  float maxPointSize;
  vec4 color;
  float universalPointOpacity;
  float greyoutOpacity;
  float isDarkenGreyout;
  vec4 backgroundColor;
  vec4 greyoutColor;
  float animatePositions;
  float transitionProgress;
  float animateSizes;
  float pointDefaultSize;
  float width;
  float pixelRatio;
} drawHighlighted;

#define width drawHighlighted.width
#else
uniform float width;
uniform float pixelRatio;
#endif

in vec2 vertexPosition;
in float pointOpacity;
in vec3 rgbColor;
flat in float ringRadiusPx;
flat in float quadHalfPx;

out vec4 fragColor;

// Ring band [sqrt(width) × R, R], R the outer radius in device px (\`width\` is the inner
// edge as a squared radius). Core at least EDGE_RAMP_PX wide, centred on the band, ramp
// centred on both edges. A ring is an interface mark: thinner than the ramp it is widened
// at full alpha, not dimmed.
void main () {
  float rPx = length(vertexPosition) * quadHalfPx;
  float innerPx = sqrt(width) * ringRadiusPx;
  float centrePx = (ringRadiusPx + innerPx) * 0.5;
  float halfCorePx = max(ringRadiusPx - innerPx, EDGE_RAMP_PX) * 0.5;
  float ring = 1.0 - smoothstep(-EDGE_RAMP_PX * 0.5, EDGE_RAMP_PX * 0.5, abs(rPx - centrePx) - halfCorePx);
  fragColor = vec4(rgbColor, ring * pointOpacity);
}`,kb=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec2 vertexCoord;

uniform highp sampler2D positionsTexture;
uniform highp sampler2D pointStatus;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform drawHighlightedUniforms {
  float sourceSize;
  float targetSize;
  float imageSize;
  mat4 transformationMatrix;
  float pointsTextureSize;
  float sizeScale;
  vec2 worldOrigin;
  vec2 screenSize;
  float scalePointsOnZoom;
  float pointIndex;
  float maxPointSize;
  vec4 color;
  float universalPointOpacity;
  float greyoutOpacity;
  float isDarkenGreyout;
  vec4 backgroundColor;
  vec4 greyoutColor;
  float animatePositions;
  float transitionProgress;
  float animateSizes;
  float pointDefaultSize;
  float width;
  float pixelRatio;
} drawHighlighted;

#define sourceSize drawHighlighted.sourceSize
#define targetSize drawHighlighted.targetSize
#define imageSize drawHighlighted.imageSize
#define pixelRatio drawHighlighted.pixelRatio
#define transformationMatrix drawHighlighted.transformationMatrix
#define pointsTextureSize drawHighlighted.pointsTextureSize
#define sizeScale drawHighlighted.sizeScale
#define worldOrigin drawHighlighted.worldOrigin
#define screenSize drawHighlighted.screenSize
#define scalePointsOnZoom drawHighlighted.scalePointsOnZoom
#define pointIndex drawHighlighted.pointIndex
#define maxPointSize drawHighlighted.maxPointSize
#define color drawHighlighted.color
#define universalPointOpacity drawHighlighted.universalPointOpacity
#define greyoutOpacity drawHighlighted.greyoutOpacity
#define isDarkenGreyout drawHighlighted.isDarkenGreyout
#define backgroundColor drawHighlighted.backgroundColor
#define greyoutColor drawHighlighted.greyoutColor
#define animatePositions drawHighlighted.animatePositions
#define transitionProgress drawHighlighted.transitionProgress
#define animateSizes drawHighlighted.animateSizes
#define pointDefaultSize drawHighlighted.pointDefaultSize
#else
uniform float sourceSize;
uniform float targetSize;
uniform float imageSize;
uniform mat3 transformationMatrix;
uniform float pointsTextureSize;
uniform float sizeScale;
uniform vec2 worldOrigin;
uniform vec2 screenSize;
uniform float scalePointsOnZoom;
uniform float pointIndex;
uniform float maxPointSize;
uniform vec4 color;
uniform float universalPointOpacity;
uniform float greyoutOpacity;
uniform float isDarkenGreyout;
uniform vec4 backgroundColor;
uniform vec4 greyoutColor;
uniform float animatePositions;
uniform float transitionProgress;
uniform float animateSizes;
uniform float pointDefaultSize;
uniform float width;
uniform float pixelRatio;
#endif
out vec2 vertexPosition;
out float pointOpacity;
out vec3 rgbColor;
// Ring outer radius and quad half-size, device px: the ring plus a full ramp per side.
flat out float ringRadiusPx;
flat out float quadHalfPx;

// The drawn size (draw-points.vert), so the ring follows it. The sizes are uniforms here.
float calculatePointSize(float pointSize) {
  return pointSizePx(pointSize, pixelRatio, transformationMatrix[0][0], scalePointsOnZoom, maxPointSize);
}

void main () {
  vertexPosition = vertexCoord;

  int pointTexSize = int(pointsTextureSize);
  int pointLinearIndex = int(pointIndex);
  // Integer % and / are undefined on a negative or zero operand, and pointIndex
  // defaults to -1 (no point highlighted). Nothing to draw in that case anyway.
  if (pointLinearIndex < 0 || pointTexSize <= 0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
  ivec2 pointTexel = ivec2(pointLinearIndex % pointTexSize, pointLinearIndex / pointTexSize);

  // Exit ramp (exit-ramp.glsl), the sprite's: drop the ring only once the point is fully
  // gone, so it stays on the body while that fades out or in.
  float exit = exitRamp(texelFetch(exitTexture, pointTexel, 0), animatePositions, transitionProgress);
  if (exit >= 1.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);

  rgbColor = color.rgb;
  pointOpacity = color.a * universalPointOpacity;
  vec4 greyoutStatus = texelFetch(pointStatus, pointTexel, 0);
  if (greyoutStatus.r > 0.0) {
    if (greyoutColor[0] != -1.0) {
      rgbColor = greyoutColor.rgb;
      pointOpacity = greyoutColor.a;
    } else {
      // If greyoutColor is not set, make color lighter or darker based on isDarkenGreyout
      float blendFactor = 0.65; // Controls how much to modify (0.0 = original, 1.0 = target color)
      
      if (isDarkenGreyout > 0.0) {
        // Darken the color
        rgbColor = mix(rgbColor, vec3(0.2), blendFactor);
      } else {
        // Lighten the color
        rgbColor = mix(rgbColor, max(backgroundColor.rgb, vec3(0.8)), blendFactor);
      }
    }

    if (greyoutOpacity != -1.0) {
      pointOpacity *= greyoutOpacity;
    }
  }

  // The sprite's footprint this frame: its size by the shared rule (exit-ramp.glsl), and
  // the image size (0 for a point without an image) when larger.
  float pointSize = transitionedSize(sourceSize, targetSize, animateSizes, transitionProgress, exit, pointDefaultSize);
  float footprint = max(calculatePointSize(pointSize * sizeScale), calculatePointSize(imageSize * sizeScale));

  // A size of 0 draws nothing (draw-points.vert culls the sprite), so it has no ring; the
  // quad below is never narrower than the ramp.
  if (footprint <= 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  // Ring radius from the drawn core, device px: a shape under a device pixel is drawn as one.
  ringRadiusPx = max(footprint, 1.0) * POINT_RING_SCALE * 0.5;
  quadHalfPx = ringRadiusPx + EDGE_RAMP_PX;
  float radius = quadHalfPx / pixelRatio / transformationMatrix[0][0];

  // Calculate point position in screen space
  vec2 a = pointPosition.xy;
  vec2 b = pointPosition.xy + vec2(0.0, radius);
  vec2 xBasis = b - a;
  vec2 yBasis = normalize(vec2(-xBasis.y, xBasis.x));
  vec2 pointPositionInScreenSpace = a + xBasis * vertexCoord.x + yBasis * radius * vertexCoord.y;

  // World space to normalized device coordinates (worldOrigin at the screen centre)
  vec2 p = (pointPositionInScreenSpace - worldOrigin) * (2.0 / screenSize);
  #ifdef USE_UNIFORM_BUFFERS
  mat3 transformMat3 = mat3(transformationMatrix);
  vec3 final = transformMat3 * vec3(p, 1);
  #else
  vec3 final = transformationMatrix * vec3(p, 1);
  #endif
  
  gl_Position = vec4(final.rg, 0, 1);
}`,Eb=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec4 rgba;

out vec4 fragColor;

void main() {
  // Circular sprite: hover is radius-based, like the rendered point shape.
  vec2 fromCenter = 2.0 * gl_PointCoord - 1.0;
  if (dot(fromCenter, fromCenter) > 1.0) discard;
  fragColor = rgba;
}
`,Ib=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

// Fills the screen-space picking buffer: every point rasterizes its sprite at
// its projected screen position, carrying [index, x, y] to the fragment shader.
// Hover detection then only reads a small window of this buffer under the
// cursor — it never has to touch the point set again until the scene changes
// (see Points.updatePickingBuffer / Graph.findHoveredItem).
//
// The two-pass highlight priority mirrors the draw order: greyed first, then
// highlighted (top-most wins), since later points overwrite earlier ones with
// the depth test off.

in vec2 pointIndices;
in float size;
in float imageSize;
in float imageIndex;

uniform highp sampler2D positionsTexture;
uniform highp sampler2D pointStatus;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform fillPickingBufferUniforms {
  float pointsTextureSize;
  float sizeScale;
  vec2 worldOrigin;
  vec2 screenSize;
  float ratio;
  float pickingPixelRatio;
  mat4 transformationMatrix;
  float scalePointsOnZoom;
  float maxPointSize;
  float skipHighlighted;
  float skipGreyed;
  float pointDefaultSize;
  float hasImages;
  float imageCount;
} fillPickingBuffer;

#define pointsTextureSize fillPickingBuffer.pointsTextureSize
#define sizeScale fillPickingBuffer.sizeScale
#define worldOrigin fillPickingBuffer.worldOrigin
#define screenSize fillPickingBuffer.screenSize
#define ratio fillPickingBuffer.ratio
#define pickingPixelRatio fillPickingBuffer.pickingPixelRatio
#define transformationMatrix fillPickingBuffer.transformationMatrix
#define scalePointsOnZoom fillPickingBuffer.scalePointsOnZoom
#define maxPointSize fillPickingBuffer.maxPointSize
#define skipHighlighted fillPickingBuffer.skipHighlighted
#define skipGreyed fillPickingBuffer.skipGreyed
#define pointDefaultSize fillPickingBuffer.pointDefaultSize
#define hasImages fillPickingBuffer.hasImages
#define imageCount fillPickingBuffer.imageCount
#else
uniform float pointsTextureSize;
uniform float sizeScale;
uniform vec2 worldOrigin;
uniform vec2 screenSize;
uniform float ratio;
uniform float pickingPixelRatio;
uniform mat3 transformationMatrix;
uniform float scalePointsOnZoom;
uniform float maxPointSize;
uniform float skipHighlighted;
uniform float skipGreyed;
uniform float pointDefaultSize;
uniform float hasImages;
uniform float imageCount;
#endif

out vec4 rgba;

// Keep tiny points pickable: below this sprite footprint (in picking-buffer
// pixels) a point could fall between the buffer's texels.
const float minPickingSize = 2.0;

// The drawn size (draw-points.vert), so the pickable footprint is the rendered point.
float calculatePointSize(float size, float pxPerUnit) {
  return pointSizePx(size, ratio, pxPerUnit, scalePointsOnZoom, maxPointSize);
}

void main() {
  // Fully clipped: a skipped point must not rasterize anywhere in the buffer.
  rgba = vec4(-1.0);
  gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  gl_PointSize = 1.0;

  ivec2 pointTexel = ivec2(pointIndices);

  // Skip absent (faded-out) points so hover never lands on a removed one. Their
  // size/position may still look hittable mid-fade (only alpha faded), so the exit
  // status is the reliable signal. exit.G = current absence.
  vec4 exitStatus = texelFetch(exitTexture, pointTexel, 0);
  if (exitStatus.g > 0.5) return;

  vec4 greyoutStatus = texelFetch(pointStatus, pointTexel, 0);
  float isHighlighted = (greyoutStatus.r == 0.0) ? 1.0 : 0.0;

  if (skipHighlighted > 0.0 && isHighlighted > 0.0) return;
  if (skipGreyed > 0.0 && isHighlighted <= 0.0) return;

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vec2 point = pointPosition.rg;

  // World space to normalized device coordinates (worldOrigin at the screen centre)
  vec2 normalizedPosition = (point - worldOrigin) * (2.0 / screenSize);

  #ifdef USE_UNIFORM_BUFFERS
  mat3 transformMat3 = mat3(transformationMatrix);
  vec3 finalPosition = transformMat3 * vec3(normalizedPosition, 1);
  #else
  vec3 finalPosition = transformationMatrix * vec3(normalizedPosition, 1);
  #endif
  float pxPerUnit = transformationMatrix[0][0];
  vec2 ndc = finalPosition.xy;

  // Resolve a NaN size at read time. The absent-point guard above already returned,
  // so a NaN here means "use the config default".
  float resolvedSize = isnan(size) ? pointDefaultSize : size;

  // Same footprint as draw-points.vert: the image size counts only for a point
  // that draws an image.
  bool hasImage = hasImages > 0.0 && imageIndex >= 0.0 && imageIndex < imageCount;
  float shapeSizeValue = calculatePointSize(resolvedSize * sizeScale, pxPerUnit);
  float imageSizeValue = hasImage ? calculatePointSize(imageSize * sizeScale, pxPerUnit) : 0.0;
  // A size of 0 draws nothing (draw-points.vert), so it is not hoverable either.
  if (max(shapeSizeValue, imageSizeValue) <= 0.0) return;

  // Device px → CSS px → picking-buffer px (the buffer is smaller than the screen)
  float spriteSize = max(shapeSizeValue, imageSizeValue) / ratio * pickingPixelRatio;

  float index = pointIndices.g * pointsTextureSize + pointIndices.r;
  rgba = vec4(index, pointPosition.rg, 0.0);
  gl_PointSize = max(spriteSize, minPickingSize);
  // 2D: later points overwrite earlier ones (depth test off), matching draw order.
  gl_Position = vec4(ndc, 0.0, 1.0);
}
`,Xc=`// A point's size in device pixels: the size (CSS px) by the pixel ratio and the zoom — 1:1 with
// scalePointsOnZoom, otherwise held near constant — capped at the hardware sprite limit.
// pxPerUnit is the zoom scale. Module code precedes each shader's own uniforms, so they come in
// as parameters.
float pointSizePx(float size, float ratio, float pxPerUnit, float scalePointsOnZoom, float maxPointSize) {
  float zoom = scalePointsOnZoom > 0.0 ? pxPerUnit : min(5.0, max(1.0, pxPerUnit * 0.01));
  return min(size * ratio * zoom, maxPointSize * ratio);
}
`,Li={name:"pointSize",vs:Xc,fs:Xc},Db=`// Shared by draw-points.vert and draw-highlighted.vert, so the sprite and its hover/focus ring
// fade and mix sizes by one rule. Module code precedes each shader's own uniforms, so they come
// in as parameters; EXIT_DEFAULT_SIZE is a #define injected from variables.ts.

// How gone a point is, 0 = present, 1 = gone, from its exit-texture texel (R = previous absence,
// G = current absence). During a position transition the enter/exit fade blends R→G; otherwise
// the settled G, so an unrelated color or size transition cannot replay the fade.
float exitRamp(vec4 exitStatus, float animatePositions, float transitionProgress) {
  return animatePositions > 0.0 ? mix(exitStatus.r, exitStatus.g, transitionProgress) : exitStatus.g;
}

// A NaN size means "use the default": the config default blended toward the exit default along
// the ramp, so a default-sized point grows in and shrinks out with its fade. Explicit values
// pass through.
float resolveSize(float size, float exit, float pointDefaultSize) {
  return isnan(size) ? mix(pointDefaultSize, EXIT_DEFAULT_SIZE, exit) : size;
}

// The point's size this frame: the source→target mix by progress during a size transition,
// else the target, each resolved along the exit ramp.
float transitionedSize(float sourceSize, float targetSize, float animateSizes, float transitionProgress, float exit, float pointDefaultSize) {
  return animateSizes > 0.0
    ? mix(resolveSize(sourceSize, exit, pointDefaultSize), resolveSize(targetSize, exit, pointDefaultSize), transitionProgress)
    : resolveSize(targetSize, exit, pointDefaultSize);
}
`,Yc={name:"exitRamp",vs:Db},Fb=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec4 rgba;

out vec4 fragColor;

void main() {
  fragColor = rgba;
}`,Nb=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec2 pointIndices;

uniform highp sampler2D positionsTexture;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform fillSampledPointsUniforms {
  float pointsTextureSize;
  mat4 transformationMatrix;
  vec2 worldOrigin;
  vec2 screenSize;
} fillSampledPoints;

#define pointsTextureSize fillSampledPoints.pointsTextureSize
#define transformationMatrix fillSampledPoints.transformationMatrix
#define worldOrigin fillSampledPoints.worldOrigin
#define screenSize fillSampledPoints.screenSize
#else
uniform float pointsTextureSize;
uniform vec2 worldOrigin;
uniform vec2 screenSize;
uniform mat3 transformationMatrix;
#endif

out vec4 rgba;

void main() {
  ivec2 pointTexel = ivec2(pointIndices);

  // Keep absent (faded-out) points out of the sample. exit.G = current absence.
  if (texelFetch(exitTexture, pointTexel, 0).g > 0.5) {
    rgba = vec4(0.0);
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  // World space to normalized device coordinates (worldOrigin at the screen centre)
  vec2 p = (pointPosition.rg - worldOrigin) * (2.0 / screenSize);
  #ifdef USE_UNIFORM_BUFFERS
  // Convert mat4 to mat3 for vec3 multiplication
  mat3 transformMat3 = mat3(transformationMatrix);
  vec3 final = transformMat3 * vec3(p, 1);
  #else
  vec3 final = transformationMatrix * vec3(p, 1);
  #endif

  vec2 pointScreenPosition = (final.xy + 1.0) * screenSize / 2.0;
  float index = pointIndices.g * pointsTextureSize + pointIndices.r;
  rgba = vec4(index, 1.0, pointPosition.xy);
  float i = (pointScreenPosition.x + 0.5) / screenSize.x;
  float j = (pointScreenPosition.y + 0.5) / screenSize.y;
  gl_Position = vec4(2.0 * vec2(i, j) - 1.0, 0.0, 1.0);

  gl_PointSize = 1.0;
}`,Mb=`#version 300 es
#ifdef GL_ES
precision highp float;
// isFiniteVector reads the exponent bits of a 32-bit float.
precision highp int;
#endif

uniform highp sampler2D positionsTexture;
uniform highp sampler2D velocity;
uniform highp sampler2D pinnedStatusTexture;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform updatePositionUniforms {
  float friction;
  float maxStep;
} updatePosition;

#define friction updatePosition.friction
#define maxStep updatePosition.maxStep
#else
uniform float friction;
uniform float maxStep;
#endif

out vec4 fragColor;

// Neither component is NaN or an infinity. Read from the exponent bits, as the
// data bounds do (reduce-bounds-buckets.frag): ANGLE's Metal backend compiles
// with fast math, which may assume no NaNs and fold a comparison-based test
// away. Only ever applied to a value loaded from a texture, which a compiler
// cannot assume to be finite.
bool isFiniteVector(vec2 v) {
  uvec2 exponent = floatBitsToUint(v) & 0x7f800000u;
  return all(notEqual(exponent, uvec2(0x7f800000u)));
}

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vec4 pointVelocity = texelFetch(velocity, pointTexel, 0);

  // Check if point is pinned
  // pinnedStatusTexture has the same size and layout as positionsTexture
  // Each pixel corresponds to a point: red channel > 0.5 means the point is pinned
  vec4 pinnedStatus = texelFetch(pinnedStatusTexture, pointTexel, 0);
  
  // If pinned, don't update position
  if (pinnedStatus.r > 0.5) {
    fragColor = pointPosition;
    return;
  }

  // If absent (current absence = exit.G), leave it untouched — don't integrate
  // it (a NaN position plus a step is still NaN, and the point must keep it).
  vec4 exitStatus = texelFetch(exitTexture, pointTexel, 0);
  if (exitStatus.g > 0.5) {
    fragColor = pointPosition;
    return;
  }

  // Positions are not bounded: a layout grows as far as its forces take it, and
  // \`spaceSize\` only places the world origin. What is bounded is one sub-step.
  //
  // A non-finite velocity is dropped — the point does not move this sub-step.
  // There is no direction in a NaN or an infinity to keep, and integrating one
  // would leave the position non-finite for good, and with it, through the
  // many-body and collision sums, every other point's forces. This, not the
  // length bound below, is what guards against a diverged force: positions
  // start finite (an infinite input coordinate is placed on the space's edge
  // when it is uploaded) and a finite step keeps them finite.
  if (!isFiniteVector(pointVelocity.rg)) {
    fragColor = pointPosition;
    return;
  }

  // A step longer than maxStep is shortened to maxStep, keeping its direction.
  // maxStep is the width of the space: the per-axis ceiling the position clamp
  // this replaces implied, since neither coordinate of a point inside the space
  // could move further than that in one sub-step (a diagonal step of that size
  // is √2 longer and is shortened here; no settling layout takes one). It is
  // not a stability bound — a 4096-unit step contains nothing — only a ceiling
  // on how far one runaway sub-step throws a point.
  //
  // The step is velocity × friction (at most 1). Its length is never more than
  // √2 times its largest component, so only a step whose largest component
  // exceeds half of maxStep can be too long, and only those take the length —
  // off a direction scaled to that component, so it cannot overflow however
  // large a finite velocity is. The step itself is formed only on the common
  // path below, exactly as it always was, so a step whose largest component is
  // at most half of maxStep — every step of a settling layout — moves a point by
  // the same bits as before. A step past that half that still fits the bound
  // takes the same path, but a compiler may then fuse its friction and position
  // update into one rounding (ANGLE's Metal backend does): a last-bit
  // difference, and only on steps of thousands of units.
  float largestVelocity = max(abs(pointVelocity.r), abs(pointVelocity.g));
  float largest = largestVelocity * abs(friction);
  if (largest > 0.5 * maxStep) {
    // Brought below 1e30 before dividing by its largest component: under fast
    // math a division by a value past 2^126 can go through its reciprocal, a
    // denormal, flushed to zero — and the direction with it.
    vec2 scaled = largestVelocity > 1.0e30 ? pointVelocity.rg * 1.0e-30 : pointVelocity.rg;
    vec2 direction = scaled / max(abs(scaled.x), abs(scaled.y)) * sign(friction);
    float directionLength = length(direction); // 1 … √2
    if (largest > maxStep / directionLength) {
      pointPosition.rg += direction * (maxStep / directionLength);
      fragColor = pointPosition;
      return;
    }
  }

  // Friction
  pointVelocity.rg *= friction;

  pointPosition.rg += pointVelocity.rg;

  fragColor = pointPosition;
}
`,Ob=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

uniform highp sampler2D sourceTexture;
uniform highp sampler2D targetTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform interpolatePositionUniforms {
  float progress;
} interpolatePosition;

#define progress interpolatePosition.progress
#else
uniform float progress;
#endif

out vec4 fragColor;

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 source = texelFetch(sourceTexture, pointTexel, 0);
  vec4 target = texelFetch(targetTexture, pointTexel, 0);
  // NaN means absent (ingest normalizes half-NaN to full-NaN, so checking one
  // channel suffices). Hold the real side so the point stays put while it fades,
  // never interpolating to/from NaN:
  //   · exiting  (target NaN): freeze at source.
  //   · entering (source NaN): appear at target (no slide in from NaN).
  vec2 src = isnan(source.r) ? target.rg : source.rg;
  vec2 tgt = isnan(target.r) ? src : target.rg;
  vec2 position = mix(src, tgt, progress);
  fragColor = vec4(position, source.b, 1.0);
}
`,Bb=`#version 300 es
#ifdef GL_ES
precision highp float;
// Fragment shaders default int to mediump, guaranteed only to 32767 —
// point indices go far higher.
precision highp int;
#endif

uniform highp sampler2D positionsTexture;
uniform highp sampler2D trackedIndices;

out vec4 fragColor;

void main() {
  ivec2 trackedTexel = ivec2(gl_FragCoord.xy);

  // The table holds raw point indices (-1 = unused slot). The texel is derived
  // here, from the width the positions texture has right now — the grid relayouts
  // when the point count changes, so a texel computed at bake time would keep
  // addressing the old layout. textureSize() is valid here because this shader
  // samples positionsTexture itself.
  float index = texelFetch(trackedIndices, trackedTexel, 0).r;
  if (index < 0.0) discard;

  int i = int(index);
  int w = textureSize(positionsTexture, 0).x;
  // An index past the point count fetches out of range and yields zeros; the
  // CPU readback owns range validation and drops such entries.
  vec4 pointPosition = texelFetch(positionsTexture, ivec2(i % w, i / w), 0);

  fragColor = vec4(pointPosition.rg, 1.0, 1.0);
}
`,Ub=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

uniform highp sampler2D positionsTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform dragPointUniforms {
  vec2 mousePos;
  float index;
} dragPoint;

#define mousePos dragPoint.mousePos
#define index dragPoint.index
#else
uniform vec2 mousePos;
uniform float index;
#endif

out vec4 fragColor;

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);

  // Check if a point is being dragged
  if (index >= 0.0 && index == pointPosition.b) {
    pointPosition.rg = mousePos.rg;
  }

  fragColor = pointPosition;
}`;function zb(t,e=16384){if(!(t!=null&&t.length))return null;let i=0;for(const c of t){const d=Math.max(c.width,c.height);d>i&&(i=d)}if(i===0)return console.warn("Invalid image dimensions: all images have zero width or height"),null;const n=i,r=Math.ceil(Math.sqrt(t.length));let o=r*i,s=1;o>e&&(s=e/o,i=Math.max(1,Math.floor(i*s)),o=Math.max(1,Math.floor(o*s)),console.warn(`🖼️  Atlas scaling required: Original size ${(n*r).toLocaleString()}px exceeds WebGL limit ${e.toLocaleString()}px. Scaling down to ${o.toLocaleString()}px (${Math.round(s*100)}% of original quality)`));const a=new Uint8Array(o*o*4).fill(0),l=new Float32Array(r*r*4).fill(-1);for(const[c,d]of t.entries()){const u=d.width,h=d.height;if(u===0||h===0)continue;const p=Math.min(1,i/Math.max(u,h)),g=Math.floor(u*p),y=Math.floor(h*p),P=Math.floor(c/r),b=c%r*i,k=P*i;l[c*4]=b/o,l[c*4+1]=k/o,l[c*4+2]=(b+g)/o,l[c*4+3]=(k+y)/o;for(let I=0;I<y;I++)for(let x=0;x<g;x++){const T=Math.floor(x*(u/g)),R=(Math.floor(I*(h/y))*u+T)*4,w=((k+I)*o+(b+x))*4;a[w]=d.data[R]??0,a[w+1]=d.data[R+1]??0,a[w+2]=d.data[R+2]??0,a[w+3]=d.data[R+3]??255}}return{atlasData:a,atlasSize:o,atlasCoords:l,atlasCoordsSize:r}}function Tr(t,e){return t===1/0?e:t===-1/0?0:t}function Lb(t,e,i,n){const r=new Float32Array(e*e*4);if(!t)return r;for(let o=0;o<i;++o){const s=Ue(t,o);r[o*4+0]=s?NaN:Tr(t[o*2+0],n),r[o*4+1]=s?NaN:Tr(t[o*2+1],n),r[o*4+2]=o}return r}function Wb(t,e,i,n,r){const o=new Float32Array(r*r*4);for(let s=0;s<i;s+=1)o[s*4+0]=t[s*4+0],o[s*4+1]=t[s*4+1],o[s*4+2]=s;for(let s=i;s<n;s+=1)o[s*4+0]=e[s*4+0],o[s*4+1]=e[s*4+1],o[s*4+2]=s;return o}const nh={blend:!0,blendColorOperation:"add",blendColorSrcFactor:"src-alpha",blendColorDstFactor:"one-minus-src-alpha",blendAlphaOperation:"add",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one-minus-src-alpha"},Kc={...G,...nh},Vb={...G,blend:!1,depthWriteEnabled:!0,depthCompare:"less"},Hb={...G,...nh,depthCompare:"less"},jc={EXIT_DEFAULT_SIZE:oi(ca),EXIT_DEFAULT_COLOR_CHANNEL:oi(Hr),EDGE_RAMP_PX:oi(da),POINT_RING_SCALE:oi(ju)};function qc(t){return Number.isFinite(t)?t:Re.simulationFriction}class $b extends ct{constructor(){super(...arguments),this.isPickingBufferStale=!0,this.imageCount=0,this.positionVersion=0,this.pointListVersion=0,this.stepVersion=0,this.areClusterCentroidsUpToDate=!1,this.hasAnyAbsentPoint=!1,this.pointListCount=0,this.trackers=new Set,this.isSampledReadbackWanted=!1,this.sampledOrderVersion=0,this.isSizeTextureStale=!0,this.polygonPathLength=0,this.polygonBounds0=[0,0],this.polygonBounds1=[0,0],this.isOcclusionCullingActive=!1,this.transitionProgress=1,this.shouldAnimatePointColors=!1,this.shouldAnimatePointSizes=!1,this.shouldAnimateStrokeColors=!1,this.shouldAnimateStrokeWidths=!1,this.isStrokeCompiled=!1,this.isRingColorCompiled=!1,this.shouldAnimatePointPositions=!1}get hasPendingPickReadback(){var e;return((e=this.pickingReadback)==null?void 0:e.inFlight)??!1}get hasPendingTrackedReadback(){for(const e of this.trackers)if(e.hasPendingReadback)return!0;return!1}get hasPendingSampledReadback(){var e;return this.isSampledReadbackWanted||(((e=this.sampledReadback)==null?void 0:e.inFlight)??!1)}get isReadbackPending(){var e,i;if((e=this.pickingReadback)!=null&&e.isPending||(i=this.sampledReadback)!=null&&i.isPending)return!0;for(const n of this.trackers)if(n.isReadbackPending)return!0;return!1}get isStrokeWanted(){return this.data.hasPointStroke}get isStrokeVariantWanted(){var e,i;const n=((e=this.transition)==null?void 0:e.isActiveFor(te.PointStrokeWidths))===!0||((i=this.transition)==null?void 0:i.isActiveFor(te.PointStrokeColors))===!0;return this.isStrokeWanted||this.isStrokeCompiled&&n}cancelPendingReadbacks(){var e;this.discardPendingPick(),(e=this.sampledReadback)==null||e.cancel(),this.isSampledReadbackWanted=!1;for(const i of this.trackers)i.cancelReadback()}updatePositions(){var e,i;this.resetSampledReadback();const{device:n,store:r,data:o,config:{rescalePositions:s,enableSimulation:a}}=this,{pointsTextureSize:l}=r;if(!l||!o.pointPositions||o.pointsNumber===void 0)return this.releaseStatusState(),this.pointListCount!==0&&(this.pointListCount=0,this.pointListVersion++),!1;let c=s;s===void 0&&!a&&(c=!0),this.shouldSkipRescale&&(c=!1),c?this.rescaleInitialNodePositions():this.shouldSkipRescale||(this.scaleX=void 0,this.scaleY=void 0),this.shouldSkipRescale=void 0;const d=o.sourcePointsNumber,u=o.targetPointsNumber,h=d===u,p=((e=this.transition)==null?void 0:e.isPendingFor(te.Positions))===!0&&(((i=this.transition)==null?void 0:i.duration)??this.config.transitionDuration)>0&&!!this.currentPositionTexture,g=Lb(o.pointPositions,l,u,r.infiniteInputEdge);let y;if(p&&(this.createTransitionResources(),this.sourcePositionTexture&&this.targetPositionTexture)){if(h){const k=this.currentPositionTexture;if(k&&!k.destroyed){const I=this.device.createCommandEncoder();I.copyTextureToTexture({sourceTexture:k,destinationTexture:this.sourcePositionTexture,width:l,height:l}),this.device.submit(I.finish())}}else if(this.currentPositionFbo){const k=ze(n,this.currentPositionFbo);y=Wb(k,g,Math.min(d,u),u,l),this.writePositionTexture(this.sourcePositionTexture,y,l)}else this.writePositionTexture(this.sourcePositionTexture,g,l);this.writePositionTexture(this.targetPositionTexture,g,l)}this.ensurePositionTextures(l),p?y&&(this.writePositionTexture(this.currentPositionTexture,y,l),this.writePositionTexture(this.previousPositionTexture,y,l)):(this.writePositionTexture(this.currentPositionTexture,g,l),this.writePositionTexture(this.previousPositionTexture,g,l)),this.areClusterCentroidsUpToDate=!1,this.markPositionsChanged(),!this.searchTexture||this.searchTexture.width!==l||this.searchTexture.height!==l?(this.searchTexture&&!this.searchTexture.destroyed&&this.searchTexture.destroy(),this.searchFbo&&!this.searchFbo.destroyed&&this.searchFbo.destroy(),this.searchTexture=n.createTexture({width:l,height:l,format:"rgba32float"}),this.searchTexture.copyImageData({data:g,bytesPerRow:q("rgba32float",l),mipLevel:0,x:0,y:0}),this.searchFbo=n.createFramebuffer({width:l,height:l,colorAttachments:[this.searchTexture]})):this.searchTexture.copyImageData({data:g,bytesPerRow:q("rgba32float",l),mipLevel:0,x:0,y:0}),this.isPickingBufferStale=!0,this.discardPendingPick();const P=un(r.pointsTextureSize),b=P.byteLength;return!this.drawPointIndices||this.drawPointIndices.byteLength!==b?(this.drawPointIndices&&!this.drawPointIndices.destroyed&&this.drawPointIndices.destroy(),this.drawPointIndices=n.createBuffer({data:P,usage:U.VERTEX|U.COPY_DST})):this.drawPointIndices.write(P),this.drawCommand&&this.drawCommand.setAttributes({pointIndices:this.drawPointIndices}),this.drawCoreCommand&&this.drawCoreCommand.setAttributes({pointIndices:this.drawPointIndices}),this.updateRenderOrder(),!this.hoveredPointIndices||this.hoveredPointIndices.byteLength!==b?(this.hoveredPointIndices&&!this.hoveredPointIndices.destroyed&&this.hoveredPointIndices.destroy(),this.hoveredPointIndices=n.createBuffer({data:P,usage:U.VERTEX|U.COPY_DST})):this.hoveredPointIndices.write(P),!this.sampledPointIndices||this.sampledPointIndices.byteLength!==b?(this.sampledPointIndices&&!this.sampledPointIndices.destroyed&&this.sampledPointIndices.destroy(),this.sampledPointIndices=n.createBuffer({data:P,usage:U.VERTEX|U.COPY_DST})):this.sampledPointIndices.write(P),this.fillSampledPointsFboCommand&&this.fillSampledPointsFboCommand.setAttributes({pointIndices:this.sampledPointIndices}),this.updatePointStatus(),this.updatePinnedStatus(),this.updateExit(),this.updateSampledPointsGrid(),p||this.gatherTrackers(),p}initPrograms(){var e,i,n;const{device:r,config:o,store:s,data:a}=this;(!this.imageAtlasCoordsTexture||!this.imageAtlasTexture)&&this.createAtlas(),this.targetColorBuffer||this.updateColor(),this.targetSizeBuffer||this.updateSize(),this.targetStrokeColorBuffer||this.updateStrokeColor(),this.targetStrokeWidthBuffer||this.updateStrokeWidth(),this.shapeBuffer||this.updateShape(),this.imageIndicesBuffer||this.updateImageIndices(),this.imageSizesBuffer||this.updateImageSizes(),this.renderRankBuffer||this.updateRenderOrder(),this.pointStatusTexture||this.updatePointStatus(),o.enableSimulation&&this.ensureUpdatePositionProgram(),this.dragPointVertexCoordBuffer||(this.dragPointVertexCoordBuffer=r.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.dragPointUniformStore||(this.dragPointUniformStore=new ee(r,{dragPointUniforms:{uniformTypes:{mousePos:"vec2<f32>",index:"f32"},defaultUniforms:{mousePos:ie(s.mousePosition,[0,0]),index:((e=s.hoveredPoint)==null?void 0:e.index)??-1}}})),this.dragPointCommand||(this.dragPointCommand=new Z(r,{fs:Ub,vs:_e,topology:"triangle-strip",vertexCount:4,attributes:{vertexCoord:this.dragPointVertexCoordBuffer},bufferLayout:[{name:"vertexCoord",format:"float32x2"}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{dragPointUniforms:this.dragPointUniformStore.getManagedUniformBuffer("dragPointUniforms")},parameters:G})),this.drawUniformStore||(this.drawUniformStore=new ee(r,{drawVertexUniforms:{uniformTypes:{ratio:"f32",transformationMatrix:"mat4x4<f32>",pointsTextureSize:"f32",sizeScale:"f32",worldOrigin:"vec2<f32>",screenSize:"vec2<f32>",greyoutColor:"vec4<f32>",backgroundColor:"vec4<f32>",scalePointsOnZoom:"f32",maxPointSize:"f32",isDarkenGreyout:"f32",skipHighlighted:"f32",skipGreyed:"f32",hasImages:"f32",imageCount:"f32",imageAtlasCoordsTextureSize:"f32",transitionProgress:"f32",animateColors:"f32",animateSizes:"f32",animatePositions:"f32",pointDefaultColor:"vec4<f32>",pointDefaultSize:"f32",pointsNumber:"f32",strokeContrast:"f32",strokeDefaultShade:"f32",strokeDefaultWidth:"f32",strokeDefaultColor:"vec4<f32>",animateStrokeColors:"f32",animateStrokeWidths:"f32",ringDefaultColor:"vec4<f32>",ringDefaultShade:"f32",ringContrast:"f32"},defaultUniforms:{ratio:o.pixelRatio,transformationMatrix:(()=>{const l=s.transform??[1,0,0,0,1,0,0,0,1];return[l[0],l[1],l[2],0,l[3],l[4],l[5],0,l[6],l[7],l[8],0,0,0,0,1]})(),pointsTextureSize:s.pointsTextureSize??0,sizeScale:o.pointSizeScale,worldOrigin:s.worldOrigin,screenSize:ie(s.screenSize,[0,0]),greyoutColor:pe(s.greyoutPointColor,[0,0,0,1]),backgroundColor:pe(s.backgroundColor,[0,0,0,1]),scalePointsOnZoom:o.scalePointsOnZoom?1:0,maxPointSize:s.maxPointSize,isDarkenGreyout:s.isDarkenGreyout??!1?1:0,skipHighlighted:0,skipGreyed:0,hasImages:this.imageCount>0?1:0,imageCount:this.imageCount,imageAtlasCoordsTextureSize:this.imageAtlasCoordsTextureSize??0,transitionProgress:1,animateColors:0,animateSizes:0,animatePositions:0,pointDefaultColor:pe(We(o.pointDefaultColor),[0,0,0,1]),pointDefaultSize:o.pointDefaultSize,pointsNumber:a.pointsNumber??0,...this.getStrokeUniforms(),...this.getRingUniforms(),animateStrokeColors:0,animateStrokeWidths:0}},drawFragmentUniforms:{uniformTypes:{greyoutOpacity:"f32",pointOpacity:"f32",isDarkenGreyout:"f32",backgroundColor:"vec4<f32>",outlineWidth:"f32",renderMode:"f32",pickingAlpha:"f32",pickingIndexOffset:"f32"},defaultUniforms:{pickingAlpha:1,pickingIndexOffset:0,greyoutOpacity:o.pointGreyoutOpacity??-1,pointOpacity:o.pointOpacity,isDarkenGreyout:s.isDarkenGreyout??!1?1:0,backgroundColor:pe(s.backgroundColor,[0,0,0,1]),outlineWidth:.9,renderMode:0}}})),this.drawCommand||(this.isStrokeCompiled=this.isStrokeVariantWanted,this.isRingColorCompiled=!!this.ringColorBuffer),this.drawCommand||(this.drawCommand=new Z(r,{fs:Zo,vs:Go,modules:this.getDrawCommandModules(),topology:"point-list",vertexCount:a.pointsNumber??0,indexBuffer:this.pointRenderOrderBuffer??null,attributes:this.getDrawCommandAttributes(),bufferLayout:this.getDrawCommandBufferLayout(),defines:this.getDrawCommandDefines(),bindings:{drawVertexUniforms:this.drawUniformStore.getManagedUniformBuffer("drawVertexUniforms"),drawFragmentUniforms:this.drawUniformStore.getManagedUniformBuffer("drawFragmentUniforms")},parameters:Kc})),this.drawCoreCommand||(this.drawCoreCommand=new Z(r,{fs:Zo,vs:Go,modules:this.getDrawCommandModules(),topology:"point-list",vertexCount:a.pointsNumber??0,indexBuffer:this.reversedPointIndexBuffer??null,attributes:this.getDrawCommandAttributes(),bufferLayout:this.getDrawCommandBufferLayout(),defines:this.getDrawCommandDefines(),bindings:{drawVertexUniforms:this.drawUniformStore.getManagedUniformBuffer("drawVertexUniforms"),drawFragmentUniforms:this.drawUniformStore.getManagedUniformBuffer("drawFragmentUniforms")},parameters:Vb})),this.findPointsInRectVertexCoordBuffer||(this.findPointsInRectVertexCoordBuffer=r.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.findPointsInRectUniformStore||(this.findPointsInRectUniformStore=new ee(r,{findPointsInRectUniforms:{uniformTypes:{sizeScale:"f32",worldOrigin:"vec2<f32>",screenSize:"vec2<f32>",ratio:"f32",transformationMatrix:"mat4x4<f32>",rect0:"vec2<f32>",rect1:"vec2<f32>",scalePointsOnZoom:"f32",maxPointSize:"f32",centerOnly:"f32"},defaultUniforms:{sizeScale:o.pointSizeScale,worldOrigin:s.worldOrigin,screenSize:ie(s.screenSize,[0,0]),ratio:o.pixelRatio,transformationMatrix:s.transformationMatrix4x4,rect0:ie((i=s.searchArea)==null?void 0:i[0],[0,0]),rect1:ie((n=s.searchArea)==null?void 0:n[1],[0,0]),scalePointsOnZoom:o.scalePointsOnZoom?1:0,maxPointSize:s.maxPointSize,centerOnly:o.pointSelectionMode==="center"?1:0}}})),this.findPointsInRectCommand||(this.findPointsInRectCommand=new Z(r,{fs:Ab,vs:_e,modules:[Li,Qo],topology:"triangle-strip",vertexCount:4,attributes:{vertexCoord:this.findPointsInRectVertexCoordBuffer},bufferLayout:[{name:"vertexCoord",format:"float32x2"}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{findPointsInRectUniforms:this.findPointsInRectUniformStore.getManagedUniformBuffer("findPointsInRectUniforms")},parameters:G})),this.findPointsInPolygonVertexCoordBuffer||(this.findPointsInPolygonVertexCoordBuffer=r.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.findPointsInPolygonUniformStore||(this.findPointsInPolygonUniformStore=new ee(r,{findPointsInPolygonUniforms:{uniformTypes:{worldOrigin:"vec2<f32>",screenSize:"vec2<f32>",transformationMatrix:"mat4x4<f32>",polygonPathLength:"f32",sizeScale:"f32",ratio:"f32",scalePointsOnZoom:"f32",maxPointSize:"f32",polygonBounds0:"vec2<f32>",polygonBounds1:"vec2<f32>",centerOnly:"f32"},defaultUniforms:{worldOrigin:s.worldOrigin,screenSize:ie(s.screenSize,[0,0]),transformationMatrix:s.transformationMatrix4x4,polygonPathLength:this.polygonPathLength,sizeScale:o.pointSizeScale,ratio:o.pixelRatio,scalePointsOnZoom:o.scalePointsOnZoom?1:0,maxPointSize:s.maxPointSize,polygonBounds0:this.polygonBounds0,polygonBounds1:this.polygonBounds1,centerOnly:o.pointSelectionMode==="center"?1:0}}})),this.findPointsInPolygonCommand||(this.findPointsInPolygonCommand=new Z(r,{fs:Rb,vs:_e,modules:[Li,Qo],topology:"triangle-strip",vertexCount:4,attributes:{vertexCoord:this.findPointsInPolygonVertexCoordBuffer},bufferLayout:[{name:"vertexCoord",format:"float32x2"}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{findPointsInPolygonUniforms:this.findPointsInPolygonUniformStore.getManagedUniformBuffer("findPointsInPolygonUniforms")},parameters:G})),this.fillPickingBufferUniformStore||(this.fillPickingBufferUniformStore=new ee(r,{fillPickingBufferUniforms:{uniformTypes:{pointsTextureSize:"f32",sizeScale:"f32",worldOrigin:"vec2<f32>",screenSize:"vec2<f32>",ratio:"f32",pickingPixelRatio:"f32",transformationMatrix:"mat4x4<f32>",scalePointsOnZoom:"f32",maxPointSize:"f32",skipHighlighted:"f32",skipGreyed:"f32",pointDefaultSize:"f32",hasImages:"f32",imageCount:"f32"},defaultUniforms:{pointsTextureSize:s.pointsTextureSize??0,sizeScale:o.pointSizeScale,worldOrigin:s.worldOrigin,screenSize:ie(s.screenSize,[0,0]),ratio:o.pixelRatio,pickingPixelRatio:ks,transformationMatrix:s.transformationMatrix4x4,scalePointsOnZoom:o.scalePointsOnZoom?1:0,maxPointSize:s.maxPointSize,skipHighlighted:0,skipGreyed:0,pointDefaultSize:o.pointDefaultSize,hasImages:0,imageCount:0}}})),this.fillPickingBufferCommand||(this.fillPickingBufferCommand=new Z(r,{fs:Eb,vs:Ib,modules:[Li],topology:"point-list",vertexCount:a.pointsNumber??0,indexBuffer:this.pointRenderOrderBuffer??null,attributes:{...this.hoveredPointIndices&&{pointIndices:this.hoveredPointIndices},...this.targetSizeBuffer&&{size:this.targetSizeBuffer},...this.imageSizesBuffer&&{imageSize:this.imageSizesBuffer},...this.imageIndicesBuffer&&{imageIndex:this.imageIndicesBuffer}},bufferLayout:[{name:"pointIndices",format:"float32x2"},{name:"size",format:"float32"},{name:"imageSize",format:"float32"},{name:"imageIndex",format:"float32"}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{fillPickingBufferUniforms:this.fillPickingBufferUniformStore.getManagedUniformBuffer("fillPickingBufferUniforms")},parameters:G})),this.fillSampledPointsUniformStore||(this.fillSampledPointsUniformStore=new ee(r,{fillSampledPointsUniforms:{uniformTypes:{pointsTextureSize:"f32",transformationMatrix:"mat4x4<f32>",worldOrigin:"vec2<f32>",screenSize:"vec2<f32>"},defaultUniforms:{pointsTextureSize:s.pointsTextureSize??0,transformationMatrix:s.transformationMatrix4x4,worldOrigin:s.worldOrigin,screenSize:ie(s.screenSize,[0,0])}}})),this.fillSampledPointsFboCommand||(this.fillSampledPointsFboCommand=new Z(r,{fs:Fb,vs:Nb,topology:"point-list",vertexCount:a.pointsNumber??0,indexBuffer:this.pointRenderOrderBuffer??null,attributes:{...this.sampledPointIndices&&{pointIndices:this.sampledPointIndices}},bufferLayout:[{name:"pointIndices",format:"float32x2"}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{fillSampledPointsUniforms:this.fillSampledPointsUniformStore.getManagedUniformBuffer("fillSampledPointsUniforms")},parameters:G})),this.drawHighlightedVertexCoordBuffer||(this.drawHighlightedVertexCoordBuffer=r.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.drawHighlightedUniformStore||(this.drawHighlightedUniformStore=new ee(r,{drawHighlightedUniforms:{uniformTypes:{sourceSize:"f32",targetSize:"f32",imageSize:"f32",transformationMatrix:"mat4x4<f32>",pointsTextureSize:"f32",sizeScale:"f32",worldOrigin:"vec2<f32>",screenSize:"vec2<f32>",scalePointsOnZoom:"f32",pointIndex:"f32",maxPointSize:"f32",color:"vec4<f32>",universalPointOpacity:"f32",greyoutOpacity:"f32",isDarkenGreyout:"f32",backgroundColor:"vec4<f32>",greyoutColor:"vec4<f32>",animatePositions:"f32",transitionProgress:"f32",animateSizes:"f32",pointDefaultSize:"f32",width:"f32",pixelRatio:"f32"},defaultUniforms:{sourceSize:1,targetSize:1,imageSize:0,transformationMatrix:s.transformationMatrix4x4,pointsTextureSize:s.pointsTextureSize??0,sizeScale:o.pointSizeScale,worldOrigin:s.worldOrigin,screenSize:ie(s.screenSize,[0,0]),scalePointsOnZoom:o.scalePointsOnZoom?1:0,pointIndex:-1,maxPointSize:s.maxPointSize,color:[0,0,0,1],universalPointOpacity:o.pointOpacity,greyoutOpacity:o.pointGreyoutOpacity??-1,isDarkenGreyout:s.isDarkenGreyout??!1?1:0,backgroundColor:pe(s.backgroundColor,[0,0,0,1]),greyoutColor:pe(s.greyoutPointColor,[0,0,0,1]),animatePositions:0,transitionProgress:1,animateSizes:0,pointDefaultSize:o.pointDefaultSize,width:.85,pixelRatio:o.pixelRatio}}})),this.drawHighlightedCommand||(this.drawHighlightedCommand=new Z(r,{fs:wb,vs:kb,modules:[Li,Yc],topology:"triangle-strip",vertexCount:4,attributes:{vertexCoord:this.drawHighlightedVertexCoordBuffer},bufferLayout:[{name:"vertexCoord",format:"float32x2"}],defines:{USE_UNIFORM_BUFFERS:!0,...jc},bindings:{drawHighlightedUniforms:this.drawHighlightedUniformStore.getManagedUniformBuffer("drawHighlightedUniforms")},parameters:{...G,blend:!0,blendColorOperation:"add",blendColorSrcFactor:"src-alpha",blendColorDstFactor:"one-minus-src-alpha",blendAlphaOperation:"add",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one-minus-src-alpha",depthWriteEnabled:!1,depthCompare:"always"}})),this.trackPointsVertexCoordBuffer||(this.trackPointsVertexCoordBuffer=r.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.trackPointsCommand||(this.trackPointsCommand=new Z(r,{fs:Bb,vs:_e,topology:"triangle-strip",vertexCount:4,attributes:{vertexCoord:this.trackPointsVertexCoordBuffer},bufferLayout:[{name:"vertexCoord",format:"float32x2"}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{},parameters:G}))}updateColor(){const{device:e,store:{pointsTextureSize:i},data:n}=this;if(!i)return;const r=n.pointColors,{source:o,target:s,previous:a}=ri(this.device,r,this.sourceColorBuffer,this.targetColorBuffer,this.previousColorData,4);this.sourceColorBuffer=o,this.targetColorBuffer=s,this.previousColorData=a;const l={...this.sourceColorBuffer&&{sourceColor:this.sourceColorBuffer},...this.targetColorBuffer&&{targetColor:this.targetColorBuffer}};if(this.drawCommand&&this.drawCommand.setAttributes(l),this.drawCoreCommand&&this.drawCoreCommand.setAttributes(l),this.config.linkColorInterpolateFromEndpoints){const c=new Float32Array(i*i*4);c.set(r.subarray(0,Math.min(r.length,c.length))),(!this.pointColorsTexture||this.pointColorsTexture.width!==i||this.pointColorsTexture.height!==i)&&(this.pointColorsTexture&&!this.pointColorsTexture.destroyed&&this.pointColorsTexture.destroy(),this.pointColorsTexture=e.createTexture({width:i,height:i,format:"rgba32float"})),this.pointColorsTexture.copyImageData({data:c,bytesPerRow:q("rgba32float",i),mipLevel:0,x:0,y:0})}else this.pointColorsTexture&&(this.pointColorsTexture.destroyed||this.pointColorsTexture.destroy(),this.pointColorsTexture=void 0)}isPointHighlighted(e){var i;return this.config.highlightedPointIndices!==void 0&&this.data.isPointIndex(e)&&((i=this.pointStatusState)==null?void 0:i[e*4])===0}isPointOutlined(e){var i;return this.config.outlinedPointIndices!==void 0&&this.data.isPointIndex(e)&&((i=this.pointStatusState)==null?void 0:i[e*4+1])===1}releaseStatusState(){this.pointStatusState=void 0}updatePointStatus(){var e;const{device:i,config:n,data:r,store:{pointsTextureSize:o}}=this;if(!o||!r.pointsNumber){this.releaseStatusState();return}this.isPickingBufferStale=!0;const{highlightedPointIndices:s,outlinedPointIndices:a}=n,l=s!==void 0,c=a!==void 0,d=o*o*4;((e=this.pointStatusState)==null?void 0:e.length)!==d?this.pointStatusState=new Float32Array(d):this.pointStatusState.fill(0);const u=this.pointStatusState;if(l){for(let p=0;p<u.length;p+=4)u[p]=1;for(const p of s)Number.isInteger(p)&&p>=0&&p<r.pointsNumber&&(u[p*4]=0)}if(c)for(const p of a)Number.isInteger(p)&&p>=0&&p<r.pointsNumber&&(u[p*4+1]=1);const h={data:u,bytesPerRow:q("rgba32float",o),mipLevel:0,x:0,y:0};!this.pointStatusTexture||this.pointStatusTexture.width!==o||this.pointStatusTexture.height!==o?(this.pointStatusTexture&&!this.pointStatusTexture.destroyed&&this.pointStatusTexture.destroy(),this.pointStatusTexture=i.createTexture({width:o,height:o,format:"rgba32float"}),this.pointStatusTexture.copyImageData(h)):this.pointStatusTexture.copyImageData(h),!l&&!c&&this.releaseStatusState()}updatePinnedStatus(){const{device:e,store:{pointsTextureSize:i},data:n}=this;if(!i)return;const r=new Float32Array(i*i*4).fill(0);if(n.inputPinnedPoints&&n.pointsNumber!==void 0)for(const o of n.inputPinnedPoints)o>=0&&o<n.pointsNumber&&(r[o*4]=1);!this.pinnedStatusTexture||this.pinnedStatusTexture.width!==i||this.pinnedStatusTexture.height!==i?(this.pinnedStatusTexture&&!this.pinnedStatusTexture.destroyed&&this.pinnedStatusTexture.destroy(),this.pinnedStatusTexture=e.createTexture({width:i,height:i,format:"rgba32float"}),this.pinnedStatusTexture.copyImageData({data:r,bytesPerRow:q("rgba32float",i),mipLevel:0,x:0,y:0})):this.pinnedStatusTexture.copyImageData({data:r,bytesPerRow:q("rgba32float",i),mipLevel:0,x:0,y:0})}updateExit(){const{device:e,store:{pointsTextureSize:i},data:n}=this;if(!i)return;const r=n.pointsNumber??0,o=this.previousExitData,s=this.hasAnyAbsentPoint,a=new Float32Array(r);let l=!1,c=r!==this.pointListCount;for(let h=0;h<r;h++){const p=n.pointPositions&&Ue(n.pointPositions,h)?1:0;a[h]=p,p&&(l=!0),!c&&(o==null?void 0:o[h])!==p&&(c=!0)}if(this.previousExitData=a,this.hasAnyAbsentPoint=l,c&&(this.pointListCount=r,this.pointListVersion++),!l&&!s){if(this.exitTexture&&!this.exitTexture.destroyed&&this.exitTexture.width===1)return;this.exitTexture&&!this.exitTexture.destroyed&&this.exitTexture.destroy(),this.exitTexture=e.createTexture({width:1,height:1,format:"rg32float"}),this.exitTexture.copyImageData({data:new Float32Array(2),bytesPerRow:q("rg32float",1),mipLevel:0,x:0,y:0});return}const d=new Float32Array(i*i*2);for(let h=0;h<r;h++){const p=a[h],g=h<((o==null?void 0:o.length)??0)?o[h]:p;d[h*2]=g,d[h*2+1]=p}const u=!!this.exitTexture&&this.exitTexture.width===i&&this.exitTexture.height===i;(!this.exitTexture||!u)&&(this.exitTexture&&!this.exitTexture.destroyed&&this.exitTexture.destroy(),this.exitTexture=e.createTexture({width:i,height:i,format:"rg32float"})),this.exitTexture.copyImageData({data:d,bytesPerRow:q("rg32float",i),mipLevel:0,x:0,y:0})}updateSize(){const{store:{pointsTextureSize:e},data:i}=this;if(!e||i.pointsNumber===void 0)return;this.markFootprintsStale();const n=i.pointSizes,{source:r,target:o,previous:s,sourceData:a}=ri(this.device,n,this.sourceSizeBuffer,this.targetSizeBuffer,this.previousSizeData,1);this.sourceSizeBuffer=r,this.targetSizeBuffer=o,this.previousSizeData=s,this.sourceSizeData=a;const l={...this.sourceSizeBuffer&&{sourceSize:this.sourceSizeBuffer},...this.targetSizeBuffer&&{targetSize:this.targetSizeBuffer}};this.drawCommand&&this.drawCommand.setAttributes(l),this.drawCoreCommand&&this.drawCoreCommand.setAttributes(l)}updateRingColor(){var e,i;const n=this.data.pointsNumber,r=this.data.inputPointRingColors;if(!n||(r==null?void 0:r.length)!==n*4){this.ringColorBuffer&&!this.ringColorBuffer.destroyed&&this.ringColorBuffer.destroy(),this.ringColorBuffer=void 0;return}if(!this.ringColorBuffer||this.ringColorBuffer.destroyed||this.ringColorBuffer.byteLength!==r.byteLength?(this.ringColorBuffer&&!this.ringColorBuffer.destroyed&&this.ringColorBuffer.destroy(),this.ringColorBuffer=this.device.createBuffer({data:r,usage:U.VERTEX|U.COPY_DST})):this.ringColorBuffer.write(r),!this.isRingColorCompiled)return;const o={pointRingColor:this.ringColorBuffer};(e=this.drawCommand)==null||e.setAttributes(o),(i=this.drawCoreCommand)==null||i.setAttributes(o)}updateStrokeColor(){var e,i;const{store:{pointsTextureSize:n},data:r}=this;if(!n||!this.isStrokeWanted&&!this.isStrokeCompiled)return;const o=r.pointStrokeColors,{source:s,target:a,previous:l}=ri(this.device,o,this.sourceStrokeColorBuffer,this.targetStrokeColorBuffer,this.previousStrokeColorData??new Float32Array(o.length).fill(NaN),4);if(this.sourceStrokeColorBuffer=s,this.targetStrokeColorBuffer=a,this.previousStrokeColorData=l,!this.isStrokeCompiled)return;const c={...this.sourceStrokeColorBuffer&&{sourceStrokeColor:this.sourceStrokeColorBuffer},...this.targetStrokeColorBuffer&&{targetStrokeColor:this.targetStrokeColorBuffer}};(e=this.drawCommand)==null||e.setAttributes(c),(i=this.drawCoreCommand)==null||i.setAttributes(c)}updateStrokeWidth(){var e,i;const{store:{pointsTextureSize:n},data:r}=this;if(!n||!this.isStrokeWanted&&!this.isStrokeCompiled)return;const o=r.pointStrokeWidths,{source:s,target:a,previous:l}=ri(this.device,o,this.sourceStrokeWidthBuffer,this.targetStrokeWidthBuffer,this.previousStrokeWidthData??new Float32Array(o.length).fill(NaN),1);if(this.sourceStrokeWidthBuffer=s,this.targetStrokeWidthBuffer=a,this.previousStrokeWidthData=l,!this.isStrokeCompiled)return;const c={...this.sourceStrokeWidthBuffer&&{sourceStrokeWidth:this.sourceStrokeWidthBuffer},...this.targetStrokeWidthBuffer&&{targetStrokeWidth:this.targetStrokeWidthBuffer}};(e=this.drawCommand)==null||e.setAttributes(c),(i=this.drawCoreCommand)==null||i.setAttributes(c)}updateShape(){this.isSizeTextureStale=!0;const{device:e,data:i}=this;if(i.pointsNumber===void 0||i.pointShapes===void 0)return;const n=i.pointShapes,r=n.byteLength;!this.shapeBuffer||this.shapeBuffer.byteLength!==r?(this.shapeBuffer&&!this.shapeBuffer.destroyed&&this.shapeBuffer.destroy(),this.shapeBuffer=e.createBuffer({data:n,usage:U.VERTEX|U.COPY_DST})):this.shapeBuffer.write(n),this.drawCommand&&this.drawCommand.setAttributes({shape:this.shapeBuffer}),this.drawCoreCommand&&this.drawCoreCommand.setAttributes({shape:this.shapeBuffer})}updateImageIndices(){const{device:e,data:i}=this;if(i.pointsNumber===void 0||i.pointImageIndices===void 0)return;const n=i.pointImageIndices,r=n.byteLength;!this.imageIndicesBuffer||this.imageIndicesBuffer.byteLength!==r?(this.imageIndicesBuffer&&!this.imageIndicesBuffer.destroyed&&this.imageIndicesBuffer.destroy(),this.imageIndicesBuffer=e.createBuffer({data:n,usage:U.VERTEX|U.COPY_DST})):this.imageIndicesBuffer.write(n),this.drawCommand&&this.drawCommand.setAttributes({imageIndex:this.imageIndicesBuffer}),this.drawCoreCommand&&this.drawCoreCommand.setAttributes({imageIndex:this.imageIndicesBuffer}),this.fillPickingBufferCommand&&this.fillPickingBufferCommand.setAttributes({imageIndex:this.imageIndicesBuffer}),this.markFootprintsStale()}updateImageSizes(){const{device:e,data:i}=this;if(i.pointsNumber===void 0||i.pointImageSizes===void 0)return;const n=i.pointImageSizes,r=n.byteLength;!this.imageSizesBuffer||this.imageSizesBuffer.byteLength!==r?(this.imageSizesBuffer&&!this.imageSizesBuffer.destroyed&&this.imageSizesBuffer.destroy(),this.imageSizesBuffer=e.createBuffer({data:n,usage:U.VERTEX|U.COPY_DST})):this.imageSizesBuffer.write(n),this.drawCommand&&this.drawCommand.setAttributes({imageSize:this.imageSizesBuffer}),this.drawCoreCommand&&this.drawCoreCommand.setAttributes({imageSize:this.imageSizesBuffer}),this.fillPickingBufferCommand&&this.fillPickingBufferCommand.setAttributes({imageSize:this.imageSizesBuffer}),this.markFootprintsStale()}updateRenderOrder(){var e,i,n,r,o,s,a,l,c,d;const{device:u,data:h}=this,p=h.pointsNumber??0;if(p===0)return;const g=p*4,y=((e=h.pointRenderOrder)==null?void 0:e.length)===p?h.pointRenderOrder:void 0;if(y===this.appliedRenderOrder&&((i=this.renderRankBuffer)==null?void 0:i.byteLength)===g&&((n=this.reversedPointIndexBuffer)==null?void 0:n.byteLength)===g)return;this.appliedRenderOrder=y;const P=new Float32Array(p),b=new Uint32Array(p);if(y)for(let x=0;x<p;x++){const T=y[x];P[T]=x,b[p-1-x]=T}else for(let x=0;x<p;x++)P[x]=x,b[x]=p-1-x;this.renderRankBuffer=Es(u,this.renderRankBuffer,P),(r=this.drawCommand)==null||r.setAttributes({renderRank:this.renderRankBuffer}),(o=this.drawCoreCommand)==null||o.setAttributes({renderRank:this.renderRankBuffer}),this.reversedPointIndexBuffer=this.writeIndexBuffer(this.reversedPointIndexBuffer,b),(s=this.drawCoreCommand)==null||s.setIndexBuffer(this.reversedPointIndexBuffer);const k=this.pointRenderOrderBuffer;this.pointRenderOrderBuffer=y?this.writeIndexBuffer(k,y):void 0;const I=this.pointRenderOrderBuffer??null;(a=this.drawCommand)==null||a.setIndexBuffer(I),(l=this.drawPickingCommand)==null||l.setIndexBuffer(I),(c=this.fillPickingBufferCommand)==null||c.setIndexBuffer(I),(d=this.fillSampledPointsFboCommand)==null||d.setIndexBuffer(I),this.sampledOrderVersion++,!y&&k&&!k.destroyed&&k.destroy(),this.isPickingBufferStale=!0}createAtlas(){var e;const{device:i,data:n,store:r}=this;if(this.markFootprintsStale(),!((e=n.inputImageData)!=null&&e.length))return this.imageCount=0,this.imageAtlasCoordsTextureSize=0,this.imageAtlasCoordsTexture||(this.imageAtlasCoordsTexture=i.createTexture({data:new Float32Array(4).fill(0),width:1,height:1,format:"rgba32float"})),this.imageAtlasTexture||(this.imageAtlasTexture=i.createTexture({data:new Uint8Array(4).fill(0),width:1,height:1,format:"rgba8unorm"})),!0;const o=zb(n.inputImageData,r.webglMaxTextureSize);if(!o)return console.warn("Failed to create atlas from image data"),!1;this.imageCount=n.inputImageData.length;const{atlasData:s,atlasSize:a,atlasCoords:l,atlasCoordsSize:c}=o;return this.imageAtlasCoordsTextureSize=c,this.imageAtlasTexture&&!this.imageAtlasTexture.destroyed&&this.imageAtlasTexture.destroy(),this.imageAtlasTexture=i.createTexture({width:a,height:a,format:"rgba8unorm"}),this.imageAtlasTexture.copyImageData({data:s,bytesPerRow:q("rgba8unorm",a),rowsPerImage:a,mipLevel:0,x:0,y:0}),this.imageAtlasCoordsTexture&&!this.imageAtlasCoordsTexture.destroyed&&this.imageAtlasCoordsTexture.destroy(),this.imageAtlasCoordsTexture=i.createTexture({width:c,height:c,format:"rgba32float"}),this.imageAtlasCoordsTexture.copyImageData({data:l,bytesPerRow:q("rgba32float",c),rowsPerImage:c,mipLevel:0,x:0,y:0}),!0}updateSampledPointsGrid(){const{store:{screenSize:e},config:{pointSamplingDistance:i},device:n}=this;let r=i??Math.min(...e)/2;r===0&&(r=Re.pointSamplingDistance);const o=Math.ceil(e[0]/r),s=Math.ceil(e[1]/r);o===0||s===0||(!this.sampledPointsFbo||this.sampledPointsFbo.width!==o||this.sampledPointsFbo.height!==s)&&(this.resetSampledReadback(),this.sampledPointsFbo&&!this.sampledPointsFbo.destroyed&&this.sampledPointsFbo.destroy(),this.sampledPointsFbo=n.createFramebuffer({width:o,height:s,colorAttachments:["rgba32float"]}))}gatherTrackers(){for(const e of this.trackers)e.gather()}gatherTrackedPositions(e,i){if(!this.trackPointsCommand||!this.currentPositionTexture||this.currentPositionTexture.destroyed)return!1;const n=this.trackPointsCommand,r=this.currentPositionTexture,o=()=>{n.setBindings({positionsTexture:r,trackedIndices:e});const s=this.device.beginRenderPass({framebuffer:i});n.draw(s),s.end()};return this.withHostState?this.withHostState(o):o(),!0}addTracker(e){e.attach(this)&&this.trackers.add(e)}removeTracker(e){this.trackers.delete(e)}getAnimatedSize(e,i){var n;const r=this.data.getResolvedPointSize(e),o=(n=this.sourceSizeData)==null?void 0:n[e];if(o===void 0)return r;const s=this.data.resolvePointSize(e,o);return s+(r-s)*i}setTransitionProgress(e,i=!1,n=!1,r=!1,o=!1,s=!1){this.transitionProgress=e,this.shouldAnimatePointColors=i,this.shouldAnimatePointSizes=n,this.shouldAnimateStrokeColors=o,this.shouldAnimateStrokeWidths=s,this.shouldAnimatePointPositions=r}drawPicking(e,i,n=0){const{data:r,store:o}=this;if(this.ensureDrawVariant(),this.targetColorBuffer||this.updateColor(),this.targetSizeBuffer||this.updateSize(),this.targetStrokeColorBuffer||this.updateStrokeColor(),this.targetStrokeWidthBuffer||this.updateStrokeWidth(),this.exitTexture||this.updateExit(),this.shapeBuffer||this.updateShape(),this.imageIndicesBuffer||this.updateImageIndices(),this.imageSizesBuffer||this.updateImageSizes(),!this.drawCommand||!this.drawUniformStore||!this.currentPositionTexture||this.currentPositionTexture.destroyed||!this.pointStatusTexture||this.pointStatusTexture.destroyed||!this.exitTexture||this.exitTexture.destroyed||((!this.imageAtlasTexture||!this.imageAtlasCoordsTexture)&&this.createAtlas(),!this.imageAtlasTexture||!this.imageAtlasCoordsTexture)||this.imageAtlasTexture.destroyed||this.imageAtlasCoordsTexture.destroyed||!r.pointsNumber||!o.screenSize||o.screenSize[0]===0||o.screenSize[1]===0)return;this.drawPickingCommand||(this.drawPickingCommand=new Z(this.device,{fs:Zo,vs:Go,modules:this.getDrawCommandModules(),topology:"point-list",vertexCount:r.pointsNumber,indexBuffer:this.pointRenderOrderBuffer??null,attributes:this.getDrawCommandAttributes(),bufferLayout:this.getDrawCommandBufferLayout(),defines:this.getDrawCommandDefines(),bindings:{drawVertexUniforms:this.drawUniformStore.getManagedUniformBuffer("drawVertexUniforms"),drawFragmentUniforms:this.drawUniformStore.getManagedUniformBuffer("drawFragmentUniforms")},parameters:G})),this.drawPickingCommand.setAttributes(this.getDrawCommandAttributes()),this.drawPickingCommand.setVertexCount(r.pointsNumber);const{vertex:s,fragment:a}=this.getDrawUniforms(),l={...a,renderMode:3,pickingAlpha:i,pickingIndexOffset:n};this.drawPickingCommand.setBindings(this.getDrawTextureBindings());const c=this.config.highlightedPointIndices!==void 0?[{skipHighlighted:1,skipGreyed:0},{skipHighlighted:0,skipGreyed:1}]:[{skipHighlighted:0,skipGreyed:0}];for(const d of c)this.drawUniformStore.setUniforms({drawVertexUniforms:{...s,...d},drawFragmentUniforms:l}),this.drawPickingCommand.draw(e)}draw(e){var i,n;const{data:r,config:o,store:s}=this;if(this.ensureDrawVariant(),this.targetColorBuffer||this.updateColor(),this.targetSizeBuffer||this.updateSize(),this.targetStrokeColorBuffer||this.updateStrokeColor(),this.targetStrokeWidthBuffer||this.updateStrokeWidth(),this.exitTexture||this.updateExit(),this.shapeBuffer||this.updateShape(),this.imageIndicesBuffer||this.updateImageIndices(),this.imageSizesBuffer||this.updateImageSizes(),this.renderRankBuffer||this.updateRenderOrder(),!this.drawCommand||!this.drawUniformStore||!this.currentPositionTexture||this.currentPositionTexture.destroyed||!this.pointStatusTexture||this.pointStatusTexture.destroyed||!this.exitTexture||this.exitTexture.destroyed||(!this.imageAtlasTexture||!this.imageAtlasCoordsTexture)&&(this.createAtlas(),!this.imageAtlasTexture||!this.imageAtlasCoordsTexture)||this.imageAtlasTexture.destroyed||this.imageAtlasCoordsTexture.destroyed||!r.pointsNumber||r.pointsNumber===0||!s.screenSize||s.screenSize[0]===0||s.screenSize[1]===0)return;this.drawCommand.setVertexCount(r.pointsNumber);const{vertex:a,fragment:l}=this.getDrawUniforms(),c=this.getDrawTextureBindings(),d=o.highlightedPointIndices!==void 0,u=o.pointOcclusionCulling&&o.pointOpacity>=1&&!d&&!!this.drawCoreCommand&&((i=this.reversedPointIndexBuffer)==null?void 0:i.byteLength)===r.pointsNumber*4;u!==this.isOcclusionCullingActive&&(this.drawCommand.setParameters(u?Hb:Kc),this.isOcclusionCullingActive=u),u&&this.drawCoreCommand?(this.drawUniformStore.setUniforms({drawVertexUniforms:{...a,skipHighlighted:0,skipGreyed:0},drawFragmentUniforms:{...l,renderMode:1}}),this.drawCoreCommand.setVertexCount(r.pointsNumber),this.drawCoreCommand.setBindings(c),this.drawCoreCommand.draw(e),this.drawUniformStore.setUniforms({drawFragmentUniforms:{...l,renderMode:2}}),this.drawCommand.setBindings(c),this.drawCommand.draw(e)):d?(this.drawUniformStore.setUniforms({drawVertexUniforms:{...a,skipHighlighted:1,skipGreyed:0},drawFragmentUniforms:l}),this.drawCommand.setBindings(c),this.drawCommand.draw(e),this.drawUniformStore.setUniforms({drawVertexUniforms:{...a,skipHighlighted:0,skipGreyed:1},drawFragmentUniforms:l}),this.drawCommand.setBindings(c),this.drawCommand.draw(e)):(this.drawUniformStore.setUniforms({drawVertexUniforms:{...a,skipHighlighted:0,skipGreyed:0},drawFragmentUniforms:l}),this.drawCommand.setBindings(c),this.drawCommand.draw(e));const h=o.renderHoveredPointRing?(n=s.hoveredPoint)==null?void 0:n.index:void 0,p=s.hostHoveredPointIndex,g=p!==void 0&&Number.isInteger(p)&&p>=0&&p<(this.data.pointsNumber??0)?p:void 0;h!==void 0&&this.drawPointRing(e,h,s.hoveredPointRingColor),g!==void 0&&g!==h&&this.drawPointRing(e,g,s.hoveredPointRingColor),s.focusedPoint&&this.drawPointRing(e,s.focusedPoint.index,s.focusedPointRingColor)}updatePosition(e=this.config.simulationFriction){if(!this.updatePositionCommand||!this.updatePositionUniformStore||!this.currentPositionFbo||this.currentPositionFbo.destroyed||!this.previousPositionTexture||this.previousPositionTexture.destroyed||!this.velocityTexture||this.velocityTexture.destroyed||!this.pinnedStatusTexture||this.pinnedStatusTexture.destroyed||!this.exitTexture||this.exitTexture.destroyed)return;this.updatePositionUniformStore.setUniforms({updatePositionUniforms:{friction:qc(e),maxStep:this.store.stepGuard}}),this.updatePositionCommand.setBindings({positionsTexture:this.previousPositionTexture,velocity:this.velocityTexture,pinnedStatusTexture:this.pinnedStatusTexture,exitTexture:this.exitTexture});const i=this.device.beginRenderPass({framebuffer:this.currentPositionFbo});this.updatePositionCommand.draw(i),i.end(),this.markPositionsChanged()}drag(){var e;if(!this.dragPointCommand||!this.dragPointUniformStore||!this.currentPositionFbo||this.currentPositionFbo.destroyed||!this.previousPositionTexture||this.previousPositionTexture.destroyed)return;this.dragPointUniformStore.setUniforms({dragPointUniforms:{mousePos:ie(this.store.mousePosition,[0,0]),index:((e=this.store.hoveredPoint)==null?void 0:e.index)??-1}}),this.dragPointCommand.setBindings({positionsTexture:this.previousPositionTexture});const i=this.device.beginRenderPass({framebuffer:this.currentPositionFbo});this.dragPointCommand.draw(i),i.end(),this.markPositionsChanged()}setPointPositionsByIndices(e,i){var n,r;const{store:{pointsTextureSize:o},data:s}=this;if(!o||s.pointsNumber===void 0||!this.currentPositionTexture||this.currentPositionTexture.destroyed)return;const a=[this.currentPositionTexture];if((n=this.transition)!=null&&n.isActiveFor(te.Positions)||(r=this.transition)!=null&&r.isPendingFor(te.Positions))for(const c of[this.sourcePositionTexture,this.targetPositionTexture])c&&!c.destroyed&&a.push(c);const l=new Float32Array(4);for(let c=0,d=e.length;c<d;c+=1){const u=e[c];if(!(!Number.isInteger(u)||u<0||u>=s.pointsNumber)&&!(s.pointPositions&&Ue(s.pointPositions,u))&&(l[0]=i[c*2],l[1]=i[c*2+1],!(Number.isNaN(l[0])||Number.isNaN(l[1])))){l[0]=Tr(l[0],this.store.infiniteInputEdge),l[1]=Tr(l[1],this.store.infiniteInputEdge),l[2]=u;for(const h of a)h.copyImageData({data:l,x:u%o,y:Math.floor(u/o),width:1,height:1,bytesPerRow:q("rgba32float",1),mipLevel:0})}}this.markPositionsChanged(),this.areClusterCentroidsUpToDate=!1}setPointPinnedStatus(e,i){const{store:{pointsTextureSize:n},data:r}=this;if(!(!n||r.pointsNumber===void 0)&&!(e<0||e>=r.pointsNumber)){if(!this.pinnedStatusTexture||this.pinnedStatusTexture.destroyed||this.pinnedStatusTexture.width!==n||this.pinnedStatusTexture.height!==n){this.updatePinnedStatus();return}this.pinnedStatusTexture.copyImageData({data:new Float32Array([i?1:0,0,0,0]),x:e%n,y:Math.floor(e/n),width:1,height:1,bytesPerRow:q("rgba32float",1),mipLevel:0})}}async readPositionPixelsAsync(){const{device:e,store:{pointsTextureSize:i},data:{pointsNumber:n}}=this;if(!i||!this.currentPositionFbo||this.currentPositionFbo.destroyed)return;const r=i*i*4*4,o=e.createBuffer({byteLength:r,usage:U.COPY_DST|U.MAP_READ});try{const s=e.createCommandEncoder();if(s.copyTextureToBuffer({sourceTexture:this.currentPositionFbo,width:i,height:i,destinationBuffer:o}),e.submit(s.finish()),await this.waitForGpu(),this.store.pointsTextureSize!==i||this.data.pointsNumber!==n||!this.currentPositionFbo||this.currentPositionFbo.destroyed)return;const a=await o.readAsync();return new Float32Array(a.buffer,a.byteOffset,r/4)}finally{o.destroy()}}findPointsInRect(){var e,i;if(!this.findPointsInRectCommand||!this.findPointsInRectUniformStore||!this.searchFbo||this.searchFbo.destroyed||!this.currentPositionTexture||this.currentPositionTexture.destroyed||(this.isSizeTextureStale&&this.updateSizeTexture(),!this.sizeTexture||this.sizeTexture.destroyed)||(this.exitTexture||this.updateExit(),!this.exitTexture||this.exitTexture.destroyed))return!1;this.findPointsInRectUniformStore.setUniforms({findPointsInRectUniforms:{worldOrigin:this.store.worldOrigin,screenSize:ie(this.store.screenSize,[0,0]),sizeScale:this.config.pointSizeScale,transformationMatrix:this.store.transformationMatrix4x4,ratio:this.config.pixelRatio,rect0:ie((e=this.store.searchArea)==null?void 0:e[0],[0,0]),rect1:ie((i=this.store.searchArea)==null?void 0:i[1],[0,0]),scalePointsOnZoom:this.config.scalePointsOnZoom?1:0,maxPointSize:this.store.maxPointSize,centerOnly:this.config.pointSelectionMode==="center"?1:0}}),this.findPointsInRectCommand.setBindings({positionsTexture:this.currentPositionTexture,pointSize:this.sizeTexture,exitTexture:this.exitTexture});const n=this.device.beginRenderPass({framebuffer:this.searchFbo});return this.findPointsInRectCommand.draw(n),n.end(),!0}findPointsInPolygon(){if(!this.findPointsInPolygonCommand||!this.findPointsInPolygonUniformStore||!this.searchFbo||this.searchFbo.destroyed||!this.currentPositionTexture||this.currentPositionTexture.destroyed||(this.isSizeTextureStale&&this.updateSizeTexture(),!this.sizeTexture||this.sizeTexture.destroyed)||!this.polygonPathTexture||this.polygonPathTexture.destroyed||(this.exitTexture||this.updateExit(),!this.exitTexture||this.exitTexture.destroyed))return!1;this.findPointsInPolygonUniformStore.setUniforms({findPointsInPolygonUniforms:{worldOrigin:this.store.worldOrigin,screenSize:ie(this.store.screenSize,[0,0]),transformationMatrix:this.store.transformationMatrix4x4,polygonPathLength:this.polygonPathLength,sizeScale:this.config.pointSizeScale,ratio:this.config.pixelRatio,scalePointsOnZoom:this.config.scalePointsOnZoom?1:0,maxPointSize:this.store.maxPointSize,polygonBounds0:this.polygonBounds0,polygonBounds1:this.polygonBounds1,centerOnly:this.config.pointSelectionMode==="center"?1:0}}),this.findPointsInPolygonCommand.setBindings({positionsTexture:this.currentPositionTexture,pointSize:this.sizeTexture,polygonPathTexture:this.polygonPathTexture,exitTexture:this.exitTexture});const e=this.device.beginRenderPass({framebuffer:this.searchFbo});return this.findPointsInPolygonCommand.draw(e),e.end(),!0}updatePolygonPath(e){const{device:i}=this;if(this.polygonPathLength=e.length,e.length===0){this.polygonPathTexture&&!this.polygonPathTexture.destroyed&&this.polygonPathTexture.destroy(),this.polygonPathTexture=void 0;return}const n=Math.ceil(Math.sqrt(e.length)),r=new Float32Array(n*n*4);let o=1/0,s=1/0,a=-1/0,l=-1/0;for(const[c,d]of e.entries()){const[u,h]=d;r[c*4]=u,r[c*4+1]=h;const[p,g]=e[(c+1)%e.length];r[c*4+2]=p,r[c*4+3]=g;const y=r[c*4],P=r[c*4+1];o=Math.min(o,y),s=Math.min(s,P),a=Math.max(a,y),l=Math.max(l,P)}this.polygonBounds0=[o,s],this.polygonBounds1=[a,l],!this.polygonPathTexture||this.polygonPathTexture.width!==n||this.polygonPathTexture.height!==n?(this.polygonPathTexture&&!this.polygonPathTexture.destroyed&&this.polygonPathTexture.destroy(),this.polygonPathTexture=i.createTexture({width:n,height:n,format:"rgba32float"}),this.polygonPathTexture.copyImageData({data:r,bytesPerRow:q("rgba32float",n),mipLevel:0,x:0,y:0})):this.polygonPathTexture.copyImageData({data:r,bytesPerRow:q("rgba32float",n),mipLevel:0,x:0,y:0})}updatePickingBuffer(){if(!this.isPickingBufferStale||!this.ensurePickingBuffer()||!this.pickingFbo||this.pickingFbo.destroyed||!this.fillPickingBufferCommand||!this.fillPickingBufferUniformStore||!this.currentPositionTexture||this.currentPositionTexture.destroyed||(this.pointStatusTexture||this.updatePointStatus(),!this.pointStatusTexture||this.pointStatusTexture.destroyed)||(this.exitTexture||this.updateExit(),!this.exitTexture||this.exitTexture.destroyed))return;this.fillPickingBufferCommand.setVertexCount(this.data.pointsNumber??0),this.fillPickingBufferCommand.setAttributes({...this.hoveredPointIndices&&{pointIndices:this.hoveredPointIndices},...this.targetSizeBuffer&&{size:this.targetSizeBuffer},...this.imageSizesBuffer&&{imageSize:this.imageSizesBuffer},...this.imageIndicesBuffer&&{imageIndex:this.imageIndicesBuffer}});const e=ie(this.store.screenSize,[0,0]),i={ratio:this.config.pixelRatio,sizeScale:this.config.pointSizeScale,pointsTextureSize:this.store.pointsTextureSize??0,transformationMatrix:this.store.transformationMatrix4x4,worldOrigin:this.store.worldOrigin,screenSize:e,scalePointsOnZoom:this.config.scalePointsOnZoom?1:0,pickingPixelRatio:e[0]>0?this.pickingFbo.width/e[0]:ks,maxPointSize:this.store.maxPointSize,pointDefaultSize:this.config.pointDefaultSize,hasImages:this.imageCount>0?1:0,imageCount:this.imageCount},n={positionsTexture:this.currentPositionTexture,pointStatus:this.pointStatusTexture,exitTexture:this.exitTexture},r=this.device.beginRenderPass({framebuffer:this.pickingFbo,clearColor:[-1,0,0,0],clearDepth:1});this.config.highlightedPointIndices!==void 0?(this.fillPickingBufferUniformStore.setUniforms({fillPickingBufferUniforms:{...i,skipHighlighted:1,skipGreyed:0}}),this.fillPickingBufferCommand.setBindings(n),this.fillPickingBufferCommand.draw(r),this.fillPickingBufferUniformStore.setUniforms({fillPickingBufferUniforms:{...i,skipHighlighted:0,skipGreyed:1}}),this.fillPickingBufferCommand.setBindings(n),this.fillPickingBufferCommand.draw(r)):(this.fillPickingBufferUniformStore.setUniforms({fillPickingBufferUniforms:{...i,skipHighlighted:0,skipGreyed:0}}),this.fillPickingBufferCommand.setBindings(n),this.fillPickingBufferCommand.draw(r)),r.end(),this.isPickingBufferStale=!1}pickPointSync(){this.updatePickingBuffer();const e=this.getCursorPickingWindow();if(!e||!this.pickingFbo||this.pickingFbo.destroyed)return;const i=ze(this.device,this.pickingFbo,e.x,e.y,Be,Be);return Bc(i,e.centerX-e.x,e.centerY-e.y)}requestPickPoint(){var e;if((e=this.pickingReadback)!=null&&e.inFlight)return!1;if(this.updatePickingBuffer(),!this.pickingFbo||this.pickingFbo.destroyed)return!0;const i=this.device.gl,n=this.pickingFbo.handle;if(!i||!n)return!0;this.pickingReadback||(this.pickingReadback=new vi(i,Be*Be*4));const r=this.getCursorPickingWindow();return r?this.pickingReadback.issue(n,r.x,r.y,Be,Be)?(this.issuedPickingWindow=r,!0):!1:!0}discardPendingPick(){var e;(e=this.pickingReadback)==null||e.cancel(),this.issuedPickingWindow=void 0}takePickResult(){if(!this.pickingReadback||!this.issuedPickingWindow)return;const e=this.pickingReadback.poll();if(!e)return;const i=this.issuedPickingWindow;return this.issuedPickingWindow=void 0,Bc(e,i.centerX-i.x,i.centerY-i.y)??null}requestTrackedPositionsReadback(){for(const e of this.trackers)e.requestReadback()}resolveTrackedPositionsReadback(){for(const e of this.trackers)e.resolveReadback()}getSampledPointPositionsMap(e=!1){const i=new Map,n=this.readSampledPoints(e);if(!n)return i;for(let r=0;r<n.length;r+=4)n[r+1]&&i.set(n[r],[n[r+2],n[r+3]]);return i}getSampledPoints(e=!1){const i=[],n=[],r=this.readSampledPoints(e);if(r)for(let o=0;o<r.length;o+=4)r[o+1]&&(i.push(r[o]),n.push(r[o+2],r[o+3]));return{indices:i,positions:n}}requestSampledReadback(){var e,i;if(!this.isSampledReadbackWanted||(e=this.sampledReadback)!=null&&e.inFlight)return;this.isSampledReadbackWanted=!1;const n=this.sampledPointsFbo,r=this.device.gl,o=n==null?void 0:n.handle;if(!n||n.destroyed||!r||!o||!this.data.pointsNumber)return;const s=this.sampledPointsKey();if(((i=this.sampledCache)==null?void 0:i.key)===s||!this.drawSampledPoints(n))return;const{width:a,height:l}=n;this.sampledReadback||(this.sampledReadback=new vi(r,a*l*4)),this.sampledReadback.issue(o,0,0,a,l)&&(this.sampledReadbackKey=s)}resolveSampledReadback(){var e;const i=(e=this.sampledReadback)==null?void 0:e.poll();i&&this.sampledReadbackKey!==void 0&&(this.sampledCache={key:this.sampledReadbackKey,pixels:i})}resetSampledReadback(){var e;(e=this.sampledReadback)==null||e.destroy(),this.sampledReadback=void 0,this.sampledReadbackKey=void 0,this.isSampledReadbackWanted=!1,this.sampledCache=void 0}destroy(){var e,i,n,r,o,s,a,l,c,d,u,h,p,g,y,P,b,k,I,x,T,R;this.resetSampledReadback(),(e=this.drawCommand)==null||e.destroy(),(i=this.drawPickingCommand)==null||i.destroy(),this.drawPickingCommand=void 0,this.drawCommand=void 0,(n=this.drawCoreCommand)==null||n.destroy(),this.drawCoreCommand=void 0,this.isOcclusionCullingActive=!1,(r=this.drawHighlightedCommand)==null||r.destroy(),this.drawHighlightedCommand=void 0,(o=this.interpolatePositionCommand)==null||o.destroy(),this.interpolatePositionCommand=void 0,(s=this.updatePositionCommand)==null||s.destroy(),this.updatePositionCommand=void 0,(a=this.dragPointCommand)==null||a.destroy(),this.dragPointCommand=void 0,(l=this.findPointsInRectCommand)==null||l.destroy(),this.findPointsInRectCommand=void 0,(c=this.findPointsInPolygonCommand)==null||c.destroy(),this.findPointsInPolygonCommand=void 0,(d=this.fillPickingBufferCommand)==null||d.destroy(),this.fillPickingBufferCommand=void 0,(u=this.fillSampledPointsFboCommand)==null||u.destroy(),this.fillSampledPointsFboCommand=void 0,(h=this.trackPointsCommand)==null||h.destroy(),this.trackPointsCommand=void 0,(p=this.pickingReadback)==null||p.destroy(),this.pickingReadback=void 0;for(const w of this.trackers)w.release();this.trackers.clear(),this.issuedPickingWindow=void 0,this.currentPositionFbo&&!this.currentPositionFbo.destroyed&&this.currentPositionFbo.destroy(),this.currentPositionFbo=void 0,this.previousPositionFbo&&!this.previousPositionFbo.destroyed&&this.previousPositionFbo.destroy(),this.previousPositionFbo=void 0,this.sourcePositionFbo&&!this.sourcePositionFbo.destroyed&&this.sourcePositionFbo.destroy(),this.sourcePositionFbo=void 0,this.targetPositionFbo&&!this.targetPositionFbo.destroyed&&this.targetPositionFbo.destroy(),this.targetPositionFbo=void 0,this.velocityFbo&&!this.velocityFbo.destroyed&&this.velocityFbo.destroy(),this.velocityFbo=void 0,this.searchFbo&&!this.searchFbo.destroyed&&this.searchFbo.destroy(),this.searchFbo=void 0,this.pickingFbo&&!this.pickingFbo.destroyed&&this.pickingFbo.destroy(),this.pickingFbo=void 0,this.sampledPointsFbo&&!this.sampledPointsFbo.destroyed&&this.sampledPointsFbo.destroy(),this.sampledPointsFbo=void 0,this.currentPositionTexture&&!this.currentPositionTexture.destroyed&&this.currentPositionTexture.destroy(),this.currentPositionTexture=void 0,this.previousPositionTexture&&!this.previousPositionTexture.destroyed&&this.previousPositionTexture.destroy(),this.previousPositionTexture=void 0,this.sourcePositionTexture&&!this.sourcePositionTexture.destroyed&&this.sourcePositionTexture.destroy(),this.sourcePositionTexture=void 0,this.targetPositionTexture&&!this.targetPositionTexture.destroyed&&this.targetPositionTexture.destroy(),this.targetPositionTexture=void 0,this.velocityTexture&&!this.velocityTexture.destroyed&&this.velocityTexture.destroy(),this.velocityTexture=void 0,this.searchTexture&&!this.searchTexture.destroyed&&this.searchTexture.destroy(),this.searchTexture=void 0,this.pickingTexture&&!this.pickingTexture.destroyed&&this.pickingTexture.destroy(),this.pickingTexture=void 0,this.pointStatusTexture&&!this.pointStatusTexture.destroyed&&this.pointStatusTexture.destroy(),this.pointStatusTexture=void 0,this.pointStatusState=void 0,this.pointColorsTexture&&!this.pointColorsTexture.destroyed&&this.pointColorsTexture.destroy(),this.pointColorsTexture=void 0,this.sizeTexture&&!this.sizeTexture.destroyed&&this.sizeTexture.destroy(),this.sizeTexture=void 0,this.isSizeTextureStale=!0,this.polygonPathTexture&&!this.polygonPathTexture.destroyed&&this.polygonPathTexture.destroy(),this.polygonPathTexture=void 0,this.imageAtlasTexture&&!this.imageAtlasTexture.destroyed&&this.imageAtlasTexture.destroy(),this.imageAtlasTexture=void 0,this.imageAtlasCoordsTexture&&!this.imageAtlasCoordsTexture.destroyed&&this.imageAtlasCoordsTexture.destroy(),this.imageAtlasCoordsTexture=void 0,this.pinnedStatusTexture&&!this.pinnedStatusTexture.destroyed&&this.pinnedStatusTexture.destroy(),this.pinnedStatusTexture=void 0,this.exitTexture&&!this.exitTexture.destroyed&&this.exitTexture.destroy(),this.exitTexture=void 0,this.hasAnyAbsentPoint=!1,(g=this.interpolatePositionUniformStore)==null||g.destroy(),this.interpolatePositionUniformStore=void 0,(y=this.updatePositionUniformStore)==null||y.destroy(),this.updatePositionUniformStore=void 0,(P=this.dragPointUniformStore)==null||P.destroy(),this.dragPointUniformStore=void 0,(b=this.drawUniformStore)==null||b.destroy(),this.drawUniformStore=void 0,(k=this.findPointsInRectUniformStore)==null||k.destroy(),this.findPointsInRectUniformStore=void 0,(I=this.findPointsInPolygonUniformStore)==null||I.destroy(),this.findPointsInPolygonUniformStore=void 0,(x=this.fillPickingBufferUniformStore)==null||x.destroy(),this.fillPickingBufferUniformStore=void 0,(T=this.fillSampledPointsUniformStore)==null||T.destroy(),this.fillSampledPointsUniformStore=void 0,(R=this.drawHighlightedUniformStore)==null||R.destroy(),this.drawHighlightedUniformStore=void 0,this.sourceColorBuffer&&!this.sourceColorBuffer.destroyed&&this.sourceColorBuffer.destroy(),this.sourceColorBuffer=void 0,this.targetColorBuffer&&!this.targetColorBuffer.destroyed&&this.targetColorBuffer.destroy(),this.targetColorBuffer=void 0,this.previousColorData=void 0,this.destroyStrokeBuffers(),this.ringColorBuffer&&!this.ringColorBuffer.destroyed&&this.ringColorBuffer.destroy(),this.ringColorBuffer=void 0,this.sourceSizeBuffer&&!this.sourceSizeBuffer.destroyed&&this.sourceSizeBuffer.destroy(),this.sourceSizeBuffer=void 0,this.targetSizeBuffer&&!this.targetSizeBuffer.destroyed&&this.targetSizeBuffer.destroy(),this.targetSizeBuffer=void 0,this.previousSizeData=void 0,this.sourceSizeData=void 0,this.previousExitData=void 0,this.shapeBuffer&&!this.shapeBuffer.destroyed&&this.shapeBuffer.destroy(),this.shapeBuffer=void 0,this.imageIndicesBuffer&&!this.imageIndicesBuffer.destroyed&&this.imageIndicesBuffer.destroy(),this.imageIndicesBuffer=void 0,this.imageSizesBuffer&&!this.imageSizesBuffer.destroyed&&this.imageSizesBuffer.destroy(),this.imageSizesBuffer=void 0,this.drawPointIndices&&!this.drawPointIndices.destroyed&&this.drawPointIndices.destroy(),this.drawPointIndices=void 0,this.reversedPointIndexBuffer&&!this.reversedPointIndexBuffer.destroyed&&this.reversedPointIndexBuffer.destroy(),this.reversedPointIndexBuffer=void 0,this.pointRenderOrderBuffer&&!this.pointRenderOrderBuffer.destroyed&&this.pointRenderOrderBuffer.destroy(),this.pointRenderOrderBuffer=void 0,this.renderRankBuffer&&!this.renderRankBuffer.destroyed&&this.renderRankBuffer.destroy(),this.renderRankBuffer=void 0,this.appliedRenderOrder=void 0,this.hoveredPointIndices&&!this.hoveredPointIndices.destroyed&&this.hoveredPointIndices.destroy(),this.hoveredPointIndices=void 0,this.sampledPointIndices&&!this.sampledPointIndices.destroyed&&this.sampledPointIndices.destroy(),this.sampledPointIndices=void 0,this.updatePositionVertexCoordBuffer&&!this.updatePositionVertexCoordBuffer.destroyed&&this.updatePositionVertexCoordBuffer.destroy(),this.updatePositionVertexCoordBuffer=void 0,this.interpolatePositionVertexCoordBuffer&&!this.interpolatePositionVertexCoordBuffer.destroyed&&this.interpolatePositionVertexCoordBuffer.destroy(),this.interpolatePositionVertexCoordBuffer=void 0,this.dragPointVertexCoordBuffer&&!this.dragPointVertexCoordBuffer.destroyed&&this.dragPointVertexCoordBuffer.destroy(),this.dragPointVertexCoordBuffer=void 0,this.findPointsInRectVertexCoordBuffer&&!this.findPointsInRectVertexCoordBuffer.destroyed&&this.findPointsInRectVertexCoordBuffer.destroy(),this.findPointsInRectVertexCoordBuffer=void 0,this.findPointsInPolygonVertexCoordBuffer&&!this.findPointsInPolygonVertexCoordBuffer.destroyed&&this.findPointsInPolygonVertexCoordBuffer.destroy(),this.findPointsInPolygonVertexCoordBuffer=void 0,this.drawHighlightedVertexCoordBuffer&&!this.drawHighlightedVertexCoordBuffer.destroyed&&this.drawHighlightedVertexCoordBuffer.destroy(),this.drawHighlightedVertexCoordBuffer=void 0,this.trackPointsVertexCoordBuffer&&!this.trackPointsVertexCoordBuffer.destroyed&&this.trackPointsVertexCoordBuffer.destroy(),this.trackPointsVertexCoordBuffer=void 0}ensureSimulationResources(){const{store:{pointsTextureSize:e},device:i}=this;e&&(this.ensureUpdatePositionProgram(),!(this.velocityTexture&&this.velocityTexture.width===e&&this.velocityTexture.height===e)&&(this.velocityFbo&&!this.velocityFbo.destroyed&&this.velocityFbo.destroy(),this.velocityTexture&&!this.velocityTexture.destroyed&&this.velocityTexture.destroy(),this.velocityTexture=i.createTexture({width:e,height:e,format:"rgba32float"}),this.velocityTexture.copyImageData({data:new Float32Array(e*e*4),bytesPerRow:q("rgba32float",e),mipLevel:0,x:0,y:0}),this.velocityFbo=i.createFramebuffer({width:e,height:e,colorAttachments:[this.velocityTexture]})))}createTransitionResources(){const{store:{pointsTextureSize:e},device:i}=this;if(!e)return;const n=new Float32Array(e*e*4).fill(0),r=O.SAMPLE|O.RENDER|O.COPY_SRC|O.COPY_DST;(!this.sourcePositionTexture||this.sourcePositionTexture.width!==e||this.sourcePositionTexture.height!==e)&&(this.sourcePositionFbo&&!this.sourcePositionFbo.destroyed&&this.sourcePositionFbo.destroy(),this.sourcePositionTexture&&!this.sourcePositionTexture.destroyed&&this.sourcePositionTexture.destroy(),this.sourcePositionTexture=i.createTexture({width:e,height:e,format:"rgba32float",usage:r}),this.sourcePositionFbo=i.createFramebuffer({width:e,height:e,colorAttachments:[this.sourcePositionTexture]})),this.sourcePositionTexture.copyImageData({data:n,bytesPerRow:q("rgba32float",e),mipLevel:0,x:0,y:0}),(!this.targetPositionTexture||this.targetPositionTexture.width!==e||this.targetPositionTexture.height!==e)&&(this.targetPositionFbo&&!this.targetPositionFbo.destroyed&&this.targetPositionFbo.destroy(),this.targetPositionTexture&&!this.targetPositionTexture.destroyed&&this.targetPositionTexture.destroy(),this.targetPositionTexture=i.createTexture({width:e,height:e,format:"rgba32float",usage:r}),this.targetPositionFbo=i.createFramebuffer({width:e,height:e,colorAttachments:[this.targetPositionTexture]})),this.targetPositionTexture.copyImageData({data:n,bytesPerRow:q("rgba32float",e),mipLevel:0,x:0,y:0}),this.interpolatePositionVertexCoordBuffer||(this.interpolatePositionVertexCoordBuffer=i.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.interpolatePositionUniformStore||(this.interpolatePositionUniformStore=new ee(i,{interpolatePositionUniforms:{uniformTypes:{progress:"f32"},defaultUniforms:{progress:0}}})),this.interpolatePositionCommand||(this.interpolatePositionCommand=new Z(i,{fs:Ob,vs:_e,topology:"triangle-strip",vertexCount:4,attributes:{vertexCoord:this.interpolatePositionVertexCoordBuffer},bufferLayout:[{name:"vertexCoord",format:"float32x2"}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{interpolatePositionUniforms:this.interpolatePositionUniformStore.getManagedUniformBuffer("interpolatePositionUniforms")},parameters:G}))}destroyTransitionResources(){var e,i;(e=this.interpolatePositionCommand)==null||e.destroy(),this.interpolatePositionCommand=void 0,(i=this.interpolatePositionUniformStore)==null||i.destroy(),this.interpolatePositionUniformStore=void 0,this.interpolatePositionVertexCoordBuffer&&!this.interpolatePositionVertexCoordBuffer.destroyed&&this.interpolatePositionVertexCoordBuffer.destroy(),this.interpolatePositionVertexCoordBuffer=void 0,this.sourcePositionFbo&&!this.sourcePositionFbo.destroyed&&this.sourcePositionFbo.destroy(),this.sourcePositionFbo=void 0,this.sourcePositionTexture&&!this.sourcePositionTexture.destroyed&&this.sourcePositionTexture.destroy(),this.sourcePositionTexture=void 0,this.targetPositionFbo&&!this.targetPositionFbo.destroyed&&this.targetPositionFbo.destroy(),this.targetPositionFbo=void 0,this.targetPositionTexture&&!this.targetPositionTexture.destroyed&&this.targetPositionTexture.destroy(),this.targetPositionTexture=void 0}interpolatePosition(e){if(!this.interpolatePositionCommand||!this.interpolatePositionUniformStore||!this.sourcePositionTexture||this.sourcePositionTexture.destroyed||!this.targetPositionTexture||this.targetPositionTexture.destroyed||!this.currentPositionFbo||this.currentPositionFbo.destroyed)return;this.interpolatePositionUniformStore.setUniforms({interpolatePositionUniforms:{progress:e}}),this.interpolatePositionCommand.setBindings({sourceTexture:this.sourcePositionTexture,targetTexture:this.targetPositionTexture});const i=this.device.beginRenderPass({framebuffer:this.currentPositionFbo});this.interpolatePositionCommand.draw(i),i.end(),this.markPositionsChanged(),this.areClusterCentroidsUpToDate=!1}destroySimulationResources(){var e,i;(e=this.updatePositionCommand)==null||e.destroy(),this.updatePositionCommand=void 0,(i=this.updatePositionUniformStore)==null||i.destroy(),this.updatePositionUniformStore=void 0,this.updatePositionVertexCoordBuffer&&!this.updatePositionVertexCoordBuffer.destroyed&&this.updatePositionVertexCoordBuffer.destroy(),this.updatePositionVertexCoordBuffer=void 0,this.velocityFbo&&!this.velocityFbo.destroyed&&this.velocityFbo.destroy(),this.velocityFbo=void 0,this.velocityTexture&&!this.velocityTexture.destroyed&&this.velocityTexture.destroy(),this.velocityTexture=void 0}swapFbo(){if(!this.currentPositionTexture||this.currentPositionTexture.destroyed||!this.previousPositionTexture||this.previousPositionTexture.destroyed||!this.currentPositionFbo||this.currentPositionFbo.destroyed||!this.previousPositionFbo||this.previousPositionFbo.destroyed)return;const e=this.previousPositionTexture,i=this.previousPositionFbo;this.previousPositionTexture=this.currentPositionTexture,this.previousPositionFbo=this.currentPositionFbo,this.currentPositionTexture=e,this.currentPositionFbo=i,this.areClusterCentroidsUpToDate=!1,this.positionVersion++}readSampledPoints(e){var i,n,r,o;const s=this.sampledPointsFbo;if(!this.data.pointsNumber||!s||s.destroyed)return;if(!e)return this.drawSampledPoints(s)?ze(this.device,s):void 0;this.resolveSampledReadback();const a=this.sampledPointsKey(),l=(i=this.sampledReadback)!=null&&i.inFlight?this.sampledReadbackKey:(n=this.sampledCache)==null?void 0:n.key;return this.isSampledReadbackWanted=l!==a,this.isSampledReadbackWanted&&!((r=this.requestTick)!=null&&r.call(this))&&this.requestSampledReadback(),(o=this.sampledCache)==null?void 0:o.pixels}sampledPointsKey(){const{screenSize:e,worldOrigin:i,transform:n}=this.store;return[this.positionVersion,this.pointListVersion,this.sampledOrderVersion,...e,...i,...n].join(",")}drawSampledPoints(e){const i=this.fillSampledPointsFboCommand,n=this.fillSampledPointsUniformStore;if(!i||!n||!this.currentPositionTexture||this.currentPositionTexture.destroyed||(this.exitTexture||this.updateExit(),!this.exitTexture||this.exitTexture.destroyed))return!1;i.setVertexCount(this.data.pointsNumber??0),n.setUniforms({fillSampledPointsUniforms:{pointsTextureSize:this.store.pointsTextureSize??0,transformationMatrix:this.store.transformationMatrix4x4,worldOrigin:this.store.worldOrigin,screenSize:ie(this.store.screenSize,[0,0])}}),i.setBindings({positionsTexture:this.currentPositionTexture,exitTexture:this.exitTexture});const r=this.device.beginRenderPass({framebuffer:e,clearColor:[0,0,0,0]});return i.draw(r),r.end(),!0}markFootprintsStale(){this.isPickingBufferStale=!0,this.isSizeTextureStale=!0}updateSizeTexture(){var e;const{device:i,store:{pointsTextureSize:n},data:r}=this;if(!n||r.pointsNumber===void 0)return;const o=new Float32Array(n*n*4);for(let s=0;s<r.pointsNumber;s++)o[s*4]=r.getResolvedPointFootprint(s),o[s*4+1]=!r.pointDrawsImage(s)&&((e=r.pointShapes)==null?void 0:e[s])===Vr.Square?1:0;(!this.sizeTexture||this.sizeTexture.width!==n||this.sizeTexture.height!==n)&&(this.sizeTexture&&!this.sizeTexture.destroyed&&this.sizeTexture.destroy(),this.sizeTexture=i.createTexture({width:n,height:n,format:"rgba32float"})),this.sizeTexture.copyImageData({data:o,bytesPerRow:q("rgba32float",n),mipLevel:0,x:0,y:0}),this.isSizeTextureStale=!1}markPositionsChanged(){this.positionVersion++}drawPointRing(e,i,n){const{config:r,store:o}=this;!this.drawHighlightedCommand||!this.drawHighlightedUniformStore||!this.currentPositionTexture||this.currentPositionTexture.destroyed||!this.pointStatusTexture||this.pointStatusTexture.destroyed||!this.exitTexture||this.exitTexture.destroyed||(this.drawHighlightedUniformStore.setUniforms({drawHighlightedUniforms:{...this.getRingSizeUniforms(i),transformationMatrix:o.transformationMatrix4x4,pointsTextureSize:o.pointsTextureSize??0,sizeScale:r.pointSizeScale,worldOrigin:o.worldOrigin,screenSize:ie(o.screenSize,[0,0]),scalePointsOnZoom:r.scalePointsOnZoom?1:0,pointIndex:i,maxPointSize:o.maxPointSize,color:pe(n,[0,0,0,1]),universalPointOpacity:r.pointOpacity,greyoutOpacity:r.pointGreyoutOpacity??-1,isDarkenGreyout:o.isDarkenGreyout??!1?1:0,backgroundColor:pe(o.backgroundColor,[0,0,0,1]),greyoutColor:pe(o.greyoutPointColor,[0,0,0,1]),animatePositions:this.shouldAnimatePointPositions?1:0,transitionProgress:this.transitionProgress,animateSizes:this.shouldAnimatePointSizes?1:0,pointDefaultSize:r.pointDefaultSize,width:.85,pixelRatio:r.pixelRatio}}),this.drawHighlightedCommand.setBindings({positionsTexture:this.currentPositionTexture,pointStatus:this.pointStatusTexture,exitTexture:this.exitTexture}),this.drawHighlightedCommand.draw(e))}getRingSizeUniforms(e){var i,n,r;const{data:o}=this,s=((i=o.pointSizes)==null?void 0:i[e])??NaN;return{sourceSize:((n=this.sourceSizeData)==null?void 0:n[e])??s,targetSize:s,imageSize:o.pointDrawsImage(e)?((r=o.pointImageSizes)==null?void 0:r[e])??0:0}}ensureDrawVariant(){var e,i;if(!this.drawCommand)return;const n=this.isStrokeVariantWanted,r=!!this.ringColorBuffer;this.isStrokeCompiled===n&&this.isRingColorCompiled===r||(this.drawCommand.destroy(),this.drawCommand=void 0,(e=this.drawCoreCommand)==null||e.destroy(),this.drawCoreCommand=void 0,(i=this.drawPickingCommand)==null||i.destroy(),this.drawPickingCommand=void 0,this.isOcclusionCullingActive=!1,this.isStrokeCompiled=n,this.isRingColorCompiled=r,n||this.destroyStrokeBuffers(),this.initPrograms())}destroyStrokeBuffers(){for(const e of[this.sourceStrokeColorBuffer,this.targetStrokeColorBuffer,this.sourceStrokeWidthBuffer,this.targetStrokeWidthBuffer])e&&!e.destroyed&&e.destroy();this.sourceStrokeColorBuffer=void 0,this.targetStrokeColorBuffer=void 0,this.previousStrokeColorData=void 0,this.sourceStrokeWidthBuffer=void 0,this.targetStrokeWidthBuffer=void 0,this.previousStrokeWidthData=void 0}getDrawCommandDefines(){return{USE_UNIFORM_BUFFERS:!0,...jc,...this.isStrokeCompiled&&{POINT_STROKE:!0},...this.isRingColorCompiled&&{POINT_RING_COLORS:!0}}}getDrawCommandModules(){return[Qo,Li,Yc,Cb,Zu]}getDrawCommandBufferLayout(){const e=this.isStrokeCompiled?[{name:"sourceStrokeColor",format:"float32x4"},{name:"targetStrokeColor",format:"float32x4"},{name:"sourceStrokeWidth",format:"float32"},{name:"targetStrokeWidth",format:"float32"}]:[];return[{name:"pointIndices",format:"float32x2"},{name:"sourceSize",format:"float32"},{name:"targetSize",format:"float32"},{name:"sourceColor",format:"float32x4"},{name:"targetColor",format:"float32x4"},{name:"shape",format:"float32"},{name:"imageIndex",format:"float32"},{name:"imageSize",format:"float32"},...e,...this.isRingColorCompiled?[{name:"pointRingColor",format:"float32x4"}]:[],{name:"renderRank",format:"float32"}]}getRingUniforms(){return{ringDefaultColor:pe(this.store.outlinedPointRingColor,[1,1,1,1]),ringDefaultShade:this.store.outlinedPointRingShade,ringContrast:Number.isFinite(this.config.outlinedPointRingContrast)?Math.min(1,Math.max(0,this.config.outlinedPointRingContrast)):Re.outlinedPointRingContrast}}getStrokeUniforms(){const{config:e,store:i}=this;return{strokeContrast:Math.min(1,Math.max(0,e.pointStrokeContrast)),strokeDefaultShade:i.pointDefaultStrokeShade,strokeDefaultWidth:Math.max(0,e.pointDefaultStrokeWidth),strokeDefaultColor:i.pointDefaultStrokeRgba??[0,0,0,1]}}ensurePositionTextures(e){(!this.currentPositionTexture||this.currentPositionTexture.width!==e||this.currentPositionTexture.height!==e)&&(this.currentPositionTexture&&!this.currentPositionTexture.destroyed&&this.currentPositionTexture.destroy(),this.currentPositionFbo&&!this.currentPositionFbo.destroyed&&this.currentPositionFbo.destroy(),this.currentPositionTexture=this.device.createTexture({width:e,height:e,format:"rgba32float"}),this.currentPositionFbo=this.device.createFramebuffer({width:e,height:e,colorAttachments:[this.currentPositionTexture]})),(!this.previousPositionTexture||this.previousPositionTexture.width!==e||this.previousPositionTexture.height!==e)&&(this.previousPositionTexture&&!this.previousPositionTexture.destroyed&&this.previousPositionTexture.destroy(),this.previousPositionFbo&&!this.previousPositionFbo.destroyed&&this.previousPositionFbo.destroy(),this.previousPositionTexture=this.device.createTexture({width:e,height:e,format:"rgba32float"}),this.previousPositionFbo=this.device.createFramebuffer({width:e,height:e,colorAttachments:[this.previousPositionTexture]}))}async waitForGpu(e=1e3){const i=this.device.createFence();let n;try{await Promise.race([i.signaled,new Promise(r=>{n=setTimeout(r,e)})])}finally{clearTimeout(n),i.destroy()}}writePositionTexture(e,i,n){e.copyImageData({data:i,bytesPerRow:q("rgba32float",n),mipLevel:0,x:0,y:0})}ensurePickingBuffer(){var e;const{device:i,store:n}=this,[r,o]=n.screenSize;if(!r||!o)return!1;const{width:s,height:a}=PT(r,o);return this.pickingTexture&&!this.pickingTexture.destroyed&&this.pickingTexture.width===s&&this.pickingTexture.height===a||((e=this.pickingReadback)==null||e.cancel(),this.issuedPickingWindow=void 0,this.pickingFbo&&!this.pickingFbo.destroyed&&this.pickingFbo.destroy(),this.pickingTexture&&!this.pickingTexture.destroyed&&this.pickingTexture.destroy(),this.pickingTexture=i.createTexture({width:s,height:a,format:"rgba32float",usage:O.SAMPLE|O.RENDER}),this.pickingFbo=i.createFramebuffer({width:s,height:a,colorAttachments:[this.pickingTexture],depthStencilAttachment:"depth16unorm"}),this.isPickingBufferStale=!0),!0}getCursorPickingWindow(){if(!this.pickingFbo||this.pickingFbo.destroyed)return;const[e,i]=this.store.screenSize;if(!(!e||!i))return CT(this.pickingFbo.width,this.pickingFbo.height,this.store.screenMousePosition[0],this.store.screenMousePosition[1],e,i)}ensureUpdatePositionProgram(){const{device:e,config:i,store:n}=this;this.updatePositionVertexCoordBuffer||(this.updatePositionVertexCoordBuffer=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])})),this.updatePositionUniformStore||(this.updatePositionUniformStore=new ee(e,{updatePositionUniforms:{uniformTypes:{friction:"f32",maxStep:"f32"},defaultUniforms:{friction:qc(i.simulationFriction),maxStep:n.stepGuard}}})),this.updatePositionCommand||(this.updatePositionCommand=new Z(e,{fs:Mb,vs:_e,topology:"triangle-strip",vertexCount:4,attributes:{vertexCoord:this.updatePositionVertexCoordBuffer},bufferLayout:[{name:"vertexCoord",format:"float32x2"}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{updatePositionUniforms:this.updatePositionUniformStore.getManagedUniformBuffer("updatePositionUniforms")},parameters:G}))}rescaleInitialNodePositions(){if(!this.data.pointPositions)return;const e=this.data.pointPositions,i=e.length/2,n=this.store.referenceLength,r=n,o=n*n*.001,s=n*.1,a=n*Math.max(1.2,Math.sqrt(i)/n),[l,c]=this.store.worldOrigin;let d=1/0,u=-1/0,h=1/0,p=-1/0;for(let T=0;T<e.length;T+=2){const R=e[T],w=e[T+1];Ue(e,T/2)||(d=Math.min(d,R),u=Math.max(u,R),h=Math.min(h,w),p=Math.max(p,w))}if(!Number.isFinite(d)){this.scaleX=void 0,this.scaleY=void 0;return}const g=u-d,y=p-h,P=Math.max(g,y);if(P===0){this.scaleX=T=>T-d+l,this.scaleY=T=>T-h+c;for(let T=0;T<i;T++)Ue(e,T)||(this.data.pointPositions[T*2]=this.scaleX(e[T*2]),this.data.pointPositions[T*2+1]=this.scaleY(e[T*2+1]));return}if(P>r){this.scaleX=void 0,this.scaleY=void 0;return}const b=i>o?a:s,k=b/P,I=(P-g)/2*k+(l-b/2),x=(P-y)/2*k+(c-b/2);this.scaleX=T=>(T-d)*k+I,this.scaleY=T=>(T-h)*k+x;for(let T=0;T<i;T++)Ue(e,T)||(this.data.pointPositions[T*2]=this.scaleX(e[T*2]),this.data.pointPositions[T*2+1]=this.scaleY(e[T*2+1]))}writeIndexBuffer(e,i){return!e||e.destroyed||e.byteLength!==i.byteLength?(e&&!e.destroyed&&e.destroy(),this.device.createBuffer({data:i,usage:U.INDEX|U.COPY_DST})):(e.write(i),e)}getDrawUniforms(){const{data:e,config:i,store:n}=this,r={ratio:i.pixelRatio,transformationMatrix:n.transformationMatrix4x4,pointsTextureSize:n.pointsTextureSize??0,sizeScale:i.pointSizeScale,worldOrigin:n.worldOrigin,screenSize:ie(n.screenSize,[0,0]),greyoutColor:pe(n.greyoutPointColor,[-1,-1,-1,-1]),backgroundColor:pe(n.backgroundColor,[0,0,0,1]),scalePointsOnZoom:i.scalePointsOnZoom?1:0,maxPointSize:n.maxPointSize,isDarkenGreyout:n.isDarkenGreyout??!1?1:0,hasImages:this.imageCount>0?1:0,imageCount:this.imageCount,imageAtlasCoordsTextureSize:this.imageAtlasCoordsTextureSize??0,transitionProgress:this.transitionProgress,animateColors:this.shouldAnimatePointColors?1:0,animateSizes:this.shouldAnimatePointSizes?1:0,animatePositions:this.shouldAnimatePointPositions?1:0,pointDefaultColor:pe(e.defaultRgba,[0,0,0,1]),pointDefaultSize:i.pointDefaultSize,pointsNumber:e.pointsNumber??0,...this.getStrokeUniforms(),...this.getRingUniforms(),animateStrokeColors:this.shouldAnimateStrokeColors?1:0,animateStrokeWidths:this.shouldAnimateStrokeWidths?1:0},o={greyoutOpacity:i.pointGreyoutOpacity??-1,pointOpacity:i.pointOpacity,isDarkenGreyout:n.isDarkenGreyout??!1?1:0,backgroundColor:pe(n.backgroundColor,[0,0,0,1]),outlineWidth:.9,renderMode:0};return{vertex:r,fragment:o}}getDrawTextureBindings(){return{positionsTexture:this.currentPositionTexture,pointStatus:this.pointStatusTexture,exitTexture:this.exitTexture,imageAtlasTexture:this.imageAtlasTexture,imageAtlasCoords:this.imageAtlasCoordsTexture}}getDrawCommandAttributes(){return{...this.drawPointIndices&&{pointIndices:this.drawPointIndices},...this.sourceSizeBuffer&&{sourceSize:this.sourceSizeBuffer},...this.targetSizeBuffer&&{targetSize:this.targetSizeBuffer},...this.sourceColorBuffer&&{sourceColor:this.sourceColorBuffer},...this.targetColorBuffer&&{targetColor:this.targetColorBuffer},...this.shapeBuffer&&{shape:this.shapeBuffer},...this.imageIndicesBuffer&&{imageIndex:this.imageIndicesBuffer},...this.imageSizesBuffer&&{imageSize:this.imageSizesBuffer},...this.sourceStrokeColorBuffer&&{sourceStrokeColor:this.sourceStrokeColorBuffer},...this.targetStrokeColorBuffer&&{targetStrokeColor:this.targetStrokeColorBuffer},...this.sourceStrokeWidthBuffer&&{sourceStrokeWidth:this.sourceStrokeWidthBuffer},...this.targetStrokeWidthBuffer&&{targetStrokeWidth:this.targetStrokeWidthBuffer},...this.ringColorBuffer&&{pointRingColor:this.ringColorBuffer},...this.renderRankBuffer&&{renderRank:this.renderRankBuffer}}}}class Xb{constructor(e){this.isDestroyed=!1,this.gatheredVersion=-1,this.cachedVersion=-1,this.cachedPointList=-1,this.issuedVersion=-1,this.issuedPointList=-1,this.isReadbackWanted=!1,this.lastReadStep=-1,this.indices=[...e]}get hasPendingReadback(){var e;return((e=this.readback)==null?void 0:e.inFlight)??!1}get isReadbackPending(){var e;return((e=this.readback)==null?void 0:e.isPending)??!1}cancelReadback(){var e;(e=this.readback)!=null&&e.inFlight&&(this.readback.cancel(),this.issuedVersion=-1)}positions(e){var i,n;const{host:r}=this;if(!r||!this.indices.length)return new Map;this.resolveReadback();const o=r.positionVersion,s=r.pointListVersion,a=r.stepVersion,l=a-this.lastReadStep>Lu;return this.lastReadStep=a,this.cached&&this.cachedVersion===o&&this.cachedPointList===s?this.cached:e!=null&&e.nonBlocking&&this.cached&&!l?(this.cachedPointList!==s&&this.dropGonePoints(),this.isReadbackWanted=!0,this.issuedVersion!==o&&!(((i=r.requestTick)==null?void 0:i.call(r))??!1)&&this.requestReadback(),this.cached):!this.positionsFbo||this.positionsFbo.destroyed?new Map:(this.isReadbackWanted=!1,(n=this.readback)==null||n.cancel(),this.gather(),this.cached=this.buildMap(ze(r.device,this.positionsFbo)),this.cachedVersion=o,this.cachedPointList=s,this.issuedVersion=o,this.cached)}positionsArray(){const{host:e,indices:i}=this;if(!e||!i.length||!this.positionsFbo||this.positionsFbo.destroyed)return[];const n=new Array(i.length*2);this.gather();const r=ze(e.device,this.positionsFbo);for(let o=0,s=i.length;o<s;o+=1){const a=i[o],l=!e.data.isPointIndex(a)||e.data.pointPositions!==void 0&&Ue(e.data.pointPositions,a);n[o*2]=l?NaN:r[o*4],n[o*2+1]=l?NaN:r[o*4+1]}return n}setIndices(e){var i;this.indices=[...e],this.cached=void 0,this.cachedVersion=-1,this.issuedVersion=-1,this.isReadbackWanted=!1,(i=this.readback)==null||i.destroy(),this.readback=void 0,this.allocate()}destroy(){if(this.isDestroyed)return;this.isDestroyed=!0;const{host:e}=this;this.release(),e==null||e.removeTracker(this)}attach(e){return this.isDestroyed?!1:(this.host=e,this.allocate(),!0)}release(){var e;(e=this.readback)==null||e.destroy(),this.readback=void 0,this.positionsFbo&&!this.positionsFbo.destroyed&&this.positionsFbo.destroy(),this.positionsFbo=void 0,this.indicesTexture&&!this.indicesTexture.destroyed&&this.indicesTexture.destroy(),this.indicesTexture=void 0,this.cached=void 0,this.host=void 0}gather(){const{host:e}=this;!e||!this.indices.length||this.gatheredVersion!==e.positionVersion&&(!this.indicesTexture||this.indicesTexture.destroyed||!this.positionsFbo||this.positionsFbo.destroyed||e.gatherTrackedPositions(this.indicesTexture,this.positionsFbo)&&(this.gatheredVersion=e.positionVersion))}requestReadback(){const{host:e}=this;if(!e||!this.isReadbackWanted||!this.indices.length)return;const i=e.positionVersion;if(this.issuedVersion===i||!this.positionsFbo||this.positionsFbo.destroyed)return;const n=e.device.gl,r=this.positionsFbo.handle;if(!n||!r)return;this.gather();const{width:o,height:s}=this.positionsFbo;this.readback||(this.readback=new vi(n,o*s*4)),this.readback.issue(r,0,0,o,s)&&(this.issuedVersion=i,this.issuedPointList=e.pointListVersion,this.isReadbackWanted=!1)}resolveReadback(){var e;const{host:i}=this;if(!i||!((e=this.readback)!=null&&e.inFlight))return;if(this.issuedPointList!==i.pointListVersion){this.readback.cancel(),this.issuedVersion=-1,this.isReadbackWanted=!0;return}const n=this.readback.poll();n?(this.cached=this.buildMap(n),this.cachedVersion=this.issuedVersion,this.cachedPointList=this.issuedPointList):this.readback.inFlight||(this.issuedVersion=-1)}allocate(){const{host:e,indices:i}=this;if(!e||!i.length)return;const n=Math.ceil(Math.sqrt(i.length)),r=new Float32Array(n*n*4).fill(-1);for(const[o,s]of i.entries())r[o*4]=s;(!this.indicesTexture||this.indicesTexture.destroyed||this.indicesTexture.width!==n)&&(this.indicesTexture&&!this.indicesTexture.destroyed&&this.indicesTexture.destroy(),this.indicesTexture=e.device.createTexture({width:n,height:n,format:"rgba32float"})),this.indicesTexture.copyImageData({data:r,bytesPerRow:q("rgba32float",n),mipLevel:0,x:0,y:0}),(!this.positionsFbo||this.positionsFbo.destroyed||this.positionsFbo.width!==n)&&(this.positionsFbo&&!this.positionsFbo.destroyed&&this.positionsFbo.destroy(),this.positionsFbo=e.device.createFramebuffer({width:n,height:n,colorAttachments:["rgba32float"]})),this.gatheredVersion=-1,this.gather()}dropGonePoints(){const{host:e,cached:i}=this;if(!e||!i)return;const n=new Map;for(const[r,o]of i)e.data.isPointIndex(r)&&(e.data.pointPositions&&Ue(e.data.pointPositions,r)||n.set(r,o));this.cached=n,this.cachedPointList=e.pointListVersion}buildMap(e){const{host:i,indices:n}=this,r=new Map;if(!i)return r;for(let o=0,s=n.length;o<s;o+=1){const a=n[o],l=e[o*4],c=e[o*4+1];l===void 0||c===void 0||i.data.isPointIndex(a)&&(i.data.pointPositions&&Ue(i.data.pointPositions,a)||r.set(a,[l,c]))}return r}}class rh{constructor(e,i,n){if(this.isReady=!1,this.isPointPositionsUpdateNeeded=!1,this.isPointSizeUpdateNeeded=!1,this.isForceManyBodyUpdateNeeded=!1,this.isForceLinkUpdateNeeded=!1,this.isForceCenterUpdateNeeded=!1,this.isForceAttractorUpdateNeeded=!1,this.isPointClusterUpdateNeeded=!1,this.isForceCollisionReady=!1,this._isDestroyed=!1,n?this.config=n:(this.config=ha(),e&&Ki(this.config,e)),this.store=new dT,this.store.adjustSpaceSize(this.config.spaceSize),this.data=new uT(this.config),i)this.deviceInitPromise=i,this.shouldDestroyDevice=!1;else{const o=document.createElement("canvas");this.deviceInitPromise=this.createDevice(o),this.shouldDestroyDevice=!0}const r=this.deviceInitPromise.then(o=>{var s;return this._isDestroyed?(this.shouldDestroyDevice&&((s=o.canvasContext)==null||s.destroy(),o.destroy()),o):(this._device=o,this.store.setWebGLMaxTextureSize(o.limits.maxTextureDimension2D),this.store.maxPointSize=sa(o,this.config.pixelRatio),this.store.isSimulationRunning=this.config.enableSimulation,this.points=new $b(o,this.config,this.store,this.data),this.points.withHostState=a=>this.withExternalDeviceState(a),this.config.enableSimulation&&this.ensureSimulationModules(),this.clusters=new Pb(o,this.config,this.store,this.data,this.points),this.config.randomSeed!==void 0&&this.store.addRandomSeed(this.config.randomSeed),this.isReady=!0,o)}).catch(o=>{throw this._device=void 0,this.isReady=!1,console.error("Device initialization failed:",o),o});this.ready=r.then(()=>{})}get device(){return this._device}get ownsDevice(){return this.shouldDestroyDevice}get progress(){return this._isDestroyed?0:this.store.simulationProgress}get isSimulationRunning(){return this._isDestroyed?!1:this.store.isSimulationRunning}get hasPendingCentroidReadback(){var e;return((e=this.clusters)==null?void 0:e.hasPendingCentroidReadback)??!1}get hasPendingOccupancyReadback(){var e;return((e=this.forceManyBody)==null?void 0:e.hasPendingOccupancyReadback)??!1}get isReadbackPending(){var e,i,n;return(((e=this.points)==null?void 0:e.isReadbackPending)??!1)||(((i=this.clusters)==null?void 0:i.isCentroidReadbackPending)??!1)||(((n=this.forceManyBody)==null?void 0:n.isOccupancyReadbackPending)??!1)}restartOccupancyMeasurement(){var e;(e=this.forceManyBody)==null||e.restartOccupancyMeasurement()}cancelPendingReadbacks(){var e,i,n;(e=this.points)==null||e.cancelPendingReadbacks(),(i=this.clusters)==null||i.cancelCentroidReadback(),(n=this.forceManyBody)==null||n.cancelOccupancyReadback()}setConfig(e){var i;if(this._isDestroyed||(_r(e),this.ensureDevice(()=>this.setConfig(e))))return;const n={...this.config};Ki(this.config,e,!0),this.applyEnableSimulationConfigChange(n),n.simulationRepulsionSamples!==this.config.simulationRepulsionSamples&&this.restartOccupancyMeasurement(),n.pointDefaultSize!==this.config.pointDefaultSize&&(this.data.updatePointSize(),(i=this.points)==null||i.updateSize()),(n.simulationCollisionRadius!==this.config.simulationCollisionRadius||n.simulationCollisionPadding!==this.config.simulationCollisionPadding||(this.config.simulationCollisionRadius===void 0||this.config.simulationCollisionRadius===0)&&n.pointDefaultSize!==this.config.pointDefaultSize)&&(this.isForceCollisionReady=!1),n.spaceSize!==this.config.spaceSize&&(this.store.adjustSpaceSize(this.config.spaceSize),this.update(this.store.isSimulationRunning?this.store.alpha:0))}setPointPositions(e,i){this._isDestroyed||this.ensureDevice(()=>this.setPointPositions(e,i))||(this.data.inputPointPositions=e,this.points&&(this.points.shouldSkipRescale=i),this.isPointPositionsUpdateNeeded=!0,this.isPointSizeUpdateNeeded=!0,this.isPointClusterUpdateNeeded=!0,this.isForceManyBodyUpdateNeeded=!0,this.isForceLinkUpdateNeeded=!0,this.isForceCenterUpdateNeeded=!0,this.isForceAttractorUpdateNeeded=!0)}setPointSizes(e){this._isDestroyed||this.ensureDevice(()=>this.setPointSizes(e))||(this.data.inputPointSizes=e,this.isPointSizeUpdateNeeded=!0)}setLinks(e){this._isDestroyed||this.ensureDevice(()=>this.setLinks(e))||(this.data.inputLinks=e,this.isForceLinkUpdateNeeded=!0)}setLinkStrength(e){this._isDestroyed||this.ensureDevice(()=>this.setLinkStrength(e))||(this.data.inputLinkStrength=e,this.isForceLinkUpdateNeeded=!0)}setPointClusters(e){this._isDestroyed||this.ensureDevice(()=>this.setPointClusters(e))||(this.data.inputPointClusters=e,this.isPointClusterUpdateNeeded=!0)}setClusterPositions(e){this._isDestroyed||this.ensureDevice(()=>this.setClusterPositions(e))||(this.data.inputClusterPositions=e,this.isPointClusterUpdateNeeded=!0)}setPointClusterStrength(e){this._isDestroyed||this.ensureDevice(()=>this.setPointClusterStrength(e))||(this.data.inputClusterStrength=e,this.isPointClusterUpdateNeeded=!0)}setPointAttractors(e){this._isDestroyed||this.ensureDevice(()=>this.setPointAttractors(e))||(this.data.inputPointAttractors=e,this.isForceAttractorUpdateNeeded=!0)}setPointAttractorStrength(e){this._isDestroyed||this.ensureDevice(()=>this.setPointAttractorStrength(e))||(this.data.inputPointAttractorStrength=e,this.isForceAttractorUpdateNeeded=!0)}setPinnedPoints(e){var i;if(this._isDestroyed||this.ensureDevice(()=>this.setPinnedPoints(e)))return;const n=e==null?void 0:e.filter(o=>Number.isInteger(o)&&o>=0),r=n&&n.length>0?[...new Set(n)]:void 0;this.data.inputPinnedPoints=r,(i=this.points)==null||i.updatePinnedStatus()}setPinnedPoint(e,i){var n;if(this._isDestroyed||this.ensureDevice(()=>this.setPinnedPoint(e,i))||!Number.isInteger(e)||e<0)return;const r=new Set(this.data.inputPinnedPoints);i?r.add(e):r.delete(e),this.data.inputPinnedPoints=r.size>0?[...r]:void 0,(n=this.points)==null||n.setPointPinnedStatus(e,i)}isPointPinned(e){var i;return this._isDestroyed?!1:((i=this.data.inputPinnedPoints)==null?void 0:i.includes(e))??!1}setPointPosition(e,i,n){this.setPointPositionsByIndices([e],[i,n])}setPointPositionsByIndices(e,i){if(this._isDestroyed||this.ensureDevice(()=>this.setPointPositionsByIndices(e,i)))return;if(e.length*2!==i.length){console.warn(`setPointPositionsByIndices: expected ${e.length*2} coordinates for ${e.length} indices, got ${i.length}. Call ignored.`);return}const n=this.points;n&&this.withExternalDeviceState(()=>{n.setPointPositionsByIndices(e,i),n.gatherTrackers()})}applyData(e){this._isDestroyed||this.ensureDevice(()=>this.applyData(e))||this.update(e)}start(e=1){var i,n;if(this._isDestroyed||this.ensureDevice(()=>this.start(e))||!this.config.enableSimulation||!this.data.pointsNumber)return;const r=this.store.isSimulationRunning;this.store.isSimulationRunning=!0,this.store.simulationProgress=0,this.store.alpha=e,r||(n=(i=this.config).onSimulationStart)==null||n.call(i)}stop(){var e,i;if(this._isDestroyed||this.ensureDevice(()=>this.stop()))return;const n=this.store.isSimulationRunning||this.store.alpha>0||this.store.simulationProgress>0;this.store.isSimulationRunning=!1,this.store.simulationProgress=0,this.store.alpha=0,n&&((i=(e=this.config).onSimulationEnd)==null||i.call(e))}pause(){var e,i;this._isDestroyed||this.ensureDevice(()=>this.pause())||this.store.isSimulationRunning&&(this.store.isSimulationRunning=!1,(i=(e=this.config).onSimulationPause)==null||i.call(e))}unpause(){var e,i;this._isDestroyed||this.ensureDevice(()=>this.unpause())||this.config.enableSimulation&&(this.store.isSimulationRunning||(this.store.isSimulationRunning=!0,(i=(e=this.config).onSimulationUnpause)==null||i.call(e)))}step(){this._isDestroyed||this.ensureDevice(()=>this.step())||this.config.enableSimulation&&this.store.pointsTextureSize&&(this.runSimulationStep(!0),this.store.alpha<hi&&this.store.isSimulationRunning&&this.end())}getPointPositions(){return Array.from(this.getPointPositionsArray())}getPointPositionsArray(e){if(this._isDestroyed||!this._device||!this.points)return new Float32Array(0);if(this.data.pointsNumber===void 0||!this.points.currentPositionFbo)return new Float32Array(0);const i=ze(this._device,this.points.currentPositionFbo);return this.composePointPositions(i,e)}async getPointPositionsAsync(e){if(this._isDestroyed||!this._device||!this.points)return new Float32Array(0);if(this.data.pointsNumber===void 0)return new Float32Array(0);const i=await this.points.readPositionPixelsAsync();return!i||this._isDestroyed?new Float32Array(0):this.composePointPositions(i,e)}getPointPositionTexture(){if(this._isDestroyed||!this.points)return;const e=this.points.currentPositionTexture;if(!(!e||e.destroyed||!this.store.pointsTextureSize))return{texture:e,pointCount:this.data.pointsNumber??0,textureSize:this.store.pointsTextureSize,version:this.points.positionVersion}}trackPoints(e){const i=new Xb(e);if(this._isDestroyed)return i;const n=()=>{var r;return(r=this.points)==null?void 0:r.addTracker(i)};return this.isReady?n():this.ensureDevice(n),i}getClusterPositions(e){if(this._isDestroyed||!this._device||!this.clusters)return[];if(this.data.pointClusters===void 0||this.clusters.clusterCount===void 0)return[];const i=this.clusters;return this.withExternalDeviceState(()=>{var n,r;e!=null&&e.nonBlocking&&i.resolveCentroidReadback();const o=i.getCentroidPositions(e==null?void 0:e.nonBlocking);return e!=null&&e.nonBlocking&&i.needsCentroidReadback&&!(((r=(n=this.points)==null?void 0:n.requestTick)==null?void 0:r.call(n))??!1)&&i.requestCentroidReadback(),o})}collectReadbacks(e){var i,n,r,o,s;(i=this.points)==null||i.resolveTrackedPositionsReadback(),(n=this.points)==null||n.resolveSampledReadback(),(r=this.clusters)==null||r.resolveCentroidReadback(),e===void 0?(o=this.forceManyBody)==null||o.cancelOccupancyReadback():(s=this.forceManyBody)==null||s.collectOccupancy(e)}issueReadbacks(){var e,i,n,r;(e=this.points)==null||e.requestTrackedPositionsReadback(),(i=this.points)==null||i.requestSampledReadback(),(n=this.clusters)==null||n.requestCentroidReadback(),(r=this.forceManyBody)==null||r.issueOccupancy()}destroy(){var e,i,n,r;this._isDestroyed||(this._isDestroyed=!0,this.isReady=!1,(e=this.points)==null||e.destroy(),(i=this.clusters)==null||i.destroy(),this.destroySimulationModules(),(n=this.forceMouse)==null||n.destroy(),this.forceMouse=void 0,this._device&&this.shouldDestroyDevice&&(this._device.beginRenderPass({clearColor:this.store.backgroundColor,clearDepth:1,clearStencil:0}).end(),this._device.submit(),(r=this._device.canvasContext)==null||r.destroy(),this._device.destroy()))}updateTextureSizes(){this.store.pointsTextureSize=Math.ceil(Math.sqrt(this.data.pointsNumber??0)),this.store.linksTextureSize=Math.ceil(Math.sqrt(this.data.linksNumber??0))}applyDataUpdates(){var e,i,n,r,o,s;const a=this.isPointPositionsUpdateNeeded;return this.points?(this.config.enableSimulation&&this.points.ensureSimulationResources(),this.isPointPositionsUpdateNeeded&&this.points.updatePositions(),this.isPointSizeUpdateNeeded&&this.points.updateSize(),this.isForceManyBodyUpdateNeeded&&((e=this.forceManyBody)==null||e.create()),(this.isForceManyBodyUpdateNeeded||this.isPointSizeUpdateNeeded)&&(this.isForceCollisionReady=!1),this.isForceLinkUpdateNeeded&&((i=this.forceLinkIncoming)==null||i.create(Is.INCOMING),(n=this.forceLinkOutgoing)==null||n.create(Is.OUTGOING)),this.isForceCenterUpdateNeeded&&((r=this.forceCenter)==null||r.create()),this.isForceAttractorUpdateNeeded&&(this.data.updateAttractors(),(o=this.forceAttractor)==null||o.create()),this.isPointClusterUpdateNeeded&&((s=this.clusters)==null||s.create()),this.isPointPositionsUpdateNeeded=!1,this.isPointSizeUpdateNeeded=!1,this.isForceManyBodyUpdateNeeded=!1,this.isForceLinkUpdateNeeded=!1,this.isForceCenterUpdateNeeded=!1,this.isForceAttractorUpdateNeeded=!1,this.isPointClusterUpdateNeeded=!1,{positionsUpdated:a}):{positionsUpdated:!1}}initPrograms(){var e,i,n,r,o,s,a;this._isDestroyed||!this.points||!this.clusters||(this.points.initPrograms(),(e=this.forceGravity)==null||e.initPrograms(),(i=this.forceManyBody)==null||i.initPrograms(),(n=this.forceCenter)==null||n.initPrograms(),(r=this.forceLinkIncoming)==null||r.initPrograms(),(o=this.forceLinkOutgoing)==null||o.initPrograms(),(s=this.forceMouse)==null||s.initPrograms(),(a=this.forceAttractor)==null||a.initPrograms(),this.clusters.initPrograms())}runSimulationStep(e=!1,i){var n;return i!=null&&i.held||(n=this.forceManyBody)==null||n.cancelOccupancyReadback(),this.config.enableSimulation?this.withExternalDeviceState(()=>this.runStepPasses(e,i)):!1}end(){var e,i;this.store.isSimulationRunning=!1,this.store.simulationProgress=1,(i=(e=this.config).onSimulationEnd)==null||i.call(e)}withExternalDeviceState(e){const i=this._device;if(this.shouldDestroyDevice||!i)return e();const n=i.gl,r=n?Wr.get(n):void 0,o=(r==null?void 0:r.stateStack.length)??0;try{return i.withParametersWebGL({blend:!1,depthTest:!1,depthMask:!0,scissorTest:!1,stencilTest:!1,cull:!1,colorMask:[!0,!0,!0,!0],nocatch:!0},e)}finally{if(r)for(;r.stateStack.length>o;)r.pop()}}ensureSimulationModules(){!this._device||!this.points||(this.forceGravity||(this.forceGravity=new XT(this._device,this.config,this.store,this.data,this.points)),this.forceCenter||(this.forceCenter=new MT(this._device,this.config,this.store,this.data,this.points)),this.forceManyBody||(this.forceManyBody=new xb(this._device,this.config,this.store,this.data,this.points)),this.forceLinkIncoming||(this.forceLinkIncoming=new zc(this._device,this.config,this.store,this.data,this.points)),this.forceLinkOutgoing||(this.forceLinkOutgoing=new zc(this._device,this.config,this.store,this.data,this.points)),this.forceMouse||(this.forceMouse=new yb(this._device,this.config,this.store,this.data,this.points)),this.forceCollision||(this.forceCollision=new HT(this._device,this.config,this.store,this.data,this.points)),this.forceAttractor||(this.forceAttractor=new IT(this._device,this.config,this.store,this.data,this.points)))}destroySimulationModules(){var e,i,n,r,o,s,a,l,c;(e=this.forceGravity)==null||e.destroy(),this.forceGravity=void 0,(i=this.forceCenter)==null||i.destroy(),this.forceCenter=void 0,(n=this.forceManyBody)==null||n.destroy(),this.forceManyBody=void 0,(r=this.forceLinkIncoming)==null||r.destroy(),this.forceLinkIncoming=void 0,(o=this.forceLinkOutgoing)==null||o.destroy(),this.forceLinkOutgoing=void 0,(s=this.forceMouse)==null||s.destroy(),this.forceMouse=void 0,(a=this.forceCollision)==null||a.destroy(),this.forceCollision=void 0,(l=this.forceAttractor)==null||l.destroy(),this.forceAttractor=void 0,this.isForceCollisionReady=!1,(c=this.points)==null||c.destroySimulationResources()}markForcesDirty(){this.isForceManyBodyUpdateNeeded=!0,this.isForceLinkUpdateNeeded=!0,this.isForceCenterUpdateNeeded=!0,this.isForceAttractorUpdateNeeded=!0}invalidateCollisionResources(){this.isForceCollisionReady=!1}runStepPasses(e,i){var n,r,o,s,a,l,c,d,u,h,p,g,y,P,b,k,I,x,T,R,w,F,L,Y,K,z,j,v,N,A,M,H,$,W,J;const{config:{simulationGravity:ce,simulationCenter:Ce,simulationCollision:de},store:{isSimulationRunning:Fe}}=this;i!=null&&i.applyMouseRepulsion&&((n=this.points)==null||n.swapFbo(),(r=this.forceMouse)==null||r.run(),(o=this.points)==null||o.updatePosition());const Me=e||Fe&&!(i!=null&&i.blockedByInteraction);if(Me){de&&!this.isForceCollisionReady&&((s=this.forceCollision)==null||s.create(),(a=this.forceCollision)==null||a.initPrograms(),this.isForceCollisionReady=!0);const we=de?(l=this.forceCollision)==null?void 0:l.resolvedSizeTexture:void 0;if(ce&&((c=this.points)==null||c.swapFbo(),(d=this.forceGravity)==null||d.run(),(u=this.points)==null||u.updatePosition()),Ce&&((h=this.points)==null||h.swapFbo(),(p=this.forceCenter)==null||p.run(),(g=this.points)==null||g.updatePosition()),(y=this.points)==null||y.swapFbo(),(P=this.forceManyBody)==null||P.run((i==null?void 0:i.held)===!0),(b=this.points)==null||b.updatePosition(),this.store.linksTextureSize&&((k=this.points)==null||k.swapFbo(),(I=this.forceLinkIncoming)==null||I.run(we),(x=this.points)==null||x.updatePosition(),(T=this.points)==null||T.swapFbo(),(R=this.forceLinkOutgoing)==null||R.run(we),(w=this.points)==null||w.updatePosition()),(this.data.pointClusters||this.data.clusterPositions)&&((F=this.points)==null||F.swapFbo(),(L=this.clusters)==null||L.run(),(Y=this.points)==null||Y.updatePosition()),(K=this.forceAttractor)!=null&&K.isActive&&((z=this.points)==null||z.swapFbo(),this.forceAttractor.run(),(j=this.points)==null||j.updatePosition()),de){const Oe=this.config.simulationCollisionIterations,re=Number.isFinite(Oe)?Math.max(1,Math.floor(Oe)):1;for(let hn=0;hn<re;hn++)(v=this.points)==null||v.swapFbo(),(N=this.forceCollision)==null||N.run(),(A=this.points)==null||A.updatePosition(1)}this.store.alpha+=this.store.addAlpha(this.config.simulationDecay),i!=null&&i.applyMouseRepulsion&&(this.store.alpha=Math.max(this.store.alpha,.1)),this.store.simulationProgress=Math.sqrt(Math.min(1,hi/this.store.alpha)),this.points&&(this.points.stepVersion+=1),(W=($=this.config).onSimulationTick)==null||W.call($,this.store.alpha,(M=this.store.hoveredPoint)==null?void 0:M.index,(H=this.store.hoveredPoint)==null?void 0:H.position)}return(J=this.points)==null||J.gatherTrackers(),Me}applyEnableSimulationConfigChange(e){var i,n,r,o;if(e.enableSimulation===this.config.enableSimulation)return;if(this.config.enableSimulation){this.ensureSimulationModules(),this.markForcesDirty(),this.update(1),this.store.simulationProgress=0,this.store.isSimulationRunning=!0,(n=(i=this.config).onSimulationStart)==null||n.call(i);return}const s=this.store.isSimulationRunning||this.store.alpha>0||this.store.simulationProgress>0;this.store.isSimulationRunning=!1,this.store.alpha=0,this.store.simulationProgress=0,s&&((o=(r=this.config).onSimulationEnd)==null||o.call(r)),this.destroySimulationModules()}update(e=this.store.alpha){this.data.update(),this.updateTextureSizes(),this.applyDataUpdates(),this.initPrograms(),this.store.alpha=e}ensureDevice(e){return this.isReady?!1:(this.ready.then(()=>{this._isDestroyed||e()}).catch(i=>{console.error("Device initialization failed",i)}),!0)}async createDevice(e){return await Px.createDevice({type:"webgl",adapters:[Q_],webgl:{antialias:!1},createCanvasContext:{canvas:e,useDevicePixels:this.config.pixelRatio,autoResize:!0,width:void 0,height:void 0}})}composePointPositions(e,i){const n=this.data.pointsNumber??0,r=i&&i.length>=n*2?i:new Float32Array(n*2);for(let o=0;o<n;o+=1){if(this.data.pointPositions&&Ue(this.data.pointPositions,o)){r[o*2]=NaN,r[o*2+1]=NaN;continue}r[o*2]=e[o*4+0],r[o*2+1]=e[o*4+1]}return r}}const Yb=500,Zc=10;class Kb{constructor(e,i,n){this.config=ha(),this.isReady=!1,this.requestAnimationFrameId=0,this.readbackWaitTimeoutId=0,this.readbackWaitStartedAt=0,this._shouldSyncScreenSize=!1,this.isRightClickMouse=!1,this._longPressStartX=0,this._longPressStartY=0,this._shouldSuppressNextClick=!1,this._instanceId=Hu(),this._findHoveredItemExecutionCount=0,this._isPointerOnCanvas=!1,this._lastMouseX=0,this._lastMouseY=0,this._lastCheckedMouseX=0,this._lastCheckedMouseY=0,this._shouldForceHoverDetection=!1,this._lastPickingMatrix=[],this._isFirstRenderAfterInit=!0,this.isPointColorUpdateNeeded=!1,this.isPointStrokeColorUpdateNeeded=!1,this.isPointRingColorUpdateNeeded=!1,this.isPointStrokeWidthUpdateNeeded=!1,this.isPointShapeUpdateNeeded=!1,this.isPointImageIndicesUpdateNeeded=!1,this.isLinksUpdateNeeded=!1,this.isLinkColorUpdateNeeded=!1,this.isLinkWidthUpdateNeeded=!1,this.isLinkArrowUpdateNeeded=!1,this.isLinkStyleUpdateNeeded=!1,this.isPointImageSizesUpdateNeeded=!1,this._isDestroyed=!1,i&&Ki(this.config,i),this._isHeadless=!e,this.simulation=new rh(void 0,n,this.config),this.store=this.simulation.store,this.graph=this.simulation.data,this.zoomInstance=new wT(this.store,this.config),this.transition=new fT(this.config),this.dragInstance=new kT(this.store,this.config,this.transition);const r=this.simulation.ready.then(async()=>{const o=this.simulation.device;if(!(this._isDestroyed||!o)){if(this.device=o,!this._isHeadless){const s=this.validateDevice(o);n&&s.setProps({useDevicePixels:this.config.pixelRatio}),this.store.div=e;const a=s.canvas;if(a.parentNode!==this.store.div&&(a.parentNode&&a.parentNode.removeChild(a),this.store.div.appendChild(a)),this.addAttribution(),a.style.width="100%",a.style.height="100%",this.canvas=a,this.updateCanvasTouchAction(),await Promise.race([s.initialized,new Promise(l=>{setTimeout(l,500)})]),this._isDestroyed)return;typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>{this._shouldSyncScreenSize=!0,this.requestRender()}),this.resizeObserver.observe(this.canvas))}this._isHeadless||this.initInteractions(),this.points=this.simulation.points,this.points&&(this.points.transition=this.transition),this.points&&(this.points.requestTick=()=>this._isHeadless||!this.config.enableRenderLoop?!1:(this.requestRender(),!0)),this.lines=new RT(o,this.config,this.store,this.graph,this.points),this.store.backgroundColor=We(this.config.backgroundColor),this.store.setHoveredPointRingColor(this.config.hoveredPointRingColor),this.store.setFocusedPointRingColor(this.config.focusedPointRingColor),this.config.focusedPointIndex!==void 0&&this.store.setFocusedPoint(this.config.focusedPointIndex),this.store.setGreyoutPointColor(this.config.pointGreyoutColor),this.store.setOutlinedPointRingColor(this.config.outlinedPointRingColor),this.store.setPointDefaultStrokeColor(this.config.pointDefaultStrokeColor),this.store.setHoveredLinkColor(this.config.hoveredLinkColor),this.store.updateLinkHoveringEnabled(this.config),!this._isHeadless&&this.config.showFPSMonitor&&(this.fpsMonitor=new Nc(this.canvas,this.store.div)),this.isReady=!0,this.setZoomLevel(this.config.initialZoomLevel??1)}}).catch(o=>{throw this.device=void 0,this.isReady=!1,console.error("Device initialization failed:",o),o});this.ready=r.then(()=>{})}get progress(){return this._isDestroyed?0:this.store.simulationProgress}get isSimulationRunning(){return this._isDestroyed?!1:this.store.isSimulationRunning}get maxPointSize(){return this._isDestroyed?0:this.store.maxPointSize}setConfig(e){if(this._isDestroyed||(_r(e),this.ensureDevice(()=>this.setConfig(e))))return;const i={...this.config};pT(this.config),Ki(this.config,e),this.preserveInitOnlyFields(i),this.graph.invalidateLinkDefaultColor(),this.lines&&(this.lines.isLinkIndexBufferStale=!0),this.updateStateFromConfig(i)}setConfigPartial(e){if(this._isDestroyed||(_r(e),this.ensureDevice(()=>this.setConfigPartial(e))))return;const i={...this.config};Ki(this.config,e,!0),this.preserveInitOnlyFields(i),"linkDefaultColor"in e&&(this.graph.invalidateLinkDefaultColor(),this.lines&&(this.lines.isLinkIndexBufferStale=!0)),this.updateStateFromConfig(i)}setPointPositions(e,i){var n;if(this._isDestroyed||this.ensureDevice(()=>this.setPointPositions(e,i)))return;this.simulation.setPointPositions(e,i);const r=(n=this.points)==null?void 0:n.currentPositionTexture;r&&!r.destroyed&&this.transition.queue(te.Positions),this.isLinksUpdateNeeded=!0,this.isPointColorUpdateNeeded=!0,this.isPointStrokeColorUpdateNeeded=!0,this.isPointStrokeWidthUpdateNeeded=!0,this.isPointShapeUpdateNeeded=!0,this.isPointImageIndicesUpdateNeeded=!0,this.isPointImageSizesUpdateNeeded=!0}setPointColors(e){this._isDestroyed||this.ensureDevice(()=>this.setPointColors(e))||(this.graph.inputPointColors=e,this.isPointColorUpdateNeeded=!0,this.transition.queue(te.PointColors))}getPointColors(){if(this._isDestroyed)return new Float32Array;if(this.graph.pointColors===void 0||this.graph.pointsNumber===void 0)return new Float32Array;const e=new Float32Array(this.graph.pointsNumber*4);for(let i=0;i<this.graph.pointsNumber;i++)for(let n=0;n<4;n++)e[i*4+n]=this.graph.getResolvedPointColorChannel(i,n);return e}setPointSizes(e){this._isDestroyed||this.ensureDevice(()=>this.setPointSizes(e))||(this.simulation.setPointSizes(e),this.isPointImageSizesUpdateNeeded=!0,this.transition.queue(te.PointSizes))}setPointRingColors(e){this._isDestroyed||this.ensureDevice(()=>this.setPointRingColors(e))||(this.graph.inputPointRingColors=e,this.isPointRingColorUpdateNeeded=!0)}setPointStrokeColors(e){this._isDestroyed||this.ensureDevice(()=>this.setPointStrokeColors(e))||(this.graph.inputPointStrokeColors=e,this.isPointStrokeColorUpdateNeeded=!0,this.graph.hasPointStroke&&this.transition.queue(te.PointStrokeColors))}setPointStrokeWidths(e){if(this._isDestroyed||this.ensureDevice(()=>this.setPointStrokeWidths(e)))return;const i=this.graph.hasPointStroke;this.graph.inputPointStrokeWidths=e,this.graph.hasPositiveStrokeWidth=e.some(n=>n>0),this.isPointStrokeWidthUpdateNeeded=!0,(i||this.graph.hasPointStroke)&&this.transition.queue(te.PointStrokeWidths)}setPointShapes(e){this._isDestroyed||this.ensureDevice(()=>this.setPointShapes(e))||(this.graph.inputPointShapes=e,this.isPointShapeUpdateNeeded=!0)}setImageData(e){var i;if(this._isDestroyed||this.ensureDevice(()=>this.setImageData(e)))return;const n=this.graph.inputImageData;this.graph.inputImageData=e,((i=this.points)==null?void 0:i.createAtlas())===!1&&(this.graph.inputImageData=n),this.requestRender()}setPointImageIndices(e){this._isDestroyed||this.ensureDevice(()=>this.setPointImageIndices(e))||(this.graph.inputPointImageIndices=e,this.isPointImageIndicesUpdateNeeded=!0)}setPointImageSizes(e){this._isDestroyed||this.ensureDevice(()=>this.setPointImageSizes(e))||(this.graph.inputPointImageSizes=e,this.isPointImageSizesUpdateNeeded=!0)}setPointRenderOrder(e){this._isDestroyed||this.ensureDevice(()=>this.setPointRenderOrder(e))||(this.graph.inputPointRenderOrder=e??void 0)}getPointSizes(){if(this._isDestroyed)return new Float32Array;if(this.graph.pointSizes===void 0||this.graph.pointsNumber===void 0)return new Float32Array;const e=new Float32Array(this.graph.pointsNumber);for(let i=0;i<this.graph.pointsNumber;i++)e[i]=this.graph.getResolvedPointSize(i);return e}setLinks(e){this._isDestroyed||this.ensureDevice(()=>this.setLinks(e))||(this.simulation.setLinks(e),this.isLinksUpdateNeeded=!0,this.isLinkColorUpdateNeeded=!0,this.isLinkWidthUpdateNeeded=!0,this.isLinkArrowUpdateNeeded=!0,this.isLinkStyleUpdateNeeded=!0)}setLinkColors(e){this._isDestroyed||this.ensureDevice(()=>this.setLinkColors(e))||(this.graph.inputLinkColors=e,this.isLinkColorUpdateNeeded=!0,this.transition.queue(te.LinkColors))}getLinkColors(){if(this._isDestroyed)return new Float32Array;const e=this.graph.linkColors;if(!e)return new Float32Array;const i=new Float32Array(e.length);for(let n=0;n<e.length;n++)i[n]=this.graph.getResolvedLinkColorChannel(Math.floor(n/4),n%4);return i}setLinkWidths(e){this._isDestroyed||this.ensureDevice(()=>this.setLinkWidths(e))||(this.graph.inputLinkWidths=e,this.isLinkWidthUpdateNeeded=!0,this.transition.queue(te.LinkWidths))}getLinkWidths(){if(this._isDestroyed)return new Float32Array;const e=this.graph.linkWidths;return e?Float32Array.from(e,(i,n)=>this.graph.getResolvedLinkWidth(n)):new Float32Array}getLinkWidthByIndex(e){var i;if(!(this._isDestroyed||((i=this.graph.linkWidths)==null?void 0:i[e])===void 0))return this.lines&&this.transition.isActiveFor(te.LinkWidths)?this.lines.getAnimatedWidth(e,this.transition.progress):this.graph.getResolvedLinkWidth(e)}setLinkArrows(e){this._isDestroyed||this.ensureDevice(()=>this.setLinkArrows(e))||(this.graph.linkArrowsBoolean=e,this.isLinkArrowUpdateNeeded=!0)}setLinkStyles(e){this._isDestroyed||this.ensureDevice(()=>this.setLinkStyles(e))||(this.graph.inputLinkStyles=e,this.isLinkStyleUpdateNeeded=!0)}getLinkStyles(){return this._isDestroyed?new Float32Array:this.graph.linkStyles??new Float32Array}setLinkStrength(e){this._isDestroyed||this.ensureDevice(()=>this.setLinkStrength(e))||this.simulation.setLinkStrength(e)}setPointClusters(e){this._isDestroyed||this.ensureDevice(()=>this.setPointClusters(e))||this.simulation.setPointClusters(e)}setClusterPositions(e){this._isDestroyed||this.ensureDevice(()=>this.setClusterPositions(e))||this.simulation.setClusterPositions(e)}setPointClusterStrength(e){this._isDestroyed||this.ensureDevice(()=>this.setPointClusterStrength(e))||this.simulation.setPointClusterStrength(e)}setPointAttractors(e){this._isDestroyed||this.ensureDevice(()=>this.setPointAttractors(e))||this.simulation.setPointAttractors(e)}setPointAttractorStrength(e){this._isDestroyed||this.ensureDevice(()=>this.setPointAttractorStrength(e))||this.simulation.setPointAttractorStrength(e)}setPinnedPoints(e){this._isDestroyed||this.ensureDevice(()=>this.setPinnedPoints(e))||(this.simulation.setPinnedPoints(e),this.requestRender())}setPinnedPoint(e,i){this._isDestroyed||this.ensureDevice(()=>this.setPinnedPoint(e,i))||(this.simulation.setPinnedPoint(e,i),this.requestRender())}isPointPinned(e){return this._isDestroyed?!1:this.simulation.isPointPinned(e)}setPointPosition(e,i,n){this.setPointPositionsByIndices([e],[i,n])}setPointPositionsByIndices(e,i){this._isDestroyed||this.ensureDevice(()=>this.setPointPositionsByIndices(e,i))||(this.simulation.setPointPositionsByIndices(e,i),this.markPickingBuffersStale(),this.requestRender())}render(e,i){var n,r,o,s,a,l,c;if(this._isDestroyed||this.ensureDevice(()=>this.render(e,i)))return;this.graph.updatePoints(),this.graph.updateLinks();const{fitViewOnInit:d,fitViewDelay:u,fitViewPadding:h,fitViewDuration:p,fitViewByPointsInRect:g,fitViewByPointIndices:y,initialZoomLevel:P}=this.config;if(!this.graph.pointsNumber&&!this.graph.linksNumber){this.graph.update(),(n=this.points)==null||n.updateRingColor(),(r=this.points)==null||r.resetSampledReadback(),(o=this.points)==null||o.releaseStatusState(),(s=this.lines)==null||s.releaseStatusState(),this.stopFrames(),this._isHeadless||(be(this.canvas).style("cursor",null),this.device&&(this.device.beginRenderPass({clearColor:this.store.backgroundColor,clearDepth:1,clearStencil:0}).end(),this.device.submit()));return}!this._isHeadless&&this._isFirstRenderAfterInit&&d&&P===void 0&&(this._fitViewOnInitTimeoutID=window.setTimeout(()=>{y?this.fitViewByPointIndices(y,p,h):g?this.setZoomTransformByPointPositions(new Float32Array(this.flatten(g)),p,void 0,h):this.fitView(p,h)},u)),this.transition.setDurationOverride(this._isHeadless?0:i),this.update(e,{animate:!0}),this.transition.isPendingFor(te.Positions)&&this.store.isSimulationRunning&&this.transition.duration>0&&!this._isFirstRenderAfterInit&&(this.store.isSimulationRunning=!1,(l=(a=this.config).onSimulationPause)==null||l.call(a));const b=(c=this.points)==null?void 0:c.currentPositionTexture;this.transition.isPending&&(!b||b.destroyed)&&this.transition.abort(),this.transition.start(),this._shouldForceHoverDetection=!0,this.requestRender(),this._isFirstRenderAfterInit=!1}zoomToPointByIndex(e,i=700,n=3,r=!0,o=!0){if(this._isDestroyed||this.ensureDevice(()=>this.zoomToPointByIndex(e,i,n,r,o))||!this.device||!this.points||!this.canvasD3Selection)return;const s=this.graph.pointPositions;if(!s||Ue(s,e))return;const{store:{screenSize:a}}=this,l=ze(this.device,this.points.currentPositionFbo);if(e===void 0)return;const c=l[e*4+0],d=l[e*4+1];if(c===void 0||d===void 0)return;const u=this.zoomInstance.getDistanceToPoint([c,d]),h=r?n:Math.max(this.getZoomLevel(),n);if(u<Math.min(a[0],a[1]))this.setZoomTransformByPointPositions(new Float32Array([c,d]),i,h,void 0,o);else{this.zoomInstance.shouldEnableSimulationDuringZoomOverride=o;const p=this.zoomInstance.getTransform([c,d],h),g=this.zoomInstance.getMiddlePointTransform([c,d]);this.canvasD3Selection.transition().ease(kd).duration(i/2).call(this.zoomInstance.behavior.transform,g).transition().ease(Ed).duration(i/2).call(this.zoomInstance.behavior.transform,p)}}zoom(e,i=0,n=!0){this._isDestroyed||this.setZoomLevel(e,i,n)}setZoomLevel(e,i=0,n=!0){this._isDestroyed||this.ensureDevice(()=>this.setZoomLevel(e,i,n))||this.canvasD3Selection&&(this.zoomInstance.shouldEnableSimulationDuringZoomOverride=n,i===0?this.canvasD3Selection.call(this.zoomInstance.behavior.scaleTo,e):this.canvasD3Selection.transition().duration(i).call(this.zoomInstance.behavior.scaleTo,e))}getZoomLevel(){return this._isDestroyed?0:this.zoomInstance.eventTransform.k}getPointPositions(){return this._isDestroyed?[]:this.simulation.getPointPositions()}getPointPositionsArray(e){return this._isDestroyed?new Float32Array(0):this.simulation.getPointPositionsArray(e)}async getPointPositionsAsync(e){return this._isDestroyed?new Float32Array(0):await this.simulation.getPointPositionsAsync(e)}getPointPositionTexture(){if(!this._isDestroyed)return this.simulation.getPointPositionTexture()}getClusterPositions(e){return this._isDestroyed?[]:this.simulation.getClusterPositions(e)}fitView(e=250,i=.1,n=!0){this._isDestroyed||this.ensureDevice(()=>this.fitView(e,i,n))||this.setZoomTransformByPointPositions(this.getFitViewPositions(),e,void 0,i,n)}fitViewByPointIndices(e,i=250,n=.1,r=!0){if(this._isDestroyed||this.ensureDevice(()=>this.fitViewByPointIndices(e,i,n,r)))return;const o=this.getFitViewPositions(),s=new Float32Array(e.length*2);for(const[a,l]of e.entries())s[a*2]=o[l*2],s[a*2+1]=o[l*2+1];this.setZoomTransformByPointPositions(s,i,void 0,n,r)}fitViewByPointPositions(e,i=250,n=.1,r=!0){this._isDestroyed||this.ensureDevice(()=>this.fitViewByPointPositions(e,i,n,r))||this.setZoomTransformByPointPositions(new Float32Array(e),i,void 0,n,r)}setZoomTransformByPointPositions(e,i=250,n,r=.1,o=!0){var s;if(this._isDestroyed||this.ensureDevice(()=>this.setZoomTransformByPointPositions(e,i,n,r,o)))return;this.zoomInstance.shouldEnableSimulationDuringZoomOverride=o,this.syncScreenSize();const a=this.zoomInstance.getTransform(e,n,r);(s=this.canvasD3Selection)==null||s.transition().ease(Id).duration(i).call(this.zoomInstance.behavior.transform,a)}findPointsInRect(e){if(this._isDestroyed)return[];if(!this.isReady||!this.device||!this.points)return[];const[[i,n],[r,o]]=e,s=Math.min(i,r),a=Math.max(i,r),l=Math.min(n,o),c=Math.max(n,o),d=this.store.screenSize[1];return this.store.searchArea=[[s,d-c],[a,d-l]],this.points.findPointsInRect()?Rs(ze(this.device,this.points.searchFbo),this.graph.pointsNumber):[]}findPointsInPolygon(e){if(this._isDestroyed)return[];if(!this.isReady||!this.device||!this.points)return[];if(e.length<3)return console.warn("Polygon path requires at least 3 points to form a polygon."),[];const i=this.store.screenSize[1],n=e.map(([r,o])=>[r,i-o]);return this.points.updatePolygonPath(n),this.points.findPointsInPolygon()?Rs(ze(this.device,this.points.searchFbo),this.graph.pointsNumber):[]}getNeighboringPointIndices(e){return this._isDestroyed?[]:this.graph.getNeighboringPointIndices(e)}getConnectedLinkIndices(e){return this._isDestroyed?[]:this.graph.getConnectedLinkIndices(e)}getConnectedPointIndices(e){return this._isDestroyed?[]:this.graph.getConnectedPointIndices(e)}spaceToScreenPosition(e){return this._isDestroyed?[0,0]:this.zoomInstance.convertSpaceToScreenPosition(e)}screenToSpacePosition(e){return this._isDestroyed?[0,0]:this.zoomInstance.convertScreenToSpacePosition(e)}spaceToScreenRadius(e){return this._isDestroyed?0:this.zoomInstance.convertSpaceToScreenRadius(e)}getPointRadiusByIndex(e){if(this._isDestroyed||this.graph.pointSizes===void 0&&this.graph.pointImageSizes===void 0||!this.graph.isPointIndex(e))return;const i=this.points&&this.transition.isActiveFor(te.PointSizes)?this.points.getAnimatedSize(e,this.transition.progress):void 0;return this.graph.getResolvedPointFootprint(e,i)}trackPointPositionsByIndices(e){if(this._isDestroyed)return;const i=e??[];this.tracker?this.tracker.setIndices(i):this.tracker=this.simulation.trackPoints(i)}getTrackedPointPositionsMap(e){return this._isDestroyed||!this.tracker?new Map:this.tracker.positions(e)}getTrackedPointPositionsArray(){return this._isDestroyed||!this.tracker?[]:this.tracker.positionsArray()}getSampledPointPositionsMap(e){const i=this.points;return this._isDestroyed||!i?new Map:this.simulation.withExternalDeviceState(()=>i.getSampledPointPositionsMap(e==null?void 0:e.nonBlocking))}getSampledPoints(e){const i=this.points;return this._isDestroyed||!i?{indices:[],positions:[]}:this.simulation.withExternalDeviceState(()=>i.getSampledPoints(e==null?void 0:e.nonBlocking))}getSampledLinkPositionsMap(){return this._isDestroyed||!this.lines?new Map:this.lines.getSampledLinkPositionsMap()}getSampledLinks(){return this._isDestroyed||!this.lines?{indices:[],positions:[],angles:[]}:this.lines.getSampledLinks()}getScaleX(){if(!(this._isDestroyed||!this.points))return this.points.scaleX}getScaleY(){if(!(this._isDestroyed||!this.points))return this.points.scaleY}start(e=1){this._isDestroyed||this.ensureDevice(()=>this.start(e))||this.config.enableSimulation&&this.graph.pointsNumber&&(this.transition.isActiveFor(te.Positions)&&this.transition.end(!0),this.simulation.start(e),this.requestRender())}stop(){this._isDestroyed||this.simulation.stop()}pause(){this._isDestroyed||this.ensureDevice(()=>this.pause())||this.simulation.pause()}unpause(){this._isDestroyed||this.ensureDevice(()=>this.unpause())||this.config.enableSimulation&&(this.store.isSimulationRunning||(this.transition.isActiveFor(te.Positions)&&this.transition.end(!0),this.simulation.unpause(),this.requestRender()))}step(){this._isDestroyed||this.ensureDevice(()=>this.step())||this.config.enableSimulation&&this.store.pointsTextureSize&&(this.runSimulationStep(!0),(this._isHeadless||!this.config.enableRenderLoop)&&this.store.alpha<hi&&this.store.isSimulationRunning&&this.end(),this.requestRender())}setViewTransform(e,i){var n;if(!this._isDestroyed&&!this.ensureDevice(()=>this.setViewTransform(e,i))){if(i){const[r,o]=i,[s,a]=this.store.screenSize;this.store.updateScreenSize(r,o),(r!==s||o!==a)&&((n=this.points)==null||n.updateSampledPointsGrid())}this.zoomInstance.applyEventTransform(di.translate(e.x,e.y).scale(e.k)),this.markPickingBuffersStale(),this.requestRender()}}drawToRenderPass(e,i){var n,r,o,s;if(this._isDestroyed||!this.device||!this.store.pointsTextureSize)return;const a=((i==null?void 0:i.links)??!0)&&this.config.renderLinks!==!1&&!!this.store.linksTextureSize&&!!this.graph.linksNumber&&this.graph.linksNumber>0;if(i!=null&&i.picking){const{alpha:l,linkIndexOffset:c=0}=i.picking;a&&((n=this.lines)==null||n.drawPicking(e,l,c)),(i.points??!0)&&((r=this.points)==null||r.drawPicking(e,l));return}a&&((o=this.lines)==null||o.draw(e)),((i==null?void 0:i.points)??!0)&&((s=this.points)==null||s.draw(e))}setHostHoveredPoint(e){this._isDestroyed||(this.store.hostHoveredPointIndex=e,this.requestRender())}setHostHoveredLink(e){this._isDestroyed||(this.store.hostHoveredLinkIndex=e,this.requestRender())}renderOneFrame(){this._isDestroyed||this.ensureDevice(()=>this.renderOneFrame())||this._isHeadless||!this.store.pointsTextureSize||!this.graph.pointsNumber&&!this.graph.linksNumber||(this.store.alpha<hi&&this.store.isSimulationRunning&&this.end(),this.renderFrame())}destroy(){var e,i,n,r,o;this._isDestroyed||(this._isDestroyed=!0,this.isReady=!1,this.transition.abort(),window.clearTimeout(this._fitViewOnInitTimeoutID),this.cancelLongPress(),this.stopFrames(),(e=this.resizeObserver)==null||e.disconnect(),this.resizeObserver=void 0,this.canvasD3Selection&&this.canvasD3Selection.on(".cosmos",null).on(".drag",null).on(".zoom",null),be(document).on(`.cosmos-${this._instanceId}`,null),(i=this.zoomInstance)!=null&&i.behavior&&this.zoomInstance.behavior.on("start.detect",null).on("zoom.detect",null).on("end.detect",null),(n=this.dragInstance)!=null&&n.behavior&&this.dragInstance.behavior.on("start.detect",null).on("drag.detect",null).on("end.detect",null),(r=this.fpsMonitor)==null||r.destroy(),(o=this.lines)==null||o.destroy(),this.simulation.destroy(),this.simulation.ownsDevice&&this.canvas&&this.canvas.parentNode&&this.canvas.parentNode.removeChild(this.canvas),this.attributionDivElement&&this.attributionDivElement.parentNode&&this.attributionDivElement.parentNode.removeChild(this.attributionDivElement),this.canvasD3Selection=void 0,this.attributionDivElement=void 0)}create(){if(this._isDestroyed||this.ensureDevice(()=>this.create())||!this.points||!this.lines)return;const{positionsUpdated:e}=this.simulation.applyDataUpdates();e&&(this.lines.isLinkIndexBufferStale=!0),(this.isPointRingColorUpdateNeeded||e)&&this.points.updateRingColor(),this.isPointColorUpdateNeeded&&this.points.updateColor(),this.isPointStrokeColorUpdateNeeded&&this.points.updateStrokeColor(),this.isPointStrokeWidthUpdateNeeded&&this.points.updateStrokeWidth(),this.isPointShapeUpdateNeeded&&this.points.updateShape(),this.isPointImageIndicesUpdateNeeded&&this.points.updateImageIndices(),this.isPointImageSizesUpdateNeeded&&this.points.updateImageSizes(),this.points.updateRenderOrder(),this.isLinksUpdateNeeded&&this.lines.updatePointsBuffer(),this.isLinkColorUpdateNeeded&&this.lines.updateColor(),this.isLinkWidthUpdateNeeded&&this.lines.updateWidth(),this.isLinkArrowUpdateNeeded&&this.lines.updateArrow(),this.isLinkStyleUpdateNeeded&&this.lines.updateStyle(),this.isPointRingColorUpdateNeeded=!1,this.isPointColorUpdateNeeded=!1,this.isPointStrokeColorUpdateNeeded=!1,this.isPointStrokeWidthUpdateNeeded=!1,this.isPointShapeUpdateNeeded=!1,this.isPointImageIndicesUpdateNeeded=!1,this.isPointImageSizesUpdateNeeded=!1,this.isLinksUpdateNeeded=!1,this.isLinkColorUpdateNeeded=!1,this.isLinkWidthUpdateNeeded=!1,this.isLinkArrowUpdateNeeded=!1,this.isLinkStyleUpdateNeeded=!1,this.requestRender()}flatten(e){return e.flat()}pair(e){const i=Math.floor(e.length/2),n=new Array(i);for(let r=0;r<i;r++)n[r]=[e[r*2],e[r*2+1]];return n}preserveInitOnlyFields(e){this.config.initialZoomLevel=e.initialZoomLevel,this.config.randomSeed=e.randomSeed,this.config.attribution=e.attribution}getFitViewPositions(){return this.transition.isActive&&this.transition.isActiveFor(te.Positions)&&this.graph.pointPositions&&this.graph.pointPositions?new Float32Array(this.graph.pointPositions):new Float32Array(this.getPointPositions())}updateStateFromConfig(e){var i,n,r,o,s,a,l,c,d,u,h,p,g,y,P;this.applyEnableSimulationConfigChange(e),e.simulationRepulsionSamples!==this.config.simulationRepulsionSamples&&this.simulation.restartOccupancyMeasurement(),e.pointDefaultColor!==this.config.pointDefaultColor&&(this.graph.updatePointColor(),(i=this.points)==null||i.updateColor()),e.pointDefaultSize!==this.config.pointDefaultSize&&(this.graph.updatePointSize(),(n=this.points)==null||n.updateSize(),this.graph.updatePointImageSizes(),(r=this.points)==null||r.updateImageSizes()),e.pointDefaultShape!==this.config.pointDefaultShape&&(this.graph.updatePointShape(),(o=this.points)==null||o.updateShape()),e.linkDefaultColor!==this.config.linkDefaultColor&&(this.graph.invalidateLinkDefaultColor(),this.lines&&(this.lines.isLinkIndexBufferStale=!0)),e.linkDefaultWidth!==this.config.linkDefaultWidth&&this.lines&&(this.lines.isLinkIndexBufferStale=!0),e.linkDefaultArrows!==this.config.linkDefaultArrows&&(this.graph.updateArrows(),(s=this.lines)==null||s.updateArrow()),e.linkDefaultStyle!==this.config.linkDefaultStyle&&(this.graph.updateLinkStyles(),(a=this.lines)==null||a.updateStyle()),e.linkColorInterpolateFromEndpoints!==this.config.linkColorInterpolateFromEndpoints&&((l=this.points)==null||l.updateColor()),e.linkBlending!==this.config.linkBlending&&((c=this.lines)==null||c.updateLinkBlending()),(e.curvedLinkSegments!==this.config.curvedLinkSegments||e.curvedLinks!==this.config.curvedLinks)&&((d=this.lines)==null||d.updateCurveLineGeometry()),e.backgroundColor!==this.config.backgroundColor&&(this.store.backgroundColor=We(this.config.backgroundColor)),e.hoveredPointRingColor!==this.config.hoveredPointRingColor&&this.store.setHoveredPointRingColor(this.config.hoveredPointRingColor),e.focusedPointRingColor!==this.config.focusedPointRingColor&&this.store.setFocusedPointRingColor(this.config.focusedPointRingColor),e.pointGreyoutColor!==this.config.pointGreyoutColor&&this.store.setGreyoutPointColor(this.config.pointGreyoutColor),e.hoveredLinkColor!==this.config.hoveredLinkColor&&this.store.setHoveredLinkColor(this.config.hoveredLinkColor),e.focusedPointIndex!==this.config.focusedPointIndex&&this.store.setFocusedPoint(this.config.focusedPointIndex),e.outlinedPointRingColor!==this.config.outlinedPointRingColor&&this.store.setOutlinedPointRingColor(this.config.outlinedPointRingColor),e.pointDefaultStrokeColor!==this.config.pointDefaultStrokeColor&&this.store.setPointDefaultStrokeColor(this.config.pointDefaultStrokeColor),(e.highlightedPointIndices!==this.config.highlightedPointIndices||e.outlinedPointIndices!==this.config.outlinedPointIndices)&&((u=this.points)==null||u.updatePointStatus()),e.highlightedLinkIndices!==this.config.highlightedLinkIndices&&((h=this.lines)==null||h.updateLinkStatus()),(e.simulationCollisionRadius!==this.config.simulationCollisionRadius||e.simulationCollisionPadding!==this.config.simulationCollisionPadding||(this.config.simulationCollisionRadius===void 0||this.config.simulationCollisionRadius===0)&&e.pointDefaultSize!==this.config.pointDefaultSize)&&this.simulation.invalidateCollisionResources(),e.pixelRatio!==this.config.pixelRatio&&(p=this.device)!=null&&p.canvasContext&&(this.device.canvasContext.setProps({useDevicePixels:this.config.pixelRatio}),this.store.maxPointSize=sa(this.device,this.config.pixelRatio)),e.spaceSize!==this.config.spaceSize&&(this.store.adjustSpaceSize(this.config.spaceSize),this.syncScreenSize(!0),this.update(this.store.isSimulationRunning?this.store.alpha:0)),e.showFPSMonitor!==this.config.showFPSMonitor&&!this._isHeadless&&(this.config.showFPSMonitor?this.fpsMonitor=new Nc(this.canvas,this.store.div):((g=this.fpsMonitor)==null||g.destroy(),this.fpsMonitor=void 0)),e.enableRenderLoop!==this.config.enableRenderLoop&&!this.config.enableRenderLoop&&this.stopFrames(),(e.enableZoom!==this.config.enableZoom||e.enableDrag!==this.config.enableDrag)&&this.updateZoomDragBehaviors(),e.pointSamplingDistance!==this.config.pointSamplingDistance&&((y=this.points)==null||y.updateSampledPointsGrid()),e.linkSamplingDistance!==this.config.linkSamplingDistance&&((P=this.lines)==null||P.updateSampledLinksGrid()),(e.onLinkClick!==this.config.onLinkClick||e.onLinkContextMenu!==this.config.onLinkContextMenu||e.onLinkMouseOver!==this.config.onLinkMouseOver||e.onLinkMouseOut!==this.config.onLinkMouseOut)&&this.store.updateLinkHoveringEnabled(this.config),this.markPickingBuffersStale(),this.requestRender()}applyEnableSimulationConfigChange(e){var i,n,r,o;if(e.enableSimulation===this.config.enableSimulation)return;if(this.config.enableSimulation){this.transition.end(!0),this.simulation.ensureSimulationModules(),this.simulation.markForcesDirty(),this.update(1),this.store.simulationProgress=0,this.store.isSimulationRunning=!0,this._shouldForceHoverDetection=!0,(n=(i=this.config).onSimulationStart)==null||n.call(i);return}const s=this.store.isSimulationRunning||this.store.alpha>0||this.store.simulationProgress>0;this.store.isSimulationRunning=!1,this.store.alpha=0,this.store.simulationProgress=0,this._shouldForceHoverDetection=!0,s&&((o=(r=this.config).onSimulationEnd)==null||o.call(r)),this.simulation.destroySimulationModules()}ensureDevice(e){return this.isReady?!1:(this.ready.then(()=>{this._isDestroyed||e()}).catch(i=>{console.error("Device initialization failed",i)}),!0)}initInteractions(){const e=this.canvas.clientWidth,i=this.canvas.clientHeight;this.store.updateScreenSize(e,i),this.canvasD3Selection=be(this.canvas).call(this.dragInstance.behavior).call(this.zoomInstance.behavior).on("pointerenter.cosmos",n=>{n.isPrimary&&(this._isPointerOnCanvas=!0,this._lastMouseX=n.clientX,this._lastMouseY=n.clientY,this.requestRender())}).on("pointermove.cosmos",n=>{var r,o,s,a;if(n.isPrimary){if(this._isPointerOnCanvas=!0,this._lastMouseX=n.clientX,this._lastMouseY=n.clientY,this.currentEvent=n,this.updateMousePosition(n),this.isRightClickMouse=(n.buttons&2)!==0,this._longPressTimerId!==void 0){const l=Math.abs(n.clientX-this._longPressStartX),c=Math.abs(n.clientY-this._longPressStartY);(l>Zc||c>Zc)&&this.cancelLongPress()}(a=(s=this.config).onMouseMove)==null||a.call(s,(r=this.store.hoveredPoint)==null?void 0:r.index,(o=this.store.hoveredPoint)==null?void 0:o.position,this.currentEvent),this.requestRender()}}).on("pointerleave.cosmos pointercancel.cosmos",n=>{n.isPrimary&&(this.cancelLongPress(),this._isPointerOnCanvas=!1,n.pointerType==="mouse"&&(this.currentEvent=n,this.store.hoveredPoint!==void 0&&this.config.onPointMouseOut&&this.config.onPointMouseOut(n),this.store.hoveredLinkIndex!==void 0&&this.config.onLinkMouseOut&&this.config.onLinkMouseOut(n),this.isRightClickMouse=!1,this.store.hoveredPoint=void 0,this.store.hoveredLinkIndex=void 0,this.lines&&(this.lines.isLinkIndexBufferStale=!0),this.updateCanvasCursor(),this.requestRender()))}).on("pointerdown.cosmos",n=>{n.isPrimary&&(this.currentEvent=n,this._shouldSuppressNextClick=!1,this._lastMouseX=n.clientX,this._lastMouseY=n.clientY,this.updateMousePosition(n),this.findHoveredItem(!0),this.requestRender(),n.pointerType!=="mouse"&&(this._longPressStartX=n.clientX,this._longPressStartY=n.clientY,this.cancelLongPress(),this._longPressTimerId=window.setTimeout(()=>{this._longPressTimerId=void 0,!this._isDestroyed&&(this.findHoveredItem(!0),this.requestRender(),this._shouldSuppressNextClick=!0,this.fireContextMenu(n))},Yb)))}).on("pointerup.cosmos",n=>{n.isPrimary&&(this.cancelLongPress(),this.isRightClickMouse=(n.buttons&2)!==0)}).on("click.cosmos",this.onClick.bind(this)).on("contextmenu.cosmos",this.onContextMenu.bind(this)),be(document).on(`keydown.cosmos-${this._instanceId}`,n=>{n.code==="Space"&&(this.store.isSpaceKeyPressed=!0)}).on(`keyup.cosmos-${this._instanceId}`,n=>{n.code==="Space"&&(this.store.isSpaceKeyPressed=!1)}),this.zoomInstance.behavior.on("start.detect",n=>{this.currentEvent=n,this.requestRender()}).on("zoom.detect",n=>{n.sourceEvent&&this.updateMousePosition(n.sourceEvent),this.currentEvent=n,this.requestRender()}).on("end.detect",n=>{this.currentEvent=n,this._shouldForceHoverDetection=!0,this.requestRender()}),this.dragInstance.behavior.on("start.detect",n=>{this.currentEvent=n,this.updateCanvasCursor(),this.requestRender()}).on("drag.detect",n=>{this.dragInstance.isActive&&this.updateMousePosition(n),this.currentEvent=n,this.requestRender()}).on("end.detect",n=>{this.currentEvent=n,this.updateCanvasCursor(),this.requestRender()}),(!this.config.enableZoom||!this.config.enableDrag)&&this.updateZoomDragBehaviors()}validateDevice(e){const i=e.canvasContext;if(i===null||i.type==="offscreen-canvas")throw new Error("Device must have an HTMLCanvasElement canvas context. OffscreenCanvas and compute-only devices are not supported.");return i}update(e=this.store.alpha,{animate:i=!1}={}){!i&&this.transition.isPending&&(this.transition.end(!0),this.transition.dequeueAll()),this.graph.update(),this.simulation.updateTextureSizes(),this.create(),this.initPrograms(),this.store.alpha=e}runSimulationStep(e=!1,i=!1){if(!this.config.enableSimulation)return;const n=this.isRightClickMouse&&this.config.enableRightClickRepulsion,r=this.zoomInstance.shouldEnableSimulationDuringZoomOverride??this.config.enableSimulationDuringZoom,o=this.zoomInstance.isRunning&&!r;(this.simulation.runSimulationStep(e,{applyMouseRepulsion:n,blockedByInteraction:o,held:i})||n)&&this.markPickingBuffersStale()}initPrograms(){this._isDestroyed||!this.points||!this.lines||(this.simulation.initPrograms(),this.lines.initPrograms())}frame(){this._isDestroyed||this._isHeadless||!this.config.enableRenderLoop||this.requestAnimationFrameId||this.readbackWaitTimeoutId||!this.store.pointsTextureSize||!this.graph.pointsNumber&&!this.graph.linksNumber||(this.requestAnimationFrameId=window.requestAnimationFrame(e=>{this.requestAnimationFrameId=0,this.runFrame(e)}))}runFrame(e){var i,n;if(this._isDestroyed)return;const r=this.simulation.hasPendingOccupancyReadback;if(this.simulation.isReadbackPending||(i=this.lines)!=null&&i.isPickReadbackPending){if(this.readbackWaitStartedAt||(this.readbackWaitStartedAt=e),e-this.readbackWaitStartedAt<lT){this.readbackWaitTimeoutId=window.setTimeout(()=>{this.readbackWaitTimeoutId=0,this.runFrame(performance.now())},aT);return}this.simulation.cancelPendingReadbacks(),(n=this.lines)==null||n.discardPendingPick()}const o=this.readbackWaitStartedAt&&r?e-this.readbackWaitStartedAt:0;this.readbackWaitStartedAt=0;const{store:{alpha:s,isSimulationRunning:a}}=this;s<hi&&a&&this.end(),this.renderFrame(e,this.simulation.ownsDevice?o:void 0),!this._isDestroyed&&this.shouldKeepRendering()&&this.frame()}requestRender(){this._isDestroyed||this.frame()}shouldKeepRendering(){var e,i,n,r;return!this.resizeObserver||this.fpsMonitor||this.store.isSimulationRunning||this.transition.isActive||this.dragInstance.isActive||this.zoomInstance.isRunning||this.isRightClickMouse&&this.config.enableRightClickRepulsion||(e=this.points)!=null&&e.hasPendingPickReadback||(i=this.lines)!=null&&i.hasPendingPickReadback||(n=this.points)!=null&&n.hasPendingTrackedReadback||(r=this.points)!=null&&r.hasPendingSampledReadback||this.simulation.hasPendingCentroidReadback||this.simulation.hasPendingOccupancyReadback?!0:this.hasPendingHoverWork()}hasPendingHoverWork(){if(!this._isPointerOnCanvas)return!1;if(this._shouldForceHoverDetection)return!0;const e=Math.abs(this._lastMouseX-this._lastCheckedMouseX),i=Math.abs(this._lastMouseY-this._lastCheckedMouseY);return e>Un||i>Un}renderFrame(e,i){this._isDestroyed||this.store.pointsTextureSize&&this.simulation.withExternalDeviceState(()=>this.drawFrame(e,i))}drawFrame(e,i){var n,r,o,s,a,l,c,d,u;const h=e??performance.now();(n=this.fpsMonitor)==null||n.begin(),(this._shouldSyncScreenSize||!this.resizeObserver)&&(this._shouldSyncScreenSize=!1,this.syncScreenSize()),this.simulation.collectReadbacks(i);const p=this.transition.isActiveFor(te.Positions),g=this.transition.isActiveFor(te.PointColors),y=this.transition.isActiveFor(te.PointSizes),P=this.transition.isActiveFor(te.PointStrokeColors),b=this.transition.isActiveFor(te.PointStrokeWidths),k=this.transition.isActiveFor(te.LinkColors),I=this.transition.isActiveFor(te.LinkWidths);if(this.transition.isActive&&(this.transition.step(),p&&((r=this.points)==null||r.interpolatePosition(this.transition.progress),(o=this.points)==null||o.gatherTrackers(),this.markPickingBuffersStale())),(s=this.points)==null||s.setTransitionProgress(this.transition.progress,g,y,p,P,b),(a=this.lines)==null||a.setTransitionProgress(this.transition.progress,k,I,p),this.dragInstance.isActive||(this.resolvePendingPick(),this.findHoveredItem()),this.runSimulationStep(!1,i!==void 0),this.device){const x=this.store.backgroundColor??[0,0,0,1],T=this.device.beginRenderPass({clearColor:x,clearDepth:1,clearStencil:0});this.drawToRenderPass(T),this.dragInstance.isActive&&((l=this.points)==null||l.swapFbo(),(c=this.points)==null||c.drag(),(d=this.points)==null||d.gatherTrackers(),this.markPickingBuffersStale()),T.end(),this.device.submit()}this.simulation.issueReadbacks(),(u=this.fpsMonitor)==null||u.end(h),this.currentEvent=void 0}stopFrames(){this.requestAnimationFrameId&&(window.cancelAnimationFrame(this.requestAnimationFrameId),this.requestAnimationFrameId=0),this.readbackWaitTimeoutId&&(window.clearTimeout(this.readbackWaitTimeoutId),this.readbackWaitTimeoutId=0),this.readbackWaitStartedAt=0}end(){this.simulation.end(),this._shouldForceHoverDetection=!0}onClick(e){var i,n,r,o,s,a,l,c,d,u;if(this._shouldSuppressNextClick){this._shouldSuppressNextClick=!1;return}(o=(r=this.config).onClick)==null||o.call(r,(i=this.store.hoveredPoint)==null?void 0:i.index,(n=this.store.hoveredPoint)==null?void 0:n.position,e),this.store.hoveredPoint?(a=(s=this.config).onPointClick)==null||a.call(s,this.store.hoveredPoint.index,this.store.hoveredPoint.position,e):this.store.hoveredLinkIndex!==void 0?(c=(l=this.config).onLinkClick)==null||c.call(l,this.store.hoveredLinkIndex,e):(u=(d=this.config).onBackgroundClick)==null||u.call(d,e)}updateMousePosition(e){if(!e)return;const i=e.offsetX??e.x,n=e.offsetY??e.y;i===void 0||n===void 0||(this.store.mousePosition=this.zoomInstance.convertScreenToSpacePosition([i,n]),this.store.screenMousePosition=[i,this.store.screenSize[1]-n])}onContextMenu(e){e.preventDefault(),this.cancelLongPress(),this._shouldSuppressNextClick=!0,this.fireContextMenu(e)}cancelLongPress(){this._longPressTimerId!==void 0&&(window.clearTimeout(this._longPressTimerId),this._longPressTimerId=void 0)}fireContextMenu(e){var i,n,r,o,s,a,l,c,d,u;(o=(r=this.config).onContextMenu)==null||o.call(r,(i=this.store.hoveredPoint)==null?void 0:i.index,(n=this.store.hoveredPoint)==null?void 0:n.position,e),this.store.hoveredPoint?(a=(s=this.config).onPointContextMenu)==null||a.call(s,this.store.hoveredPoint.index,this.store.hoveredPoint.position,e):this.store.hoveredLinkIndex!==void 0?(c=(l=this.config).onLinkContextMenu)==null||c.call(l,this.store.hoveredLinkIndex,e):(u=(d=this.config).onBackgroundContextMenu)==null||u.call(d,e)}syncScreenSize(e=!1){var i,n,r,o;if(this._isHeadless||!this.canvas||this._isDestroyed)return;const s=this.canvas.clientWidth,a=this.canvas.clientHeight,[l,c]=this.store.screenSize;if(e||l!==s||c!==a){const{k:d}=this.zoomInstance.eventTransform,u=this.zoomInstance.convertScreenToSpacePosition([l/2,c/2]);this.store.updateScreenSize(s,a),(i=this.canvasD3Selection)==null||i.call(this.zoomInstance.behavior.transform,this.zoomInstance.getTransform(u,d)),(n=this.points)==null||n.updateSampledPointsGrid(),(r=this.lines)==null||r.updateSampledLinksGrid(),this.store.isLinkHoveringEnabled&&((o=this.lines)==null||o.updateLinkIndexFbo()),this.markPickingBuffersStale()}}updateZoomDragBehaviors(){var e,i,n,r;this._isHeadless||(this.config.enableDrag?(e=this.canvasD3Selection)==null||e.call(this.dragInstance.behavior):(i=this.canvasD3Selection)==null||i.call(this.dragInstance.behavior).on(".drag",null),this.config.enableZoom?(n=this.canvasD3Selection)==null||n.call(this.zoomInstance.behavior):(r=this.canvasD3Selection)==null||r.call(this.zoomInstance.behavior).on("wheel.zoom",null),this.updateCanvasTouchAction())}updateCanvasTouchAction(){this.canvas.style.touchAction=this.config.enableDrag||this.config.enableZoom?"none":""}findHoveredItem(e=!1){var i,n,r,o;if(this._isDestroyed||!e&&!this._isPointerOnCanvas||this.transition.isActiveFor(te.PointSizes))return;if(!e&&this._findHoveredItemExecutionCount<cT){this._findHoveredItemExecutionCount+=1;return}const s=Math.abs(this._lastMouseX-this._lastCheckedMouseX),a=Math.abs(this._lastMouseY-this._lastCheckedMouseY),l=s>Un||a>Un;if(!e&&!l&&!this._shouldForceHoverDetection)return;this.updatePickingBufferStaleness();const c=!!this.graph.linksNumber&&this.store.isLinkHoveringEnabled;if(e){(i=this.points)==null||i.discardPendingPick(),(n=this.lines)==null||n.discardPendingPick();const d=((r=this.points)==null?void 0:r.pickPointSync())??null;let u;!d&&c&&(u=((o=this.lines)==null?void 0:o.pickLinkSync())??null),this.processHoverResult(d,u)}else{const d=this.points?this.points.requestPickPoint():!0,u=c&&this.lines?this.lines.requestPickLink():!0;if(!d||!u)return}this._findHoveredItemExecutionCount=0,this._lastCheckedMouseX=this._lastMouseX,this._lastCheckedMouseY=this._lastMouseY,this._shouldForceHoverDetection=!1}updatePickingBufferStaleness(){const e=this.store.transformationMatrix4x4;bT(this._lastPickingMatrix,e)||(this._lastPickingMatrix=Array.from(e),this.markPickingBuffersStale())}markPickingBuffersStale(){this.points&&(this.points.isPickingBufferStale=!0),this.lines&&(this.lines.isLinkIndexBufferStale=!0)}resolvePendingPick(){var e,i;const n=(e=this.points)==null?void 0:e.takePickResult(),r=(i=this.lines)==null?void 0:i.takePickLinkResult();n===void 0&&r===void 0||this._isPointerOnCanvas&&this.processHoverResult(n,r)}processHoverResult(e,i){var n,r,o,s,a,l,c,d,u,h;if(this._isDestroyed)return;const p=e===void 0?{mouseover:!1,mouseout:!1}:this.applyPickedPoint(e);let g={mouseover:!1,mouseout:!1};if(this.graph.linksNumber&&this.store.isLinkHoveringEnabled?this.store.hoveredPoint?g=this.applyPickedLink(null):i!==void 0&&(g=this.applyPickedLink(i)):this.store.hoveredLinkIndex!==void 0&&(g=this.applyPickedLink(null)),p.mouseout&&((r=(n=this.config).onPointMouseOut)==null||r.call(n,this.currentEvent)),g.mouseout&&((s=(o=this.config).onLinkMouseOut)==null||s.call(o,this.currentEvent)),p.mouseover&&this.store.hoveredPoint){const y=this.store.hoveredPoint.index;(d=(c=this.config).onPointMouseOver)==null||d.call(c,this.store.hoveredPoint.index,this.store.hoveredPoint.position,this.currentEvent,((a=this.points)==null?void 0:a.isPointHighlighted(y))??!1,((l=this.points)==null?void 0:l.isPointOutlined(y))??!1)}g.mouseover&&this.store.hoveredLinkIndex!==void 0&&((h=(u=this.config).onLinkMouseOver)==null||h.call(u,this.store.hoveredLinkIndex)),this.updateCanvasCursor()}applyPickedPoint(e){let i=!1,n=!1;return e&&e.index>=(this.graph.pointsNumber??0)&&(e=null),e?((this.store.hoveredPoint===void 0||this.store.hoveredPoint.index!==e.index)&&(i=!0),this.store.hoveredPoint=e):(this.store.hoveredPoint&&(n=!0),this.store.hoveredPoint=void 0),{mouseover:i,mouseout:n}}applyPickedLink(e){let i=!1,n=!1;return e!==null&&e>=(this.graph.linksNumber??0)&&(e=null),e!==null?(this.store.hoveredLinkIndex!==e&&(i=!0),this.store.hoveredLinkIndex=e):(this.store.hoveredLinkIndex!==void 0&&(n=!0),this.store.hoveredLinkIndex=void 0),(i||n)&&this.lines&&(this.lines.isLinkIndexBufferStale=!0),{mouseover:i,mouseout:n}}updateCanvasCursor(){const{hoveredPointCursor:e,hoveredLinkCursor:i}=this.config;this.dragInstance.isActive?be(this.canvas).style("cursor","grabbing"):this.store.hoveredPoint?!this.config.enableDrag||this.store.isSpaceKeyPressed?be(this.canvas).style("cursor",e):be(this.canvas).style("cursor","grab"):this.store.isLinkHoveringEnabled&&this.store.hoveredLinkIndex!==void 0?be(this.canvas).style("cursor",i):be(this.canvas).style("cursor",null)}addAttribution(){var e;this.config.attribution&&(this.attributionDivElement=document.createElement("div"),this.attributionDivElement.style.cssText=`
      user-select: none;
      position: absolute;
      bottom: 0;
      right: 0;
      color: var(--cosmosgl-attribution-color);
      margin: 0 0.6rem 0.6rem 0;
      font-size: 0.7rem;
      font-family: inherit;
    `,this.attributionDivElement.innerHTML=Xu(this.config.attribution,{ALLOWED_TAGS:["a","b","i","em","strong","span","div","p","br","img"],ALLOWED_ATTR:["href","target","class","id","style","src","alt","title"]}),(e=this.store.div)==null||e.appendChild(this.attributionDivElement))}}const sP=Object.freeze(Object.defineProperty({__proto__:null,EDGE_RAMP_PX:da,EXIT_DEFAULT_COLOR_CHANNEL:Hr,EXIT_DEFAULT_SIZE:ca,Graph:Kb,GraphSimulation:rh,LinkStyle:aa,POINT_RING_SCALE:ju,PointShape:Vr,TransitionEasing:la,clamp:$u,defaultConfigValues:Re,extractIndicesFromPixels:Rs,focusedPointRingOpacity:Ku,generateRandomId:Hu,getMaxPointSize:sa,getRgbaColor:We,hoveredPointRingOpacity:Yu,isArray:Wu,isNumber:ei,isPointAbsent:Ue,readPixels:ze,rgbToBrightness:Vu,sanitizeHtml:Xu},Symbol.toStringTag,{value:"Module"}));export{U as B,Qb as D,De as R,fs as S,O as T,Wr as W,DS as a,W_ as b,Gb as c,nn as d,hs as e,tP as f,eP as g,Wt as h,cn as i,Jb as j,Bx as k,D as l,ru as m,Zb as n,iP as o,Xi as p,tn as q,nP as r,zu as s,ot as t,zr as u,rP as v,iT as w,oP as x,sP as y};
