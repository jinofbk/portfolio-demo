(()=>{var En=Object.create;var Nt=Object.defineProperty;var Sn=Object.getOwnPropertyDescriptor;var On=Object.getOwnPropertyNames;var Tn=Object.getPrototypeOf,Ln=Object.prototype.hasOwnProperty;var jn=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports);var An=(t,e,n,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of On(e))!Ln.call(t,s)&&s!==n&&Nt(t,s,{get:()=>e[s],enumerable:!(r=Sn(e,s))||r.enumerable});return t};var qn=(t,e,n)=>(n=t!=null?En(Tn(t)):{},An(e||!t||!t.__esModule?Nt(n,"default",{value:t,enumerable:!0}):n,t));var Ct=jn((Ke,ut)=>{(function(e,n){typeof Ke=="object"&&typeof ut=="object"?ut.exports=n():typeof define=="function"&&define.amd?define([],n):typeof Ke=="object"?Ke.nunjucks=n():e.nunjucks=n()})(typeof self<"u"?self:Ke,function(){return(function(t){var e={};function n(r){if(e[r])return e[r].exports;var s=e[r]={i:r,l:!1,exports:{}};return t[r].call(s.exports,s,s.exports,n),s.l=!0,s.exports}return n.m=t,n.c=e,n.d=function(r,s,a){n.o(r,s)||Object.defineProperty(r,s,{configurable:!1,enumerable:!0,get:a})},n.n=function(r){var s=r&&r.__esModule?function(){return r.default}:function(){return r};return n.d(s,"a",s),s},n.o=function(r,s){return Object.prototype.hasOwnProperty.call(r,s)},n.p="",n(n.s=11)})([(function(t,p,n){"use strict";var r=Array.prototype,s=Object.prototype,a={"&":"&amp;",'"':"&quot;","'":"&#39;","<":"&lt;",">":"&gt;","\\":"&#92;"},d=/[&"'<>\\]/g,p=t.exports={};function g(E,q){return s.hasOwnProperty.call(E,q)}p.hasOwnProp=g;function j(E){return a[E]}function N(E,q,$){if($.Update||($=new p.TemplateError($)),$.Update(E),!q){var M=$;$=new Error(M.message),$.name=M.name}return $}p._prettifyError=N;function k(E,q,$){var M,G;E instanceof Error&&(G=E,E=G.name+": "+G.message),Object.setPrototypeOf?(M=new Error(E),Object.setPrototypeOf(M,k.prototype)):(M=this,Object.defineProperty(M,"message",{enumerable:!1,writable:!0,value:E})),Object.defineProperty(M,"name",{value:"Template render error"}),Error.captureStackTrace&&Error.captureStackTrace(M,this.constructor);var ne;if(G){var X=Object.getOwnPropertyDescriptor(G,"stack");ne=X&&(X.get||function(){return X.value}),ne||(ne=function(){return G.stack})}else{var pe=new Error(E).stack;ne=function(){return pe}}return Object.defineProperty(M,"stack",{get:function(){return ne.call(M)}}),Object.defineProperty(M,"cause",{value:G}),M.lineno=q,M.colno=$,M.firstUpdate=!0,M.Update=function(Z){var ee="("+(Z||"unknown path")+")";return this.firstUpdate&&(this.lineno&&this.colno?ee+=" [Line "+this.lineno+", Column "+this.colno+"]":this.lineno&&(ee+=" [Line "+this.lineno+"]")),ee+=`
 `,this.firstUpdate&&(ee+=" "),this.message=ee+(this.message||""),this.firstUpdate=!1,this},M}Object.setPrototypeOf?Object.setPrototypeOf(k.prototype,Error.prototype):k.prototype=Object.create(Error.prototype,{constructor:{value:k}}),p.TemplateError=k;function v(E){return E.replace(d,j)}p.escape=v;function T(E){return s.toString.call(E)==="[object Function]"}p.isFunction=T;function i(E){return s.toString.call(E)==="[object Array]"}p.isArray=i;function o(E){return s.toString.call(E)==="[object String]"}p.isString=o;function c(E){return s.toString.call(E)==="[object Object]"}p.isObject=c;function b(E){return E?typeof E=="string"?E.split("."):[E]:[]}function _(E){var q=b(E);return function(M){for(var G=M,ne=0;ne<q.length;ne++){var X=q[ne];if(g(G,X))G=G[X];else return}return G}}p.getAttrGetter=_;function y(E,q,$){for(var M={},G=T(q)?q:_(q),ne=0;ne<E.length;ne++){var X=E[ne],pe=G(X,ne);if(pe===void 0&&$===!0)throw new TypeError('groupby: attribute "'+q+'" resolved to undefined');(M[pe]||(M[pe]=[])).push(X)}return M}p.groupBy=y;function l(E){return Array.prototype.slice.call(E)}p.toArray=l;function u(E){var q=[];if(!E)return q;for(var $=E.length,M=l(arguments).slice(1),G=-1;++G<$;)A(M,E[G])===-1&&q.push(E[G]);return q}p.without=u;function h(E,q){for(var $="",M=0;M<q;M++)$+=E;return $}p.repeat=h;function f(E,q,$){if(E!=null){if(r.forEach&&E.forEach===r.forEach)E.forEach(q,$);else if(E.length===+E.length)for(var M=0,G=E.length;M<G;M++)q.call($,E[M],M,E)}}p.each=f;function m(E,q){var $=[];if(E==null)return $;if(r.map&&E.map===r.map)return E.map(q);for(var M=0;M<E.length;M++)$[$.length]=q(E[M],M);return E.length===+E.length&&($.length=E.length),$}p.map=m;function x(E,q,$){var M=-1;function G(){M++,M<E.length?q(E[M],M,G,$):$()}G()}p.asyncIter=x;function w(E,q,$){var M=C(E||{}),G=M.length,ne=-1;function X(){ne++;var pe=M[ne];ne<G?q(pe,E[pe],ne,G,X):$()}X()}p.asyncFor=w;function A(E,q,$){return Array.prototype.indexOf.call(E||[],q,$)}p.indexOf=A;function C(E){var q=[];for(var $ in E)g(E,$)&&q.push($);return q}p.keys=C;function P(E){return C(E).map(function(q){return[q,E[q]]})}p._entries=P;function R(E){return C(E).map(function(q){return E[q]})}p._values=R;function F(E,q){return E=E||{},C(q).forEach(function($){E[$]=q[$]}),E}p._assign=p.extend=F;function L(E,q){if(i(q)||o(q))return q.indexOf(E)!==-1;if(c(q))return E in q;throw new Error('Cannot use "in" operator to search for "'+E+'" in unexpected types.')}p.inOperator=L}),(function(t,e,n){"use strict";function r(o,c){for(var b=0;b<c.length;b++){var _=c[b];_.enumerable=_.enumerable||!1,_.configurable=!0,"value"in _&&(_.writable=!0),Object.defineProperty(o,a(_.key),_)}}function s(o,c,b){return c&&r(o.prototype,c),b&&r(o,b),Object.defineProperty(o,"prototype",{writable:!1}),o}function a(o){var c=d(o,"string");return typeof c=="symbol"?c:String(c)}function d(o,c){if(typeof o!="object"||o===null)return o;var b=o[Symbol.toPrimitive];if(b!==void 0){var _=b.call(o,c||"default");if(typeof _!="object")return _;throw new TypeError("@@toPrimitive must return a primitive value.")}return(c==="string"?String:Number)(o)}function p(o,c){o.prototype=Object.create(c.prototype),o.prototype.constructor=o,g(o,c)}function g(o,c){return g=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(_,y){return _.__proto__=y,_},g(o,c)}var j=n(16),N=n(0);function k(o,c){return typeof o!="function"||typeof c!="function"?c:function(){var _=this.parent;this.parent=o;var y=c.apply(this,arguments);return this.parent=_,y}}function v(o,c,b){b=b||{},N.keys(b).forEach(function(y){b[y]=k(o.prototype[y],b[y])});var _=(function(y){p(l,y);function l(){return y.apply(this,arguments)||this}return s(l,[{key:"typename",get:function(){return c}}]),l})(o);return N._assign(_.prototype,b),_}var T=(function(){function o(){this.init.apply(this,arguments)}var c=o.prototype;return c.init=function(){},o.extend=function(_,y){return typeof _=="object"&&(y=_,_="anonymous"),v(this,_,y)},s(o,[{key:"typename",get:function(){return this.constructor.name}}]),o})(),i=(function(o){p(c,o);function c(){var _,y;return y=o.call(this)||this,(_=y).init.apply(_,arguments),y}var b=c.prototype;return b.init=function(){},c.extend=function(y,l){return typeof y=="object"&&(l=y,y="anonymous"),v(this,y,l)},s(c,[{key:"typename",get:function(){return this.constructor.name}}]),c})(j);t.exports={Obj:T,EmitterObj:i}}),(function(t,e,n){"use strict";var r=n(0),s=Array.from,a=typeof Symbol=="function"&&Symbol.iterator&&typeof s=="function",d=(function(){function m(w,A){this.variables=Object.create(null),this.parent=w,this.topLevel=!1,this.isolateWrites=A}var x=m.prototype;return x.set=function(A,C,P){var R=A.split("."),F=this.variables,L=this;if(P&&(L=this.resolve(R[0],!0))){L.set(A,C);return}for(var E=0;E<R.length-1;E++){var q=R[E];F[q]||(F[q]={}),F=F[q]}F[R[R.length-1]]=C},x.get=function(A){var C=this.variables[A];return C!==void 0?C:null},x.lookup=function(A){var C=this.parent,P=this.variables[A];return P!==void 0?P:C&&C.lookup(A)},x.resolve=function(A,C){var P=C&&this.isolateWrites?void 0:this.parent,R=this.variables[A];return R!==void 0?this:P&&P.resolve(A)},x.push=function(A){return new m(this,A)},x.pop=function(){return this.parent},m})();function p(m,x,w){return function(){for(var C=arguments.length,P=new Array(C),R=0;R<C;R++)P[R]=arguments[R];var F=k(P),L,E=N(P);if(F>m.length)L=P.slice(0,m.length),P.slice(L.length,F).forEach(function(M,G){G<x.length&&(E[x[G]]=M)}),L.push(E);else if(F<m.length){L=P.slice(0,F);for(var q=F;q<m.length;q++){var $=m[q];L.push(E[$]),delete E[$]}L.push(E)}else L=P;return w.apply(this,L)}}function g(m){return m.__keywords=!0,m}function j(m){return m&&Object.prototype.hasOwnProperty.call(m,"__keywords")}function N(m){var x=m.length;if(x){var w=m[x-1];if(j(w))return w}return{}}function k(m){var x=m.length;if(x===0)return 0;var w=m[x-1];return j(w)?x-1:x}function v(m){if(typeof m!="string")return m;this.val=m,this.length=m.length}v.prototype=Object.create(String.prototype,{length:{writable:!0,configurable:!0,value:0}}),v.prototype.valueOf=function(){return this.val},v.prototype.toString=function(){return this.val};function T(m,x){return m instanceof v?new v(x):x.toString()}function i(m){var x=typeof m;return x==="string"?new v(m):x!=="function"?m:function(A){var C=m.apply(this,arguments);return typeof C=="string"?new v(C):C}}function o(m,x){return m=m??"",x&&!(m instanceof v)&&(m=r.escape(m.toString())),m}function c(m,x,w){if(m==null)throw new r.TemplateError("attempted to output null or undefined value",x+1,w+1);return m}function b(m,x){if(m!=null)return typeof m[x]=="function"?function(){for(var w=arguments.length,A=new Array(w),C=0;C<w;C++)A[C]=arguments[C];return m[x].apply(m,A)}:m[x]}function _(m,x,w,A){if(m){if(typeof m!="function")throw new Error("Unable to call `"+x+"`, which is not a function")}else throw new Error("Unable to call `"+x+"`, which is undefined or falsey");return m.apply(w,A)}function y(m,x,w){var A=x.lookup(w);return A!==void 0?A:m.lookup(w)}function l(m,x,w){return m.lineno?m:new r.TemplateError(m,x,w)}function u(m,x,w,A){if(r.isArray(m)){var C=m.length;r.asyncIter(m,function(R,F,L){switch(x){case 1:w(R,F,C,L);break;case 2:w(R[0],R[1],F,C,L);break;case 3:w(R[0],R[1],R[2],F,C,L);break;default:R.push(F,C,L),w.apply(this,R)}},A)}else r.asyncFor(m,function(R,F,L,E,q){w(R,F,L,E,q)},A)}function h(m,x,w,A){var C=0,P,R;function F(G,ne){C++,R[G]=ne,C===P&&A(null,R.join(""))}if(r.isArray(m))if(P=m.length,R=new Array(P),P===0)A(null,"");else for(var L=0;L<m.length;L++){var E=m[L];switch(x){case 1:w(E,L,P,F);break;case 2:w(E[0],E[1],L,P,F);break;case 3:w(E[0],E[1],E[2],L,P,F);break;default:E.push(L,P,F),w.apply(this,E)}}else{var q=r.keys(m||{});if(P=q.length,R=new Array(P),P===0)A(null,"");else for(var $=0;$<q.length;$++){var M=q[$];w(M,m[M],$,P,F)}}}function f(m){return typeof m!="object"||m===null||r.isArray(m)?m:a&&Symbol.iterator in m?s(m):m}t.exports={Frame:d,makeMacro:p,makeKeywordArgs:g,numArgs:k,suppressValue:o,ensureDefined:c,memberLookup:b,contextOrFrameLookup:y,callWrap:_,handleError:l,isArray:r.isArray,keys:r.keys,SafeString:v,copySafeness:T,markSafe:i,asyncEach:u,asyncAll:h,inOperator:r.inOperator,fromIterator:f}}),(function(t,e,n){"use strict";function r(J,z){for(var se=0;se<z.length;se++){var re=z[se];re.enumerable=re.enumerable||!1,re.configurable=!0,"value"in re&&(re.writable=!0),Object.defineProperty(J,a(re.key),re)}}function s(J,z,se){return z&&r(J.prototype,z),se&&r(J,se),Object.defineProperty(J,"prototype",{writable:!1}),J}function a(J){var z=d(J,"string");return typeof z=="symbol"?z:String(z)}function d(J,z){if(typeof J!="object"||J===null)return J;var se=J[Symbol.toPrimitive];if(se!==void 0){var re=se.call(J,z||"default");if(typeof re!="object")return re;throw new TypeError("@@toPrimitive must return a primitive value.")}return(z==="string"?String:Number)(J)}function p(J,z){J.prototype=Object.create(z.prototype),J.prototype.constructor=J,g(J,z)}function g(J,z){return g=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(re,ie){return re.__proto__=ie,re},g(J,z)}var j=n(1),N=j.Obj;function k(J,z,se){J instanceof z&&se.push(J),J instanceof v&&J.findAll(z,se)}var v=(function(J){p(z,J);function z(){return J.apply(this,arguments)||this}var se=z.prototype;return se.init=function(ie,ue){for(var ye=arguments,Le=this,$e=arguments.length,kn=new Array($e>2?$e-2:0),Ye=2;Ye<$e;Ye++)kn[Ye-2]=arguments[Ye];this.lineno=ie,this.colno=ue,this.fields.forEach(function(wn,xn){var ct=ye[xn+2];ct===void 0&&(ct=null),Le[wn]=ct})},se.findAll=function(ie,ue){var ye=this;return ue=ue||[],this instanceof i?this.children.forEach(function(Le){return k(Le,ie,ue)}):this.fields.forEach(function(Le){return k(ye[Le],ie,ue)}),ue},se.iterFields=function(ie){var ue=this;this.fields.forEach(function(ye){ie(ue[ye],ye)})},z})(N),T=(function(J){p(z,J);function z(){return J.apply(this,arguments)||this}return s(z,[{key:"typename",get:function(){return"Value"}},{key:"fields",get:function(){return["value"]}}]),z})(v),i=(function(J){p(z,J);function z(){return J.apply(this,arguments)||this}var se=z.prototype;return se.init=function(ie,ue,ye){J.prototype.init.call(this,ie,ue,ye||[])},se.addChild=function(ie){this.children.push(ie)},s(z,[{key:"typename",get:function(){return"NodeList"}},{key:"fields",get:function(){return["children"]}}]),z})(v),o=i.extend("Root"),c=T.extend("Literal"),b=T.extend("Symbol"),_=i.extend("Group"),y=i.extend("Array"),l=v.extend("Pair",{fields:["key","value"]}),u=i.extend("Dict"),h=v.extend("LookupVal",{fields:["target","val"]}),f=v.extend("If",{fields:["cond","body","else_"]}),m=f.extend("IfAsync"),x=v.extend("InlineIf",{fields:["cond","body","else_"]}),w=v.extend("For",{fields:["arr","name","body","else_"]}),A=w.extend("AsyncEach"),C=w.extend("AsyncAll"),P=v.extend("Macro",{fields:["name","args","body"]}),R=P.extend("Caller"),F=v.extend("Import",{fields:["template","target","withContext"]}),L=(function(J){p(z,J);function z(){return J.apply(this,arguments)||this}var se=z.prototype;return se.init=function(ie,ue,ye,Le,$e){J.prototype.init.call(this,ie,ue,ye,Le||new i,$e)},s(z,[{key:"typename",get:function(){return"FromImport"}},{key:"fields",get:function(){return["template","names","withContext"]}}]),z})(v),E=v.extend("FunCall",{fields:["name","args"]}),q=E.extend("Filter"),$=q.extend("FilterAsync",{fields:["name","args","symbol"]}),M=u.extend("KeywordArgs"),G=v.extend("Block",{fields:["name","body"]}),ne=v.extend("Super",{fields:["blockName","symbol"]}),X=v.extend("TemplateRef",{fields:["template"]}),pe=X.extend("Extends"),me=v.extend("Include",{fields:["template","ignoreMissing"]}),Z=v.extend("Set",{fields:["targets","value"]}),ee=v.extend("Switch",{fields:["expr","cases","default"]}),U=v.extend("Case",{fields:["cond","body"]}),W=i.extend("Output"),V=v.extend("Capture",{fields:["body"]}),ae=c.extend("TemplateData"),be=v.extend("UnaryOp",{fields:["target"]}),fe=v.extend("BinOp",{fields:["left","right"]}),Ee=fe.extend("In"),O=fe.extend("Is"),B=fe.extend("Or"),D=fe.extend("And"),K=be.extend("Not"),Y=fe.extend("Add"),Q=fe.extend("Concat"),de=fe.extend("Sub"),te=fe.extend("Mul"),ce=fe.extend("Div"),ge=fe.extend("FloorDiv"),xe=fe.extend("Mod"),Oe=fe.extend("Pow"),vn=be.extend("Neg"),_n=be.extend("Pos"),bn=v.extend("Compare",{fields:["expr","ops"]}),yn=v.extend("CompareOperand",{fields:["expr","type"]}),dt=v.extend("CallExtension",{init:function(z,se,re,ie){this.parent(),this.extName=z.__name||z,this.prop=se,this.args=re||new i,this.contentArgs=ie||[],this.autoescape=z.autoescape},fields:["extName","prop","args","contentArgs"]}),gn=dt.extend("CallExtensionAsync");function Pe(J,z,se){var re=J.split(`
`);re.forEach(function(ie,ue){ie&&(se&&ue>0||!se)&&process.stdout.write(" ".repeat(z));var ye=ue===re.length-1?"":`
`;process.stdout.write(""+ie+ye)})}function Ie(J,z){if(z=z||0,Pe(J.typename+": ",z),J instanceof i)Pe(`
`),J.children.forEach(function(ie){Ie(ie,z+2)});else if(J instanceof dt)Pe(J.extName+"."+J.prop+`
`),J.args&&Ie(J.args,z+2),J.contentArgs&&J.contentArgs.forEach(function(ie){Ie(ie,z+2)});else{var se=[],re=null;J.iterFields(function(ie,ue){ie instanceof v?se.push([ue,ie]):(re=re||{},re[ue]=ie)}),re?Pe(JSON.stringify(re,null,2)+`
`,null,!0):Pe(`
`),se.forEach(function(ie){var ue=ie[0],ye=ie[1];Pe("["+ue+"] =>",z+2),Ie(ye,z+4)})}}t.exports={Node:v,Root:o,NodeList:i,Value:T,Literal:c,Symbol:b,Group:_,Array:y,Pair:l,Dict:u,Output:W,Capture:V,TemplateData:ae,If:f,IfAsync:m,InlineIf:x,For:w,AsyncEach:A,AsyncAll:C,Macro:P,Caller:R,Import:F,FromImport:L,FunCall:E,Filter:q,FilterAsync:$,KeywordArgs:M,Block:G,Super:ne,Extends:pe,Include:me,Set:Z,Switch:ee,Case:U,LookupVal:h,BinOp:fe,In:Ee,Is:O,Or:B,And:D,Not:K,Add:Y,Concat:Q,Sub:de,Mul:te,Div:ce,FloorDiv:ge,Mod:xe,Pow:Oe,Neg:vn,Pos:_n,Compare:bn,CompareOperand:yn,CallExtension:dt,CallExtensionAsync:gn,printNodes:Ie}}),(function(t,e){}),(function(t,e,n){"use strict";function r(c,b){c.prototype=Object.create(b.prototype),c.prototype.constructor=c,s(c,b)}function s(c,b){return s=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(y,l){return y.__proto__=l,y},s(c,b)}var a=n(8),d=n(17),p=n(3),g=n(0),j=g.TemplateError,N=n(2),k=N.Frame,v=n(1),T=v.Obj,i={"==":"==","===":"===","!=":"!=","!==":"!==","<":"<",">":">","<=":"<=",">=":">="},o=(function(c){r(b,c);function b(){return c.apply(this,arguments)||this}var _=b.prototype;return _.init=function(l,u){this.templateName=l,this.codebuf=[],this.lastId=0,this.buffer=null,this.bufferStack=[],this._scopeClosers="",this.inBlock=!1,this.throwOnUndefined=u},_.fail=function(l,u,h){throw u!==void 0&&(u+=1),h!==void 0&&(h+=1),new j(l,u,h)},_._pushBuffer=function(){var l=this._tmpid();return this.bufferStack.push(this.buffer),this.buffer=l,this._emit("var "+this.buffer+' = "";'),l},_._popBuffer=function(){this.buffer=this.bufferStack.pop()},_._emit=function(l){this.codebuf.push(l)},_._emitLine=function(l){this._emit(l+`
`)},_._emitLines=function(){for(var l=this,u=arguments.length,h=new Array(u),f=0;f<u;f++)h[f]=arguments[f];h.forEach(function(m){return l._emitLine(m)})},_._emitFuncBegin=function(l,u){this.buffer="output",this._scopeClosers="",this._emitLine("function "+u+"(env, context, frame, runtime, cb) {"),this._emitLine("var lineno = "+l.lineno+";"),this._emitLine("var colno = "+l.colno+";"),this._emitLine("var "+this.buffer+' = "";'),this._emitLine("try {")},_._emitFuncEnd=function(l){l||this._emitLine("cb(null, "+this.buffer+");"),this._closeScopeLevels(),this._emitLine("} catch (e) {"),this._emitLine("  cb(runtime.handleError(e, lineno, colno));"),this._emitLine("}"),this._emitLine("}"),this.buffer=null},_._addScopeLevel=function(){this._scopeClosers+="})"},_._closeScopeLevels=function(){this._emitLine(this._scopeClosers+";"),this._scopeClosers=""},_._withScopedSyntax=function(l){var u=this._scopeClosers;this._scopeClosers="",l.call(this),this._closeScopeLevels(),this._scopeClosers=u},_._makeCallback=function(l){var u=this._tmpid();return"function("+u+(l?","+l:"")+`) {
if(`+u+") { cb("+u+"); return; }"},_._tmpid=function(){return this.lastId++,"t_"+this.lastId},_._templateName=function(){return this.templateName==null?"undefined":JSON.stringify(this.templateName)},_._compileChildren=function(l,u){var h=this;l.children.forEach(function(f){h.compile(f,u)})},_._compileAggregate=function(l,u,h,f){var m=this;h&&this._emit(h),l.children.forEach(function(x,w){w>0&&m._emit(","),m.compile(x,u)}),f&&this._emit(f)},_._compileExpression=function(l,u){this.assertType(l,p.Literal,p.Symbol,p.Group,p.Array,p.Dict,p.FunCall,p.Caller,p.Filter,p.LookupVal,p.Compare,p.InlineIf,p.In,p.Is,p.And,p.Or,p.Not,p.Add,p.Concat,p.Sub,p.Mul,p.Div,p.FloorDiv,p.Mod,p.Pow,p.Neg,p.Pos,p.Compare,p.NodeList),this.compile(l,u)},_.assertType=function(l){for(var u=arguments.length,h=new Array(u>1?u-1:0),f=1;f<u;f++)h[f-1]=arguments[f];h.some(function(m){return l instanceof m})||this.fail("assertType: invalid type: "+l.typename,l.lineno,l.colno)},_.compileCallExtension=function(l,u,h){var f=this,m=l.args,x=l.contentArgs,w=typeof l.autoescape=="boolean"?l.autoescape:!0;if(h||this._emit(this.buffer+" += runtime.suppressValue("),this._emit('env.getExtension("'+l.extName+'")["'+l.prop+'"]('),this._emit("context"),(m||x)&&this._emit(","),m&&(m instanceof p.NodeList||this.fail("compileCallExtension: arguments must be a NodeList, use `parser.parseSignature`"),m.children.forEach(function(C,P){f._compileExpression(C,u),(P!==m.children.length-1||x.length)&&f._emit(",")})),x.length&&x.forEach(function(C,P){if(P>0&&f._emit(","),C){f._emitLine("function(cb) {"),f._emitLine("if(!cb) { cb = function(err) { if(err) { throw err; }}}");var R=f._pushBuffer();f._withScopedSyntax(function(){f.compile(C,u),f._emitLine("cb(null, "+R+");")}),f._popBuffer(),f._emitLine("return "+R+";"),f._emitLine("}")}else f._emit("null")}),h){var A=this._tmpid();this._emitLine(", "+this._makeCallback(A)),this._emitLine(this.buffer+" += runtime.suppressValue("+A+", "+w+" && env.opts.autoescape);"),this._addScopeLevel()}else this._emit(")"),this._emit(", "+w+` && env.opts.autoescape);
`)},_.compileCallExtensionAsync=function(l,u){this.compileCallExtension(l,u,!0)},_.compileNodeList=function(l,u){this._compileChildren(l,u)},_.compileLiteral=function(l){if(typeof l.value=="string"){var u=l.value.replace(/\\/g,"\\\\");u=u.replace(/"/g,'\\"'),u=u.replace(/\n/g,"\\n"),u=u.replace(/\r/g,"\\r"),u=u.replace(/\t/g,"\\t"),u=u.replace(/\u2028/g,"\\u2028"),this._emit('"'+u+'"')}else l.value===null?this._emit("null"):this._emit(l.value.toString())},_.compileSymbol=function(l,u){var h=l.value,f=u.lookup(h);f?this._emit(f):this._emit('runtime.contextOrFrameLookup(context, frame, "'+h+'")')},_.compileGroup=function(l,u){this._compileAggregate(l,u,"(",")")},_.compileArray=function(l,u){this._compileAggregate(l,u,"[","]")},_.compileDict=function(l,u){this._compileAggregate(l,u,"{","}")},_.compilePair=function(l,u){var h=l.key,f=l.value;h instanceof p.Symbol?h=new p.Literal(h.lineno,h.colno,h.value):h instanceof p.Literal&&typeof h.value=="string"||this.fail("compilePair: Dict keys must be strings or names",h.lineno,h.colno),this.compile(h,u),this._emit(": "),this._compileExpression(f,u)},_.compileInlineIf=function(l,u){this._emit("("),this.compile(l.cond,u),this._emit("?"),this.compile(l.body,u),this._emit(":"),l.else_!==null?this.compile(l.else_,u):this._emit('""'),this._emit(")")},_.compileIn=function(l,u){this._emit("runtime.inOperator("),this.compile(l.left,u),this._emit(","),this.compile(l.right,u),this._emit(")")},_.compileIs=function(l,u){var h=l.right.name?l.right.name.value:l.right.value;this._emit('env.getTest("'+h+'").call(context, '),this.compile(l.left,u),l.right.args&&(this._emit(","),this.compile(l.right.args,u)),this._emit(") === true")},_._binOpEmitter=function(l,u,h){this.compile(l.left,u),this._emit(h),this.compile(l.right,u)},_.compileOr=function(l,u){return this._binOpEmitter(l,u," || ")},_.compileAnd=function(l,u){return this._binOpEmitter(l,u," && ")},_.compileAdd=function(l,u){return this._binOpEmitter(l,u," + ")},_.compileConcat=function(l,u){return this._binOpEmitter(l,u,' + "" + ')},_.compileSub=function(l,u){return this._binOpEmitter(l,u," - ")},_.compileMul=function(l,u){return this._binOpEmitter(l,u," * ")},_.compileDiv=function(l,u){return this._binOpEmitter(l,u," / ")},_.compileMod=function(l,u){return this._binOpEmitter(l,u," % ")},_.compileNot=function(l,u){this._emit("!"),this.compile(l.target,u)},_.compileFloorDiv=function(l,u){this._emit("Math.floor("),this.compile(l.left,u),this._emit(" / "),this.compile(l.right,u),this._emit(")")},_.compilePow=function(l,u){this._emit("Math.pow("),this.compile(l.left,u),this._emit(", "),this.compile(l.right,u),this._emit(")")},_.compileNeg=function(l,u){this._emit("-"),this.compile(l.target,u)},_.compilePos=function(l,u){this._emit("+"),this.compile(l.target,u)},_.compileCompare=function(l,u){var h=this;this.compile(l.expr,u),l.ops.forEach(function(f){h._emit(" "+i[f.type]+" "),h.compile(f.expr,u)})},_.compileLookupVal=function(l,u){this._emit("runtime.memberLookup(("),this._compileExpression(l.target,u),this._emit("),"),this._compileExpression(l.val,u),this._emit(")")},_._getNodeName=function(l){switch(l.typename){case"Symbol":return l.value;case"FunCall":return"the return value of ("+this._getNodeName(l.name)+")";case"LookupVal":return this._getNodeName(l.target)+'["'+this._getNodeName(l.val)+'"]';case"Literal":return l.value.toString();default:return"--expression--"}},_.compileFunCall=function(l,u){this._emit("(lineno = "+l.lineno+", colno = "+l.colno+", "),this._emit("runtime.callWrap("),this._compileExpression(l.name,u),this._emit(', "'+this._getNodeName(l.name).replace(/"/g,'\\"')+'", context, '),this._compileAggregate(l.args,u,"[","])"),this._emit(")")},_.compileFilter=function(l,u){var h=l.name;this.assertType(h,p.Symbol),this._emit('env.getFilter("'+h.value+'").call(context, '),this._compileAggregate(l.args,u),this._emit(")")},_.compileFilterAsync=function(l,u){var h=l.name,f=l.symbol.value;this.assertType(h,p.Symbol),u.set(f,f),this._emit('env.getFilter("'+h.value+'").call(context, '),this._compileAggregate(l.args,u),this._emitLine(", "+this._makeCallback(f)),this._addScopeLevel()},_.compileKeywordArgs=function(l,u){this._emit("runtime.makeKeywordArgs("),this.compileDict(l,u),this._emit(")")},_.compileSet=function(l,u){var h=this,f=[];l.targets.forEach(function(m){var x=m.value,w=u.lookup(x);w==null&&(w=h._tmpid(),h._emitLine("var "+w+";")),f.push(w)}),l.value?(this._emit(f.join(" = ")+" = "),this._compileExpression(l.value,u),this._emitLine(";")):(this._emit(f.join(" = ")+" = "),this.compile(l.body,u),this._emitLine(";")),l.targets.forEach(function(m,x){var w=f[x],A=m.value;h._emitLine('frame.set("'+A+'", '+w+", true);"),h._emitLine("if(frame.topLevel) {"),h._emitLine('context.setVariable("'+A+'", '+w+");"),h._emitLine("}"),A.charAt(0)!=="_"&&(h._emitLine("if(frame.topLevel) {"),h._emitLine('context.addExport("'+A+'", '+w+");"),h._emitLine("}"))})},_.compileSwitch=function(l,u){var h=this;this._emit("switch ("),this.compile(l.expr,u),this._emit(") {"),l.cases.forEach(function(f,m){h._emit("case "),h.compile(f.cond,u),h._emit(": "),h.compile(f.body,u),f.body.children.length&&h._emitLine("break;")}),l.default&&(this._emit("default:"),this.compile(l.default,u)),this._emit("}")},_.compileIf=function(l,u,h){var f=this;this._emit("if("),this._compileExpression(l.cond,u),this._emitLine(") {"),this._withScopedSyntax(function(){f.compile(l.body,u),h&&f._emit("cb()")}),l.else_?(this._emitLine(`}
else {`),this._withScopedSyntax(function(){f.compile(l.else_,u),h&&f._emit("cb()")})):h&&(this._emitLine(`}
else {`),this._emit("cb()")),this._emitLine("}")},_.compileIfAsync=function(l,u){this._emit("(function(cb) {"),this.compileIf(l,u,!0),this._emit("})("+this._makeCallback()),this._addScopeLevel()},_._emitLoopBindings=function(l,u,h,f){var m=this,x=[{name:"index",val:h+" + 1"},{name:"index0",val:h},{name:"revindex",val:f+" - "+h},{name:"revindex0",val:f+" - "+h+" - 1"},{name:"first",val:h+" === 0"},{name:"last",val:h+" === "+f+" - 1"},{name:"length",val:f}];x.forEach(function(w){m._emitLine('frame.set("loop.'+w.name+'", '+w.val+");")})},_.compileFor=function(l,u){var h=this,f=this._tmpid(),m=this._tmpid(),x=this._tmpid();if(u=u.push(),this._emitLine("frame = frame.push();"),this._emit("var "+x+" = "),this._compileExpression(l.arr,u),this._emitLine(";"),this._emit("if("+x+") {"),this._emitLine(x+" = runtime.fromIterator("+x+");"),l.name instanceof p.Array){this._emitLine("var "+f+";"),this._emitLine("if(runtime.isArray("+x+")) {"),this._emitLine("var "+m+" = "+x+".length;"),this._emitLine("for("+f+"=0; "+f+" < "+x+".length; "+f+"++) {"),l.name.children.forEach(function(L,E){var q=h._tmpid();h._emitLine("var "+q+" = "+x+"["+f+"]["+E+"];"),h._emitLine('frame.set("'+L+'", '+x+"["+f+"]["+E+"]);"),u.set(l.name.children[E].value,q)}),this._emitLoopBindings(l,x,f,m),this._withScopedSyntax(function(){h.compile(l.body,u)}),this._emitLine("}"),this._emitLine("} else {");var w=l.name.children,A=w[0],C=w[1],P=this._tmpid(),R=this._tmpid();u.set(A.value,P),u.set(C.value,R),this._emitLine(f+" = -1;"),this._emitLine("var "+m+" = runtime.keys("+x+").length;"),this._emitLine("for(var "+P+" in "+x+") {"),this._emitLine(f+"++;"),this._emitLine("var "+R+" = "+x+"["+P+"];"),this._emitLine('frame.set("'+A.value+'", '+P+");"),this._emitLine('frame.set("'+C.value+'", '+R+");"),this._emitLoopBindings(l,x,f,m),this._withScopedSyntax(function(){h.compile(l.body,u)}),this._emitLine("}"),this._emitLine("}")}else{var F=this._tmpid();u.set(l.name.value,F),this._emitLine("var "+m+" = "+x+".length;"),this._emitLine("for(var "+f+"=0; "+f+" < "+x+".length; "+f+"++) {"),this._emitLine("var "+F+" = "+x+"["+f+"];"),this._emitLine('frame.set("'+l.name.value+'", '+F+");"),this._emitLoopBindings(l,x,f,m),this._withScopedSyntax(function(){h.compile(l.body,u)}),this._emitLine("}")}this._emitLine("}"),l.else_&&(this._emitLine("if (!"+m+") {"),this.compile(l.else_,u),this._emitLine("}")),this._emitLine("frame = frame.pop();")},_._compileAsyncLoop=function(l,u,h){var f=this,m=this._tmpid(),x=this._tmpid(),w=this._tmpid(),A=h?"asyncAll":"asyncEach";if(u=u.push(),this._emitLine("frame = frame.push();"),this._emit("var "+w+" = runtime.fromIterator("),this._compileExpression(l.arr,u),this._emitLine(");"),l.name instanceof p.Array){var C=l.name.children.length;this._emit("runtime."+A+"("+w+", "+C+", function("),l.name.children.forEach(function(F){f._emit(F.value+",")}),this._emit(m+","+x+",next) {"),l.name.children.forEach(function(F){var L=F.value;u.set(L,L),f._emitLine('frame.set("'+L+'", '+L+");")})}else{var P=l.name.value;this._emitLine("runtime."+A+"("+w+", 1, function("+P+", "+m+", "+x+",next) {"),this._emitLine('frame.set("'+P+'", '+P+");"),u.set(P,P)}this._emitLoopBindings(l,w,m,x),this._withScopedSyntax(function(){var F;h&&(F=f._pushBuffer()),f.compile(l.body,u),f._emitLine("next("+m+(F?","+F:"")+");"),h&&f._popBuffer()});var R=this._tmpid();this._emitLine("}, "+this._makeCallback(R)),this._addScopeLevel(),h&&this._emitLine(this.buffer+" += "+R+";"),l.else_&&(this._emitLine("if (!"+w+".length) {"),this.compile(l.else_,u),this._emitLine("}")),this._emitLine("frame = frame.pop();")},_.compileAsyncEach=function(l,u){this._compileAsyncLoop(l,u)},_.compileAsyncAll=function(l,u){this._compileAsyncLoop(l,u,!0)},_._compileMacro=function(l,u){var h=this,f=[],m=null,x="macro_"+this._tmpid(),w=u!==void 0;l.args.children.forEach(function(L,E){E===l.args.children.length-1&&L instanceof p.Dict?m=L:(h.assertType(L,p.Symbol),f.push(L))});var A=[].concat(f.map(function(L){return"l_"+L.value}),["kwargs"]),C=f.map(function(L){return'"'+L.value+'"'}),P=(m&&m.children||[]).map(function(L){return'"'+L.key.value+'"'}),R;w?R=u.push(!0):R=new k,this._emitLines("var "+x+" = runtime.makeMacro(","["+C.join(", ")+"], ","["+P.join(", ")+"], ","function ("+A.join(", ")+") {","var callerFrame = frame;","frame = "+(w?"frame.push(true);":"new runtime.Frame();"),"kwargs = kwargs || {};",'if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {','frame.set("caller", kwargs.caller); }'),f.forEach(function(L){h._emitLine('frame.set("'+L.value+'", l_'+L.value+");"),R.set(L.value,"l_"+L.value)}),m&&m.children.forEach(function(L){var E=L.key.value;h._emit('frame.set("'+E+'", '),h._emit('Object.prototype.hasOwnProperty.call(kwargs, "'+E+'")'),h._emit(' ? kwargs["'+E+'"] : '),h._compileExpression(L.value,R),h._emit(");")});var F=this._pushBuffer();return this._withScopedSyntax(function(){h.compile(l.body,R)}),this._emitLine("frame = "+(w?"frame.pop();":"callerFrame;")),this._emitLine("return new runtime.SafeString("+F+");"),this._emitLine("});"),this._popBuffer(),x},_.compileMacro=function(l,u){var h=this._compileMacro(l),f=l.name.value;u.set(f,h),u.parent?this._emitLine('frame.set("'+f+'", '+h+");"):(l.name.value.charAt(0)!=="_"&&this._emitLine('context.addExport("'+f+'");'),this._emitLine('context.setVariable("'+f+'", '+h+");"))},_.compileCaller=function(l,u){this._emit("(function (){");var h=this._compileMacro(l,u);this._emit("return "+h+";})()")},_._compileGetTemplate=function(l,u,h,f){var m=this._tmpid(),x=this._templateName(),w=this._makeCallback(m),A=h?"true":"false",C=f?"true":"false";return this._emit("env.getTemplate("),this._compileExpression(l.template,u),this._emitLine(", "+A+", "+x+", "+C+", "+w),m},_.compileImport=function(l,u){var h=l.target.value,f=this._compileGetTemplate(l,u,!1,!1);this._addScopeLevel(),this._emitLine(f+".getExported("+(l.withContext?"context.getVariables(), frame, ":"")+this._makeCallback(f)),this._addScopeLevel(),u.set(h,f),u.parent?this._emitLine('frame.set("'+h+'", '+f+");"):this._emitLine('context.setVariable("'+h+'", '+f+");")},_.compileFromImport=function(l,u){var h=this,f=this._compileGetTemplate(l,u,!1,!1);this._addScopeLevel(),this._emitLine(f+".getExported("+(l.withContext?"context.getVariables(), frame, ":"")+this._makeCallback(f)),this._addScopeLevel(),l.names.children.forEach(function(m){var x,w,A=h._tmpid();m instanceof p.Pair?(x=m.key.value,w=m.value.value):(x=m.value,w=x),h._emitLine("if(Object.prototype.hasOwnProperty.call("+f+', "'+x+'")) {'),h._emitLine("var "+A+" = "+f+"."+x+";"),h._emitLine("} else {"),h._emitLine(`cb(new Error("cannot import '`+x+`'")); return;`),h._emitLine("}"),u.set(w,A),u.parent?h._emitLine('frame.set("'+w+'", '+A+");"):h._emitLine('context.setVariable("'+w+'", '+A+");")})},_.compileBlock=function(l){var u=this._tmpid();this.inBlock||this._emit('(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : '),this._emit('context.getBlock("'+l.name.value+'")'),this.inBlock||this._emit(")"),this._emitLine("(env, context, frame, runtime, "+this._makeCallback(u)),this._emitLine(this.buffer+" += "+u+";"),this._addScopeLevel()},_.compileSuper=function(l,u){var h=l.blockName.value,f=l.symbol.value,m=this._makeCallback(f);this._emitLine('context.getSuper(env, "'+h+'", b_'+h+", frame, runtime, "+m),this._emitLine(f+" = runtime.markSafe("+f+");"),this._addScopeLevel(),u.set(f,f)},_.compileExtends=function(l,u){var h=this._tmpid(),f=this._compileGetTemplate(l,u,!0,!1);this._emitLine("parentTemplate = "+f),this._emitLine("for(var "+h+" in parentTemplate.blocks) {"),this._emitLine("context.addBlock("+h+", parentTemplate.blocks["+h+"]);"),this._emitLine("}"),this._addScopeLevel()},_.compileInclude=function(l,u){this._emitLine("var tasks = [];"),this._emitLine("tasks.push("),this._emitLine("function(callback) {");var h=this._compileGetTemplate(l,u,!1,l.ignoreMissing);this._emitLine("callback(null,"+h+");});"),this._emitLine("});");var f=this._tmpid();this._emitLine("tasks.push("),this._emitLine("function(template, callback){"),this._emitLine("template.render(context.getVariables(), frame, "+this._makeCallback(f)),this._emitLine("callback(null,"+f+");});"),this._emitLine("});"),this._emitLine("tasks.push("),this._emitLine("function(result, callback){"),this._emitLine(this.buffer+" += result;"),this._emitLine("callback(null);"),this._emitLine("});"),this._emitLine("env.waterfall(tasks, function(){"),this._addScopeLevel()},_.compileTemplateData=function(l,u){this.compileLiteral(l,u)},_.compileCapture=function(l,u){var h=this,f=this.buffer;this.buffer="output",this._emitLine("(function() {"),this._emitLine('var output = "";'),this._withScopedSyntax(function(){h.compile(l.body,u)}),this._emitLine("return output;"),this._emitLine("})()"),this.buffer=f},_.compileOutput=function(l,u){var h=this,f=l.children;f.forEach(function(m){m instanceof p.TemplateData?m.value&&(h._emit(h.buffer+" += "),h.compileLiteral(m,u),h._emitLine(";")):(h._emit(h.buffer+" += runtime.suppressValue("),h.throwOnUndefined&&h._emit("runtime.ensureDefined("),h.compile(m,u),h.throwOnUndefined&&h._emit(","+l.lineno+","+l.colno+")"),h._emit(`, env.opts.autoescape);
`))})},_.compileRoot=function(l,u){var h=this;u&&this.fail("compileRoot: root node can't have frame"),u=new k,this._emitFuncBegin(l,"root"),this._emitLine("var parentTemplate = null;"),this._compileChildren(l,u),this._emitLine("if(parentTemplate) {"),this._emitLine("parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);"),this._emitLine("} else {"),this._emitLine("cb(null, "+this.buffer+");"),this._emitLine("}"),this._emitFuncEnd(!0),this.inBlock=!0;var f=[],m=l.findAll(p.Block);m.forEach(function(x,w){var A=x.name.value;if(f.indexOf(A)!==-1)throw new Error('Block "'+A+'" defined more than once.');f.push(A),h._emitFuncBegin(x,"b_"+A);var C=new k;h._emitLine("var frame = frame.push(true);"),h.compile(x.body,C),h._emitFuncEnd()}),this._emitLine("return {"),m.forEach(function(x,w){var A="b_"+x.name.value;h._emitLine(A+": "+A+",")}),this._emitLine(`root: root
};`)},_.compile=function(l,u){var h=this["compile"+l.typename];h?h.call(this,l,u):this.fail("compile: Cannot compile node: "+l.typename,l.lineno,l.colno)},_.getCode=function(){return this.codebuf.join("")},b})(T);t.exports={compile:function(b,_,y,l,u){u===void 0&&(u={});var h=new o(l,u.throwOnUndefined),f=(y||[]).map(function(x){return x.preprocess}).filter(function(x){return!!x}),m=f.reduce(function(x,w){return w(x)},b);return h.compile(d.transform(a.parse(m,y,u),_,l)),h.getCode()},Compiler:o}}),(function(t,e,n){"use strict";function r(g,j){g.prototype=Object.create(j.prototype),g.prototype.constructor=g,s(g,j)}function s(g,j){return s=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(k,v){return k.__proto__=v,k},s(g,j)}var a=n(4),d=n(1),p=d.EmitterObj;t.exports=(function(g){r(j,g);function j(){return g.apply(this,arguments)||this}var N=j.prototype;return N.resolve=function(v,T){return a.resolve(a.dirname(v),T)},N.isRelative=function(v){return v.indexOf("./")===0||v.indexOf("../")===0},j})(p)}),(function(t,e,n){"use strict";function r(C,P){C.prototype=Object.create(P.prototype),C.prototype.constructor=C,s(C,P)}function s(C,P){return s=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(F,L){return F.__proto__=L,F},s(C,P)}var a=n(12),d=n(15),p=n(0),g=n(5),j=n(18),N=n(10),k=N.FileSystemLoader,v=N.WebLoader,T=N.PrecompiledLoader,i=n(20),o=n(21),c=n(1),b=c.Obj,_=c.EmitterObj,y=n(2),l=y.handleError,u=y.Frame,h=n(22);function f(C,P,R){a(function(){C(P,R)})}var m={type:"code",obj:{root:function(P,R,F,L,E){try{E(null,"")}catch(q){E(l(q,null,null))}}}},x=(function(C){r(P,C);function P(){return C.apply(this,arguments)||this}var R=P.prototype;return R.init=function(L,E){var q=this;E=this.opts=E||{},this.opts.dev=!!E.dev,this.opts.autoescape=E.autoescape!=null?E.autoescape:!0,this.opts.throwOnUndefined=!!E.throwOnUndefined,this.opts.trimBlocks=!!E.trimBlocks,this.opts.lstripBlocks=!!E.lstripBlocks,this.loaders=[],L?this.loaders=p.isArray(L)?L:[L]:k?this.loaders=[new k("views")]:v&&(this.loaders=[new v("/views")]),typeof window<"u"&&window.nunjucksPrecompiled&&this.loaders.unshift(new T(window.nunjucksPrecompiled)),this._initLoaders(),this.globals=o(),this.filters={},this.tests={},this.asyncFilters=[],this.extensions={},this.extensionsList=[],p._entries(j).forEach(function($){var M=$[0],G=$[1];return q.addFilter(M,G)}),p._entries(i).forEach(function($){var M=$[0],G=$[1];return q.addTest(M,G)})},R._initLoaders=function(){var L=this;this.loaders.forEach(function(E){E.cache={},typeof E.on=="function"&&(E.on("update",function(q,$){E.cache[q]=null,L.emit("update",q,$,E)}),E.on("load",function(q,$){L.emit("load",q,$,E)}))})},R.invalidateCache=function(){this.loaders.forEach(function(L){L.cache={}})},R.addExtension=function(L,E){return E.__name=L,this.extensions[L]=E,this.extensionsList.push(E),this},R.removeExtension=function(L){var E=this.getExtension(L);E&&(this.extensionsList=p.without(this.extensionsList,E),delete this.extensions[L])},R.getExtension=function(L){return this.extensions[L]},R.hasExtension=function(L){return!!this.extensions[L]},R.addGlobal=function(L,E){return this.globals[L]=E,this},R.getGlobal=function(L){if(typeof this.globals[L]>"u")throw new Error("global not found: "+L);return this.globals[L]},R.addFilter=function(L,E,q){var $=E;return q&&this.asyncFilters.push(L),this.filters[L]=$,this},R.getFilter=function(L){if(!this.filters[L])throw new Error("filter not found: "+L);return this.filters[L]},R.addTest=function(L,E){return this.tests[L]=E,this},R.getTest=function(L){if(!this.tests[L])throw new Error("test not found: "+L);return this.tests[L]},R.resolveTemplate=function(L,E,q){var $=L.isRelative&&E?L.isRelative(q):!1;return $&&L.resolve?L.resolve(E,q):q},R.getTemplate=function(L,E,q,$,M){var G=this,ne=this,X=null;if(L&&L.raw&&(L=L.raw),p.isFunction(q)&&(M=q,q=null,E=E||!1),p.isFunction(E)&&(M=E,E=!1),L instanceof A)X=L;else{if(typeof L!="string")throw new Error("template names must be a string: "+L);for(var pe=0;pe<this.loaders.length;pe++){var me=this.loaders[pe];if(X=me.cache[this.resolveTemplate(me,q,L)],X)break}}if(X)if(E&&X.compile(),M){M(null,X);return}else return X;var Z,ee=function(W,V){if(!V&&!W&&!$&&(W=new Error("template not found: "+L)),W)if(M){M(W);return}else throw W;var ae;V?(ae=new A(V.src,G,V.path,E),V.noCache||(V.loader.cache[L]=ae)):ae=new A(m,G,"",E),M?M(null,ae):Z=ae};return p.asyncIter(this.loaders,function(U,W,V,ae){function be(fe,Ee){fe?ae(fe):Ee?(Ee.loader=U,ae(null,Ee)):V()}L=ne.resolveTemplate(U,q,L),U.async?U.getSource(L,be):be(null,U.getSource(L))},ee),Z},R.express=function(L){return h(this,L)},R.render=function(L,E,q){p.isFunction(E)&&(q=E,E=null);var $=null;return this.getTemplate(L,function(M,G){if(M&&q)f(q,M);else{if(M)throw M;$=G.render(E,q)}}),$},R.renderString=function(L,E,q,$){p.isFunction(q)&&($=q,q={}),q=q||{};var M=new A(L,this,q.path);return M.render(E,$)},R.waterfall=function(L,E,q){return d(L,E,q)},P})(_),w=(function(C){r(P,C);function P(){return C.apply(this,arguments)||this}var R=P.prototype;return R.init=function(L,E,q){var $=this;this.env=q||new x,this.ctx=p.extend({},L),this.blocks={},this.exported=[],p.keys(E).forEach(function(M){$.addBlock(M,E[M])})},R.lookup=function(L){return L in this.env.globals&&!(L in this.ctx)?this.env.globals[L]:this.ctx[L]},R.setVariable=function(L,E){this.ctx[L]=E},R.getVariables=function(){return this.ctx},R.addBlock=function(L,E){return this.blocks[L]=this.blocks[L]||[],this.blocks[L].push(E),this},R.getBlock=function(L){if(!this.blocks[L])throw new Error('unknown block "'+L+'"');return this.blocks[L][0]},R.getSuper=function(L,E,q,$,M,G){var ne=p.indexOf(this.blocks[E]||[],q),X=this.blocks[E][ne+1],pe=this;if(ne===-1||!X)throw new Error('no super block available for "'+E+'"');X(L,pe,$,M,G)},R.addExport=function(L){this.exported.push(L)},R.getExported=function(){var L=this,E={};return this.exported.forEach(function(q){E[q]=L.ctx[q]}),E},P})(b),A=(function(C){r(P,C);function P(){return C.apply(this,arguments)||this}var R=P.prototype;return R.init=function(L,E,q,$){if(this.env=E||new x,p.isObject(L))switch(L.type){case"code":this.tmplProps=L.obj;break;case"string":this.tmplStr=L.obj;break;default:throw new Error("Unexpected template object type "+L.type+"; expected 'code', or 'string'")}else if(p.isString(L))this.tmplStr=L;else throw new Error("src must be a string or an object describing the source");if(this.path=q,$)try{this._compile()}catch(M){throw p._prettifyError(this.path,this.env.opts.dev,M)}else this.compiled=!1},R.render=function(L,E,q){var $=this;typeof L=="function"?(q=L,L={}):typeof E=="function"&&(q=E,E=null);var M=!E;try{this.compile()}catch(Z){var G=p._prettifyError(this.path,this.env.opts.dev,Z);if(q)return f(q,G);throw G}var ne=new w(L||{},this.blocks,this.env),X=E?E.push(!0):new u;X.topLevel=!0;var pe=null,me=!1;return this.rootRenderFunc(this.env,ne,X,y,function(Z,ee){if(!(me&&q&&typeof ee<"u"))if(Z&&(Z=p._prettifyError($.path,$.env.opts.dev,Z),me=!0),q)M?f(q,Z,ee):q(Z,ee);else{if(Z)throw Z;pe=ee}}),pe},R.getExported=function(L,E,q){typeof L=="function"&&(q=L,L={}),typeof E=="function"&&(q=E,E=null);try{this.compile()}catch(G){if(q)return q(G);throw G}var $=E?E.push():new u;$.topLevel=!0;var M=new w(L||{},this.blocks,this.env);this.rootRenderFunc(this.env,M,$,y,function(G){G?q(G,null):q(null,M.getExported())})},R.compile=function(){this.compiled||this._compile()},R._compile=function(){var L;if(this.tmplProps)L=this.tmplProps;else{var E=g.compile(this.tmplStr,this.env.asyncFilters,this.env.extensionsList,this.path,this.env.opts),q=new Function(E);L=q()}this.blocks=this._getBlocks(L),this.rootRenderFunc=L.root,this.compiled=!0},R._getBlocks=function(L){var E={};return p.keys(L).forEach(function(q){q.slice(0,2)==="b_"&&(E[q.slice(2)]=L[q])}),E},P})(b);t.exports={Environment:x,Template:A}}),(function(t,e,n){"use strict";function r(N,k){N.prototype=Object.create(k.prototype),N.prototype.constructor=N,s(N,k)}function s(N,k){return s=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(T,i){return T.__proto__=i,T},s(N,k)}var a=n(9),d=n(3),p=n(1).Obj,g=n(0),j=(function(N){r(k,N);function k(){return N.apply(this,arguments)||this}var v=k.prototype;return v.init=function(i){this.tokens=i,this.peeked=null,this.breakOnBlocks=null,this.dropLeadingWhitespace=!1,this.extensions=[]},v.nextToken=function(i){var o;if(this.peeked)if(!i&&this.peeked.type===a.TOKEN_WHITESPACE)this.peeked=null;else return o=this.peeked,this.peeked=null,o;if(o=this.tokens.nextToken(),!i)for(;o&&o.type===a.TOKEN_WHITESPACE;)o=this.tokens.nextToken();return o},v.peekToken=function(){return this.peeked=this.peeked||this.nextToken(),this.peeked},v.pushToken=function(i){if(this.peeked)throw new Error("pushToken: can only push one token on between reads");this.peeked=i},v.error=function(i,o,c){if(o===void 0||c===void 0){var b=this.peekToken()||{};o=b.lineno,c=b.colno}return o!==void 0&&(o+=1),c!==void 0&&(c+=1),new g.TemplateError(i,o,c)},v.fail=function(i,o,c){throw this.error(i,o,c)},v.skip=function(i){var o=this.nextToken();return!o||o.type!==i?(this.pushToken(o),!1):!0},v.expect=function(i){var o=this.nextToken();return o.type!==i&&this.fail("expected "+i+", got "+o.type,o.lineno,o.colno),o},v.skipValue=function(i,o){var c=this.nextToken();return!c||c.type!==i||c.value!==o?(this.pushToken(c),!1):!0},v.skipSymbol=function(i){return this.skipValue(a.TOKEN_SYMBOL,i)},v.advanceAfterBlockEnd=function(i){var o;return i||(o=this.peekToken(),o||this.fail("unexpected end of file"),o.type!==a.TOKEN_SYMBOL&&this.fail("advanceAfterBlockEnd: expected symbol token or explicit name to be passed"),i=this.nextToken().value),o=this.nextToken(),o&&o.type===a.TOKEN_BLOCK_END?o.value.charAt(0)==="-"&&(this.dropLeadingWhitespace=!0):this.fail("expected block end in "+i+" statement"),o},v.advanceAfterVariableEnd=function(){var i=this.nextToken();i&&i.type===a.TOKEN_VARIABLE_END?this.dropLeadingWhitespace=i.value.charAt(i.value.length-this.tokens.tags.VARIABLE_END.length-1)==="-":(this.pushToken(i),this.fail("expected variable end"))},v.parseFor=function(){var i=this.peekToken(),o,c;this.skipSymbol("for")?(o=new d.For(i.lineno,i.colno),c="endfor"):this.skipSymbol("asyncEach")?(o=new d.AsyncEach(i.lineno,i.colno),c="endeach"):this.skipSymbol("asyncAll")?(o=new d.AsyncAll(i.lineno,i.colno),c="endall"):this.fail("parseFor: expected for{Async}",i.lineno,i.colno),o.name=this.parsePrimary(),o.name instanceof d.Symbol||this.fail("parseFor: variable name expected for loop");var b=this.peekToken().type;if(b===a.TOKEN_COMMA){var _=o.name;for(o.name=new d.Array(_.lineno,_.colno),o.name.addChild(_);this.skip(a.TOKEN_COMMA);){var y=this.parsePrimary();o.name.addChild(y)}}return this.skipSymbol("in")||this.fail('parseFor: expected "in" keyword for loop',i.lineno,i.colno),o.arr=this.parseExpression(),this.advanceAfterBlockEnd(i.value),o.body=this.parseUntilBlocks(c,"else"),this.skipSymbol("else")&&(this.advanceAfterBlockEnd("else"),o.else_=this.parseUntilBlocks(c)),this.advanceAfterBlockEnd(),o},v.parseMacro=function(){var i=this.peekToken();this.skipSymbol("macro")||this.fail("expected macro");var o=this.parsePrimary(!0),c=this.parseSignature(),b=new d.Macro(i.lineno,i.colno,o,c);return this.advanceAfterBlockEnd(i.value),b.body=this.parseUntilBlocks("endmacro"),this.advanceAfterBlockEnd(),b},v.parseCall=function(){var i=this.peekToken();this.skipSymbol("call")||this.fail("expected call");var o=this.parseSignature(!0)||new d.NodeList,c=this.parsePrimary();this.advanceAfterBlockEnd(i.value);var b=this.parseUntilBlocks("endcall");this.advanceAfterBlockEnd();var _=new d.Symbol(i.lineno,i.colno,"caller"),y=new d.Caller(i.lineno,i.colno,_,o,b),l=c.args.children;l[l.length-1]instanceof d.KeywordArgs||l.push(new d.KeywordArgs);var u=l[l.length-1];return u.addChild(new d.Pair(i.lineno,i.colno,_,y)),new d.Output(i.lineno,i.colno,[c])},v.parseWithContext=function(){var i=this.peekToken(),o=null;return this.skipSymbol("with")?o=!0:this.skipSymbol("without")&&(o=!1),o!==null&&(this.skipSymbol("context")||this.fail("parseFrom: expected context after with/without",i.lineno,i.colno)),o},v.parseImport=function(){var i=this.peekToken();this.skipSymbol("import")||this.fail("parseImport: expected import",i.lineno,i.colno);var o=this.parseExpression();this.skipSymbol("as")||this.fail('parseImport: expected "as" keyword',i.lineno,i.colno);var c=this.parseExpression(),b=this.parseWithContext(),_=new d.Import(i.lineno,i.colno,o,c,b);return this.advanceAfterBlockEnd(i.value),_},v.parseFrom=function(){var i=this.peekToken();this.skipSymbol("from")||this.fail("parseFrom: expected from");var o=this.parseExpression();this.skipSymbol("import")||this.fail("parseFrom: expected import",i.lineno,i.colno);for(var c=new d.NodeList,b;;){var _=this.peekToken();if(_.type===a.TOKEN_BLOCK_END){c.children.length||this.fail("parseFrom: Expected at least one import name",i.lineno,i.colno),_.value.charAt(0)==="-"&&(this.dropLeadingWhitespace=!0),this.nextToken();break}c.children.length>0&&!this.skip(a.TOKEN_COMMA)&&this.fail("parseFrom: expected comma",i.lineno,i.colno);var y=this.parsePrimary();if(y.value.charAt(0)==="_"&&this.fail("parseFrom: names starting with an underscore cannot be imported",y.lineno,y.colno),this.skipSymbol("as")){var l=this.parsePrimary();c.addChild(new d.Pair(y.lineno,y.colno,y,l))}else c.addChild(y);b=this.parseWithContext()}return new d.FromImport(i.lineno,i.colno,o,c,b)},v.parseBlock=function(){var i=this.peekToken();this.skipSymbol("block")||this.fail("parseBlock: expected block",i.lineno,i.colno);var o=new d.Block(i.lineno,i.colno);o.name=this.parsePrimary(),o.name instanceof d.Symbol||this.fail("parseBlock: variable name expected",i.lineno,i.colno),this.advanceAfterBlockEnd(i.value),o.body=this.parseUntilBlocks("endblock"),this.skipSymbol("endblock"),this.skipSymbol(o.name.value);var c=this.peekToken();return c||this.fail("parseBlock: expected endblock, got end of file"),this.advanceAfterBlockEnd(c.value),o},v.parseExtends=function(){var i="extends",o=this.peekToken();this.skipSymbol(i)||this.fail("parseTemplateRef: expected "+i);var c=new d.Extends(o.lineno,o.colno);return c.template=this.parseExpression(),this.advanceAfterBlockEnd(o.value),c},v.parseInclude=function(){var i="include",o=this.peekToken();this.skipSymbol(i)||this.fail("parseInclude: expected "+i);var c=new d.Include(o.lineno,o.colno);return c.template=this.parseExpression(),this.skipSymbol("ignore")&&this.skipSymbol("missing")&&(c.ignoreMissing=!0),this.advanceAfterBlockEnd(o.value),c},v.parseIf=function(){var i=this.peekToken(),o;this.skipSymbol("if")||this.skipSymbol("elif")||this.skipSymbol("elseif")?o=new d.If(i.lineno,i.colno):this.skipSymbol("ifAsync")?o=new d.IfAsync(i.lineno,i.colno):this.fail("parseIf: expected if, elif, or elseif",i.lineno,i.colno),o.cond=this.parseExpression(),this.advanceAfterBlockEnd(i.value),o.body=this.parseUntilBlocks("elif","elseif","else","endif");var c=this.peekToken();switch(c&&c.value){case"elseif":case"elif":o.else_=this.parseIf();break;case"else":this.advanceAfterBlockEnd(),o.else_=this.parseUntilBlocks("endif"),this.advanceAfterBlockEnd();break;case"endif":o.else_=null,this.advanceAfterBlockEnd();break;default:this.fail("parseIf: expected elif, else, or endif, got end of file")}return o},v.parseSet=function(){var i=this.peekToken();this.skipSymbol("set")||this.fail("parseSet: expected set",i.lineno,i.colno);for(var o=new d.Set(i.lineno,i.colno,[]),c;(c=this.parsePrimary())&&(o.targets.push(c),!!this.skip(a.TOKEN_COMMA)););return this.skipValue(a.TOKEN_OPERATOR,"=")?(o.value=this.parseExpression(),this.advanceAfterBlockEnd(i.value)):this.skip(a.TOKEN_BLOCK_END)?(o.body=new d.Capture(i.lineno,i.colno,this.parseUntilBlocks("endset")),o.value=null,this.advanceAfterBlockEnd()):this.fail("parseSet: expected = or block end in set tag",i.lineno,i.colno),o},v.parseSwitch=function(){var i="switch",o="endswitch",c="case",b="default",_=this.peekToken();!this.skipSymbol(i)&&!this.skipSymbol(c)&&!this.skipSymbol(b)&&this.fail('parseSwitch: expected "switch," "case" or "default"',_.lineno,_.colno);var y=this.parseExpression();this.advanceAfterBlockEnd(i),this.parseUntilBlocks(c,b,o);var l=this.peekToken(),u=[],h;do{this.skipSymbol(c);var f=this.parseExpression();this.advanceAfterBlockEnd(i);var m=this.parseUntilBlocks(c,b,o);u.push(new d.Case(l.line,l.col,f,m)),l=this.peekToken()}while(l&&l.value===c);switch(l.value){case b:this.advanceAfterBlockEnd(),h=this.parseUntilBlocks(o),this.advanceAfterBlockEnd();break;case o:this.advanceAfterBlockEnd();break;default:this.fail('parseSwitch: expected "case," "default" or "endswitch," got EOF.')}return new d.Switch(_.lineno,_.colno,y,u,h)},v.parseStatement=function(){var i=this.peekToken(),o;if(i.type!==a.TOKEN_SYMBOL&&this.fail("tag name expected",i.lineno,i.colno),this.breakOnBlocks&&g.indexOf(this.breakOnBlocks,i.value)!==-1)return null;switch(i.value){case"raw":return this.parseRaw();case"verbatim":return this.parseRaw("verbatim");case"if":case"ifAsync":return this.parseIf();case"for":case"asyncEach":case"asyncAll":return this.parseFor();case"block":return this.parseBlock();case"extends":return this.parseExtends();case"include":return this.parseInclude();case"set":return this.parseSet();case"macro":return this.parseMacro();case"call":return this.parseCall();case"import":return this.parseImport();case"from":return this.parseFrom();case"filter":return this.parseFilterStatement();case"switch":return this.parseSwitch();default:if(this.extensions.length)for(var c=0;c<this.extensions.length;c++){var b=this.extensions[c];if(g.indexOf(b.tags||[],i.value)!==-1)return b.parse(this,d,a)}this.fail("unknown block tag: "+i.value,i.lineno,i.colno)}return o},v.parseRaw=function(i){i=i||"raw";for(var o="end"+i,c=new RegExp("([\\s\\S]*?){%\\s*("+i+"|"+o+")\\s*(?=%})%}"),b=1,_="",y=null,l=this.advanceAfterBlockEnd();(y=this.tokens._extractRegex(c))&&b>0;){var u=y[0],h=y[1],f=y[2];f===i?b+=1:f===o&&(b-=1),b===0?(_+=h,this.tokens.backN(u.length-h.length)):_+=u}return new d.Output(l.lineno,l.colno,[new d.TemplateData(l.lineno,l.colno,_)])},v.parsePostfix=function(i){for(var o,c=this.peekToken();c;){if(c.type===a.TOKEN_LEFT_PAREN)i=new d.FunCall(c.lineno,c.colno,i,this.parseSignature());else if(c.type===a.TOKEN_LEFT_BRACKET)o=this.parseAggregate(),o.children.length>1&&this.fail("invalid index"),i=new d.LookupVal(c.lineno,c.colno,i,o.children[0]);else if(c.type===a.TOKEN_OPERATOR&&c.value==="."){this.nextToken();var b=this.nextToken();b.type!==a.TOKEN_SYMBOL&&this.fail("expected name as lookup value, got "+b.value,b.lineno,b.colno),o=new d.Literal(b.lineno,b.colno,b.value),i=new d.LookupVal(c.lineno,c.colno,i,o)}else break;c=this.peekToken()}return i},v.parseExpression=function(){var i=this.parseInlineIf();return i},v.parseInlineIf=function(){var i=this.parseOr();if(this.skipSymbol("if")){var o=this.parseOr(),c=i;i=new d.InlineIf(i.lineno,i.colno),i.body=c,i.cond=o,this.skipSymbol("else")?i.else_=this.parseOr():i.else_=null}return i},v.parseOr=function(){for(var i=this.parseAnd();this.skipSymbol("or");){var o=this.parseAnd();i=new d.Or(i.lineno,i.colno,i,o)}return i},v.parseAnd=function(){for(var i=this.parseNot();this.skipSymbol("and");){var o=this.parseNot();i=new d.And(i.lineno,i.colno,i,o)}return i},v.parseNot=function(){var i=this.peekToken();return this.skipSymbol("not")?new d.Not(i.lineno,i.colno,this.parseNot()):this.parseIn()},v.parseIn=function(){for(var i=this.parseIs();;){var o=this.nextToken();if(!o)break;var c=o.type===a.TOKEN_SYMBOL&&o.value==="not";if(c||this.pushToken(o),this.skipSymbol("in")){var b=this.parseIs();i=new d.In(i.lineno,i.colno,i,b),c&&(i=new d.Not(i.lineno,i.colno,i))}else{c&&this.pushToken(o);break}}return i},v.parseIs=function(){var i=this.parseCompare();if(this.skipSymbol("is")){var o=this.skipSymbol("not"),c=this.parseCompare();i=new d.Is(i.lineno,i.colno,i,c),o&&(i=new d.Not(i.lineno,i.colno,i))}return i},v.parseCompare=function(){for(var i=["==","===","!=","!==","<",">","<=",">="],o=this.parseConcat(),c=[];;){var b=this.nextToken();if(b)if(i.indexOf(b.value)!==-1)c.push(new d.CompareOperand(b.lineno,b.colno,this.parseConcat(),b.value));else{this.pushToken(b);break}else break}return c.length?new d.Compare(c[0].lineno,c[0].colno,o,c):o},v.parseConcat=function(){for(var i=this.parseAdd();this.skipValue(a.TOKEN_TILDE,"~");){var o=this.parseAdd();i=new d.Concat(i.lineno,i.colno,i,o)}return i},v.parseAdd=function(){for(var i=this.parseSub();this.skipValue(a.TOKEN_OPERATOR,"+");){var o=this.parseSub();i=new d.Add(i.lineno,i.colno,i,o)}return i},v.parseSub=function(){for(var i=this.parseMul();this.skipValue(a.TOKEN_OPERATOR,"-");){var o=this.parseMul();i=new d.Sub(i.lineno,i.colno,i,o)}return i},v.parseMul=function(){for(var i=this.parseDiv();this.skipValue(a.TOKEN_OPERATOR,"*");){var o=this.parseDiv();i=new d.Mul(i.lineno,i.colno,i,o)}return i},v.parseDiv=function(){for(var i=this.parseFloorDiv();this.skipValue(a.TOKEN_OPERATOR,"/");){var o=this.parseFloorDiv();i=new d.Div(i.lineno,i.colno,i,o)}return i},v.parseFloorDiv=function(){for(var i=this.parseMod();this.skipValue(a.TOKEN_OPERATOR,"//");){var o=this.parseMod();i=new d.FloorDiv(i.lineno,i.colno,i,o)}return i},v.parseMod=function(){for(var i=this.parsePow();this.skipValue(a.TOKEN_OPERATOR,"%");){var o=this.parsePow();i=new d.Mod(i.lineno,i.colno,i,o)}return i},v.parsePow=function(){for(var i=this.parseUnary();this.skipValue(a.TOKEN_OPERATOR,"**");){var o=this.parseUnary();i=new d.Pow(i.lineno,i.colno,i,o)}return i},v.parseUnary=function(i){var o=this.peekToken(),c;return this.skipValue(a.TOKEN_OPERATOR,"-")?c=new d.Neg(o.lineno,o.colno,this.parseUnary(!0)):this.skipValue(a.TOKEN_OPERATOR,"+")?c=new d.Pos(o.lineno,o.colno,this.parseUnary(!0)):c=this.parsePrimary(),i||(c=this.parseFilter(c)),c},v.parsePrimary=function(i){var o=this.nextToken(),c,b=null;if(o?o.type===a.TOKEN_STRING?c=o.value:o.type===a.TOKEN_INT?c=parseInt(o.value,10):o.type===a.TOKEN_FLOAT?c=parseFloat(o.value):o.type===a.TOKEN_BOOLEAN?o.value==="true"?c=!0:o.value==="false"?c=!1:this.fail("invalid boolean: "+o.value,o.lineno,o.colno):o.type===a.TOKEN_NONE?c=null:o.type===a.TOKEN_REGEX&&(c=new RegExp(o.value.body,o.value.flags)):this.fail("expected expression, got end of file"),c!==void 0?b=new d.Literal(o.lineno,o.colno,c):o.type===a.TOKEN_SYMBOL?b=new d.Symbol(o.lineno,o.colno,o.value):(this.pushToken(o),b=this.parseAggregate()),i||(b=this.parsePostfix(b)),b)return b;throw this.error("unexpected token: "+o.value,o.lineno,o.colno)},v.parseFilterName=function(){for(var i=this.expect(a.TOKEN_SYMBOL),o=i.value;this.skipValue(a.TOKEN_OPERATOR,".");)o+="."+this.expect(a.TOKEN_SYMBOL).value;return new d.Symbol(i.lineno,i.colno,o)},v.parseFilterArgs=function(i){if(this.peekToken().type===a.TOKEN_LEFT_PAREN){var o=this.parsePostfix(i);return o.args.children}return[]},v.parseFilter=function(i){for(;this.skip(a.TOKEN_PIPE);){var o=this.parseFilterName();i=new d.Filter(o.lineno,o.colno,o,new d.NodeList(o.lineno,o.colno,[i].concat(this.parseFilterArgs(i))))}return i},v.parseFilterStatement=function(){var i=this.peekToken();this.skipSymbol("filter")||this.fail("parseFilterStatement: expected filter");var o=this.parseFilterName(),c=this.parseFilterArgs(o);this.advanceAfterBlockEnd(i.value);var b=new d.Capture(o.lineno,o.colno,this.parseUntilBlocks("endfilter"));this.advanceAfterBlockEnd();var _=new d.Filter(o.lineno,o.colno,o,new d.NodeList(o.lineno,o.colno,[b].concat(c)));return new d.Output(o.lineno,o.colno,[_])},v.parseAggregate=function(){var i=this.nextToken(),o;switch(i.type){case a.TOKEN_LEFT_PAREN:o=new d.Group(i.lineno,i.colno);break;case a.TOKEN_LEFT_BRACKET:o=new d.Array(i.lineno,i.colno);break;case a.TOKEN_LEFT_CURLY:o=new d.Dict(i.lineno,i.colno);break;default:return null}for(;;){var c=this.peekToken().type;if(c===a.TOKEN_RIGHT_PAREN||c===a.TOKEN_RIGHT_BRACKET||c===a.TOKEN_RIGHT_CURLY){this.nextToken();break}if(o.children.length>0&&(this.skip(a.TOKEN_COMMA)||this.fail("parseAggregate: expected comma after expression",i.lineno,i.colno)),o instanceof d.Dict){var b=this.parsePrimary();this.skip(a.TOKEN_COLON)||this.fail("parseAggregate: expected colon after dict key",i.lineno,i.colno);var _=this.parseExpression();o.addChild(new d.Pair(b.lineno,b.colno,b,_))}else{var y=this.parseExpression();o.addChild(y)}}return o},v.parseSignature=function(i,o){var c=this.peekToken();if(!o&&c.type!==a.TOKEN_LEFT_PAREN){if(i)return null;this.fail("expected arguments",c.lineno,c.colno)}c.type===a.TOKEN_LEFT_PAREN&&(c=this.nextToken());for(var b=new d.NodeList(c.lineno,c.colno),_=new d.KeywordArgs(c.lineno,c.colno),y=!1;;){if(c=this.peekToken(),!o&&c.type===a.TOKEN_RIGHT_PAREN){this.nextToken();break}else if(o&&c.type===a.TOKEN_BLOCK_END)break;if(y&&!this.skip(a.TOKEN_COMMA))this.fail("parseSignature: expected comma after expression",c.lineno,c.colno);else{var l=this.parseExpression();this.skipValue(a.TOKEN_OPERATOR,"=")?_.addChild(new d.Pair(l.lineno,l.colno,l,this.parseExpression())):b.addChild(l)}y=!0}return _.children.length&&b.addChild(_),b},v.parseUntilBlocks=function(){for(var i=this.breakOnBlocks,o=arguments.length,c=new Array(o),b=0;b<o;b++)c[b]=arguments[b];this.breakOnBlocks=c;var _=this.parse();return this.breakOnBlocks=i,_},v.parseNodes=function(){for(var i,o=[];i=this.nextToken();)if(i.type===a.TOKEN_DATA){var c=i.value,b=this.peekToken(),_=b&&b.value;this.dropLeadingWhitespace&&(c=c.replace(/^\s*/,""),this.dropLeadingWhitespace=!1),b&&(b.type===a.TOKEN_BLOCK_START&&_.charAt(_.length-1)==="-"||b.type===a.TOKEN_VARIABLE_START&&_.charAt(this.tokens.tags.VARIABLE_START.length)==="-"||b.type===a.TOKEN_COMMENT&&_.charAt(this.tokens.tags.COMMENT_START.length)==="-")&&(c=c.replace(/\s*$/,"")),o.push(new d.Output(i.lineno,i.colno,[new d.TemplateData(i.lineno,i.colno,c)]))}else if(i.type===a.TOKEN_BLOCK_START){this.dropLeadingWhitespace=!1;var y=this.parseStatement();if(!y)break;o.push(y)}else if(i.type===a.TOKEN_VARIABLE_START){var l=this.parseExpression();this.dropLeadingWhitespace=!1,this.advanceAfterVariableEnd(),o.push(new d.Output(i.lineno,i.colno,[l]))}else i.type===a.TOKEN_COMMENT?this.dropLeadingWhitespace=i.value.charAt(i.value.length-this.tokens.tags.COMMENT_END.length-1)==="-":this.fail("Unexpected token at top-level: "+i.type,i.lineno,i.colno);return o},v.parse=function(){return new d.NodeList(0,0,this.parseNodes())},v.parseAsRoot=function(){return new d.Root(0,0,this.parseNodes())},k})(p);t.exports={parse:function(k,v,T){var i=new j(a.lex(k,T));return v!==void 0&&(i.extensions=v),i.parseAsRoot()},Parser:j}}),(function(t,e,n){"use strict";var r=n(0),s=` 
	\r `,a="()[]{}%*-+~/#,:|.<>=!",d="0123456789",p="{%",g="%}",j="{{",N="}}",k="{#",v="#}",T="string",i="whitespace",o="data",c="block-start",b="block-end",_="variable-start",y="variable-end",l="comment",u="left-paren",h="right-paren",f="left-bracket",m="right-bracket",x="left-curly",w="right-curly",A="operator",C="comma",P="colon",R="tilde",F="pipe",L="int",E="float",q="boolean",$="none",M="symbol",G="special",ne="regex";function X(me,Z,ee,U){return{type:me,value:Z,lineno:ee,colno:U}}var pe=(function(){function me(ee,U){this.str=ee,this.index=0,this.len=ee.length,this.lineno=0,this.colno=0,this.in_code=!1,U=U||{};var W=U.tags||{};this.tags={BLOCK_START:W.blockStart||p,BLOCK_END:W.blockEnd||g,VARIABLE_START:W.variableStart||j,VARIABLE_END:W.variableEnd||N,COMMENT_START:W.commentStart||k,COMMENT_END:W.commentEnd||v},this.trimBlocks=!!U.trimBlocks,this.lstripBlocks=!!U.lstripBlocks}var Z=me.prototype;return Z.nextToken=function(){var U=this.lineno,W=this.colno,V;if(this.in_code){var ae=this.current();if(this.isFinished())return null;if(ae==='"'||ae==="'")return X(T,this._parseString(ae),U,W);if(V=this._extract(s))return X(i,V,U,W);if((V=this._extractString(this.tags.BLOCK_END))||(V=this._extractString("-"+this.tags.BLOCK_END)))return this.in_code=!1,this.trimBlocks&&(ae=this.current(),ae===`
`?this.forward():ae==="\r"&&(this.forward(),ae=this.current(),ae===`
`?this.forward():this.back())),X(b,V,U,W);if((V=this._extractString(this.tags.VARIABLE_END))||(V=this._extractString("-"+this.tags.VARIABLE_END)))return this.in_code=!1,X(y,V,U,W);if(ae==="r"&&this.str.charAt(this.index+1)==="/"){this.forwardN(2);for(var be="";!this.isFinished();)if(this.current()==="/"&&this.previous()!=="\\"){this.forward();break}else be+=this.current(),this.forward();for(var fe=["g","i","m","y"],Ee="";!this.isFinished();){var O=fe.indexOf(this.current())!==-1;if(O)Ee+=this.current(),this.forward();else break}return X(ne,{body:be,flags:Ee},U,W)}else if(a.indexOf(ae)!==-1){this.forward();var B=["==","===","!=","!==","<=",">=","//","**"],D=ae+this.current(),K;switch(r.indexOf(B,D)!==-1&&(this.forward(),ae=D,r.indexOf(B,D+this.current())!==-1&&(ae=D+this.current(),this.forward())),ae){case"(":K=u;break;case")":K=h;break;case"[":K=f;break;case"]":K=m;break;case"{":K=x;break;case"}":K=w;break;case",":K=C;break;case":":K=P;break;case"~":K=R;break;case"|":K=F;break;default:K=A}return X(K,ae,U,W)}else if(V=this._extractUntil(s+a),V.match(/^[-+]?[0-9]+$/))if(this.current()==="."){this.forward();var Y=this._extract(d);return X(E,V+"."+Y,U,W)}else return X(L,V,U,W);else{if(V.match(/^(true|false)$/))return X(q,V,U,W);if(V==="none")return X($,V,U,W);if(V==="null")return X($,V,U,W);if(V)return X(M,V,U,W);throw new Error("Unexpected value while parsing: "+V)}}else{var Q=this.tags.BLOCK_START.charAt(0)+this.tags.VARIABLE_START.charAt(0)+this.tags.COMMENT_START.charAt(0)+this.tags.COMMENT_END.charAt(0);if(this.isFinished())return null;if((V=this._extractString(this.tags.BLOCK_START+"-"))||(V=this._extractString(this.tags.BLOCK_START)))return this.in_code=!0,X(c,V,U,W);if((V=this._extractString(this.tags.VARIABLE_START+"-"))||(V=this._extractString(this.tags.VARIABLE_START)))return this.in_code=!0,X(_,V,U,W);V="";var de,te=!1;for(this._matches(this.tags.COMMENT_START)&&(te=!0,V=this._extractString(this.tags.COMMENT_START));(de=this._extractUntil(Q))!==null;)if(V+=de,(this._matches(this.tags.BLOCK_START)||this._matches(this.tags.VARIABLE_START)||this._matches(this.tags.COMMENT_START))&&!te){if(this.lstripBlocks&&this._matches(this.tags.BLOCK_START)&&this.colno>0&&this.colno<=V.length){var ce=V.slice(-this.colno);if(/^\s+$/.test(ce)&&(V=V.slice(0,-this.colno),!V.length))return this.nextToken()}break}else if(this._matches(this.tags.COMMENT_END)){if(!te)throw new Error("unexpected end of comment");V+=this._extractString(this.tags.COMMENT_END);break}else V+=this.current(),this.forward();if(de===null&&te)throw new Error("expected end of comment, got end of file");return X(te?l:o,V,U,W)}},Z._parseString=function(U){this.forward();for(var W="";!this.isFinished()&&this.current()!==U;){var V=this.current();if(V==="\\"){switch(this.forward(),this.current()){case"n":W+=`
`;break;case"t":W+="	";break;case"r":W+="\r";break;default:W+=this.current()}this.forward()}else W+=V,this.forward()}return this.forward(),W},Z._matches=function(U){if(this.index+U.length>this.len)return null;var W=this.str.slice(this.index,this.index+U.length);return W===U},Z._extractString=function(U){return this._matches(U)?(this.forwardN(U.length),U):null},Z._extractUntil=function(U){return this._extractMatching(!0,U||"")},Z._extract=function(U){return this._extractMatching(!1,U)},Z._extractMatching=function(U,W){if(this.isFinished())return null;var V=W.indexOf(this.current());if(U&&V===-1||!U&&V!==-1){var ae=this.current();this.forward();for(var be=W.indexOf(this.current());(U&&be===-1||!U&&be!==-1)&&!this.isFinished();)ae+=this.current(),this.forward(),be=W.indexOf(this.current());return ae}return""},Z._extractRegex=function(U){var W=this.currentStr().match(U);return W?(this.forwardN(W[0].length),W):null},Z.isFinished=function(){return this.index>=this.len},Z.forwardN=function(U){for(var W=0;W<U;W++)this.forward()},Z.forward=function(){this.index++,this.previous()===`
`?(this.lineno++,this.colno=0):this.colno++},Z.backN=function(U){for(var W=0;W<U;W++)this.back()},Z.back=function(){if(this.index--,this.current()===`
`){this.lineno--;var U=this.src.lastIndexOf(`
`,this.index-1);U===-1?this.colno=this.index:this.colno=this.index-U}else this.colno--},Z.current=function(){return this.isFinished()?"":this.str.charAt(this.index)},Z.currentStr=function(){return this.isFinished()?"":this.str.substr(this.index)},Z.previous=function(){return this.str.charAt(this.index-1)},me})();t.exports={lex:function(Z,ee){return new pe(Z,ee)},TOKEN_STRING:T,TOKEN_WHITESPACE:i,TOKEN_DATA:o,TOKEN_BLOCK_START:c,TOKEN_BLOCK_END:b,TOKEN_VARIABLE_START:_,TOKEN_VARIABLE_END:y,TOKEN_COMMENT:l,TOKEN_LEFT_PAREN:u,TOKEN_RIGHT_PAREN:h,TOKEN_LEFT_BRACKET:f,TOKEN_RIGHT_BRACKET:m,TOKEN_LEFT_CURLY:x,TOKEN_RIGHT_CURLY:w,TOKEN_OPERATOR:A,TOKEN_COMMA:C,TOKEN_COLON:P,TOKEN_TILDE:R,TOKEN_PIPE:F,TOKEN_INT:L,TOKEN_FLOAT:E,TOKEN_BOOLEAN:q,TOKEN_NONE:$,TOKEN_SYMBOL:M,TOKEN_SPECIAL:G,TOKEN_REGEX:ne}}),(function(t,e,n){"use strict";function r(j,N){j.prototype=Object.create(N.prototype),j.prototype.constructor=j,s(j,N)}function s(j,N){return s=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(v,T){return v.__proto__=T,v},s(j,N)}var a=n(6),d=n(19),p=d.PrecompiledLoader,g=(function(j){r(N,j);function N(v,T){var i;return i=j.call(this)||this,i.baseURL=v||".",T=T||{},i.useCache=!!T.useCache,i.async=!!T.async,i}var k=N.prototype;return k.resolve=function(T,i){throw new Error("relative templates not support in the browser yet")},k.getSource=function(T,i){var o=this,c=this.useCache,b;return this.fetch(this.baseURL+"/"+T,function(_,y){if(_)if(i)i(_.content);else if(_.status===404)b=null;else throw _.content;else b={src:y,path:T,noCache:!c},o.emit("load",T,b),i&&i(null,b)}),b},k.fetch=function(T,i){if(typeof window>"u")throw new Error("WebLoader can only by used in a browser");var o=new XMLHttpRequest,c=!0;o.onreadystatechange=function(){o.readyState===4&&c&&(c=!1,o.status===0||o.status===200?i(null,o.responseText):i({status:o.status,content:o.responseText}))},T+=(T.indexOf("?")===-1?"?":"&")+"s="+new Date().getTime(),o.open("GET",T,this.async),o.send()},N})(a);t.exports={WebLoader:g,PrecompiledLoader:p}}),(function(t,e,n){"use strict";var r=n(0),s=n(7),a=s.Environment,d=s.Template,p=n(6),g=n(10),j=n(23),N=n(5),k=n(8),v=n(9),T=n(2),i=n(3),o=n(25),c;function b(_,y){y=y||{},r.isObject(_)&&(y=_,_=null);var l;return g.FileSystemLoader?l=new g.FileSystemLoader(_,{watch:y.watch,noCache:y.noCache}):g.WebLoader&&(l=new g.WebLoader(_,{useCache:y.web&&y.web.useCache,async:y.web&&y.web.async})),c=new a(l,y),y&&y.express&&c.express(y.express),c}t.exports={Environment:a,Template:d,Loader:p,FileSystemLoader:g.FileSystemLoader,NodeResolveLoader:g.NodeResolveLoader,PrecompiledLoader:g.PrecompiledLoader,WebLoader:g.WebLoader,compiler:N,parser:k,lexer:v,runtime:T,lib:r,nodes:i,installJinjaCompat:o,configure:b,reset:function(){c=void 0},compile:function(y,l,u,h){return c||b(),new d(y,l,u,h)},render:function(y,l,u){return c||b(),c.render(y,l,u)},renderString:function(y,l,u){return c||b(),c.renderString(y,l,u)},precompile:j?j.precompile:void 0,precompileString:j?j.precompileString:void 0}}),(function(t,e,n){"use strict";var r=n(13),s=[],a=[],d=r.makeRequestCallFromTimer(p);function p(){if(a.length)throw a.shift()}t.exports=g;function g(N){var k;s.length?k=s.pop():k=new j,k.task=N,r(k)}function j(){this.task=null}j.prototype.call=function(){try{this.task.call()}catch(N){g.onerror?g.onerror(N):(a.push(N),d())}finally{this.task=null,s[s.length]=this}}}),(function(t,e,n){"use strict";(function(r){t.exports=s;function s(o){a.length||(p(),d=!0),a[a.length]=o}var a=[],d=!1,p,g=0,j=1024;function N(){for(;g<a.length;){var o=g;if(g=g+1,a[o].call(),g>j){for(var c=0,b=a.length-g;c<b;c++)a[c]=a[c+g];a.length-=g,g=0}}a.length=0,g=0,d=!1}var k=typeof r<"u"?r:self,v=k.MutationObserver||k.WebKitMutationObserver;typeof v=="function"?p=T(N):p=i(N),s.requestFlush=p;function T(o){var c=1,b=new v(o),_=document.createTextNode("");return b.observe(_,{characterData:!0}),function(){c=-c,_.data=c}}function i(o){return function(){var b=setTimeout(y,0),_=setInterval(y,50);function y(){clearTimeout(b),clearInterval(_),o()}}}s.makeRequestCallFromTimer=i}).call(e,n(14))}),(function(t,e){var n;n=(function(){return this})();try{n=n||Function("return this")()||(0,eval)("this")}catch{typeof window=="object"&&(n=window)}t.exports=n}),(function(t,e,n){var r,s;(function(a){"use strict";var d=function(){var k=Array.prototype.slice.call(arguments);typeof k[0]=="function"&&k[0].apply(null,k.splice(1))},p=function(k){typeof setImmediate=="function"?setImmediate(k):typeof process<"u"&&process.nextTick?process.nextTick(k):setTimeout(k,0)},g=function(k){var v=function(T){var i=function(){return k.length&&k[T].apply(null,arguments),i.next()};return i.next=function(){return T<k.length-1?v(T+1):null},i};return v(0)},j=Array.isArray||function(k){return Object.prototype.toString.call(k)==="[object Array]"},N=function(k,v,T){var i=T?p:d;if(v=v||function(){},!j(k)){var o=new Error("First argument to waterfall must be an array of functions");return v(o)}if(!k.length)return v();var c=function(b){return function(_){if(_)v.apply(null,arguments),v=function(){};else{var y=Array.prototype.slice.call(arguments,1),l=b.next();l?y.push(c(l)):y.push(v),i(function(){b.apply(null,y)})}}};c(g(k))()};r=[],s=(function(){return N}).apply(e,r),s!==void 0&&(t.exports=s)})(this)}),(function(t,e,n){"use strict";var r=typeof Reflect=="object"?Reflect:null,s=r&&typeof r.apply=="function"?r.apply:function(m,x,w){return Function.prototype.apply.call(m,x,w)},a;r&&typeof r.ownKeys=="function"?a=r.ownKeys:Object.getOwnPropertySymbols?a=function(m){return Object.getOwnPropertyNames(m).concat(Object.getOwnPropertySymbols(m))}:a=function(m){return Object.getOwnPropertyNames(m)};function d(f){console&&console.warn&&console.warn(f)}var p=Number.isNaN||function(m){return m!==m};function g(){g.init.call(this)}t.exports=g,t.exports.once=l,g.EventEmitter=g,g.prototype._events=void 0,g.prototype._eventsCount=0,g.prototype._maxListeners=void 0;var j=10;function N(f){if(typeof f!="function")throw new TypeError('The "listener" argument must be of type Function. Received type '+typeof f)}Object.defineProperty(g,"defaultMaxListeners",{enumerable:!0,get:function(){return j},set:function(f){if(typeof f!="number"||f<0||p(f))throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received '+f+".");j=f}}),g.init=function(){(this._events===void 0||this._events===Object.getPrototypeOf(this)._events)&&(this._events=Object.create(null),this._eventsCount=0),this._maxListeners=this._maxListeners||void 0},g.prototype.setMaxListeners=function(m){if(typeof m!="number"||m<0||p(m))throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received '+m+".");return this._maxListeners=m,this};function k(f){return f._maxListeners===void 0?g.defaultMaxListeners:f._maxListeners}g.prototype.getMaxListeners=function(){return k(this)},g.prototype.emit=function(m){for(var x=[],w=1;w<arguments.length;w++)x.push(arguments[w]);var A=m==="error",C=this._events;if(C!==void 0)A=A&&C.error===void 0;else if(!A)return!1;if(A){var P;if(x.length>0&&(P=x[0]),P instanceof Error)throw P;var R=new Error("Unhandled error."+(P?" ("+P.message+")":""));throw R.context=P,R}var F=C[m];if(F===void 0)return!1;if(typeof F=="function")s(F,this,x);else for(var L=F.length,E=b(F,L),w=0;w<L;++w)s(E[w],this,x);return!0};function v(f,m,x,w){var A,C,P;if(N(x),C=f._events,C===void 0?(C=f._events=Object.create(null),f._eventsCount=0):(C.newListener!==void 0&&(f.emit("newListener",m,x.listener?x.listener:x),C=f._events),P=C[m]),P===void 0)P=C[m]=x,++f._eventsCount;else if(typeof P=="function"?P=C[m]=w?[x,P]:[P,x]:w?P.unshift(x):P.push(x),A=k(f),A>0&&P.length>A&&!P.warned){P.warned=!0;var R=new Error("Possible EventEmitter memory leak detected. "+P.length+" "+String(m)+" listeners added. Use emitter.setMaxListeners() to increase limit");R.name="MaxListenersExceededWarning",R.emitter=f,R.type=m,R.count=P.length,d(R)}return f}g.prototype.addListener=function(m,x){return v(this,m,x,!1)},g.prototype.on=g.prototype.addListener,g.prototype.prependListener=function(m,x){return v(this,m,x,!0)};function T(){if(!this.fired)return this.target.removeListener(this.type,this.wrapFn),this.fired=!0,arguments.length===0?this.listener.call(this.target):this.listener.apply(this.target,arguments)}function i(f,m,x){var w={fired:!1,wrapFn:void 0,target:f,type:m,listener:x},A=T.bind(w);return A.listener=x,w.wrapFn=A,A}g.prototype.once=function(m,x){return N(x),this.on(m,i(this,m,x)),this},g.prototype.prependOnceListener=function(m,x){return N(x),this.prependListener(m,i(this,m,x)),this},g.prototype.removeListener=function(m,x){var w,A,C,P,R;if(N(x),A=this._events,A===void 0)return this;if(w=A[m],w===void 0)return this;if(w===x||w.listener===x)--this._eventsCount===0?this._events=Object.create(null):(delete A[m],A.removeListener&&this.emit("removeListener",m,w.listener||x));else if(typeof w!="function"){for(C=-1,P=w.length-1;P>=0;P--)if(w[P]===x||w[P].listener===x){R=w[P].listener,C=P;break}if(C<0)return this;C===0?w.shift():_(w,C),w.length===1&&(A[m]=w[0]),A.removeListener!==void 0&&this.emit("removeListener",m,R||x)}return this},g.prototype.off=g.prototype.removeListener,g.prototype.removeAllListeners=function(m){var x,w,A;if(w=this._events,w===void 0)return this;if(w.removeListener===void 0)return arguments.length===0?(this._events=Object.create(null),this._eventsCount=0):w[m]!==void 0&&(--this._eventsCount===0?this._events=Object.create(null):delete w[m]),this;if(arguments.length===0){var C=Object.keys(w),P;for(A=0;A<C.length;++A)P=C[A],P!=="removeListener"&&this.removeAllListeners(P);return this.removeAllListeners("removeListener"),this._events=Object.create(null),this._eventsCount=0,this}if(x=w[m],typeof x=="function")this.removeListener(m,x);else if(x!==void 0)for(A=x.length-1;A>=0;A--)this.removeListener(m,x[A]);return this};function o(f,m,x){var w=f._events;if(w===void 0)return[];var A=w[m];return A===void 0?[]:typeof A=="function"?x?[A.listener||A]:[A]:x?y(A):b(A,A.length)}g.prototype.listeners=function(m){return o(this,m,!0)},g.prototype.rawListeners=function(m){return o(this,m,!1)},g.listenerCount=function(f,m){return typeof f.listenerCount=="function"?f.listenerCount(m):c.call(f,m)},g.prototype.listenerCount=c;function c(f){var m=this._events;if(m!==void 0){var x=m[f];if(typeof x=="function")return 1;if(x!==void 0)return x.length}return 0}g.prototype.eventNames=function(){return this._eventsCount>0?a(this._events):[]};function b(f,m){for(var x=new Array(m),w=0;w<m;++w)x[w]=f[w];return x}function _(f,m){for(;m+1<f.length;m++)f[m]=f[m+1];f.pop()}function y(f){for(var m=new Array(f.length),x=0;x<m.length;++x)m[x]=f[x].listener||f[x];return m}function l(f,m){return new Promise(function(x,w){function A(P){f.removeListener(m,C),w(P)}function C(){typeof f.removeListener=="function"&&f.removeListener("error",A),x([].slice.call(arguments))}h(f,m,C,{once:!0}),m!=="error"&&u(f,A,{once:!0})})}function u(f,m,x){typeof f.on=="function"&&h(f,"error",m,x)}function h(f,m,x,w){if(typeof f.on=="function")w.once?f.once(m,x):f.on(m,x);else if(typeof f.addEventListener=="function")f.addEventListener(m,function A(C){w.once&&f.removeEventListener(m,A),x(C)});else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type '+typeof f)}}),(function(t,e,n){"use strict";var r=n(3),s=n(0),a=0;function d(){return"hole_"+a++}function p(c,b){for(var _=null,y=0;y<c.length;y++){var l=b(c[y]);l!==c[y]&&(_||(_=c.slice()),_[y]=l)}return _||c}function g(c,b,_){if(!(c instanceof r.Node))return c;if(!_){var y=b(c);if(y&&y!==c)return y}if(c instanceof r.NodeList){var l=p(c.children,function(x){return g(x,b,_)});l!==c.children&&(c=new r[c.typename](c.lineno,c.colno,l))}else if(c instanceof r.CallExtension){var u=g(c.args,b,_),h=p(c.contentArgs,function(x){return g(x,b,_)});(u!==c.args||h!==c.contentArgs)&&(c=new r[c.typename](c.extName,c.prop,u,h))}else{var f=c.fields.map(function(x){return c[x]}),m=p(f,function(x){return g(x,b,_)});m!==f&&(c=new r[c.typename](c.lineno,c.colno),m.forEach(function(x,w){c[c.fields[w]]=x}))}return _&&b(c)||c}function j(c,b){return g(c,b,!0)}function N(c,b,_){var y=[],l=j(_?c[_]:c,function(u){var h;return u instanceof r.Block?u:((u instanceof r.Filter&&s.indexOf(b,u.name.value)!==-1||u instanceof r.CallExtensionAsync)&&(h=new r.Symbol(u.lineno,u.colno,d()),y.push(new r.FilterAsync(u.lineno,u.colno,u.name,u.args,h))),h)});return _?c[_]=l:c=l,y.length?(y.push(c),new r.NodeList(c.lineno,c.colno,y)):c}function k(c,b){return j(c,function(_){return _ instanceof r.Output?N(_,b):_ instanceof r.Set?N(_,b,"value"):_ instanceof r.For?N(_,b,"arr"):_ instanceof r.If?N(_,b,"cond"):_ instanceof r.CallExtension?N(_,b,"args"):void 0})}function v(c){return g(c,function(b){if(b instanceof r.Block){var _=!1,y=d();b.body=g(b.body,function(l){if(l instanceof r.FunCall&&l.name.value==="super")return _=!0,new r.Symbol(l.lineno,l.colno,y)}),_&&b.body.children.unshift(new r.Super(0,0,b.name,new r.Symbol(0,0,y)))}})}function T(c){return j(c,function(b){if(!(!(b instanceof r.If)&&!(b instanceof r.For))){var _=!1;if(g(b,function(y){if(y instanceof r.FilterAsync||y instanceof r.IfAsync||y instanceof r.AsyncEach||y instanceof r.AsyncAll||y instanceof r.CallExtensionAsync)return _=!0,y}),_){if(b instanceof r.If)return new r.IfAsync(b.lineno,b.colno,b.cond,b.body,b.else_);if(b instanceof r.For&&!(b instanceof r.AsyncAll))return new r.AsyncEach(b.lineno,b.colno,b.arr,b.name,b.body,b.else_)}}})}function i(c,b){return T(v(k(c,b)))}function o(c,b){return i(c,b||[])}t.exports={transform:o}}),(function(t,a,n){"use strict";var r=n(0),s=n(2),a=t.exports={};function d(O,B){return O==null||O===!1?B:O}a.abs=Math.abs;function p(O){return O!==O}function g(O,B,D){var K,Y=[],Q=[];for(K=0;K<O.length;K++)K%B===0&&Q.length&&(Y.push(Q),Q=[]),Q.push(O[K]);if(Q.length){if(D)for(K=Q.length;K<B;K++)Q.push(D);Y.push(Q)}return Y}a.batch=g;function j(O){O=d(O,"");var B=O.toLowerCase();return s.copySafeness(O,B.charAt(0).toUpperCase()+B.slice(1))}a.capitalize=j;function N(O,B){if(O=d(O,""),B=B||80,O.length>=B)return O;var D=B-O.length,K=r.repeat(" ",D/2-D%2),Y=r.repeat(" ",D/2);return s.copySafeness(O,K+O+Y)}a.center=N;function k(O,B,D){return D?O||B:O!==void 0?O:B}a.default=k;function v(O,B,D){if(!r.isObject(O))throw new r.TemplateError("dictsort filter: val must be an object");var K=[];for(var Y in O)K.push([Y,O[Y]]);var Q;if(D===void 0||D==="key")Q=0;else if(D==="value")Q=1;else throw new r.TemplateError("dictsort filter: You can only sort by either key or value");return K.sort(function(de,te){var ce=de[Q],ge=te[Q];return B||(r.isString(ce)&&(ce=ce.toUpperCase()),r.isString(ge)&&(ge=ge.toUpperCase())),ce>ge?1:ce===ge?0:-1}),K}a.dictsort=v;function T(O,B){return JSON.stringify(O,null,B)}a.dump=T;function i(O){return O instanceof s.SafeString?O:(O=O??"",s.markSafe(r.escape(O.toString())))}a.escape=i;function o(O){return O instanceof s.SafeString?O:(O=O??"",s.markSafe(O.toString()))}a.safe=o;function c(O){return O[0]}a.first=c;function b(O){return O=O??"",s.markSafe(r.escape(O.toString()))}a.forceescape=b;function _(O,B){return r.groupBy(O,B,this.env.opts.throwOnUndefined)}a.groupby=_;function y(O,B,D){if(O=d(O,""),O==="")return"";B=B||4;var K=O.split(`
`),Y=r.repeat(" ",B),Q=K.map(function(de,te){return te===0&&!D?de:""+Y+de}).join(`
`);return s.copySafeness(O,Q)}a.indent=y;function l(O,B,D){return B=B||"",D&&(O=r.map(O,function(K){return K[D]})),O.join(B)}a.join=l;function u(O){return O[O.length-1]}a.last=u;function h(O){var B=d(O,"");return B!==void 0?typeof Map=="function"&&B instanceof Map||typeof Set=="function"&&B instanceof Set?B.size:r.isObject(B)&&!(B instanceof s.SafeString)?r.keys(B).length:B.length:0}a.length=h;function f(O){if(r.isString(O))return O.split("");if(r.isObject(O))return r._entries(O||{}).map(function(B){var D=B[0],K=B[1];return{key:D,value:K}});if(r.isArray(O))return O;throw new r.TemplateError("list filter: type not iterable")}a.list=f;function m(O){return O=d(O,""),O.toLowerCase()}a.lower=m;function x(O){return O==null?"":s.copySafeness(O,O.replace(/\r\n|\n/g,`<br />
`))}a.nl2br=x;function w(O){return O[Math.floor(Math.random()*O.length)]}a.random=w;function A(O){function B(D,K,Y){K===void 0&&(K="truthy");var Q=this,de=Q.env.getTest(K);return r.toArray(D).filter(function(ce){return de.call(Q,ce,Y)===O})}return B}a.reject=A(!1);function C(O,B){return O.filter(function(D){return!D[B]})}a.rejectattr=C,a.select=A(!0);function P(O,B){return O.filter(function(D){return!!D[B]})}a.selectattr=P;function R(O,B,D,K){var Y=O;if(B instanceof RegExp)return O.replace(B,D);typeof K>"u"&&(K=-1);var Q="";if(typeof B=="number")B=""+B;else if(typeof B!="string")return O;if(typeof O=="number"&&(O=""+O),typeof O!="string"&&!(O instanceof s.SafeString))return O;if(B==="")return Q=D+O.split("").join(D)+D,s.copySafeness(O,Q);var de=O.indexOf(B);if(K===0||de===-1)return O;for(var te=0,ce=0;de>-1&&(K===-1||ce<K);)Q+=O.substring(te,de)+D,te=de+B.length,ce++,de=O.indexOf(B,te);return te<O.length&&(Q+=O.substring(te)),s.copySafeness(Y,Q)}a.replace=R;function F(O){var B;return r.isString(O)?B=f(O):B=r.map(O,function(D){return D}),B.reverse(),r.isString(O)?s.copySafeness(O,B.join("")):B}a.reverse=F;function L(O,B,D){B=B||0;var K=Math.pow(10,B),Y;return D==="ceil"?Y=Math.ceil:D==="floor"?Y=Math.floor:Y=Math.round,Y(O*K)/K}a.round=L;function E(O,B,D){for(var K=Math.floor(O.length/B),Y=O.length%B,Q=[],de=0,te=0;te<B;te++){var ce=de+te*K;te<Y&&de++;var ge=de+(te+1)*K,xe=O.slice(ce,ge);D&&te>=Y&&xe.push(D),Q.push(xe)}return Q}a.slice=E;function q(O,B,D){return D===void 0&&(D=0),B&&(O=r.map(O,function(K){return K[B]})),D+O.reduce(function(K,Y){return K+Y},0)}a.sum=q,a.sort=s.makeMacro(["value","reverse","case_sensitive","attribute"],[],function(B,D,K,Y){var Q=this,de=r.map(B,function(ce){return ce}),te=r.getAttrGetter(Y);return de.sort(function(ce,ge){var xe=Y?te(ce):ce,Oe=Y?te(ge):ge;if(Q.env.opts.throwOnUndefined&&Y&&(xe===void 0||Oe===void 0))throw new TypeError('sort: attribute "'+Y+'" resolved to undefined');return!K&&r.isString(xe)&&r.isString(Oe)&&(xe=xe.toLowerCase(),Oe=Oe.toLowerCase()),xe<Oe?D?1:-1:xe>Oe?D?-1:1:0}),de});function $(O){return s.copySafeness(O,O)}a.string=$;function M(O,B){O=d(O,"");var D=/<\/?([a-z][a-z0-9]*)\b[^>]*>|<!--[\s\S]*?-->/gi,K=ne(O.replace(D,"")),Y="";return B?Y=K.replace(/^ +| +$/gm,"").replace(/ +/g," ").replace(/(\r\n)/g,`
`).replace(/\n\n\n+/g,`

`):Y=K.replace(/\s+/gi," "),s.copySafeness(O,Y)}a.striptags=M;function G(O){O=d(O,"");var B=O.split(" ").map(function(D){return j(D)});return s.copySafeness(O,B.join(" "))}a.title=G;function ne(O){return s.copySafeness(O,O.replace(/^\s*|\s*$/g,""))}a.trim=ne;function X(O,B,D,K){var Y=O;if(O=d(O,""),B=B||255,O.length<=B)return O;if(D)O=O.substring(0,B);else{var Q=O.lastIndexOf(" ",B);Q===-1&&(Q=B),O=O.substring(0,Q)}return O+=K??"...",s.copySafeness(Y,O)}a.truncate=X;function pe(O){return O=d(O,""),O.toUpperCase()}a.upper=pe;function me(O){var B=encodeURIComponent;if(r.isString(O))return B(O);var D=r.isArray(O)?O:r._entries(O);return D.map(function(K){var Y=K[0],Q=K[1];return B(Y)+"="+B(Q)}).join("&")}a.urlencode=me;var Z=/^(?:\(|<|&lt;)?(.*?)(?:\.|,|\)|\n|&gt;)?$/,ee=/^[\w.!#$%&'*+\-\/=?\^`{|}~]+@[a-z\d\-]+(\.[a-z\d\-]+)+$/i,U=/^https?:\/\/.*$/,W=/^www\./,V=/\.(?:org|net|com)(?:\:|\/|$)/;function ae(O,B,D){p(B)&&(B=1/0);var K=D===!0?' rel="nofollow"':"",Y=O.split(/(\s+)/).filter(function(Q){return Q&&Q.length}).map(function(Q){var de=Q.match(Z),te=de?de[1]:Q,ce=te.substr(0,B);return U.test(te)?'<a href="'+te+'"'+K+">"+ce+"</a>":W.test(te)?'<a href="http://'+te+'"'+K+">"+ce+"</a>":ee.test(te)?'<a href="mailto:'+te+'">'+te+"</a>":V.test(te)?'<a href="http://'+te+'"'+K+">"+ce+"</a>":Q});return Y.join("")}a.urlize=ae;function be(O){O=d(O,"");var B=O?O.match(/\w+/g):null;return B?B.length:null}a.wordcount=be;function fe(O,B){var D=parseFloat(O);return p(D)?B:D}a.float=fe;var Ee=s.makeMacro(["value","default","base"],[],function(B,D,K){K===void 0&&(K=10);var Y=parseInt(B,K);return p(Y)?D:Y});a.int=Ee,a.d=a.default,a.e=a.escape}),(function(t,e,n){"use strict";function r(p,g){p.prototype=Object.create(g.prototype),p.prototype.constructor=p,s(p,g)}function s(p,g){return s=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(N,k){return N.__proto__=k,N},s(p,g)}var a=n(6),d=(function(p){r(g,p);function g(N){var k;return k=p.call(this)||this,k.precompiled=N||{},k}var j=g.prototype;return j.getSource=function(k){return this.precompiled[k]?{src:{type:"code",obj:this.precompiled[k]},path:k}:null},g})(a);t.exports={PrecompiledLoader:d}}),(function(t,e,n){"use strict";var r=n(2).SafeString;function s(w){return typeof w=="function"}e.callable=s;function a(w){return w!==void 0}e.defined=a;function d(w,A){return w%A===0}e.divisibleby=d;function p(w){return w instanceof r}e.escaped=p;function g(w,A){return w===A}e.equalto=g,e.eq=e.equalto,e.sameas=e.equalto;function j(w){return w%2===0}e.even=j;function N(w){return!w}e.falsy=N;function k(w,A){return w>=A}e.ge=k;function v(w,A){return w>A}e.greaterthan=v,e.gt=e.greaterthan;function T(w,A){return w<=A}e.le=T;function i(w,A){return w<A}e.lessthan=i,e.lt=e.lessthan;function o(w){return w.toLowerCase()===w}e.lower=o;function c(w,A){return w!==A}e.ne=c;function b(w){return w===null}e.null=b;function _(w){return typeof w=="number"}e.number=_;function y(w){return w%2===1}e.odd=y;function l(w){return typeof w=="string"}e.string=l;function u(w){return!!w}e.truthy=u;function h(w){return w===void 0}e.undefined=h;function f(w){return w.toUpperCase()===w}e.upper=f;function m(w){return typeof Symbol<"u"?!!w[Symbol.iterator]:Array.isArray(w)||typeof w=="string"}e.iterable=m;function x(w){var A=w!=null&&typeof w=="object"&&!Array.isArray(w);return Set?A&&!(w instanceof Set):A}e.mapping=x}),(function(t,e,n){"use strict";function r(d){var p=-1;return{current:null,reset:function(){p=-1,this.current=null},next:function(){return p++,p>=d.length&&(p=0),this.current=d[p],this.current}}}function s(d){d=d||",";var p=!0;return function(){var g=p?"":d;return p=!1,g}}function a(){return{range:function(p,g,j){typeof g>"u"?(g=p,p=0,j=1):j||(j=1);var N=[];if(j>0)for(var k=p;k<g;k+=j)N.push(k);else for(var v=p;v>g;v+=j)N.push(v);return N},cycler:function(){return r(Array.prototype.slice.call(arguments))},joiner:function(p){return s(p)}}}t.exports=a}),(function(t,e,n){var r=n(4);t.exports=function(a,d){function p(g,j){if(this.name=g,this.path=g,this.defaultEngine=j.defaultEngine,this.ext=r.extname(g),!this.ext&&!this.defaultEngine)throw new Error("No default engine was specified and no extension was provided.");this.ext||(this.name+=this.ext=(this.defaultEngine[0]!=="."?".":"")+this.defaultEngine)}return p.prototype.render=function(j,N){a.render(this.name,j,N)},d.set("view",p),d.set("nunjucksEnv",a),a}}),(function(t,e,n){"use strict";var r=n(4),s=n(4),a=n(0),d=a._prettifyError,p=n(5),g=n(7),j=g.Environment,N=n(24);function k(o,c){return Array.isArray(c)?c.some(function(b){return o.match(b)}):!1}function v(o,c){c=c||{},c.isString=!0;var b=c.env||new j([]),_=c.wrapper||N;if(!c.name)throw new Error('the "name" option is required when compiling a string');return _([i(o,c.name,b)],c)}function T(o,c){c=c||{};var b=c.env||new j([]),_=c.wrapper||N;if(c.isString)return v(o,c);var y=r.existsSync(o)&&r.statSync(o),l=[],u=[];function h(x){r.readdirSync(x).forEach(function(w){var A=s.join(x,w),C=A.substr(s.join(o,"/").length),P=r.statSync(A);P&&P.isDirectory()?(C+="/",k(C,c.exclude)||h(A)):k(C,c.include)&&u.push(A)})}if(y.isFile())l.push(i(r.readFileSync(o,"utf-8"),c.name||o,b));else if(y.isDirectory()){h(o);for(var f=0;f<u.length;f++){var m=u[f].replace(s.join(o,"/"),"");try{l.push(i(r.readFileSync(u[f],"utf-8"),m,b))}catch(x){if(c.force)console.error(x);else throw x}}}return _(l,c)}function i(o,c,b){b=b||new j([]);var _=b.asyncFilters,y=b.extensionsList,l;c=c.replace(/\\/g,"/");try{l=p.compile(o,_,y,c,b.opts)}catch(u){throw d(c,!1,u)}return{name:c,template:l}}t.exports={precompile:T,precompileString:v}}),(function(t,e,n){"use strict";function r(s,a){var d="";a=a||{};for(var p=0;p<s.length;p++){var g=JSON.stringify(s[p].name),j=s[p].template;d+="(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["+g+`] = (function() {
`+j+`
})();
`,a.asFunction&&(d+="return function(ctx, cb) { return nunjucks.render("+g+`, ctx, cb); }
`),d+=`})();
`}return d}t.exports=r}),(function(t,e,n){function r(){"use strict";var s=this.runtime,a=this.lib,d=this.compiler.Compiler,p=this.parser.Parser,g=this.nodes,j=this.lexer,N=s.contextOrFrameLookup,k=s.memberLookup,v,T;d&&(v=d.prototype.assertType),p&&(T=p.prototype.parseAggregate);function i(){s.contextOrFrameLookup=N,s.memberLookup=k,d&&(d.prototype.assertType=v),p&&(p.prototype.parseAggregate=T)}s.contextOrFrameLookup=function(h,f,m){var x=N.apply(this,arguments);if(x!==void 0)return x;switch(m){case"True":return!0;case"False":return!1;case"None":return null;default:return}};function o(u){return{index:u.index,lineno:u.lineno,colno:u.colno}}if(g&&d&&p){var c=g.Node.extend("Slice",{fields:["start","stop","step"],init:function(h,f,m,x,w){m=m||new g.Literal(h,f,null),x=x||new g.Literal(h,f,null),w=w||new g.Literal(h,f,1),this.parent(h,f,m,x,w)}});d.prototype.assertType=function(h){h instanceof c||v.apply(this,arguments)},d.prototype.compileSlice=function(h,f){this._emit("("),this._compileExpression(h.start,f),this._emit("),("),this._compileExpression(h.stop,f),this._emit("),("),this._compileExpression(h.step,f),this._emit(")")},p.prototype.parseAggregate=function(){var h=this,f=o(this.tokens);f.colno--,f.index--;try{return T.apply(this)}catch(F){var m=o(this.tokens),x=function(){return a._assign(h.tokens,m),F};a._assign(this.tokens,f),this.peeked=!1;var w=this.peekToken();if(w.type!==j.TOKEN_LEFT_BRACKET)throw x();this.nextToken();for(var A=new c(w.lineno,w.colno),C=!1,P=0;P<=A.fields.length&&!this.skip(j.TOKEN_RIGHT_BRACKET);P++){if(P===A.fields.length)if(C)this.fail("parseSlice: too many slice components",w.lineno,w.colno);else break;if(this.skip(j.TOKEN_COLON))C=!0;else{var R=A.fields[P];A[R]=this.parseExpression(),C=this.skip(j.TOKEN_COLON)||C}}if(!C)throw x();return new g.Array(w.lineno,w.colno,[A])}}}function b(u,h,f,m){u=u||[],h===null&&(h=m<0?u.length-1:0),f===null?f=m<0?-1:u.length:f<0&&(f+=u.length),h<0&&(h+=u.length);for(var x=[],w=h;!(w<0||w>u.length||m>0&&w>=f||m<0&&w<=f);w+=m)x.push(s.memberLookup(u,w));return x}function _(u,h){return Object.prototype.hasOwnProperty.call(u,h)}var y={pop:function(h){if(h===void 0)return this.pop();if(h>=this.length||h<0)throw new Error("KeyError");return this.splice(h,1)},append:function(h){return this.push(h)},remove:function(h){for(var f=0;f<this.length;f++)if(this[f]===h)return this.splice(f,1);throw new Error("ValueError")},count:function(h){for(var f=0,m=0;m<this.length;m++)this[m]===h&&f++;return f},index:function(h){var f;if((f=this.indexOf(h))===-1)throw new Error("ValueError");return f},find:function(h){return this.indexOf(h)},insert:function(h,f){return this.splice(h,0,f)}},l={items:function(){return a._entries(this)},values:function(){return a._values(this)},keys:function(){return a.keys(this)},get:function(h,f){var m=this[h];return m===void 0&&(m=f),m},has_key:function(h){return _(this,h)},pop:function(h,f){var m=this[h];if(m===void 0&&f!==void 0)m=f;else{if(m===void 0)throw new Error("KeyError");delete this[h]}return m},popitem:function(){var h=a.keys(this);if(!h.length)throw new Error("KeyError");var f=h[0],m=this[f];return delete this[f],[f,m]},setdefault:function(h,f){return f===void 0&&(f=null),h in this||(this[h]=f),this[h]},update:function(h){return a._assign(this,h),null}};return l.iteritems=l.items,l.itervalues=l.values,l.iterkeys=l.keys,s.memberLookup=function(h,f,m){return arguments.length===4?b.apply(this,arguments):(h=h||{},a.isArray(h)&&_(y,f)?y[f].bind(h):a.isObject(h)&&_(l,f)?l[f].bind(h):k.apply(this,arguments))},i}t.exports=r})])})});var ve={id:1,username:"demo",name:"김성진",role:"manager",manager_name:"김성진",password_must_change:!1,perms:["w_project","w_plan","w_order","w_purchase","w_stock","w_finance","w_master","approve","danger","users","audit"],role_label:"관리자 (전시용)",perms_custom:!1,tasks_ok:!1},Nn=[["소리나무상사","스피커","한도윤",30,"월말 마감 30일"],["다온전자","앰프","서예린",30,"월말 마감 30일"],["한결부품","커넥터·부자재","문태오",0,"선결제"],["세종케이블","케이블","윤가람",15,"15일"],["바른음향유통","마이크·믹서","오세빈",45,"월말 마감 45일"],["미래랙시스템","랙·케이스","장하율",30,"월말 마감 30일"]],Pn=[["라인어레이 스피커","ULA-208","8인치 2웨이","대",24e5,"스피커","소리나무상사"],["서브우퍼","USB-18","18인치","대",18e5,"스피커","소리나무상사"],["리깅 프레임","URF-8","라인어레이용","개",64e4,"스피커","소리나무상사"],["천장 스피커","UCS-6","6인치 30W","개",68e3,"스피커","소리나무상사"],["파워앰프","UPA-2K","2CH 1000W","대",135e4,"앰프","다온전자"],["PA 방송 앰프","UPB-240","240W 5회로","대",89e4,"앰프","다온전자"],["디지털 믹서","UM-32","32CH","대",42e5,"믹서","바른음향유통"],["무선 마이크 세트","UW-2","핸드 2채널","세트",76e4,"마이크","바른음향유통"],["스피커 케이블","2C 2.5SQ","300m 롤","롤",285e3,"케이블","세종케이블"],["마이크 케이블","XLR 2P","100m 롤","롤",19e4,"케이블","세종케이블"],["스피콘 커넥터","NL4","4극","개",9800,"커넥터","한결부품"],["XLR 커넥터","XLR-3","수·암","개",4500,"커넥터","한결부품"],["랙 케이스","UR-12","12U 바퀴형","대",52e4,"랙","미래랙시스템"],["전원 분배기","PD-8","8구 순차","대",23e4,"랙","미래랙시스템"]],Pt=[["PJ000001","가람시 문화회관 음향 개보수","가람시 문화회관(가상)",-60,45,98e6,"진행"],["PJ000002","새빛초 방송설비 교체","새빛초등학교(가상)",-20,30,24e6,"진행"],["PJ000003","한울교회 라인어레이 설치","한울교회(가상)",-5,70,62e6,"진행"],["PJ000004","소모품·예비 재고","울림음향",-200,null,0,"진행"]],Cn=[["PJ000004","다온전자",-160,-150,"s",[["PA 방송 앰프",2]],[[0,2,-152]]],["PJ000004","한결부품",-130,-125,"s",[["스피콘 커넥터",60],["XLR 커넥터",80]],[[0,60,-126],[1,80,-126]]],["PJ000004","세종케이블",-95,-90,"s",[["마이크 케이블",3]],[[0,3,-91]]],["PJ000001","한결부품",-50,-42,"s",[["스피콘 커넥터",40]],[[0,40,-43]]],["PJ000001","소리나무상사",-40,-10,"s",[["라인어레이 스피커",8],["리깅 프레임",2]],[[0,8,-12],[1,2,-12]]],["PJ000001","다온전자",-35,-5,"s",[["파워앰프",4]],[[0,2,-7]]],["PJ000001","세종케이블",-30,-20,"s",[["스피커 케이블",3],["마이크 케이블",2]],[[0,3,-21],[1,2,-21]]],["PJ000001","바른음향유통",-12,3,"s",[["디지털 믹서",1],["무선 마이크 세트",2]],[]],["PJ000002","다온전자",-8,10,"r",[["PA 방송 앰프",2]],[]],["PJ000002","소리나무상사",-6,12,"p",[["천장 스피커",40,65e3]],[]],["PJ000002","한결부품",-2,14,"a",[["스피콘 커넥터",20],["XLR 커넥터",30]],[]],["PJ000004","미래랙시스템",-1,9,"a",[["랙 케이스",2],["전원 분배기",2]],[]]],Rn=[["PJ000001","라인어레이 스피커",8,"소리나무상사","발주",24e5,4],["PJ000001","리깅 프레임",2,"소리나무상사","발주",64e4,4],["PJ000001","파워앰프",4,"다온전자","발주",135e4,5],["PJ000001","스피커 케이블",3,"세종케이블","발주",285e3,6],["PJ000001","디지털 믹서",1,"바른음향유통","발주",42e5,7],["PJ000001","무선 마이크 세트",2,"바른음향유통","발주",76e4,7],["PJ000001","전원 분배기",2,"","확인 필요",null,null],["PJ000002","PA 방송 앰프",2,"다온전자","발주",89e4,8],["PJ000002","천장 스피커",40,"소리나무상사","발주",65e3,9],["PJ000002","스피콘 커넥터",20,"한결부품","발주",9800,10],["PJ000003","라인어레이 스피커",12,"소리나무상사","확정",23e5,null],["PJ000003","서브우퍼",4,"소리나무상사","확정",175e4,null],["PJ000003","리깅 프레임",2,"소리나무상사","견적받음",62e4,null],["PJ000003","파워앰프",6,"다온전자","확정",132e4,null],["PJ000003","디지털 믹서",1,"바른음향유통","견적요청",null,null],["PJ000003","스피커 케이블",4,"세종케이블","확정",28e4,null],["PJ000003","스피콘 커넥터",30,"","미발주",null,null],["PJ000003","랙 케이스",1,"미래랙시스템","재고 사용",null,null]],Bn=[[0,"정산"],[1,"정산"],[2,"정산"],[3,"입고"],[4,"입고"],[6,"입고"],[7,"입고대기"]],Fn=[["PJ000001",-65,45,[["라인어레이 시스템 일식",52e6],["앰프·믹서 랙 일식",31e6],["설치·조정",95e5]]],["PJ000002",-25,30,[["방송설비 일식",22e6],["설치",38e5]]],["PJ000003",-7,70,[["라인어레이 시스템 일식",58e6],["설치·튜닝",65e5]]]];function pt(t){let e={vendors:[],items:[],projects:[],orders:[],lines:[],stock:[],stockLines:[],events:[],plan:[],planOrder:[],milestones:[],receipts:{},comments:[],userSettings:{},purchases:[],plines:[],payments:[],sales:[],salesLines:[],audit:[],trash:[],seq:{}},n=k=>e.seq[k]=(e.seq[k]||0)+1;Nn.forEach(([k,v,T,i,o])=>e.vendors.push({id:n("vendor"),name:k,business_no:"",phone:"010-0000-0000",fax:"",email:"",contact_person:T,category:v,address:"가상시 울림로 "+(e.vendors.length+1)*10,note:"",payment_terms_days:i,payment_terms_label:o,created_at:t(-300)})),Pn.forEach(([k,v,T,i,o,c,b])=>{let _=n("item");e.items.push({id:_,code:"MT"+String(_).padStart(6,"0"),name:k,model:v,spec:T,unit:i,unit_price:o,note:"",category:c,supplier:b,status:"사용",consumable:0,created_at:t(-300),updated_at:t(-300)})}),Pt.forEach(([k,v,T,i,o,c,b])=>e.projects.push({code:k,name:v,client_name:T,start_date:t(i),end_date:o==null?null:t(o),budget:c,status:b,manager_name:"김성진",description:"",contract_amount:c,used_count:0,last_used:null,z_folder:""})),e.seq.project=Pt.length;let r=k=>e.items.find(v=>v.name===k),s={};Cn.forEach(([k,v,T,i,o,c,b])=>{let _=e.projects.find(f=>f.code===k),y=t(T),l=s[y]=(s[y]||0)+1,u={id:n("order"),doc_no:`BF-${y.replace(/-/g,"/")}-${String(l).padStart(2,"0")}`,order_date:y,project_code:k,project_name:_.name,manager_name:"김성진",due_date:t(i),location:"울림음향 파주 창고",issuer:"울림음향",note:"",status:o==="a"?"승인대기":"승인완료",vat_mode:"exclusive",sent_at:o==="s"?t(T+1)+" 10:20:00":null,sent_to:null,sent_cc:null,created_at:y+" 09:10:00",printed_at:null,printed_by:null,revision_count:0,drafted:o==="r"||o==="s"?1:0,drafted_at:null,drafted_by:null,quoted_at:y+" 08:40:00",quoted_by:"김성진",approval_step:0};e.orders.push(u);let h=c.map(([f,m,x],w)=>{let A=r(f),C=x??A.unit_price,P=n("line");return e.lines.push({id:P,header_id:u.id,vendor_name:v,item_name:f,model:A.model,spec:A.spec,qty:m,unit_price:C,amount:m*C,vat_amount:Math.round(m*C*.1),note:"",position:w,item_id:A.id,vendor_id:e.vendors.find(R=>R.name===v).id}),P});e.events.push({id:n("event"),kind:"order",ref_id:u.id,occurred_at:u.created_at,event_kind:"order.created",summary:"발주서 작성",actor:"김성진"}),u.sent_at&&e.events.push({id:n("event"),kind:"order",ref_id:u.id,occurred_at:u.sent_at,event_kind:"order.sent",summary:`${v} 에 메일 보냄`,actor:"김성진"}),b.forEach(([f,m,x])=>Me(e,n,u,h[f],m,t(x)))}),Rn.forEach(([k,v,T,i,o,c,b],_)=>{let y=r(v),l=n("plan");e.plan.push({id:l,project_code:k,item_name:v,spec:y.spec,qty:T,unit:y.unit,vendor_name:i,status:o,quote_price:c,note:"",source:"물량표",position:_,created_at:t(-30),updated_at:t(-3),gu:"",per:null}),b!=null&&e.planOrder.push({plan_id:l,order_id:e.orders[b].id,line_key:v,linked_at:t(-10),linked_by:"김성진"})}),e.milestones.push({project:"가람시 문화회관 음향 개보수",kind:"설치",planned:t(20),done:null});let a=(k,v)=>{let T=new Date(k+"T00:00:00Z");return T.setUTCDate(T.getUTCDate()+v),T.toISOString().slice(0,10)};Bn.forEach(([k,v])=>{let T=e.orders[k],i=e.lines.filter(l=>l.header_id===T.id),c=e.stock.filter(l=>l.note.startsWith(`발주 ${T.doc_no} `)).map(l=>l.move_date).sort().pop()||T.order_date,b=e.purchases.filter(l=>l.buy_date===c).length+1,_=e.vendors.find(l=>l.name===i[0].vendor_name),y={id:n("purchase"),doc_no:`BF-${c.replace(/-/g,"/")}-${String(b).padStart(2,"0")}`,buy_date:c,project_code:T.project_code,project_name:T.project_name,manager_name:"김성진",pay_due:a(c,_?.payment_terms_days||0),location:T.location,issuer:T.issuer,vat_mode:"exclusive",note:"",status:v,drafted:v==="입고대기"?0:1,drafted_at:null,drafted_by:null,from_order_ids:String(T.id),auto_generated:0,created_at:c+" 15:00:00"};e.purchases.push(y),i.forEach((l,u)=>e.plines.push({id:n("pline"),header_id:y.id,vendor_name:l.vendor_name,item_name:l.item_name,model:l.model,spec:l.spec,qty:l.qty,unit_price:l.unit_price,amount:l.amount,vat_amount:l.vat_amount,note:"",position:u})),v==="정산"&&e.payments.push({id:n("payment"),purchase_id:y.id,pay_date:y.pay_due,amount:i.reduce((l,u)=>l+u.amount+u.vat_amount,0),method:"계좌이체",note:"",username:"김성진"})});let d={id:n("stock"),doc_no:`출고-${t(-40)}-1`,move_type:"out",move_date:t(-40),warehouse:"파주 창고",manager_name:"김성진",note:"가람시 문화회관 현장",created_at:t(-40)+" 10:00:00",source_purchase_id:null,project_code:"PJ000001",project_name:"가람시 문화회관 음향 개보수"};e.stock.push(d),[["스피콘 커넥터","4극","한결부품",40],["XLR 커넥터","수·암","한결부품",20]].forEach(([k,v,T,i])=>e.stockLines.push({id:n("stockLine"),header_id:d.id,vendor_name:T,item_name:k,spec:v,qty:i,order_line_id:null,inspect_status:null,note:""})),Fn.forEach(([k,v,T,i])=>{let o=e.projects.find(b=>b.code===k),c={id:n("sale"),doc_no:`SO-${t(v).replace(/-/g,"/")}-01`,sale_date:t(v),project_code:k,project_name:o.name,manager_name:"김성진",customer_name:o.client_name,due_date:t(T),issuer:"울림음향",vat_mode:"exclusive",status:"진행중"};e.sales.push(c),i.forEach(([b,_])=>e.salesLines.push({id:n("saleLine"),header_id:c.id,item_name:b,qty:1,unit_price:_,amount:_,vat_amount:_/10}))});let p=n("order"),g=t(-3),j={id:n("line"),header_id:p,vendor_name:"한결부품",item_name:"XLR 커넥터",model:"XLR-3",spec:"수·암",qty:30,unit_price:4500,amount:135e3,vat_amount:13500,note:"",position:0,item_id:r("XLR 커넥터").id,vendor_id:e.vendors.find(k=>k.name==="한결부품").id};e.trash.push({id:n("trash"),kind:"order",ref_id:p,doc_no:`BF-${g.replace(/-/g,"/")}-09`,summary:"한결부품 · XLR 커넥터 30 (같은 발주를 두 번 적음)",deleted_by:"김성진",deleted_at:g+" 16:40:00",data:{header:{id:p,doc_no:`BF-${g.replace(/-/g,"/")}-09`,order_date:g,project_code:"PJ000002",project_name:"새빛초 방송설비 교체",manager_name:"김성진",due_date:t(14),location:"울림음향 파주 창고",issuer:"울림음향",note:"",status:"승인대기",vat_mode:"exclusive",sent_at:null,sent_to:null,sent_cc:null,created_at:g+" 16:20:00",printed_at:null,printed_by:null,revision_count:0,drafted:0,drafted_at:null,drafted_by:null,quoted_at:null,quoted_by:null,approval_step:0},lines:[j],links:[]}});let N=(k,v,T,i)=>e.audit.push({id:0,created_at:k,username:"demo",action:v,status_code:T,detail:i});for(let k of e.orders){let v=e.lines.filter(T=>T.header_id===k.id);N(k.created_at,"POST /orders",303,`발주서 ${k.doc_no} 생성 · 거래처 ${v[0].vendor_name} · 라인 ${v.length}건`),k.status==="승인완료"&&N(k.created_at.slice(0,10)+" 11:30:00","POST /orders/bulk-approve",303,`발주서 ${k.doc_no} 결재`),k.sent_at&&N(k.sent_at,`POST /orders/${k.id}/send`,303,`발주서 ${k.doc_no} 메일 발송 → ${v[0].vendor_name}`)}for(let k of e.stock)N(k.created_at,k.move_type==="in"?"POST /flow/orders/arrival":"POST /stock-moves",303,k.move_type==="in"?k.note:`출고 ${k.doc_no} 생성 · ${k.note}`);for(let k of e.purchases)N(k.created_at,"POST /purchases",303,`구매서 ${k.doc_no} 생성 · 발주에서 가져옴`);return N(g+" 16:40:00","POST /orders/delete",303,`발주서 BF-${g.replace(/-/g,"/")}-09 삭제 (지운 전표로)`),e.audit.sort((k,v)=>k.created_at.localeCompare(v.created_at)).forEach(k=>k.id=n("audit")),e}function Me(t,e,n,r,s,a){let d=t.lines.find(k=>k.id===r),p=t.stock.filter(k=>k.move_date===a).length+1,g={id:e("stock"),doc_no:`입고-${a}-${p}`,move_type:"in",move_date:a,warehouse:"파주 창고",manager_name:"김성진",note:`발주 ${n.doc_no} 입고 ${s}`,created_at:a+" 14:00:00"};t.stock.push(g),t.stockLines.push({id:e("stockLine"),header_id:g.id,vendor_name:d.vendor_name,item_name:d.item_name,spec:d.spec,qty:s,order_line_id:d.id});let j=t.stockLines.filter(k=>k.order_line_id===d.id).reduce((k,v)=>k+v.qty,0);t.events.push({id:e("event"),kind:"order",ref_id:n.id,occurred_at:a+" 14:00:00",event_kind:"arrival.partial",summary:`${d.item_name} ${s} 입고 (누계 ${j}/${d.qty})`,actor:"김성진"}),t.lines.filter(k=>k.header_id===n.id).every(k=>t.stockLines.filter(v=>v.order_line_id===k.id).reduce((v,T)=>v+T.qty,0)>=k.qty)&&t.events.push({id:e("event"),kind:"order",ref_id:n.id,occurred_at:a+" 14:00:01",event_kind:"arrival.confirmed",summary:"전량 입고",actor:"김성진"})}var je=qn(Ct());var De={"audit_log.html":`{% extends "base.html" %}\r
{% block title %}활동 로그 · buyflow{% endblock %}\r
{% block content %}\r
<div class="page-head">\r
  <div class="title-block">\r
    <div class="crumbs">시스템<span class="crumb-sep">›</span><span>활동 로그</span></div>\r
    <h1>활동 로그 <span class="tag-count">{{ rows | length }}</span></h1>\r
    <div class="card-sub">최근 쓰기 동작과 로그인 이력. 모든 사용자의 작업을 감사용으로 보관합니다.</div>\r
  </div>\r
</div>\r
\r
<form method="get" action="/audit-log" class="filter-row" style="padding:0 0 12px">\r
  <label style="display:flex; align-items:center; gap:8px; font-size:12.5px">\r
    사용자\r
    <select name="username" onchange="this.form.submit()">\r
      <option value="">— 전체 —</option>\r
      {% for u in users %}\r
      <option value="{{ u.username }}" {% if u.username == filter_username %}selected{% endif %}>\r
        {{ u.username }}{% if u.name %} ({{ u.name }}){% endif %}\r
      </option>\r
      {% endfor %}\r
    </select>\r
  </label>\r
  <label style="display:flex; align-items:center; gap:8px; font-size:12.5px">\r
    행 수\r
    <select name="limit" onchange="this.form.submit()">\r
      {% for v in [100, 200, 500, 1000] %}\r
      <option value="{{ v }}" {% if v|string == request.query_params.get('limit', '200') %}selected{% endif %}>{{ v }}</option>\r
      {% endfor %}\r
    </select>\r
  </label>\r
</form>\r
\r
{% if rows %}\r
<table class="list-table list-auto ph-cards ph-auto">\r
  <thead>\r
    <tr>\r
      <th>일시</th>\r
      <th>사용자</th>\r
      <th>동작</th>\r
      <th class="num">결과</th>\r
      <th>변경 내용</th>\r
    </tr>\r
  </thead>\r
  <tbody>\r
    {% for r in rows %}\r
    <tr>\r
      <td><span class="mono">{{ (r.created_at or '')[:10] }} {{ (r.created_at or '')[11:19] }}</span></td>\r
      <td>\r
        {% if r.username %}<b>{{ r.username }}</b>{% else %}<span class="muted">(미인증)</span>{% endif %}\r
      </td>\r
      <td class="c-head"><span class="mono" style="font-size:11.5px">{{ r.action }}</span></td>\r
      <td class="num">\r
        {% if r.status_code %}\r
          {% if r.status_code >= 400 %}\r
            <span class="pill pill-danger">{{ r.status_code }}</span>\r
          {% elif r.status_code >= 300 %}\r
            <span class="pill pill-info">{{ r.status_code }}</span>\r
          {% else %}\r
            <span class="pill pill-success">{{ r.status_code }}</span>\r
          {% endif %}\r
        {% endif %}\r
      </td>\r
      <td>{{ r.detail or '' }}</td>\r
    </tr>\r
    {% endfor %}\r
  </tbody>\r
</table>\r
{% else %}\r
<p class="empty">기록이 없습니다.</p>\r
{% endif %}\r
{% endblock %}\r
`,"base.html":`<!doctype html>\r
<html lang="ko">\r
<head>\r
  <meta charset="utf-8">\r
  <meta name="viewport" content="width=device-width, initial-scale=1">\r
  <title>{% block title %}buyflow{% endblock %}</title>\r
  {# favicon — 바플 흐름 마크(SVG 우선), 기존 PNG/ICO 호환용. ICO 는 16/32/48/64, PNG-32 는 모던 브라우저\r
     대응, PNG-180 은 iOS 홈 화면 add-to-home 용. #}\r
  <link rel="icon" type="image/x-icon" href="/static/favicon.ico">\r
  <link rel="icon" type="image/png" sizes="32x32" href="/static/favicon-32.png">\r
  <link rel="icon" type="image/svg+xml" sizes="any" href="/static/buyflow-mark.svg">\r
  <link rel="apple-touch-icon" sizes="180x180" href="/static/favicon-180.png">\r
  {# CSS 는 static/css/ 의 번호순 모듈로 나뉘어 있다 (원래 style.css 한 덩어리).\r
     번호 = 로드 순서 = cascade 우선순위. 순서를 바꾸면 스타일이 깨진다. #}\r
  {% for f in css_files() %}\r
  <link rel="stylesheet" href="/static/css/{{ f }}?v={{ static_version() }}">\r
  {%- endfor %}\r
  <script>\r
    // 페이지가 그려지기 전에 저장된 컬럼 너비/테마를 먼저 적용해 깜빡임을 줄인다.\r
    (function () {\r
      try {\r
        const w = JSON.parse(localStorage.getItem('column-widths') || '{}');\r
        for (const [col, val] of Object.entries(w)) {\r
          document.documentElement.style.setProperty('--col-' + col + '-width', val + 'px');\r
        }\r
      } catch (e) {}\r
      try {\r
        const theme = localStorage.getItem('buyflow-theme');\r
        if (theme === 'dark') document.documentElement.dataset.theme = 'dark';\r
      } catch (e) {}\r
      // 모달 길이 진단 — URL 에 ?modaldebug 또는 localStorage.modalDebug=1 이면\r
      // applyHeight() 가 콘솔에 측정값 출력. (정상 운영 시 노이즈 없음.)\r
      try {\r
        if (location.search.includes('modaldebug')\r
            || localStorage.getItem('modalDebug') === '1') {\r
          window.__modalDebug = true;\r
        }\r
      } catch (e) {}\r
    })();\r
  <\/script>\r
</head>\r
\r
{# 현재 경로 기준으로 활성 메뉴를 결정한다 — 판정은 routes/_shared.py 의 nav_active.\r
   prefix 는 문자열 또는 리스트 — \`/inbound\`, \`/outbound\` 같은 호환 URL 도 한 메뉴에서 켜기 위함.\r
   하위 경로가 따로 메뉴면(/plans/todo) 그 메뉴만 켜진다 — 메뉴를 추가할 때 따로 할 일 없음. #}\r
{% macro nav_item(href, label, icon, prefix=none) %}\r
  <a href="{{ href }}" class="nav-item {% if nav_active(request.url.path, href, prefix) %}is-active{% endif %}">\r
    {{ icon | safe }}\r
    <span>{{ label }}</span>\r
  </a>\r
{% endmacro %}\r
\r
{# 접히는 메뉴 묶음. name 이 같아 한 번에 하나만 펼쳐진다 (브라우저 기본 동작). #}\r
{% macro nav_group(label) %}\r
{% set body = caller() %}\r
<details class="nav-group" name="nav-group"{% if 'is-active' in body %} open{% endif %}>\r
  <summary class="nav-section">{{ label }}</summary>\r
  <div class="nav">{{ body }}</div>\r
</details>\r
{% endmacro %}\r
\r
{# 기능별 SVG 실루엣. CSS mask가 현재 테마와 선택 색상을 상속한다. #}\r
{% macro nav_symbol(slug) -%}\r
<span class="nav-symbol" style="--nav-symbol: url('/static/icons/nav/{{ slug }}.svg')" aria-hidden="true"></span>\r
{%- endmacro %}\r
\r
{# 모달 iframe 은 주소에 ?embed=1 을 붙여 연다(11-modal.js). 라우트가 embed 를 안 넘겨도 주소를 직접 본다 —\r
   라우트마다 인자를 빠뜨려 모달 안에 상단 띠가 한 번 더 그려졌다(품목 수정·입고 상세, 거래처·프로젝트 등록·입고 입력, 2026-11-07) #}\r
{% set embed = embed or (request is defined and request.query_params.get('embed') in ('1', 'true')) %}\r
<body{% if embed %} class="embed"{% endif %}>\r
  <div class="shell">\r
    {% if not embed %}\r
    {# 사이드바 전체에서 user 변수를 참조할 수 있도록 가장 위에서 set. #}\r
    {% set user = request.state.user if request is defined and request.state and request.state.user is defined else none %}\r
    <aside class="side">\r
      <button type="button" class="nav-burger" popovertarget="nav-panel" aria-label="메뉴">≡</button>\r
      <a href="/" class="brand">\r
        <img class="brand-mark" src="/static/buyflow-mark.svg" alt="바플">\r
        <div class="brand-text">\r
          <div class="brand-name">buyflow</div>\r
          <div class="brand-sub">울림음향</div>\r
        </div>\r
      </a>\r
\r
      {# 통합 검색 — Ctrl/Cmd+K 로 focus. 발주/구매/거래처/품목/프로젝트 한 번에. #}\r
      <div class="global-search">\r
        <span class="i i-search global-search-icon"></span>\r
        <input type="text" id="global-search-input" placeholder="통합 검색…" autocomplete="off">\r
        <span class="kbd global-search-kbd">⌘K</span>\r
        <div id="global-search-popup" class="global-search-popup" hidden></div>\r
      </div>\r
\r
      {# 늘 보이는 메뉴는 매일 쓰는 것만 (서버 접속 로그 10/20~11/04 기준). 나머지는 접힌 묶음 — 지금 화면이 든 묶음만 펼침.\r
         nav-panel: PC 는 그대로 펼침, 폰은 ≡ 로 여는 서랍. popover 라 바깥 누르면 닫히는 건 브라우저가 처리. #}\r
      <div id="nav-panel" class="nav-panel" popover>\r
      <button type="button" class="nav-close" popovertarget="nav-panel" popovertargetaction="hide" aria-label="메뉴 닫기">×</button>\r
      <div class="nav">\r
        {{ nav_item('/flow', '흐름', nav_symbol('flow')) }}\r
        {% if user and user.tasks_ok %}{{ nav_item('/tasks', '할 일', nav_symbol('tasks')) }}{% endif %}\r
        {{ nav_item('/plans/todo', '남은 일', nav_symbol('todo')) }}\r
        {# 로그인 없이 열리는 보기 전용 화면 — 새 창으로 열어 주소를 계정 없는 동료에게 넘길 수 있다 #}\r
        <a href="{{ share_path() }}" class="nav-item" target="_blank" rel="noopener" title="계정 없는 동료에게 이 주소를 넘기면 됩니다 (금액은 안 보임)">{{ nav_symbol('delivery') | safe }}<span>입고 현황</span></a>\r
        {{ nav_item('/projects', '프로젝트', nav_symbol('project')) }}\r
        {{ nav_item('/sales', '수주', nav_symbol('sales')) }}\r
        {{ nav_item('/plans', '발주계획', nav_symbol('plan')) }}\r
        {{ nav_item('/', '발주서', nav_symbol('order'), prefix='/orders') }}\r
        {{ nav_item('/purchases', '구매서', nav_symbol('purchase')) }}\r
        {{ nav_item('/stock-moves', '입출고', nav_symbol('moves'), prefix=['/stock-moves', '/inbound', '/outbound']) }}\r
      </div>\r
\r
      {% call nav_group('자금·서류') %}\r
        {{ nav_item('/purchase-check', '구매 점검', nav_symbol('check')) }}\r
        {{ nav_item('/month-close', '월 마감 대조', nav_symbol('check')) }}\r
        {{ nav_item('/settlement', '정산 현황', nav_symbol('settlement')) }}\r
        {{ nav_item('/payment-queue', '지급 대기', nav_symbol('queue')) }}\r
        {{ nav_item('/payables', '미지급 관리', nav_symbol('payables')) }}\r
        {{ nav_item('/profit', '프로젝트 손익', nav_symbol('profit')) }}\r
        {{ nav_item('/quote-ref', '견적 참고', nav_symbol('profit')) }}\r
        {{ nav_item('/tax-invoices', '세금계산서', nav_symbol('tax')) }}\r
        {{ nav_item('/delivery-notes', '거래명세서', nav_symbol('delivery')) }}\r
      {% endcall %}\r
\r
      {% call nav_group('현황·재고') %}\r
        {{ nav_item('/dashboard', '대시보드', nav_symbol('dashboard')) }}\r
        {{ nav_item('/reports', '현황', nav_symbol('reports')) }}\r
        {{ nav_item('/stock', '재고 현황', nav_symbol('stock')) }}\r
      {% endcall %}\r
\r
      {% call nav_group('기준 정보') %}\r
        {{ nav_item('/vendors', '거래처', nav_symbol('vendor')) }}\r
        {{ nav_item('/items', '품목', nav_symbol('item')) }}\r
        {{ nav_item('/bom', 'BOM', nav_symbol('bom')) }}\r
        {{ nav_item('/bom-legacy', 'BOM (legacy)', nav_symbol('legacy')) }}\r
        {# 담당자는 '사용자 관리'에 통합됨. /managers 라우트는 호환을 위해 살려두지만 메뉴에선 숨김. #}\r
        {{ nav_item('/locations', '장소', nav_symbol('location')) }}\r
        {{ nav_item('/issuers', '보내는 사업자', nav_symbol('issuer')) }}\r
        {% if can(user, 'users') %}\r
        {{ nav_item('/users', '사용자 관리', nav_symbol('users')) }}\r
        {% endif %}\r
        {% if can(user, 'audit') %}\r
        {{ nav_item('/audit-log', '활동 로그', nav_symbol('audit')) }}\r
        {{ nav_item('/trash', '지운 전표', nav_symbol('audit')) }}\r
        {% endif %}\r
        {{ nav_item('/settings', '설정', nav_symbol('settings')) }}\r
      {% endcall %}\r
      </div>\r
\r
      <div class="side-foot">\r
        <div class="avatar">{{ (user.name or user.username) | mark if user else '?' }}</div>\r
        <div class="side-foot-text">\r
          <div class="side-foot-name">{{ user.name or user.username if user else '게스트' }}</div>\r
          <div class="side-foot-sub">\r
            {% if user %}\r
              {{ user.role_label or user.role }}\r
            {% endif %}\r
          </div>\r
        </div>\r
        {# 인박스(알림 센터) — 결재대기·납기임박·매칭누락 통합. #}\r
        <button type="button" id="inbox-toggle" class="theme-toggle"\r
                title="알림 인박스" style="margin-left:auto; position:relative">\r
          <span class="i i-bell"></span>\r
          <span id="inbox-badge" class="inbox-badge" hidden>0</span>\r
        </button>\r
        <button type="button" id="theme-toggle" class="theme-toggle"\r
                title="다크/라이트 모드 전환">◐</button>\r
        {% if user %}\r
        <a href="/change-password" title="비밀번호 변경" class="theme-toggle"><span class="i i-security"></span></a>\r
        {# 폰은 테마 버튼 옆이라 잘못 누르기 쉬워 한 번 묻는다. PC 는 그대로. #}\r
        <form method="post" action="/logout" style="margin:0"\r
              onsubmit="if (this.__ok || !matchMedia('(max-width: 760px), ((pointer: coarse) and (max-height: 500px))').matches) return true; appConfirm('로그아웃할까요?').then((ok) => { if (ok) { this.__ok = true; this.requestSubmit(); } }); return false;">\r
          <button type="submit" title="로그아웃" class="logout-btn">⎋</button>\r
        </form>\r
        {% endif %}\r
      </div>\r
    </aside>\r
    {% endif %}\r
\r
    <div class="main">\r
      <main>\r
        {% block content %}{% endblock %}\r
      </main>\r
    </div>\r
  </div>\r
\r
  {% if not embed %}\r
  <dialog id="edit-modal" class="edit-modal">\r
    <header class="modal-header">\r
      <span class="modal-title">수정</span>\r
      <button type="button" class="modal-close" aria-label="닫기" title="닫기 (ESC)">×</button>\r
    </header>\r
    <iframe id="edit-frame"></iframe>\r
  </dialog>\r
  {% endif %}\r
  {# 토스트 컨테이너 — 부모 페이지에만 둠. iframe 내부에선 window.top.toast() 호출. #}\r
  {% if not embed %}\r
  <div id="toast-stack" class="toast-stack" aria-live="polite" aria-atomic="true"></div>\r
  <div id="inbox-popup" class="inbox-popup" hidden>\r
    <header class="inbox-head">\r
      <span>알림 인박스</span>\r
      <div class="inbox-head-actions">\r
        <button type="button" id="inbox-refresh" class="btn ghost" title="새로고침">↻</button>\r
        <button type="button" id="inbox-close" class="inbox-close" aria-label="닫기" title="닫기 (Esc)">×</button>\r
      </div>\r
    </header>\r
    <div id="inbox-body" class="inbox-body">\r
      <div class="inbox-loading">불러오는 중…</div>\r
    </div>\r
  </div>\r
  {% endif %}\r
  {# JS 는 embed 모드(모달 iframe 안 폼)에서도 실행돼야 자동완성·엔터 차단이 동작한다.\r
     edit-modal 변수 참조는 null 가드를 둔다. #}\r
  {% for f in js_files() %}\r
  <script src="/static/js/core/{{ f }}?v={{ static_version() }}"><\/script>\r
  {%- endfor %}\r
</body>\r
</html>\r
`,"dashboard.html":`{% extends "base.html" %}\r
{% block title %}대시보드 · buyflow{% endblock %}\r
{% block content %}\r
<div class="page-head">\r
  <div class="title-block">\r
    <div class="crumbs">홈<span class="crumb-sep">›</span><span>대시보드</span></div>\r
    <h1>대시보드</h1>\r
  </div>\r
  <span class="note">{{ today }} 기준</span>\r
</div>\r
\r
{# 위쪽: KPI 카드 4개 한 줄 — 한눈에 챙길 숫자 #}\r
<div class="kpi-row">\r
  <a href="/?status=awaiting" class="kpi-card kpi-warn">\r
    <div class="kpi-label">결재 대기</div>\r
    <div class="kpi-value">{{ pending_approvals | length }}<span class="kpi-unit">건</span></div>\r
    <div class="kpi-sub">발주서</div>\r
  </a>\r
  <a href="/purchases?status=입고대기" class="kpi-card">\r
    <div class="kpi-label">입고 대기</div>\r
    <div class="kpi-value">{{ pending_inbound_purchases | length }}<span class="kpi-unit">건</span></div>\r
    <div class="kpi-sub">구매서</div>\r
  </a>\r
  <a href="#settlements" class="kpi-card {% if upcoming_settlements %}kpi-warn{% endif %}">\r
    <div class="kpi-label">정산 임박</div>\r
    <div class="kpi-value">{{ upcoming_settlements | length }}<span class="kpi-unit">건</span></div>\r
    <div class="kpi-sub">지급예정일 7일 내</div>\r
  </a>\r
  <a href="#overdue" class="kpi-card kpi-danger">\r
    <div class="kpi-label">납기 지남 · 미입고</div>\r
    <div class="kpi-value">{{ overdue | length }}<span class="kpi-unit">건</span></div>\r
    <div class="kpi-sub">발주서</div>\r
  </a>\r
  <a href="#missing-drafts" class="kpi-card {% if missing_drafts %}kpi-warn{% endif %}">\r
    <div class="kpi-label">기안 누락</div>\r
    <div class="kpi-value">{{ missing_drafts | length }}<span class="kpi-unit">건</span></div>\r
    <div class="kpi-sub">결재완료·입고 중 미기안</div>\r
  </a>\r
</div>\r
\r
{# 새 위젯: 결재 대기 / 정산 임박 / 발주 vs 정산 흐름 #}\r
<div class="dash-grid">\r
  <section class="card dash-card" id="approvals">\r
    <h2>결재 대기 발주서</h2>\r
    {% if pending_approvals %}\r
    <table class="dash-mini-table">\r
      <thead><tr><th>발주번호</th><th>프로젝트</th><th>담당</th><th class="num">금액</th></tr></thead>\r
      <tbody>\r
        {% for o in pending_approvals %}\r
        <tr>\r
          <td><a href="/orders/{{ o.id }}/edit" class="modal-link mono">{{ o.doc_no }}</a></td>\r
          <td>{{ o.project_name or '' }}</td>\r
          <td>{{ o.manager_name or '' }}</td>\r
          <td class="num">₩{{ o.total_amount | comma }}</td>\r
        </tr>\r
        {% endfor %}\r
      </tbody>\r
    </table>\r
    {% else %}\r
    <p class="empty">결재 대기 중인 발주서가 없습니다.</p>\r
    {% endif %}\r
  </section>\r
\r
  <section class="card dash-card" id="missing-drafts">\r
    <h2>기안 누락</h2>\r
    <p class="card-sub">결재완료 발주서·입고 진행 중 구매서 중 그룹웨어 기안 미표시</p>\r
    {% if missing_drafts %}\r
    <table class="dash-mini-table">\r
      <thead><tr><th>구분</th><th>문서번호</th><th>담당</th><th class="num">금액</th></tr></thead>\r
      <tbody>\r
        {% for d in missing_drafts %}\r
        <tr>\r
          <td>\r
            {% if d.kind == 'order' %}\r
            <span class="pill pill-neutral">발주</span>\r
            {% else %}\r
            <span class="pill pill-info">구매</span>\r
            {% endif %}\r
          </td>\r
          <td>\r
            {% if d.kind == 'order' %}\r
            <a href="/orders/{{ d.id }}/edit" class="modal-link mono">{{ d.doc_no }}</a>\r
            {% else %}\r
            <a href="/purchases/{{ d.id }}/edit" class="modal-link mono">{{ d.doc_no }}</a>\r
            {% endif %}\r
            {{ d.doc_date | date_note(d.doc_no) }}\r
          </td>\r
          <td>{{ d.manager_name or '' }}</td>\r
          <td class="num">₩{{ d.total_amount | comma }}</td>\r
        </tr>\r
        {% endfor %}\r
      </tbody>\r
    </table>\r
    {% else %}\r
    <p class="empty">✓ 결재완료·입고 진행 건 모두 기안 표시가 되어 있습니다</p>\r
    {% endif %}\r
  </section>\r
\r
  <section class="card dash-card" id="price-drifts">\r
    <h2>단가 변동 경고</h2>\r
    <p class="card-sub">직전 거래 단가 대비 ±20% 이상 차이 — 발주 실수·시세 변동 확인</p>\r
    {% if price_drifts %}\r
    <table class="dash-mini-table">\r
      <thead><tr><th>거래처 · 번호</th><th>품목 · 단가</th><th class="num">변동</th></tr></thead>\r
      <tbody>\r
        {% for d in price_drifts %}\r
        <tr>\r
          <td>{{ d.vendor }}\r
            <div>{% if d.kind == 'order' %}<a href="/orders/{{ d.header_id }}/edit" class="modal-link cell-sub mono">{{ d.doc_no }}</a>\r
            {%- else %}<a href="/purchases/{{ d.header_id }}/edit" class="modal-link cell-sub mono">{{ d.doc_no }}</a>{% endif %}\r
            {{- d.d | date_note(d.doc_no) }}</div>\r
          </td>\r
          <td>{{ d.item }}\r
            <div class="mono"><b>{{ d.price | comma }}</b> <span class="cell-sub">직전 {{ d.prev_price | comma }}</span></div>\r
          </td>\r
          <td class="num">\r
            {% if d.direction == 'up' %}\r
            <span class="tone-danger">▲ {{ d.pct }}%</span>\r
            {% else %}\r
            <span class="tone-success">▼ {{ -d.pct }}%</span>\r
            {% endif %}\r
          </td>\r
        </tr>\r
        {% endfor %}\r
      </tbody>\r
    </table>\r
    {% else %}\r
    <p class="empty">최근 발주·구매 중 큰 단가 변동이 없습니다.</p>\r
    {% endif %}\r
  </section>\r
\r
  <section class="card dash-card" id="settlements">\r
    <h2>정산 임박 구매서</h2>\r
    {% if upcoming_settlements %}\r
    <table class="dash-mini-table">\r
      <thead><tr><th>구매번호</th><th>지급예정</th><th>상태</th><th class="num">금액</th></tr></thead>\r
      <tbody>\r
        {% for p in upcoming_settlements %}\r
        <tr>\r
          <td><a href="/purchases/{{ p.id }}/edit" class="modal-link mono">{{ p.doc_no }}</a></td>\r
          <td>\r
            <span class="mono">{{ p.pay_due }}</span>\r
            {% if p.days_left is not none %}\r
              {% if p.days_left < 0 %}\r
              <span class="cell-sub tone-danger">{{ -p.days_left }}일 지남</span>\r
              {% elif p.days_left == 0 %}\r
              <span class="cell-sub tone-warning">오늘</span>\r
              {% else %}\r
              <span class="cell-sub">D-{{ p.days_left }}</span>\r
              {% endif %}\r
            {% endif %}\r
          </td>\r
          <td><span class="pill pill-neutral">{{ p.status }}</span></td>\r
          <td class="num">₩{{ p.total_amount | comma }}</td>\r
        </tr>\r
        {% endfor %}\r
      </tbody>\r
    </table>\r
    {% else %}\r
    <p class="empty">7일 내 지급예정 구매서가 없습니다.</p>\r
    {% endif %}\r
  </section>\r
</div>\r
\r
{# 발주 vs 정산 — 월별 막대 비교 #}\r
<section class="card">\r
  <h2>월별 발주 vs 정산</h2>\r
  <p class="card-sub">최근 6개월 · 단위 백만원 — 발주(네이비) vs 정산 완료된 구매(레드)</p>\r
  <div class="flow-chart">\r
    {% for m in flow %}\r
    {% set order_pct = (m.order_total * 100 / flow_max) if flow_max else 0 %}\r
    {% set settle_pct = (m.settle_total * 100 / flow_max) if flow_max else 0 %}\r
    <div class="flow-month">\r
      <div class="flow-bars">\r
        <div class="flow-bar flow-bar-order"   style="height:{{ order_pct }}%"\r
             title="발주 ₩{{ m.order_total | comma }}"></div>\r
        <div class="flow-bar flow-bar-settle"  style="height:{{ settle_pct }}%"\r
             title="정산 ₩{{ m.settle_total | comma }}"></div>\r
      </div>\r
      <div class="flow-label">{{ m.ym[5:] }}</div>\r
    </div>\r
    {% endfor %}\r
  </div>\r
  <div class="flow-legend">\r
    <span class="flow-legend-item"><span class="flow-legend-swatch flow-bar-order"></span> 발주</span>\r
    <span class="flow-legend-item"><span class="flow-legend-swatch flow-bar-settle"></span> 정산</span>\r
  </div>\r
</section>\r
\r
{# 2단 그리드: 좌측 발주액 추이 / 우측 재고 부족 top 5 #}\r
<div class="dash-split" style="grid-template-columns: 1.7fr 1fr;">\r
  <section class="card card-flush">\r
    <div class="card-head">\r
      <div>\r
        <div class="card-title">최근 6개월 발주액 추이</div>\r
        <div class="card-sub">월 단위 발주 합계(부가세 별도). 마지막 막대가 이번 달.</div>\r
      </div>\r
      <span class="pill pill-neutral">진한 막대 = 이번 달</span>\r
    </div>\r
    <div class="chart">\r
      <div class="chart-grid">\r
        <div class="chart-gridrow"><span>{{ (chart_max / 1000000) | round(0, 'floor') | int }}M</span><div class="chart-gridline"></div></div>\r
        <div class="chart-gridrow"><span>{{ (chart_max * 0.75 / 1000000) | round(0, 'floor') | int }}M</span><div class="chart-gridline"></div></div>\r
        <div class="chart-gridrow"><span>{{ (chart_max * 0.5 / 1000000) | round(0, 'floor') | int }}M</span><div class="chart-gridline"></div></div>\r
        <div class="chart-gridrow"><span>{{ (chart_max * 0.25 / 1000000) | round(0, 'floor') | int }}M</span><div class="chart-gridline"></div></div>\r
        <div class="chart-gridrow"><span>0</span><div class="chart-gridline"></div></div>\r
      </div>\r
      <div class="chart-bars">\r
        {% for m in chart %}\r
        <div class="chart-col {% if m.is_current %}is-current{% endif %}">\r
          <div class="chart-bar-wrap">\r
            <div class="chart-bar" style="height: {{ ((m.total / chart_max) * 100) if chart_max else 0 }}%;">\r
              <div class="chart-val">{{ (m.total / 1000000) | round(1) }}M</div>\r
            </div>\r
          </div>\r
          <div class="chart-lbl">{{ m.label }}</div>\r
        </div>\r
        {% endfor %}\r
      </div>\r
    </div>\r
  </section>\r
\r
  <section class="card card-flush">\r
    <div class="card-head">\r
      <div>\r
        <div class="card-title">재고 부족 품목</div>\r
        <div class="card-sub">잔량 적은 순 top 5</div>\r
      </div>\r
      <a href="/stock" class="link">전체 →</a>\r
    </div>\r
    {% if low_stock %}\r
    <div class="low-list">\r
      {% for s in low_stock %}\r
      <div class="low">\r
        <div class="low-l">\r
          <div class="low-sku">{{ s.item_name }}</div>\r
          <div class="low-name">입고 {{ s.in_qty | comma }} · 출고 {{ s.out_qty | comma }}</div>\r
        </div>\r
        <div class="low-r">\r
          <div class="low-num">잔량 <b>{{ s.balance | comma }}</b></div>\r
          <div class="low-bar">\r
            <div class="low-bar-fill" style="width: {{ 100 if s.balance <= 0 else ((100 - (s.balance / s.in_qty * 100)) if s.in_qty else 0) }}%;"></div>\r
          </div>\r
        </div>\r
      </div>\r
      {% endfor %}\r
    </div>\r
    {% else %}\r
    <p class="empty" style="padding:16px 18px">입출고 기록이 없습니다.</p>\r
    {% endif %}\r
  </section>\r
</div>\r
\r
{# 거래처 비중 + 재고 회전율 — 한 줄 2단 #}\r
<div class="dash-split">\r
  <section class="card card-flush">\r
    <div class="card-head">\r
      <div>\r
        <div class="card-title">거래처별 발주 비중</div>\r
        <div class="card-sub">최근 6개월 합계 기준 top 5 + 기타</div>\r
      </div>\r
    </div>\r
    {% if top_vendors %}\r
    <div class="share-list">\r
      {% for v in top_vendors %}\r
      <div class="share-row">\r
        <div class="share-name">{{ v.vendor }}</div>\r
        <div class="share-bar">\r
          <div class="share-fill {% if v.is_other %}share-fill-other{% endif %}"\r
               style="width: {{ v.share }}%"></div>\r
        </div>\r
        <div class="share-pct">{{ v.share | round(1) }}%</div>\r
        <div class="share-amt">{{ v.total | comma }}</div>\r
      </div>\r
      {% endfor %}\r
    </div>\r
    {% else %}\r
    <p class="empty" style="padding:16px 18px">최근 6개월 발주 데이터가 없습니다.</p>\r
    {% endif %}\r
  </section>\r
\r
  <section class="card card-flush dash-table">\r
    <div class="card-head">\r
      <div>\r
        <div class="card-title">재고 회전율 top 5</div>\r
        <div class="card-sub">최근 3개월 출고 ÷ 현재 잔량(추정)</div>\r
      </div>\r
    </div>\r
    {% if turnover %}\r
    <table>\r
      <thead>\r
        <tr>\r
          <th>품목명</th>\r
          <th class="num">최근 출고</th>\r
          <th class="num">현재 잔량</th>\r
          <th class="num">회전율</th>\r
        </tr>\r
      </thead>\r
      <tbody>\r
        {% for t in turnover %}\r
        <tr>\r
          <td>{{ t.item_name }}</td>\r
          <td class="num">{{ t.recent_out | comma }}</td>\r
          <td class="num">{{ t.balance | comma }}</td>\r
          <td class="num"><b>{{ t.turnover }}</b></td>\r
        </tr>\r
        {% endfor %}\r
      </tbody>\r
    </table>\r
    {% else %}\r
    <p class="empty" style="padding:16px 18px">최근 3개월 출고 데이터가 없습니다.</p>\r
    {% endif %}\r
  </section>\r
</div>\r
\r
{# 가장 급한 것부터: 납기 지남 → 임박 → 미지정 → 미발송\r
   폰은 표마다 앞 20건 (미지정 693건이면 화면 55장이라 그 아래가 안 보임). ?full=1 이면 전부. #}\r
{% set lim = 20 if 'Mobi' in request.headers.get('user-agent', '') and not request.query_params.get('full') else none %}\r
{% macro more_link(rows, anchor, lim) %}\r
{% if lim and rows | length > lim %}<p class="card-sub"><a href="/dashboard?full=1#{{ anchor }}">앞 {{ lim }}건만 표시 · 전체 {{ rows | length }}건 보기</a></p>{% endif %}\r
{% endmacro %}\r
{% macro order_row(o, show_days=True) %}\r
<tr>\r
  <td class="dash-stack"><a href="/orders/{{ o.id }}/edit" class="modal-link">{{ o.doc_no }}</a>{{ o.order_date | date_note(o.doc_no) }}{% if o.due_date %}<span>납기 {{ o.due_date }}</span>{% endif %}{% if o.manager_name %}<span>{{ o.manager_name }}</span>{% endif %}</td>\r
  <td>{{ o.project_name or '' }}\r
    <div class="cell-sub">{{ o.first_item or '' }}{% if o.remaining_lines > 1 %} 외 {{ o.remaining_lines - 1 }}건{% endif %}</div></td>\r
  <td class="num">\r
    {%- if show_days and o.days_left is defined %}\r
      {%- if o.days_left < 0 %}<span class="neg">{{ -o.days_left }}일 지남</span>\r
      {%- elif o.days_left == 0 %}<b>오늘</b>\r
      {%- else %}D-{{ o.days_left }}{% endif %}\r
    {%- endif %}\r
    <div class="cell-sub">입고 대기 {{ o.remaining_qty | comma }}개</div></td>\r
</tr>\r
{% endmacro %}\r
\r
<section class="card dash-table" id="overdue">\r
  <h2>납기 지남 · 미입고 ({{ overdue | length }}건)</h2>\r
  {% if overdue %}\r
  <table>\r
    <thead>\r
      <tr>\r
        <th>발주번호 · 납기 · 담당</th><th>프로젝트 · 품목</th><th class="num">경과 · 입고 대기</th>\r
      </tr>\r
    </thead>\r
    <tbody>{% for o in overdue[:lim] %}{{ order_row(o) }}{% endfor %}</tbody>\r
  </table>\r
  {{ more_link(overdue, 'overdue', lim) }}\r
  {% else %}\r
  <p class="empty">납기 지난 미입고 발주서가 없습니다.</p>\r
  {% endif %}\r
</section>\r
\r
<section class="card dash-table" id="upcoming">\r
  <h2>⏰ 납기 임박 (7일 이내) ({{ upcoming | length }}건)</h2>\r
  {% if upcoming %}\r
  <table>\r
    <thead>\r
      <tr>\r
        <th>발주번호 · 납기 · 담당</th><th>프로젝트 · 품목</th><th class="num">D-day · 입고 대기</th>\r
      </tr>\r
    </thead>\r
    <tbody>{% for o in upcoming[:lim] %}{{ order_row(o) }}{% endfor %}</tbody>\r
  </table>\r
  {{ more_link(upcoming, 'upcoming', lim) }}\r
  {% else %}\r
  <p class="empty">7일 이내 납기 발주서가 없습니다.</p>\r
  {% endif %}\r
</section>\r
\r
<section class="card dash-table" id="no_due">\r
  <h2>납기 미지정 · 미입고 ({{ no_due | length }}건)</h2>\r
  {% if no_due %}\r
  <table>\r
    <thead>\r
      <tr>\r
        <th>발주번호 · 납기 · 담당</th><th>프로젝트 · 품목</th><th class="num">입고 대기</th>\r
\r
      </tr>\r
    </thead>\r
    <tbody>{% for o in no_due[:lim] %}{{ order_row(o, show_days=False) }}{% endfor %}</tbody>\r
  </table>\r
  {{ more_link(no_due, 'no_due', lim) }}\r
  {% else %}\r
  <p class="empty">납기 없는 미입고 발주서가 없습니다.</p>\r
  {% endif %}\r
</section>\r
\r
<section class="card dash-table" id="unsent">\r
  <h2>미발송 발주서 ({{ unsent | length }}건)</h2>\r
  {% if unsent %}\r
  <table>\r
    <thead>\r
      <tr>\r
        <th>발주번호 · 납기</th>\r
        <th>프로젝트</th><th>담당</th><th>보내기</th>\r
      </tr>\r
    </thead>\r
    <tbody>\r
      {% for o in unsent %}\r
      <tr>\r
        <td class="dash-stack"><a href="/orders/{{ o.id }}/edit" class="modal-link">{{ o.doc_no }}</a>{{ o.order_date | date_note(o.doc_no) }}{% if o.due_date %}<span>납기 {{ o.due_date }}</span>{% endif %}</td>\r
        <td>{{ o.project_name or '' }}</td>\r
        <td>{{ o.manager_name or '' }}</td>\r
        <td><a href="/orders/{{ o.id }}/send" class="modal-link">보내기</a></td>\r
      </tr>\r
      {% endfor %}\r
    </tbody>\r
  </table>\r
  {% else %}\r
  <p class="empty">모든 진행중 발주서가 발송되었습니다.</p>\r
  {% endif %}\r
</section>\r
{% endblock %}\r
`,"error.html":`{% extends "base.html" %}\r
{% block title %}{{ code }} {{ title }} · buyflow{% endblock %}\r
{% block content %}\r
<div style="display:grid; place-items:center; min-height:50vh; text-align:center">\r
  <section class="card" style="width:480px; max-width:90vw; padding:32px">\r
    <div class="err-code">\r
      {{ code }}\r
    </div>\r
    <h1 style="margin:8px 0 6px; font-size:18px">{{ title }}</h1>\r
    <p class="muted err-msg">\r
      {{ message }}\r
    </p>\r
    <div class="actions" style="justify-content:center">\r
      <a href="/" class="btn">발주서 목록으로</a>\r
      <a href="javascript:history.back()" class="btn ghost">이전 페이지</a>\r
    </div>\r
  </section>\r
</div>\r
{% endblock %}\r
`,"flow_board.html":`{% extends "base.html" %}\r
{% block title %}흐름 · buyflow{% endblock %}\r
{% block content %}\r
<div class="flow-page">\r
{# 사업별로 최근 발주가 어디까지 왔는지. 보기 전용 — 계산은 flow_board.py #}\r
<div class="page-head">\r
  <div class="title-block">\r
    <div class="crumbs">업무<span class="crumb-sep">›</span><span>흐름</span></div>\r
    <h1>흐름</h1>\r
    <div class="card-sub">최근 {{ days }}일 발주 · 줄을 누르면 품목·진행 이력</div>\r
  </div>\r
  <form method="get" action="/flow" class="flow-search">\r
    <input type="hidden" name="show" value="{{ show }}">\r
    <input type="text" name="q" value="{{ q }}" placeholder="사업·거래처·품목·번호" aria-label="찾기">\r
    <select name="days" onchange="this.form.submit()" aria-label="기간">\r
      {% for d in (30, 60, 90, 180, 365) %}<option value="{{ d }}" {% if d == days %}selected{% endif %}>{{ d }}일</option>{% endfor %}\r
    </select>\r
    <button type="submit" class="btn ghost">찾기</button>\r
  </form>\r
</div>\r
\r
{% set qs = '&q=' ~ (q | urlencode) ~ '&days=' ~ days %}\r
<div class="status-tabs flow-tabs">\r
  {% for key, label in (('todo', '챙길 것'), ('open', '입고 전'), ('late', '납기 지남'), ('all', '전체')) %}\r
  <a href="/flow?show={{ key }}{{ qs }}" class="tab {% if show == key %}is-active{% endif %}">{{ label }} <span class="tab-count">{{ counts[key] }}</span></a>\r
  {% endfor %}\r
</div>\r
<div class="flow-legend" aria-hidden="true">단계 <span class="flow-steps">{% for s in stages %}<span class="flow-dot{% if loop.index <= 2 %} done{% endif %}"></span>{% endfor %}</span> {{ stages | join(' · ') }}</div>\r
\r
{% macro row(o, with_project=false) %}\r
<details id="o{{ o.id }}" class="flow-row{% if o.late %} is-late{% endif %}">\r
  <summary>\r
    <span class="flow-what">\r
      <span class="flow-item">{{ o.item or '-' }}</span>\r
      <span class="flow-vendor">{{ o.vendors or '-' }}{% if with_project %} · {{ o.project }}{% endif %}</span>\r
    </span>\r
    <span class="flow-steps" role="img" aria-label="{% for s, st in o.stages %}{{ s }} {{ {'done': '완료', 'partial': '일부'}.get(st, '전') }}{% if not loop.last %}, {% endif %}{% endfor %}">\r
      {% for s, st in o.stages %}<span class="flow-dot {{ st }}"></span>{% endfor %}\r
    </span>\r
    <span class="flow-doc mono">{{ o.doc_no }}</span>\r
    <span class="flow-meta mono">발주 {{ o.date[5:] | replace('-', '/') }}{% if o.due %} · 납기 <span class="{% if o.late %}flow-late{% endif %}">{{ o.due[5:] | replace('-', '/') }}{% if o.late %} 지남{% endif %}</span>{% elif o.eta and not o.received %} · <span class="flow-eta">예상 {{ o.eta[5:] | replace('-', '/') }}</span>{% endif %}</span>\r
    <span class="flow-amt mono">{{ o.amount | manwon }}</span>\r
    <span class="flow-tags">\r
      {% for t in o.tasks %}<span class="pill pill-info">업무 #{{ t }}</span>{% endfor %}\r
      {% if o.arrived %}<span class="flow-in">입고 확인 {{ o.arrived[5:] | replace('-', '/') }}</span>\r
      {% elif not o.received and o.checked %}<span class="flow-quiet">아직 ({{ o.checked[5:] | replace('-', '/') }} 확인)</span>\r
      {% elif o.overdue and not o.late %}<span class="flow-quiet">예상 지남</span>\r
      {% elif not o.received and o.quiet >= 7 %}<span class="flow-quiet">소식 없음 {{ o.quiet }}일</span>{% endif %}\r
    </span>\r
  </summary>\r
  <div class="flow-detail">\r
    <div class="flow-stage-list">\r
      {% for s, st in o.stages %}<span class="flow-stage {{ st }}"><span class="flow-dot {{ st }}"></span>{{ s }}</span>{% endfor %}\r
    </div>\r
    {# 입고 확인 버튼 — 기록은 진행 이력(doc_event)에 쌓임. 예상일 근거: 납기 또는 그 업체가 평소 걸린 날 #}\r
    <form method="post" action="/flow/orders/{{ o.id }}/arrival" class="flow-arrival">\r
      <input type="hidden" name="back" value="{{ back }}">\r
      {% if o.arrived %}\r
        <button type="submit" name="state" value="undo" class="btn ghost">입고 확인 취소</button>\r
      {% elif not o.received %}\r
        <label>받은 날 <input type="date" name="date" value="{{ today }}" max="{{ today }}" required aria-label="받은 날"></label>\r
        <button type="submit" name="state" value="yes" class="btn">전량 입고</button>\r
        <button type="submit" name="state" value="no" class="btn ghost">아직 안 옴</button>\r
        {% if o.buy_ids %}\r
        {# 창고 안 거치고 업체 → 현장. 입고 확인 + 같은 수량 출고라 창고 재고는 안 늘어남 #}\r
        <button type="submit" formaction="/flow/orders/{{ o.id }}/direct" class="btn ghost"\r
                title="업체가 현장으로 바로 보낸 것 — 입고 확인과 현장 출고를 한 번에 기록"\r
                data-confirm="현장에 바로 도착한 것으로 기록할까요?\r
\r
입고 확인 + 같은 수량 현장 출고가 함께 들어가서 창고 재고는 늘지 않습니다.">현장 직송 도착</button>\r
        {% endif %}\r
        {% if o.eta %}<span class="card-sub">예상 {{ o.eta[5:] | replace('-', '/') }} ({{ o.eta_src }})</span>{% endif %}\r
      {% endif %}\r
    </form>\r
    {% if not o.received and o.receipt_lines %}\r
    <form method="post" action="/flow/orders/{{ o.id }}/arrival" class="flow-arrival flow-partial">\r
      <input type="hidden" name="back" value="{{ back }}">\r
      <input type="hidden" name="state" value="part">\r
      <input type="hidden" name="request_id" value="{{ o.id }}:{{ receipt_token }}">\r
      <label>품목 <select name="line_id" required aria-label="입고 품목">\r
        <option value="">품목 선택</option>\r
        {% for ln in o.receipt_lines %}\r
        <option value="{{ ln.id }}" {% if ln.remaining <= 0 %}disabled{% endif %}>{{ ln.item_name }} {{ ln.spec }} · 입고 {{ '%g' | format(ln.inbound) }}/{{ '%g' | format(ln.qty) }} · 잔량 {{ '%g' | format(ln.remaining) }}</option>\r
        {% endfor %}\r
      </select></label>\r
      <label>받은 날 <input type="date" name="date" value="{{ today }}" max="{{ today }}" required aria-label="분할 입고일"></label>\r
      <label>이번 수량 <input type="number" name="qty" min="0.000001" step="any" required inputmode="decimal" aria-label="이번에 받은 수량"></label>\r
      <button type="submit" class="btn ghost">수량 입고</button>\r
    </form>\r
    {% endif %}\r
    {% for t in o.tasks %}\r
    <form method="post" action="/flow/tasks/link" class="flow-arrival">\r
      <input type="hidden" name="back" value="{{ back }}"><input type="hidden" name="task" value="{{ t }}">\r
      <input type="hidden" name="order_id" value="{{ o.id }}"><input type="hidden" name="unlink" value="1">\r
      <span class="pill pill-info">업무 #{{ t }}</span>\r
      <button type="submit" class="btn ghost" data-confirm="업무 #{{ t }} 과 이 발주서 연결을 끊을까요?" data-confirm-danger="끊기">연결 끊기</button>\r
    </form>\r
    {% endfor %}\r
    {% if o.lines %}\r
    <table class="list-table list-auto flow-lines">\r
      <tbody>\r
        {% for ln in o.lines %}\r
        <tr><td>{{ ln.item_name }}{% if ln.spec %}<div class="flow-spec">{{ ln.spec }}</div>{% endif %}</td>\r
            <td class="mono num">× {{ '%g' | format(ln.qty or 0) }}</td><td class="mono num">{{ '{:,.0f}'.format(ln.amount or 0) }}</td></tr>\r
        {% endfor %}\r
      </tbody>\r
    </table>\r
    {% endif %}\r
    {% if o.events %}\r
    <table class="list-table list-auto">\r
      <tbody>\r
        {% for e in o.events %}\r
        <tr><td class="mono" style="white-space:nowrap">{{ e.occurred_at }}</td><td style="white-space:nowrap">{{ e.label }}</td>\r
            <td>{{ e.summary }}</td><td class="mono">{% if e.task_no %}#{{ e.task_no }}{% endif %}</td></tr>\r
        {% endfor %}\r
      </tbody>\r
    </table>\r
    {% else %}\r
    <div class="card-sub">진행 이력 없음 (업무와 연결되면 업무 등록·통화·완료가 여기 쌓입니다)</div>\r
    {% endif %}\r
    <a class="btn flow-open" href="/orders/{{ o.id }}">발주서 {{ o.doc_no }} 열기</a>\r
  </div>\r
</details>\r
{% endmacro %}\r
\r
{% if show == 'todo' %}\r
  {% for key, title, hint in (('late', '납기 지남', '왔으면 구매서 입고, 안 왔으면 업체 확인'),\r
                             ('soon', '7일 안 납기', ''),\r
                             ('quiet', '소식 없음 30일 넘음', '구매서도 진행 이력도 없음 · 업체에 진행 확인')) %}\r
  {% if todo[key] %}\r
  <section class="card card-flush flow-group">\r
    <div class="card-head flow-head">\r
      <span class="card-title">{{ title }}</span><span class="card-sub">{{ todo[key] | length }}건{% if hint %} · {{ hint }}{% endif %}</span>\r
    </div>\r
    {% for o in todo[key] %}{{ row(o, true) }}{% endfor %}\r
  </section>\r
  {% endif %}\r
  {% endfor %}\r
  {% if not counts.todo %}<p class="card-sub">챙길 것 없음</p>{% endif %}\r
  <p class="flow-more"><a href="/flow?show=open{{ qs }}">사업별로 전부 보기 ›</a></p>\r
{% else %}\r
  {% if not groups %}<p class="card-sub">해당하는 발주 없음</p>{% endif %}\r
  {% for project, rows in groups %}\r
  <section class="card card-flush flow-group">\r
    <div class="card-head flow-head">\r
      <span class="card-title">{{ project }}</span>\r
      <span class="card-sub">{{ rows | length }}건{% set nl = rows | selectattr('late') | list | length %}{% if nl %} · <span class="flow-late">납기 지남 {{ nl }}</span>{% endif %}</span>\r
    </div>\r
    {% set p = plans.get(project) %}\r
    {% if p and project != '(사업 없음)' %}\r
    {# 사업 일정 — 자재 완료 예상 → 조립 → 설치. 조립·설치는 PM 이 알려 준 날짜를 적는다 #}\r
    <details class="flow-plan">\r
      <summary>\r
        <span>자재 {% if p.open %}<b class="mono">{{ p.eta[5:] | replace('-', '/') }}</b> 예상 <span class="card-sub">(입고 전 {{ p.open }}건 · 마지막 {{ p.by.vendors }} {{ p.by.item }}, {{ p.by.eta_src }})</span>{% else %}<b>다 들어옴</b>{% endif %}</span>\r
        {% for k in milestone_kinds %}{% set m = p.ms.get(k, {}) %}\r
        <span>{{ k }} {% if m.done %}<b class="mono">{{ m.done[5:] | replace('-', '/') }}</b> 완료{% elif m.planned %}<b class="mono">{{ m.planned[5:] | replace('-', '/') }}</b> 예정{% else %}<span class="card-sub">-</span>{% endif %}</span>\r
        {% endfor %}\r
        <span class="card-sub flow-plan-edit">일정 적기</span>\r
      </summary>\r
      <form method="post" action="/flow/milestone" class="flow-plan-form">\r
        <input type="hidden" name="project" value="{{ project }}">\r
        <input type="hidden" name="back" value="{{ back }}">\r
        {% for k in milestone_kinds %}{% set m = p.ms.get(k, {}) %}\r
        <label>{{ k }} 예정 <input type="date" name="{{ k }}_planned" value="{{ m.planned or '' }}"></label>\r
        <label>{{ k }} 완료 <input type="date" name="{{ k }}_done" value="{{ m.done or '' }}"></label>\r
        {% endfor %}\r
        <button type="submit" class="btn">저장</button>\r
      </form>\r
    </details>\r
    {% if p.tasks %}\r
    {# 선봇 미처리 업무 중 이 사업 것 — 발주를 골라 [연결] 하면 선봇이 5분 안에 같은 건으로 잇고 진행 이력이 쌓임 #}\r
    {% set nfree = p.tasks | rejectattr('linked') | list | length %}\r
    <details class="flow-plan flow-tasks"{% if nfree %} open{% endif %}>\r
      <summary><span>업무 {{ p.tasks | length }}건{% if nfree %} · <b>발주 연결 안 됨 {{ nfree }}</b>{% endif %}</span></summary>\r
      {% for t in p.tasks %}\r
      <form method="post" action="/flow/tasks/link" class="flow-plan-form flow-task">\r
        <input type="hidden" name="back" value="{{ back }}"><input type="hidden" name="task" value="{{ t.id }}">\r
        <span class="flow-task-text"><span class="mono">#{{ t.id }}</span> {{ t.text }}{% if t.linked %} <span class="flow-in">→ {{ t.linked | join(', ') }}</span>{% endif %}</span>\r
        <select name="order_id" aria-label="연결할 발주">\r
          {% for o in p.orders %}<option value="{{ o.id }}">{{ o.date[5:] | replace('-', '/') }} {{ o.vendors }} · {{ o.item }}</option>{% endfor %}\r
        </select>\r
        <button type="submit" class="btn ghost">{% if t.linked %}더 연결{% else %}연결{% endif %}</button>\r
      </form>\r
      {% endfor %}\r
    </details>\r
    {% endif %}\r
    {% endif %}\r
    {% for o in rows %}{{ row(o) }}{% endfor %}\r
  </section>\r
  {% endfor %}\r
{% endif %}\r
</div>\r
<script src="/static/js/pages/flow-board.js?v={{ static_version() }}"><\/script>\r
{% endblock %}\r
`,"items_list.html":`{% extends "base.html" %}\r
{% block title %}품목 마스터 · buyflow{% endblock %}\r
{% block content %}\r
{# 상태 라벨 → pill 변종 매핑. #}\r
{% set status_pill = {\r
  '활성': 'pill-success',\r
  '신규': 'pill-info',\r
  '단종 예정': 'pill-warning',\r
  '단종': 'pill-neutral'\r
} %}\r
{# 분류 컬러 칩(시안의 회색 닷). 단순히 카테고리 라벨만 보여 줌. #}\r
\r
<div class="page-head">\r
  <div class="title-block">\r
    <div class="crumbs">마스터<span class="crumb-sep">›</span><span>품목</span></div>\r
    <h1>품목</h1>\r
  </div>\r
  <div class="page-actions">\r
    <a href="/items/specs" class="btn ghost"><span class="i i-search"></span> 규격 찾기</a>\r
    <a href="/items/new" class="btn modal-link">+ 품목 등록</a>\r
  </div>\r
</div>\r
\r
<div class="kpi-row">\r
  <div class="kpi-card">\r
    <div class="kpi-label">등록 품목</div>\r
    <div class="kpi-value">{{ stats.total }}<span class="kpi-unit">개</span></div>\r
    <div class="kpi-sub">활성 마스터</div>\r
  </div>\r
  <div class="kpi-card">\r
    <div class="kpi-label">분류</div>\r
    <div class="kpi-value">{{ stats.categories }}<span class="kpi-unit">종</span></div>\r
    <div class="kpi-sub">카테고리</div>\r
  </div>\r
  <div class="kpi-card">\r
    <div class="kpi-label">재고자산 가치</div>\r
    <div class="kpi-value">₩{{ stats.asset_value | manwon }}</div>\r
    <div class="kpi-sub">현재고 × 표준단가</div>\r
  </div>\r
  <div class="kpi-card">\r
    <div class="kpi-label">신규 / 단종</div>\r
    <div class="kpi-value">{{ stats.new_count }}<span class="kpi-unit"> / </span>{{ stats.eol_count }}</div>\r
    <div class="kpi-sub">라이프사이클 변동</div>\r
  </div>\r
</div>\r
\r
{# 분류 탭 — 발주서 status 탭과 같은 패턴. 전체/각 카테고리 카운트 배지. #}\r
<div class="status-tabs">\r
  {% for c in categories %}\r
  {% set is_active = (current_category == (c.category or '')) %}\r
  <a href="/items{% if c.category %}?category={{ c.category | urlencode }}{% endif %}"\r
     class="tab {% if is_active %}is-active{% endif %}">\r
    {{ c.label }} <span class="tab-count">{{ c.n }}</span>\r
  </a>\r
  {% endfor %}\r
  <button type="button" class="filter-hint"><span class="i i-search"></span> 검색 <span class="kbd">F3</span></button>\r
</div>\r
\r
{# F3 검색 바 — 발주 목록과 같은 패턴 (텍스트 통합검색, 클라이언트 필터). #}\r
<div class="filter-row">\r
  <div class="search-box">\r
    <span class="i i-search"></span>\r
    <input type="text" placeholder="품목코드·품명·모델·규격·공급사 검색…  (ESC 닫기)">\r
  </div>\r
</div>\r
\r
{% if items %}\r
{% if items_total is defined and items | length < items_total %}\r
<p class="card-sub">앞 {{ items | length }}개만 표시 · 검색도 이 안에서만 됨 · <a href="/items?{% if current_category %}category={{ current_category | urlencode }}&{% endif %}full=1">전체 {{ items_total }}개 불러오기</a></p>\r
{% endif %}\r
<div class="list-card">\r
<table class="list-table list-auto items-table ph-cards ph-auto">\r
  <thead>\r
    <tr>\r
      <th>품목코드</th>\r
      <th>품명</th>\r
      <th>분류</th>\r
      <th>공급사</th>\r
      <th>단위</th>\r
      <th class="num">표준단가</th>\r
      <th class="num">최근 변동</th>\r
      <th>현재고</th>\r
      <th>사용</th>\r
      <th>상태</th>\r
      <th class="col-actions"></th>\r
    </tr>\r
  </thead>\r
  <tbody>\r
    {% for it in items %}\r
    {% set bal = it.balance or 0 %}\r
    <tr>\r
      <td><span class="mono">{{ it.code or '' }}</span></td>\r
      <td class="c-head">\r
        <span class="mini-mark">{{ it.name | mark }}</span>\r
        <b>{{ it.name }}</b>\r
        {% if it.spec %}<span class="muted fs-11"> {{ it.spec }}</span>{% endif %}\r
      </td>\r
      <td>\r
        {% if it.category %}\r
        <span class="role-dot-chip">\r
          <span class="role-dot role-dot-accent"></span>\r
          {{ it.category }}\r
        </span>\r
        {% else %}\r
        <span class="muted">—</span>\r
        {% endif %}\r
      </td>\r
      <td>{{ it.supplier or '' }}</td>\r
      <td class="ph-hide">{{ it.unit or '' }}</td>\r
      <td class="num">{% if it.unit_price %}₩{{ it.unit_price | comma }}{% else %}<span class="muted">—</span>{% endif %}</td>\r
      <td class="num ph-hide">\r
        {% if it.price_delta_pct is not none %}\r
          {% if it.price_delta_pct > 0 %}\r
          <span class="tone-danger fw-600">▲ {{ it.price_delta_pct }}%</span>\r
          {% elif it.price_delta_pct < 0 %}\r
          <span class="tone-success fw-600">▼ {{ it.price_delta_pct | abs }}%</span>\r
          {% else %}\r
          <span class="muted">0%</span>\r
          {% endif %}\r
        {% else %}\r
        <span class="muted">—</span>\r
        {% endif %}\r
      </td>\r
      <td>\r
        {% if bal <= 0 %}\r
        <span class="stock-dot stock-dot-low">●</span> <b>{{ bal }}</b>\r
        {% elif bal < 20 %}\r
        <span class="stock-dot stock-dot-warn">●</span> <b>{{ bal }}</b>\r
        {% else %}\r
        <span class="stock-dot stock-dot-ok">●</span> <b>{{ bal }}</b>\r
        {% endif %}\r
      </td>\r
      <td class="ph-hide">\r
        {# 이 품목이 매칭된 발주/구매 문서 수 — 없으면 '미사용' 배지 #}\r
        {% set oc = it.order_doc_count or 0 %}\r
        {% set pc = it.purchase_doc_count or 0 %}\r
        {% if oc == 0 and pc == 0 %}\r
        <span class="pill pill-neutral" style="font-size:10px" title="이 품목이 쓰인 발주·구매 문서 없음">미사용</span>\r
        {% else %}\r
        <span class="usage-badges">\r
          {% if oc > 0 %}<a href="/?status=all" class="usage-badge usage-order" title="발주서 {{ oc }}건에 사용됨">발주 {{ oc }}</a>{% endif %}\r
          {% if pc > 0 %}<a href="/purchases?status=all" class="usage-badge usage-purchase" title="구매서 {{ pc }}건에 사용됨">구매 {{ pc }}</a>{% endif %}\r
        </span>\r
        {% endif %}\r
      </td>\r
      <td>\r
        {% set st = it.status or '활성' %}\r
        <span class="pill {{ status_pill.get(st, 'pill-neutral') }}">{{ st }}</span>\r
      </td>\r
      <td class="col-actions">\r
        <a href="/items/lookup?name={{ it.name | urlencode }}" class="action-link modal-link"\r
           title="이 품목의 규격별 가격 이력">이력</a>\r
        <a href="/items/{{ it.id }}/edit" class="action-link modal-link" style="margin-left:8px">수정</a>\r
        <form method="post" action="/items/{{ it.id }}/delete"\r
              data-confirm="이 품목을 삭제할까요?" data-confirm-danger="삭제"\r
              style="display:inline; margin-left:8px">\r
          <button type="submit" class="del">삭제</button>\r
        </form>\r
      </td>\r
    </tr>\r
    {% endfor %}\r
  </tbody>\r
</table>\r
</div>\r
{% else %}\r
<p class="empty">선택한 분류에 품목이 없습니다. <a href="/items/new">새 품목을 등록하세요.</a></p>\r
{% endif %}\r
{% endblock %}\r
`,"item_form.html":`{% extends "base.html" %}\r
{% block title %}{% if item %}품목 수정{% else %}품목 등록{% endif %} · buyflow{% endblock %}\r
{% block content %}\r
<div class="page-head">\r
  <h1>{% if item %}품목 수정{% else %}품목 등록{% endif %}</h1>\r
</div>\r
\r
<form method="post" action="{% if item %}/items/{{ item.id }}{% else %}/items{% endif %}{% if embed %}?embed=1{% endif %}">\r
  <section class="card">\r
    {% if item %}\r
    <p class="note">코드: <b>{{ item.code or '(미발급)' }}</b> — 시스템이 자동 발급한 품목코드입니다.</p>\r
    {% else %}\r
    <p class="note">품목코드는 저장 시 자동으로 발급됩니다(예: <code>MT000001</code>).</p>\r
    {% endif %}\r
    <div class="grid">\r
      <label>품명 *\r
        <input type="text" name="name" required\r
               placeholder="예: LED 모듈"\r
               value="{% if item %}{{ item.name or '' }}{% endif %}">\r
      </label>\r
      <label>모델명\r
        <input type="text" name="model"\r
               placeholder="제조사 모델/품번 (예: P10-Outdoor)"\r
               value="{% if item %}{{ item.model or '' }}{% endif %}">\r
      </label>\r
      <label>규격\r
        <input type="text" name="spec"\r
               placeholder="치수·정격 등 (예: 320x160mm)"\r
               value="{% if item %}{{ item.spec or '' }}{% endif %}">\r
      </label>\r
      <label>단위\r
        <input type="text" name="unit" placeholder="EA, BOX, m 등"\r
               value="{% if item %}{{ item.unit or '' }}{% endif %}">\r
      </label>\r
      <label>단가(원)\r
        <input type="number" name="unit_price" step="any" min="0"\r
               placeholder="비워두면 자동 — 발주·구매 입력 시 최신값으로 갱신됩니다"\r
               value="{% if item %}{{ item.unit_price or '' }}{% endif %}">\r
      </label>\r
      <label>분류\r
        <input type="text" name="category" list="dl-item-category"\r
               placeholder="예: 프레임, 휠셋, 구동계"\r
               value="{% if item %}{{ item.category or '' }}{% endif %}">\r
      </label>\r
      <datalist id="dl-item-category">\r
        {% for c in categories %}{% if c.category %}<option value="{{ c.category }}">{% endif %}{% endfor %}\r
      </datalist>\r
      <label>공급사\r
        <input type="text" name="supplier" list="dl-item-supplier"\r
               placeholder="예: 케이스튜브"\r
               value="{% if item %}{{ item.supplier or '' }}{% endif %}">\r
      </label>\r
      <datalist id="dl-item-supplier">\r
        {% for v in vendors %}<option value="{{ v.name }}">{% endfor %}\r
      </datalist>\r
      <label>상태\r
        {% set cur_st = item.status if item else '활성' %}\r
        <select name="status">\r
          {% for s in ['활성', '신규', '단종 예정', '단종'] %}\r
          <option value="{{ s }}" {% if s == cur_st %}selected{% endif %}>{{ s }}</option>\r
          {% endfor %}\r
        </select>\r
      </label>\r
    </div>\r
    <label class="full">비고\r
      <input type="text" name="note"\r
             value="{% if item %}{{ item.note or '' }}{% endif %}">\r
    </label>\r
  </section>\r
  <div class="actions">\r
    <button type="submit" class="btn">저장</button>\r
    <a href="/items" class="btn ghost">취소</a>\r
  </div>\r
</form>\r
{% endblock %}\r
`,"orders_list.html":`{% extends "base.html" %}\r
{% block title %}발주서 · buyflow{% endblock %}\r
{% block content %}\r
{# effective_status → 한글 라벨 + pill 변종 매핑. 옛 active/done 호환을 위해\r
   awaiting 와 진행중·승인대기를 둘 다 키로 둠. #}\r
{# DB 의 status 값은 '승인대기/승인완료' 그대로(코드 호환), 화면 라벨만 결재 톤. #}\r
{% set es_label = order_status_label %}\r
{% set es_pill = order_status_pill %}\r
\r
<div class="list-page">\r
\r
{% set bulk_send_msg = request.query_params.get('bulk_send_msg') %}\r
{% if bulk_send_msg %}\r
<p class="msg-ok">✓ 일괄 메일 발송 · {{ bulk_send_msg }}</p>\r
{% endif %}\r
\r
<div class="page-head">\r
  <div class="title-block">\r
    <div class="crumbs">발주 · 구매<span class="crumb-sep">›</span><span>발주서</span></div>\r
    <h1>발주서</h1>\r
  </div>\r
  {# 시안: 우상단은 '새로 만들기·내보내기', 하단 바는 '선택한 것 처리' 로 역할을 나눈다. #}\r
  <div class="page-actions">\r
    {% if can(user, 'audit') %}\r
    <a href="/audit-log" class="btn ghost modal-link">활동 로그</a>\r
    {% endif %}\r
    <a href="/orders/export.xlsx?status={{ status }}" class="btn ghost"\r
       title="현재 탭의 발주서를 Excel(.xlsx)로 내려받기"><span class="i i-excel"></span> Excel 내려받기</a>\r
    <a href="/orders/new" class="btn modal-link">+ 새 발주서 <span class="kbd">F2</span></a>\r
  </div>\r
</div>\r
\r
{# BOMtree 에서 보낸 임시 발주 데이터가 localStorage 에 있으면 카드로 안내. #}\r
<div id="bom-pending-card" class="card bom-pending" hidden style="margin-bottom:12px">\r
  <div class="bom-pending-head">\r
    <span><b>BOM 에서 받은 발주 데이터</b> <span id="bom-pending-count" class="tag-count">0</span></span>\r
    <button type="button" id="bom-pending-clear" class="btn ghost sm">버리기</button>\r
  </div>\r
  <div id="bom-pending-body" class="bom-pending-body"></div>\r
</div>\r
<script src="/static/js/pages/orders-bom-pending.js?v={{ static_version() }}"><\/script>\r
\r
{# 좌상단 상태 탭 — effective_status 기준 5종 + 전체. 좌측에 통합검색 토글도 같이. #}\r
<div class="status-tabs">\r
  <a href="/?status=all"      class="tab {% if status == 'all' %}is-active{% endif %}">전체 <span class="tab-count">{{ counts.all }}</span></a>\r
  <a href="/?status=awaiting" class="tab {% if status in ('awaiting','active') %}is-active{% endif %}">결재대기 <span class="tab-count">{{ counts.awaiting }}</span></a>\r
  <a href="/?status=approved" class="tab {% if status in ('approved','done') %}is-active{% endif %}">결재완료 <span class="tab-count">{{ counts.approved }}</span></a>\r
  <a href="/?status=ready"    class="tab {% if status == 'ready' %}is-active{% endif %}">발주준비 <span class="tab-count">{{ counts.ready }}</span></a>\r
  <a href="/?status=ordered"  class="tab {% if status == 'ordered' %}is-active{% endif %}">발주완료 <span class="tab-count">{{ counts.ordered }}</span></a>\r
  <a href="/?status=partial"  class="tab {% if status == 'partial' %}is-active{% endif %}">부분입고 <span class="tab-count">{{ counts.partial }}</span></a>\r
  <a href="/?status=received" class="tab {% if status == 'received' %}is-active{% endif %}">구매서 작성 <span class="tab-count">{{ counts.received }}</span></a>\r
  <button type="button" class="filter-hint"><span class="i i-search"></span> 검색 <span class="kbd">F3</span></button>\r
</div>\r
\r
<div class="filter-row">\r
  <div class="filter-input-cell">\r
    <span class="filter-input-label">거래처</span>\r
    <span class="chip-stack" data-target="vendor"></span>\r
    <input type="text" list="dl-vendor-filter" data-filter-input="vendor" enterkeyhint="search"\r
           placeholder="입력 후 Enter">\r
  </div>\r
  <datalist id="dl-vendor-filter">\r
    {% for v in filter_choices.vendors %}<option value="{{ v }}">{% endfor %}\r
  </datalist>\r
\r
  <div class="filter-input-cell">\r
    <span class="filter-input-label">프로젝트</span>\r
    <span class="chip-stack" data-target="project"></span>\r
    <input type="text" list="dl-project-filter" data-filter-input="project" enterkeyhint="search"\r
           placeholder="입력 후 Enter">\r
  </div>\r
  <datalist id="dl-project-filter">\r
    {% for p in filter_choices.projects %}<option value="{{ p.project_name }}">{% endfor %}\r
  </datalist>\r
\r
  <div class="filter-input-cell">\r
    <span class="filter-input-label">담당자</span>\r
    <span class="chip-stack" data-target="manager"></span>\r
    <input type="text" list="dl-manager-filter" data-filter-input="manager" enterkeyhint="search"\r
           placeholder="입력 후 Enter">\r
  </div>\r
  <datalist id="dl-manager-filter">\r
    {% for m in filter_choices.managers %}<option value="{{ m }}">{% endfor %}\r
  </datalist>\r
\r
  <div class="filter-input-cell">\r
    <span class="filter-input-label">품목명</span>\r
    <span class="chip-stack" data-target="item"></span>\r
    <input type="text" list="dl-item-filter" data-filter-input="item" enterkeyhint="search"\r
           placeholder="입력 후 Enter">\r
  </div>\r
  <datalist id="dl-item-filter">\r
    {% for i in filter_choices.item_names %}<option value="{{ i }}">{% endfor %}\r
  </datalist>\r
\r
  <div class="chip-date" data-filter="date">\r
    <input type="date" class="date-from">\r
    <span class="chip-date-sep">~</span>\r
    <input type="date" class="date-to">\r
  </div>\r
\r
  <span class="sort-info" style="margin-left:auto">정렬\r
    <select class="sort-select">\r
      <option value="date-desc">발주번호 ↓</option>\r
      <option value="date-asc">발주번호 ↑</option>\r
      <option value="amount-desc">합계금액 ↓</option>\r
      <option value="amount-asc">합계금액 ↑</option>\r
      <option value="vendor-asc">거래처 가나다</option>\r
    </select>\r
  </span>\r
</div>\r
\r
{% if orders %}\r
{# 목록 검색·필터는 받은 줄 안에서만 돌아서, 일부만 받았으면 못 찾을 수 있다고 알려야 한다. #}\r
{% if orders_total is defined and orders | length < orders_total %}\r
<p class="card-sub">최근 {{ orders | length }}건만 표시 · 검색도 이 안에서만 됨 · <a data-full-list href="/?status={{ status }}&full=1">전체 {{ orders_total }}건 불러오기</a></p>\r
{% endif %}\r
<div class="list-card">\r
<table class="list-table orders-table ph-cards one-line" data-cols-key="orders-list">\r
  <thead>\r
    <tr>\r
      {# 헤더 폭 기본값 — 드래그로 변경 시 localStorage(\`colWidths:orders-list\`)\r
         에 저장되며 그 값이 다음 접속부터 우선 적용된다. localStorage 가\r
         없으면 여기 inline width 가 default. #}\r
      <th class="col-num" style="width: 50px">\r
        <label class="check-num" title="전체 선택">\r
          <input type="checkbox" class="check-all">\r
          <span class="box">✓</span>\r
        </label>\r
      </th>\r
      <th style="width: 129px">발주번호</th>\r
      <th class="ph-hide" style="width: 96px">사업자</th>\r
      <th style="width: 13%">거래처</th>\r
      <th>프로젝트</th>\r
      <th>품목</th>\r
      <th class="num col-count ph-hide" style="width: 56px">품목 수</th>\r
      <th class="num" style="width: 110px">금액</th>\r
      <th class="ph-hide" style="width: 96px">납기일</th>\r
      <th style="width: 108px">상태</th>\r
      <th class="ph-hide" style="width: 73px">담당</th>\r
      <th class="col-actions-mini ph-hide" style="width: 110px" title="발송 / 기안 / 인쇄">액션</th>\r
    </tr>\r
  </thead>\r
  <tbody>\r
    {% set approval_of = approval_viewer() %}\r
    {% for o in orders %}\r
    {% set es = o.effective_status %}\r
    <tr data-vendor="{{ o.vendors or '' }}"\r
        data-project="{{ o.project_name or '' }}"\r
        data-manager="{{ o.manager_name or '' }}"\r
        data-item="{{ o.items_concat or '' }}"\r
        data-date="{{ o.order_date or '' }}"\r
        data-amount="{{ o.grand_total or o.total_amount or 0 }}">\r
      <td class="col-num">\r
        <label class="check-num">\r
          <input type="checkbox" class="row-check"\r
                 value="{{ o.id }}" data-amount="{{ o.grand_total or o.total_amount or 0 }}">\r
          <span class="box">{{ loop.index }}</span>\r
        </label>\r
      </td>\r
      <td class="c-doc">\r
        <a href="/orders/{{ o.id }}/edit" class="row-link mono">{{ o.doc_no }}</a>\r
        {% if o.revision_count and o.revision_count > 0 %}\r
        <span class="rev-badge" title="수정 {{ o.revision_count }}회">v{{ o.revision_count }}</span>\r
        {% endif %}\r
      </td>\r
      <td class="ph-hide">{{ o.issuer or '' }}</td>\r
      <td class="c-vendor">\r
        {{ o.first_vendor or o.vendors or '' }}\r
        {% if o.first_vendor_code or o.first_vendor_category %}\r
        <span class="cell-sub">·\r
          {% if o.first_vendor_code %}<span class="mono">{{ o.first_vendor_code }}</span>{% endif %}\r
          {% if o.first_vendor_code and o.first_vendor_category %} · {% endif %}\r
          {% if o.first_vendor_category %}{{ o.first_vendor_category }}{% endif %}\r
        </span>\r
        {% endif %}\r
      </td>\r
      <td class="c-project">\r
        {{ o.project_name or '' }}\r
        {% if o.project_code %}<span class="cell-sub mono">· {{ o.project_code }}</span>{% endif %}\r
      </td>\r
      <td class="c-item">\r
        {{ o.first_item or '' }}{% if o.first_spec %} <span class="muted">[{{ o.first_spec }}]</span>{% endif %}\r
      </td>\r
      <td class="num ph-hide">{{ (o.ordered_qty or 0) | comma }}</td>\r
      <td class="num c-amount">\r
        {{ (o.grand_total or o.total_amount) | comma }}\r
      </td>\r
      <td class="inline-editable c-due" data-ph="납기 " data-field="due_date" data-order-id="{{ o.id }}"\r
          title="더블클릭으로 편집"><span class="mono">{{ o.due_date or '—' }}</span></td>\r
      <td class="col-status">\r
        <span class="pill {{ es_pill.get(es, 'pill-neutral') }}">{{ es_label.get(es, es) }}</span>\r
        {% set ap = approval_of(o) if es == 'awaiting' else none %}\r
        {% if ap and ap.next %}<div class="cell-sub" title="설정 › 결재선">{{ ap.done + 1 }}/{{ ap.of }} {{ ap.next_name }}</div>{% endif %}\r
      </td>\r
      <td class="ph-hide">{{ o.manager_name or '' }}</td>\r
      <td class="col-actions-mini ph-hide">\r
        {# 발송 · 기안 · 인쇄 3 아이콘 가로 배치. 각자 클릭 토글·이동. #}\r
        <div class="actions-mini">\r
          <a href="/orders/{{ o.id }}/send"\r
             class="act-icon modal-link {% if o.sent_at %}is-on{% endif %}"\r
             title="{% if o.sent_at %}마지막 발송: {{ o.sent_at[:16] | replace('T', ' ') }}{% else %}메일 발송 안 됨{% endif %}"><span class="i i-doc-upload"></span></a>\r
          <button type="button"\r
                  class="act-icon draft-toggle {% if o.drafted %}is-on{% endif %}"\r
                  data-id="{{ o.id }}" data-kind="orders"\r
                  title="{% if o.drafted %}기안 ✓ {{ o.drafted_by or '(미인증)' }} · {{ (o.drafted_at or '')[:16] | replace('T', ' ') }}{% else %}그룹웨어 기안 표시{% endif %}">\r
            {% if o.drafted %}✓{% else %}○{% endif %}\r
          </button>\r
          {# 인쇄 미리보기(HTML) 를 모달로 — 회계 프로그램식 인쇄 프로세스.\r
             실제 인쇄 이력은 미리보기의 [인쇄] 버튼을 눌러야 기록됨. #}\r
          <a href="/orders/{{ o.id }}/print-view"\r
             class="act-icon print-link modal-link {% if o.printed_at %}is-on{% endif %}"\r
             title="{% if o.printed_at %}인쇄됨 · {{ o.printed_by or '(미인증)' }} · {{ (o.printed_at or '')[:16] | replace('T', ' ') }}{% else %}인쇄 미리보기{% endif %}"><span class="i i-print"></span></a>\r
        </div>\r
      </td>\r
    </tr>\r
    {% endfor %}\r
  </tbody>\r
</table>\r
</div>\r
\r
<div class="action-bar">\r
  <div class="action-bar-l">\r
    <span class="kbd">⌘</span>\r
    <span><b id="selected-count">0</b>건 선택됨 · 합계 <b id="selected-sum">0</b></span>\r
    <div class="selection-dep" style="display:inline-flex; gap:6px; margin-left:10px">\r
      <button type="button" class="btn ghost" id="selection-clear">선택해제</button>\r
      <button type="button" class="btn" id="bulk-approve">✓ 일괄 결재</button>\r
      <button type="button" class="btn ghost" id="bulk-unapprove"\r
              title="잘못 결재한 발주서를 결재대기로 되돌림 — 이미 메일을 보낸 것은 안 바뀜">결재 취소</button>\r
      <button type="button" class="btn ghost" id="bulk-drafted"\r
              data-url="/orders/bulk-drafted"\r
              title="선택한 발주서들의 그룹웨어 기안 일괄 표시">✓ 기안 표시</button>\r
      <button type="button" class="btn" id="bulk-send"\r
              title="선택한 발주서들을 거래처별로 묶어 한 거래처당 한 메일로 발송">메일 일괄 발송</button>\r
      <button type="button" class="btn" id="bulk-to-purchase"\r
              title="선택한 발주서들을 합쳐 구매서 신규 폼으로 이동">→ 구매서로</button>\r
      <button type="button" class="btn ghost" id="bulk-edit"\r
              title="선택한 발주서들의 담당자·프로젝트·거래처 등을 한 번에 변경">일괄 수정</button>\r
      <button type="button" class="btn ghost" id="bulk-delete" data-kind="orders">선택 삭제</button>\r
    </div>\r
  </div>\r
</div>\r
\r
<script src="/static/js/pages/orders-list.js?v={{ static_version() }}"><\/script>\r
{% else %}\r
<div class="empty-state">\r
  <span class="empty-icon i i-doc-check"></span>\r
  <h3>{% if status == 'all' %}아직 발주서가 없습니다{% else %}이 상태의 발주서가 없습니다{% endif %}</h3>\r
  <p>\r
    {% if status == 'all' %}\r
      새 발주서를 입력하거나, 엑셀을 가져와서 시작하세요.\r
    {% else %}\r
      <a href="/?status=all">전체 탭</a>에서 다른 상태의 발주서를 볼 수 있습니다.\r
    {% endif %}\r
  </p>\r
  {% if status == 'all' %}\r
  <div class="empty-actions">\r
    <a href="/orders/new" class="btn modal-link">+ 첫 발주서 입력 <span class="kbd">F2</span></a>\r
    <a href="/settings#data" class="btn ghost">엑셀 가져오기</a>\r
  </div>\r
  {% endif %}\r
</div>\r
{% endif %}\r
\r
</div>{# /.list-page #}\r
{% endblock %}\r
`,"order_detail.html":`{% extends "base.html" %}\r
{% block title %}발주서 {{ order.header.doc_no }} · buyflow{% endblock %}\r
{% block content %}\r
{% set total = order.lines | sum(attribute='amount') %}\r
{% set vat_mode = order.header.vat_mode or 'exclusive' %}\r
{% if vat_mode == 'inclusive' %}\r
  {% set grand = total | int %}\r
  {% set supply = (total / 1.1) | round(0) | int %}\r
  {% set vat = grand - supply %}\r
{% else %}\r
  {% set supply = total | int %}\r
  {% set vat = (total * 0.1) | round(0) | int %}\r
  {% set grand = supply + vat %}\r
{% endif %}\r
<div class="page-head">\r
  <h1>발주서 {{ order.header.doc_no }}</h1>\r
  <div class="actions">\r
    {# 시안 2a (2026-12-11): 빨간 버튼은 '수정' 하나, 나머지는 흰 버튼, 삭제는 오른쪽 끝에 떨어뜨린 흰 바탕 빨간 글씨 #}\r
    <a href="/orders/{{ order.header.id }}/edit" class="btn">수정</a>\r
    {# 인쇄 미리보기(서식 반영) — PDF 파일은 미리보기의 [인쇄] → 'PDF로 저장'. #}\r
    <a href="/orders/{{ order.header.id }}/print-view" class="btn ghost ph-keep modal-link"\r
       title="인쇄 미리보기 — 인쇄·PDF 저장·서식 편집">\r
      인쇄\r
    </a>\r
    <a href="/purchases/new?from_order={{ order.header.id }}" class="btn ghost"\r
       onclick="if (window.top !== window) { window.top.location = this.href; return false; }">\r
      구매서 만들기\r
    </a>\r
    <a href="/inbound/new?from_order={{ order.header.id }}" class="btn ghost"\r
       onclick="if (window.top !== window) { window.top.location = this.href; return false; }">\r
      입고 만들기\r
    </a>\r
    <form method="post" action="/orders/{{ order.header.id }}/delete" class="act-far"\r
          data-confirm="이 발주서를 삭제할까요? 지운 뒤에도 ‘지운 전표’ 화면에서 되살릴 수 있습니다." data-confirm-danger="삭제"\r
          style="display:inline">\r
      <button type="submit" class="btn danger-ghost">삭제</button>\r
    </form>\r
  </div>\r
</div>\r
\r
{# 프로세스 스텝퍼 — 6+1 단계. 의존성 강제 X, 각 단계 독립.\r
   견적은 클릭으로 토글, 나머지는 데이터로 자동 추론. #}\r
{% if process and process.steps %}\r
<section class="card process-stepper-card">\r
  <div class="process-stepper">\r
    {% for s in process.steps %}\r
    {% set cls = 'is-done' if s.done else ('is-partial' if s.partial else '') %}\r
    {% if s.bonus %}{% set cls = cls + ' is-bonus' %}{% endif %}\r
    {% if s.manual %}\r
    <button type="button" class="step {{ cls }}"\r
            data-id="{{ order.header.id }}" data-step="{{ s.key }}"\r
            title="{{ s.label }} — 클릭하면 {{ '해제' if s.done else '표시' }}{% if s.at %} ({{ s.at[:16] | replace('T', ' ') }}){% endif %}">\r
      <span class="step-icon">{% if s.done %}✓{% else %}○{% endif %}</span>\r
      <span class="step-label">{{ s.label }}</span>\r
      {% if s.at %}<span class="step-at mono">{{ s.at[:10] }}</span>{% endif %}\r
    </button>\r
    {% else %}\r
    <div class="step {{ cls }}"\r
         title="{{ s.label }}{% if s.at %} · {{ s.at[:16] | replace('T', ' ') }}{% endif %}{% if s.pct is defined and s.partial %} · {{ s.pct }}%{% endif %}">\r
      <span class="step-icon">\r
        {% if s.done %}✓{% elif s.partial %}◐{% else %}○{% endif %}\r
      </span>\r
      <span class="step-label">{{ s.label }}</span>\r
      {% if s.partial and s.pct is defined %}\r
      <span class="step-at mono">{{ s.pct }}%</span>\r
      {% elif s.at %}\r
      <span class="step-at mono">{{ s.at[:10] }}</span>\r
      {% endif %}\r
    </div>\r
    {% endif %}\r
    {% if not loop.last %}<span class="step-sep">›</span>{% endif %}\r
    {% endfor %}\r
  </div>\r
</section>\r
<script>\r
  // 견적 단계 토글 — 클릭 즉시 서버에 POST, 응답 받아 UI 갱신.\r
  document.querySelectorAll('.process-stepper .step[data-step="quoted"]').forEach((btn) => {\r
    btn.addEventListener('click', async () => {\r
      btn.disabled = true;\r
      try {\r
        const r = await fetch(\`/orders/\${btn.dataset.id}/quoted/toggle\`, { method: 'POST' });\r
        if (!r.ok) throw new Error('HTTP ' + r.status);\r
        const isOn = (await r.text()).trim() === '1';\r
        btn.classList.toggle('is-done', isOn);\r
        btn.querySelector('.step-icon').textContent = isOn ? '✓' : '○';\r
      } catch (e) {\r
        notify('견적 토글 실패: ' + e);\r
      } finally {\r
        btn.disabled = false;\r
      }\r
    });\r
  });\r
<\/script>\r
{% endif %}\r
\r
<section class="card">\r
  <h2>발주 정보</h2>\r
  {% set vendors = order.lines | map(attribute='vendor_name') | select | unique | list %}\r
  <div class="kv-table">\r
    <div class="k">발주번호</div><div class="v mono">{{ order.header.doc_no or '-' }}{{ order.header.order_date | date_note(order.header.doc_no) }}</div>\r
    <div class="k">납기일자</div><div class="v mono">{{ order.header.due_date or '-' }}</div>\r
    <div class="k">프로젝트</div><div class="v">{% if order.header.project_code %}<a href="/projects/{{ order.header.project_code }}" class="mono">{{ order.header.project_code }}</a> {% endif %}{{ order.header.project_name or ('-' if not order.header.project_code else '') }}</div>\r
    <div class="k">담당자</div><div class="v">{{ order.header.manager_name or '-' }}</div>\r
    <div class="k">거래처</div><div class="v">{{ vendors | join(', ') or '-' }}</div>\r
    <div class="k">부가세</div><div class="v">{% if vat_mode == 'inclusive' %}포함 (합계 금액으로 입력){% else %}별도 (공급가액으로 입력){% endif %}</div>\r
    {% if order.header.note %}<div class="k">비고</div><div class="v wide">{{ order.header.note }}</div>{% endif %}\r
  </div>\r
</section>\r
\r
<section class="card">\r
  <h2>품목</h2>\r
  {% if order.lines %}\r
  <table class="ph-cards ph-auto">\r
    <thead>\r
      <tr>\r
        <th>거래처</th>\r
        <th>품목명</th>\r
        <th>규격</th>\r
        <th class="num">수량</th>\r
        <th>입고 진행</th>\r
        <th class="num">단가</th>\r
        <th class="num">금액</th>\r
        <th class="num">VAT</th>\r
        <th>비고</th>\r
      </tr>\r
    </thead>\r
    <tbody>\r
      {% for ln in order.lines %}\r
      {% set info = inbound_summary.get(ln.id, {}) %}\r
      <tr>\r
        <td>{{ ln.vendor_name or '' }}</td>\r
        <td class="c-head">{{ ln.item_name or '' }}</td>\r
        <td>{{ ln.spec or '' }}</td>\r
        <td class="num">{{ ln.qty | comma }}</td>\r
        <td>\r
          {% if info.fully_received %}\r
            <span class="inspect-badge inspect-pass">완료 {{ info.inbound | comma }}</span>\r
          {% elif info.inbound %}\r
            <span class="inspect-badge inspect-return">\r
              {{ info.inbound | comma }} / {{ info.ordered | comma }} (잔 {{ info.remaining | comma }})\r
            </span>\r
          {% else %}\r
            <span class="line-hint">미입고</span>\r
          {% endif %}\r
        </td>\r
        <td class="num">{{ ln.unit_price | comma }}</td>\r
        <td class="num">{{ ln.amount | comma }}</td>\r
        <td class="num">{{ (ln.vat_amount or 0) | comma }}</td>\r
        <td>{{ ln.note or '' }}</td>\r
      </tr>\r
      {% endfor %}\r
    </tbody>\r
    <tfoot>\r
      <tr>\r
        <td colspan="6" class="num"><b>{% if vat_mode == 'inclusive' %}VAT 포함 합{% else %}공급가 합{% endif %}</b></td>\r
        <td class="num"><b>{{ total | comma }}</b></td>\r
        <td class="num"><b>{{ vat | comma }}</b></td>\r
        <td></td>\r
      </tr>\r
      <tr class="doc-grand-row">\r
        <td colspan="6" class="num">총합계</td>\r
        <td colspan="3" class="num"><b class="doc-grand">{{ grand | comma }}</b></td>\r
      </tr>\r
    </tfoot>\r
  </table>\r
  {# 폰은 표가 카드로 바뀌며 tfoot 이 숨으므로 합계 한 줄을 따로 #}\r
  <div class="doc-grand-ph">공급가액 {{ supply | comma }} · 부가세 {{ vat | comma }}<span>총합계 <b class="doc-grand">{{ grand | comma }}</b></span></div>\r
  {% else %}\r
  <p class="empty">품목이 없습니다.</p>\r
  {% endif %}\r
</section>\r
\r
{# 진행 이력 — 메일·업무 정리 도구가 남긴 업무·통화 사실 (doc_events.py). 비고·메모와 별개, 추가만 됨 #}\r
{% if events %}\r
<section class="card">\r
  <h2>진행 이력</h2>\r
  <table class="ph-cards ph-auto">\r
    <thead><tr><th>일시</th><th>구분</th><th>내용</th><th>업무</th></tr></thead>\r
    <tbody>\r
      {% for e in events %}\r
      <tr>\r
        <td style="white-space:nowrap">{{ e.occurred_at }}</td>\r
        <td style="white-space:nowrap">{{ e.label }}</td>\r
        <td>{{ e.summary }}</td>\r
        <td style="white-space:nowrap">{% if e.task_no %}#{{ e.task_no }}{% endif %}</td>\r
      </tr>\r
      {% endfor %}\r
    </tbody>\r
  </table>\r
</section>\r
{% endif %}\r
\r
<a href="/" class="btn ghost">목록으로</a>\r
{% endblock %}\r
`,"order_form.html":`{% extends "base.html" %}\r
{% block title %}{% if order %}발주서 수정{% else %}발주서 입력{% endif %} · buyflow{% endblock %}\r
{% block content %}\r
<div class="form-head">\r
  <div class="form-head-left">\r
    <div class="crumbs">발주 관리<span class="crumb-sep">·</span>{% if order %}수정{% else %}새 발주서{% endif %}</div>\r
    <h1 class="form-h1">\r
      {% if order %}발주서 수정{% else %}새 발주서 작성{% endif %}\r
      {% if order and order.header.doc_no %}\r
      <span class="form-id-chip mono">{{ order.header.doc_no }}</span>\r
      {% endif %}\r
      <span class="pill pill-warning form-status-chip">{% if order %}수정중{% else %}작성중{% endif %}</span>\r
    </h1>\r
  </div>\r
</div>\r
\r
{% if order %}\r
{% set order_supply = order.lines | sum(attribute='amount') %}\r
{% set order_vat = order.lines | sum(attribute='vat_amount') %}\r
<div class="order-form-summary" aria-label="발주 요약">\r
  <div><span>발주번호</span><b class="mono">{{ order.header.doc_no or '-' }}</b></div>\r
  <div><span>상태</span><b class="pill pill-warning">수정 중</b></div>\r
  <div><span>품목</span><b>{{ order.lines | length }}건</b></div>\r
  <div class="summary-money"><span>총액</span><b class="mono">{{ (order_supply + order_vat) | comma }}원</b></div>\r
</div>\r
{% endif %}\r
\r
<form method="post" data-no-enter-submit class="form-compact"\r
      {% if not order %}data-draft-key="orders-new"{% endif %}\r
      action="{% if order %}/orders/{{ order.header.id }}{% if embed %}?embed=1{% endif %}{% else %}/orders{% if embed %}?embed=1{% endif %}{% endif %}">\r
  <section class="card">\r
    <div class="section-head">\r
      <h2>발주 정보 <span class="info-tip" title="거래처는 품목 표에서 라인별로 지정합니다.">?</span></h2>\r
    </div>\r
    {# 회계 프로그램식 헤더 — 라벨 왼쪽 고정폭 + 입력 오른쪽, 2열 정렬.\r
       세로 기준선이 생겨 필드가 많아도 한눈에 들어온다. #}\r
    <div class="form-rows">\r
      <label class="fr">\r
        <span class="t">발주일자</span>\r
        <input type="date" name="order_date" required\r
               value="{% if order %}{{ order.header.order_date or '' }}{% else %}{{ today }}{% endif %}">\r
      </label>\r
      <label class="fr">\r
        <span class="t">프로젝트</span>\r
        <input type="text" name="project_code" id="project_code" class="pair-code"\r
               list="dl-project-code" autocomplete="off"\r
               placeholder="코드 (자동)"\r
               value="{% if order %}{{ order.header.project_code or '' }}{% endif %}">\r
        <input type="text" name="project_name" id="project_name"\r
               list="dl-project-name" autocomplete="off" placeholder="프로젝트명"\r
               value="{% if order %}{{ order.header.project_name or '' }}{% endif %}">\r
      </label>\r
      <label class="fr">\r
        <span class="t">담당자</span>\r
        {# 신규 폼이면 로그인 사용자의 연결 담당자를 디폴트로 채운다. #}\r
        {% set default_mgr = (request.state.user.manager_name if request and request.state and request.state.user and request.state.user.manager_name is defined else '') or '' %}\r
        <input type="text" name="manager_name" list="dl-manager" autocomplete="off"\r
               value="{% if order %}{{ order.header.manager_name or '' }}{% else %}{{ default_mgr }}{% endif %}">\r
      </label>\r
      <label class="fr">\r
        <span class="t">발주번호</span>\r
        <input type="text" name="doc_no" placeholder="비우면 자동 배정 (예: BF-2026/05/22-01)"\r
               value="{% if order %}{{ order.header.doc_no or '' }}{% endif %}">\r
      </label>\r
      <label class="fr">\r
        <span class="t">납기일자</span>\r
        <input type="date" name="due_date"\r
               value="{% if order %}{{ order.header.due_date or '' }}{% else %}{{ today }}{% endif %}">\r
      </label>\r
      <label class="fr">\r
        <span class="t">입고 장소</span>\r
        <input type="text" name="location" list="dl-location" autocomplete="off"\r
               placeholder="예: 본사창고 / 1공장"\r
               value="{% if order %}{{ order.header.location or '' }}{% endif %}">\r
      </label>\r
      <label class="fr">\r
        <span class="t">단가 방식</span>\r
        <select name="vat_mode" id="vat_mode">\r
          {% set mode = order.header.vat_mode if order else default_vat_mode() %}\r
          <option value="exclusive" {% if mode != 'inclusive' %}selected{% endif %}>VAT 별도(공급가액)</option>\r
          <option value="inclusive" {% if mode == 'inclusive' %}selected{% endif %}>VAT 포함(총액)</option>\r
        </select>\r
      </label>\r
      <label class="fr">\r
        <span class="t">보내는 사업자</span>\r
        {% set cur_issuer = order.header.issuer if order else '' %}\r
        <select name="issuer">\r
          <option value="">— 선택 안 함 —</option>\r
          {% for s in issuers %}\r
          <option value="{{ s.name }}" {% if s.name == cur_issuer %}selected{% endif %}>\r
            {{ s.name }}{% if s.business_no %} ({{ s.business_no }}){% endif %}\r
          </option>\r
          {% endfor %}\r
        </select>\r
      </label>\r
      <label class="fr full">\r
        <span class="t">비고</span>\r
        <input type="text" name="note"\r
               value="{% if order %}{{ order.header.note or '' }}{% endif %}">\r
      </label>\r
    </div>\r
  </section>\r
\r
  <section class="card">\r
    <div class="section-head">\r
      <h2>발주 품목 <span class="info-tip" title="행 hover 시 입력 칸이 나타납니다. 단위 단가 입력 후 금액·VAT 자동 계산. 행을 2개 이상 체크하면 일괄 적용 바가 나타납니다.">?</span></h2>\r
    </div>\r
\r
    {# 선택된 행에 일괄로 같은 값을 적용한다. 빈 칸은 무시. #}\r
    <div class="bulk-apply" id="bulk-apply">\r
      <span class="bulk-label">선택 행에 일괄 적용 →</span>\r
      <input type="text" data-target="line_vendor" placeholder="거래처">\r
      <input type="text" data-target="line_item"   placeholder="품목명">\r
      <input type="text" data-target="line_model"  placeholder="모델명">\r
      <input type="text" data-target="line_spec"   placeholder="규격">\r
      <input type="number" step="any" data-target="line_qty" placeholder="수량" class="num">\r
      <input type="number" step="any" data-target="line_unit_price" placeholder="단가" class="num">\r
      <button type="button" id="bulk-apply-btn" class="btn">적용</button>\r
    </div>\r
\r
    <table id="lines" class="lines-table" data-cols-key="order-lines">\r
      <thead>\r
        <tr>\r
          <th class="col-line-num">\r
            <label class="check-num" title="전체 선택">\r
              <input type="checkbox" class="check-all-lines">\r
              <span class="box">✓</span>\r
            </label>\r
          </th>\r
          <th>거래처</th>\r
          <th>품목명</th>\r
          <th>모델명</th>\r
          <th>규격</th>\r
          <th class="num">수량</th>\r
          <th class="num">단가</th>\r
          <th class="num">금액</th>\r
          <th class="num" title="자동 계산 (헤더 VAT 모드 기반)">VAT</th>\r
          <th>비고</th>\r
          <th></th>\r
        </tr>\r
      </thead>\r
      <tbody id="lines-body">\r
        {% if order %}\r
        {% for ln in order.lines %}\r
        <tr>\r
          <td class="col-line-num">\r
            <label class="check-num">\r
              <input type="checkbox" class="line-check">\r
              <span class="box">{{ loop.index }}</span>\r
            </label>\r
          </td>\r
          <td><input type="text" name="line_vendor" list="dl-vendor" autocomplete="off" value="{{ ln.vendor_name or '' }}"></td>\r
          <td>\r
            <input type="text" name="line_item" list="dl-item" autocomplete="off" value="{{ ln.item_name or '' }}">\r
          </td>\r
          <td><input type="text" name="line_model" value="{{ ln.model or '' }}"></td>\r
          <td><input type="text" name="line_spec" value="{{ ln.spec or '' }}"></td>\r
          <td><input type="number" name="line_qty" step="any" class="num qty" value="{{ ln.qty }}"></td>\r
          <td>\r
            <input type="number" name="line_unit_price" step="any" class="num price" value="{{ ln.unit_price }}">\r
            <div class="price-hint"></div>\r
          </td>\r
          <td class="num amount">{{ ln.amount | comma }}</td>\r
          <td class="num vat-cell">{{ ln.vat_amount | comma if ln.vat_amount is defined else 0 }}</td>\r
          <td><input type="text" name="line_note" value="{{ ln.note or '' }}"></td>\r
          <td><button type="button" class="del" title="줄 삭제">✕</button></td>\r
        </tr>\r
        {% endfor %}\r
        {% endif %}\r
      </tbody>\r
      <tfoot>\r
        <tr class="lines-total-row">\r
          <td class="col-line-num"></td>\r
          <td colspan="4" class="lt-label">합계</td>\r
          <td class="num" id="ft-qty">0</td>\r
          <td class="num"></td>\r
          <td class="num" id="ft-supply">0</td>\r
          <td class="num" id="ft-vat">0</td>\r
          <td class="lt-grand"><b id="ft-grand">0</b></td>\r
          <td></td>\r
        </tr>\r
      </tfoot>\r
    </table>\r
    <button type="button" id="add-line" class="btn ghost">+ 품목 줄 추가</button>\r
\r
    {# 견적서·거래명세서 → 품목 줄 초안. 먼저 규칙(doc_rules.py), 스캔본·사진은 AI 판독이 켜져 있을 때만(doc_llm.py, .env). #}\r
    <details class="paste-order">\r
      <summary>견적서 PDF 읽기 <span class="aux-hint">업체가 보낸 견적서 · 거래명세서</span></summary>\r
      <div class="paste-order-act">\r
        <input type="file" id="read-doc-file" accept=".pdf,.jpg,.jpeg,.png">\r
        <button type="button" id="read-doc-apply" class="btn">품목으로 채우기</button>\r
        <span id="read-doc-msg" class="aux-hint"></span>\r
      </div>\r
    </details>\r
\r
    {# 여러 개를 한 번에 산 주문을 "X 외 n건" 한 줄로 뭉치지 않게 — 주문 상세를 통째로 붙여 넣으면 품목 줄로 나눈다. #}\r
    <details class="paste-order">\r
      <summary>쇼핑몰 주문 붙여넣기 <span class="aux-hint">네이버페이 주문 상세 · 쿠팡 거래명세서 (PC)</span></summary>\r
      <textarea id="paste-order-text" rows="4"\r
                placeholder="네이버페이 주문 상세 또는 쿠팡 거래명세서 창에서 Ctrl+A → Ctrl+C 한 뒤 여기에 Ctrl+V"></textarea>\r
      <div class="paste-order-act">\r
        <button type="button" id="paste-order-apply" class="btn">품목으로 나누기</button>\r
        <span id="paste-order-msg" class="aux-hint"></span>\r
      </div>\r
    </details>\r
  </section>\r
\r
  {# 합계 + 액션을 하단 sticky bar 로 통합. 좌측은 공급가/VAT/총합계, 우측은 저장/취소. #}\r
  {% if order %}\r
  {# 메모·첨부 — 수정 모드에서만. 산만해 보여 평소엔 접어 둔다. #}\r
  <details class="order-aux-details">\r
    <summary>메모 · 첨부파일 <span class="aux-hint">클릭해서 펼치기</span></summary>\r
  <section class="card comments-card" data-comments-kind="order" data-comments-ref="{{ order.header.id }}">\r
    <div class="section-head">\r
      <h2>메모 <span class="info-tip" title="인수인계·외부 메모. 누가 언제 적었는지 자동 기록.">?</span></h2>\r
    </div>\r
    <div class="comment-list" id="comment-list"><div class="empty">불러오는 중…</div></div>\r
    <div class="comment-form" id="comment-form">\r
      <textarea id="comment-body" placeholder="새 메모 (Ctrl+Enter 로 저장)" rows="2"></textarea>\r
      <button type="button" id="comment-submit" class="btn">메모 추가</button>\r
    </div>\r
  </section>\r
\r
  {# 파일 첨부 — 견적서·계약서·이미지. 최대 20MB. #}\r
  <section class="card attachments-card" data-attach-kind="order" data-attach-ref="{{ order.header.id }}">\r
    <div class="section-head">\r
      <h2>첨부 파일 <span class="info-tip" title="견적서·계약서·이미지 등. 클릭으로 다운로드.">?</span></h2>\r
    </div>\r
    <div class="attach-list" id="attach-list"><div class="empty">불러오는 중…</div></div>\r
    <div class="attach-uploader">\r
      <input type="file" id="attach-file" multiple>\r
      <button type="button" id="attach-submit" class="btn">업로드</button>\r
    </div>\r
  </section>\r
  </details>\r
  {% endif %}\r
\r
  <div class="form-foot-bar" id="vat-summary">\r
    <div class="foot-totals">\r
      <div class="foot-total-item"><span>공급가액</span><b id="sum-supply" class="mono">0</b></div>\r
      <div class="foot-total-item"><span>부가세 (10%)</span><b id="sum-vat" class="mono">0</b></div>\r
      <div class="foot-total-item foot-grand"><span>총 합계</span><b id="sum-total" class="mono">0</b></div>\r
    </div>\r
    <div class="foot-actions">\r
      <a href="{% if order %}/orders/{{ order.header.id }}{% if embed %}?embed=1{% endif %}{% else %}/{% if embed %}?embed=1{% endif %}{% endif %}" class="btn ghost cancel-link">취소</a>\r
      <button type="submit" class="btn">{% if order %}저장{% else %}발주서 생성{% endif %}</button>\r
    </div>\r
  </div>\r
</form>\r
\r
{# 자동완성 후보. 프로젝트 코드 datalist는 옆에 이름을 함께 보여준다. #}\r
<datalist id="dl-project-code">\r
  {% for p in projects %}<option value="{{ p.code }}">{{ p.name }}</option>{% endfor %}\r
</datalist>\r
<datalist id="dl-project-name">\r
  {% for p in projects %}<option value="{{ p.name }}">{% endfor %}\r
</datalist>\r
<datalist id="dl-manager">\r
  {% for v in suggest.manager %}<option value="{{ v }}">{% endfor %}\r
</datalist>\r
<datalist id="dl-location">\r
  {% for v in suggest.location %}<option value="{{ v }}">{% endfor %}\r
</datalist>\r
<datalist id="dl-vendor">\r
  {% for v in suggest.vendor %}<option value="{{ v }}">{% endfor %}\r
</datalist>\r
<datalist id="dl-item">\r
  {# 마스터에 규격이 등록돼 있으면 옵션 옆에 [규격]을 함께 보여 준다(브라우저가 옵션 라벨로 표시). #}\r
  {% for v in suggest.item %}\r
  {% set spec = suggest.item_specs.get(v) %}\r
  <option value="{{ v }}">{% if spec %}[{{ spec }}]{% endif %}</option>\r
  {% endfor %}\r
</datalist>\r
\r
<template id="line-template">\r
  <tr>\r
    <td class="col-line-num">\r
      <label class="check-num">\r
        <input type="checkbox" class="line-check">\r
        <span class="box"></span>\r
      </label>\r
    </td>\r
    <td><input type="text" name="line_vendor" list="dl-vendor" autocomplete="off"></td>\r
    <td><input type="text" name="line_item" list="dl-item" autocomplete="off"></td>\r
    <td><input type="text" name="line_model"></td>\r
    <td><input type="text" name="line_spec"></td>\r
    <td><input type="number" name="line_qty" step="any" class="num qty"></td>\r
    <td>\r
      <input type="number" name="line_unit_price" step="any" class="num price">\r
      <div class="price-hint"></div>\r
    </td>\r
    <td class="num amount">0</td>\r
    <td class="num vat-cell">0</td>\r
    <td><input type="text" name="line_note"></td>\r
    <td><button type="button" class="del" title="줄 삭제">✕</button></td>\r
  </tr>\r
</template>\r
\r
  <script type="application/json" id="order-form-boot">{{ {\r
    "itemDetails": suggest.item_details,\r
    "projects": projects,\r
    "isNew": (false if order else true),\r
    "isEmbed": (true if embed else false)\r
  } | tojson }}<\/script>\r
  <script src="/static/js/pages/_doc-form.js?v={{ static_version() }}"><\/script>\r
<script src="/static/js/pages/paste-order.js?v={{ static_version() }}"><\/script>\r
<script src="/static/js/pages/order-form.js?v={{ static_version() }}"><\/script>\r
{% endblock %}\r
`,"plans_list.html":`{% extends "base.html" %}\r
{% block title %}발주계획 · buyflow{% endblock %}\r
{% block content %}\r
<div class="list-page">\r
\r
<div class="page-head">\r
  <div class="title-block">\r
    <div class="crumbs">발주 · 구매<span class="crumb-sep">›</span><span>발주계획</span></div>\r
    <h1>발주계획\r
      <span class="info-tip" title="사업 시작 때 무엇을 어디서 살지 정리하는 목록. 품목마다 예전 거래처·단가, 견적 요청/받음, 받은 견적서 파일, 이미 나간 발주를 한 줄에 보여 줍니다.">?</span>\r
    </h1>\r
  </div>\r
</div>\r
\r
<section class="card">\r
  <div class="section-head"><h2>계획 시작 / 열기</h2></div>\r
  <form onsubmit="event.preventDefault(); const c=this.code.value.split(' ')[0]; if (c) location.href='/plans/'+encodeURIComponent(c);"\r
        class="inline-form" style="display:flex; gap:8px; align-items:center">\r
    <input type="text" name="code" list="dl-proj" placeholder="프로젝트 코드 또는 이름" autocomplete="off" style="width:420px">\r
    <button type="submit" class="btn">열기</button>\r
  </form>\r
</section>\r
\r
<section class="card">\r
  <div class="section-head"><h2>{{ '전체 계획' if show_done else '진행 중인 계획' }} {{ rows | length }}건</h2>\r
    {% if show_done %}<a href="/plans" class="btn">완료된 사업 숨기기</a>\r
    {% elif hidden_done %}<a href="/plans?done=1" class="btn">완료된 사업 {{ hidden_done }}건 보기</a>{% endif %}\r
  </div>\r
  {% if rows %}\r
  {# 폰: 사업명 / 코드 · 최근 수정 / 끝남 · 입고 대기 · 진행 · 정할 것 세 줄 카드 (29-phone.css) #}\r
  <table class="list-table no-resize ph-cards plans-cards">\r
    <thead><tr>\r
      <th>코드</th><th style="text-align:left">사업</th>\r
      <th class="num" style="width:96px" title="입고·재고 사용으로 끝난 줄 / 전체 물량 줄">끝남</th>\r
      <th class="num" style="width:96px" title="발주는 나갔고 물건을 기다리는 줄">입고 대기</th>\r
      <th class="num" style="width:96px" title="견적 요청·견적 받음·구두발주처럼 진행 중인 줄">견적·발주 중</th>\r
      <th class="num" style="width:96px" title="업체가 안 정해졌거나 내가 확인·결정할 줄">정할 것</th><th>최근 수정</th>\r
    </tr></thead>\r
    <tbody>\r
    {% for r in rows %}\r
      <tr data-href="/plans/{{ r.code }}" onclick="location.href=this.dataset.href" style="cursor:pointer">\r
        <td class="mono c-code">{{ r.code }}</td>\r
        <td class="c-name" style="text-align:left"><b>{{ (r.name or '') | replace('2026년 ', '') }}</b>{% if r.client %} <span class="cell-sub">{{ r.client }}</span>{% endif %}</td>\r
        <td class="num mono c-done" data-ph="끝남">{% if r.done == r.total %}<span class="pill pill-success">{{ r.done }}/{{ r.total }}</span>{% else %}{{ r.done }}/{{ r.total }}{% endif %}</td>\r
        <td class="num mono c-arrive" data-ph="대기">{{ r.arrive or '' }}</td>\r
        <td class="num mono c-doing" data-ph="진행">{{ r.doing or '' }}</td>\r
        <td class="num mono c-decide" data-ph="정할 것">{% if r.decide %}<span class="pill pill-danger">{{ r.decide }}</span>{% endif %}</td>\r
        <td class="cell-sub c-date">{{ (r.updated_at or '')[:10] }}</td>\r
      </tr>\r
    {% endfor %}\r
    </tbody>\r
  </table>\r
  {% else %}\r
  <div class="empty-state">\r
    <span class="empty-icon i i-box"></span>\r
    <h3>아직 계획이 없습니다</h3>\r
    <p>위에서 프로젝트를 골라 열고, 내역서 붙여넣기나 과거 사업 복사로 품목을 넣으세요.</p>\r
  </div>\r
  {% endif %}\r
</section>\r
\r
</div>\r
<datalist id="dl-proj">\r
  {% for p in projects %}<option value="{{ p.code }} {{ p.name or '' }}"></option>{% endfor %}\r
</datalist>\r
{% endblock %}\r
`,"plan_detail.html":`{% extends "base.html" %}\r
{% block title %}발주계획 {{ project.code }} · buyflow{% endblock %}\r
{% block content %}\r
<div class="list-page">\r
\r
<div class="page-head">\r
  <div class="title-block">\r
    <div class="crumbs">발주 · 구매<span class="crumb-sep">›</span><a href="/plans">발주계획</a><span class="crumb-sep">›</span><span>{{ project.code }}</span></div>\r
    <h1>{{ project.name or project.code }} <span class="cell-sub mono">{{ project.code }}</span></h1>\r
    <div class="card-sub">품목 {{ lines | length }}줄 ·\r
      견적 요청 {{ lines | selectattr('state', 'equalto', '견적요청') | list | length }} ·\r
      받음 {{ lines | selectattr('state', 'in', ['견적받음', '확정']) | list | length }} ·\r
      발주 {{ lines | selectattr('state', 'equalto', '발주') | list | length }} ·\r
      입고 {{ lines | selectattr('state', 'equalto', '입고') | list | length }} ·\r
      남은 것 {{ lines | rejectattr('state', 'in', ['발주', '입고', '재고 사용']) | list | length }}</div>\r
    <div class="plan-meta">\r
      <span class="plan-chip"><span class="k">견적서 폴더</span><span class="v" title="{{ folder }}">{% if folder %}{{ folder }}{% else %}없음{% endif %}</span><a href="#" id="folder-edit">{{ '바꾸기' if folder_saved else '고르기' }}</a></span>\r
      {% if not folder_saved %}<span class="cell-sub">{% if folder %}이름으로 추정 — 맞으면 저장{% else %}못 찾음 — 골라서 저장{% endif %}</span>{% endif %}\r
      {% if files %}<details class="plan-files"><summary>견적서 {{ files | length }}개</summary>\r
        <ul>{% for f in files %}<li><a href="/plans/file?rel={{ f.rel | urlencode }}" target="_blank">{{ f.name }}</a></li>{% endfor %}</ul></details>{% endif %}\r
      {% if photo_count %}<a class="cell-sub" href="/plans/{{ project.code }}/photos">사진 {{ photo_count }}장 보기</a>{% endif %}\r
    </div>\r
    <form method="post" action="/plans/{{ project.code }}/folder" class="plan-folder" {% if folder_saved %}hidden{% endif %}>\r
      <span class="plan-zprefix">사업 폴더</span>\r
      <input type="text" name="folder" list="dl-zf" value="{{ folder }}" autocomplete="off">\r
      <button type="submit" class="btn ghost">저장</button>\r
    </form>\r
  </div>\r
  <div class="page-actions">\r
    <a class="btn ghost" href="/plans/{{ project.code }}/rfq">견적요청 메일 초안</a>\r
    <form method="post" action="/plans/{{ project.code }}/orders"\r
          data-confirm="견적 확정 줄을 거래처별 발주서(승인대기)로 만듭니다. 이미 발주된 수량은 뺍니다.">\r
      <button type="submit" class="btn">확정 줄로 발주서 만들기</button>\r
    </form>\r
  </div>\r
</div>\r
{% if msg %}<p class="card-sub" style="margin:0 0 12px">{{ msg }}{% if msg.startswith('발주서') %} — <a href="/">발주서 목록</a>에서 확인{% endif %}</p>{% endif %}\r
\r
{# 시안 1c (Claude Design '발주계획 상세', 2026-12-11): 표 중심 — 넣는 방법은 표 위 도구 막대, 누른 것만 표 바로 위에 펼침.\r
   앞 시안(라벨-좌측 4줄)은 "칸도 제각각이고 모양 자체가 안 맞다"로 버림 #}\r
<section class="card">\r
  <div class="plan-tb">\r
    <div class="plan-tb-l">\r
      <h2>품목 {{ lines | length }}줄</h2>\r
      {% if lines %}\r
      {% set n_left = lines | rejectattr('state', 'in', ['발주', '입고', '재고 사용']) | list | length %}\r
      <div class="seg-control plan-filter">\r
        <a href="#" data-pf="" class="is-active">전체 {{ lines | length }}</a><a href="#" data-pf="left">남은 것 {{ n_left }}</a><a href="#" data-pf="발주">발주 {{ lines | selectattr('state', 'equalto', '발주') | list | length }}</a><a href="#" data-pf="입고">입고 {{ lines | selectattr('state', 'equalto', '입고') | list | length }}</a>\r
      </div>\r
      {% endif %}\r
      <span class="cell-sub" id="save-status">{% if lines %}칸을 고치면 바로 저장됩니다{% endif %}</span>\r
    </div>\r
    {# 엑셀 붙여넣기는 사람이 잘 안 씀(AI 도구는 plans.add_lines 로 직접 넣음) — 인계 뒤 손으로 넣을 길이라 남기되 맨 뒤 #}\r
    <div class="plan-tb-r">\r
      <span class="cell-sub">품목 넣기</span>\r
      <button type="button" class="btn ghost" data-panel="one">한 줄 추가</button>\r
      <button type="button" class="btn ghost" data-panel="copy">과거 사업 복사</button>\r
      <button type="button" class="btn ghost" data-panel="req">소요량</button>\r
      <button type="button" class="btn ghost" data-panel="spec">시방서 읽히기</button>\r
      <button type="button" class="btn ghost" data-panel="paste">엑셀 붙여넣기</button>\r
    </div>\r
  </div>\r
\r
  <form method="post" action="/plans/{{ project.code }}/line" class="plan-panel" data-panel="one" hidden>\r
    <div class="pp-row">\r
      <input type="text" name="item_name" list="dl-item" autocomplete="off" placeholder="품명 — 글자를 치면 지금까지 쓴 이름이 뜹니다" required class="pp-grow">\r
      <input type="text" name="spec" placeholder="규격" class="pp-spec">\r
      <input type="text" name="qty" placeholder="수량" inputmode="decimal" class="pp-qty mono">\r
      <input type="text" name="unit" placeholder="단위" class="pp-unit">\r
      <select name="status" class="pp-status">{% for s in statuses %}{% if s %}<option {% if s == '미발주' %}selected{% endif %}>{{ s }}</option>{% endif %}{% endfor %}</select>\r
      <button type="button" class="btn ghost pp-close">닫기</button>\r
      <button type="submit" class="btn">추가</button>\r
    </div>\r
    <div class="cell-sub">품명은 뜨는 이름 중에서 고르면 지난 발주 단가·발주서 연결 후보가 붙습니다. 업체 이름은 품명에 넣지 말고 표의 거래처 칸에. 넣고 나면 이 칸이 그대로 열려 이어서 넣을 수 있습니다.</div>\r
  </form>\r
  <form method="post" action="/plans/{{ project.code }}/copy" class="plan-panel" data-panel="copy" hidden\r
        onsubmit="this.src.value = this.src.value.split(' ')[0]">\r
    <div class="pp-row">\r
      <input type="text" name="src" list="dl-proj" placeholder="과거 프로젝트 코드 또는 이름" autocomplete="off" class="pp-grow">\r
      <button type="button" class="btn ghost pp-close">닫기</button>\r
      <button type="submit" class="btn">복사해 오기</button>\r
    </div>\r
    <div class="cell-sub">비슷한 과거 사업의 발주 품목을 수량·거래처까지 그대로 복사합니다. 복사한 뒤 고쳐 쓰세요.</div>\r
  </form>\r
  <form method="post" action="/plans/{{ project.code }}/requirement" class="plan-panel" data-panel="req" hidden>\r
    <div class="pp-row">\r
      <span class="pp-grow">이 프로젝트 수주 × 표준 BOM 소요량을 줄로 넣습니다 (수주 화면 '소요량'과 같은 계산).</span>\r
      <button type="button" class="btn ghost pp-close">닫기</button>\r
      <button type="submit" class="btn">소요량에서 가져오기</button>\r
    </div>\r
  </form>\r
  <form method="post" action="/plans/{{ project.code }}/spec" enctype="multipart/form-data" class="plan-panel" data-panel="spec" hidden>\r
    <div class="pp-row">\r
      <input type="file" name="file" accept=".pdf,.hwp,.hwpx,.xlsx,.xls,.docx,.png,.jpg,.jpeg" required class="pp-file">\r
      <input type="text" name="note" placeholder="메모 (예: 3장 자재표만)" class="pp-grow">\r
      <button type="button" class="btn ghost pp-close">닫기</button>\r
      <button type="submit" class="btn">AI에게 읽히기</button>\r
    </div>\r
    <div class="cell-sub">시방서·설계내역서를 AI가 읽고 품목을 '확인 필요' 줄로 넣습니다.</div>\r
  </form>\r
  <form method="post" action="/plans/{{ project.code }}/paste" class="plan-panel" data-panel="paste" hidden>\r
    <div class="pp-cols"><span>품명</span><span>규격</span><span>수량</span><span>단위</span></div>\r
    <textarea name="text" rows="4" class="pp-paste" placeholder="엑셀에서 위 순서대로 칸을 복사해 붙여넣기 (규격 이후는 없어도 됨)"></textarea>\r
    <div class="pp-row pp-end">\r
      <span class="cell-sub">출처</span>\r
      <select name="source"><option>내역서</option><option>시방서</option><option>직접</option></select>\r
      <button type="button" class="btn ghost pp-close">닫기</button>\r
      <button type="submit" class="btn">줄 추가</button>\r
    </div>\r
  </form>\r
\r
  {% if lines %}\r
  {# 폰은 ph-cards 로 줄 하나 = 카드 하나 (표로는 수량·비고 칸이 20px). 자리는 29-phone.css #}\r
  <table class="list-table no-resize ph-cards plan-cards" id="plan-table">\r
    <thead><tr>\r
      <th style="width:32px">#</th>\r
      <th style="text-align:left">품명 / 규격</th>\r
      <th class="num" style="width:70px">수량</th>\r
      <th style="width:150px">거래처</th>\r
      <th style="text-align:left">예전에 산 곳 (최근 단가)</th>\r
      <th style="width:108px">견적</th>\r
      <th class="num" style="width:110px">견적 단가</th>\r
      <th style="text-align:left">견적서</th>\r
      <th style="text-align:left">발주</th>\r
      <th style="width:140px">비고</th>\r
      <th style="width:32px"></th>\r
    </tr></thead>\r
    <tbody>\r
    {% for ln in lines %}\r
      <tr data-id="{{ ln.id }}" data-state="{{ ln.state or '' }}">\r
        <td class="mono cell-sub c-no" title="{{ ln.source or '' }}">{{ loop.index }}</td>\r
        <td class="c-item" style="text-align:left">\r
          <b class="plan-v" data-v="item_name">{{ ln.item_name }}</b>\r
          <input data-f="item_name" value="{{ ln.item_name }}" style="width:100%; font-weight:600">\r
          <span class="plan-v cell-sub" data-v="spec">{{ ln.spec or '' }}</span>\r
          <input data-f="spec" value="{{ ln.spec or '' }}" placeholder="규격" class="cell-sub" style="width:100%">\r
          <span class="pill plan-state {{ {'입고': 'pill-success', '발주': 'pill-info', '재고 사용': 'pill-neutral'}.get(ln.state, 'pill-warning') }}">{{ ln.state or '미정' }}</span>\r
        </td>\r
        <td class="c-qty" data-ph="수량"><input data-f="qty" value="{{ '%g' | format(ln.qty) if ln.qty is not none else '' }}" class="mono" style="width:100%; text-align:right"></td>\r
        <td class="c-vendor" data-ph="거래처"><span class="plan-v" data-v="vendor_name">{{ ln.vendor_name or '' }}</span><input data-f="vendor_name" value="{{ ln.vendor_name or '' }}" list="dl-vendor" autocomplete="off" style="width:100%"></td>\r
        <td style="text-align:left" class="cell-sub c-cands" data-ph="예전에 산 곳 (최근 단가)">\r
          {% for c in ln.cands %}\r
            <a href="#" class="pick" data-v="{{ c.vendor }}" title="{{ c.spec }} · {{ c.count }}회">{{ c.vendor }}</a>\r
            {% if c.price %}{{ c.price | comma }}{% endif %} <span class="mono">{{ (c.date or '')[2:10] }}</span>{% if not loop.last %}<br>{% endif %}\r
          {% else %}—{% endfor %}\r
        </td>\r
        <td class="c-status" data-ph="견적">\r
          <select data-f="status" style="width:100%">\r
            {% for s in statuses %}<option value="{{ s }}" {% if (ln.status or '') == s %}selected{% endif %}>{{ s or '—' }}</option>{% endfor %}\r
          </select>\r
        </td>\r
        <td class="c-price" data-ph="견적 단가"><input data-f="quote_price" value="{{ (ln.quote_price | comma) if ln.quote_price else '' }}" class="mono" style="width:100%; text-align:right"></td>\r
        <td style="text-align:left" class="cell-sub c-files" data-ph="견적서">\r
          {% for f in ln.files %}<a href="/plans/file?rel={{ f.rel | urlencode }}" target="_blank" title="{{ f.name }}">견적서 {{ f.name[5:10] }}</a>{% if not loop.last %}<br>{% endif %}{% endfor %}\r
        </td>\r
        <td style="text-align:left" class="cell-sub c-order" data-ph="발주">\r
          {% if ln.linked %}\r
            <span class="pill {{ 'pill-success' if ln.state == '입고' else 'pill-info' }}">{{ ln.state }}</span>\r
            {% if ln.linked_qty is not none %}{{ '%g' | format(ln.linked_qty) }}{% endif %}{% if ln.short %} <b>부족 {{ '%g' | format(ln.short) }}</b>{% endif %}\r
            {% if ln.received and ln.state != '입고' %}<br>입고 {{ '{:,.0f}'.format(ln.received) }}/{{ '{:,.0f}'.format(ln.linked_qty) }}{% endif %}\r
            {% for lk in ln.links %}<br><a href="/orders/{{ lk.order_id }}" class="mono">{{ lk.doc_no }}</a>{% if lk.arrived %} 입고{% endif %}\r
              <a href="#" class="unlink" data-o="{{ lk.order_id }}" title="이 발주서와 연결 끊기">끊기</a>{% endfor %}\r
            <br><a href="/plans/tally/{{ ln.id }}" title="입고·조립·출고·빌려줌·실사 기록과 남은 수량">수지</a>\r
          {% else %}\r
            {% for c in ln.order_cands %}\r
              <a href="#" class="link-o" data-o="{{ c.order_id }}" data-k="{{ c.item_name }}"\r
                 title="이 물량 줄에 연결: {{ c.item_name }} {{ c.spec or '' }} × {{ '%g' | format(c.qty or 0) }}">연결</a>\r
              <span class="mono">{{ c.doc_no }}</span> {{ c.vendor_name or '' }} {{ '%g' | format(c.qty or 0) }}{% if not loop.last %}<br>{% endif %}\r
            {% else %}\r
              {% if ln.ordered %}<span class="pill pill-neutral" title="품명이 같은 발주가 있지만 이 줄과 연결은 안 됨">이름 같은 발주</span> {{ '%g' | format(ln.ordered.qty) }} · {{ ln.ordered.vendor or '' }}{% endif %}\r
            {% endfor %}\r
          {% endif %}\r
        </td>\r
        <td class="c-note" data-ph="비고"><input data-f="note" value="{{ ln.note or '' }}" placeholder="비고" style="width:100%"></td>\r
        <td class="c-del"><button type="button" class="btn ghost del" title="줄 삭제">×</button></td>\r
      </tr>\r
    {% endfor %}\r
    </tbody>\r
  </table>\r
  <p class="cell-sub" style="margin-top:8px">\r
    '예전에 산 곳'은 같은 품명의 지난 발주 이력입니다. 이름을 누르면 거래처 칸에 들어갑니다.\r
    견적서 칸은 위 폴더에서 이름에 '견적'과 거래처명이 같이 든 파일입니다 (메일로 받은 첨부는 이 폴더에 자동 저장).\r
  </p>\r
  {% else %}\r
  <div class="empty-state">\r
    <span class="empty-icon i i-box"></span>\r
    <h3>품목이 없습니다</h3>\r
    <p>바로 위 오른쪽 버튼(과거 사업 복사 · 소요량 · 시방서 읽히기 · 엑셀 붙여넣기) 중 하나로 넣습니다.</p>\r
  </div>\r
  {% endif %}\r
</section>\r
\r
</div>\r
\r
<datalist id="dl-zf">{% for f in z_folders %}<option value="{{ f }}"></option>{% endfor %}</datalist>\r
<datalist id="dl-proj">{% for p in projects %}<option value="{{ p.code }} {{ p.name or '' }}"></option>{% endfor %}</datalist>\r
<datalist id="dl-item">{% for n in item_hints %}<option value="{{ n }}"></option>{% endfor %}</datalist>\r
<datalist id="dl-vendor">{% for ln in lines %}{% for c in ln.cands %}<option value="{{ c.vendor }}"></option>{% endfor %}{% endfor %}</datalist>\r
\r
<script>\r
(() => {\r
  const PHONE = '(max-width: 760px), ((pointer: coarse) and (max-height: 500px))';\r
  // 품목 넣기: 누른 방법만 표 위에 펼침, 같은 걸 다시 누르면 닫음\r
  const panels = document.querySelectorAll('.plan-panel');\r
  const pbtns = document.querySelectorAll('[data-panel]:not(.plan-panel)');\r
  function openPanel(k) {\r
    panels.forEach((f) => { f.hidden = f.dataset.panel !== k; });\r
    pbtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.panel === k)));\r
    document.querySelector('.plan-panel:not([hidden]) :is(input:not([type=file]), textarea)')?.focus();\r
  }\r
  pbtns.forEach((b) => b.addEventListener('click', () => openPanel(b.getAttribute('aria-pressed') === 'true' ? '' : b.dataset.panel)));\r
  document.querySelectorAll('.pp-close').forEach((b) => b.addEventListener('click', () => openPanel('')));\r
  if (new URLSearchParams(location.search).get('add') === '1') openPanel('one');   // 한 줄 추가 뒤 이어 넣기\r
  document.getElementById('folder-edit')?.addEventListener('click', (e) => {\r
    e.preventDefault(); const f = document.querySelector('.plan-folder'); f.hidden = !f.hidden;\r
    if (!f.hidden) f.querySelector('input').focus();\r
  });\r
  // 상태 칩 — 남은 것 = 머리글 '남은 것' 과 같은 정의\r
  const bar = document.querySelector('.plan-filter');\r
  bar?.addEventListener('click', (e) => {\r
    const a = e.target.closest('a[data-pf]'); if (!a) return; e.preventDefault();\r
    bar.querySelectorAll('a').forEach((x) => x.classList.toggle('is-active', x === a));\r
    const k = a.dataset.pf;\r
    document.querySelectorAll('#plan-table tbody tr').forEach((r) => { const s = r.dataset.state;\r
      r.hidden = k === 'left' ? ['발주', '입고', '재고 사용'].includes(s) : k ? s !== k : false; });\r
  });\r
  const st = document.getElementById('save-status');\r
  async function save(tr, field, value, reload) {\r
    st.textContent = '저장 중…';\r
    const r = await fetch('/plans/lines/' + tr.dataset.id, {\r
      method: 'POST', headers: {'Content-Type': 'application/json'},\r
      body: JSON.stringify({[field]: value})}).catch(() => ({ok: false}));\r
    st.textContent = r.ok ? '저장됨' : '저장 실패 (숫자 칸에 글자가 들어갔는지 확인)';\r
    // 머리글의 상태는 폰에서 10화면 위라 안 보인다 — 칸 테두리 + 실패면 토스트 (2026-11-07)\r
    const cell = tr.querySelector('[data-f="' + field + '"]');\r
    if (cell) { cell.style.outline = r.ok ? '' : '2px solid var(--danger)'; if (r.ok) { cell.style.transition = 'background .6s'; cell.style.background = 'color-mix(in oklch, var(--success), transparent 80%)'; setTimeout(() => { cell.style.background = ''; }, 700); } }\r
    if (!r.ok && window.toast) toast({msg: '저장 실패 — 다시 입력해 주세요', kind: 'error'});\r
    if (r.ok) tr.querySelectorAll('.plan-v[data-v="' + field + '"]').forEach((s) => { s.textContent = value; });   // 접힌 카드 글자\r
    if (r.ok && reload) reloadKeepScroll();   // 거래처가 바뀌면 견적서 파일 칸을 다시 찾음\r
  }\r
  const table = document.getElementById('plan-table');\r
  if (!table) return;\r
  table.addEventListener('change', (e) => {\r
    const f = e.target.dataset.f;\r
    if (f) save(e.target.closest('tr'), f, e.target.value.replace(f === 'quote_price' ? /,/g : /$^/, ''), f === 'vendor_name');\r
  });\r
  table.addEventListener('click', async (e) => {\r
    const tr = e.target.closest('tr');\r
    if (e.target.classList.contains('link-o') || e.target.classList.contains('unlink')) {\r
      e.preventDefault();\r
      const kind = e.target.classList.contains('unlink') ? 'unlink' : 'link';\r
      const r = await fetch('/plans/lines/' + tr.dataset.id + '/' + kind, {\r
        method: 'POST', headers: {'Content-Type': 'application/json'},\r
        body: JSON.stringify({order_id: Number(e.target.dataset.o), item: e.target.dataset.k || ''})});\r
      if (r.ok) reloadKeepScroll(); else st.textContent = '연결 실패';\r
    } else if (e.target.classList.contains('pick')) {\r
      e.preventDefault();\r
      save(tr, 'vendor_name', e.target.dataset.v, true);\r
    } else if (e.target.classList.contains('del') && await appConfirm('이 줄을 삭제할까요?', { danger: true, okLabel: '삭제' })) {\r
      await fetch('/plans/lines/' + tr.dataset.id + '/delete', {method: 'POST'});\r
      tr.remove();\r
    } else if (tr && !e.target.closest('input, select, textarea, a, button') && matchMedia(PHONE).matches) {\r
      tr.classList.toggle('open');   // 폰: 접힌 요약 카드 ↔ 고치는 카드\r
    }\r
  });\r
})();\r
<\/script>\r
{% endblock %}\r
`,"plan_rfq.html":`{% extends "base.html" %}\r
{% block title %}견적요청 {{ project.code }} · buyflow{% endblock %}\r
{% block content %}\r
<div class="list-page">\r
\r
<div class="page-head">\r
  <div class="title-block">\r
    <div class="crumbs">발주 · 구매<span class="crumb-sep">›</span><a href="/plans">발주계획</a><span class="crumb-sep">›</span><a href="/plans/{{ project.code }}">{{ project.code }}</a><span class="crumb-sep">›</span><span>견적요청</span></div>\r
    <h1>견적요청 메일 초안 <span class="cell-sub">{{ project.name or project.code }}</span></h1>\r
    <div class="card-sub">거래처별로 묶음. 줄을 고르면 본문이 바뀜 → [본문 복사] 또는 [메일 앱으로 열기]로 직접 보내고, 보낸 뒤 [보냈음]을 누르면 그 줄이 '견적요청'이 됨.</div>\r
  </div>\r
</div>\r
\r
{% if not groups %}\r
<section class="card"><div class="empty-state"><h3>견적 받을 줄이 없습니다</h3><p>발주에 이어졌거나 이미 견적을 받은 줄은 빠집니다.</p></div></section>\r
{% endif %}\r
\r
{% for g in groups %}\r
<section class="card rfq" data-vendor="{{ g.vendor }}">\r
  <div class="section-head"><h2>{{ g.vendor or '거래처 미정' }} <span class="cell-sub">{{ g.lines | length }}줄</span></h2></div>\r
  <table class="list-table no-resize">\r
    <thead><tr><th style="width:32px"></th><th style="text-align:left">품명 / 규격</th><th class="num" style="width:90px">수량</th><th style="width:90px">상태</th></tr></thead>\r
    <tbody>\r
    {% for ln in g.lines %}\r
      <tr><td><input type="checkbox" class="rfq-pick" checked data-id="{{ ln.id }}" data-item="{{ ln.item_name }}" data-spec="{{ ln.spec or '' }}"\r
                 data-qty="{{ '%g' | format(ln.qty) if ln.qty is not none else '' }}" data-unit="{{ ln.unit or '' }}" aria-label="{{ ln.item_name }} 고르기"></td>\r
          <td style="text-align:left"><b>{{ ln.item_name }}</b> <span class="cell-sub">{{ ln.spec or '' }}</span></td>\r
          <td class="num mono">{{ '%g' | format(ln.qty) if ln.qty is not none else '' }} {{ ln.unit or '' }}</td>\r
          <td><span class="pill {{ 'pill-info' if ln.status == '견적요청' else 'pill-warning' }}">{{ ln.status or '미정' }}</span></td></tr>\r
    {% endfor %}\r
    </tbody>\r
  </table>\r
  <div style="display:grid; gap:6px; margin-top:10px">\r
    <label class="cell-sub">받는 사람 <input class="rfq-to" value="{{ g.email }}" placeholder="거래처 메일 주소" style="width:100%"></label>\r
    <label class="cell-sub">제목 <input class="rfq-subj" value="[{{ company or '회사명' }}] {{ project.name or project.code }} 견적 요청" style="width:100%"></label>\r
    <label class="cell-sub">본문 <textarea class="rfq-body" rows="10" style="width:100%"></textarea></label>\r
    <div style="display:flex; gap:8px; flex-wrap:wrap">\r
      <button type="button" class="btn rfq-copy">본문 복사</button>\r
      <a class="btn ghost rfq-mail" href="#">메일 앱으로 열기</a>\r
      <button type="button" class="btn ghost rfq-sent">보냈음 → 견적요청</button>\r
      <span class="cell-sub rfq-note"></span>\r
    </div>\r
  </div>\r
</section>\r
{% endfor %}\r
\r
</div>\r
<script>\r
(() => {\r
  const company = {{ (company or '회사명') | tojson }}, project = {{ (project.name or project.code) | tojson }};\r
  function draft(card) {\r
    const rows = [...card.querySelectorAll('.rfq-pick:checked')].map((c, i) =>\r
      \`\${i + 1}. \${c.dataset.item}\${c.dataset.spec ? ' / ' + c.dataset.spec : ''}\${c.dataset.qty ? ' / ' + c.dataset.qty + (c.dataset.unit ? ' ' + c.dataset.unit : '') : ''}\`);\r
    card.querySelector('.rfq-body').value = \`안녕하세요, \${company}입니다.\\n\\n\${project} 관련하여 아래 품목 견적 부탁드립니다.\\n\\n\${rows.join('\\n')}\\n\\n\`\r
      + '단가(VAT 별도)와 납기 가능일을 함께 회신 부탁드립니다.\\n감사합니다.';\r
    mail(card);\r
  }\r
  function mail(card) {\r
    const q = (s) => encodeURIComponent(card.querySelector(s).value);\r
    card.querySelector('.rfq-mail').href = \`mailto:\${card.querySelector('.rfq-to').value.trim()}?subject=\${q('.rfq-subj')}&body=\${q('.rfq-body')}\`;\r
  }\r
  document.querySelectorAll('.rfq').forEach((card) => {\r
    draft(card);\r
    card.addEventListener('change', (e) => { if (e.target.classList.contains('rfq-pick')) draft(card); });\r
    card.addEventListener('input', (e) => { if (e.target.matches('.rfq-to, .rfq-subj, .rfq-body')) mail(card); });\r
    const note = card.querySelector('.rfq-note');\r
    card.querySelector('.rfq-copy').addEventListener('click', async () => {\r
      try { await navigator.clipboard.writeText(card.querySelector('.rfq-body').value); note.textContent = '복사함'; }\r
      catch { card.querySelector('.rfq-body').select(); note.textContent = '복사가 막혀 본문을 골라 둠 — Ctrl+C'; }\r
    });\r
    card.querySelector('.rfq-sent').addEventListener('click', async () => {\r
      const ids = [...card.querySelectorAll('.rfq-pick:checked')].map((c) => Number(c.dataset.id));\r
      if (!ids.length) { note.textContent = '고른 줄이 없음'; return; }\r
      const r = await fetch(location.pathname + '/sent', {method: 'POST', headers: {'Content-Type': 'application/json'},\r
        body: JSON.stringify({ids, vendor: card.dataset.vendor})}).catch(() => null);\r
      note.textContent = r && r.ok ? \`\${(await r.json()).changed}줄 '견적요청'으로 바꿈\` : '못 바꿈';\r
    });\r
  });\r
})();\r
<\/script>\r
{% endblock %}\r
`,"plan_todo.html":`{% extends "base.html" %}\r
{% block title %}남은 일 · buyflow{% endblock %}\r
{% block content %}\r
<div class="list-page">\r
\r
<div class="page-head">\r
  <div class="title-block">\r
    <div class="crumbs">발주 · 구매<span class="crumb-sep">›</span><a href="/plans">발주계획</a><span class="crumb-sep">›</span><span>남은 일</span></div>\r
    <h1>남은 일\r
      <span class="info-tip" title="모든 사업의 물량 줄 중 안 끝난 것을 다음에 할 일 순서로 모았습니다. 발주·입고는 연결된 발주서에서 자동, 나머지 단계는 사업 화면이나 buyflow plan set 으로 바꿉니다. 알아낸 것은 그 줄 비고에 적어 두면 여기 '최근 메모'로 보입니다.">?</span>\r
    </h1>\r
    <div class="card-sub">\r
      {% for key, title, rows in groups %}{{ title }} <b>{{ rows | length }}</b>{% if not loop.last %} · {% endif %}{% endfor %}\r
      · 끝남(입고·재고 사용) {{ done }}\r
    </div>\r
  </div>\r
  <div>\r
    <a class="btn ghost" href="/plans/compare">사업 한 장</a>\r
    <button type="button" class="btn ghost todo-foldall" onclick="todoFoldAll(false)">전부 펼치기</button>\r
    <button type="button" class="btn ghost todo-foldall" onclick="todoFoldAll(true)">전부 접기</button>\r
  </div>\r
</div>\r
\r
{% for key, title, rows in groups %}\r
{% if rows %}\r
{% set fold = key == 'arrive' %}\r
{# 묶음 색 = 업무 자동화 지도 아티팩트의 '남은 일 화면 읽는 법' 표와 같게 (10/21) #}\r
{% set pill = {'decide': 'danger', 'vendor': 'danger', 'order': 'warning', 'quote': 'warning', 'verbal': 'navy', 'arrive': 'success'}[key] %}\r
<section class="card">\r
  {% if fold %}<details><summary class="section-head" style="cursor:pointer"><h2><span class="pill todo-group pill-{{ pill }}">{{ title }}</span> {{ rows | length }}줄 <span class="cell-sub">눌러서 펼치기</span></h2></summary>\r
  {% else %}<div class="section-head"><h2><span class="pill todo-group pill-{{ pill }}">{{ title }}</span> {{ rows | length }}줄</h2></div>{% endif %}\r
  <table class="list-table no-resize todo-table">\r
    <thead><tr>\r
      <th style="text-align:left">품목 / 규격</th>\r
      <th class="num" style="width:72px">수량</th>\r
      <th style="text-align:left; width:44px">단위</th>\r
      <th style="text-align:left; width:150px">업체</th>\r
      <th style="text-align:left">최근 메모</th>\r
      <th class="num" style="width:84px" title="이 줄이 마지막으로 바뀐 뒤 지난 날수">마지막 변경</th>\r
    </tr></thead>\r
    {# 사업마다 tbody 하나 — 머리 줄을 누르면 그 사업만 접힘 (10/21) #}\r
    {% for code, prows in rows | groupby('project_code') %}\r
    <tbody class="todo-proj" data-code="{{ code }}" data-fold="{{ key }}:{{ code }}">\r
      <tr class="todo-proj-head" onclick="todoFold(this.parentNode)" title="눌러서 접기·펼치기">\r
        <td colspan="6"><span class="fold-mark">▾</span> {{ (prows[0].project_name or code) | replace('2026년 ', '') }}\r
          <span class="cell-sub">{{ code }} · {{ prows | length }}줄</span>\r
          <a href="/plans/{{ code }}" onclick="event.stopPropagation()" class="cell-sub proj-link">사업 화면 ›</a></td>\r
      </tr>\r
    {% for ln in prows %}\r
      <tr class="todo-row" data-href="/plans/{{ ln.project_code }}" onclick="location.href=this.dataset.href" style="cursor:pointer" title="#{{ ln.id }} · {{ ln.state or '상태 없음' }} — 누르면 사업 화면">\r
        <td style="text-align:left" class="td-item"><b>{{ ln.item_name }}</b> <span class="cell-sub">{{ ln.spec or '' }}</span></td>\r
        {# 수량과 단위를 칸으로 나눔 — 단위 없는 줄('9')이 단위 있는 줄과 자리가 달라 세로로 안 맞았다 (12/11) #}\r
        <td class="num mono td-qty">{# 전시관: '{:,}' 뒤 rstrip('0') 은 JS 에서 10 → '1' 이 돼서 같은 뜻의 '{:,g}' 로 #}{% if ln.qty is not none %}{{ '{:,g}'.format(ln.qty | float) }}{% endif %}<span class="cell-sub todo-unit-ph"> {{ ln.unit or '' }}</span>\r
          {% if ln.short %}<br><span class="pill pill-warning">부족 {{ '%g' | format(ln.short) }}</span>{% endif %}\r
          {% if ln.received and ln.state != '입고' %}<br><span class="pill pill-orange">입고 {{ '{:,.0f}'.format(ln.received) }}/{{ '{:,.0f}'.format(ln.linked_qty) }}</span>{% endif %}</td>\r
        <td style="text-align:left" class="cell-sub td-unit">{{ ln.unit or '' }}</td>\r
        <td style="text-align:left" class="td-vendor">{% if ln.vendor_name %}{{ ln.vendor_name }}{% else %}<span class="no-vendor">업체 미정</span>{% endif %}\r
          {% for lk in ln.links %}<br><span class="mono cell-sub">{{ lk.doc_no }}</span>{% endfor %}</td>\r
        <td style="text-align:left" class="cell-sub td-note">{{ ln.last_note }}</td>\r
        <td class="num cell-sub td-days">{% if ln.days %}{{ ln.days }}일 전{% elif ln.days == 0 %}오늘{% endif %}</td>\r
      </tr>\r
    {% endfor %}\r
    </tbody>\r
    {% endfor %}\r
  </table>\r
  {% if fold %}</details>{% endif %}\r
</section>\r
{% endif %}\r
{% endfor %}\r
\r
</div>\r
<script>\r
// 접은 사업은 이 브라우저에 기억. 누른 묶음 안의 그 사업만 접힘 (10/23 사용자: 다른 묶음의 같은 사업까지 같이 접혀 불편). 저장이 막혀도 접기는 됨.\r
function todoFold(tb) {\r
  const key = tb.dataset.fold, on = tb.classList.toggle('folded');\r
  try {\r
    const s = new Set(JSON.parse(localStorage.getItem('todoFolded2') || '[]'));\r
    on ? s.add(key) : s.delete(key);\r
    localStorage.setItem('todoFolded2', JSON.stringify([...s]));\r
  } catch (e) {}\r
}\r
// 전부 펼치기/접기: 사업 줄 전부 + 접혀 있던 '입고 기다리는 것' 묶음까지\r
function todoFoldAll(on) {\r
  const all = [...document.querySelectorAll('tbody.todo-proj')];\r
  all.forEach(x => x.classList.toggle('folded', on));\r
  document.querySelectorAll('.list-page details').forEach(d => d.open = !on);\r
  try { localStorage.setItem('todoFolded2', JSON.stringify(on ? all.map(x => x.dataset.fold) : [])); } catch (e) {}\r
}\r
try {\r
  JSON.parse(localStorage.getItem('todoFolded2') || '[]').forEach(key =>\r
    document.querySelectorAll('tbody.todo-proj[data-fold="' + key + '"]').forEach(x => x.classList.add('folded')));\r
} catch (e) {}\r
<\/script>\r
{% endblock %}\r
`,"projects_list.html":`{% extends "base.html" %}\r
{% block title %}프로젝트 · buyflow{% endblock %}\r
{% block content %}\r
{# 상태별 컬러 — pill 변종으로 매핑. #}\r
{% set status_pill = {\r
  '진행중': 'pill-info', '마감 임박': 'pill-warning',\r
  '완료': 'pill-neutral', '보류': 'pill-neutral'\r
} %}\r
\r
<div class="page-head">\r
  <div class="title-block">\r
    <div class="crumbs">마스터<span class="crumb-sep">›</span><span>프로젝트</span></div>\r
    <h1>프로젝트 <span class="tag-count">{{ projects | length }}</span></h1>\r
  </div>\r
  <div class="page-actions">\r
    <button type="button" class="filter-hint"><span class="i i-search"></span> 검색 <span class="kbd">F3</span></button>\r
    <a href="/projects/new" class="btn modal-link">+ 프로젝트 생성</a>\r
  </div>\r
</div>\r
\r
{# F3 검색 바 — 카드 그리드용 텍스트 검색 (프로젝트명·코드·담당·설명 등 카드 전체). #}\r
<div class="filter-row">\r
  <div class="search-box">\r
    <span class="i i-search"></span>\r
    <input type="text" placeholder="프로젝트명·코드·담당자 검색…  (ESC 닫기)">\r
  </div>\r
</div>\r
\r
<div class="kpi-row">\r
  <div class="kpi-card">\r
    <div class="kpi-label">진행 프로젝트</div>\r
    <div class="kpi-value">{{ stats.active }}<span class="kpi-unit">개</span></div>\r
    <div class="kpi-sub tone-success">활성</div>\r
  </div>\r
  <div class="kpi-card">\r
    <div class="kpi-label">누적 발주액</div>\r
    <div class="kpi-value">₩{{ stats.total_spent | manwon }}</div>\r
    <div class="kpi-sub">전체 집행</div>\r
  </div>\r
  <div class="kpi-card">\r
    <div class="kpi-label">평균 예산 집행률</div>\r
    <div class="kpi-value">{{ stats.avg_budget_pct }}<span class="kpi-unit">%</span></div>\r
    <div class="kpi-sub">예산 설정된 프로젝트 기준</div>\r
  </div>\r
  <div class="kpi-card {% if stats.soon_due > 0 %}kpi-warn{% endif %}">\r
    <div class="kpi-label">마감 임박</div>\r
    <div class="kpi-value">{{ stats.soon_due }}<span class="kpi-unit">개</span></div>\r
    <div class="kpi-sub">납기 30일 이내</div>\r
  </div>\r
</div>\r
\r
{% if projects %}\r
{# 줄 목록 (2026-12-11, 사용자: "카드형으로 하니 너무 정신없음") — 한 프로젝트 = 한 줄. 검색(F3)은 list-table 줄을 거른다. #}\r
{% set has_budget = projects | selectattr('budget') | list | length > 0 %}\r
{% set ph_projects = phone_cut(request, projects) %}\r
<div class="list-card">\r
<table class="list-table prj-table ph-cards one-line">\r
  <thead>\r
    <tr>\r
      <th style="width: 104px">코드</th>\r
      <th>프로젝트</th>\r
      <th style="width: 18%">발주처</th>\r
      <th style="width: 84px">상태</th>\r
      <th class="num" style="width: 76px">발주</th>\r
      <th class="num" style="width: 76px">품목</th>\r
      <th style="width: 150px">입고 완료</th>\r
      {% if has_budget %}<th class="num" style="width: 90px">예산 집행</th>{% endif %}\r
      <th style="width: 104px">최근 발주</th>\r
    </tr>\r
  </thead>\r
  <tbody>\r
    {% for p in ph_projects %}\r
    {% set st = p.status or '진행중' %}\r
    {% set lines = p.line_count or 0 %}\r
    {% set done = p.done_count or 0 %}\r
    <tr>\r
      <td class="ph-hide"><span class="mono">{{ p.code }}</span></td>\r
      <td class="p-name" title="{{ p.name or p.code }}{% if p.description %} · {{ p.description }}{% endif %}"><a href="/projects/{{ p.code }}" class="row-link">{{ p.name or p.code }}</a>{% if p.description %} <span class="cell-sub">{{ p.description }}</span>{% endif %}</td>\r
      <td class="p-client" title="{{ p.client_name or '' }}">{{ p.client_name or '' }}</td>\r
      <td class="p-st"><span class="pill {{ status_pill.get(st, 'pill-neutral') }}">{{ st }}</span></td>\r
      <td class="num ph-hide">{% if p.order_count %}{{ p.order_count }}<span class="cell-sub">건</span>{% endif %}</td>\r
      <td class="num ph-hide">{% if lines %}{{ lines }}{% endif %}</td>\r
      <td class="p-done">{% if lines %}<div class="prj-done"><div class="prj-done-bar"><i style="width:{{ (done * 100 / lines) | round(0) | int }}%"></i></div><span class="mono">{{ done }}/{{ lines }}</span></div>{% endif %}</td>\r
      {% if has_budget %}<td class="num ph-hide">{% if p.budget %}{{ ((p.spent_amount or 0) * 100 / p.budget) | int }}%{% endif %}</td>{% endif %}\r
      <td class="ph-hide"><span class="mono">{{ (p.last_order_date or '') | replace('-', '/') }}</span></td>\r
    </tr>\r
    {% endfor %}\r
  </tbody>\r
</table>\r
</div>\r
{% if ph_projects | length < projects | length %}\r
<p class="card-sub">최근 {{ ph_projects | length }}건만 표시 · 검색도 이 안에서만 됨 · <a href="?{{ request.query_params }}&full=1">전체 {{ projects | length }}건 불러오기</a></p>\r
{% endif %}\r
\r
{% else %}\r
<p class="empty">등록된 프로젝트가 없습니다. <a href="/projects/new">첫 프로젝트를 등록하세요.</a></p>\r
{% endif %}\r
{% endblock %}\r
`,"project_view.html":`{% extends "base.html" %}\r
{% block title %}{{ project.name or project.code }} · buyflow{% endblock %}\r
{% block content %}\r
{% macro md(d) %}{{ d[5:] | replace('-', '/') }}{% endmacro %}\r
<div class="list-page project-view">\r
\r
<div class="page-head">\r
  <div class="title-block">\r
    <div class="crumbs"><a href="/projects">프로젝트</a><span class="crumb-sep">›</span><span class="mono">{{ project.code }}</span></div>\r
    <h1>{{ project.name or project.code }}</h1>\r
    <div class="card-sub">{% if project.client_name %}{{ project.client_name }} · {% endif %}<span class="mono">{{ project.code }}</span>{% if project.status %} · {{ project.status }}{% endif %}</div>\r
  </div>\r
  <div class="page-actions">\r
    <a href="/plans/{{ project.code }}" class="btn ghost">물량 관리</a>\r
    <a href="/projects/{{ project.code }}/edit" class="btn ghost modal-link">사업 정보 수정</a>\r
  </div>\r
</div>\r
\r
<section class="card">\r
  <div class="section-head">\r
    <h2>물량 <span class="tag-count">{{ rows | length }}</span></h2>\r
    {% if rows %}<span class="card-sub">입고 {{ done }} · 발주 {{ going }} · 남은 것 {{ left }}</span>{% endif %}\r
  </div>\r
  {% if rows %}\r
  {# 상태로 거르기 — 폰에서 46줄을 스크롤하며 필 색으로 미발주를 골라내야 했다 (2026-11-07) #}\r
  <div class="seg-control pv-filter" style="margin-bottom:10px">\r
    <a href="#" data-pv="" class="is-active">전체</a><a href="#" data-pv="left">남은 것 {{ left }}</a><a href="#" data-pv="발주">발주 {{ going }}</a><a href="#" data-pv="입고">입고 {{ done }}</a>\r
  </div>\r
  {# 시안 3a (2026-12-11): 숫자를 칸으로 나눠 세로로 줄 맞춤. 남음 = 아직 안 들어온 양\r
     (부분입고면 발주-입고, 발주만 했으면 발주량, 발주 전이면 필요량, 입고·재고 사용은 0). #}\r
  <table class="list-table pv-table ph-cards ph-auto">\r
    <thead>\r
      <tr>\r
        <th style="width: 110px">구분</th>\r
        <th>품명 · 규격</th>\r
        <th style="width: 22%">거래처 · 발주서</th>\r
        <th class="c" style="width: 56px">단위</th>\r
        <th class="num" style="width: 76px">필요</th>\r
        <th class="num" style="width: 76px">발주</th>\r
        <th class="num" style="width: 76px">입고</th>\r
        <th class="num" style="width: 76px">남음</th>\r
        <th style="width: 92px">상태</th>\r
      </tr>\r
    </thead>\r
    <tbody>\r
    {% for r in rows %}\r
    {% if r.remaining is not none %}{% set remain = r.remaining %}\r
    {% elif r.label in ('입고', '재고 사용') %}{% set remain = 0 %}\r
    {% elif r.linked_qty is none %}{% set remain = r.need %}\r
    {% else %}{% set remain = r.linked_qty - (r.received or 0) %}{% endif %}\r
    <tr class="pv-row" data-label="{{ r.label }}">\r
      <td class="pv-gu">{{ r.gu }}</td>\r
      <td class="c-head">\r
        <b>{{ r.name }}</b>{% if r.spec %} <span class="cell-sub">{{ r.spec }}</span>{% endif %}\r
        {% if r.members | length > 1 %}\r
        <div class="cell-sub">나눠 쓰는 곳: {% for m in r.members %}{{ m.gu or m.item_name }} {{ m.spec or '' }} {{ (m.qty or 0) | comma }}{% if not loop.last %} · {% endif %}{% endfor %}</div>\r
        {% endif %}\r
        {% if r.receipts %}\r
        <div class="pv-receipts">{% for x in r.receipts %}<span><span class="mono">{{ md(x.date) }}</span> <b>{{ x.qty | comma }}</b></span>{% endfor %}</div>\r
        {% endif %}\r
      </td>\r
      <td>{{ r.vendor }}{%- for lk in r.docs | unique(attribute='order_id') %} <a href="/orders/{{ lk.order_id }}" class="mono pv-doc">{{ lk.doc_no }}</a>{% endfor -%}</td>\r
      <td class="c ph-hide">{{ r.unit }}</td>\r
      <td class="num pv-n">{{ r.need | comma }}<span class="pv-unit-ph"> {{ r.unit }}</span></td>\r
      <td class="num pv-n{% if r.linked_qty is none %} pv-zero{% endif %}">{% if r.linked_qty is none %}-{% else %}{{ r.linked_qty | comma }}{% endif %}{% if r.short %}<div class="pv-left">부족 {{ r.short | comma }}</div>{% endif %}</td>\r
      {# 발주 연결 없이 사람이 입고로 확정한 줄은 입고 수량을 모름 → '-' (0 이면 상태와 어긋나 보임) #}\r
      <td class="num pv-n{% if not r.received %} pv-zero{% endif %}">{% if r.linked_qty is none and not r.received %}-{% else %}{{ (r.received or 0) | comma }}{% endif %}</td>\r
      <td class="num pv-n {{ 'pv-left' if remain else 'pv-zero' }}">{{ remain | comma }}</td>\r
      <td><span class="pill {{ {'입고': 'pill-success', '부분입고': 'pill-orange', '발주': 'pill-info'}.get(r.label, 'pill-neutral') }}">{{ r.label }}</span></td>\r
    </tr>\r
    {% endfor %}\r
    </tbody>\r
  </table>\r
  {% else %}\r
  <p class="empty">물량 줄이 없습니다. <a href="/plans/{{ project.code }}">물량 관리</a>에서 넣을 수 있습니다.</p>\r
  {% endif %}\r
</section>\r
\r
{# target="_self": 모달로 가로채지 않고 상세 화면으로 바로 이동 (11-modal.js). row-link 는 폰에서 카드 전체를 링크로 만든다. #}\r
<section class="card">\r
  <div class="section-head"><h2>발주서 <span class="tag-count">{{ orders | length }}</span></h2></div>\r
  {% if orders %}\r
  {% set es_label = order_status_label %}\r
  {% set es_pill = order_status_pill %}\r
  <table class="list-table list-auto ph-cards">\r
    <thead><tr><th>발주번호</th><th>거래처</th><th>품목</th><th class="num">금액</th><th>납기</th><th>상태</th></tr></thead>\r
    <tbody>\r
      {% for o in orders %}\r
      <tr>\r
        <td class="c-doc"><a href="/orders/{{ o.id }}" class="row-link mono" target="_self">{{ o.doc_no }}</a></td>\r
        <td class="c-vendor">{{ o.first_vendor or o.vendors or '' }}</td>\r
        <td class="c-item">{{ o.first_item or '' }}\r
          {% if o.receipts %}<div class="pv-receipts">{% for x in o.receipts %}<span>{% if o.many_items %}{{ x.item }} {% endif %}<span class="mono">{{ md(x.date) }}</span> <b>{{ x.qty | comma }}</b></span>{% endfor %}</div>{% endif %}\r
        </td>\r
        <td class="num c-amount">{{ (o.grand_total or o.total_amount or 0) | comma }}</td>\r
        <td class="c-due mono">{{ o.due_date or '' }}</td>\r
        <td class="col-status"><span class="pill {{ es_pill.get(o.effective_status, 'pill-neutral') }}">{{ es_label.get(o.effective_status, o.effective_status) }}</span></td>\r
      </tr>\r
      {% endfor %}\r
    </tbody>\r
  </table>\r
  {% else %}\r
  <p class="empty">연결된 발주서가 없습니다.</p>\r
  {% endif %}\r
</section>\r
\r
<section class="card">\r
  <div class="section-head"><h2>구매서 <span class="tag-count">{{ purchases | length }}</span></h2></div>\r
  {% if purchases %}\r
  <table class="list-table list-auto ph-cards">\r
    <thead><tr><th>구매번호</th><th>거래처</th><th>품목</th><th class="num">금액</th><th>상태</th></tr></thead>\r
    <tbody>\r
      {% for p in purchases %}\r
      <tr>\r
        <td class="c-doc"><a href="/purchases/{{ p.id }}" class="row-link mono" target="_self">{{ p.doc_no }}</a></td>\r
        <td class="c-vendor">{{ p.vendors or '' }}</td>\r
        <td class="c-item">{{ p.first_item or '' }}</td>\r
        <td class="num c-amount">{{ (p.grand_total or p.total_amount or 0) | comma }}</td>\r
        <td class="col-status"><span class="pill pill-neutral">{{ p.status or '입고대기' }}</span></td>\r
      </tr>\r
      {% endfor %}\r
    </tbody>\r
  </table>\r
  {% else %}\r
  <p class="empty">연결된 구매서가 없습니다.</p>\r
  {% endif %}\r
</section>\r
\r
</div>\r
<script>\r
(() => {\r
  // 물량 상태 칩 — left = 입고·발주·부분입고·재고 사용이 아닌 것(project_view.py 의 left 와 같은 정의)\r
  const bar = document.querySelector('.pv-filter'); if (!bar) return;\r
  const rows = [...document.querySelectorAll('.pv-row')];\r
  const show = (k) => { for (const r of rows) { const l = r.dataset.label;\r
    r.hidden = k === 'left' ? ['입고', '발주', '부분입고', '재고 사용'].includes(l) : k === '발주' ? !['발주', '부분입고'].includes(l) : k ? l !== k : false; } };\r
  bar.addEventListener('click', (e) => { const a = e.target.closest('a[data-pv]'); if (!a) return; e.preventDefault();\r
    bar.querySelectorAll('a').forEach((x) => x.classList.toggle('is-active', x === a)); show(a.dataset.pv); });\r
})();\r
<\/script>\r
{% endblock %}\r
`,"purchase_detail.html":`{% extends "base.html" %}\r
{% block title %}구매서 {{ purchase.header.doc_no }} · buyflow{% endblock %}\r
{% block content %}\r
{% set total = purchase.lines | sum(attribute='amount') %}\r
{% set vat_mode = purchase.header.vat_mode or 'exclusive' %}\r
{% if vat_mode == 'inclusive' %}\r
  {% set grand = total | int %}\r
  {% set supply = (total / 1.1) | round(0) | int %}\r
  {% set vat = grand - supply %}\r
{% else %}\r
  {% set supply = total | int %}\r
  {% set vat = (total * 0.1) | round(0) | int %}\r
  {% set grand = supply + vat %}\r
{% endif %}\r
<div class="page-head">\r
  <h1>구매서 {{ purchase.header.doc_no }} <span class="pill pill-neutral" style="font-size:13px; vertical-align:3px">{{ purchase.header.status or '입고대기' }}</span></h1>\r
  <div class="actions">\r
    <a href="/purchases/{{ purchase.header.id }}/edit" class="btn">수정</a>\r
    <form method="post" action="/purchases/{{ purchase.header.id }}/delete" class="act-far"\r
          data-confirm="이 구매서를 삭제할까요? 지운 뒤에도 ‘지운 전표’ 화면에서 되살릴 수 있습니다." data-confirm-danger="삭제"\r
          style="display:inline">\r
      <button type="submit" class="btn danger-ghost">삭제</button>\r
    </form>\r
  </div>\r
</div>\r
\r
<section class="card">\r
  <h2>구매 정보</h2>\r
  {# 시안 2a (2026-12-11): 라벨 칸 + 값 칸 표 #}\r
  {% set vendors = purchase.lines | map(attribute='vendor_name') | select | unique | list %}\r
  <div class="kv-table">\r
    <div class="k">구매번호</div><div class="v mono">{{ purchase.header.doc_no or '-' }}{{ purchase.header.buy_date | date_note(purchase.header.doc_no) }}</div>\r
    <div class="k">지급예정일</div><div class="v mono">{{ purchase.header.pay_due or '-' }}</div>\r
    <div class="k">프로젝트</div><div class="v">{% if purchase.header.project_code %}<a href="/projects/{{ purchase.header.project_code }}" class="mono">{{ purchase.header.project_code }}</a> {% endif %}{{ purchase.header.project_name or ('-' if not purchase.header.project_code else '') }}</div>\r
    <div class="k">담당자</div><div class="v">{{ purchase.header.manager_name or '-' }}</div>\r
    <div class="k">거래처</div><div class="v">{{ vendors | join(', ') or '-' }}</div>\r
    <div class="k">세금계산서</div><div class="v">{% if invoices %}{% for i in invoices %}<a href="/tax-invoices/{{ i.id }}">{{ i.issue_date or '-' }} · {{ (i.total_amount or 0) | comma }}</a>{% if not loop.last %}, {% endif %}{% endfor %}{% else %}미수취{% endif %}</div>\r
    <div class="k">부가세</div><div class="v">{% if vat_mode == 'inclusive' %}포함 (합계 금액으로 입력){% else %}별도 (공급가액으로 입력){% endif %}</div>\r
    <div class="k"></div><div class="v"></div>\r
    {% if purchase.header.note %}<div class="k">비고</div><div class="v wide">{{ purchase.header.note }}</div>{% endif %}\r
  </div>\r
</section>\r
\r
<section class="card">\r
  <h2>품목</h2>\r
  {% if purchase.lines %}\r
  <table class="ph-cards ph-auto">\r
    <thead>\r
      <tr>\r
        <th>거래처</th>\r
        <th>품목명</th>\r
        <th>규격</th>\r
        <th class="num">수량</th>\r
        <th class="num">단가</th>\r
        <th class="num">금액</th>\r
        <th class="num">VAT</th>\r
        <th>비고</th>\r
      </tr>\r
    </thead>\r
    <tbody>\r
      {% for ln in purchase.lines %}\r
      <tr>\r
        <td>{{ ln.vendor_name or '' }}</td>\r
        <td class="c-head">{{ ln.item_name or '' }}</td>\r
        <td>{{ ln.spec or '' }}</td>\r
        <td class="num">{{ ln.qty | comma }}</td>\r
        <td class="num">{{ ln.unit_price | comma }}</td>\r
        <td class="num">{{ ln.amount | comma }}</td>\r
        <td class="num">{{ (ln.vat_amount or 0) | comma }}</td>\r
        <td>{{ ln.note or '' }}</td>\r
      </tr>\r
      {% endfor %}\r
    </tbody>\r
    <tfoot>\r
      <tr>\r
        <td colspan="5" class="num"><b>{% if vat_mode == 'inclusive' %}VAT 포함 합{% else %}공급가 합{% endif %}</b></td>\r
        <td class="num"><b>{{ total | comma }}</b></td>\r
        <td class="num"><b>{{ vat | comma }}</b></td>\r
        <td></td>\r
      </tr>\r
      <tr class="doc-grand-row">\r
        <td colspan="5" class="num">총합계</td>\r
        <td colspan="3" class="num"><b class="doc-grand">{{ grand | comma }}</b></td>\r
      </tr>\r
    </tfoot>\r
  </table>\r
  {# 폰은 표가 카드로 바뀌며 tfoot 이 숨으므로 합계 한 줄을 따로 #}\r
  <div class="doc-grand-ph">공급가액 {{ supply | comma }} · 부가세 {{ vat | comma }}<span>총합계 <b class="doc-grand">{{ grand | comma }}</b></span></div>\r
  {% else %}\r
  <p class="empty">품목이 없습니다.</p>\r
  {% endif %}\r
</section>\r
\r
{# 창고 입출고 — 자동 입고(입고 처리 때) · 직송 출고. 직송이면 창고 재고가 안 남게 출고까지 #}\r
<section class="card">\r
  <h2>창고</h2>\r
  {% set shipped = moves | selectattr('move_type', 'equalto', 'out') | list %}\r
  {% if moves %}\r
  <table class="ph-cards ph-auto">\r
    <thead><tr><th>구분</th><th>전표번호</th><th>일자</th><th>적요</th></tr></thead>\r
    <tbody>\r
      {% for m in moves %}\r
      <tr>\r
        <td>{{ '입고' if m.move_type == 'in' else '출고' }}</td>\r
        <td class="mono"><a href="/stock/{{ m.id }}">{{ m.doc_no }}</a></td>\r
        <td class="mono">{{ m.move_date }}</td>\r
        <td class="cell-sub">{{ m.note or '' }}</td>\r
      </tr>\r
      {% endfor %}\r
    </tbody>\r
  </table>\r
  {% else %}\r
  <p class="empty">아직 창고 기록 없음 — 입고 처리하면 입고 전표가 자동으로 생깁니다.</p>\r
  {% endif %}\r
  {% if not shipped %}\r
  <form method="post" action="/purchases/{{ purchase.header.id }}/direct" class="flow-arrival"\r
        data-confirm="현장에 바로 도착한 것으로 기록할까요?\r
\r
입고 확인 + 같은 수량 현장 출고가 함께 들어가서 창고 재고는 늘지 않습니다.">\r
    <input type="text" name="site" value="{{ purchase.header.project_name or '' }}"\r
           placeholder="현장·사업" aria-label="현장·사업" style="flex:1; max-width:480px">\r
    <button type="submit" class="btn ghost">현장 직송 처리</button>\r
    <span class="card-sub">업체가 현장으로 바로 보낸 것일 때만</span>\r
  </form>\r
  {% endif %}\r
</section>\r
\r
{# 진행 이력 — 메일·업무 정리 도구가 남긴 업무·통화 사실 (doc_events.py). 비고·메모와 별개, 추가만 됨 #}\r
{% if events %}\r
<section class="card">\r
  <h2>진행 이력</h2>\r
  <table class="ph-cards ph-auto">\r
    <thead><tr><th>일시</th><th>구분</th><th>내용</th><th>업무</th></tr></thead>\r
    <tbody>\r
      {% for e in events %}\r
      <tr>\r
        <td style="white-space:nowrap">{{ e.occurred_at }}</td>\r
        <td style="white-space:nowrap">{{ e.label }}</td>\r
        <td>{{ e.summary }}</td>\r
        <td style="white-space:nowrap">{% if e.task_no %}#{{ e.task_no }}{% endif %}</td>\r
      </tr>\r
      {% endfor %}\r
    </tbody>\r
  </table>\r
</section>\r
{% endif %}\r
\r
<a href="/purchases" class="btn ghost">목록으로</a>\r
{% endblock %}\r
`,"purchase_form.html":`{% extends "base.html" %}\r
{# is_edit: 수정 모드(기존 구매서를 고치는 중). prefill(발주서에서 가져온 신규)는 is_edit=False. #}\r
{% set is_edit = purchase is defined and purchase and purchase.header.id %}\r
{% block title %}{% if is_edit %}구매서 수정{% else %}구매서 입력{% endif %} · buyflow{% endblock %}\r
{% block content %}\r
<div class="form-head">\r
  <div class="form-head-left">\r
    <div class="crumbs">발주 · 구매<span class="crumb-sep">·</span>{% if is_edit %}수정{% else %}새 구매서{% endif %}</div>\r
    <h1 class="form-h1">\r
      {% if is_edit %}구매서 수정{% else %}새 구매서 작성{% endif %}\r
      {% if is_edit and purchase.header.doc_no %}\r
      <span class="form-id-chip mono">{{ purchase.header.doc_no }}</span>\r
      {% endif %}\r
      <span class="pill pill-warning form-status-chip">{% if is_edit %}수정중{% else %}작성중{% endif %}</span>\r
    </h1>\r
  </div>\r
</div>\r
\r
<form method="post" data-no-enter-submit\r
      {% if not is_edit %}data-draft-key="purchases-new"{% endif %}\r
      action="{% if is_edit %}/purchases/{{ purchase.header.id }}{% if embed %}?embed=1{% endif %}{% else %}/purchases{% if embed %}?embed=1{% endif %}{% endif %}">\r
  {# 발주서에서 가져와 만든 구매서면 그 발주서 ID 목록을 hidden 으로 전달.\r
     서버에서 purchase_header.from_order_ids 에 저장 → 발주서가 자동\r
     '입고완료' effective_status 로 계산된다. #}\r
  {% if purchase and purchase.header.from_order_ids %}\r
  <input type="hidden" name="from_order_ids" value="{{ purchase.header.from_order_ids }}">\r
  {% endif %}\r
  <section class="card">\r
    <div class="section-head">\r
      <h2>구매 정보 <span class="info-tip" title="거래처는 품목 표에서 라인별로 지정합니다.">?</span></h2>\r
    </div>\r
    {# 회계 프로그램식 헤더 — 라벨 왼쪽 고정폭 + 입력 오른쪽, 2열 정렬. #}\r
    <div class="form-rows">\r
      <label class="fr">\r
        <span class="t">구매일자</span>\r
        <input type="date" name="buy_date" required\r
               value="{% if purchase %}{{ purchase.header.buy_date or '' }}{% else %}{{ today }}{% endif %}">\r
      </label>\r
      <label class="fr">\r
        <span class="t">프로젝트</span>\r
        <input type="text" name="project_code" id="project_code" class="pair-code"\r
               list="dl-project-code" autocomplete="off"\r
               placeholder="코드 (자동)"\r
               value="{% if purchase %}{{ purchase.header.project_code or '' }}{% endif %}">\r
        <input type="text" name="project_name" id="project_name"\r
               list="dl-project-name" autocomplete="off" placeholder="프로젝트명"\r
               value="{% if purchase %}{{ purchase.header.project_name or '' }}{% endif %}">\r
      </label>\r
      <label class="fr">\r
        <span class="t">담당자</span>\r
        {% set default_mgr = (request.state.user.manager_name if request and request.state and request.state.user and request.state.user.manager_name is defined else '') or '' %}\r
        <input type="text" name="manager_name" list="dl-manager" autocomplete="off"\r
               value="{% if purchase %}{{ purchase.header.manager_name or '' }}{% else %}{{ default_mgr }}{% endif %}">\r
      </label>\r
      <label class="fr">\r
        <span class="t">구매번호</span>\r
        <input type="text" name="doc_no" placeholder="비우면 자동 배정 (예: BF-2026/05/22-01)"\r
               value="{% if purchase %}{{ purchase.header.doc_no or '' }}{% endif %}">\r
      </label>\r
      <label class="fr">\r
        <span class="t">지급예정일</span>\r
        <input type="date" name="pay_due" id="pay_due"\r
               value="{% if purchase %}{{ purchase.header.pay_due or '' }}{% else %}{{ today }}{% endif %}">\r
        <span class="cell-sub" id="pay-due-hint"></span>\r
      </label>\r
      <label class="fr">\r
        <span class="t">입고 장소</span>\r
        <input type="text" name="location" list="dl-location" autocomplete="off"\r
               placeholder="예: 본사창고 / 1공장"\r
               value="{% if purchase %}{{ purchase.header.location or '' }}{% endif %}">\r
      </label>\r
      <label class="fr">\r
        <span class="t">단가 방식</span>\r
        <select name="vat_mode" id="vat_mode">\r
          {% set mode = purchase.header.vat_mode if purchase else 'exclusive' %}\r
          <option value="exclusive" {% if mode != 'inclusive' %}selected{% endif %}>VAT 별도(공급가액)</option>\r
          <option value="inclusive" {% if mode == 'inclusive' %}selected{% endif %}>VAT 포함(총액)</option>\r
        </select>\r
      </label>\r
      <label class="fr">\r
        <span class="t">보내는 사업자</span>\r
        {% set cur_issuer = purchase.header.issuer if purchase else '' %}\r
        <select name="issuer">\r
          <option value="">— 선택 안 함 —</option>\r
          {% for s in issuers %}\r
          <option value="{{ s.name }}" {% if s.name == cur_issuer %}selected{% endif %}>\r
            {{ s.name }}{% if s.business_no %} ({{ s.business_no }}){% endif %}\r
          </option>\r
          {% endfor %}\r
        </select>\r
      </label>\r
      <label class="fr full">\r
        <span class="t">비고</span>\r
        <input type="text" name="note"\r
               value="{% if purchase %}{{ purchase.header.note or '' }}{% endif %}">\r
      </label>\r
    </div>\r
  </section>\r
\r
  <section class="card">\r
    <div class="section-head">\r
      <h2>구매 품목 <span class="info-tip" title="행 hover 시 입력 칸이 나타납니다. 행을 2개 이상 체크하면 일괄 적용 바가 나타납니다.">?</span></h2>\r
    </div>\r
\r
    {# 선택된 행에 일괄로 같은 값을 적용한다. 빈 칸은 무시. #}\r
    <div class="bulk-apply" id="bulk-apply">\r
      <span class="bulk-label">선택 행에 일괄 적용 →</span>\r
      <input type="text" data-target="line_vendor" placeholder="거래처">\r
      <input type="text" data-target="line_item"   placeholder="품목명">\r
      <input type="text" data-target="line_model"  placeholder="모델명">\r
      <input type="text" data-target="line_spec"   placeholder="규격">\r
      <input type="number" step="any" data-target="line_qty" placeholder="수량" class="num">\r
      <input type="number" step="any" data-target="line_unit_price" placeholder="단가" class="num">\r
      <button type="button" id="bulk-apply-btn" class="btn">적용</button>\r
    </div>\r
\r
    <table id="lines" class="lines-table" data-cols-key="purchase-lines">\r
      <thead>\r
        <tr>\r
          <th class="col-line-num">\r
            <label class="check-num" title="전체 선택">\r
              <input type="checkbox" class="check-all-lines">\r
              <span class="box">✓</span>\r
            </label>\r
          </th>\r
          <th>거래처</th>\r
          <th>품목명</th>\r
          <th>모델명</th>\r
          <th>규격</th>\r
          <th class="num">수량</th>\r
          <th class="num">단가</th>\r
          <th class="num">금액</th>\r
          <th class="num" title="자동 계산 (헤더 VAT 모드 기반)">VAT</th>\r
          <th>비고</th>\r
          <th></th>\r
        </tr>\r
      </thead>\r
      <tbody id="lines-body">\r
        {% if purchase %}\r
        {% for ln in purchase.lines %}\r
        <tr>\r
          <td class="col-line-num">\r
            <label class="check-num">\r
              <input type="checkbox" class="line-check">\r
              <span class="box">{{ loop.index }}</span>\r
            </label>\r
          </td>\r
          <td><input type="text" name="line_vendor" list="dl-vendor" autocomplete="off" value="{{ ln.vendor_name or '' }}"></td>\r
          <td><input type="text" name="line_item" list="dl-item" autocomplete="off" value="{{ ln.item_name or '' }}"></td>\r
          <td><input type="text" name="line_model" value="{{ ln.model or '' }}"></td>\r
          <td><input type="text" name="line_spec" value="{{ ln.spec or '' }}"></td>\r
          <td><input type="number" name="line_qty" step="any" class="num qty" value="{{ ln.qty }}"></td>\r
          <td>\r
            <input type="number" name="line_unit_price" step="any" class="num price" value="{{ ln.unit_price }}">\r
            <div class="price-hint"></div>\r
          </td>\r
          <td class="num amount">{{ ln.amount | comma }}</td>\r
          <td class="num vat-cell">{{ ln.vat_amount | comma if ln.vat_amount is defined else 0 }}</td>\r
          <td><input type="text" name="line_note" value="{{ ln.note or '' }}"></td>\r
          <td><button type="button" class="del" title="줄 삭제">✕</button></td>\r
        </tr>\r
        {% endfor %}\r
        {% endif %}\r
      </tbody>\r
      <tfoot>\r
        <tr class="lines-total-row">\r
          <td class="col-line-num"></td>\r
          <td colspan="4" class="lt-label">합계</td>\r
          <td class="num" id="ft-qty">0</td>\r
          <td class="num"></td>\r
          <td class="num" id="ft-supply">0</td>\r
          <td class="num" id="ft-vat">0</td>\r
          <td class="lt-grand"><b id="ft-grand">0</b></td>\r
          <td></td>\r
        </tr>\r
      </tfoot>\r
    </table>\r
    <button type="button" id="add-line" class="btn ghost">+ 품목 줄 추가</button>\r
  </section>\r
\r
  {% if is_edit %}\r
  {# 지불 기록 — 분할 지급. 누계가 총액에 도달하면 status 자동 '정산'. #}\r
  <section class="card payments-card" id="payments-card"\r
           data-purchase-id="{{ purchase.header.id }}">\r
    <div class="section-head">\r
      <h2>지불 기록</h2>\r
      <div class="section-sub">\r
        선금·잔금 분할 지급 지원. 누계가 총액에 도달하면 상태가 자동으로 '정산' 됩니다.\r
        전체 채무는 <a href="/payables" target="_top">미지급 관리</a>에서.\r
      </div>\r
    </div>\r
    <div class="pay-summary" id="pay-summary"></div>\r
    <table class="lines-table no-resize pay-table">\r
      <thead>\r
        <tr>\r
          <th style="width:110px">지불일</th>\r
          <th style="width:130px">금액</th>\r
          <th style="width:110px">방법</th>\r
          <th>메모</th>\r
          <th style="width:90px">기록자</th>\r
          <th style="width:40px"></th>\r
        </tr>\r
      </thead>\r
      <tbody id="pay-list"><tr><td colspan="6" class="empty">불러오는 중…</td></tr></tbody>\r
    </table>\r
    <div class="pay-form">\r
      <input type="date" id="pay-date">\r
      <input type="text" id="pay-amount" inputmode="numeric" placeholder="금액">\r
      <input type="text" id="pay-method" list="dl-pay-method" placeholder="방법" style="width:110px">\r
      <datalist id="dl-pay-method">\r
        <option value="계좌이체"><option value="현금"><option value="법인카드"><option value="어음">\r
      </datalist>\r
      <input type="text" id="pay-note" placeholder="메모 (선택)" style="flex:1">\r
      <button type="button" id="pay-add" class="btn">지불 추가</button>\r
    </div>\r
  </section>\r
  {% endif %}\r
\r
  <div class="form-foot-bar" id="vat-summary">\r
    <div class="foot-totals">\r
      <div class="foot-total-item"><span>공급가액</span><b id="sum-supply" class="mono">0</b></div>\r
      <div class="foot-total-item"><span>부가세 (10%)</span><b id="sum-vat" class="mono">0</b></div>\r
      <div class="foot-total-item foot-grand"><span>총 합계</span><b id="sum-total" class="mono">0</b></div>\r
    </div>\r
    <div class="foot-actions">\r
      {# 신규 모드에서만 — 발주 picker 모달 열기 #}\r
      {% if not is_edit %}\r
      <button type="button" id="open-pick-order" class="btn ghost"\r
              title="발주서 1건을 골라 폼을 채웁니다">\r
        발주에서 불러오기\r
      </button>\r
      {% endif %}\r
      <a href="{% if is_edit %}/purchases/{{ purchase.header.id }}{% if embed %}?embed=1{% endif %}{% else %}/purchases{% if embed %}?embed=1{% endif %}{% endif %}" class="btn ghost cancel-link">취소</a>\r
      <button type="submit" class="btn">{% if is_edit %}저장{% else %}구매서 생성{% endif %}</button>\r
    </div>\r
  </div>\r
</form>\r
\r
{# 자동완성 후보. 프로젝트 코드 datalist는 옆에 이름을 함께 보여준다. #}\r
<datalist id="dl-project-code">\r
  {% for p in projects %}<option value="{{ p.code }}">{{ p.name }}</option>{% endfor %}\r
</datalist>\r
<datalist id="dl-project-name">\r
  {% for p in projects %}<option value="{{ p.name }}">{% endfor %}\r
</datalist>\r
<datalist id="dl-manager">\r
  {% for v in suggest.manager %}<option value="{{ v }}">{% endfor %}\r
</datalist>\r
<datalist id="dl-location">\r
  {% for v in suggest.location %}<option value="{{ v }}">{% endfor %}\r
</datalist>\r
<datalist id="dl-vendor">\r
  {% for v in suggest.vendor %}<option value="{{ v }}">{% endfor %}\r
</datalist>\r
<datalist id="dl-item">\r
  {# 마스터에 규격이 등록돼 있으면 옵션 옆에 [규격]을 함께 보여 준다(브라우저가 옵션 라벨로 표시). #}\r
  {% for v in suggest.item %}\r
  {% set spec = suggest.item_specs.get(v) %}\r
  <option value="{{ v }}">{% if spec %}[{{ spec }}]{% endif %}</option>\r
  {% endfor %}\r
</datalist>\r
\r
<template id="line-template">\r
  <tr>\r
    <td class="col-line-num">\r
      <label class="check-num">\r
        <input type="checkbox" class="line-check">\r
        <span class="box"></span>\r
      </label>\r
    </td>\r
    <td><input type="text" name="line_vendor" list="dl-vendor" autocomplete="off"></td>\r
    <td><input type="text" name="line_item" list="dl-item" autocomplete="off"></td>\r
    <td><input type="text" name="line_model"></td>\r
    <td><input type="text" name="line_spec"></td>\r
    <td><input type="number" name="line_qty" step="any" class="num qty"></td>\r
    <td>\r
      <input type="number" name="line_unit_price" step="any" class="num price">\r
      <div class="price-hint"></div>\r
    </td>\r
    <td class="num amount">0</td>\r
    <td class="num vat-cell">0</td>\r
    <td><input type="text" name="line_note"></td>\r
    <td><button type="button" class="del" title="줄 삭제">✕</button></td>\r
  </tr>\r
</template>\r
\r
  <script type="application/json" id="purchase-form-boot">{{ {\r
    "itemDetails": suggest.item_details,\r
    "vendorPaymentTerms": vendor_payment_terms,\r
    "projects": projects,\r
    "isNew": (false if purchase else true),\r
    "isEmbed": (true if embed else false)\r
  } | tojson }}<\/script>\r
  <script src="/static/js/pages/_doc-form.js?v={{ static_version() }}"><\/script>\r
<script src="/static/js/pages/purchase-form.js?v={{ static_version() }}"><\/script>\r
\r
<script src="/static/js/pages/purchase-payments.js?v={{ static_version() }}"><\/script>\r
{% endblock %}\r
`,"purchase_list.html":`{% extends "base.html" %}\r
{% block title %}구매서 목록 · buyflow{% endblock %}\r
{% block content %}\r
<div class="list-page">\r
\r
<div class="page-head">\r
  <div class="title-block">\r
    <div class="crumbs">발주 · 구매<span class="crumb-sep">›</span><span>구매서</span></div>\r
    <h1>구매서 <span class="tag-count">{{ purchases | length }}</span></h1>\r
  </div>\r
  {# 시안: 우상단은 '새로 만들기·내보내기', 하단 바는 '선택한 것 처리'. #}\r
  <div class="page-actions">\r
    {% if can(user, 'audit') %}\r
    <a href="/audit-log" class="btn ghost modal-link">활동 로그</a>\r
    {% endif %}\r
    <a href="/purchases/export.xlsx?status={{ status }}" class="btn ghost"\r
       title="현재 탭의 구매서를 Excel(.xlsx)로 내려받기"><span class="i i-excel"></span> Excel 내려받기</a>\r
    <a href="/purchases/new" class="btn modal-link">+ 새 구매서 <span class="kbd">F2</span></a>\r
  </div>\r
</div>\r
\r
<div class="status-tabs">\r
  <a href="/purchases?status=all"      class="tab {% if status == 'all' %}is-active{% endif %}">전체 <span class="tab-count">{{ counts.all }}</span></a>\r
  <a href="/purchases?status=입고대기" class="tab {% if status == '입고대기' %}is-active{% endif %}">입고대기 <span class="tab-count">{{ counts['입고대기'] }}</span></a>\r
  <a href="/purchases?status=입고"     class="tab {% if status == '입고' %}is-active{% endif %}">입고 <span class="tab-count">{{ counts['입고'] }}</span></a>\r
  <a href="/purchases?status=출하"     class="tab {% if status == '출하' %}is-active{% endif %}">출하 <span class="tab-count">{{ counts['출하'] }}</span></a>\r
  <a href="/purchases?status=정산"     class="tab {% if status == '정산' %}is-active{% endif %}">정산 <span class="tab-count">{{ counts['정산'] }}</span></a>\r
  <button type="button" class="filter-hint"><span class="i i-search"></span> 검색 <span class="kbd">F3</span></button>\r
</div>\r
\r
<div class="filter-row">\r
  <div class="filter-input-cell">\r
    <span class="filter-input-label">거래처</span>\r
    <span class="chip-stack" data-target="vendor"></span>\r
    <input type="text" list="dl-vendor-filter" data-filter-input="vendor" enterkeyhint="search"\r
           placeholder="입력 후 Enter">\r
  </div>\r
  <datalist id="dl-vendor-filter">\r
    {% for v in filter_choices.vendors %}<option value="{{ v }}">{% endfor %}\r
  </datalist>\r
\r
  <div class="filter-input-cell">\r
    <span class="filter-input-label">프로젝트</span>\r
    <span class="chip-stack" data-target="project"></span>\r
    <input type="text" list="dl-project-filter" data-filter-input="project" enterkeyhint="search"\r
           placeholder="입력 후 Enter">\r
  </div>\r
  <datalist id="dl-project-filter">\r
    {% for p in filter_choices.projects %}<option value="{{ p.project_name }}">{% endfor %}\r
  </datalist>\r
\r
  <div class="filter-input-cell">\r
    <span class="filter-input-label">담당자</span>\r
    <span class="chip-stack" data-target="manager"></span>\r
    <input type="text" list="dl-manager-filter" data-filter-input="manager" enterkeyhint="search"\r
           placeholder="입력 후 Enter">\r
  </div>\r
  <datalist id="dl-manager-filter">\r
    {% for m in filter_choices.managers %}<option value="{{ m }}">{% endfor %}\r
  </datalist>\r
\r
  <div class="filter-input-cell">\r
    <span class="filter-input-label">품목명</span>\r
    <span class="chip-stack" data-target="item"></span>\r
    <input type="text" list="dl-item-filter" data-filter-input="item" enterkeyhint="search"\r
           placeholder="입력 후 Enter">\r
  </div>\r
  <datalist id="dl-item-filter">\r
    {% for i in filter_choices.item_names %}<option value="{{ i }}">{% endfor %}\r
  </datalist>\r
\r
  <div class="chip-date" data-filter="date">\r
    <input type="date" class="date-from">\r
    <span class="chip-date-sep">~</span>\r
    <input type="date" class="date-to">\r
  </div>\r
\r
  <span class="sort-info" style="margin-left:auto">정렬\r
    <select class="sort-select">\r
      <option value="date-desc">구매일자 ↓</option>\r
      <option value="date-asc">구매일자 ↑</option>\r
      <option value="amount-desc">합계금액 ↓</option>\r
      <option value="amount-asc">합계금액 ↑</option>\r
      <option value="vendor-asc">거래처 가나다</option>\r
    </select>\r
  </span>\r
</div>\r
\r
{% if purchases %}\r
{# 목록 검색·필터는 받은 줄 안에서만 돌아서, 일부만 받았으면 못 찾을 수 있다고 알려야 한다. #}\r
{% if purchases_total is defined and purchases | length < purchases_total %}\r
<p class="card-sub">최근 {{ purchases | length }}건만 표시 · 검색도 이 안에서만 됨 · <a data-full-list href="/purchases?status={{ status | urlencode }}&full=1">전체 {{ purchases_total }}건 불러오기</a></p>\r
{% endif %}\r
<div class="list-card">\r
<table class="list-table ph-cards one-line" data-cols-key="purchases-list">\r
  <thead>\r
    <tr>\r
      {# 헤더 폭 기본값 — 발주 목록과 동일 폭으로 통일. 드래그로 변경 시\r
         localStorage(\`colWidths:purchases-list\`) 가 우선 적용된다. #}\r
      <th class="col-num" style="width: 50px">\r
        <label class="check-num" title="전체 선택">\r
          <input type="checkbox" class="check-all">\r
          <span class="box">✓</span>\r
        </label>\r
      </th>\r
      <th class="col-doc-no" style="width: 129px">구매번호</th>\r
      <th class="ph-hide" style="width: 96px">사업자</th>\r
      <th style="width: 13%">거래처</th>\r
      <th>프로젝트</th>\r
      <th>품목</th>\r
      <th class="num col-count ph-hide" style="width: 56px">품목 수</th>\r
      <th class="num col-amount" style="width: 110px">금액</th>\r
      <th class="col-due ph-hide" style="width: 96px">지급예정일</th>\r
      <th style="width: 108px">상태</th>\r
      <th class="col-manager ph-hide" style="width: 73px">담당</th>\r
      <th class="col-actions-mini ph-hide" style="width: 110px" title="기안 / 인쇄">액션</th>\r
    </tr>\r
  </thead>\r
  <tbody>\r
    {% for p in purchases %}\r
    <tr data-vendor="{{ p.vendors or '' }}"\r
        data-project="{{ p.project_name or '' }}"\r
        data-manager="{{ p.manager_name or '' }}"\r
        data-item="{{ p.items_concat or '' }}"\r
        data-date="{{ p.buy_date or '' }}"\r
        data-amount="{{ p.grand_total or p.total_amount or 0 }}">\r
      <td class="col-num">\r
        <label class="check-num">\r
          <input type="checkbox" class="row-check"\r
                 value="{{ p.id }}" data-amount="{{ p.grand_total or p.total_amount or 0 }}">\r
          <span class="box">{{ loop.index }}</span>\r
        </label>\r
      </td>\r
      <td class="c-doc">\r
        <a href="/purchases/{{ p.id }}/edit" class="row-link">{{ p.doc_no }}</a>\r
        {% if p.auto_generated %}\r
        <span class="pill pill-info" style="margin-left:6px; font-size:11px"\r
              title="발주서 메일 발송 시 자동 생성된 구매서">자동</span>\r
        {% endif %}\r
      </td>\r
      <td class="ph-hide">{{ p.issuer or "" }}</td>\r
      <td class="c-vendor">{{ p.vendors or "" }}</td>\r
      <td class="c-project">\r
        {{ p.project_name or "" }}\r
        {% if p.project_code %}<span class="cell-sub mono">· {{ p.project_code }}</span>{% endif %}\r
      </td>\r
      <td class="c-item">{{ p.first_item or "" }}{% if p.first_spec %} <span class="muted">[{{ p.first_spec }}]</span>{% endif %}</td>\r
      <td class="num ph-hide">{{ (p.ordered_qty or 0) | comma }}</td>\r
      <td class="num c-amount">\r
        {{ (p.grand_total or p.total_amount) | comma }}\r
      </td>\r
      <td class="c-due" data-ph="지급 ">{{ p.pay_due or "" }}</td>\r
      <td class="col-status">\r
        {# 셀 자체를 select 로 두고 onchange로 즉시 저장. #}\r
        <select class="status-select status-{{ p.status or '입고대기' }}"\r
                data-id="{{ p.id }}">\r
          {% for s in ['입고대기', '입고', '출하', '정산'] %}\r
          <option value="{{ s }}" {% if (p.status or '입고대기') == s %}selected{% endif %}>{{ s }}</option>\r
          {% endfor %}\r
        </select>\r
      </td>\r
      <td class="ph-hide">{{ p.manager_name or "" }}</td>\r
      <td class="col-actions-mini ph-hide">\r
        <div class="actions-mini">\r
          <button type="button"\r
                  class="act-icon draft-toggle {% if p.drafted %}is-on{% endif %}"\r
                  data-id="{{ p.id }}" data-kind="purchases"\r
                  title="{% if p.drafted %}기안 ✓ {{ p.drafted_by or '(미인증)' }} · {{ (p.drafted_at or '')[:16] | replace('T', ' ') }}{% else %}그룹웨어 기안 표시{% endif %}">\r
            {% if p.drafted %}✓{% else %}○{% endif %}\r
          </button>\r
        </div>\r
      </td>\r
    </tr>\r
    {% endfor %}\r
  </tbody>\r
</table>\r
</div>\r
\r
<div class="action-bar">\r
  <div class="action-bar-l">\r
    <span class="kbd">⌘</span>\r
    <span><b id="selected-count">0</b>건 선택됨 · 합계 <b id="selected-sum">0</b></span>\r
    <div class="selection-dep" style="display:inline-flex; gap:6px; margin-left:10px">\r
      <button type="button" class="btn ghost" id="selection-clear">선택해제</button>\r
      <button type="button" class="btn" id="bulk-inbound"><span class="i i-box"></span> 일괄 입고</button>\r
      <button type="button" class="btn" id="bulk-settle">일괄 정산</button>\r
      <button type="button" class="btn ghost" id="bulk-drafted"\r
              data-url="/purchases/bulk-drafted"\r
              title="선택한 구매서들의 그룹웨어 기안 일괄 표시">✓ 기안 표시</button>\r
      <button type="button" class="btn ghost" id="bulk-edit"\r
              title="선택한 구매서들의 담당자·프로젝트·거래처 등을 한 번에 변경">일괄 수정</button>\r
      <button type="button" class="btn ghost" id="bulk-delete" data-kind="purchases">선택 삭제</button>\r
    </div>\r
  </div>\r
</div>\r
\r
<script>\r
  // 선택 개수·합계·전체 선택·선택해제는 core/10-row-select.js (발주·구매 공통).\r
  // 상태 셀(.status-select) 변경 시 즉시 서버에 반영 + 색 갱신.\r
  // 저장 실패면 이전 값으로 되돌린다 — 예전엔 실패해도 색만 바뀌어\r
  // 서버와 화면이 어긋난 채(입고/정산 오표시) 남았다.\r
  document.addEventListener('focusin', (e) => {\r
    if (e.target.classList?.contains('status-select')) {\r
      e.target.dataset.prev = e.target.value;\r
    }\r
  });\r
  document.addEventListener('change', async (e) => {\r
    if (!e.target.classList.contains('status-select')) return;\r
    const sel = e.target;\r
    const body = new URLSearchParams({status: sel.value});\r
    let ok = false;\r
    try {\r
      const r = await fetch(\`/purchases/\${sel.dataset.id}/status\`, {method: 'POST', body});\r
      ok = r.ok;\r
    } catch (_) {}\r
    if (!ok) {\r
      if (sel.dataset.prev) sel.value = sel.dataset.prev;\r
      if (window.toast) window.toast({ msg: '상태 저장 실패 — 다시 시도하세요.', kind: 'error' });\r
      else notify('상태 저장 실패');\r
      return;\r
    }\r
    sel.dataset.prev = sel.value;\r
    ['입고대기','입고','출하','정산'].forEach((s) => sel.classList.remove('status-' + s));\r
    sel.classList.add('status-' + sel.value);\r
  });\r
  // 일괄 상태 변경 (입고 / 정산).\r
  async function bulkStatus(newStatus) {\r
    const ids = [...document.querySelectorAll('.row-check:checked')].map((c) => c.value);\r
    if (ids.length === 0) { notify('구매서를 먼저 선택하세요.', 'warning'); return; }\r
    if (!(await appConfirm(\`\${ids.length}건 상태를 '\${newStatus}' 로 변경할까요?\`))) return;\r
    const body = new URLSearchParams({ids: ids.join(','), status: newStatus});\r
    const r = await fetch('/purchases/bulk-status', { method: 'POST', body }).catch(() => null);\r
    if (!r || !r.ok) { notify('일괄 상태 변경 실패 — 다시 시도하세요.'); return; }\r
    reloadKeepScroll();\r
  }\r
  document.getElementById('bulk-inbound').addEventListener('click', () => bulkStatus('입고'));\r
  document.getElementById('bulk-settle').addEventListener('click', () => bulkStatus('정산'));\r
\r
  // 일괄 수정 — 선택 전표의 헤더 필드·거래처를 모달 폼에서 한 번에 변경.\r
  document.getElementById('bulk-edit').addEventListener('click', () => {\r
    const ids = [...document.querySelectorAll('.row-check:checked')].map((c) => c.value);\r
    if (ids.length === 0) { notify('구매서를 먼저 선택하세요.', 'warning'); return; }\r
    const url = '/purchases/bulk-edit/form?embed=1&ids=' + encodeURIComponent(ids.join(','));\r
    if (typeof window.openEditModal !== 'function' || !window.openEditModal(url)) {\r
      window.open(url, '_blank');\r
    }\r
  });\r
<\/script>\r
{% else %}\r
<div class="empty-state">\r
  <span class="empty-icon i i-cart"></span>\r
  <h3>{% if status == 'all' %}아직 구매서가 없습니다{% else %}이 상태의 구매서가 없습니다{% endif %}</h3>\r
  <p>\r
    {% if status == 'all' %}\r
      발주서에서 가져오거나 새 구매서를 직접 입력하세요.\r
    {% else %}\r
      <a href="/purchases?status=all">전체 탭</a>에서 다른 상태의 구매서를 볼 수 있습니다.\r
    {% endif %}\r
  </p>\r
  {% if status == 'all' %}\r
  <div class="empty-actions">\r
    <a href="/purchases/new" class="btn modal-link">+ 첫 구매서 입력 <span class="kbd">F2</span></a>\r
  </div>\r
  {% endif %}\r
</div>\r
{% endif %}\r
\r
</div>{# /.list-page #}\r
{% endblock %}\r
`,"purchase_pick_order.html":`{% extends "base.html" %}\r
{% block title %}발주내역에서 불러오기 · buyflow{% endblock %}\r
{% block content %}\r
<div class="pick-order">\r
  <div class="pick-order-head">\r
    <div class="crumbs">구매 입력 · 발주 연결</div>\r
    <h2 class="pick-order-title">발주내역에서 불러오기</h2>\r
  </div>\r
\r
  <div class="pick-order-toolbar">\r
    <div class="search-box">\r
      <span class="i i-search"></span>\r
      <input type="text" id="pick-q" placeholder="발주번호, 공급사, 품목으로 검색…"\r
             value="{{ q or '' }}" autocomplete="off">\r
    </div>\r
    <label class="pick-only-open">\r
      <input type="checkbox" id="pick-only-open" {% if only_open %}checked{% endif %}>\r
      <span>미입고 발주만</span>\r
    </label>\r
  </div>\r
\r
  {% if orders %}\r
  {# 헤더 폭 기본값(드래그로 변경 시 localStorage \`colWidths:pick-order\` 우선).\r
     프로젝트/품목/발주금액은 폭 미지정 — 남은 공간에 균등 분배. #}\r
  <table class="list-table list-auto pick-order-table" data-cols-key="pick-order">\r
    <thead>\r
      <tr>\r
        <th style="width: 118px">발주번호</th>\r
        <th style="width: 310px">공급사</th>\r
        <th>프로젝트</th>\r
        <th class="num">품목</th>\r
        <th class="num">발주금액</th>\r
        <th style="width: 49px">납기</th>\r
        <th style="width: 90px">상태</th>\r
        <th style="width: 66px"></th>\r
      </tr>\r
    </thead>\r
    <tbody>\r
      {% set es_label = order_status_label %}\r
      {% set es_pill = order_status_pill %}\r
      {% for o in orders %}\r
      {% set es = o.effective_status %}\r
      <tr class="pick-row" data-order-id="{{ o.id }}">\r
        <td class="mono">{{ o.doc_no }}</td>\r
        <td>\r
          {{ o.first_vendor or o.vendors or '' }}\r
          {% if o.first_vendor_code %}\r
          <div class="cell-sub mono">{{ o.first_vendor_code }}</div>\r
          {% endif %}\r
        </td>\r
        <td>{{ o.project_name or '' }}</td>\r
        <td class="num">{{ o.line_count }}품목</td>\r
        <td class="num mono">{{ (o.grand_total or o.total_amount or 0) | comma }}</td>\r
        <td class="mono">{{ o.due_date or '' }}</td>\r
        <td>\r
          <span class="pill {{ es_pill.get(es, 'pill-neutral') }}">{{ es_label.get(es, es) }}</span>\r
        </td>\r
        <td class="num">\r
          <button type="button" class="btn pick-btn" data-order-id="{{ o.id }}">선택</button>\r
        </td>\r
      </tr>\r
      {% endfor %}\r
    </tbody>\r
  </table>\r
  {% else %}\r
  <p class="empty">조건에 맞는 발주서가 없습니다.</p>\r
  {% endif %}\r
\r
  <div class="pick-order-foot">\r
    <span class="muted">{{ orders | length }} 건 · 행을 클릭하면 구매 품목으로 불러옵니다</span>\r
    <button type="button" class="btn ghost" id="pick-close">닫기</button>\r
  </div>\r
</div>\r
\r
<script>\r
  // 발주 행 / "선택" 버튼 클릭 — 부모(구매 신규 폼) 의 src 를 from_order\r
  // 모드로 변경 후 picker 모달 닫는다. 풀페이지에선 top.location 이동.\r
  function pickOrder(orderId) {\r
    if (!orderId) return;\r
    try {\r
      const topWin = window.top;\r
      const topDoc = topWin.document;\r
      const editFrame = topDoc.getElementById('edit-frame');\r
      const targetUrl = '/purchases/new?from_order=' + encodeURIComponent(orderId);\r
      if (editFrame && (editFrame.src || '').includes('embed=1')) {\r
        // 모달 안에서 진입 — 부모 iframe 만 src 변경.\r
        // 예고 없는 load 는 '폼 제출 끝'으로 보고 모달이 닫히므로(11-modal.js) 먼저 예고한다\r
        if (topWin.keepModalOnNextLoad) topWin.keepModalOnNextLoad(editFrame);\r
        editFrame.src = targetUrl + '&embed=1';\r
      } else {\r
        // 풀페이지 — 전체 navigate\r
        topWin.location.href = targetUrl;\r
      }\r
    } catch (_) { /* cross-origin 등 무시 */ }\r
    // picker 자체(stacked dialog) 닫기\r
    const myDlg = window.frameElement?.closest('dialog');\r
    if (myDlg) myDlg.close();\r
  }\r
  document.addEventListener('click', (e) => {\r
    const btn = e.target.closest('.pick-btn');\r
    if (btn) {\r
      e.preventDefault();\r
      pickOrder(btn.dataset.orderId);\r
      return;\r
    }\r
    // 행 자체 클릭으로도 동일 동작 (시안 안내문: "행을 클릭하면...")\r
    const row = e.target.closest('.pick-row');\r
    if (row) {\r
      e.preventDefault();\r
      pickOrder(row.dataset.orderId);\r
    }\r
  });\r
  // 닫기 버튼\r
  document.getElementById('pick-close')?.addEventListener('click', () => {\r
    const dlg = window.frameElement?.closest('dialog');\r
    if (dlg) dlg.close();\r
  });\r
\r
  // 검색 input · 미입고 체크박스 → 같은 picker 페이지로 query 갱신 reload\r
  function reloadWithFilters() {\r
    const q = document.getElementById('pick-q').value.trim();\r
    const only = document.getElementById('pick-only-open').checked ? 1 : 0;\r
    const p = new URLSearchParams();\r
    if (q) p.set('q', q);\r
    p.set('only_open', String(only));\r
    p.set('embed', '1');\r
    window.location.search = '?' + p.toString();\r
  }\r
  let qDebounce;\r
  document.getElementById('pick-q')?.addEventListener('input', () => {\r
    clearTimeout(qDebounce);\r
    qDebounce = setTimeout(reloadWithFilters, 250);\r
  });\r
  document.getElementById('pick-only-open')?.addEventListener('change', reloadWithFilters);\r
<\/script>\r
{% endblock %}\r
`,"sales_list.html":`{% extends "base.html" %}\r
{% block title %}수주 · buyflow{% endblock %}\r
{% block content %}\r
<div class="list-page">\r
\r
<div class="page-head">\r
  <div class="title-block">\r
    <div class="crumbs">발주 · 구매<span class="crumb-sep">›</span><span>수주</span></div>\r
    <h1>수주 <span class="cell-sub">발주처(고객) 주문 — 프로젝트 손익의 매출 축</span></h1>\r
  </div>\r
  <div class="page-actions">\r
    <a href="/sales/new" class="btn modal-link">+ 새 수주</a>\r
  </div>\r
</div>\r
\r
<div class="kpi-row">\r
  <div class="kpi-card">\r
    <div class="kpi-label">수주 전표</div>\r
    <div class="kpi-value">{{ kpi.count }}<span class="kpi-unit">건</span></div>\r
  </div>\r
  <div class="kpi-card">\r
    <div class="kpi-label">공급가 합계</div>\r
    <div class="kpi-value">{{ kpi.supply_sum | comma }}<span class="kpi-unit">원</span></div>\r
    <div class="kpi-sub">손익(/profit)의 매출 축으로 집계</div>\r
  </div>\r
  <div class="kpi-card">\r
    <div class="kpi-label">총액 합계 (VAT 포함)</div>\r
    <div class="kpi-value">{{ kpi.grand_sum | comma }}<span class="kpi-unit">원</span></div>\r
  </div>\r
</div>\r
\r
{% if rows %}\r
<div class="list-card">\r
<table class="list-table no-resize ph-cards one-line">\r
  <thead>\r
    <tr>\r
      <th style="width:44px">#</th>\r
      <th>수주번호</th>\r
      <th style="text-align:left">프로젝트</th>\r
      <th style="text-align:left">발주처</th>\r
      <th style="text-align:left">품목</th>\r
      <th class="num">품목 수</th>\r
      <th class="num">총액</th>\r
      <th>납기</th>\r
      <th>담당자</th>\r
    </tr>\r
  </thead>\r
  <tbody>\r
    {% for r in rows %}\r
    <tr>\r
      <td class="mono cell-sub ph-hide">{{ loop.index }}</td>\r
      <td class="c-doc">{# 전시관: 수주 수정 화면 대신 그 사업 화면으로 #}<a href="/projects/{{ r.project_code }}" class="row-link mono">{{ r.doc_no }}</a>{{ r.sale_date | date_note(r.doc_no) }}</td>\r
      <td class="c-project" style="text-align:left">{{ r.project_name or '' }}</td>\r
      <td class="c-vendor" style="text-align:left"><b>{{ r.customer_name or '' }}</b></td>\r
      <td class="c-item" style="text-align:left">\r
        {{ r.first_item or '' }}\r
        {% if r.line_count > 1 %}<span class="cell-sub">외 {{ r.line_count - 1 }}건</span>{% endif %}\r
      </td>\r
      <td class="num mono ph-hide">{{ r.line_count }}</td>\r
      <td class="num mono c-amount"><b>{{ r.grand_total | comma }}</b></td>\r
      <td class="mono c-due" data-ph="납기 ">{{ r.due_date or '' }}</td>\r
      <td class="ph-hide">{{ r.manager_name or '' }}</td>\r
    </tr>\r
    {% endfor %}\r
  </tbody>\r
</table>\r
</div>\r
{% else %}\r
<div class="empty-state">\r
  <span class="empty-icon i i-doc-check"></span>\r
  <h3>아직 수주가 없습니다</h3>\r
  <p>발주처(고객)에게서 받은 주문을 입력하면, 프로젝트 손익(/profit)의\r
     수주금액이 전표 기반으로 자동 집계됩니다.</p>\r
</div>\r
{% endif %}\r
\r
</div>\r
{% endblock %}\r
`,"share.html":`<!doctype html>\r
<html lang="ko">\r
<head>\r
<meta charset="utf-8">\r
<meta name="viewport" content="width=device-width, initial-scale=1">\r
<meta name="robots" content="noindex">\r
<title>입고 현황</title>\r
<style>\r
  :root { --bg:#f6f7f9; --card:#fff; --ink:#1d2330; --sub:#667085; --line:#e4e7ec;\r
          --late:#c0392b; --late-bg:#fdecea; --soon:#8a6100; --soon-bg:#fff4d6;\r
          --before:#9b2c54; --before-bg:#fbe8ef; --ordered:#1f4e9b; --ordered-bg:#e6efff;\r
          --done:#1e7a46; --done-bg:#e3f5ea; }\r
  @media (prefers-color-scheme: dark) { :root { --bg:#14171c; --card:#1d2128; --ink:#e7eaf0; --sub:#98a2b3; --line:#2e3440;\r
          --late:#ff8a7a; --late-bg:#3a1f1c; --soon:#f2c45a; --soon-bg:#33290f; --before:#f39abb; --before-bg:#3a1d29;\r
          --ordered:#8fb5ff; --ordered-bg:#1c2a44; --done:#7fd6a2; --done-bg:#183324; } }\r
  * { box-sizing: border-box; }\r
  body { margin:0; background:var(--bg); color:var(--ink); font:15px/1.5 "Malgun Gothic","Apple SD Gothic Neo",sans-serif; }\r
  .wrap { max-width:860px; margin:0 auto; padding:16px; }\r
  h1 { font-size:20px; margin:0 0 2px; }\r
  .made { color:var(--sub); font-size:13px; margin:0 0 12px; }\r
  .tabs { display:flex; gap:8px; margin:0 0 14px; }\r
  .tabs a { flex:1; text-align:center; padding:10px; border-radius:10px; border:1px solid var(--line);\r
            background:var(--card); color:var(--ink); text-decoration:none; font-weight:600; }\r
  .tabs a.on { background:var(--ink); color:var(--bg); border-color:var(--ink); }\r
  h2 { font-size:16px; margin:18px 0 8px; }\r
  h2 small { color:var(--sub); font-weight:400; font-size:13px; }\r
  .card { background:var(--card); border:1px solid var(--line); border-radius:10px; padding:10px 12px; margin:0 0 8px; }\r
  .row1 { display:flex; gap:8px; align-items:baseline; flex-wrap:wrap; }\r
  .eta { font-weight:700; white-space:nowrap; }\r
  .src { color:var(--sub); font-size:12px; white-space:nowrap; }\r
  .item { font-weight:600; overflow-wrap:anywhere; }\r
  .meta { color:var(--sub); font-size:13px; overflow-wrap:anywhere; }\r
  .pill { display:inline-block; padding:1px 8px; border-radius:99px; font-size:12px; font-weight:700; white-space:nowrap; }\r
  .p-지남 { color:var(--late); background:var(--late-bg); }\r
  .p-7일 { color:var(--soon); background:var(--soon-bg); }\r
  .p-발주전 { color:var(--before); background:var(--before-bg); }\r
  .p-발주함, .p-일부입고 { color:var(--ordered); background:var(--ordered-bg); }\r
  .p-입고완료, .p-재고로충당 { color:var(--done); background:var(--done-bg); }\r
  details.card { padding:0; }\r
  details.card > summary { padding:12px; cursor:pointer; list-style:none; }\r
  details.card > summary::-webkit-details-marker { display:none; }\r
  details.card > summary .pname { font-weight:700; overflow-wrap:anywhere; }\r
  details.card > summary .counts { display:flex; gap:6px; flex-wrap:wrap; margin-top:4px; }\r
  .lines { border-top:1px solid var(--line); }\r
  .ln { padding:8px 12px; border-bottom:1px solid var(--line); }\r
  .ln:last-child { border-bottom:0; }\r
  .empty { color:var(--sub); }\r
  .foot { color:var(--sub); font-size:13px; margin-top:20px; }\r
</style>\r
</head>\r
<body>\r
<div class="wrap">\r
  <h1>입고 현황</h1>\r
  <p class="made">구매팀 바플에서 자동으로 보여 줌 · {{ made }} 기준 · 새로고침하면 최신</p>\r
  <nav class="tabs">\r
    <a href="?v=date" class="{{ 'on' if v == 'date' }}">날짜별</a>\r
    <a href="?v=project" class="{{ 'on' if v == 'project' }}">사업별</a>\r
  </nav>\r
\r
{% if v == 'date' %}\r
  {% if schedule %}\r
  <h2>사업 일정 <small>조립·출고·설치 예정 · 구매팀이 적은 날</small></h2>\r
  {% for s in schedule %}\r
  <div class="card">\r
    <div class="row1"><span class="eta">{{ s.date[5:] | replace('-', '/') }}</span><span class="item">{{ s.kind }}</span>\r
      {% if s.late %}<span class="pill p-지남">지남</span>{% endif %}</div>\r
    <div class="meta">{{ s.project }}</div>\r
  </div>\r
  {% endfor %}\r
  {% endif %}\r
  {% for when, title, hint in (('지남', '예정일 지남', '입고 기록이 아직 없음. 왔으면 구매팀에 알려 주세요'),\r
                               ('7일 안', '7일 안에 들어올 것', ''), ('그 뒤', '그 뒤', ''),\r
                               ('구매 전', '구매 전', '발주서만 먼저 쓰고 아직 안 산 것')) %}\r
  {% set rows = dates | selectattr('when', 'equalto', when) | list %}\r
  {% if rows %}\r
  <h2>{{ title }} <small>{{ rows | length }}건{% if hint %} · {{ hint }}{% endif %}</small></h2>\r
  {% for r in rows %}\r
  <div class="card">\r
    <div class="row1">{% if when == '구매 전' %}<span class="eta">아직 안 삼</span>{% else %}<span class="eta">{{ r.eta[5:] | replace('-', '/') }}</span>\r
      <span class="src">{{ '납기' if r.eta_src == '납기' else '예상(평소 걸린 날)' }}</span>{% endif %}\r
      {% if when == '지남' %}<span class="pill p-지남">지남</span>{% elif when == '7일 안' %}<span class="pill p-7일">7일 안</span>{% endif %}\r
      {% if r.partial %}<span class="pill p-일부입고">일부 들어옴</span>{% endif %}</div>\r
    <div class="item">{{ r.item }}</div>\r
    <div class="meta">{{ r.project }}</div>\r
    <div class="meta">{{ r.vendor }} · 발주 {{ r.date[5:] | replace('-', '/') }} · {{ r.doc_no }}</div>\r
  </div>\r
  {% endfor %}\r
  {% endif %}\r
  {% endfor %}\r
  {% if not dates %}<p class="empty">들어올 발주가 없습니다.</p>{% endif %}\r
{% else %}\r
  <p class="meta">끝난 사업은 뺐음. 사업을 누르면 품목이 펼쳐짐.</p>\r
  {% for p in projects %}\r
  <details class="card">\r
    <summary><div class="pname">{{ p.name }}</div>\r
      <div class="counts">{% for k in ('발주 전', '발주함', '일부 입고', '입고 완료', '재고로 충당') %}{% if p.count[k] %}<span class="pill p-{{ k | replace(' ', '') }}">{{ k }} {{ p.count[k] }}</span>{% endif %}{% endfor %}</div>\r
    </summary>\r
    <div class="lines">\r
    {% for ln in p.lines %}\r
      <div class="ln">\r
        <div class="row1"><span class="pill p-{{ ln.state | replace(' ', '') }}">{{ ln.state }}</span>\r
          <span class="item">{{ ln.item }}</span>{% if ln.qty %}<span class="meta">{{ '%g' | format(ln.qty) }} {{ ln.unit }}</span>{% endif %}</div>\r
        {% if ln.spec %}<div class="meta">{{ ln.spec }}</div>{% endif %}\r
        {% if ln.more or ln.eta %}<div class="meta">{{ ln.more }}{% if ln.more and ln.eta %} · {% endif %}{% if ln.eta %}입고 예정 {{ ln.eta[5:] | replace('-', '/') }}{% endif %}</div>{% endif %}\r
      </div>\r
    {% endfor %}\r
    </div>\r
  </details>\r
  {% endfor %}\r
  {% if not projects %}<p class="empty">진행 중인 사업이 없습니다.</p>{% endif %}\r
{% endif %}\r
  <p class="foot">틀린 곳·궁금한 건 구매팀에 말해 주세요.</p>\r
</div>\r
</body>\r
</html>\r
`,"stock_balance.html":`{% extends "base.html" %}\r
{% block title %}재고 현황 · buyflow{% endblock %}\r
{% block content %}\r
<div class="page-head">\r
  <h1>재고 현황</h1>\r
  <div class="actions">\r
    <a href="/stock/consumables" class="btn ghost">사내 소모품</a>\r
    <a href="/stock/count" class="btn">실사 입력</a>\r
    <a href="/stock-moves/new?type=out" class="btn ghost">출고 입력</a>\r
  </div>\r
</div>\r
\r
{% set qp = request.query_params %}\r
{% if qp.get('counted') %}\r
<p class="msg-ok">\r
  실사 {{ qp.get('counted') }}품목 반영 —\r
  {% if qp.get('in_id') %}<a href="/stock/{{ qp.get('in_id') }}">조정 입고 {{ qp.get('in_n') }}품목</a>{% endif %}\r
  {% if qp.get('in_id') and qp.get('out_id') %} · {% endif %}\r
  {% if qp.get('out_id') %}<a href="/stock/{{ qp.get('out_id') }}">조정 출고 {{ qp.get('out_n') }}품목</a>{% endif %}\r
  {% if not qp.get('in_id') and not qp.get('out_id') %}장부와 전부 맞아서 바꾼 것 없음{% endif %}\r
</p>\r
{% endif %}\r
\r
<p class="note">\r
  잔량 = 입고 합격 − 출고. 검수 불합격·반품은 잔량에 포함되지 않고 따로 보여 줍니다.\r
  창고에서 물건이 나갈 때마다 줄 끝 [출고], 업체가 현장으로 바로 보낸 건 흐름 보드·구매서의 [현장 직송],\r
  숫자가 의심되면 [실사 입력]으로 센 수량을 적으면 차이가 맞춰집니다.\r
</p>\r
\r
{% if balance %}\r
<div class="count-tools">\r
  <input type="search" id="bal-q" placeholder="품목명·규격·코드로 찾기" aria-label="품목 찾기" style="max-width:320px">\r
  <label class="count-check"><input type="checkbox" id="bal-only" checked> 잔량 있는 것만</label>\r
</div>\r
<table id="bal-table" class="ph-cards stock-cards">\r
  <thead>\r
    <tr>\r
      <th style="width:110px">품목코드</th>\r
      <th>품목명</th>\r
      <th>규격</th>\r
      <th class="num">입고 합격</th>\r
      <th class="num">불합격</th>\r
      <th class="num">반품</th>\r
      <th class="num">출고</th>\r
      <th class="num">재고 잔량</th>\r
      <th style="width:60px"></th>\r
    </tr>\r
  </thead>\r
  <tbody>\r
    {% for row in balance %}\r
    <tr data-zero="{{ 1 if not row.balance else 0 }}"\r
        data-hay="{{ (row.item_code ~ ' ' ~ row.item_name ~ ' ' ~ row.spec) | lower }}">\r
      <td class="mono cell-sub c-code">\r
        {% if row.item_code %}{{ row.item_code }}\r
        {% else %}<span class="pill pill-warning" title="품목 마스터에 연결되지 않은 옛 기록 — 같은 품명이라도 마스터 연결분과 합산되지 않습니다">미연결</span>{% endif %}\r
      </td>\r
      <td class="c-name">{{ row.item_name }}</td>\r
      <td class="cell-sub c-spec">{{ row.spec }}</td>\r
      <td class="num c-qty" data-ph="입고 합격">{{ row.in_qty | comma }}</td>\r
      <td class="num c-qty {% if row.fail_qty %}neg{% endif %}" data-ph="불합격">{{ row.fail_qty | comma }}</td>\r
      <td class="num c-qty {% if row.return_qty %}neg{% endif %}" data-ph="반품">{{ row.return_qty | comma }}</td>\r
      <td class="num c-qty" data-ph="출고">{{ row.out_qty | comma }}</td>\r
      <td class="num c-bal {% if row.balance < 0 %}neg{% endif %}" data-ph="잔량">{{ row.balance | comma }}</td>\r
      <td class="c-act"><a href="/stock-moves/new?type=out&item={{ row.item_name | urlencode }}&spec={{ row.spec | urlencode }}">출고</a></td>\r
    </tr>\r
    {% endfor %}\r
  </tbody>\r
</table>\r
<script>\r
(() => {\r
  const rows = [...document.querySelectorAll('#bal-table tbody tr')];\r
  const q = document.getElementById('bal-q'), only = document.getElementById('bal-only');\r
  const filter = () => {\r
    const t = q.value.trim().toLowerCase();\r
    for (const r of rows) r.hidden = (only.checked && r.dataset.zero === '1') || (t && !r.dataset.hay.includes(t));\r
  };\r
  q.addEventListener('input', filter);\r
  only.addEventListener('change', filter);\r
  // 폰 카드: 줄을 누르면 입고·불합격·반품·출고 숫자와 [출고] 버튼이 펼쳐진다 (PC 표에선 모양 변화 없음)\r
  document.getElementById('bal-table').addEventListener('click', (e) => {\r
    if (e.target.closest('a')) return;\r
    e.target.closest('tbody tr')?.classList.toggle('open');\r
  });\r
  filter();\r
})();\r
<\/script>\r
{% else %}\r
<p class="empty">아직 입출고 기록이 없습니다. 입고·출고를 입력하면 여기에 재고가 집계됩니다.</p>\r
{% endif %}\r
{% endblock %}\r
`,"stock_detail.html":`{% extends "base.html" %}\r
{% set label = "입고" if move.header.move_type == "in" else "출고" %}\r
{% block title %}{{ label }} {{ move.header.doc_no }} · buyflow{% endblock %}\r
{% block content %}\r
{% set total = move.lines | sum(attribute='qty') %}\r
<div class="page-head">\r
  <h1>{{ label }} {{ move.header.doc_no }}</h1>\r
  <div class="actions">\r
    <a href="/stock/{{ move.header.id }}/edit" class="btn">수정</a>\r
    <form method="post" action="/stock/{{ move.header.id }}/delete"\r
          data-confirm="이 {{ label }} 전표를 삭제할까요? 되돌릴 수 없습니다." data-confirm-danger="삭제"\r
          style="display:inline">\r
      <button type="submit" class="btn danger">삭제</button>\r
    </form>\r
  </div>\r
</div>\r
\r
<section class="card">\r
  <h2>{{ label }} 정보</h2>\r
  <div class="detail-grid">\r
    <div><b>{{ label }}일자</b><span>{{ move.header.move_date or '-' }}</span></div>\r
    <div><b>전표번호</b><span>{{ move.header.doc_no or '-' }}</span></div>\r
    <div><b>창고</b><span>{{ move.header.warehouse or '-' }}</span></div>\r
    <div><b>담당자</b><span>{{ move.header.manager_name or '-' }}</span></div>\r
  </div>\r
  {% if move.header.note %}\r
  <p class="note">비고: {{ move.header.note }}</p>\r
  {% endif %}\r
</section>\r
\r
<section class="card">\r
  <h2>품목</h2>\r
  {% if move.lines %}\r
  {% set is_in = move.header.move_type == 'in' %}\r
  {% set inspect_label = {'pass': '합격', 'fail': '불합격', 'return': '반품'} %}\r
  <table class="ph-cards ph-auto">\r
    <thead>\r
      <tr>\r
        <th>거래처</th>\r
        <th>품목명</th>\r
        <th>규격</th>\r
        <th class="num">수량</th>\r
        {% if is_in %}<th>검수</th>{% endif %}\r
        <th>비고</th>\r
      </tr>\r
    </thead>\r
    <tbody>\r
      {% for ln in move.lines %}\r
      <tr>\r
        <td>{{ ln.vendor_name or '' }}</td>\r
        <td>{{ ln.item_name or '' }}</td>\r
        <td>{{ ln.spec or '' }}</td>\r
        <td class="num">{{ ln.qty | comma }}</td>\r
        {% if is_in %}\r
        <td>\r
          {% set st = ln.inspect_status or 'pass' %}\r
          <span class="inspect-badge inspect-{{ st }}">{{ inspect_label[st] }}</span>\r
        </td>\r
        {% endif %}\r
        <td>{{ ln.note or '' }}</td>\r
      </tr>\r
      {% endfor %}\r
    </tbody>\r
    <tfoot>\r
      <tr>\r
        <td colspan="3" class="num"><b>총수량</b></td>\r
        <td class="num"><b>{{ total | comma }}</b></td>\r
        {% if is_in %}<td></td>{% endif %}\r
        <td></td>\r
      </tr>\r
    </tfoot>\r
  </table>\r
  {% else %}\r
  <p class="empty">품목이 없습니다.</p>\r
  {% endif %}\r
</section>\r
\r
<a href="/{{ 'inbound' if move.header.move_type == 'in' else 'outbound' }}" class="btn ghost">목록으로</a>\r
{% endblock %}\r
`,"stock_form.html":`{% extends "base.html" %}\r
{% set label = "입고" if move_type == "in" else "출고" %}\r
{% set editing = move and move.header.id %}\r
{% block title %}{{ label }} {% if editing %}수정{% else %}입력{% endif %} · buyflow{% endblock %}\r
{% block content %}\r
<div class="page-head">\r
  <h1>{{ label }} {% if editing %}수정{% else %}입력{% endif %}</h1>\r
</div>\r
\r
{% if from_order_no %}\r
<p class="msg-ok">\r
  발주서 <b>{{ from_order_no }}</b>의 미입고 잔량을 자동으로 채웠습니다.\r
  실제 입고 수량을 확인 후 저장하세요. 분할납품이면 일부만 받고 저장하면 됩니다 — 잔량은 다음에 또 입고 가능.\r
</p>\r
{% endif %}\r
\r
<form method="post"\r
      action="{% if move and move.header.id %}/stock/{{ move.header.id }}{% else %}/stock-moves?type={{ move_type }}{% endif %}">\r
  <section class="card">\r
    <h2>{{ label }} 정보</h2>\r
    <div class="grid">\r
      <label>{{ label }}일자\r
        <input type="date" name="move_date" required\r
               value="{% if move %}{{ move.header.move_date or '' }}{% else %}{{ today }}{% endif %}">\r
      </label>\r
      <label>전표번호\r
        <input type="text" name="doc_no" placeholder="비우면 자동 생성"\r
               value="{% if move %}{{ move.header.doc_no or '' }}{% endif %}">\r
      </label>\r
      <label>창고\r
        <input type="text" name="warehouse" list="dl-warehouse" autocomplete="off"\r
               value="{% if move %}{{ move.header.warehouse or '' }}{% endif %}">\r
      </label>\r
      <label>담당자\r
        <input type="text" name="manager_name" list="dl-manager" autocomplete="off"\r
               value="{% if move %}{{ move.header.manager_name or '' }}{% endif %}">\r
      </label>\r
    </div>\r
    <label class="full">비고\r
      <input type="text" name="note"{% if move_type == 'out' %} placeholder="어느 현장·사업으로 (예: 가람시 문화회관 현장)"{% endif %}\r
             value="{% if move %}{{ move.header.note or '' }}{% endif %}">\r
    </label>\r
  </section>\r
\r
  <section class="card">\r
    <h2>품목</h2>\r
    <table id="lines">\r
      <thead>\r
        <tr>\r
          <th>거래처</th>\r
          <th>품목명</th>\r
          <th>규격</th>\r
          <th class="num">수량</th>\r
          {% if move_type == 'in' %}<th>검수</th>{% endif %}\r
          <th>비고</th>\r
          <th></th>\r
        </tr>\r
      </thead>\r
      <tbody id="lines-body">\r
        {% if move %}\r
        {% for ln in move.lines %}\r
        <tr>\r
          <td>\r
            <input type="text" name="line_vendor" list="dl-vendor" autocomplete="off" value="{{ ln.vendor_name or '' }}">\r
            {# 발주서에서 prefill 된 라인은 어느 발주 라인에서 왔는지 hidden 으로 보낸다. #}\r
            <input type="hidden" name="line_order_line_id" value="{{ ln.order_line_id or '' }}">\r
          </td>\r
          <td>\r
            <input type="text" name="line_item" list="dl-item" autocomplete="off" value="{{ ln.item_name or '' }}">\r
            {% if ln.ordered_qty is defined %}\r
            <div class="line-hint">발주 {{ ln.ordered_qty }} · 기입고 {{ ln.inbound_qty }}</div>\r
            {% endif %}\r
          </td>\r
          <td><input type="text" name="line_spec" value="{{ ln.spec or '' }}"></td>\r
          <td><input type="number" name="line_qty" step="any" class="num" value="{{ ln.qty }}"{% if ln.autofocus %} autofocus{% endif %}></td>\r
          {% if move_type == 'in' %}\r
          <td>\r
            <select name="line_inspect" class="inspect-select">\r
              <option value="pass"   {% if (ln.inspect_status or 'pass') == 'pass' %}selected{% endif %}>합격</option>\r
              <option value="fail"   {% if ln.inspect_status == 'fail' %}selected{% endif %}>불합격</option>\r
              <option value="return" {% if ln.inspect_status == 'return' %}selected{% endif %}>반품</option>\r
            </select>\r
          </td>\r
          {% endif %}\r
          <td><input type="text" name="line_note" value="{{ ln.note or '' }}"></td>\r
          <td><button type="button" class="del" title="줄 삭제">✕</button></td>\r
        </tr>\r
        {% endfor %}\r
        {% endif %}\r
      </tbody>\r
    </table>\r
    <button type="button" id="add-line" class="btn ghost">+ 품목 줄 추가</button>\r
  </section>\r
\r
  <div class="actions">\r
    <button type="submit" class="btn">저장</button>\r
    <a href="{% if move and move.header.id %}/stock/{{ move.header.id }}{% else %}/stock-moves?type={{ move_type }}{% endif %}" class="btn ghost">취소</a>\r
  </div>\r
</form>\r
\r
<datalist id="dl-warehouse">\r
  {% for v in suggest.warehouse %}<option value="{{ v }}">{% endfor %}\r
</datalist>\r
<datalist id="dl-manager">\r
  {% for v in suggest.manager %}<option value="{{ v }}">{% endfor %}\r
</datalist>\r
<datalist id="dl-vendor">\r
  {% for v in suggest.vendor %}<option value="{{ v }}">{% endfor %}\r
</datalist>\r
<datalist id="dl-item">\r
  {% for v in suggest.item %}\r
  {% set spec = suggest.item_specs.get(v) %}\r
  <option value="{{ v }}">{% if spec %}[{{ spec }}]{% endif %}</option>\r
  {% endfor %}\r
</datalist>\r
\r
<template id="line-template">\r
  <tr>\r
    <td>\r
      <input type="text" name="line_vendor" list="dl-vendor" autocomplete="off">\r
      <input type="hidden" name="line_order_line_id" value="">\r
    </td>\r
    <td><input type="text" name="line_item" list="dl-item" autocomplete="off"></td>\r
    <td><input type="text" name="line_spec"></td>\r
    <td><input type="number" name="line_qty" step="any" class="num"></td>\r
    {% if move_type == 'in' %}\r
    <td>\r
      <select name="line_inspect" class="inspect-select">\r
        <option value="pass" selected>합격</option>\r
        <option value="fail">불합격</option>\r
        <option value="return">반품</option>\r
      </select>\r
    </td>\r
    {% endif %}\r
    <td><input type="text" name="line_note"></td>\r
    <td><button type="button" class="del" title="줄 삭제">✕</button></td>\r
  </tr>\r
</template>\r
\r
<script>\r
  const body = document.getElementById('lines-body');\r
  const tpl = document.getElementById('line-template');\r
\r
  function addLine() {\r
    body.appendChild(tpl.content.cloneNode(true));\r
  }\r
  document.getElementById('add-line').addEventListener('click', addLine);\r
  body.addEventListener('click', (e) => {\r
    if (e.target.classList.contains('del')) {\r
      e.target.closest('tr').remove();\r
    }\r
  });\r
\r
  // 수정 모드면 기존 품목 줄이 이미 있고, 신규 모드면 빈 줄 3개를 깐다.\r
  if ({{ (not move)|tojson }}) { addLine(); addLine(); addLine(); }\r
<\/script>\r
{% endblock %}\r
`,"stock_list.html":`{% extends "base.html" %}\r
{% set label = "입고" if move_type == "in" else "출고" %}\r
{% block title %}입출고 · buyflow{% endblock %}\r
{% block content %}\r
<div class="page-head">\r
  <div class="title-block">\r
    <div class="crumbs">업무<span class="crumb-sep">›</span><span>입출고</span></div>\r
    <h1>입출고 <span class="tag-count">{{ moves | length }}</span></h1>\r
  </div>\r
  <div class="page-actions">\r
    <a href="/stock-moves/new?type={{ move_type }}" class="btn modal-link">+ {{ label }} 입력</a>\r
  </div>\r
</div>\r
\r
{# 좌상단 종류 토글 — 발주서 status 탭과 같은 패턴. #}\r
<div class="status-tabs">\r
  <a href="/stock-moves?type=in"  class="tab {% if move_type == 'in'  %}is-active{% endif %}">입고</a>\r
  <a href="/stock-moves?type=out" class="tab {% if move_type == 'out' %}is-active{% endif %}">출고</a>\r
</div>\r
\r
{% if moves %}\r
<div class="list-card">\r
{# 시안 1a (2026-12-11): 전표 한 줄 + 거래처·품목·프로젝트·발주서. 비어 있던 창고 칸과 '상세' 칸은 뺌 — 전표번호가 상세 링크. #}\r
<table class="list-table ph-cards ph-auto one-line">\r
  <thead>\r
    <tr>\r
      <th style="width: 150px">전표번호</th>\r
      <th style="width: 104px">{{ label }}일</th>\r
      <th style="width: 15%">거래처</th>\r
      <th>품목</th>\r
      <th style="width: 22%">프로젝트</th>\r
      <th style="width: 120px">발주서</th>\r
      <th class="num" style="width: 80px">수량</th>\r
      <th style="width: 80px">담당</th>\r
    </tr>\r
  </thead>\r
  <tbody>\r
    {% set ph_moves = phone_cut(request, moves) %}\r
    {% for m in ph_moves %}\r
    <tr>\r
      <td class="c-head"><a href="/stock/{{ m.id }}" class="row-link mono modal-link">{{ m.doc_no }}</a></td>\r
      <td><span class="mono">{{ m.move_date }}</span></td>\r
      <td class="c-vendor">{{ m.vendor_name or "" }}</td>\r
      <td class="c-item" title="{{ m.first_item or '' }}{% if m.first_spec %} [{{ m.first_spec }}]{% endif %}">{{ m.first_item or "" }}{% if m.line_count > 1 %} <span class="cell-sub">외 {{ m.line_count - 1 }}</span>{% elif m.first_spec %} <span class="cell-sub">{{ m.first_spec }}</span>{% endif %}</td>\r
      <td class="c-project" title="{{ m.project_code or '' }} {{ m.project_name or '' }}">{% if m.project_code %}<span class="mono">{{ m.project_code }}</span> {{ m.project_name or "" }}{% endif %}</td>\r
      <td>{% if m.order_id %}<a href="/orders/{{ m.order_id }}" class="mono">{{ m.order_no }}</a>{% endif %}</td>\r
      <td class="num">{{ m.total_qty | comma }}</td>\r
      <td>{{ m.manager_name or "" }}</td>\r
    </tr>\r
    {% endfor %}\r
  </tbody>\r
</table>\r
{% if ph_moves | length < moves | length %}\r
<p class="card-sub">최근 {{ ph_moves | length }}건만 표시 · 검색도 이 안에서만 됨 · <a href="?{{ request.query_params }}&full=1">전체 {{ moves | length }}건 불러오기</a></p>\r
{% endif %}\r
\r
</div>\r
{% else %}\r
<p class="empty">아직 입력한 {{ label }} 전표가 없습니다.\r
  <a href="/stock-moves/new?type={{ move_type }}">첫 {{ label }}을 입력하세요.</a></p>\r
{% endif %}\r
{% endblock %}\r
`,"trash.html":`{% extends "base.html" %}\r
{% block title %}지운 전표 · buyflow{% endblock %}\r
{% block content %}\r
<div class="page-head">\r
  <div class="title-block">\r
    <div class="crumbs">시스템<span class="crumb-sep">›</span><span>지운 전표</span></div>\r
    <h1>지운 전표 <span class="tag-count">{{ rows | length }}</span></h1>\r
    <div class="card-sub">지운 발주서·구매서가 여기 남습니다. 되살리기를 누르면 품목 줄·지급 기록·입고 전표·계산서 연결까지 지우기 전 그대로 돌아옵니다.</div>\r
  </div>\r
</div>\r
\r
{% if msg %}<p class="pill pill-danger" style="display:inline-block; margin:0 0 12px">{{ msg }}</p>{% endif %}\r
\r
{% if rows %}\r
<table class="list-table list-auto ph-cards ph-auto">\r
  <thead>\r
    <tr>\r
      <th>지운 때</th>\r
      <th>지운 사람</th>\r
      <th>종류</th>\r
      <th>번호</th>\r
      <th>내용</th>\r
      <th></th>\r
    </tr>\r
  </thead>\r
  <tbody>\r
    {% for r in rows %}\r
    <tr>\r
      <td><span class="mono">{{ (r.deleted_at or '')[:10] }} {{ (r.deleted_at or '')[11:16] }}</span></td>\r
      <td>{{ r.deleted_by or '' }}</td>\r
      <td style="white-space:nowrap">{{ label[r.kind] }}</td>\r
      <td class="c-head"><span class="mono">{{ r.doc_no or '' }}</span></td>\r
      <td>{{ r.summary or '' }}</td>\r
      <td>\r
        <form method="post" action="/trash/{{ r.id }}/restore" style="margin:0">\r
          <button type="submit" class="btn ghost">되살리기</button>\r
        </form>\r
      </td>\r
    </tr>\r
    {% endfor %}\r
  </tbody>\r
</table>\r
{% else %}\r
<p class="empty">지운 전표가 없습니다.</p>\r
{% endif %}\r
{% endblock %}\r
`,"vendors_list.html":`{% extends "base.html" %}\r
{% block title %}거래처 · buyflow{% endblock %}\r
{% block content %}\r
<div class="page-head">\r
  <div class="title-block">\r
    <div class="crumbs">마스터<span class="crumb-sep">›</span><span>거래처</span></div>\r
    <h1>거래처 <span class="tag-count">{{ vendors | length }}</span></h1>\r
  </div>\r
  <div class="page-actions">\r
    <button type="button" class="filter-hint"><span class="i i-search"></span> 검색 <span class="kbd">F3</span></button>\r
    <a href="/vendors/new" class="btn modal-link">+ 거래처 등록</a>\r
  </div>\r
</div>\r
\r
{# F3 검색 바 — 카드 그리드용 텍스트 검색 (이름·대표자·전화·주소 등 카드 전체). #}\r
<div class="filter-row">\r
  <div class="search-box">\r
    <span class="i i-search"></span>\r
    <input type="text" placeholder="거래처명·대표자·전화·주소 검색…  (ESC 닫기)">\r
  </div>\r
</div>\r
\r
{% if vendors %}\r
<div class="sup-grid" data-filter-cards>\r
  {% for v in vendors %}\r
  {# 카드 전체를 modal-link 로 — 클릭하면 같은 페이지 모달에서 거래처 수정 폼이 뜬다.\r
     내부 삭제 폼·버튼은 stopPropagation 으로 모달 진입을 막는다. #}\r
  <a href="/vendors/{{ v.id }}/edit" class="sup-card modal-link">\r
    <div class="sup-card-h">\r
      <div class="sup-mark">{{ v.name | mark }}</div>\r
      <div class="sup-id">\r
        <div class="sup-name">{{ v.name }}</div>\r
        <div class="sup-code mono">{{ 'S-%04d' | format(v.id) }}</div>\r
      </div>\r
      {% if v.category %}\r
      <span class="sup-cat-chip">• {{ v.category }}</span>\r
      {% endif %}\r
    </div>\r
\r
    {% if v.address %}\r
    <div class="sup-loc">{{ v.address }}</div>\r
    {% endif %}\r
    {% if v.phone %}\r
    {# 폰에서 바로 전화 — 카드 자체가 <a> 라 tel: 링크 대신 버튼 (2026-11-07) #}\r
    <div class="sup-contact"><button type="button" class="btn ghost" onclick="event.preventDefault(); event.stopPropagation(); location.href='tel:{{ v.phone | replace(' ', '') }}'">전화 {{ v.phone }}</button></div>\r
    {% endif %}\r
\r
    <div class="sup-stats">\r
      <div class="sup-stat">\r
        <div class="sup-stat-lbl">이달 발주</div>\r
        <div class="sup-stat-val">{{ v.month_count or 0 }}건</div>\r
      </div>\r
      <div class="sup-stat">\r
        <div class="sup-stat-lbl">이달 금액</div>\r
        <div class="sup-stat-val">₩{{ (v.month_amount or 0) | manwon }}</div>\r
      </div>\r
      <div class="sup-stat">\r
        <div class="sup-stat-lbl">최근 발주</div>\r
        <div class="sup-stat-val mono">\r
          {% if v.last_order_date %}{{ v.last_order_date | replace('-', '/') }}{% else %}—{% endif %}\r
        </div>\r
      </div>\r
    </div>\r
\r
    {# SRM 평가지표 — 데이터가 있는 항목만 칩으로 표시. 다 비면 행 자체 숨김. #}\r
    {% if v.on_time_rate is not none or v.fail_rate is not none or v.price_change_pct is not none %}\r
    <div class="sup-srm">\r
      {% if v.on_time_rate is not none %}\r
      <span class="srm-chip {% if v.on_time_rate >= 90 %}srm-good{% elif v.on_time_rate >= 70 %}srm-warn{% else %}srm-bad{% endif %}"\r
            title="입고 발생한 발주 라인 기준">\r
        ⏱ 납기 {{ v.on_time_rate }}%\r
      </span>\r
      {% endif %}\r
      {% if v.fail_rate is not none %}\r
      <span class="srm-chip {% if v.fail_rate == 0 %}srm-good{% elif v.fail_rate <= 3 %}srm-warn{% else %}srm-bad{% endif %}"\r
            title="입고 검수 라인 기준">\r
        ✓ 불합격 {{ v.fail_rate }}%\r
      </span>\r
      {% endif %}\r
      {% if v.price_change_pct is not none %}\r
      <span class="srm-chip {% if v.price_change_pct > 0 %}srm-bad{% elif v.price_change_pct < 0 %}srm-good{% else %}srm-neutral{% endif %}"\r
            title="최근 90일 평균 vs 직전 90일 평균">\r
        {% if v.price_change_pct > 0 %}▲{% elif v.price_change_pct < 0 %}▼{% else %}—{% endif %}\r
        단가 {{ v.price_change_pct | abs }}%\r
      </span>\r
      {% endif %}\r
    </div>\r
    {% endif %}\r
\r
    <div class="sup-actions" onclick="event.stopPropagation()">\r
      <span class="sup-action-hint">→ 클릭해 수정</span>\r
      <form method="post" action="/vendors/{{ v.id }}/delete"\r
            data-confirm="이 거래처를 삭제할까요?" data-confirm-danger="삭제" onsubmit="event.stopPropagation()"\r
            style="display:inline; margin-left:auto">\r
        <button type="submit" class="del"\r
                onclick="event.stopPropagation()"\r
                >삭제</button>\r
      </form>\r
    </div>\r
  </a>\r
  {% endfor %}\r
</div>\r
{% else %}\r
<p class="empty">등록된 거래처가 없습니다. <a href="/vendors/new">첫 거래처를 등록하세요.</a></p>\r
{% endif %}\r
{% endblock %}\r
`,"vendor_form.html":`{% extends "base.html" %}\r
{% block title %}{% if vendor %}거래처 수정{% else %}거래처 등록{% endif %} · buyflow{% endblock %}\r
{% block content %}\r
<div class="page-head">\r
  <h1>{% if vendor %}거래처 수정{% else %}거래처 등록{% endif %}</h1>\r
</div>\r
\r
<form method="post"\r
      action="{% if vendor %}/vendors/{{ vendor.id }}{% if embed %}?embed=1{% endif %}{% else %}/vendors{% if embed %}?embed=1{% endif %}{% endif %}">\r
  <section class="card">\r
    <div class="grid">\r
      <label>거래처명 *\r
        <input type="text" name="name" required\r
               value="{% if vendor %}{{ vendor.name or '' }}{% endif %}">\r
      </label>\r
      <label>사업자등록번호\r
        <input type="text" name="business_no"\r
               value="{% if vendor %}{{ vendor.business_no or '' }}{% endif %}">\r
      </label>\r
      <label>담당자\r
        <input type="text" name="contact_person"\r
               value="{% if vendor %}{{ vendor.contact_person or '' }}{% endif %}">\r
      </label>\r
      <label>전화번호\r
        <input type="tel" name="phone"\r
               value="{% if vendor %}{{ vendor.phone or '' }}{% endif %}">\r
      </label>\r
      <label>팩스\r
        <input type="text" name="fax"\r
               value="{% if vendor %}{{ vendor.fax or '' }}{% endif %}">\r
      </label>\r
      <label>이메일\r
        <input type="text" name="email"\r
               value="{% if vendor %}{{ vendor.email or '' }}{% endif %}">\r
      </label>\r
      <label>카테고리\r
        <input type="text" name="category" placeholder="예: 휠셋, 구동계"\r
               value="{% if vendor %}{{ vendor.category or '' }}{% endif %}">\r
      </label>\r
    </div>\r
    <label class="full">주소\r
      <input type="text" name="address"\r
             value="{% if vendor %}{{ vendor.address or '' }}{% endif %}">\r
    </label>\r
    <div class="row-2">\r
      <label>결제 조건 (일수)\r
        <input type="number" name="payment_terms_days" min="0" step="1"\r
               placeholder="예: 30 (30일 후), 0 (현금)"\r
               value="{% if vendor and vendor.payment_terms_days is not none %}{{ vendor.payment_terms_days }}{% endif %}">\r
      </label>\r
      <label>결제 조건 (라벨)\r
        <input type="text" name="payment_terms_label"\r
               placeholder="예: 익월 말, 30일, 현금"\r
               value="{% if vendor %}{{ vendor.payment_terms_label or '' }}{% endif %}">\r
      </label>\r
    </div>\r
    <p class="card-sub" style="margin-top:-6px">\r
      일수가 있으면 구매서 작성 시 거래처를 고르면 <b>지급예정일 = 구매일자 + N일</b>로\r
      자동 채워집니다. 라벨은 화면 표시용 (예: '익월 말').\r
    </p>\r
    <label class="full">비고\r
      <input type="text" name="note"\r
             value="{% if vendor %}{{ vendor.note or '' }}{% endif %}">\r
    </label>\r
  </section>\r
\r
  <div class="actions">\r
    <button type="submit" class="btn">저장</button>\r
    <a href="/vendors" class="btn ghost">취소</a>\r
  </div>\r
</form>\r
{% endblock %}\r
`,__static:{css:{"01-tokens.css":1,"02-shell.css":1,"03-base.css":1,"04-list-table.css":1,"05-side-panel.css":1,"06-bom.css":1,"07-dialog.css":1,"08-bom-tree.css":1,"09-doc-parts.css":1,"10-overlays.css":1,"11-print.css":1,"12-order-status.css":1,"13-kpi-users.css":1,"14-doc-form.css":1,"15-report.css":1,"16-filters.css":1,"17-bulk-send.css":1,"18-stepper.css":1,"19-doc-form-layout.css":1,"20-list-actions.css":1,"21-settings.css":1,"22-dashboard.css":1,"23-action-bar.css":1,"24-charts.css":1,"25-entity-cards.css":1,"26-misc.css":1,"27-login.css":1,"28-flow-board.css":1,"29-phone.css":1},core:{"01-form-draft.js":1,"02-reload-image.js":1,"03-toast.js":1,"04-dialog.js":1,"05-attachments.js":1,"06-multitab.js":1,"07-inline-edit.js":1,"08-inbox.js":1,"09-global-search.js":1,"10-row-select.js":1,"11-modal.js":1,"12-side-panel.js":1,"13-modal-stacked.js":1,"14-shortcuts.js":1,"15-field-hide.js":1,"16-filter-presets.js":1,"17-filters.js":1,"18-autocomplete.js":1,"19-bulk-actions.js":1,"20-phone-cards.js":1,"21-cell-title.js":1}}};var{runtime:Ue,lib:vt}=je.default;je.default.installJinjaCompat();var{SafeString:Qe}=Ue,Ze=t=>t instanceof Qe?String(t):t,Ce=je.default.compiler.Compiler.prototype,In=Ce.compileGroup;Ce.compileGroup=function(t,e){return t.children.length>1?this._compileAggregate(t,e,"[","]"):In.call(this,t,e)};var ft=je.default.nodes,_t=(t,...e)=>new ft.FunCall(e[0].lineno,e[0].colno,new ft.Symbol(e[0].lineno,e[0].colno,t),new ft.NodeList(e[0].lineno,e[0].colno,e)),mt=t=>t instanceof Qe?String(t)!=="":Array.isArray(t)?t.length>0:vt.isObject(t)?Object.keys(t).length>0:!!t;for(let[t,e]of[["compileIf","cond"],["compileInlineIf","cond"],["compileNot","target"]]){let n=Ce[t];Ce[t]=function(r,...s){return r.__py||(r[e]=_t("__pyTrue",r[e]),r.__py=!0),n.call(this,r,...s)}}Ce.compileOr=function(t,e){this.compile(_t("__pyOr",t.left,t.right),e)};Ce.compileAnd=function(t,e){this.compile(_t("__pyAnd",t.left,t.right),e)};var $n=(t,...e)=>{let n=0;return t.replace(/\{(\d*)(?::([^}]*))?\}/g,(r,s,a)=>Mn(e[s===""?n++:Number(s)],a||""))};function Mn(t,e){let n=/^([+]?)(,?)(?:\.(\d+))?([fdg%]?)$/.exec(e);if(!n||t==null||typeof t=="string")return t==null?"None":String(t);let[,r,s,a,d]=n,p=Number(t),g=d==="f"||a?p.toFixed(Number(a??6)):String(d==="d"?Math.round(p):p);if(s){let[j,N]=g.split(".");g=Number(j).toLocaleString("en-US")+(N?"."+N:""),j==="-0"&&(g="-"+g)}return(r==="+"&&p>=0?"+":"")+g}var Rt={startswith(t){return Array.isArray(t)?t.some(e=>this.startsWith(e)):this.startsWith(t)},endswith(t){return Array.isArray(t)?t.some(e=>this.endsWith(e)):this.endsWith(t)},strip(){return this.trim()},lstrip(){return this.trimStart()},rstrip(){return this.trimEnd()},upper(){return this.toUpperCase()},lower(){return this.toLowerCase()},split(t){return t==null?this.trim().split(/\s+/).filter(Boolean):this.split(t)},join(t){return(t||[]).join(this)},format(...t){return $n(String(this),...t)},isdigit(){return/^\d+$/.test(this)}},Kn=Ue.memberLookup;Ue.memberLookup=function(t,e,n,r){let s=Ze(t);if(typeof s=="string"){if(arguments.length===4)return s.slice(e??0,n??void 0);if(Object.prototype.hasOwnProperty.call(Rt,e))return Rt[e].bind(s)}return Kn.apply(this,arguments)};var Dn=Ue.inOperator;Ue.inOperator=(t,e)=>e==null?!1:Dn(Ze(t),Ze(e));var ht=t=>t.length&&t[t.length-1]&&t[t.length-1].__keywords?t.pop():{},Xe=(t,e)=>String(e).split(".").reduce((n,r)=>n==null?n:n[r],t),Un={equalto:(t,e)=>t===e,eq:(t,e)=>t===e,"==":(t,e)=>t===e,ne:(t,e)=>t!==e,"!=":(t,e)=>t!==e,in:(t,e)=>(e||[]).includes(t),none:t=>t==null,defined:t=>t!==void 0,truthy:t=>!!t,falsy:t=>!t,gt:(t,e)=>t>e,lt:(t,e)=>t<e},Bt=t=>(e,n,r,s)=>(e||[]).filter(a=>{let d=Xe(a,n);return(r?Un[r](d,s):!!d)===t});function Gn(t,...e){let n=0;return String(t).replace(/%([0-9.+-]*)([sdgf%])/g,(r,s,a)=>{if(a==="%")return"%";let d=e[n++];if(a==="s")return d==null?"None":String(d);if(a==="g")return String(Number(Number(d).toPrecision(6)));let p=/^0(\d+)$/.exec(s),g=/\.(\d+)/.exec(s),j=a==="d"?String(Math.trunc(Number(d))):Number(d).toFixed(g?Number(g[1]):6);return p?j.padStart(Number(p[1]),"0"):j})}var Vn=/^(?:\s|\(주\)|\(유\)|\(사\)|\(재\)|\(합\)|㈜|㈔|주식회사|유한회사|사단법인|재단법인)+/,It={comma:t=>Math.round(Number(t)||0).toLocaleString("en-US"),manwon:t=>{let e=Math.round(Number(t)||0);return Math.abs(e)<1e4?e.toLocaleString("en-US"):Math.floor(e/1e4).toLocaleString("en-US")+"만"},date_note:(t,e)=>(t=String(t||"").slice(0,10),!t||String(e||"").includes(t.replace(/-/g,"/"))?"":new Qe(`<span class="cell-sub mono">${vt.escape(t)}</span>`)),mark:t=>{let n=[...String(t??"").replace(Vn,"")].find(r=>/[\p{L}\p{N}]/u.test(r));return n?n.toUpperCase():"·"},format:(t,...e)=>Gn(Ze(t),...e),tojson:t=>new Qe(JSON.stringify(t??null).replace(/</g,"\\u003c").replace(/>/g,"\\u003e").replace(/&/g,"\\u0026")),sum:(t,...e)=>{let n=ht(e),r=n.attribute??e[0],s=n.start??e[1]??0;return(t||[]).reduce((a,d)=>a+(Number(r?Xe(d,r):d)||0),s)},map:(t,...e)=>{let n=ht(e);return n.attribute?(t||[]).map(r=>Xe(r,n.attribute)):(t||[]).map(r=>It[e[0]](r))},unique:(t,...e)=>{let n=ht(e),r=new Set;return(t||[]).filter(s=>{let a=n.attribute?Xe(s,n.attribute):s;return r.has(a)?!1:r.add(a)})},selectattr:Bt(!0),rejectattr:Bt(!1)},Wn=[...new Set(De["base.html"].split(`
`).filter(t=>t.includes("{{ nav_item(")).flatMap(t=>[...t.matchAll(/'(\/[^']*)'/g)].map(e=>e[1])))],Ft=(t,e)=>e!=="/"&&(t===e||t.startsWith(e+"/")),Jn=Object.keys(De.__static.css).sort(),zn=Object.keys(De.__static.core).sort(),bt={awaiting:"결재대기",approved:"결재완료",ready:"발주준비",ordered:"발주완료",partial:"부분입고",received:"구매서 작성"},Hn={__pyTrue:mt,__pyOr:(t,e)=>mt(t)?t:e,__pyAnd:(t,e)=>mt(t)?e:t,nav_active:(t,e,n)=>t===e?!0:(typeof n=="string"?[n]:n||[e]).some(s=>Ft(t,s)&&!Wn.some(a=>a.length>s.length&&Ft(t,a))),can:(t,e)=>!!t&&(t.username==="admin"||(t.perms||[]).includes(e)),phone_cut:(t,e)=>/Mobi/.test(t.headers["user-agent"]||"")&&t.query_params.full!=="1"?(e||[]).slice(0,100):e,css_files:()=>Jn,js_files:()=>zn,static_version:()=>"demo",default_vat_mode:()=>"exclusive",approval_viewer:()=>()=>null,pw_min_len:()=>8,share_path:()=>"/share/demo",order_status_label:bt,order_status_pill:{awaiting:"pill-warning",approved:"pill-navy",ready:"pill-primary",ordered:"pill-info",partial:"pill-orange",received:"pill-success"}},Yn=je.default.Loader.extend({getSource(t){let e=De[t];if(e==null)throw new Error("서식 없음: "+t);return{src:e,path:t,noCache:!1}}}),yt=new je.default.Environment(new Yn,{autoescape:!0});for(let[t,e]of Object.entries(It))yt.addFilter(t,e);for(let[t,e]of Object.entries(Hn))yt.addGlobal(t,e);var $t=(t,e)=>yt.render(t,e),gt=vt.escape;var Kt=864e5,Dt=t=>{let e=new Date(t);return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`},Xn=()=>{let t=new Date;return t.setHours(0,0,0,0),t.getTime()},H=t=>Dt(Xn()+t*Kt),we=()=>`${H(0)} ${new Date().toTimeString().slice(0,8)}`,Ge=(t,e)=>Math.round((new Date(e)-new Date(t))/Kt),tt="전시관에서는 막아 둔 화면입니다",S=null,it=()=>S=pt(H),Ut=t=>S=t?.purchases?t:pt(H),he=t=>S.seq[t]=(S.seq[t]||0)+1,nt=class extends Error{},_e=t=>{throw new nt(t)},Se=t=>S.lines.filter(e=>e.header_id===t).sort((e,n)=>e.position-n.position),ke=t=>S.stockLines.filter(e=>e.order_line_id===t&&(e.inspect_status||"pass")==="pass").reduce((e,n)=>e+n.qty,0),et=t=>S.purchases.filter(e=>String(e.from_order_ids||"").split(",").map(Number).includes(t)),Ve=t=>S.vendors.find(e=>e.name===t);function Qn(t,e){let n=e.reduce((s,a)=>s+(a.qty||0),0),r=e.reduce((s,a)=>s+ke(a.id),0);return n>0&&r>=n?"received":r>0?"partial":t.sent_at?"ordered":t.drafted?"ready":t.status==="승인완료"?"approved":"awaiting"}function Gt(t){let e=Se(t.id),n=e.reduce((d,p)=>d+p.amount,0),r=e.reduce((d,p)=>d+p.vat_amount,0),s=[...new Set(e.map(d=>d.vendor_name).filter(Boolean))],a=Ve(s[0]);return{...t,line_count:e.length,total_amount:n,vat_total:r,grand_total:t.vat_mode==="inclusive"?n:n+r,ordered_qty:e.reduce((d,p)=>d+p.qty,0),inbound_qty:e.reduce((d,p)=>d+ke(p.id),0),vendors:s.join(","),first_vendor:s[0]||"",first_item:e[0]?.item_name||"",first_spec:e[0]?.spec||"",items_concat:e.map(d=>d.item_name).join(","),has_purchase:et(t.id).length?1:0,effective_status:Qn(t,e),first_vendor_code:a?"S-"+String(a.id).padStart(4,"0"):"",first_vendor_category:a?.category||""}}var Te=()=>S.orders.map(Gt).sort((t,e)=>e.order_date.localeCompare(t.order_date)||e.id-t.id);function Zn(t){let e=`BF-${t.replace(/-/g,"/")}-`,n=Math.max(0,...S.orders.filter(r=>r.doc_no.startsWith(e)).map(r=>Number(r.doc_no.slice(e.length))||0))+1;return e+String(n).padStart(2,"0")}function Vt(t,e){e.length||_e("품목 줄이 하나도 없습니다");let n=t.order_date||H(0),r=S.projects.find(a=>a.code===t.project_code),s={id:he("order"),doc_no:t.doc_no||Zn(n),order_date:n,project_code:t.project_code||"",project_name:t.project_name||r?.name||"",manager_name:t.manager_name||ve.manager_name,due_date:t.due_date||null,location:t.location||"",issuer:t.issuer||"울림음향",note:t.note||"",status:"승인대기",vat_mode:t.vat_mode||"exclusive",sent_at:null,sent_to:null,sent_cc:null,created_at:we(),printed_at:null,printed_by:null,revision_count:0,drafted:0,drafted_at:null,drafted_by:null,quoted_at:null,quoted_by:null,approval_step:0};return S.orders.push(s),Jt(s,e),Fe(s.id,"order.created","발주서 작성"),oe(`발주서 ${s.doc_no} 생성 · 거래처 ${[...new Set(e.map(a=>a.vendor_name).filter(Boolean))].join(", ")||"(미지정)"} · 라인 ${e.length}건`),s}function Wt(t,e,n,r){let s=Math.round(e.qty*e.unit_price),a=t.vat_mode==="inclusive"?s-Math.round(s/1.1):Math.round(s*.1),d=S.items.find(p=>p.name===e.item_name);return e.vendor_name&&!Ve(e.vendor_name)&&S.vendors.push({id:he("vendor"),name:e.vendor_name,business_no:"",phone:"",fax:"",email:"",contact_person:"",category:"",address:"",note:"발주서에서 자동 등록",payment_terms_days:null,payment_terms_label:"",created_at:H(0)}),{id:e.id||he(r),header_id:t.id,vendor_name:e.vendor_name||"",item_name:e.item_name,model:e.model||d?.model||"",spec:e.spec||"",qty:e.qty,unit_price:e.unit_price,amount:s,vat_amount:a,note:e.note||"",position:n,item_id:d?.id||null,vendor_id:Ve(e.vendor_name)?.id||null}}function Jt(t,e){S.lines=S.lines.filter(n=>n.header_id!==t.id),e.forEach((n,r)=>S.lines.push(Wt(t,n,r,"line")))}var Fe=(t,e,n)=>S.events.push({id:he("event"),kind:"order",ref_id:t,occurred_at:we(),event_kind:e,summary:n,actor:ve.name}),Re="",oe=t=>{Re=Re?Re+" · "+t:t},We=()=>S.projects.map(t=>({code:t.code,name:t.name}));function Je(){let t={},e={};for(let n of S.items)t[n.name]={model:n.model,spec:n.spec,unit_price:n.unit_price},e[n.name]=[n.model,n.spec].filter(Boolean).join(" · ");return{today:H(0),projects:We(),suggest:{manager:["김성진","박하늘"],vendor:S.vendors.map(n=>n.name),item:S.items.map(n=>n.name),location:["울림음향 파주 창고","현장 직송"],warehouse:["파주 창고"],item_specs:e,item_details:t},issuers:[{id:1,code:"ULM",name:"울림음향",business_no:"",ceo:"",phone:""}],vendor_payment_terms:Object.fromEntries(S.vendors.filter(n=>n.payment_terms_label).map(n=>[n.name,{days:n.payment_terms_days,label:n.payment_terms_label}]))}}var er=/^(배송비|운송비|택배비|할인|잔금|선급|계약금)/;function tr(t){let e=Se(t.id),n=e.map(k=>({id:k.id,header_id:k.header_id,item_name:k.item_name,spec:k.spec,qty:k.qty,amount:k.amount,inbound:ke(k.id)})),r=n.filter(k=>k.qty>0&&!er.test(k.item_name)).map(k=>({...k,remaining:k.qty-k.inbound})),s=S.events.filter(k=>k.ref_id===t.id).sort((k,v)=>k.occurred_at.localeCompare(v.occurred_at)),a=[...s].reverse().find(k=>k.event_kind==="arrival.confirmed"),d=t.effective_status==="received",p=n.some(k=>k.inbound>0),g=s.length?s[s.length-1].occurred_at.slice(0,10):t.order_date,j=Ve(t.first_vendor),N=t.due_date||H(Ge(H(0),t.order_date)+(j?.payment_terms_days,7));return{id:t.id,doc_no:t.doc_no,date:t.order_date,due:t.due_date,project:t.project_name||"(사업 없음)",vendors:t.vendors.split(",").filter(Boolean).join(", "),item:e.length===1?`${e[0].item_name} × ${e[0].qty}`:`${e[0]?.item_name||""} 외 ${e.length-1}건`,lines:n,receipt_lines:r,amount:t.total_amount,stages:[["발주","done"],["구매서",et(t.id).length?"done":""],["입고",d||a?"done":p?"partial":""],["정산",et(t.id).some(k=>k.status==="정산")?"done":""],["계산서",""]],received:d,late:!d&&!!t.due_date&&t.due_date<H(0),overdue:!d&&!!t.due_date&&t.due_date<H(0),arrived:a?a.occurred_at.slice(0,10):null,checked:null,tasks:[],events:s.map(k=>({...k,task_no:null,label:k.summary})),quiet:Ge(g,H(0)),eta:N,eta_src:t.due_date?"납기":"평소 걸린 날",buy_ids:et(t.id).map(k=>k.id)}}function zt(t,e,n){let r=H(-n),s=Te().filter(i=>i.order_date>=r).map(tr);e&&(s=s.filter(i=>[i.doc_no,i.project,i.vendors,i.item].some(o=>(o||"").includes(e))));let a=H(7),d=s.filter(i=>!i.received),p={late:d.filter(i=>i.due&&i.due<H(0)),soon:d.filter(i=>i.due&&i.due>=H(0)&&i.due<=a),quiet:d.filter(i=>i.quiet>=30)},g=new Set([...p.late,...p.soon,...p.quiet].map(i=>i.id)),j={todo:g.size,open:d.length,late:p.late.length,all:s.length},N=t==="all"?s:t==="open"?d:t==="late"?p.late:s.filter(i=>g.has(i.id)),k=new Map;for(let i of N)k.has(i.project)||k.set(i.project,[]),k.get(i.project).push(i);let v=[...k.entries()].sort((i,o)=>o[1].filter(c=>c.late).length-i[1].filter(c=>c.late).length||o[1][0].date.localeCompare(i[1][0].date)),T={};for(let[i,o]of k){let c=s.filter(l=>l.project===i),b=c.filter(l=>!l.received),_=b.sort((l,u)=>(u.eta||"").localeCompare(l.eta||""))[0]||null,y={};for(let l of["조립","출고","설치"]){let u=S.milestones.find(h=>h.project===i&&h.kind===l);y[l]={planned:u?.planned||null,done:u?.done||null}}T[i]={open:b.length,eta:_?.eta||null,by:_,orders:c,tasks:[],ms:y}}return{groups:v,counts:j,todo:p,plans:T,milestone_kinds:["조립","출고","설치"],today:H(0),receipt_token:"demo"+Date.now()}}var nr=(t,e)=>S.lines.filter(r=>r.item_name===e&&S.orders.find(s=>s.id===r.header_id)?.project_code===t);function rr(t){let e=S.planOrder.filter(v=>v.plan_id===t.id).map(v=>{let T=S.orders.find(o=>o.id===v.order_id);if(!T)return null;let i=Se(T.id).filter(o=>o.item_name===v.line_key).map(o=>({header_id:T.id,item_name:o.item_name,spec:o.spec,qty:o.qty,unit_price:o.unit_price,vendor_name:o.vendor_name,inbound:ke(o.id)}));return{order_id:T.id,doc_no:T.doc_no,date:T.order_date,line_key:v.line_key,lines:i,vendor:i[0]?.vendor_name||"",arrived:i.length>0&&i.every(o=>o.inbound>=o.qty)}}).filter(Boolean),n=e.reduce((v,T)=>v+T.lines.reduce((i,o)=>i+o.qty,0),0),r=e.reduce((v,T)=>v+T.lines.reduce((i,o)=>i+o.inbound,0),0),s=t.status;e.length&&(s=t.status==="입고"||n>0&&r>=n||e.every(v=>v.arrived)?"입고":"발주");let a=nr(t.project_code,t.item_name),d=a.reduce((v,T)=>v+T.qty,0),p=a.length?{qty:d,short:Math.max(0,(t.qty||0)-d),last:S.orders.find(v=>v.id===a[a.length-1].header_id)?.order_date,vendor:a[a.length-1].vendor_name}:null,g=e.length&&n<(t.qty||0)?(t.qty||0)-n:0,j=S.lines.filter(v=>v.item_name===t.item_name),N=[...new Set(j.map(v=>v.vendor_name))].map(v=>{let T=j.filter(o=>o.vendor_name===v),i=T.sort((o,c)=>c.header_id-o.header_id)[0];return{vendor:v,count:T.length,date:S.orders.find(o=>o.id===i.header_id)?.order_date,price:i.unit_price,spec:i.spec}}),k=e.length?[]:a.map(v=>{let T=S.orders.find(i=>i.id===v.header_id);return{order_id:T.id,doc_no:T.doc_no,order_date:T.order_date,project_code:T.project_code,item_name:v.item_name,spec:v.spec,qty:v.qty,vendor_name:v.vendor_name,score:1}});return{...t,links:e,state:s,linked_qty:e.length?n:null,short:g,linked:e.length>0,received:r,order_cands:k,cands:N,ordered:p,files:[]}}var Ae=t=>S.plan.filter(e=>e.project_code===t).sort((e,n)=>e.position-n.position).map(rr);function sr(t){let e=S.projects.find(s=>s.code===t),n=Ae(t).map(s=>({l:s,short:s.linked?Math.min(s.short,s.ordered?s.ordered.short:s.qty):s.ordered?s.ordered.short:s.qty})).filter(({l:s,short:a})=>s.status==="확정"&&s.vendor_name&&a>0);if(!n.length)return"만들 줄 없음 (견적 '확정' + 거래처 + 남은 수량 필요)";let r=new Map;for(let s of n)r.has(s.l.vendor_name)||r.set(s.l.vendor_name,[]),r.get(s.l.vendor_name).push(s);for(let[s,a]of r){let d=g=>S.items.find(j=>j.name===g),p=Vt({project_code:t,project_name:e.name,manager_name:ve.manager_name,note:"발주계획에서 만듦"},a.map(({l:g,short:j})=>({vendor_name:s,item_name:g.item_name,model:d(g.item_name)?.model,spec:g.spec,qty:j,unit_price:g.quote_price||0})));a.forEach(({l:g})=>S.planOrder.push({plan_id:g.id,order_id:p.id,line_key:g.item_name,linked_at:we(),linked_by:ve.username}))}return`발주서 ${r.size}건 만듦 (결재대기): ${[...r.keys()].join(", ")}`}var Et=[],I=(t,e,n)=>Et.push({method:t,re:new RegExp("^"+e.replace(/\{(\w+)\}/g,(r,s)=>`(?<${s}>${/id$/.test(s)?"\\d+":"[^/]+"})`)+"$"),fn:n}),le=(t,e)=>({html:[t,e]}),ze=(t,e)=>e+(t.embed?(e.includes("?")?"&":"?")+"embed=1":""),Be=(t,e)=>{let n=String(t??"").replace(/,/g,"").trim();if(n==="")return 0;let r=Number(n);return isFinite(r)||_e(`${e}: 숫자가 아님 '${t}'`),r};I("GET","/",t=>{let e=t.q.status||"all";e={active:"awaiting",done:"approved"}[e]||e,["all","awaiting","approved","ready","ordered","partial","received"].includes(e)||(e="all");let n=Te(),r={all:n.length};for(let d of["awaiting","approved","ready","ordered","partial","received"])r[d]=n.filter(p=>p.effective_status===d).length;r.active=r.awaiting,r.done=r.approved;let s=e==="all"?n:n.filter(d=>d.effective_status===e),a=d=>[...new Set(d.filter(Boolean))].sort();return le("orders_list.html",{orders:s,orders_total:s.length,status:e,counts:r,filter_choices:{vendors:a(S.lines.map(d=>d.vendor_name)),projects:We().map(d=>({project_code:d.code,project_name:d.name})),managers:a(S.orders.map(d=>d.manager_name)),item_names:a(S.lines.map(d=>d.item_name))}})});var ot=t=>{let e=S.orders.find(n=>n.id===Number(t));return e?{header:e,lines:Se(e.id)}:null};I("GET","/orders/new",t=>le("order_form.html",{order:null,embed:t.embed,...Je()}));I("GET","/orders/{id}",t=>{let e=ot(t.p.id);if(!e)return{redirect:"/"};let n={},r=0,s=0;for(let j of e.lines){let N=ke(j.id);r+=j.qty,s+=N,n[j.id]={ordered:j.qty,inbound:N,remaining:j.qty-N,fully_received:N>=j.qty}}let a=e.header,d=r?Math.round(s/r*100):0,p=S.events.filter(j=>j.ref_id===a.id).sort((j,N)=>N.occurred_at.localeCompare(j.occurred_at)),g={received_pct:d,total_ordered:r,total_inbound:s,steps:[{key:"quoted",label:"견적",done:!!a.quoted_at,at:a.quoted_at,manual:!0},{key:"approved",label:"결재",done:a.status==="승인완료",at:null,manual:!1},{key:"ordered",label:"발주",done:!!a.sent_at,at:a.sent_at,manual:!1},{key:"received",label:"입고",done:d>=100,at:null,manual:!1,partial:d>0&&d<100,pct:d},{key:"used",label:"출고",done:!1,at:null,manual:!1},{key:"paid",label:"정산",done:!1,at:null,manual:!1},{key:"tax",label:"계산서",done:!1,at:null,manual:!1,bonus:!0}]};return le("order_detail.html",{order:e,embed:t.embed,inbound_summary:n,process:g,events:p})});I("GET","/orders/{id}/edit",t=>{let e=ot(t.p.id);return e?le("order_form.html",{order:e,embed:t.embed,...Je()}):{redirect:"/"}});var ar=["doc_no","order_date","project_code","project_name","manager_name","due_date","location","issuer","vat_mode","note"],Ht=t=>St(t,ar,"order_date","발주일자");function St(t,e,n,r){let s=Object.fromEntries(e.map(g=>[g,(t.get(g)||"").trim()]));s[n]&&!/^\d{4}-\d{2}-\d{2}$/.test(s[n])&&_e(`${r} 형식 오류 '${s[n]}' (YYYY-MM-DD)`),s.project_code&&!s.project_name&&(s.project_name=S.projects.find(g=>g.code===s.project_code)?.name||"");let a=g=>t.getAll(g).length?t.getAll(g):t.getAll(g+"[]"),p=a("line_item").map((g,j)=>({item_name:(g||"").trim(),vendor_name:(a("line_vendor")[j]||"").trim(),model:a("line_model")[j]||"",spec:a("line_spec")[j]||"",qty:Be(a("line_qty")[j],"수량"),unit_price:Be(a("line_unit_price")[j],"단가"),note:a("line_note")[j]||""})).filter(g=>g.item_name);return{header:s,lines:p}}I("POST","/orders",t=>{let{header:e,lines:n}=Ht(t.form);return n.length?(Vt(e,n),{redirect:ze(t,"/")}):{status:400,raw:"<h1>저장 실패</h1><p>품목 줄이 하나도 없습니다. 품명을 적은 줄이 있어야 저장됩니다.</p>"}});I("POST","/orders/{id}",t=>{let e=S.orders.find(a=>a.id===Number(t.p.id));if(!e)return{redirect:"/"};let{header:n,lines:r}=Ht(t.form);if(!r.length)return{status:400,raw:"<h1>저장 실패</h1><p>품목 줄이 하나도 없습니다.</p>"};let s=Se(e.id);return Object.assign(e,Object.fromEntries(Object.entries(n).filter(([a,d])=>a!=="doc_no"||d)),{revision_count:e.revision_count+1}),Jt(e,r.map(a=>({...a,id:s.find(d=>d.item_name===a.item_name&&d.spec===a.spec)?.id}))),Fe(e.id,"order.updated","발주서 수정"),oe(`발주서 ${e.doc_no} 수정 · 라인 ${r.length}건`),{redirect:ze(t,`/orders/${e.id}`)}});var Yt=(t,e,n,r=[])=>{let s=[...new Set(n.map(a=>a.vendor_name).filter(Boolean))].join(", ");S.trash.push({id:he("trash"),kind:t,ref_id:e.id,doc_no:e.doc_no,summary:`${s||"거래처 없음"} · ${n[0]?.item_name||""}${n.length>1?` 외 ${n.length-1}건`:""}`,deleted_by:ve.name,deleted_at:we(),data:{header:e,lines:n,links:r}}),oe(`${t==="order"?"발주서":"구매서"} ${e.doc_no} 삭제 (지운 전표로)`)};I("POST","/orders/{id}/delete",t=>{let e=Number(t.p.id),n=S.orders.find(r=>r.id===e);return n&&Yt("order",n,Se(e),S.planOrder.filter(r=>r.order_id===e)),S.orders=S.orders.filter(r=>r.id!==e),S.lines=S.lines.filter(r=>r.header_id!==e),S.planOrder=S.planOrder.filter(r=>r.order_id!==e),{redirect:"/"}});I("POST","/orders/bulk-approve",t=>{let e=String(t.form.get("ids")||"").split(",").map(Number).filter(Boolean),n=S.orders.filter(s=>e.includes(s.id));if(t.form.get("undo")==="1"){let s=n.filter(a=>(a.status==="승인완료"||a.approval_step>0)&&!a.sent_at);return s.forEach(a=>{a.status="승인대기",a.approval_step=0}),oe(`발주서 ${s.length}건 결재 되돌림`),{json:{ok:!0,changed:s.length,asked:e.length}}}let r=n.filter(s=>s.status!=="승인완료");return r.forEach(s=>{s.status="승인완료",Fe(s.id,"order.approved","결재 완료")}),oe(`발주서 ${r.length}건 일괄 결재${r.length?": "+r.map(s=>s.doc_no).join(", "):""}`),{redirect:"/"}});I("POST","/orders/{id}/status",t=>{let e=S.orders.find(n=>n.id===Number(t.p.id));return e?(e.status=t.form.get("status")||e.status,e.status==="승인완료"&&Fe(e.id,"order.approved","결재 완료"),oe(`발주서 ${e.doc_no} 상태 → ${e.status}`),{status:204,text:""}):{status:404,text:""}});I("POST","/orders/{id}/quoted/toggle",t=>{let e=S.orders.find(n=>n.id===Number(t.p.id));return e?(e.quoted_at=e.quoted_at?null:we(),e.quoted_by=e.quoted_at?ve.name:null,oe(`발주서 ${e.doc_no} 견적 ${e.quoted_at?"✓ 표시":"해제"}`),{text:e.quoted_at?"1":"0"}):{status:404,text:""}});var lt=(t,e)=>{t.drafted=e,t.drafted_at=e?we():null,t.drafted_by=e?ve.name:null};I("POST","/orders/{id}/drafted/toggle",t=>{let e=S.orders.find(r=>r.id===Number(t.p.id));if(!e)return{status:404,json:{error:"없음"}};lt(e,e.drafted?0:1),oe(`발주서 ${e.doc_no} 기안 ${e.drafted?"✓ 표시":"○ 해제"}`);let n=Gt(e).effective_status;return{json:{drafted:e.drafted,effective_status:n,effective_label:bt[n]}}});I("POST","/orders/bulk-drafted",t=>{let e=String(t.form.get("ids")||"").split(",").map(Number);return S.orders.filter(n=>e.includes(n.id)).forEach(n=>lt(n,t.form.get("drafted")==="1"?1:0)),{redirect:"/"}});I("POST","/api/orders/{id}/field",t=>{let e=S.orders.find(r=>r.id===Number(t.p.id)),n=t.form.get("field");return!e||!["due_date","manager_name","note"].includes(n)?{status:400,json:{ok:!1,error:"unsupported field"}}:(e[n]=t.form.get("value")||null,oe(`발주서 ${e.doc_no} ${{due_date:"납기",manager_name:"담당",note:"비고"}[n]} → ${e[n]||"(비움)"}`),{json:{ok:!0}})});I("GET","/api/last-price",t=>{let e=S.lines.filter(n=>n.item_name===t.q.item&&(!t.q.vendor||n.vendor_name===t.q.vendor)).sort((n,r)=>r.header_id-n.header_id);return e.length?{json:{found:!0,price:e[0].unit_price,date:S.orders.find(n=>n.id===e[0].header_id)?.order_date,source:"order"}}:{json:{found:!1}}});I("GET","/api/price-history",t=>({json:{item:t.q.item,spec:t.q.spec||"",rows:S.lines.filter(e=>e.item_name===t.q.item).sort((e,n)=>n.header_id-e.header_id).slice(0,12).map(e=>({src:"발주",d:S.orders.find(n=>n.id===e.header_id)?.order_date,vendor_name:e.vendor_name,unit_price:e.unit_price}))}}));I("POST","/api/orders/read-doc",()=>({status:400,json:{error:"전시관에서는 견적서 읽기를 막아 두었습니다"}}));I("GET","/flow",t=>{let e=["todo","open","late","all"].includes(t.q.show)?t.q.show:"todo",n=Math.min(365,Math.max(7,Number(t.q.days)||365)),r=new URLSearchParams(t.q).toString();return le("flow_board.html",{show:e,q:t.q.q||"",days:n,stages:["발주","구매서","입고","정산","계산서"],back:"/flow"+(r?"?"+r:""),...zt(e,t.q.q||"",n)})});I("POST","/flow/orders/{id}/arrival",t=>{let e=t.form,n=S.orders.find(d=>d.id===Number(t.p.id)),r=String(e.get("back")||"").startsWith("/flow")?e.get("back"):"/flow";n||_e("발주서가 없습니다");let s=e.get("state"),a=e.get("date")||H(0);if(["yes","no","undo","part"].includes(s)||_e("알 수 없는 입고 상태"),a>H(0)&&_e("입고일은 오늘 이후로 지정할 수 없습니다"),s==="part"){let d=e.get("request_id")||"",p=`${n.id}|${e.get("line_id")}|${e.get("qty")}|${a}`;if(d&&S.receipts[d])return S.receipts[d]!==p&&_e("같은 입고 요청의 내용이 달라졌습니다. 화면을 새로 고친 뒤 다시 하세요"),{redirect:r};let g=Be(e.get("qty"),"수량");g<=0&&_e("수량은 0보다 커야 함");let j=Se(n.id).find(k=>k.id===Number(e.get("line_id")));j||_e("이 발주서의 물건 품목을 골라 주세요");let N=j.qty-ke(j.id);g>N&&_e(`받을 잔량 ${N}보다 많은 수량입니다`),Me(S,he,n,j.id,g,a),d&&(S.receipts[d]=p),oe(`발주서 ${n.doc_no} ${j.item_name} ${g} 입고`)}else if(s==="yes"){for(let d of Se(n.id)){let p=d.qty-ke(d.id);p>0&&Me(S,he,n,d.id,p,a)}oe(`발주서 ${n.doc_no} 전량 입고`)}else Fe(n.id,s==="no"?"arrival.pending":"arrival.cancelled",s==="no"?"아직 안 옴":"입고 확인 취소"),oe(`발주서 ${n.doc_no} ${s==="no"?"아직 안 옴":"입고 확인 취소"}`);return{redirect:r}});I("POST","/flow/milestone",t=>{let e=t.form.get("project");for(let n of["조립","출고","설치"]){let r=t.form.get(`${n}_planned`)||null,s=t.form.get(`${n}_done`)||null;for(let d of[r,s])d&&!/^\d{4}-\d{2}-\d{2}$/.test(d)&&_e("날짜 형식이 맞지 않음");let a=S.milestones.find(d=>d.project===e&&d.kind===n);a?Object.assign(a,{planned:r,done:s}):(r||s)&&S.milestones.push({project:e,kind:n,planned:r,done:s})}return oe(`사업 일정 적음 · ${e}`),{redirect:String(t.form.get("back")||"/flow")}});I("GET","/dashboard",()=>{let t=Te(),e=H(0),n=t.filter(p=>!["received"].includes(p.effective_status)),r=p=>{let j=Se(p.id).filter(N=>ke(N.id)<N.qty);return{id:p.id,doc_no:p.doc_no,order_date:p.order_date,project_name:p.project_name,manager_name:p.manager_name,due_date:p.due_date,status:p.status,remaining_lines:j.length,remaining_qty:j.reduce((N,k)=>N+k.qty-ke(k.id),0),first_item:p.first_item,days_left:p.due_date?Ge(e,p.due_date):null}},s=[];for(let p=5;p>=0;p--){let g=new Date;g.setDate(1),g.setMonth(g.getMonth()-p);let j=Dt(g).slice(0,7);s.push({label:`${g.getMonth()+1}월`,ym:j,total:t.filter(N=>N.order_date.startsWith(j)).reduce((N,k)=>N+k.total_amount,0),is_current:p===0})}let a={};for(let p of S.lines)a[p.vendor_name]=(a[p.vendor_name]||0)+p.amount;let d=Object.values(a).reduce((p,g)=>p+g,0)||1;return le("dashboard.html",{today:e,overdue:n.filter(p=>p.due_date&&p.due_date<e).map(r),upcoming:n.filter(p=>p.due_date&&p.due_date>=e&&p.due_date<=H(14)).map(r),no_due:n.filter(p=>!p.due_date).map(r),unsent:t.filter(p=>["approved","ready"].includes(p.effective_status)).map(r),chart:s,chart_max:Math.max(1,...s.map(p=>p.total)),low_stock:[],top_vendors:Object.entries(a).sort((p,g)=>g[1]-p[1]).slice(0,5).map(([p,g])=>({vendor:p,total:g,share:Math.round(g/d*1e3)/10})),turnover:[],pending_approvals:t.filter(p=>p.status==="승인대기").slice(0,10),pending_inbound_purchases:rt().filter(p=>p.status==="입고대기"),upcoming_settlements:rt().filter(p=>p.status!=="정산"&&p.pay_due&&p.pay_due<=H(7)).map(p=>({...p,days_left:Ge(e,p.pay_due)})),missing_drafts:[],price_drifts:[],flow:s.map(p=>({ym:p.ym,order_total:p.total,settle_total:0})),flow_max:Math.max(1,...s.map(p=>p.total))})});function ir(t){let e=Te().filter(n=>n.project_code===t.code);return{...t,used_count:e.length,last_used:e[0]?.order_date||null,order_count:e.length,line_count:e.reduce((n,r)=>n+r.line_count,0),done_count:e.filter(n=>n.effective_status==="received").length,spent_amount:e.reduce((n,r)=>n+r.total_amount,0),last_order_date:e[0]?.order_date||null}}I("GET","/projects",()=>{let t=S.projects.map(ir),e=t.filter(r=>r.status==="진행"),n=e.filter(r=>r.budget);return le("projects_list.html",{projects:t,today:H(0),managers:["김성진"],stats:{active:e.length,total_spent:t.reduce((r,s)=>r+s.spent_amount,0),avg_budget_pct:n.length?Math.round(n.reduce((r,s)=>r+s.spent_amount/s.budget*100,0)/n.length):0,soon_due:e.filter(r=>r.end_date&&r.end_date<=H(30)).length}})});I("GET","/projects/{code}",t=>{let e=S.projects.find(d=>d.code===t.p.code);if(!e)return{status:404,html:["error.html",{code:404,title:"사업 없음",message:"그런 사업이 없습니다."}]};let n=Ae(e.code),r={입고:"입고",발주:"발주"},s=n.map(d=>({state:d.state,linked_qty:d.linked_qty,short:d.short,linked:d.linked,received:d.received,name:d.item_name,spec:d.spec,gu:d.gu,need:d.qty,unit:d.unit,vendor:d.vendor_name,docs:d.links.map(p=>({id:p.order_id,doc_no:p.doc_no})),members:[],receipts:[],remaining:Math.max(0,(d.qty||0)-d.received),label:r[d.state]||(d.state==="재고 사용"?"재고 사용":d.received>0&&d.received<(d.qty||0)?"부분입고":"미정")})),a=Te().filter(d=>d.project_code===e.code).map(d=>({...d,many_items:d.line_count>1,receipts:S.stock.filter(p=>p.note.includes(d.doc_no)).map(p=>{let g=S.stockLines.find(j=>j.header_id===p.id);return{item:g.item_name,date:p.move_date,qty:g.qty}})}));return le("project_view.html",{project:e,rows:s,orders:a,purchases:rt().filter(d=>d.project_code===e.code),done:s.filter(d=>d.state==="입고").length,going:s.filter(d=>d.state==="발주").length,left:s.filter(d=>!["입고","발주","재고 사용"].includes(d.state)).length})});var Xt=["","미발주","확인 필요","견적요청","견적받음","결재 대기","확정","구두발주","재고 사용","발주","입고"];I("GET","/plans",t=>{let e=S.projects.filter(r=>S.plan.some(s=>s.project_code===r.code)).map(r=>{let s=Ae(r.code),a=d=>s.filter(d).length;return{code:r.code,name:r.name,client:r.client_name,total:s.length,done:a(d=>d.state==="입고"),arrive:a(d=>d.state==="입고"),doing:a(d=>d.state==="발주"),decide:a(d=>!["발주","입고","재고 사용"].includes(d.state)),updated_at:s.reduce((d,p)=>p.updated_at>d?p.updated_at:d,""),finished:s.every(d=>["입고","재고 사용"].includes(d.state))}}),n=t.q.done==="1";return le("plans_list.html",{rows:n?e:e.filter(r=>!r.finished),projects:We(),hidden_done:e.filter(r=>r.finished).length,show_done:n})});var kt=[["decide","내가 정할 것",["확인 필요","결재 대기"]],["vendor","발주처 정할 것",["미발주",""]],["order","발주 넣을 것",["견적받음","확정"]],["quote","견적 기다리는 것",["견적요청"]],["verbal","견적서 오면 입력할 것",["구두발주"]],["arrive","입고 기다리는 것",["발주"]]];I("GET","/plans/todo",()=>{let t=Object.fromEntries(kt.map(([n])=>[n,[]])),e=0;for(let n of[...S.projects].sort((r,s)=>r.code.localeCompare(s.code)))for(let r of Ae(n.code)){let s=kt.find(([,,a])=>a.includes(r.state||""))?.[0]||null;if(r.short&&s==="arrive"&&(s="vendor"),!s){e++;continue}t[s].push({...r,project_name:n.name,last_note:(r.note||"").split(" / ").pop(),days:r.updated_at?Ge(r.updated_at.slice(0,10),H(0)):null})}return le("plan_todo.html",{groups:kt.map(([n,r])=>[n,r,t[n]]),done:e})});I("GET","/plans/{code}",t=>{let e=S.projects.find(n=>n.code===t.p.code);return e?le("plan_detail.html",{project:e,lines:Ae(e.code),folder:"",folder_saved:!0,files:[],photo_count:0,projects:We(),z_folders:[],statuses:Xt,msg:t.q.msg||"",item_hints:S.items.map(n=>n.name)}):{status:404,html:["error.html",{code:404,title:"사업 없음",message:"그런 사업이 없습니다."}]}});I("POST","/plans/{code}/orders",t=>({redirect:`/plans/${t.p.code}?msg=${encodeURIComponent(sr(t.p.code))}`}));I("POST","/plans/{code}/line",t=>{let e=(t.form.get("item_name")||"").trim(),n=String(t.form.get("qty")||"").replace(/,/g,"");if(!e||n&&!isFinite(Number(n)))return{redirect:`/plans/${t.p.code}?add=1&msg=${encodeURIComponent("품명은 꼭, 수량은 숫자로 적어 주세요")}`};let r=S.items.find(s=>s.name===e);return S.plan.push({id:he("plan"),project_code:t.p.code,item_name:e,spec:t.form.get("spec")||r?.spec||"",qty:n?Number(n):null,unit:t.form.get("unit")||r?.unit||"",vendor_name:"",status:t.form.get("status")||"미발주",quote_price:null,note:"",source:"직접",position:S.plan.length,created_at:H(0),updated_at:H(0),gu:"",per:null}),{redirect:`/plans/${t.p.code}?add=1`}});I("POST","/plans/{code}/paste",t=>{for(let e of String(t.form.get("text")||"").split(/\r?\n/).map(n=>n.split("	")).filter(n=>(n[0]||"").trim())){let[n,r,s,a]=e.map(d=>(d||"").trim());S.plan.push({id:he("plan"),project_code:t.p.code,item_name:n,spec:r||"",qty:s&&Number(s.replace(/,/g,""))||null,unit:a||"",vendor_name:"",status:"확인 필요",quote_price:null,note:"",source:t.form.get("source")||"직접",position:S.plan.length,created_at:H(0),updated_at:H(0),gu:"",per:null})}return{redirect:`/plans/${t.p.code}`}});I("POST","/plans/{code}/copy",t=>{let e=String(t.form.get("src")||"").split(" ")[0],n=S.plan.filter(r=>r.project_code===e);return n.length?(n.forEach(r=>S.plan.push({...r,id:he("plan"),project_code:t.p.code,status:"미발주",position:S.plan.length,created_at:H(0),updated_at:H(0)})),{redirect:`/plans/${t.p.code}?msg=${encodeURIComponent(`${n.length}줄 복사함`)}`}):{redirect:`/plans/${t.p.code}?msg=${encodeURIComponent("복사할 품목이 없습니다: "+e)}`}});var or=["item_name","spec","qty","unit","vendor_name","status","quote_price","note","gu","per"];I("POST","/plans/lines/{id}",t=>{let e=S.plan.find(r=>r.id===Number(t.p.id));if(!e)return{status:404,json:{ok:!1,error:"줄 없음"}};let n=Object.keys(t.json||{}).filter(r=>or.includes(r));if(!n.length)return{status:400,json:{ok:!1,error:"고칠 칸이 없습니다"}};oe(`발주계획 ${e.project_code} '${e.item_name}' ${n.map(r=>`${r}=${t.json[r]??""}`).join(", ")}`);for(let r of n){let s=t.json[r];if(r==="status"&&!Xt.includes(s))return{status:400,json:{ok:!1,error:"없는 상태: "+s}};["qty","quote_price","per"].includes(r)&&(s=String(s??"").replace(/,/g,"").trim()===""?null:Number(String(s).replace(/,/g,""))),e[r]=s}return e.updated_at=H(0),{json:{ok:!0}}});I("POST","/plans/lines/{id}/link",t=>(S.planOrder.push({plan_id:Number(t.p.id),order_id:Number(t.json.order_id),line_key:t.json.item,linked_at:we(),linked_by:ve.username}),{json:{ok:!0}}));I("POST","/plans/lines/{id}/unlink",t=>(S.planOrder=S.planOrder.filter(e=>!(e.plan_id===Number(t.p.id)&&e.order_id===Number(t.json.order_id))),{json:{ok:!0}}));I("POST","/plans/lines/{id}/delete",t=>(S.plan=S.plan.filter(e=>e.id!==Number(t.p.id)),S.planOrder=S.planOrder.filter(e=>e.plan_id!==Number(t.p.id)),{json:{ok:!0}}));var lr=t=>{let e=S.lines.filter(a=>a.vendor_name===t.name),n=H(0).slice(0,7),r=S.orders.filter(a=>e.some(d=>d.header_id===a.id)),s=r.filter(a=>a.order_date.startsWith(n));return{...t,month_count:s.length,month_amount:e.filter(a=>s.some(d=>d.id===a.header_id)).reduce((a,d)=>a+d.amount,0),last_order_date:r.map(a=>a.order_date).sort().pop()||null,on_time_rate:r.length?90:null,fail_rate:0,price_change_pct:0}};I("GET","/vendors",t=>le("vendors_list.html",{vendors:S.vendors.map(lr),embed:t.embed}));I("GET","/vendors/new",t=>le("vendor_form.html",{vendor:null,embed:t.embed}));I("GET","/vendors/{id}/edit",t=>le("vendor_form.html",{vendor:S.vendors.find(e=>e.id===Number(t.p.id))||null,embed:t.embed}));var dr=["name","business_no","phone","fax","email","contact_person","address","note","category","payment_terms_days","payment_terms_label"],Qt=(t,e)=>{let n=Object.fromEntries(dr.map(r=>[r,(t.form.get(r)||"").trim()]));return n.name||_e("거래처 이름을 적어 주세요"),S.vendors.some(r=>r.name===n.name&&r!==e)?{status:400,raw:"<p>같은 이름의 거래처가 이미 있습니다.</p>"}:(n.payment_terms_days=n.payment_terms_days?Number(n.payment_terms_days):null,e?Object.assign(e,n):S.vendors.push({id:he("vendor"),...n,created_at:H(0)}),oe(`거래처 '${n.name}' ${e?"수정":"추가"}`),{redirect:e?ze(t,"/vendors"):"/vendors"})};I("POST","/vendors",t=>Qt(t,null));I("POST","/vendors/{id}",t=>Qt(t,S.vendors.find(e=>e.id===Number(t.p.id))));I("POST","/vendors/{id}/delete",t=>{let e=S.vendors.find(r=>r.id===Number(t.p.id)),n=e?S.lines.filter(r=>r.vendor_name===e.name).length:0;return n?{status:400,raw:`<p>이 거래처는 발주서 줄에 <b>${n}건</b> 쓰이고 있어 삭제할 수 없습니다.</p>`}:(S.vendors=S.vendors.filter(r=>r!==e),{redirect:"/vendors"})});var cr=t=>{let e=S.lines.filter(a=>a.item_name===t.name).sort((a,d)=>d.header_id-a.header_id),n=on().find(a=>a.item_name===t.name)?.balance||0,r=e[0]?.unit_price??null,s=e[1]?.unit_price??null;return{...t,balance:n,recent_price:r,prev_price:s,order_doc_count:new Set(e.map(a=>a.header_id)).size,purchase_doc_count:new Set(S.plines.filter(a=>a.item_name===t.name).map(a=>a.header_id)).size,price_delta_pct:r&&s?Math.round((r-s)/s*1e3)/10:null}};I("GET","/items",t=>{let e=t.q.category||null,n=S.items.map(cr),r=e?n.filter(a=>a.category===e):n,s=[...new Set(S.items.map(a=>a.category))].sort();return le("items_list.html",{items:r,items_total:r.length,current_category:e,categories:[{category:null,label:"전체",n:n.length},...s.map(a=>({category:a,label:a,n:n.filter(d=>d.category===a).length}))],stats:{total:n.length,categories:s.length,asset_value:n.reduce((a,d)=>a+d.balance*(d.unit_price||0),0),new_count:0,eol_count:n.filter(a=>a.status==="단종").length}})});var Zt=(t,e)=>le("item_form.html",{item:e,embed:t.embed,vendors:S.vendors,categories:[...new Set(S.items.map(n=>n.category))].sort()});I("GET","/items/new",t=>Zt(t,null));I("GET","/items/{id}/edit",t=>Zt(t,S.items.find(e=>e.id===Number(t.p.id))||null));var pr=["name","model","spec","unit","unit_price","note","category","supplier","status"],en=(t,e)=>{let n=Object.fromEntries(pr.map(r=>[r,(t.form.get(r)||"").trim()]));if(n.name||_e("품명을 적어 주세요"),S.items.some(r=>r!==e&&r.name===n.name&&r.spec===n.spec&&r.model===n.model))return{status:400,raw:"<p>같은 이름의 품목이 이미 있습니다.</p>"};if(n.unit_price=n.unit_price?Be(n.unit_price,"단가"):0,e)Object.assign(e,n,{updated_at:H(0)});else{let r=he("item");S.items.push({id:r,code:"MT"+String(r).padStart(6,"0"),...n,consumable:0,created_at:H(0),updated_at:H(0)})}return oe(`품목 '${n.name}' ${e?"수정":"추가"}`),{redirect:"/items"}};I("POST","/items",t=>en(t,null));I("POST","/items/{id}",t=>en(t,S.items.find(e=>e.id===Number(t.p.id))));I("POST","/items/{id}/delete",t=>(S.items=S.items.filter(e=>e.id!==Number(t.p.id)),{redirect:"/items"}));var tn=["","미발주","확인 필요","견적요청"];I("GET","/plans/{code}/rfq",t=>{let e=S.projects.find(r=>r.code===t.p.code);if(!e)return{redirect:"/plans"};let n=new Map;for(let r of Ae(e.code).filter(s=>!s.linked&&tn.includes(s.status||""))){let s=r.vendor_name||"";n.has(s)||n.set(s,{vendor:s,email:Ve(s)?.email||"",lines:[]}),n.get(s).lines.push(r)}return le("plan_rfq.html",{project:e,company:"울림음향",groups:[...n.values()].sort((r,s)=>(r.vendor==="")-(s.vendor==="")||r.vendor.localeCompare(s.vendor))})});I("POST","/plans/{code}/rfq/sent",t=>{let e=(t.json?.ids||[]).map(Number).slice(0,200),n=String(t.json?.vendor||"").slice(0,60),r=`견적요청 ${H(0).slice(5).replace("-","/")}`+(n?" "+n:""),s=0;for(let a of S.plan.filter(d=>e.includes(d.id)&&tn.includes(d.status||"")))a.status="견적요청",a.note=a.note?`${a.note} / ${r}`:r,a.updated_at=H(0),s++;return oe(`발주계획 ${t.p.code} 견적요청 보냄 표시 ${s}줄 (${n})`),{json:{changed:s}}});var He=t=>S.plines.filter(e=>e.header_id===t).sort((e,n)=>e.position-n.position);function nn(t){let e=He(t.id),n=e.reduce((s,a)=>s+a.amount,0),r=e.reduce((s,a)=>s+a.vat_amount,0);return{...t,line_count:e.length,ordered_qty:e.reduce((s,a)=>s+a.qty,0),total_amount:n,vat_total:r,grand_total:t.vat_mode==="inclusive"?n:n+r,vendors:[...new Set(e.map(s=>s.vendor_name).filter(Boolean))].join(","),first_item:e[0]?.item_name||"",first_spec:e[0]?.spec||"",items_concat:e.map(s=>s.item_name).join(",")}}var rt=()=>S.purchases.map(nn).sort((t,e)=>e.buy_date.localeCompare(t.buy_date)||e.id-t.id),st=["입고대기","입고","출하","정산"],rn=t=>{let e=S.purchases.find(n=>n.id===Number(t));return e?{header:e,lines:He(e.id)}:null},wt=t=>[...new Set(t.filter(Boolean))].sort();I("GET","/purchases",t=>{let e=["all",...st].includes(t.q.status)?t.q.status:"all",n=rt(),r=e==="all"?n:n.filter(s=>s.status===e);return le("purchase_list.html",{purchases:r,purchases_total:r.length,status:e,counts:{all:n.length,...Object.fromEntries(st.map(s=>[s,n.filter(a=>a.status===s).length]))},filter_choices:{vendors:wt(S.plines.map(s=>s.vendor_name)),projects:We().map(s=>({project_code:s.code,project_name:s.name})),managers:wt(S.purchases.map(s=>s.manager_name)),item_names:wt(S.plines.map(s=>s.item_name))}})});I("GET","/purchases/new",t=>{let e={embed:t.embed,...Je()},r=(t.q.from_orders||t.q.from_order||"").split(",").map(Number).filter(Boolean).map(ot).filter(Boolean);if(r.length){let s=r[0].header;e.purchase={header:{id:null,doc_no:"",buy_date:H(0),project_code:s.project_code,project_name:s.project_name,manager_name:s.manager_name,pay_due:"",location:s.location,issuer:s.issuer,vat_mode:s.vat_mode,note:r.length>1?`발주 ${r.map(a=>a.header.doc_no).join(", ")} 통합 구매`:s.note,from_order_ids:r.map(a=>a.header.id).join(",")},lines:r.flatMap(a=>a.lines)}}else e.available_orders=Te();return le("purchase_form.html",e)});I("GET","/purchases/pick-order",t=>{let e=(t.q.q||"").trim().toLowerCase(),n=t.q.only_open!=="0",r=Te();return e&&(r=r.filter(s=>[s.doc_no,s.vendors,s.first_item,s.project_name].join(" ").toLowerCase().includes(e))),n&&(r=r.filter(s=>s.effective_status!=="received")),le("purchase_pick_order.html",{orders:r,q:t.q.q||"",only_open:n,embed:t.embed})});I("GET","/purchases/{id}",t=>{let e=rn(t.p.id);if(!e)return{redirect:"/purchases"};let n=e.header,r=ur(n).map(a=>a.doc_no),s=S.stock.filter(a=>a.source_purchase_id===n.id||a.move_type==="out"&&a.note.includes(`직송 구매서 ${n.doc_no}`)||a.move_type==="in"&&r.some(d=>a.note.startsWith(`발주 ${d} `))).sort((a,d)=>a.id-d.id);return le("purchase_detail.html",{purchase:e,embed:t.embed,moves:s,invoices:[],events:[]})});var ur=t=>String(t.from_order_ids||"").split(",").map(Number).map(e=>S.orders.find(n=>n.id===e)).filter(Boolean);I("GET","/purchases/{id}/edit",t=>{let e=rn(t.p.id);return e?le("purchase_form.html",{purchase:e,embed:t.embed,...Je()}):{redirect:"/purchases"}});var sn=["doc_no","buy_date","project_code","project_name","manager_name","pay_due","location","issuer","vat_mode","note","from_order_ids"];function an(t,e){S.plines=S.plines.filter(n=>n.header_id!==t.id),e.forEach((n,r)=>S.plines.push(Wt(t,n,r,"pline")))}I("POST","/purchases",t=>{let{header:e,lines:n}=St(t.form,sn,"buy_date","구매일자");if(!n.length)return{status:400,raw:"<h1>저장 실패</h1><p>품목 줄이 하나도 없습니다. 품명을 적은 줄이 있어야 저장됩니다.</p>"};let r=e.buy_date||H(0),s=`BF-${r.replace(/-/g,"/")}-`,a=Math.max(0,...S.purchases.filter(p=>p.doc_no.startsWith(s)).map(p=>Number(p.doc_no.slice(s.length))||0))+1,d={id:he("purchase"),...e,doc_no:e.doc_no||s+String(a).padStart(2,"0"),buy_date:r,manager_name:e.manager_name||ve.manager_name,vat_mode:e.vat_mode||"exclusive",status:"입고대기",drafted:0,drafted_at:null,drafted_by:null,auto_generated:0,created_at:we()};return S.purchases.push(d),an(d,n),oe(`구매서 ${d.doc_no} 생성 · 거래처 ${[...new Set(n.map(p=>p.vendor_name).filter(Boolean))].join(", ")||"(미지정)"} · 라인 ${n.length}건`),{redirect:ze(t,"/purchases")}});I("POST","/purchases/bulk-status",t=>{let e=String(t.form.get("ids")||"").split(",").map(Number),n=st.includes(t.form.get("status"))?t.form.get("status"):"입고",r=S.purchases.filter(s=>e.includes(s.id));return r.forEach(s=>s.status=n),oe(`구매서 ${r.length}건 일괄 상태 → ${n}`),{redirect:"/purchases"}});I("POST","/purchases/bulk-drafted",t=>{let e=String(t.form.get("ids")||"").split(",").map(Number),n=t.form.get("drafted")!=="0"?1:0,r=S.purchases.filter(s=>e.includes(s.id));return r.forEach(s=>lt(s,n)),oe(`구매서 ${r.length}건 기안 일괄 ${n?"표시":"해제"}`),{redirect:"/purchases"}});I("POST","/purchases/{id}",t=>{let e=S.purchases.find(a=>a.id===Number(t.p.id));if(!e)return{redirect:"/purchases"};let{header:n,lines:r}=St(t.form,sn,"buy_date","구매일자");if(!r.length)return{status:400,raw:"<h1>저장 실패</h1><p>품목 줄이 하나도 없습니다.</p>"};let s=He(e.id);return Object.assign(e,Object.fromEntries(Object.entries(n).filter(([a,d])=>a!=="doc_no"||d))),an(e,r.map(a=>({...a,id:s.find(d=>d.item_name===a.item_name&&d.spec===a.spec)?.id}))),oe(`구매서 ${e.doc_no} 수정 · 라인 ${r.length}건`),{redirect:ze(t,`/purchases/${e.id}`)}});I("POST","/purchases/{id}/delete",t=>{let e=Number(t.p.id),n=S.purchases.find(r=>r.id===e);return n&&Yt("purchase",n,He(e),S.payments.filter(r=>r.purchase_id===e)),S.purchases=S.purchases.filter(r=>r.id!==e),S.plines=S.plines.filter(r=>r.header_id!==e),S.payments=S.payments.filter(r=>r.purchase_id!==e),{redirect:"/purchases"}});I("POST","/purchases/{id}/status",t=>{let e=S.purchases.find(n=>n.id===Number(t.p.id));return e?(e.status=st.includes(t.form.get("status"))?t.form.get("status"):"입고대기",oe(`구매서 ${e.doc_no} 상태 → ${e.status}`),{status:204,text:""}):{status:404,text:""}});I("POST","/purchases/{id}/drafted/toggle",t=>{let e=S.purchases.find(n=>n.id===Number(t.p.id));return e?(lt(e,e.drafted?0:1),oe(`구매서 ${e.doc_no} 기안 ${e.drafted?"✓ 표시":"○ 해제"}`),{json:{drafted:e.drafted}}):{status:404,text:""}});I("POST","/purchases/{id}/direct",t=>{let e=S.purchases.find(s=>s.id===Number(t.p.id));if(!e)return{redirect:"/purchases"};let n=He(e.id).map(s=>({vendor_name:s.vendor_name,item_name:s.item_name,spec:s.spec,qty:s.qty})),r=String(t.form.get("site")||"").trim()||"현장";return at("in",{note:`구매서 ${e.doc_no} 입고 (현장 직송)`,source_purchase_id:e.id},n),at("out",{note:`${r} 직송 · 직송 구매서 ${e.doc_no}`,project_code:e.project_code,project_name:e.project_name},n),oe(`구매서 ${e.doc_no} 현장 직송 처리`),{redirect:`/purchases/${e.id}`}});I("POST","/flow/orders/{id}/direct",t=>{let e=S.orders.find(s=>s.id===Number(t.p.id));e||_e("발주서가 없습니다");let n=t.form.get("date")||H(0),r=[];for(let s of Se(e.id)){let a=s.qty-ke(s.id);a>0&&(Me(S,he,e,s.id,a,n),r.push({vendor_name:s.vendor_name,item_name:s.item_name,spec:s.spec,qty:a}))}return r.length&&at("out",{move_date:n,note:`${e.project_name||"현장"} 직송 · 발주 ${e.doc_no}`,project_code:e.project_code,project_name:e.project_name},r),oe(`발주서 ${e.doc_no} 현장 직송 도착`),{redirect:String(t.form.get("back")||"/flow").startsWith("/flow")&&t.form.get("back")||"/flow"}});var Ot=t=>{let e=nn(S.purchases.find(s=>s.id===t)),n=S.payments.filter(s=>s.purchase_id===t).sort((s,a)=>s.pay_date.localeCompare(a.pay_date)),r=n.reduce((s,a)=>s+a.amount,0);return{total:e.grand_total,paid:r,balance:e.grand_total-r,status:e.status,items:n}},fr=t=>{let e=Ot(t.id);e.items.length&&e.balance<=.5?t.status="정산":t.status==="정산"&&e.items.length&&(t.status="입고")};I("GET","/api/payments/purchase/{id}",t=>S.purchases.some(e=>e.id===Number(t.p.id))?{json:Ot(Number(t.p.id))}:{status:404,json:{error:"구매서 없음"}});I("POST","/api/payments/purchase/{id}",t=>{let e=S.purchases.find(r=>r.id===Number(t.p.id));if(!e)return{status:404,json:{error:"구매서 없음"}};let n=Be(t.form.get("amount"),"금액");return n<=0?{status:400,json:{error:"금액은 0보다 커야 합니다"}}:(S.payments.push({id:he("payment"),purchase_id:e.id,pay_date:t.form.get("pay_date")||H(0),amount:n,method:t.form.get("method")||"",note:t.form.get("note")||"",username:ve.name}),fr(e),oe(`구매서 ${e.doc_no} 지불 ${n.toLocaleString("en-US")}원 기록`),{json:{ok:!0}})});I("DELETE","/api/payments/{id}",t=>{let e=S.payments.find(r=>r.id===Number(t.p.id));if(!e)return{status:404,json:{ok:!1,error:"not found"}};S.payments=S.payments.filter(r=>r!==e);let n=S.purchases.find(r=>r.id===e.purchase_id);if(n){let r=Ot(n.id);n.status==="정산"&&r.balance>.5&&(n.status="입고")}return oe(`지불 기록 삭제 id=${e.id}`),{json:{ok:!0}}});function at(t,e,n){let r=e.move_date||H(0),s=t==="in"?"입고":"출고",a=S.stock.filter(p=>p.move_date===r&&p.move_type===t).length+1,d={id:he("stock"),doc_no:e.doc_no||`${s}-${r}-${a}`,move_type:t,move_date:r,warehouse:e.warehouse||"파주 창고",manager_name:e.manager_name||ve.manager_name,note:e.note||"",created_at:we(),source_purchase_id:e.source_purchase_id||null,project_code:e.project_code||"",project_name:e.project_name||""};S.stock.push(d);for(let p of n)S.stockLines.push({id:he("stockLine"),header_id:d.id,vendor_name:p.vendor_name||"",item_name:p.item_name,spec:p.spec||"",qty:p.qty,order_line_id:p.order_line_id||null,inspect_status:t==="in"?p.inspect_status||"pass":null,note:p.note||""});return d}function mr(t){let e=S.stockLines.filter(s=>s.header_id===t.id),n=e.map(s=>S.lines.find(a=>a.id===s.order_line_id)).find(Boolean),r=n&&S.orders.find(s=>s.id===n.header_id);return{...t,vendor_name:e[0]?.vendor_name||"",first_item:e[0]?.item_name||"",first_spec:e[0]?.spec||"",line_count:e.length,total_qty:e.reduce((s,a)=>s+a.qty,0),project_code:r?.project_code||t.project_code||"",project_name:r?.project_name||t.project_name||"",order_id:r?.id||null,order_no:r?.doc_no||""}}function on(){let t=new Map;for(let e of S.stockLines){let n=S.stock.find(d=>d.id===e.header_id);if(!n||!e.item_name)continue;let r=S.items.find(d=>d.name===e.item_name),s=t.get(e.item_name)||{item_id:r?.id||null,item_code:r?.code||"",item_name:e.item_name,spec:r?.spec||e.spec||"",in_qty:0,fail_qty:0,return_qty:0,out_qty:0},a=e.inspect_status||"pass";n.move_type==="out"?s.out_qty+=e.qty:s[a==="fail"?"fail_qty":a==="return"?"return_qty":"in_qty"]+=e.qty,t.set(e.item_name,s)}return[...t.values()].map(e=>({...e,balance:e.in_qty-e.out_qty})).sort((e,n)=>e.item_name.localeCompare(n.item_name))}var Tt=t=>t==="out"?"out":"in",hr=t=>le("stock_list.html",{move_type:t,moves:S.stock.filter(e=>e.move_type===t).map(mr).sort((e,n)=>n.move_date.localeCompare(e.move_date)||n.id-e.id)});I("GET","/stock-moves",t=>hr(Tt(t.q.type)));I("GET","/inbound",()=>({redirect:"/stock-moves?type=in"}));I("GET","/outbound",()=>({redirect:"/stock-moves?type=out"}));function Lt(t,e){let n={move_type:t,...Je()};if(t==="in"&&e.from_order){let r=ot(e.from_order),s=r?r.lines.map(a=>({l:a,got:ke(a.id)})).filter(({l:a,got:d})=>a.qty-d>0):[];s.length&&(n.from_order_no=r.header.doc_no,n.move={header:{id:null,move_date:H(0),doc_no:"",warehouse:"",manager_name:r.header.manager_name,note:`발주 ${r.header.doc_no} 입고`,move_type:"in"},lines:s.map(({l:a,got:d})=>({vendor_name:a.vendor_name,item_name:a.item_name,spec:a.spec,qty:a.qty-d,note:"",order_line_id:a.id,ordered_qty:a.qty,inbound_qty:d}))})}else t==="out"&&e.item&&(n.move={header:{id:null,move_date:H(0),note:""},lines:[{item_name:e.item,spec:e.spec||"",qty:"",autofocus:!0}]});return le("stock_form.html",n)}I("GET","/stock-moves/new",t=>Lt(Tt(t.q.type),t.q));I("GET","/inbound/new",t=>Lt("in",t.q));I("GET","/outbound/new",t=>Lt("out",t.q));function jt(t,e){let n=t.form,r=p=>n.getAll(p),s=Object.fromEntries(["doc_no","move_date","warehouse","manager_name","note"].map(p=>[p,(n.get(p)||"").trim()]));s.move_date&&!/^\d{4}-\d{2}-\d{2}$/.test(s.move_date)&&_e(`날짜 형식 오류 '${s.move_date}' (YYYY-MM-DD)`);let a=r("line_item").map((p,g)=>({item_name:(p||"").trim(),vendor_name:(r("line_vendor")[g]||"").trim(),spec:r("line_spec")[g]||"",qty:Be(r("line_qty")[g],"수량"),note:r("line_note")[g]||"",inspect_status:r("line_inspect")[g]||"pass",order_line_id:Number(r("line_order_line_id")[g])||null})).filter(p=>p.item_name);a.length||_e("품목 줄이 하나도 없습니다"),a.some(p=>!(p.qty>0))&&_e("수량은 0보다 커야 합니다");let d=at(e,s,a);for(let p of a.filter(g=>g.order_line_id)){let g=S.lines.find(j=>j.id===p.order_line_id);g&&Fe(g.header_id,"arrival.partial",`${g.item_name} ${p.qty} 입고 (누계 ${ke(g.id)}/${g.qty})`)}return oe(`${e==="in"?"입고":"출고"} ${d.doc_no} 생성 · 품목 ${a.length}건`),{redirect:`/stock-moves?type=${e}`}}I("POST","/stock-moves",t=>jt(t,Tt(t.q.type)));I("POST","/inbound",t=>jt(t,"in"));I("POST","/outbound",t=>jt(t,"out"));I("GET","/stock",()=>le("stock_balance.html",{balance:on()}));I("GET","/stock/{id}",t=>{let e=S.stock.find(n=>n.id===Number(t.p.id));return e?le("stock_detail.html",{move:{header:e,lines:S.stockLines.filter(n=>n.header_id===e.id)},embed:t.embed}):{redirect:"/stock"}});I("POST","/stock/{id}/delete",t=>{let e=S.stock.find(n=>n.id===Number(t.p.id));return e?(S.stock=S.stock.filter(n=>n!==e),S.stockLines=S.stockLines.filter(n=>n.header_id!==e.id),oe(`${e.move_type==="in"?"입고":"출고"} ${e.doc_no} 삭제`),{redirect:`/stock-moves?type=${e.move_type}`}):{redirect:"/stock"}});I("GET","/sales",()=>{let t=S.sales.map(e=>{let n=S.salesLines.filter(a=>a.header_id===e.id),r=n.reduce((a,d)=>a+d.amount,0),s=n.reduce((a,d)=>a+d.vat_amount,0);return{...e,line_count:n.length,total_amount:r,vat_total:s,grand_total:e.vat_mode==="inclusive"?r:r+s,first_item:n[0]?.item_name||"",items_concat:n.map(a=>a.item_name).join(",")}}).sort((e,n)=>n.sale_date.localeCompare(e.sale_date)||n.id-e.id);return le("sales_list.html",{rows:t,kpi:{count:t.length,supply_sum:t.reduce((e,n)=>e+n.grand_total-n.vat_total,0),grand_sum:t.reduce((e,n)=>e+n.grand_total,0)}})});I("GET","/audit-log",t=>{let e=Math.min(1e3,Number(t.q.limit)||200),n=t.q.username||"",r=[...S.audit].filter(s=>!n||s.username===n).sort((s,a)=>a.id-s.id).slice(0,e);return le("audit_log.html",{rows:r,filter_username:n,users:[{username:ve.username,name:ve.name}],embed:t.embed})});var xt={order:"발주서",purchase:"구매서"};I("GET","/trash",t=>le("trash.html",{rows:[...S.trash].sort((e,n)=>n.id-e.id),label:xt,msg:t.q.msg||""}));I("POST","/trash/{id}/restore",t=>{let e=S.trash.find(s=>s.id===Number(t.p.id));if(!e)return{redirect:`/trash?msg=${encodeURIComponent("이미 되살렸거나 없는 전표입니다.")}`};let[n,r]=e.kind==="order"?["orders","lines"]:["purchases","plines"];return S[n].some(s=>s.doc_no===e.doc_no)?{redirect:`/trash?msg=${encodeURIComponent(`${xt[e.kind]} ${e.doc_no} 번호가 이미 쓰이고 있어 되살릴 수 없습니다.`)}`}:(S[n].push(e.data.header),S[r].push(...e.data.lines),e.kind==="order"?S.planOrder.push(...e.data.links):S.payments.push(...e.data.links),S.trash=S.trash.filter(s=>s!==e),oe(`${xt[e.kind]} ${e.doc_no} 되살림`),{redirect:e.kind==="order"?`/orders/${e.data.header.id}`:`/purchases/${e.data.header.id}`})});var vr=["","미발주","확인 필요","견적요청","견적받음","결재 대기","확정"];function _r(t){let e=t.state||"";return vr.includes(e)?["발주 전",["","미발주"].includes(e)?"":e]:e==="구두발주"?["발주함","구두 발주, 서류 전"]:e==="입고"?["입고 완료",""]:e==="재고 사용"?["재고로 충당",""]:e==="발주"?t.received&&t.linked_qty?["일부 입고",`${t.received.toLocaleString("en-US")}/${t.linked_qty.toLocaleString("en-US")} 받음`]:t.short?["발주함",`${t.short} 모자람, 나머지 발주 전`]:["발주함",""]:[e,""]}I("GET","/share/{tok}",t=>{let e=H(0),n=H(7),r=zt("all","",400),s=r.groups.flatMap(j=>j[1]),a=Object.fromEntries(s.map(j=>[j.id,j])),d=s.filter(j=>!j.received&&j.date>=H(-60)&&j.receipt_lines.length).sort((j,N)=>(j.eta||"9999").localeCompare(N.eta||"9999")||j.doc_no.localeCompare(N.doc_no)).map(j=>({id:j.id,when:j.eta&&j.eta<e?"지남":j.eta&&j.eta<=n?"7일 안":"그 뒤",eta:j.eta,eta_src:j.due?"납기":"예상",project:j.project,item:j.item,vendor:j.vendors,doc_no:j.doc_no,date:j.date,partial:j.stages.find(N=>N[0]==="입고")[1]==="partial"})),p=[];for(let j of S.projects){let N=Ae(j.code);if(!N.length)continue;let k={},v=[];for(let T of N){let[i,o]=_r(T);k[i]=(k[i]||0)+1;let c=T.links.filter(b=>!b.arrived&&a[b.order_id]).map(b=>a[b.order_id].eta).filter(Boolean).sort();v.push({item:T.item_name,spec:T.spec||"",qty:T.qty,unit:T.unit||"",state:i,more:o,eta:c.length&&!["입고 완료","재고로 충당"].includes(i)?c.pop():""})}["발주 전","발주함","일부 입고"].some(T=>k[T])&&p.push({name:j.name,count:k,lines:v})}p.sort((j,N)=>(N.count["발주 전"]||0)-(j.count["발주 전"]||0)||j.name.localeCompare(N.name));let g=Object.entries(r.plans).flatMap(([j,N])=>Object.entries(N.ms).filter(([,k])=>k.planned&&!k.done).map(([k,v])=>({date:v.planned,kind:k,project:j,late:v.planned<e}))).sort((j,N)=>j.date.localeCompare(N.date));return le("share.html",{v:t.q.v==="project"?"project":"date",tok:t.p.tok,today:e,made:we().slice(0,16),dates:d,projects:p,schedule:g})});I("GET","/api/inbox",()=>{let t=Te(),e=t.filter(s=>s.effective_status!=="received"&&s.due_date&&s.due_date<H(0)),n=t.filter(s=>s.effective_status==="awaiting"),r=[...e.map(s=>({kind:"late",severity:"danger",label:`납기 지남 · ${s.first_vendor}`,sub:`${s.doc_no} · 납기 ${s.due_date}`,href:"/flow?show=late"})),...n.length?[{kind:"approve",severity:"warning",label:`결재 대기 ${n.length}건`,sub:"발주서 목록 결재대기 탭",href:"/?status=awaiting"}]:[]];return{json:{items:r,count:r.length}}});I("GET","/api/search",t=>{let e=(t.q.q||"").trim();return e?{json:{results:[...S.orders.filter(r=>r.doc_no.includes(e)||r.project_name.includes(e)).slice(0,5).map(r=>({kind:"발주서",label:r.doc_no,sub:r.project_name,href:`/orders/${r.id}`})),...S.vendors.filter(r=>r.name.includes(e)).map(r=>({kind:"거래처",label:r.name,sub:r.category,href:`/vendors/${r.id}/edit`})),...S.items.filter(r=>r.name.includes(e)).map(r=>({kind:"품목",label:r.name,sub:r.spec,href:`/items/${r.id}/edit`})),...S.projects.filter(r=>r.name.includes(e)).map(r=>({kind:"사업",label:r.name,sub:r.code,href:`/projects/${r.code}`}))].slice(0,15)}}:{json:{results:[]}}});var ln=t=>t.path.replace(/^\/api\/user-settings\//,"");I("GET","/api/user-settings/filter-preset/{scope}",()=>({json:{items:[]}}));I("POST","/api/user-settings/filter-preset/{scope}",()=>({json:{ok:!0,id:1}}));I("DELETE","/api/user-settings/filter-preset/{scope}",()=>({json:{ok:!0}}));I("GET","/api/user-settings/{kind}/{scope}",t=>({json:{value:S.userSettings[ln(t)]??null}}));I("PUT","/api/user-settings/{kind}/{scope}",t=>(S.userSettings[ln(t)]=t.json?.value??null,{json:{ok:!0}}));I("GET","/api/comments/order/{id}",t=>({json:{items:S.comments.filter(e=>e.ref===Number(t.p.id))}}));I("POST","/api/comments/order/{id}",t=>(S.comments.push({id:he("comment"),ref:Number(t.p.id),username:ve.name,body:t.form.get("body")||"",created_at:we()}),{json:{ok:!0}}));I("DELETE","/api/comments/{cid}",t=>(S.comments=S.comments.filter(e=>e.id!==Number(t.p.cid)),{json:{ok:!0}}));I("GET","/api/attachments/order/{id}",()=>({json:{items:[]}}));var dn=new Set(["POST","PUT","DELETE","PATCH"]);function cn(t){Re="";let e=br(t);return dn.has(t.method)&&S&&!t.path.startsWith("/api/user-settings/")&&S.audit.push({id:he("audit"),created_at:we(),username:ve.username,action:`${t.method} ${t.path}`,status_code:e.status||(e.redirect?303:200),detail:Re||(e.blocked?tt:"")}),e}function br(t){for(let e of Et){if(e.method!==t.method)continue;let n=e.re.exec(t.path);if(n)try{return{...e.fn({...t,p:n.groups||{}}),changed:dn.has(t.method)}}catch(r){if(!(r instanceof nt))throw r;return Re="실패: "+r.message,t.path.startsWith("/api/")?{status:400,json:{error:r.message}}:{status:400,html:["error.html",{code:400,title:"입력 오류",message:r.message}]}}}return t.path.startsWith("/api/")?{status:503,json:{error:tt}}:{status:200,blocked:!0,html:["error.html",{code:"전시",title:tt,message:"이 전시는 발주계획 → 발주서 → 결재 → 입고 → 구매서 흐름과 그 둘레 화면만 열어 두었습니다. 왼쪽 메뉴에서 자물쇠가 없는 화면으로 돌아가세요."}]}}var Mt=(t,e)=>Et.some(n=>n.method===t&&n.re.test(e));function pn(t){return t.replace(/<a\b([^>]*?)\shref="(\/(?!\/|static\/)[^"#]*)"([^>]*)>/g,(e,n,r,s)=>r.includes("${")||Mt("GET",r.split("?")[0])?e:`<a${n} href="${r}" data-bf-locked${/\stitle="/.test(e)?"":' title="전시 범위 밖 화면"'}${s}>`).replace(/<form\b([^>]*?)\saction="(\/(?!\/)[^"#]*)"([^>]*)>/g,(e,n,r,s)=>{let a=(/\smethod="(\w+)"/i.exec(e)?.[1]||"get").toUpperCase();return r.includes("${")||Mt(a,r.split("?")[0])?e:`<form${n} action="${r}" data-bf-locked${s}>`})}var qe=self.registration.scope,Ne=qe+"app",yr="orders|plans|flow|projects|vendors|items|dashboard|api|inbound|purchases|share|settings|logout|reports|sales|stock-moves|stock|tasks|bom-legacy|bom|locations|issuers|users|audit-log|trash|change-password|purchase-check|month-close|settlement|payment-queue|payables|profit|quote-ref|tax-invoices|delivery-notes",fn=t=>t.replace(/(["'`(])\/static\//g,`$1${qe}static/`).replace(new RegExp(`(["'\`])\\/(?=(?:${yr})\\b|[?#]|["'\`])`,"g"),`$1${Ne}/`),gr=`<style>.nav-item[data-bf-locked]{opacity:.45}.nav-item[data-bf-locked]::after{content:"🔒";font-size:11px;margin-left:auto;padding-left:6px}
.nav-group:not(:has(.nav-item:not([data-bf-locked])))>summary{opacity:.55}a[data-bf-locked]{cursor:not-allowed}
.bf-lock-tip{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483000;background:#17212B;color:#fff;padding:10px 16px;border-radius:10px;font:14px/1.5 sans-serif;max-width:90vw;box-shadow:0 6px 24px rgba(0,0,0,.25)}</style>
<script>(function(){var M="전시 범위 밖 화면입니다 · 이 전시는 발주계획 → 발주서 → 결재 → 입고 → 구매서 흐름과 그 둘레 화면만 열어 두었습니다";
function tell(){var t;try{t=window.top.toast}catch(_){}t=t||window.toast;if(t)return t({msg:M,kind:"info",duration:3200});
var d=document.querySelector(".bf-lock-tip")||document.body.appendChild(Object.assign(document.createElement("div"),{className:"bf-lock-tip",role:"status"}));d.textContent=M;clearTimeout(d._t);d._t=setTimeout(function(){d.remove()},3200)}
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[data-bf-locked]");if(!a)return;e.preventDefault();e.stopImmediatePropagation();tell()},true);
document.addEventListener("submit",function(e){if(!e.target.hasAttribute("data-bf-locked"))return;e.preventDefault();e.stopImmediatePropagation();tell()},true);})();<\/script>`,un=`<script>(function(){var B=${JSON.stringify(qe)},A=${JSON.stringify(Ne)};
function fix(u){return typeof u==="string"&&u.charAt(0)==="/"&&u.charAt(1)!=="/"&&u.indexOf(B)!==0&&u.indexOf(new URL(B).pathname)!==0?(u.indexOf("/static/")===0?B+u.slice(1):A+u):u}
window.__bfApp=fix;var f=window.fetch;window.fetch=function(i,o){return f.call(window,typeof i==="string"?fix(i):i,o)};
var xo=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(m,u){arguments[1]=fix(u);return xo.apply(this,arguments)};
var wo=window.open;window.open=function(u){arguments[0]=fix(u);return wo.apply(window,arguments)};})();<\/script>${gr}`,kr=()=>`<script src="${qe}../shell.js" data-name="바이플로우" data-reset="${qe}" data-tour="${qe}tour.js" data-note="데이터는 모두 가짜 · 처음으로 누르면 처음 상태로"><\/script>`,wr=`<style>.inbox-badge[hidden]{display:none}.shell{min-height:calc(100vh - var(--museum-band))}.side{top:var(--museum-band);height:calc(100vh - var(--museum-band))}
@media (max-width:760px),((pointer:coarse) and (max-height:500px)){.side{height:auto}.side .global-search-popup{top:calc(56px + var(--museum-band))}
.nav-panel:popover-open{top:var(--museum-band);height:calc(100dvh - var(--museum-band))}}</style>`,xr=()=>new Promise((t,e)=>{let n=indexedDB.open("buyflow-demo",1);n.onupgradeneeded=()=>n.result.createObjectStore("s"),n.onsuccess=()=>t(n.result),n.onerror=()=>e(n.error)}),mn=async(t,e)=>{let n=await xr();return new Promise((r,s)=>{let a=n.transaction("s",t),d=e(a.objectStore("s"));a.oncomplete=()=>r(d&&d.result),a.onerror=()=>s(a.error)})},qt=()=>mn("readwrite",t=>t.put(S,"state")),hn=null,Er=()=>hn||(hn=mn("readonly",t=>t.get("state")).then(t=>t?Ut(t):(it(),qt())).catch(()=>it()));self.addEventListener("install",()=>self.skipWaiting());self.addEventListener("activate",t=>t.waitUntil(self.clients.claim()));self.addEventListener("message",t=>{t.data?.type==="reset"&&(it(),hn=Promise.resolve(),t.waitUntil(qt().then(()=>t.ports[0]?.postMessage("ok"))))});var Sr=t=>{let e={};for(let[n,r]of t)e[n]=r;return Object.defineProperty(e,"toString",{value:()=>t.toString(),enumerable:!1}),e};async function Or(t){let e=t.headers.get("content-type")||"";if(e.includes("application/json"))return{form:new FormData,json:await t.json().catch(()=>({}))};if(e.includes("form"))return{form:await t.formData(),json:null};let n=await t.text();if(n.trim().startsWith("{"))try{return{form:new FormData,json:JSON.parse(n)}}catch{}return{form:new FormData,json:null}}var At=(t,e=200)=>new Response(t,{status:e,headers:{"content-type":"text/html; charset=utf-8"}});async function Tr(t,e){await Er();let n=decodeURIComponent(e.pathname.slice(new URL(Ne).pathname.length))||"/",r=Sr(e.searchParams),s=["1","true"].includes(r.embed),{form:a,json:d}=t.method==="GET"?{form:new FormData,json:null}:await Or(t),p;try{p=cn({method:t.method,path:n,q:r,form:a,json:d,embed:s})}catch(v){console.error(v),p={status:500,html:["error.html",{code:500,title:"전시용 서버 오류",message:String(v&&v.message||v)}]}}if(p.changed&&await qt(),p.redirect)return Response.redirect(Ne+p.redirect,303);if(p.json!==void 0)return new Response(JSON.stringify(p.json),{status:p.status||200,headers:{"content-type":"application/json"}});if(p.text!==void 0)return new Response(p.status===204?null:p.text,{status:p.status||200,headers:{"content-type":"text/plain; charset=utf-8"}});if(p.raw!==void 0)return At(un+p.raw,p.status);let[g,j]=p.html,N={url:{path:n},query_params:r,headers:{"user-agent":t.headers.get("user-agent")||""},state:{user:ve}},k;try{k=pn($t(g,{embed:s,...j,request:N}))}catch(v){return console.error(v),At(`<pre>서식 오류 (${gt(g)}): ${gt(String(v.message||v))}</pre>`,500)}return k=fn(k).replace(/<head>/i,`<head>${un}${s?"":kr()}`),s||(k=k.replace(/<\/head>/i,`${wr}</head>`)),At(k,p.status||200)}self.addEventListener("fetch",t=>{let e=new URL(t.request.url);if(e.href===Ne||e.href.startsWith(Ne+"/")||e.href.startsWith(Ne+"?"))return t.respondWith(Tr(t.request,e));e.href.startsWith(qe+"static/")&&/\.(js|css)$/.test(e.pathname)&&t.respondWith(fetch(t.request).then(async n=>new Response(fn(await n.text()),{status:n.status,headers:{"content-type":n.headers.get("content-type")||"text/plain"}})))});})();
/*! Bundled license information:

nunjucks/browser/nunjucks.js:
  (*! Browser bundle of nunjucks 3.2.4  *)
*/
