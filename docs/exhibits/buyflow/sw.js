(()=>{var Yt=Object.create;var ut=Object.defineProperty;var Xt=Object.getOwnPropertyDescriptor;var Qt=Object.getOwnPropertyNames;var Zt=Object.getPrototypeOf,en=Object.prototype.hasOwnProperty;var tn=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var nn=(e,t,n,s)=>{if(t&&typeof t=="object"||typeof t=="function")for(let d of Qt(t))!en.call(e,d)&&d!==n&&ut(e,d,{get:()=>t[d],enumerable:!(s=Xt(t,d))||s.enumerable});return e};var rn=(e,t,n)=>(n=e!=null?Yt(Zt(e)):{},nn(t||!e||!e.__esModule?ut(n,"default",{value:e,enumerable:!0}):n,e));var mt=tn((qe,Qe)=>{(function(t,n){typeof qe=="object"&&typeof Qe=="object"?Qe.exports=n():typeof define=="function"&&define.amd?define([],n):typeof qe=="object"?qe.nunjucks=n():t.nunjucks=n()})(typeof self<"u"?self:qe,function(){return(function(e){var t={};function n(s){if(t[s])return t[s].exports;var d=t[s]={i:s,l:!1,exports:{}};return e[s].call(d.exports,d,d.exports,n),d.l=!0,d.exports}return n.m=e,n.c=t,n.d=function(s,d,a){n.o(s,d)||Object.defineProperty(s,d,{configurable:!1,enumerable:!0,get:a})},n.n=function(s){var d=s&&s.__esModule?function(){return s.default}:function(){return s};return n.d(d,"a",d),d},n.o=function(s,d){return Object.prototype.hasOwnProperty.call(s,d)},n.p="",n(n.s=11)})([(function(e,p,n){"use strict";var s=Array.prototype,d=Object.prototype,a={"&":"&amp;",'"':"&quot;","'":"&#39;","<":"&lt;",">":"&gt;","\\":"&#92;"},o=/[&"'<>\\]/g,p=e.exports={};function x(w,j){return d.hasOwnProperty.call(w,j)}p.hasOwnProp=x;function A(w){return a[w]}function P(w,j,I){if(I.Update||(I=new p.TemplateError(I)),I.Update(w),!j){var M=I;I=new Error(M.message),I.name=M.name}return I}p._prettifyError=P;function S(w,j,I){var M,$;w instanceof Error&&($=w,w=$.name+": "+$.message),Object.setPrototypeOf?(M=new Error(w),Object.setPrototypeOf(M,S.prototype)):(M=this,Object.defineProperty(M,"message",{enumerable:!1,writable:!0,value:w})),Object.defineProperty(M,"name",{value:"Template render error"}),Error.captureStackTrace&&Error.captureStackTrace(M,this.constructor);var te;if($){var Y=Object.getOwnPropertyDescriptor($,"stack");te=Y&&(Y.get||function(){return Y.value}),te||(te=function(){return $.stack})}else{var ce=new Error(w).stack;te=function(){return ce}}return Object.defineProperty(M,"stack",{get:function(){return te.call(M)}}),Object.defineProperty(M,"cause",{value:$}),M.lineno=j,M.colno=I,M.firstUpdate=!0,M.Update=function(Q){var Z="("+(Q||"unknown path")+")";return this.firstUpdate&&(this.lineno&&this.colno?Z+=" [Line "+this.lineno+", Column "+this.colno+"]":this.lineno&&(Z+=" [Line "+this.lineno+"]")),Z+=`
 `,this.firstUpdate&&(Z+=" "),this.message=Z+(this.message||""),this.firstUpdate=!1,this},M}Object.setPrototypeOf?Object.setPrototypeOf(S.prototype,Error.prototype):S.prototype=Object.create(Error.prototype,{constructor:{value:S}}),p.TemplateError=S;function k(w){return w.replace(o,A)}p.escape=k;function T(w){return d.toString.call(w)==="[object Function]"}p.isFunction=T;function r(w){return d.toString.call(w)==="[object Array]"}p.isArray=r;function i(w){return d.toString.call(w)==="[object String]"}p.isString=i;function c(w){return d.toString.call(w)==="[object Object]"}p.isObject=c;function g(w){return w?typeof w=="string"?w.split("."):[w]:[]}function v(w){var j=g(w);return function(M){for(var $=M,te=0;te<j.length;te++){var Y=j[te];if(x($,Y))$=$[Y];else return}return $}}p.getAttrGetter=v;function b(w,j,I){for(var M={},$=T(j)?j:v(j),te=0;te<w.length;te++){var Y=w[te],ce=$(Y,te);if(ce===void 0&&I===!0)throw new TypeError('groupby: attribute "'+j+'" resolved to undefined');(M[ce]||(M[ce]=[])).push(Y)}return M}p.groupBy=b;function l(w){return Array.prototype.slice.call(w)}p.toArray=l;function u(w){var j=[];if(!w)return j;for(var I=w.length,M=l(arguments).slice(1),$=-1;++$<I;)L(M,w[$])===-1&&j.push(w[$]);return j}p.without=u;function m(w,j){for(var I="",M=0;M<j;M++)I+=w;return I}p.repeat=m;function f(w,j,I){if(w!=null){if(s.forEach&&w.forEach===s.forEach)w.forEach(j,I);else if(w.length===+w.length)for(var M=0,$=w.length;M<$;M++)j.call(I,w[M],M,w)}}p.each=f;function h(w,j){var I=[];if(w==null)return I;if(s.map&&w.map===s.map)return w.map(j);for(var M=0;M<w.length;M++)I[I.length]=j(w[M],M);return w.length===+w.length&&(I.length=w.length),I}p.map=h;function y(w,j,I){var M=-1;function $(){M++,M<w.length?j(w[M],M,$,I):I()}$()}p.asyncIter=y;function _(w,j,I){var M=R(w||{}),$=M.length,te=-1;function Y(){te++;var ce=M[te];te<$?j(ce,w[ce],te,$,Y):I()}Y()}p.asyncFor=_;function L(w,j,I){return Array.prototype.indexOf.call(w||[],j,I)}p.indexOf=L;function R(w){var j=[];for(var I in w)x(w,I)&&j.push(I);return j}p.keys=R;function C(w){return R(w).map(function(j){return[j,w[j]]})}p._entries=C;function q(w){return R(w).map(function(j){return w[j]})}p._values=q;function B(w,j){return w=w||{},R(j).forEach(function(I){w[I]=j[I]}),w}p._assign=p.extend=B;function O(w,j){if(r(j)||i(j))return j.indexOf(w)!==-1;if(c(j))return w in j;throw new Error('Cannot use "in" operator to search for "'+w+'" in unexpected types.')}p.inOperator=O}),(function(e,t,n){"use strict";function s(i,c){for(var g=0;g<c.length;g++){var v=c[g];v.enumerable=v.enumerable||!1,v.configurable=!0,"value"in v&&(v.writable=!0),Object.defineProperty(i,a(v.key),v)}}function d(i,c,g){return c&&s(i.prototype,c),g&&s(i,g),Object.defineProperty(i,"prototype",{writable:!1}),i}function a(i){var c=o(i,"string");return typeof c=="symbol"?c:String(c)}function o(i,c){if(typeof i!="object"||i===null)return i;var g=i[Symbol.toPrimitive];if(g!==void 0){var v=g.call(i,c||"default");if(typeof v!="object")return v;throw new TypeError("@@toPrimitive must return a primitive value.")}return(c==="string"?String:Number)(i)}function p(i,c){i.prototype=Object.create(c.prototype),i.prototype.constructor=i,x(i,c)}function x(i,c){return x=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(v,b){return v.__proto__=b,v},x(i,c)}var A=n(16),P=n(0);function S(i,c){return typeof i!="function"||typeof c!="function"?c:function(){var v=this.parent;this.parent=i;var b=c.apply(this,arguments);return this.parent=v,b}}function k(i,c,g){g=g||{},P.keys(g).forEach(function(b){g[b]=S(i.prototype[b],g[b])});var v=(function(b){p(l,b);function l(){return b.apply(this,arguments)||this}return d(l,[{key:"typename",get:function(){return c}}]),l})(i);return P._assign(v.prototype,g),v}var T=(function(){function i(){this.init.apply(this,arguments)}var c=i.prototype;return c.init=function(){},i.extend=function(v,b){return typeof v=="object"&&(b=v,v="anonymous"),k(this,v,b)},d(i,[{key:"typename",get:function(){return this.constructor.name}}]),i})(),r=(function(i){p(c,i);function c(){var v,b;return b=i.call(this)||this,(v=b).init.apply(v,arguments),b}var g=c.prototype;return g.init=function(){},c.extend=function(b,l){return typeof b=="object"&&(l=b,b="anonymous"),k(this,b,l)},d(c,[{key:"typename",get:function(){return this.constructor.name}}]),c})(A);e.exports={Obj:T,EmitterObj:r}}),(function(e,t,n){"use strict";var s=n(0),d=Array.from,a=typeof Symbol=="function"&&Symbol.iterator&&typeof d=="function",o=(function(){function h(_,L){this.variables=Object.create(null),this.parent=_,this.topLevel=!1,this.isolateWrites=L}var y=h.prototype;return y.set=function(L,R,C){var q=L.split("."),B=this.variables,O=this;if(C&&(O=this.resolve(q[0],!0))){O.set(L,R);return}for(var w=0;w<q.length-1;w++){var j=q[w];B[j]||(B[j]={}),B=B[j]}B[q[q.length-1]]=R},y.get=function(L){var R=this.variables[L];return R!==void 0?R:null},y.lookup=function(L){var R=this.parent,C=this.variables[L];return C!==void 0?C:R&&R.lookup(L)},y.resolve=function(L,R){var C=R&&this.isolateWrites?void 0:this.parent,q=this.variables[L];return q!==void 0?this:C&&C.resolve(L)},y.push=function(L){return new h(this,L)},y.pop=function(){return this.parent},h})();function p(h,y,_){return function(){for(var R=arguments.length,C=new Array(R),q=0;q<R;q++)C[q]=arguments[q];var B=S(C),O,w=P(C);if(B>h.length)O=C.slice(0,h.length),C.slice(O.length,B).forEach(function(M,$){$<y.length&&(w[y[$]]=M)}),O.push(w);else if(B<h.length){O=C.slice(0,B);for(var j=B;j<h.length;j++){var I=h[j];O.push(w[I]),delete w[I]}O.push(w)}else O=C;return _.apply(this,O)}}function x(h){return h.__keywords=!0,h}function A(h){return h&&Object.prototype.hasOwnProperty.call(h,"__keywords")}function P(h){var y=h.length;if(y){var _=h[y-1];if(A(_))return _}return{}}function S(h){var y=h.length;if(y===0)return 0;var _=h[y-1];return A(_)?y-1:y}function k(h){if(typeof h!="string")return h;this.val=h,this.length=h.length}k.prototype=Object.create(String.prototype,{length:{writable:!0,configurable:!0,value:0}}),k.prototype.valueOf=function(){return this.val},k.prototype.toString=function(){return this.val};function T(h,y){return h instanceof k?new k(y):y.toString()}function r(h){var y=typeof h;return y==="string"?new k(h):y!=="function"?h:function(L){var R=h.apply(this,arguments);return typeof R=="string"?new k(R):R}}function i(h,y){return h=h??"",y&&!(h instanceof k)&&(h=s.escape(h.toString())),h}function c(h,y,_){if(h==null)throw new s.TemplateError("attempted to output null or undefined value",y+1,_+1);return h}function g(h,y){if(h!=null)return typeof h[y]=="function"?function(){for(var _=arguments.length,L=new Array(_),R=0;R<_;R++)L[R]=arguments[R];return h[y].apply(h,L)}:h[y]}function v(h,y,_,L){if(h){if(typeof h!="function")throw new Error("Unable to call `"+y+"`, which is not a function")}else throw new Error("Unable to call `"+y+"`, which is undefined or falsey");return h.apply(_,L)}function b(h,y,_){var L=y.lookup(_);return L!==void 0?L:h.lookup(_)}function l(h,y,_){return h.lineno?h:new s.TemplateError(h,y,_)}function u(h,y,_,L){if(s.isArray(h)){var R=h.length;s.asyncIter(h,function(q,B,O){switch(y){case 1:_(q,B,R,O);break;case 2:_(q[0],q[1],B,R,O);break;case 3:_(q[0],q[1],q[2],B,R,O);break;default:q.push(B,R,O),_.apply(this,q)}},L)}else s.asyncFor(h,function(q,B,O,w,j){_(q,B,O,w,j)},L)}function m(h,y,_,L){var R=0,C,q;function B($,te){R++,q[$]=te,R===C&&L(null,q.join(""))}if(s.isArray(h))if(C=h.length,q=new Array(C),C===0)L(null,"");else for(var O=0;O<h.length;O++){var w=h[O];switch(y){case 1:_(w,O,C,B);break;case 2:_(w[0],w[1],O,C,B);break;case 3:_(w[0],w[1],w[2],O,C,B);break;default:w.push(O,C,B),_.apply(this,w)}}else{var j=s.keys(h||{});if(C=j.length,q=new Array(C),C===0)L(null,"");else for(var I=0;I<j.length;I++){var M=j[I];_(M,h[M],I,C,B)}}}function f(h){return typeof h!="object"||h===null||s.isArray(h)?h:a&&Symbol.iterator in h?d(h):h}e.exports={Frame:o,makeMacro:p,makeKeywordArgs:x,numArgs:S,suppressValue:i,ensureDefined:c,memberLookup:g,contextOrFrameLookup:b,callWrap:v,handleError:l,isArray:s.isArray,keys:s.keys,SafeString:k,copySafeness:T,markSafe:r,asyncEach:u,asyncAll:m,inOperator:s.inOperator,fromIterator:f}}),(function(e,t,n){"use strict";function s(W,H){for(var se=0;se<H.length;se++){var ne=H[se];ne.enumerable=ne.enumerable||!1,ne.configurable=!0,"value"in ne&&(ne.writable=!0),Object.defineProperty(W,a(ne.key),ne)}}function d(W,H,se){return H&&s(W.prototype,H),se&&s(W,se),Object.defineProperty(W,"prototype",{writable:!1}),W}function a(W){var H=o(W,"string");return typeof H=="symbol"?H:String(H)}function o(W,H){if(typeof W!="object"||W===null)return W;var se=W[Symbol.toPrimitive];if(se!==void 0){var ne=se.call(W,H||"default");if(typeof ne!="object")return ne;throw new TypeError("@@toPrimitive must return a primitive value.")}return(H==="string"?String:Number)(W)}function p(W,H){W.prototype=Object.create(H.prototype),W.prototype.constructor=W,x(W,H)}function x(W,H){return x=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(ne,ae){return ne.__proto__=ae,ne},x(W,H)}var A=n(1),P=A.Obj;function S(W,H,se){W instanceof H&&se.push(W),W instanceof k&&W.findAll(H,se)}var k=(function(W){p(H,W);function H(){return W.apply(this,arguments)||this}var se=H.prototype;return se.init=function(ae,de){for(var me=arguments,Oe=this,Re=arguments.length,Jt=new Array(Re>2?Re-2:0),Me=2;Me<Re;Me++)Jt[Me-2]=arguments[Me];this.lineno=ae,this.colno=de,this.fields.forEach(function(Ht,zt){var Xe=me[zt+2];Xe===void 0&&(Xe=null),Oe[Ht]=Xe})},se.findAll=function(ae,de){var me=this;return de=de||[],this instanceof r?this.children.forEach(function(Oe){return S(Oe,ae,de)}):this.fields.forEach(function(Oe){return S(me[Oe],ae,de)}),de},se.iterFields=function(ae){var de=this;this.fields.forEach(function(me){ae(de[me],me)})},H})(P),T=(function(W){p(H,W);function H(){return W.apply(this,arguments)||this}return d(H,[{key:"typename",get:function(){return"Value"}},{key:"fields",get:function(){return["value"]}}]),H})(k),r=(function(W){p(H,W);function H(){return W.apply(this,arguments)||this}var se=H.prototype;return se.init=function(ae,de,me){W.prototype.init.call(this,ae,de,me||[])},se.addChild=function(ae){this.children.push(ae)},d(H,[{key:"typename",get:function(){return"NodeList"}},{key:"fields",get:function(){return["children"]}}]),H})(k),i=r.extend("Root"),c=T.extend("Literal"),g=T.extend("Symbol"),v=r.extend("Group"),b=r.extend("Array"),l=k.extend("Pair",{fields:["key","value"]}),u=r.extend("Dict"),m=k.extend("LookupVal",{fields:["target","val"]}),f=k.extend("If",{fields:["cond","body","else_"]}),h=f.extend("IfAsync"),y=k.extend("InlineIf",{fields:["cond","body","else_"]}),_=k.extend("For",{fields:["arr","name","body","else_"]}),L=_.extend("AsyncEach"),R=_.extend("AsyncAll"),C=k.extend("Macro",{fields:["name","args","body"]}),q=C.extend("Caller"),B=k.extend("Import",{fields:["template","target","withContext"]}),O=(function(W){p(H,W);function H(){return W.apply(this,arguments)||this}var se=H.prototype;return se.init=function(ae,de,me,Oe,Re){W.prototype.init.call(this,ae,de,me,Oe||new r,Re)},d(H,[{key:"typename",get:function(){return"FromImport"}},{key:"fields",get:function(){return["template","names","withContext"]}}]),H})(k),w=k.extend("FunCall",{fields:["name","args"]}),j=w.extend("Filter"),I=j.extend("FilterAsync",{fields:["name","args","symbol"]}),M=u.extend("KeywordArgs"),$=k.extend("Block",{fields:["name","body"]}),te=k.extend("Super",{fields:["blockName","symbol"]}),Y=k.extend("TemplateRef",{fields:["template"]}),ce=Y.extend("Extends"),ue=k.extend("Include",{fields:["template","ignoreMissing"]}),Q=k.extend("Set",{fields:["targets","value"]}),Z=k.extend("Switch",{fields:["expr","cases","default"]}),U=k.extend("Case",{fields:["cond","body"]}),G=r.extend("Output"),V=k.extend("Capture",{fields:["body"]}),ie=c.extend("TemplateData"),fe=k.extend("UnaryOp",{fields:["target"]}),pe=k.extend("BinOp",{fields:["left","right"]}),ke=pe.extend("In"),E=pe.extend("Is"),F=pe.extend("Or"),D=pe.extend("And"),K=fe.extend("Not"),z=pe.extend("Add"),X=pe.extend("Concat"),oe=pe.extend("Sub"),ee=pe.extend("Mul"),le=pe.extend("Div"),_e=pe.extend("FloorDiv"),ge=pe.extend("Mod"),xe=pe.extend("Pow"),Ut=fe.extend("Neg"),$t=fe.extend("Pos"),Vt=k.extend("Compare",{fields:["expr","ops"]}),Gt=k.extend("CompareOperand",{fields:["expr","type"]}),Ye=k.extend("CallExtension",{init:function(H,se,ne,ae){this.parent(),this.extName=H.__name||H,this.prop=se,this.args=ne||new r,this.contentArgs=ae||[],this.autoescape=H.autoescape},fields:["extName","prop","args","contentArgs"]}),Wt=Ye.extend("CallExtensionAsync");function Ae(W,H,se){var ne=W.split(`
`);ne.forEach(function(ae,de){ae&&(se&&de>0||!se)&&process.stdout.write(" ".repeat(H));var me=de===ne.length-1?"":`
`;process.stdout.write(""+ae+me)})}function Ce(W,H){if(H=H||0,Ae(W.typename+": ",H),W instanceof r)Ae(`
`),W.children.forEach(function(ae){Ce(ae,H+2)});else if(W instanceof Ye)Ae(W.extName+"."+W.prop+`
`),W.args&&Ce(W.args,H+2),W.contentArgs&&W.contentArgs.forEach(function(ae){Ce(ae,H+2)});else{var se=[],ne=null;W.iterFields(function(ae,de){ae instanceof k?se.push([de,ae]):(ne=ne||{},ne[de]=ae)}),ne?Ae(JSON.stringify(ne,null,2)+`
`,null,!0):Ae(`
`),se.forEach(function(ae){var de=ae[0],me=ae[1];Ae("["+de+"] =>",H+2),Ce(me,H+4)})}}e.exports={Node:k,Root:i,NodeList:r,Value:T,Literal:c,Symbol:g,Group:v,Array:b,Pair:l,Dict:u,Output:G,Capture:V,TemplateData:ie,If:f,IfAsync:h,InlineIf:y,For:_,AsyncEach:L,AsyncAll:R,Macro:C,Caller:q,Import:B,FromImport:O,FunCall:w,Filter:j,FilterAsync:I,KeywordArgs:M,Block:$,Super:te,Extends:ce,Include:ue,Set:Q,Switch:Z,Case:U,LookupVal:m,BinOp:pe,In:ke,Is:E,Or:F,And:D,Not:K,Add:z,Concat:X,Sub:oe,Mul:ee,Div:le,FloorDiv:_e,Mod:ge,Pow:xe,Neg:Ut,Pos:$t,Compare:Vt,CompareOperand:Gt,CallExtension:Ye,CallExtensionAsync:Wt,printNodes:Ce}}),(function(e,t){}),(function(e,t,n){"use strict";function s(c,g){c.prototype=Object.create(g.prototype),c.prototype.constructor=c,d(c,g)}function d(c,g){return d=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(b,l){return b.__proto__=l,b},d(c,g)}var a=n(8),o=n(17),p=n(3),x=n(0),A=x.TemplateError,P=n(2),S=P.Frame,k=n(1),T=k.Obj,r={"==":"==","===":"===","!=":"!=","!==":"!==","<":"<",">":">","<=":"<=",">=":">="},i=(function(c){s(g,c);function g(){return c.apply(this,arguments)||this}var v=g.prototype;return v.init=function(l,u){this.templateName=l,this.codebuf=[],this.lastId=0,this.buffer=null,this.bufferStack=[],this._scopeClosers="",this.inBlock=!1,this.throwOnUndefined=u},v.fail=function(l,u,m){throw u!==void 0&&(u+=1),m!==void 0&&(m+=1),new A(l,u,m)},v._pushBuffer=function(){var l=this._tmpid();return this.bufferStack.push(this.buffer),this.buffer=l,this._emit("var "+this.buffer+' = "";'),l},v._popBuffer=function(){this.buffer=this.bufferStack.pop()},v._emit=function(l){this.codebuf.push(l)},v._emitLine=function(l){this._emit(l+`
`)},v._emitLines=function(){for(var l=this,u=arguments.length,m=new Array(u),f=0;f<u;f++)m[f]=arguments[f];m.forEach(function(h){return l._emitLine(h)})},v._emitFuncBegin=function(l,u){this.buffer="output",this._scopeClosers="",this._emitLine("function "+u+"(env, context, frame, runtime, cb) {"),this._emitLine("var lineno = "+l.lineno+";"),this._emitLine("var colno = "+l.colno+";"),this._emitLine("var "+this.buffer+' = "";'),this._emitLine("try {")},v._emitFuncEnd=function(l){l||this._emitLine("cb(null, "+this.buffer+");"),this._closeScopeLevels(),this._emitLine("} catch (e) {"),this._emitLine("  cb(runtime.handleError(e, lineno, colno));"),this._emitLine("}"),this._emitLine("}"),this.buffer=null},v._addScopeLevel=function(){this._scopeClosers+="})"},v._closeScopeLevels=function(){this._emitLine(this._scopeClosers+";"),this._scopeClosers=""},v._withScopedSyntax=function(l){var u=this._scopeClosers;this._scopeClosers="",l.call(this),this._closeScopeLevels(),this._scopeClosers=u},v._makeCallback=function(l){var u=this._tmpid();return"function("+u+(l?","+l:"")+`) {
if(`+u+") { cb("+u+"); return; }"},v._tmpid=function(){return this.lastId++,"t_"+this.lastId},v._templateName=function(){return this.templateName==null?"undefined":JSON.stringify(this.templateName)},v._compileChildren=function(l,u){var m=this;l.children.forEach(function(f){m.compile(f,u)})},v._compileAggregate=function(l,u,m,f){var h=this;m&&this._emit(m),l.children.forEach(function(y,_){_>0&&h._emit(","),h.compile(y,u)}),f&&this._emit(f)},v._compileExpression=function(l,u){this.assertType(l,p.Literal,p.Symbol,p.Group,p.Array,p.Dict,p.FunCall,p.Caller,p.Filter,p.LookupVal,p.Compare,p.InlineIf,p.In,p.Is,p.And,p.Or,p.Not,p.Add,p.Concat,p.Sub,p.Mul,p.Div,p.FloorDiv,p.Mod,p.Pow,p.Neg,p.Pos,p.Compare,p.NodeList),this.compile(l,u)},v.assertType=function(l){for(var u=arguments.length,m=new Array(u>1?u-1:0),f=1;f<u;f++)m[f-1]=arguments[f];m.some(function(h){return l instanceof h})||this.fail("assertType: invalid type: "+l.typename,l.lineno,l.colno)},v.compileCallExtension=function(l,u,m){var f=this,h=l.args,y=l.contentArgs,_=typeof l.autoescape=="boolean"?l.autoescape:!0;if(m||this._emit(this.buffer+" += runtime.suppressValue("),this._emit('env.getExtension("'+l.extName+'")["'+l.prop+'"]('),this._emit("context"),(h||y)&&this._emit(","),h&&(h instanceof p.NodeList||this.fail("compileCallExtension: arguments must be a NodeList, use `parser.parseSignature`"),h.children.forEach(function(R,C){f._compileExpression(R,u),(C!==h.children.length-1||y.length)&&f._emit(",")})),y.length&&y.forEach(function(R,C){if(C>0&&f._emit(","),R){f._emitLine("function(cb) {"),f._emitLine("if(!cb) { cb = function(err) { if(err) { throw err; }}}");var q=f._pushBuffer();f._withScopedSyntax(function(){f.compile(R,u),f._emitLine("cb(null, "+q+");")}),f._popBuffer(),f._emitLine("return "+q+";"),f._emitLine("}")}else f._emit("null")}),m){var L=this._tmpid();this._emitLine(", "+this._makeCallback(L)),this._emitLine(this.buffer+" += runtime.suppressValue("+L+", "+_+" && env.opts.autoescape);"),this._addScopeLevel()}else this._emit(")"),this._emit(", "+_+` && env.opts.autoescape);
`)},v.compileCallExtensionAsync=function(l,u){this.compileCallExtension(l,u,!0)},v.compileNodeList=function(l,u){this._compileChildren(l,u)},v.compileLiteral=function(l){if(typeof l.value=="string"){var u=l.value.replace(/\\/g,"\\\\");u=u.replace(/"/g,'\\"'),u=u.replace(/\n/g,"\\n"),u=u.replace(/\r/g,"\\r"),u=u.replace(/\t/g,"\\t"),u=u.replace(/\u2028/g,"\\u2028"),this._emit('"'+u+'"')}else l.value===null?this._emit("null"):this._emit(l.value.toString())},v.compileSymbol=function(l,u){var m=l.value,f=u.lookup(m);f?this._emit(f):this._emit('runtime.contextOrFrameLookup(context, frame, "'+m+'")')},v.compileGroup=function(l,u){this._compileAggregate(l,u,"(",")")},v.compileArray=function(l,u){this._compileAggregate(l,u,"[","]")},v.compileDict=function(l,u){this._compileAggregate(l,u,"{","}")},v.compilePair=function(l,u){var m=l.key,f=l.value;m instanceof p.Symbol?m=new p.Literal(m.lineno,m.colno,m.value):m instanceof p.Literal&&typeof m.value=="string"||this.fail("compilePair: Dict keys must be strings or names",m.lineno,m.colno),this.compile(m,u),this._emit(": "),this._compileExpression(f,u)},v.compileInlineIf=function(l,u){this._emit("("),this.compile(l.cond,u),this._emit("?"),this.compile(l.body,u),this._emit(":"),l.else_!==null?this.compile(l.else_,u):this._emit('""'),this._emit(")")},v.compileIn=function(l,u){this._emit("runtime.inOperator("),this.compile(l.left,u),this._emit(","),this.compile(l.right,u),this._emit(")")},v.compileIs=function(l,u){var m=l.right.name?l.right.name.value:l.right.value;this._emit('env.getTest("'+m+'").call(context, '),this.compile(l.left,u),l.right.args&&(this._emit(","),this.compile(l.right.args,u)),this._emit(") === true")},v._binOpEmitter=function(l,u,m){this.compile(l.left,u),this._emit(m),this.compile(l.right,u)},v.compileOr=function(l,u){return this._binOpEmitter(l,u," || ")},v.compileAnd=function(l,u){return this._binOpEmitter(l,u," && ")},v.compileAdd=function(l,u){return this._binOpEmitter(l,u," + ")},v.compileConcat=function(l,u){return this._binOpEmitter(l,u,' + "" + ')},v.compileSub=function(l,u){return this._binOpEmitter(l,u," - ")},v.compileMul=function(l,u){return this._binOpEmitter(l,u," * ")},v.compileDiv=function(l,u){return this._binOpEmitter(l,u," / ")},v.compileMod=function(l,u){return this._binOpEmitter(l,u," % ")},v.compileNot=function(l,u){this._emit("!"),this.compile(l.target,u)},v.compileFloorDiv=function(l,u){this._emit("Math.floor("),this.compile(l.left,u),this._emit(" / "),this.compile(l.right,u),this._emit(")")},v.compilePow=function(l,u){this._emit("Math.pow("),this.compile(l.left,u),this._emit(", "),this.compile(l.right,u),this._emit(")")},v.compileNeg=function(l,u){this._emit("-"),this.compile(l.target,u)},v.compilePos=function(l,u){this._emit("+"),this.compile(l.target,u)},v.compileCompare=function(l,u){var m=this;this.compile(l.expr,u),l.ops.forEach(function(f){m._emit(" "+r[f.type]+" "),m.compile(f.expr,u)})},v.compileLookupVal=function(l,u){this._emit("runtime.memberLookup(("),this._compileExpression(l.target,u),this._emit("),"),this._compileExpression(l.val,u),this._emit(")")},v._getNodeName=function(l){switch(l.typename){case"Symbol":return l.value;case"FunCall":return"the return value of ("+this._getNodeName(l.name)+")";case"LookupVal":return this._getNodeName(l.target)+'["'+this._getNodeName(l.val)+'"]';case"Literal":return l.value.toString();default:return"--expression--"}},v.compileFunCall=function(l,u){this._emit("(lineno = "+l.lineno+", colno = "+l.colno+", "),this._emit("runtime.callWrap("),this._compileExpression(l.name,u),this._emit(', "'+this._getNodeName(l.name).replace(/"/g,'\\"')+'", context, '),this._compileAggregate(l.args,u,"[","])"),this._emit(")")},v.compileFilter=function(l,u){var m=l.name;this.assertType(m,p.Symbol),this._emit('env.getFilter("'+m.value+'").call(context, '),this._compileAggregate(l.args,u),this._emit(")")},v.compileFilterAsync=function(l,u){var m=l.name,f=l.symbol.value;this.assertType(m,p.Symbol),u.set(f,f),this._emit('env.getFilter("'+m.value+'").call(context, '),this._compileAggregate(l.args,u),this._emitLine(", "+this._makeCallback(f)),this._addScopeLevel()},v.compileKeywordArgs=function(l,u){this._emit("runtime.makeKeywordArgs("),this.compileDict(l,u),this._emit(")")},v.compileSet=function(l,u){var m=this,f=[];l.targets.forEach(function(h){var y=h.value,_=u.lookup(y);_==null&&(_=m._tmpid(),m._emitLine("var "+_+";")),f.push(_)}),l.value?(this._emit(f.join(" = ")+" = "),this._compileExpression(l.value,u),this._emitLine(";")):(this._emit(f.join(" = ")+" = "),this.compile(l.body,u),this._emitLine(";")),l.targets.forEach(function(h,y){var _=f[y],L=h.value;m._emitLine('frame.set("'+L+'", '+_+", true);"),m._emitLine("if(frame.topLevel) {"),m._emitLine('context.setVariable("'+L+'", '+_+");"),m._emitLine("}"),L.charAt(0)!=="_"&&(m._emitLine("if(frame.topLevel) {"),m._emitLine('context.addExport("'+L+'", '+_+");"),m._emitLine("}"))})},v.compileSwitch=function(l,u){var m=this;this._emit("switch ("),this.compile(l.expr,u),this._emit(") {"),l.cases.forEach(function(f,h){m._emit("case "),m.compile(f.cond,u),m._emit(": "),m.compile(f.body,u),f.body.children.length&&m._emitLine("break;")}),l.default&&(this._emit("default:"),this.compile(l.default,u)),this._emit("}")},v.compileIf=function(l,u,m){var f=this;this._emit("if("),this._compileExpression(l.cond,u),this._emitLine(") {"),this._withScopedSyntax(function(){f.compile(l.body,u),m&&f._emit("cb()")}),l.else_?(this._emitLine(`}
else {`),this._withScopedSyntax(function(){f.compile(l.else_,u),m&&f._emit("cb()")})):m&&(this._emitLine(`}
else {`),this._emit("cb()")),this._emitLine("}")},v.compileIfAsync=function(l,u){this._emit("(function(cb) {"),this.compileIf(l,u,!0),this._emit("})("+this._makeCallback()),this._addScopeLevel()},v._emitLoopBindings=function(l,u,m,f){var h=this,y=[{name:"index",val:m+" + 1"},{name:"index0",val:m},{name:"revindex",val:f+" - "+m},{name:"revindex0",val:f+" - "+m+" - 1"},{name:"first",val:m+" === 0"},{name:"last",val:m+" === "+f+" - 1"},{name:"length",val:f}];y.forEach(function(_){h._emitLine('frame.set("loop.'+_.name+'", '+_.val+");")})},v.compileFor=function(l,u){var m=this,f=this._tmpid(),h=this._tmpid(),y=this._tmpid();if(u=u.push(),this._emitLine("frame = frame.push();"),this._emit("var "+y+" = "),this._compileExpression(l.arr,u),this._emitLine(";"),this._emit("if("+y+") {"),this._emitLine(y+" = runtime.fromIterator("+y+");"),l.name instanceof p.Array){this._emitLine("var "+f+";"),this._emitLine("if(runtime.isArray("+y+")) {"),this._emitLine("var "+h+" = "+y+".length;"),this._emitLine("for("+f+"=0; "+f+" < "+y+".length; "+f+"++) {"),l.name.children.forEach(function(O,w){var j=m._tmpid();m._emitLine("var "+j+" = "+y+"["+f+"]["+w+"];"),m._emitLine('frame.set("'+O+'", '+y+"["+f+"]["+w+"]);"),u.set(l.name.children[w].value,j)}),this._emitLoopBindings(l,y,f,h),this._withScopedSyntax(function(){m.compile(l.body,u)}),this._emitLine("}"),this._emitLine("} else {");var _=l.name.children,L=_[0],R=_[1],C=this._tmpid(),q=this._tmpid();u.set(L.value,C),u.set(R.value,q),this._emitLine(f+" = -1;"),this._emitLine("var "+h+" = runtime.keys("+y+").length;"),this._emitLine("for(var "+C+" in "+y+") {"),this._emitLine(f+"++;"),this._emitLine("var "+q+" = "+y+"["+C+"];"),this._emitLine('frame.set("'+L.value+'", '+C+");"),this._emitLine('frame.set("'+R.value+'", '+q+");"),this._emitLoopBindings(l,y,f,h),this._withScopedSyntax(function(){m.compile(l.body,u)}),this._emitLine("}"),this._emitLine("}")}else{var B=this._tmpid();u.set(l.name.value,B),this._emitLine("var "+h+" = "+y+".length;"),this._emitLine("for(var "+f+"=0; "+f+" < "+y+".length; "+f+"++) {"),this._emitLine("var "+B+" = "+y+"["+f+"];"),this._emitLine('frame.set("'+l.name.value+'", '+B+");"),this._emitLoopBindings(l,y,f,h),this._withScopedSyntax(function(){m.compile(l.body,u)}),this._emitLine("}")}this._emitLine("}"),l.else_&&(this._emitLine("if (!"+h+") {"),this.compile(l.else_,u),this._emitLine("}")),this._emitLine("frame = frame.pop();")},v._compileAsyncLoop=function(l,u,m){var f=this,h=this._tmpid(),y=this._tmpid(),_=this._tmpid(),L=m?"asyncAll":"asyncEach";if(u=u.push(),this._emitLine("frame = frame.push();"),this._emit("var "+_+" = runtime.fromIterator("),this._compileExpression(l.arr,u),this._emitLine(");"),l.name instanceof p.Array){var R=l.name.children.length;this._emit("runtime."+L+"("+_+", "+R+", function("),l.name.children.forEach(function(B){f._emit(B.value+",")}),this._emit(h+","+y+",next) {"),l.name.children.forEach(function(B){var O=B.value;u.set(O,O),f._emitLine('frame.set("'+O+'", '+O+");")})}else{var C=l.name.value;this._emitLine("runtime."+L+"("+_+", 1, function("+C+", "+h+", "+y+",next) {"),this._emitLine('frame.set("'+C+'", '+C+");"),u.set(C,C)}this._emitLoopBindings(l,_,h,y),this._withScopedSyntax(function(){var B;m&&(B=f._pushBuffer()),f.compile(l.body,u),f._emitLine("next("+h+(B?","+B:"")+");"),m&&f._popBuffer()});var q=this._tmpid();this._emitLine("}, "+this._makeCallback(q)),this._addScopeLevel(),m&&this._emitLine(this.buffer+" += "+q+";"),l.else_&&(this._emitLine("if (!"+_+".length) {"),this.compile(l.else_,u),this._emitLine("}")),this._emitLine("frame = frame.pop();")},v.compileAsyncEach=function(l,u){this._compileAsyncLoop(l,u)},v.compileAsyncAll=function(l,u){this._compileAsyncLoop(l,u,!0)},v._compileMacro=function(l,u){var m=this,f=[],h=null,y="macro_"+this._tmpid(),_=u!==void 0;l.args.children.forEach(function(O,w){w===l.args.children.length-1&&O instanceof p.Dict?h=O:(m.assertType(O,p.Symbol),f.push(O))});var L=[].concat(f.map(function(O){return"l_"+O.value}),["kwargs"]),R=f.map(function(O){return'"'+O.value+'"'}),C=(h&&h.children||[]).map(function(O){return'"'+O.key.value+'"'}),q;_?q=u.push(!0):q=new S,this._emitLines("var "+y+" = runtime.makeMacro(","["+R.join(", ")+"], ","["+C.join(", ")+"], ","function ("+L.join(", ")+") {","var callerFrame = frame;","frame = "+(_?"frame.push(true);":"new runtime.Frame();"),"kwargs = kwargs || {};",'if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {','frame.set("caller", kwargs.caller); }'),f.forEach(function(O){m._emitLine('frame.set("'+O.value+'", l_'+O.value+");"),q.set(O.value,"l_"+O.value)}),h&&h.children.forEach(function(O){var w=O.key.value;m._emit('frame.set("'+w+'", '),m._emit('Object.prototype.hasOwnProperty.call(kwargs, "'+w+'")'),m._emit(' ? kwargs["'+w+'"] : '),m._compileExpression(O.value,q),m._emit(");")});var B=this._pushBuffer();return this._withScopedSyntax(function(){m.compile(l.body,q)}),this._emitLine("frame = "+(_?"frame.pop();":"callerFrame;")),this._emitLine("return new runtime.SafeString("+B+");"),this._emitLine("});"),this._popBuffer(),y},v.compileMacro=function(l,u){var m=this._compileMacro(l),f=l.name.value;u.set(f,m),u.parent?this._emitLine('frame.set("'+f+'", '+m+");"):(l.name.value.charAt(0)!=="_"&&this._emitLine('context.addExport("'+f+'");'),this._emitLine('context.setVariable("'+f+'", '+m+");"))},v.compileCaller=function(l,u){this._emit("(function (){");var m=this._compileMacro(l,u);this._emit("return "+m+";})()")},v._compileGetTemplate=function(l,u,m,f){var h=this._tmpid(),y=this._templateName(),_=this._makeCallback(h),L=m?"true":"false",R=f?"true":"false";return this._emit("env.getTemplate("),this._compileExpression(l.template,u),this._emitLine(", "+L+", "+y+", "+R+", "+_),h},v.compileImport=function(l,u){var m=l.target.value,f=this._compileGetTemplate(l,u,!1,!1);this._addScopeLevel(),this._emitLine(f+".getExported("+(l.withContext?"context.getVariables(), frame, ":"")+this._makeCallback(f)),this._addScopeLevel(),u.set(m,f),u.parent?this._emitLine('frame.set("'+m+'", '+f+");"):this._emitLine('context.setVariable("'+m+'", '+f+");")},v.compileFromImport=function(l,u){var m=this,f=this._compileGetTemplate(l,u,!1,!1);this._addScopeLevel(),this._emitLine(f+".getExported("+(l.withContext?"context.getVariables(), frame, ":"")+this._makeCallback(f)),this._addScopeLevel(),l.names.children.forEach(function(h){var y,_,L=m._tmpid();h instanceof p.Pair?(y=h.key.value,_=h.value.value):(y=h.value,_=y),m._emitLine("if(Object.prototype.hasOwnProperty.call("+f+', "'+y+'")) {'),m._emitLine("var "+L+" = "+f+"."+y+";"),m._emitLine("} else {"),m._emitLine(`cb(new Error("cannot import '`+y+`'")); return;`),m._emitLine("}"),u.set(_,L),u.parent?m._emitLine('frame.set("'+_+'", '+L+");"):m._emitLine('context.setVariable("'+_+'", '+L+");")})},v.compileBlock=function(l){var u=this._tmpid();this.inBlock||this._emit('(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : '),this._emit('context.getBlock("'+l.name.value+'")'),this.inBlock||this._emit(")"),this._emitLine("(env, context, frame, runtime, "+this._makeCallback(u)),this._emitLine(this.buffer+" += "+u+";"),this._addScopeLevel()},v.compileSuper=function(l,u){var m=l.blockName.value,f=l.symbol.value,h=this._makeCallback(f);this._emitLine('context.getSuper(env, "'+m+'", b_'+m+", frame, runtime, "+h),this._emitLine(f+" = runtime.markSafe("+f+");"),this._addScopeLevel(),u.set(f,f)},v.compileExtends=function(l,u){var m=this._tmpid(),f=this._compileGetTemplate(l,u,!0,!1);this._emitLine("parentTemplate = "+f),this._emitLine("for(var "+m+" in parentTemplate.blocks) {"),this._emitLine("context.addBlock("+m+", parentTemplate.blocks["+m+"]);"),this._emitLine("}"),this._addScopeLevel()},v.compileInclude=function(l,u){this._emitLine("var tasks = [];"),this._emitLine("tasks.push("),this._emitLine("function(callback) {");var m=this._compileGetTemplate(l,u,!1,l.ignoreMissing);this._emitLine("callback(null,"+m+");});"),this._emitLine("});");var f=this._tmpid();this._emitLine("tasks.push("),this._emitLine("function(template, callback){"),this._emitLine("template.render(context.getVariables(), frame, "+this._makeCallback(f)),this._emitLine("callback(null,"+f+");});"),this._emitLine("});"),this._emitLine("tasks.push("),this._emitLine("function(result, callback){"),this._emitLine(this.buffer+" += result;"),this._emitLine("callback(null);"),this._emitLine("});"),this._emitLine("env.waterfall(tasks, function(){"),this._addScopeLevel()},v.compileTemplateData=function(l,u){this.compileLiteral(l,u)},v.compileCapture=function(l,u){var m=this,f=this.buffer;this.buffer="output",this._emitLine("(function() {"),this._emitLine('var output = "";'),this._withScopedSyntax(function(){m.compile(l.body,u)}),this._emitLine("return output;"),this._emitLine("})()"),this.buffer=f},v.compileOutput=function(l,u){var m=this,f=l.children;f.forEach(function(h){h instanceof p.TemplateData?h.value&&(m._emit(m.buffer+" += "),m.compileLiteral(h,u),m._emitLine(";")):(m._emit(m.buffer+" += runtime.suppressValue("),m.throwOnUndefined&&m._emit("runtime.ensureDefined("),m.compile(h,u),m.throwOnUndefined&&m._emit(","+l.lineno+","+l.colno+")"),m._emit(`, env.opts.autoescape);
`))})},v.compileRoot=function(l,u){var m=this;u&&this.fail("compileRoot: root node can't have frame"),u=new S,this._emitFuncBegin(l,"root"),this._emitLine("var parentTemplate = null;"),this._compileChildren(l,u),this._emitLine("if(parentTemplate) {"),this._emitLine("parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);"),this._emitLine("} else {"),this._emitLine("cb(null, "+this.buffer+");"),this._emitLine("}"),this._emitFuncEnd(!0),this.inBlock=!0;var f=[],h=l.findAll(p.Block);h.forEach(function(y,_){var L=y.name.value;if(f.indexOf(L)!==-1)throw new Error('Block "'+L+'" defined more than once.');f.push(L),m._emitFuncBegin(y,"b_"+L);var R=new S;m._emitLine("var frame = frame.push(true);"),m.compile(y.body,R),m._emitFuncEnd()}),this._emitLine("return {"),h.forEach(function(y,_){var L="b_"+y.name.value;m._emitLine(L+": "+L+",")}),this._emitLine(`root: root
};`)},v.compile=function(l,u){var m=this["compile"+l.typename];m?m.call(this,l,u):this.fail("compile: Cannot compile node: "+l.typename,l.lineno,l.colno)},v.getCode=function(){return this.codebuf.join("")},g})(T);e.exports={compile:function(g,v,b,l,u){u===void 0&&(u={});var m=new i(l,u.throwOnUndefined),f=(b||[]).map(function(y){return y.preprocess}).filter(function(y){return!!y}),h=f.reduce(function(y,_){return _(y)},g);return m.compile(o.transform(a.parse(h,b,u),v,l)),m.getCode()},Compiler:i}}),(function(e,t,n){"use strict";function s(x,A){x.prototype=Object.create(A.prototype),x.prototype.constructor=x,d(x,A)}function d(x,A){return d=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(S,k){return S.__proto__=k,S},d(x,A)}var a=n(4),o=n(1),p=o.EmitterObj;e.exports=(function(x){s(A,x);function A(){return x.apply(this,arguments)||this}var P=A.prototype;return P.resolve=function(k,T){return a.resolve(a.dirname(k),T)},P.isRelative=function(k){return k.indexOf("./")===0||k.indexOf("../")===0},A})(p)}),(function(e,t,n){"use strict";function s(R,C){R.prototype=Object.create(C.prototype),R.prototype.constructor=R,d(R,C)}function d(R,C){return d=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(B,O){return B.__proto__=O,B},d(R,C)}var a=n(12),o=n(15),p=n(0),x=n(5),A=n(18),P=n(10),S=P.FileSystemLoader,k=P.WebLoader,T=P.PrecompiledLoader,r=n(20),i=n(21),c=n(1),g=c.Obj,v=c.EmitterObj,b=n(2),l=b.handleError,u=b.Frame,m=n(22);function f(R,C,q){a(function(){R(C,q)})}var h={type:"code",obj:{root:function(C,q,B,O,w){try{w(null,"")}catch(j){w(l(j,null,null))}}}},y=(function(R){s(C,R);function C(){return R.apply(this,arguments)||this}var q=C.prototype;return q.init=function(O,w){var j=this;w=this.opts=w||{},this.opts.dev=!!w.dev,this.opts.autoescape=w.autoescape!=null?w.autoescape:!0,this.opts.throwOnUndefined=!!w.throwOnUndefined,this.opts.trimBlocks=!!w.trimBlocks,this.opts.lstripBlocks=!!w.lstripBlocks,this.loaders=[],O?this.loaders=p.isArray(O)?O:[O]:S?this.loaders=[new S("views")]:k&&(this.loaders=[new k("/views")]),typeof window<"u"&&window.nunjucksPrecompiled&&this.loaders.unshift(new T(window.nunjucksPrecompiled)),this._initLoaders(),this.globals=i(),this.filters={},this.tests={},this.asyncFilters=[],this.extensions={},this.extensionsList=[],p._entries(A).forEach(function(I){var M=I[0],$=I[1];return j.addFilter(M,$)}),p._entries(r).forEach(function(I){var M=I[0],$=I[1];return j.addTest(M,$)})},q._initLoaders=function(){var O=this;this.loaders.forEach(function(w){w.cache={},typeof w.on=="function"&&(w.on("update",function(j,I){w.cache[j]=null,O.emit("update",j,I,w)}),w.on("load",function(j,I){O.emit("load",j,I,w)}))})},q.invalidateCache=function(){this.loaders.forEach(function(O){O.cache={}})},q.addExtension=function(O,w){return w.__name=O,this.extensions[O]=w,this.extensionsList.push(w),this},q.removeExtension=function(O){var w=this.getExtension(O);w&&(this.extensionsList=p.without(this.extensionsList,w),delete this.extensions[O])},q.getExtension=function(O){return this.extensions[O]},q.hasExtension=function(O){return!!this.extensions[O]},q.addGlobal=function(O,w){return this.globals[O]=w,this},q.getGlobal=function(O){if(typeof this.globals[O]>"u")throw new Error("global not found: "+O);return this.globals[O]},q.addFilter=function(O,w,j){var I=w;return j&&this.asyncFilters.push(O),this.filters[O]=I,this},q.getFilter=function(O){if(!this.filters[O])throw new Error("filter not found: "+O);return this.filters[O]},q.addTest=function(O,w){return this.tests[O]=w,this},q.getTest=function(O){if(!this.tests[O])throw new Error("test not found: "+O);return this.tests[O]},q.resolveTemplate=function(O,w,j){var I=O.isRelative&&w?O.isRelative(j):!1;return I&&O.resolve?O.resolve(w,j):j},q.getTemplate=function(O,w,j,I,M){var $=this,te=this,Y=null;if(O&&O.raw&&(O=O.raw),p.isFunction(j)&&(M=j,j=null,w=w||!1),p.isFunction(w)&&(M=w,w=!1),O instanceof L)Y=O;else{if(typeof O!="string")throw new Error("template names must be a string: "+O);for(var ce=0;ce<this.loaders.length;ce++){var ue=this.loaders[ce];if(Y=ue.cache[this.resolveTemplate(ue,j,O)],Y)break}}if(Y)if(w&&Y.compile(),M){M(null,Y);return}else return Y;var Q,Z=function(G,V){if(!V&&!G&&!I&&(G=new Error("template not found: "+O)),G)if(M){M(G);return}else throw G;var ie;V?(ie=new L(V.src,$,V.path,w),V.noCache||(V.loader.cache[O]=ie)):ie=new L(h,$,"",w),M?M(null,ie):Q=ie};return p.asyncIter(this.loaders,function(U,G,V,ie){function fe(pe,ke){pe?ie(pe):ke?(ke.loader=U,ie(null,ke)):V()}O=te.resolveTemplate(U,j,O),U.async?U.getSource(O,fe):fe(null,U.getSource(O))},Z),Q},q.express=function(O){return m(this,O)},q.render=function(O,w,j){p.isFunction(w)&&(j=w,w=null);var I=null;return this.getTemplate(O,function(M,$){if(M&&j)f(j,M);else{if(M)throw M;I=$.render(w,j)}}),I},q.renderString=function(O,w,j,I){p.isFunction(j)&&(I=j,j={}),j=j||{};var M=new L(O,this,j.path);return M.render(w,I)},q.waterfall=function(O,w,j){return o(O,w,j)},C})(v),_=(function(R){s(C,R);function C(){return R.apply(this,arguments)||this}var q=C.prototype;return q.init=function(O,w,j){var I=this;this.env=j||new y,this.ctx=p.extend({},O),this.blocks={},this.exported=[],p.keys(w).forEach(function(M){I.addBlock(M,w[M])})},q.lookup=function(O){return O in this.env.globals&&!(O in this.ctx)?this.env.globals[O]:this.ctx[O]},q.setVariable=function(O,w){this.ctx[O]=w},q.getVariables=function(){return this.ctx},q.addBlock=function(O,w){return this.blocks[O]=this.blocks[O]||[],this.blocks[O].push(w),this},q.getBlock=function(O){if(!this.blocks[O])throw new Error('unknown block "'+O+'"');return this.blocks[O][0]},q.getSuper=function(O,w,j,I,M,$){var te=p.indexOf(this.blocks[w]||[],j),Y=this.blocks[w][te+1],ce=this;if(te===-1||!Y)throw new Error('no super block available for "'+w+'"');Y(O,ce,I,M,$)},q.addExport=function(O){this.exported.push(O)},q.getExported=function(){var O=this,w={};return this.exported.forEach(function(j){w[j]=O.ctx[j]}),w},C})(g),L=(function(R){s(C,R);function C(){return R.apply(this,arguments)||this}var q=C.prototype;return q.init=function(O,w,j,I){if(this.env=w||new y,p.isObject(O))switch(O.type){case"code":this.tmplProps=O.obj;break;case"string":this.tmplStr=O.obj;break;default:throw new Error("Unexpected template object type "+O.type+"; expected 'code', or 'string'")}else if(p.isString(O))this.tmplStr=O;else throw new Error("src must be a string or an object describing the source");if(this.path=j,I)try{this._compile()}catch(M){throw p._prettifyError(this.path,this.env.opts.dev,M)}else this.compiled=!1},q.render=function(O,w,j){var I=this;typeof O=="function"?(j=O,O={}):typeof w=="function"&&(j=w,w=null);var M=!w;try{this.compile()}catch(Q){var $=p._prettifyError(this.path,this.env.opts.dev,Q);if(j)return f(j,$);throw $}var te=new _(O||{},this.blocks,this.env),Y=w?w.push(!0):new u;Y.topLevel=!0;var ce=null,ue=!1;return this.rootRenderFunc(this.env,te,Y,b,function(Q,Z){if(!(ue&&j&&typeof Z<"u"))if(Q&&(Q=p._prettifyError(I.path,I.env.opts.dev,Q),ue=!0),j)M?f(j,Q,Z):j(Q,Z);else{if(Q)throw Q;ce=Z}}),ce},q.getExported=function(O,w,j){typeof O=="function"&&(j=O,O={}),typeof w=="function"&&(j=w,w=null);try{this.compile()}catch($){if(j)return j($);throw $}var I=w?w.push():new u;I.topLevel=!0;var M=new _(O||{},this.blocks,this.env);this.rootRenderFunc(this.env,M,I,b,function($){$?j($,null):j(null,M.getExported())})},q.compile=function(){this.compiled||this._compile()},q._compile=function(){var O;if(this.tmplProps)O=this.tmplProps;else{var w=x.compile(this.tmplStr,this.env.asyncFilters,this.env.extensionsList,this.path,this.env.opts),j=new Function(w);O=j()}this.blocks=this._getBlocks(O),this.rootRenderFunc=O.root,this.compiled=!0},q._getBlocks=function(O){var w={};return p.keys(O).forEach(function(j){j.slice(0,2)==="b_"&&(w[j.slice(2)]=O[j])}),w},C})(g);e.exports={Environment:y,Template:L}}),(function(e,t,n){"use strict";function s(P,S){P.prototype=Object.create(S.prototype),P.prototype.constructor=P,d(P,S)}function d(P,S){return d=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(T,r){return T.__proto__=r,T},d(P,S)}var a=n(9),o=n(3),p=n(1).Obj,x=n(0),A=(function(P){s(S,P);function S(){return P.apply(this,arguments)||this}var k=S.prototype;return k.init=function(r){this.tokens=r,this.peeked=null,this.breakOnBlocks=null,this.dropLeadingWhitespace=!1,this.extensions=[]},k.nextToken=function(r){var i;if(this.peeked)if(!r&&this.peeked.type===a.TOKEN_WHITESPACE)this.peeked=null;else return i=this.peeked,this.peeked=null,i;if(i=this.tokens.nextToken(),!r)for(;i&&i.type===a.TOKEN_WHITESPACE;)i=this.tokens.nextToken();return i},k.peekToken=function(){return this.peeked=this.peeked||this.nextToken(),this.peeked},k.pushToken=function(r){if(this.peeked)throw new Error("pushToken: can only push one token on between reads");this.peeked=r},k.error=function(r,i,c){if(i===void 0||c===void 0){var g=this.peekToken()||{};i=g.lineno,c=g.colno}return i!==void 0&&(i+=1),c!==void 0&&(c+=1),new x.TemplateError(r,i,c)},k.fail=function(r,i,c){throw this.error(r,i,c)},k.skip=function(r){var i=this.nextToken();return!i||i.type!==r?(this.pushToken(i),!1):!0},k.expect=function(r){var i=this.nextToken();return i.type!==r&&this.fail("expected "+r+", got "+i.type,i.lineno,i.colno),i},k.skipValue=function(r,i){var c=this.nextToken();return!c||c.type!==r||c.value!==i?(this.pushToken(c),!1):!0},k.skipSymbol=function(r){return this.skipValue(a.TOKEN_SYMBOL,r)},k.advanceAfterBlockEnd=function(r){var i;return r||(i=this.peekToken(),i||this.fail("unexpected end of file"),i.type!==a.TOKEN_SYMBOL&&this.fail("advanceAfterBlockEnd: expected symbol token or explicit name to be passed"),r=this.nextToken().value),i=this.nextToken(),i&&i.type===a.TOKEN_BLOCK_END?i.value.charAt(0)==="-"&&(this.dropLeadingWhitespace=!0):this.fail("expected block end in "+r+" statement"),i},k.advanceAfterVariableEnd=function(){var r=this.nextToken();r&&r.type===a.TOKEN_VARIABLE_END?this.dropLeadingWhitespace=r.value.charAt(r.value.length-this.tokens.tags.VARIABLE_END.length-1)==="-":(this.pushToken(r),this.fail("expected variable end"))},k.parseFor=function(){var r=this.peekToken(),i,c;this.skipSymbol("for")?(i=new o.For(r.lineno,r.colno),c="endfor"):this.skipSymbol("asyncEach")?(i=new o.AsyncEach(r.lineno,r.colno),c="endeach"):this.skipSymbol("asyncAll")?(i=new o.AsyncAll(r.lineno,r.colno),c="endall"):this.fail("parseFor: expected for{Async}",r.lineno,r.colno),i.name=this.parsePrimary(),i.name instanceof o.Symbol||this.fail("parseFor: variable name expected for loop");var g=this.peekToken().type;if(g===a.TOKEN_COMMA){var v=i.name;for(i.name=new o.Array(v.lineno,v.colno),i.name.addChild(v);this.skip(a.TOKEN_COMMA);){var b=this.parsePrimary();i.name.addChild(b)}}return this.skipSymbol("in")||this.fail('parseFor: expected "in" keyword for loop',r.lineno,r.colno),i.arr=this.parseExpression(),this.advanceAfterBlockEnd(r.value),i.body=this.parseUntilBlocks(c,"else"),this.skipSymbol("else")&&(this.advanceAfterBlockEnd("else"),i.else_=this.parseUntilBlocks(c)),this.advanceAfterBlockEnd(),i},k.parseMacro=function(){var r=this.peekToken();this.skipSymbol("macro")||this.fail("expected macro");var i=this.parsePrimary(!0),c=this.parseSignature(),g=new o.Macro(r.lineno,r.colno,i,c);return this.advanceAfterBlockEnd(r.value),g.body=this.parseUntilBlocks("endmacro"),this.advanceAfterBlockEnd(),g},k.parseCall=function(){var r=this.peekToken();this.skipSymbol("call")||this.fail("expected call");var i=this.parseSignature(!0)||new o.NodeList,c=this.parsePrimary();this.advanceAfterBlockEnd(r.value);var g=this.parseUntilBlocks("endcall");this.advanceAfterBlockEnd();var v=new o.Symbol(r.lineno,r.colno,"caller"),b=new o.Caller(r.lineno,r.colno,v,i,g),l=c.args.children;l[l.length-1]instanceof o.KeywordArgs||l.push(new o.KeywordArgs);var u=l[l.length-1];return u.addChild(new o.Pair(r.lineno,r.colno,v,b)),new o.Output(r.lineno,r.colno,[c])},k.parseWithContext=function(){var r=this.peekToken(),i=null;return this.skipSymbol("with")?i=!0:this.skipSymbol("without")&&(i=!1),i!==null&&(this.skipSymbol("context")||this.fail("parseFrom: expected context after with/without",r.lineno,r.colno)),i},k.parseImport=function(){var r=this.peekToken();this.skipSymbol("import")||this.fail("parseImport: expected import",r.lineno,r.colno);var i=this.parseExpression();this.skipSymbol("as")||this.fail('parseImport: expected "as" keyword',r.lineno,r.colno);var c=this.parseExpression(),g=this.parseWithContext(),v=new o.Import(r.lineno,r.colno,i,c,g);return this.advanceAfterBlockEnd(r.value),v},k.parseFrom=function(){var r=this.peekToken();this.skipSymbol("from")||this.fail("parseFrom: expected from");var i=this.parseExpression();this.skipSymbol("import")||this.fail("parseFrom: expected import",r.lineno,r.colno);for(var c=new o.NodeList,g;;){var v=this.peekToken();if(v.type===a.TOKEN_BLOCK_END){c.children.length||this.fail("parseFrom: Expected at least one import name",r.lineno,r.colno),v.value.charAt(0)==="-"&&(this.dropLeadingWhitespace=!0),this.nextToken();break}c.children.length>0&&!this.skip(a.TOKEN_COMMA)&&this.fail("parseFrom: expected comma",r.lineno,r.colno);var b=this.parsePrimary();if(b.value.charAt(0)==="_"&&this.fail("parseFrom: names starting with an underscore cannot be imported",b.lineno,b.colno),this.skipSymbol("as")){var l=this.parsePrimary();c.addChild(new o.Pair(b.lineno,b.colno,b,l))}else c.addChild(b);g=this.parseWithContext()}return new o.FromImport(r.lineno,r.colno,i,c,g)},k.parseBlock=function(){var r=this.peekToken();this.skipSymbol("block")||this.fail("parseBlock: expected block",r.lineno,r.colno);var i=new o.Block(r.lineno,r.colno);i.name=this.parsePrimary(),i.name instanceof o.Symbol||this.fail("parseBlock: variable name expected",r.lineno,r.colno),this.advanceAfterBlockEnd(r.value),i.body=this.parseUntilBlocks("endblock"),this.skipSymbol("endblock"),this.skipSymbol(i.name.value);var c=this.peekToken();return c||this.fail("parseBlock: expected endblock, got end of file"),this.advanceAfterBlockEnd(c.value),i},k.parseExtends=function(){var r="extends",i=this.peekToken();this.skipSymbol(r)||this.fail("parseTemplateRef: expected "+r);var c=new o.Extends(i.lineno,i.colno);return c.template=this.parseExpression(),this.advanceAfterBlockEnd(i.value),c},k.parseInclude=function(){var r="include",i=this.peekToken();this.skipSymbol(r)||this.fail("parseInclude: expected "+r);var c=new o.Include(i.lineno,i.colno);return c.template=this.parseExpression(),this.skipSymbol("ignore")&&this.skipSymbol("missing")&&(c.ignoreMissing=!0),this.advanceAfterBlockEnd(i.value),c},k.parseIf=function(){var r=this.peekToken(),i;this.skipSymbol("if")||this.skipSymbol("elif")||this.skipSymbol("elseif")?i=new o.If(r.lineno,r.colno):this.skipSymbol("ifAsync")?i=new o.IfAsync(r.lineno,r.colno):this.fail("parseIf: expected if, elif, or elseif",r.lineno,r.colno),i.cond=this.parseExpression(),this.advanceAfterBlockEnd(r.value),i.body=this.parseUntilBlocks("elif","elseif","else","endif");var c=this.peekToken();switch(c&&c.value){case"elseif":case"elif":i.else_=this.parseIf();break;case"else":this.advanceAfterBlockEnd(),i.else_=this.parseUntilBlocks("endif"),this.advanceAfterBlockEnd();break;case"endif":i.else_=null,this.advanceAfterBlockEnd();break;default:this.fail("parseIf: expected elif, else, or endif, got end of file")}return i},k.parseSet=function(){var r=this.peekToken();this.skipSymbol("set")||this.fail("parseSet: expected set",r.lineno,r.colno);for(var i=new o.Set(r.lineno,r.colno,[]),c;(c=this.parsePrimary())&&(i.targets.push(c),!!this.skip(a.TOKEN_COMMA)););return this.skipValue(a.TOKEN_OPERATOR,"=")?(i.value=this.parseExpression(),this.advanceAfterBlockEnd(r.value)):this.skip(a.TOKEN_BLOCK_END)?(i.body=new o.Capture(r.lineno,r.colno,this.parseUntilBlocks("endset")),i.value=null,this.advanceAfterBlockEnd()):this.fail("parseSet: expected = or block end in set tag",r.lineno,r.colno),i},k.parseSwitch=function(){var r="switch",i="endswitch",c="case",g="default",v=this.peekToken();!this.skipSymbol(r)&&!this.skipSymbol(c)&&!this.skipSymbol(g)&&this.fail('parseSwitch: expected "switch," "case" or "default"',v.lineno,v.colno);var b=this.parseExpression();this.advanceAfterBlockEnd(r),this.parseUntilBlocks(c,g,i);var l=this.peekToken(),u=[],m;do{this.skipSymbol(c);var f=this.parseExpression();this.advanceAfterBlockEnd(r);var h=this.parseUntilBlocks(c,g,i);u.push(new o.Case(l.line,l.col,f,h)),l=this.peekToken()}while(l&&l.value===c);switch(l.value){case g:this.advanceAfterBlockEnd(),m=this.parseUntilBlocks(i),this.advanceAfterBlockEnd();break;case i:this.advanceAfterBlockEnd();break;default:this.fail('parseSwitch: expected "case," "default" or "endswitch," got EOF.')}return new o.Switch(v.lineno,v.colno,b,u,m)},k.parseStatement=function(){var r=this.peekToken(),i;if(r.type!==a.TOKEN_SYMBOL&&this.fail("tag name expected",r.lineno,r.colno),this.breakOnBlocks&&x.indexOf(this.breakOnBlocks,r.value)!==-1)return null;switch(r.value){case"raw":return this.parseRaw();case"verbatim":return this.parseRaw("verbatim");case"if":case"ifAsync":return this.parseIf();case"for":case"asyncEach":case"asyncAll":return this.parseFor();case"block":return this.parseBlock();case"extends":return this.parseExtends();case"include":return this.parseInclude();case"set":return this.parseSet();case"macro":return this.parseMacro();case"call":return this.parseCall();case"import":return this.parseImport();case"from":return this.parseFrom();case"filter":return this.parseFilterStatement();case"switch":return this.parseSwitch();default:if(this.extensions.length)for(var c=0;c<this.extensions.length;c++){var g=this.extensions[c];if(x.indexOf(g.tags||[],r.value)!==-1)return g.parse(this,o,a)}this.fail("unknown block tag: "+r.value,r.lineno,r.colno)}return i},k.parseRaw=function(r){r=r||"raw";for(var i="end"+r,c=new RegExp("([\\s\\S]*?){%\\s*("+r+"|"+i+")\\s*(?=%})%}"),g=1,v="",b=null,l=this.advanceAfterBlockEnd();(b=this.tokens._extractRegex(c))&&g>0;){var u=b[0],m=b[1],f=b[2];f===r?g+=1:f===i&&(g-=1),g===0?(v+=m,this.tokens.backN(u.length-m.length)):v+=u}return new o.Output(l.lineno,l.colno,[new o.TemplateData(l.lineno,l.colno,v)])},k.parsePostfix=function(r){for(var i,c=this.peekToken();c;){if(c.type===a.TOKEN_LEFT_PAREN)r=new o.FunCall(c.lineno,c.colno,r,this.parseSignature());else if(c.type===a.TOKEN_LEFT_BRACKET)i=this.parseAggregate(),i.children.length>1&&this.fail("invalid index"),r=new o.LookupVal(c.lineno,c.colno,r,i.children[0]);else if(c.type===a.TOKEN_OPERATOR&&c.value==="."){this.nextToken();var g=this.nextToken();g.type!==a.TOKEN_SYMBOL&&this.fail("expected name as lookup value, got "+g.value,g.lineno,g.colno),i=new o.Literal(g.lineno,g.colno,g.value),r=new o.LookupVal(c.lineno,c.colno,r,i)}else break;c=this.peekToken()}return r},k.parseExpression=function(){var r=this.parseInlineIf();return r},k.parseInlineIf=function(){var r=this.parseOr();if(this.skipSymbol("if")){var i=this.parseOr(),c=r;r=new o.InlineIf(r.lineno,r.colno),r.body=c,r.cond=i,this.skipSymbol("else")?r.else_=this.parseOr():r.else_=null}return r},k.parseOr=function(){for(var r=this.parseAnd();this.skipSymbol("or");){var i=this.parseAnd();r=new o.Or(r.lineno,r.colno,r,i)}return r},k.parseAnd=function(){for(var r=this.parseNot();this.skipSymbol("and");){var i=this.parseNot();r=new o.And(r.lineno,r.colno,r,i)}return r},k.parseNot=function(){var r=this.peekToken();return this.skipSymbol("not")?new o.Not(r.lineno,r.colno,this.parseNot()):this.parseIn()},k.parseIn=function(){for(var r=this.parseIs();;){var i=this.nextToken();if(!i)break;var c=i.type===a.TOKEN_SYMBOL&&i.value==="not";if(c||this.pushToken(i),this.skipSymbol("in")){var g=this.parseIs();r=new o.In(r.lineno,r.colno,r,g),c&&(r=new o.Not(r.lineno,r.colno,r))}else{c&&this.pushToken(i);break}}return r},k.parseIs=function(){var r=this.parseCompare();if(this.skipSymbol("is")){var i=this.skipSymbol("not"),c=this.parseCompare();r=new o.Is(r.lineno,r.colno,r,c),i&&(r=new o.Not(r.lineno,r.colno,r))}return r},k.parseCompare=function(){for(var r=["==","===","!=","!==","<",">","<=",">="],i=this.parseConcat(),c=[];;){var g=this.nextToken();if(g)if(r.indexOf(g.value)!==-1)c.push(new o.CompareOperand(g.lineno,g.colno,this.parseConcat(),g.value));else{this.pushToken(g);break}else break}return c.length?new o.Compare(c[0].lineno,c[0].colno,i,c):i},k.parseConcat=function(){for(var r=this.parseAdd();this.skipValue(a.TOKEN_TILDE,"~");){var i=this.parseAdd();r=new o.Concat(r.lineno,r.colno,r,i)}return r},k.parseAdd=function(){for(var r=this.parseSub();this.skipValue(a.TOKEN_OPERATOR,"+");){var i=this.parseSub();r=new o.Add(r.lineno,r.colno,r,i)}return r},k.parseSub=function(){for(var r=this.parseMul();this.skipValue(a.TOKEN_OPERATOR,"-");){var i=this.parseMul();r=new o.Sub(r.lineno,r.colno,r,i)}return r},k.parseMul=function(){for(var r=this.parseDiv();this.skipValue(a.TOKEN_OPERATOR,"*");){var i=this.parseDiv();r=new o.Mul(r.lineno,r.colno,r,i)}return r},k.parseDiv=function(){for(var r=this.parseFloorDiv();this.skipValue(a.TOKEN_OPERATOR,"/");){var i=this.parseFloorDiv();r=new o.Div(r.lineno,r.colno,r,i)}return r},k.parseFloorDiv=function(){for(var r=this.parseMod();this.skipValue(a.TOKEN_OPERATOR,"//");){var i=this.parseMod();r=new o.FloorDiv(r.lineno,r.colno,r,i)}return r},k.parseMod=function(){for(var r=this.parsePow();this.skipValue(a.TOKEN_OPERATOR,"%");){var i=this.parsePow();r=new o.Mod(r.lineno,r.colno,r,i)}return r},k.parsePow=function(){for(var r=this.parseUnary();this.skipValue(a.TOKEN_OPERATOR,"**");){var i=this.parseUnary();r=new o.Pow(r.lineno,r.colno,r,i)}return r},k.parseUnary=function(r){var i=this.peekToken(),c;return this.skipValue(a.TOKEN_OPERATOR,"-")?c=new o.Neg(i.lineno,i.colno,this.parseUnary(!0)):this.skipValue(a.TOKEN_OPERATOR,"+")?c=new o.Pos(i.lineno,i.colno,this.parseUnary(!0)):c=this.parsePrimary(),r||(c=this.parseFilter(c)),c},k.parsePrimary=function(r){var i=this.nextToken(),c,g=null;if(i?i.type===a.TOKEN_STRING?c=i.value:i.type===a.TOKEN_INT?c=parseInt(i.value,10):i.type===a.TOKEN_FLOAT?c=parseFloat(i.value):i.type===a.TOKEN_BOOLEAN?i.value==="true"?c=!0:i.value==="false"?c=!1:this.fail("invalid boolean: "+i.value,i.lineno,i.colno):i.type===a.TOKEN_NONE?c=null:i.type===a.TOKEN_REGEX&&(c=new RegExp(i.value.body,i.value.flags)):this.fail("expected expression, got end of file"),c!==void 0?g=new o.Literal(i.lineno,i.colno,c):i.type===a.TOKEN_SYMBOL?g=new o.Symbol(i.lineno,i.colno,i.value):(this.pushToken(i),g=this.parseAggregate()),r||(g=this.parsePostfix(g)),g)return g;throw this.error("unexpected token: "+i.value,i.lineno,i.colno)},k.parseFilterName=function(){for(var r=this.expect(a.TOKEN_SYMBOL),i=r.value;this.skipValue(a.TOKEN_OPERATOR,".");)i+="."+this.expect(a.TOKEN_SYMBOL).value;return new o.Symbol(r.lineno,r.colno,i)},k.parseFilterArgs=function(r){if(this.peekToken().type===a.TOKEN_LEFT_PAREN){var i=this.parsePostfix(r);return i.args.children}return[]},k.parseFilter=function(r){for(;this.skip(a.TOKEN_PIPE);){var i=this.parseFilterName();r=new o.Filter(i.lineno,i.colno,i,new o.NodeList(i.lineno,i.colno,[r].concat(this.parseFilterArgs(r))))}return r},k.parseFilterStatement=function(){var r=this.peekToken();this.skipSymbol("filter")||this.fail("parseFilterStatement: expected filter");var i=this.parseFilterName(),c=this.parseFilterArgs(i);this.advanceAfterBlockEnd(r.value);var g=new o.Capture(i.lineno,i.colno,this.parseUntilBlocks("endfilter"));this.advanceAfterBlockEnd();var v=new o.Filter(i.lineno,i.colno,i,new o.NodeList(i.lineno,i.colno,[g].concat(c)));return new o.Output(i.lineno,i.colno,[v])},k.parseAggregate=function(){var r=this.nextToken(),i;switch(r.type){case a.TOKEN_LEFT_PAREN:i=new o.Group(r.lineno,r.colno);break;case a.TOKEN_LEFT_BRACKET:i=new o.Array(r.lineno,r.colno);break;case a.TOKEN_LEFT_CURLY:i=new o.Dict(r.lineno,r.colno);break;default:return null}for(;;){var c=this.peekToken().type;if(c===a.TOKEN_RIGHT_PAREN||c===a.TOKEN_RIGHT_BRACKET||c===a.TOKEN_RIGHT_CURLY){this.nextToken();break}if(i.children.length>0&&(this.skip(a.TOKEN_COMMA)||this.fail("parseAggregate: expected comma after expression",r.lineno,r.colno)),i instanceof o.Dict){var g=this.parsePrimary();this.skip(a.TOKEN_COLON)||this.fail("parseAggregate: expected colon after dict key",r.lineno,r.colno);var v=this.parseExpression();i.addChild(new o.Pair(g.lineno,g.colno,g,v))}else{var b=this.parseExpression();i.addChild(b)}}return i},k.parseSignature=function(r,i){var c=this.peekToken();if(!i&&c.type!==a.TOKEN_LEFT_PAREN){if(r)return null;this.fail("expected arguments",c.lineno,c.colno)}c.type===a.TOKEN_LEFT_PAREN&&(c=this.nextToken());for(var g=new o.NodeList(c.lineno,c.colno),v=new o.KeywordArgs(c.lineno,c.colno),b=!1;;){if(c=this.peekToken(),!i&&c.type===a.TOKEN_RIGHT_PAREN){this.nextToken();break}else if(i&&c.type===a.TOKEN_BLOCK_END)break;if(b&&!this.skip(a.TOKEN_COMMA))this.fail("parseSignature: expected comma after expression",c.lineno,c.colno);else{var l=this.parseExpression();this.skipValue(a.TOKEN_OPERATOR,"=")?v.addChild(new o.Pair(l.lineno,l.colno,l,this.parseExpression())):g.addChild(l)}b=!0}return v.children.length&&g.addChild(v),g},k.parseUntilBlocks=function(){for(var r=this.breakOnBlocks,i=arguments.length,c=new Array(i),g=0;g<i;g++)c[g]=arguments[g];this.breakOnBlocks=c;var v=this.parse();return this.breakOnBlocks=r,v},k.parseNodes=function(){for(var r,i=[];r=this.nextToken();)if(r.type===a.TOKEN_DATA){var c=r.value,g=this.peekToken(),v=g&&g.value;this.dropLeadingWhitespace&&(c=c.replace(/^\s*/,""),this.dropLeadingWhitespace=!1),g&&(g.type===a.TOKEN_BLOCK_START&&v.charAt(v.length-1)==="-"||g.type===a.TOKEN_VARIABLE_START&&v.charAt(this.tokens.tags.VARIABLE_START.length)==="-"||g.type===a.TOKEN_COMMENT&&v.charAt(this.tokens.tags.COMMENT_START.length)==="-")&&(c=c.replace(/\s*$/,"")),i.push(new o.Output(r.lineno,r.colno,[new o.TemplateData(r.lineno,r.colno,c)]))}else if(r.type===a.TOKEN_BLOCK_START){this.dropLeadingWhitespace=!1;var b=this.parseStatement();if(!b)break;i.push(b)}else if(r.type===a.TOKEN_VARIABLE_START){var l=this.parseExpression();this.dropLeadingWhitespace=!1,this.advanceAfterVariableEnd(),i.push(new o.Output(r.lineno,r.colno,[l]))}else r.type===a.TOKEN_COMMENT?this.dropLeadingWhitespace=r.value.charAt(r.value.length-this.tokens.tags.COMMENT_END.length-1)==="-":this.fail("Unexpected token at top-level: "+r.type,r.lineno,r.colno);return i},k.parse=function(){return new o.NodeList(0,0,this.parseNodes())},k.parseAsRoot=function(){return new o.Root(0,0,this.parseNodes())},S})(p);e.exports={parse:function(S,k,T){var r=new A(a.lex(S,T));return k!==void 0&&(r.extensions=k),r.parseAsRoot()},Parser:A}}),(function(e,t,n){"use strict";var s=n(0),d=` 
	\r `,a="()[]{}%*-+~/#,:|.<>=!",o="0123456789",p="{%",x="%}",A="{{",P="}}",S="{#",k="#}",T="string",r="whitespace",i="data",c="block-start",g="block-end",v="variable-start",b="variable-end",l="comment",u="left-paren",m="right-paren",f="left-bracket",h="right-bracket",y="left-curly",_="right-curly",L="operator",R="comma",C="colon",q="tilde",B="pipe",O="int",w="float",j="boolean",I="none",M="symbol",$="special",te="regex";function Y(ue,Q,Z,U){return{type:ue,value:Q,lineno:Z,colno:U}}var ce=(function(){function ue(Z,U){this.str=Z,this.index=0,this.len=Z.length,this.lineno=0,this.colno=0,this.in_code=!1,U=U||{};var G=U.tags||{};this.tags={BLOCK_START:G.blockStart||p,BLOCK_END:G.blockEnd||x,VARIABLE_START:G.variableStart||A,VARIABLE_END:G.variableEnd||P,COMMENT_START:G.commentStart||S,COMMENT_END:G.commentEnd||k},this.trimBlocks=!!U.trimBlocks,this.lstripBlocks=!!U.lstripBlocks}var Q=ue.prototype;return Q.nextToken=function(){var U=this.lineno,G=this.colno,V;if(this.in_code){var ie=this.current();if(this.isFinished())return null;if(ie==='"'||ie==="'")return Y(T,this._parseString(ie),U,G);if(V=this._extract(d))return Y(r,V,U,G);if((V=this._extractString(this.tags.BLOCK_END))||(V=this._extractString("-"+this.tags.BLOCK_END)))return this.in_code=!1,this.trimBlocks&&(ie=this.current(),ie===`
`?this.forward():ie==="\r"&&(this.forward(),ie=this.current(),ie===`
`?this.forward():this.back())),Y(g,V,U,G);if((V=this._extractString(this.tags.VARIABLE_END))||(V=this._extractString("-"+this.tags.VARIABLE_END)))return this.in_code=!1,Y(b,V,U,G);if(ie==="r"&&this.str.charAt(this.index+1)==="/"){this.forwardN(2);for(var fe="";!this.isFinished();)if(this.current()==="/"&&this.previous()!=="\\"){this.forward();break}else fe+=this.current(),this.forward();for(var pe=["g","i","m","y"],ke="";!this.isFinished();){var E=pe.indexOf(this.current())!==-1;if(E)ke+=this.current(),this.forward();else break}return Y(te,{body:fe,flags:ke},U,G)}else if(a.indexOf(ie)!==-1){this.forward();var F=["==","===","!=","!==","<=",">=","//","**"],D=ie+this.current(),K;switch(s.indexOf(F,D)!==-1&&(this.forward(),ie=D,s.indexOf(F,D+this.current())!==-1&&(ie=D+this.current(),this.forward())),ie){case"(":K=u;break;case")":K=m;break;case"[":K=f;break;case"]":K=h;break;case"{":K=y;break;case"}":K=_;break;case",":K=R;break;case":":K=C;break;case"~":K=q;break;case"|":K=B;break;default:K=L}return Y(K,ie,U,G)}else if(V=this._extractUntil(d+a),V.match(/^[-+]?[0-9]+$/))if(this.current()==="."){this.forward();var z=this._extract(o);return Y(w,V+"."+z,U,G)}else return Y(O,V,U,G);else{if(V.match(/^(true|false)$/))return Y(j,V,U,G);if(V==="none")return Y(I,V,U,G);if(V==="null")return Y(I,V,U,G);if(V)return Y(M,V,U,G);throw new Error("Unexpected value while parsing: "+V)}}else{var X=this.tags.BLOCK_START.charAt(0)+this.tags.VARIABLE_START.charAt(0)+this.tags.COMMENT_START.charAt(0)+this.tags.COMMENT_END.charAt(0);if(this.isFinished())return null;if((V=this._extractString(this.tags.BLOCK_START+"-"))||(V=this._extractString(this.tags.BLOCK_START)))return this.in_code=!0,Y(c,V,U,G);if((V=this._extractString(this.tags.VARIABLE_START+"-"))||(V=this._extractString(this.tags.VARIABLE_START)))return this.in_code=!0,Y(v,V,U,G);V="";var oe,ee=!1;for(this._matches(this.tags.COMMENT_START)&&(ee=!0,V=this._extractString(this.tags.COMMENT_START));(oe=this._extractUntil(X))!==null;)if(V+=oe,(this._matches(this.tags.BLOCK_START)||this._matches(this.tags.VARIABLE_START)||this._matches(this.tags.COMMENT_START))&&!ee){if(this.lstripBlocks&&this._matches(this.tags.BLOCK_START)&&this.colno>0&&this.colno<=V.length){var le=V.slice(-this.colno);if(/^\s+$/.test(le)&&(V=V.slice(0,-this.colno),!V.length))return this.nextToken()}break}else if(this._matches(this.tags.COMMENT_END)){if(!ee)throw new Error("unexpected end of comment");V+=this._extractString(this.tags.COMMENT_END);break}else V+=this.current(),this.forward();if(oe===null&&ee)throw new Error("expected end of comment, got end of file");return Y(ee?l:i,V,U,G)}},Q._parseString=function(U){this.forward();for(var G="";!this.isFinished()&&this.current()!==U;){var V=this.current();if(V==="\\"){switch(this.forward(),this.current()){case"n":G+=`
`;break;case"t":G+="	";break;case"r":G+="\r";break;default:G+=this.current()}this.forward()}else G+=V,this.forward()}return this.forward(),G},Q._matches=function(U){if(this.index+U.length>this.len)return null;var G=this.str.slice(this.index,this.index+U.length);return G===U},Q._extractString=function(U){return this._matches(U)?(this.forwardN(U.length),U):null},Q._extractUntil=function(U){return this._extractMatching(!0,U||"")},Q._extract=function(U){return this._extractMatching(!1,U)},Q._extractMatching=function(U,G){if(this.isFinished())return null;var V=G.indexOf(this.current());if(U&&V===-1||!U&&V!==-1){var ie=this.current();this.forward();for(var fe=G.indexOf(this.current());(U&&fe===-1||!U&&fe!==-1)&&!this.isFinished();)ie+=this.current(),this.forward(),fe=G.indexOf(this.current());return ie}return""},Q._extractRegex=function(U){var G=this.currentStr().match(U);return G?(this.forwardN(G[0].length),G):null},Q.isFinished=function(){return this.index>=this.len},Q.forwardN=function(U){for(var G=0;G<U;G++)this.forward()},Q.forward=function(){this.index++,this.previous()===`
`?(this.lineno++,this.colno=0):this.colno++},Q.backN=function(U){for(var G=0;G<U;G++)this.back()},Q.back=function(){if(this.index--,this.current()===`
`){this.lineno--;var U=this.src.lastIndexOf(`
`,this.index-1);U===-1?this.colno=this.index:this.colno=this.index-U}else this.colno--},Q.current=function(){return this.isFinished()?"":this.str.charAt(this.index)},Q.currentStr=function(){return this.isFinished()?"":this.str.substr(this.index)},Q.previous=function(){return this.str.charAt(this.index-1)},ue})();e.exports={lex:function(Q,Z){return new ce(Q,Z)},TOKEN_STRING:T,TOKEN_WHITESPACE:r,TOKEN_DATA:i,TOKEN_BLOCK_START:c,TOKEN_BLOCK_END:g,TOKEN_VARIABLE_START:v,TOKEN_VARIABLE_END:b,TOKEN_COMMENT:l,TOKEN_LEFT_PAREN:u,TOKEN_RIGHT_PAREN:m,TOKEN_LEFT_BRACKET:f,TOKEN_RIGHT_BRACKET:h,TOKEN_LEFT_CURLY:y,TOKEN_RIGHT_CURLY:_,TOKEN_OPERATOR:L,TOKEN_COMMA:R,TOKEN_COLON:C,TOKEN_TILDE:q,TOKEN_PIPE:B,TOKEN_INT:O,TOKEN_FLOAT:w,TOKEN_BOOLEAN:j,TOKEN_NONE:I,TOKEN_SYMBOL:M,TOKEN_SPECIAL:$,TOKEN_REGEX:te}}),(function(e,t,n){"use strict";function s(A,P){A.prototype=Object.create(P.prototype),A.prototype.constructor=A,d(A,P)}function d(A,P){return d=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(k,T){return k.__proto__=T,k},d(A,P)}var a=n(6),o=n(19),p=o.PrecompiledLoader,x=(function(A){s(P,A);function P(k,T){var r;return r=A.call(this)||this,r.baseURL=k||".",T=T||{},r.useCache=!!T.useCache,r.async=!!T.async,r}var S=P.prototype;return S.resolve=function(T,r){throw new Error("relative templates not support in the browser yet")},S.getSource=function(T,r){var i=this,c=this.useCache,g;return this.fetch(this.baseURL+"/"+T,function(v,b){if(v)if(r)r(v.content);else if(v.status===404)g=null;else throw v.content;else g={src:b,path:T,noCache:!c},i.emit("load",T,g),r&&r(null,g)}),g},S.fetch=function(T,r){if(typeof window>"u")throw new Error("WebLoader can only by used in a browser");var i=new XMLHttpRequest,c=!0;i.onreadystatechange=function(){i.readyState===4&&c&&(c=!1,i.status===0||i.status===200?r(null,i.responseText):r({status:i.status,content:i.responseText}))},T+=(T.indexOf("?")===-1?"?":"&")+"s="+new Date().getTime(),i.open("GET",T,this.async),i.send()},P})(a);e.exports={WebLoader:x,PrecompiledLoader:p}}),(function(e,t,n){"use strict";var s=n(0),d=n(7),a=d.Environment,o=d.Template,p=n(6),x=n(10),A=n(23),P=n(5),S=n(8),k=n(9),T=n(2),r=n(3),i=n(25),c;function g(v,b){b=b||{},s.isObject(v)&&(b=v,v=null);var l;return x.FileSystemLoader?l=new x.FileSystemLoader(v,{watch:b.watch,noCache:b.noCache}):x.WebLoader&&(l=new x.WebLoader(v,{useCache:b.web&&b.web.useCache,async:b.web&&b.web.async})),c=new a(l,b),b&&b.express&&c.express(b.express),c}e.exports={Environment:a,Template:o,Loader:p,FileSystemLoader:x.FileSystemLoader,NodeResolveLoader:x.NodeResolveLoader,PrecompiledLoader:x.PrecompiledLoader,WebLoader:x.WebLoader,compiler:P,parser:S,lexer:k,runtime:T,lib:s,nodes:r,installJinjaCompat:i,configure:g,reset:function(){c=void 0},compile:function(b,l,u,m){return c||g(),new o(b,l,u,m)},render:function(b,l,u){return c||g(),c.render(b,l,u)},renderString:function(b,l,u){return c||g(),c.renderString(b,l,u)},precompile:A?A.precompile:void 0,precompileString:A?A.precompileString:void 0}}),(function(e,t,n){"use strict";var s=n(13),d=[],a=[],o=s.makeRequestCallFromTimer(p);function p(){if(a.length)throw a.shift()}e.exports=x;function x(P){var S;d.length?S=d.pop():S=new A,S.task=P,s(S)}function A(){this.task=null}A.prototype.call=function(){try{this.task.call()}catch(P){x.onerror?x.onerror(P):(a.push(P),o())}finally{this.task=null,d[d.length]=this}}}),(function(e,t,n){"use strict";(function(s){e.exports=d;function d(i){a.length||(p(),o=!0),a[a.length]=i}var a=[],o=!1,p,x=0,A=1024;function P(){for(;x<a.length;){var i=x;if(x=x+1,a[i].call(),x>A){for(var c=0,g=a.length-x;c<g;c++)a[c]=a[c+x];a.length-=x,x=0}}a.length=0,x=0,o=!1}var S=typeof s<"u"?s:self,k=S.MutationObserver||S.WebKitMutationObserver;typeof k=="function"?p=T(P):p=r(P),d.requestFlush=p;function T(i){var c=1,g=new k(i),v=document.createTextNode("");return g.observe(v,{characterData:!0}),function(){c=-c,v.data=c}}function r(i){return function(){var g=setTimeout(b,0),v=setInterval(b,50);function b(){clearTimeout(g),clearInterval(v),i()}}}d.makeRequestCallFromTimer=r}).call(t,n(14))}),(function(e,t){var n;n=(function(){return this})();try{n=n||Function("return this")()||(0,eval)("this")}catch{typeof window=="object"&&(n=window)}e.exports=n}),(function(e,t,n){var s,d;(function(a){"use strict";var o=function(){var S=Array.prototype.slice.call(arguments);typeof S[0]=="function"&&S[0].apply(null,S.splice(1))},p=function(S){typeof setImmediate=="function"?setImmediate(S):typeof process<"u"&&process.nextTick?process.nextTick(S):setTimeout(S,0)},x=function(S){var k=function(T){var r=function(){return S.length&&S[T].apply(null,arguments),r.next()};return r.next=function(){return T<S.length-1?k(T+1):null},r};return k(0)},A=Array.isArray||function(S){return Object.prototype.toString.call(S)==="[object Array]"},P=function(S,k,T){var r=T?p:o;if(k=k||function(){},!A(S)){var i=new Error("First argument to waterfall must be an array of functions");return k(i)}if(!S.length)return k();var c=function(g){return function(v){if(v)k.apply(null,arguments),k=function(){};else{var b=Array.prototype.slice.call(arguments,1),l=g.next();l?b.push(c(l)):b.push(k),r(function(){g.apply(null,b)})}}};c(x(S))()};s=[],d=(function(){return P}).apply(t,s),d!==void 0&&(e.exports=d)})(this)}),(function(e,t,n){"use strict";var s=typeof Reflect=="object"?Reflect:null,d=s&&typeof s.apply=="function"?s.apply:function(h,y,_){return Function.prototype.apply.call(h,y,_)},a;s&&typeof s.ownKeys=="function"?a=s.ownKeys:Object.getOwnPropertySymbols?a=function(h){return Object.getOwnPropertyNames(h).concat(Object.getOwnPropertySymbols(h))}:a=function(h){return Object.getOwnPropertyNames(h)};function o(f){console&&console.warn&&console.warn(f)}var p=Number.isNaN||function(h){return h!==h};function x(){x.init.call(this)}e.exports=x,e.exports.once=l,x.EventEmitter=x,x.prototype._events=void 0,x.prototype._eventsCount=0,x.prototype._maxListeners=void 0;var A=10;function P(f){if(typeof f!="function")throw new TypeError('The "listener" argument must be of type Function. Received type '+typeof f)}Object.defineProperty(x,"defaultMaxListeners",{enumerable:!0,get:function(){return A},set:function(f){if(typeof f!="number"||f<0||p(f))throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received '+f+".");A=f}}),x.init=function(){(this._events===void 0||this._events===Object.getPrototypeOf(this)._events)&&(this._events=Object.create(null),this._eventsCount=0),this._maxListeners=this._maxListeners||void 0},x.prototype.setMaxListeners=function(h){if(typeof h!="number"||h<0||p(h))throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received '+h+".");return this._maxListeners=h,this};function S(f){return f._maxListeners===void 0?x.defaultMaxListeners:f._maxListeners}x.prototype.getMaxListeners=function(){return S(this)},x.prototype.emit=function(h){for(var y=[],_=1;_<arguments.length;_++)y.push(arguments[_]);var L=h==="error",R=this._events;if(R!==void 0)L=L&&R.error===void 0;else if(!L)return!1;if(L){var C;if(y.length>0&&(C=y[0]),C instanceof Error)throw C;var q=new Error("Unhandled error."+(C?" ("+C.message+")":""));throw q.context=C,q}var B=R[h];if(B===void 0)return!1;if(typeof B=="function")d(B,this,y);else for(var O=B.length,w=g(B,O),_=0;_<O;++_)d(w[_],this,y);return!0};function k(f,h,y,_){var L,R,C;if(P(y),R=f._events,R===void 0?(R=f._events=Object.create(null),f._eventsCount=0):(R.newListener!==void 0&&(f.emit("newListener",h,y.listener?y.listener:y),R=f._events),C=R[h]),C===void 0)C=R[h]=y,++f._eventsCount;else if(typeof C=="function"?C=R[h]=_?[y,C]:[C,y]:_?C.unshift(y):C.push(y),L=S(f),L>0&&C.length>L&&!C.warned){C.warned=!0;var q=new Error("Possible EventEmitter memory leak detected. "+C.length+" "+String(h)+" listeners added. Use emitter.setMaxListeners() to increase limit");q.name="MaxListenersExceededWarning",q.emitter=f,q.type=h,q.count=C.length,o(q)}return f}x.prototype.addListener=function(h,y){return k(this,h,y,!1)},x.prototype.on=x.prototype.addListener,x.prototype.prependListener=function(h,y){return k(this,h,y,!0)};function T(){if(!this.fired)return this.target.removeListener(this.type,this.wrapFn),this.fired=!0,arguments.length===0?this.listener.call(this.target):this.listener.apply(this.target,arguments)}function r(f,h,y){var _={fired:!1,wrapFn:void 0,target:f,type:h,listener:y},L=T.bind(_);return L.listener=y,_.wrapFn=L,L}x.prototype.once=function(h,y){return P(y),this.on(h,r(this,h,y)),this},x.prototype.prependOnceListener=function(h,y){return P(y),this.prependListener(h,r(this,h,y)),this},x.prototype.removeListener=function(h,y){var _,L,R,C,q;if(P(y),L=this._events,L===void 0)return this;if(_=L[h],_===void 0)return this;if(_===y||_.listener===y)--this._eventsCount===0?this._events=Object.create(null):(delete L[h],L.removeListener&&this.emit("removeListener",h,_.listener||y));else if(typeof _!="function"){for(R=-1,C=_.length-1;C>=0;C--)if(_[C]===y||_[C].listener===y){q=_[C].listener,R=C;break}if(R<0)return this;R===0?_.shift():v(_,R),_.length===1&&(L[h]=_[0]),L.removeListener!==void 0&&this.emit("removeListener",h,q||y)}return this},x.prototype.off=x.prototype.removeListener,x.prototype.removeAllListeners=function(h){var y,_,L;if(_=this._events,_===void 0)return this;if(_.removeListener===void 0)return arguments.length===0?(this._events=Object.create(null),this._eventsCount=0):_[h]!==void 0&&(--this._eventsCount===0?this._events=Object.create(null):delete _[h]),this;if(arguments.length===0){var R=Object.keys(_),C;for(L=0;L<R.length;++L)C=R[L],C!=="removeListener"&&this.removeAllListeners(C);return this.removeAllListeners("removeListener"),this._events=Object.create(null),this._eventsCount=0,this}if(y=_[h],typeof y=="function")this.removeListener(h,y);else if(y!==void 0)for(L=y.length-1;L>=0;L--)this.removeListener(h,y[L]);return this};function i(f,h,y){var _=f._events;if(_===void 0)return[];var L=_[h];return L===void 0?[]:typeof L=="function"?y?[L.listener||L]:[L]:y?b(L):g(L,L.length)}x.prototype.listeners=function(h){return i(this,h,!0)},x.prototype.rawListeners=function(h){return i(this,h,!1)},x.listenerCount=function(f,h){return typeof f.listenerCount=="function"?f.listenerCount(h):c.call(f,h)},x.prototype.listenerCount=c;function c(f){var h=this._events;if(h!==void 0){var y=h[f];if(typeof y=="function")return 1;if(y!==void 0)return y.length}return 0}x.prototype.eventNames=function(){return this._eventsCount>0?a(this._events):[]};function g(f,h){for(var y=new Array(h),_=0;_<h;++_)y[_]=f[_];return y}function v(f,h){for(;h+1<f.length;h++)f[h]=f[h+1];f.pop()}function b(f){for(var h=new Array(f.length),y=0;y<h.length;++y)h[y]=f[y].listener||f[y];return h}function l(f,h){return new Promise(function(y,_){function L(C){f.removeListener(h,R),_(C)}function R(){typeof f.removeListener=="function"&&f.removeListener("error",L),y([].slice.call(arguments))}m(f,h,R,{once:!0}),h!=="error"&&u(f,L,{once:!0})})}function u(f,h,y){typeof f.on=="function"&&m(f,"error",h,y)}function m(f,h,y,_){if(typeof f.on=="function")_.once?f.once(h,y):f.on(h,y);else if(typeof f.addEventListener=="function")f.addEventListener(h,function L(R){_.once&&f.removeEventListener(h,L),y(R)});else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type '+typeof f)}}),(function(e,t,n){"use strict";var s=n(3),d=n(0),a=0;function o(){return"hole_"+a++}function p(c,g){for(var v=null,b=0;b<c.length;b++){var l=g(c[b]);l!==c[b]&&(v||(v=c.slice()),v[b]=l)}return v||c}function x(c,g,v){if(!(c instanceof s.Node))return c;if(!v){var b=g(c);if(b&&b!==c)return b}if(c instanceof s.NodeList){var l=p(c.children,function(y){return x(y,g,v)});l!==c.children&&(c=new s[c.typename](c.lineno,c.colno,l))}else if(c instanceof s.CallExtension){var u=x(c.args,g,v),m=p(c.contentArgs,function(y){return x(y,g,v)});(u!==c.args||m!==c.contentArgs)&&(c=new s[c.typename](c.extName,c.prop,u,m))}else{var f=c.fields.map(function(y){return c[y]}),h=p(f,function(y){return x(y,g,v)});h!==f&&(c=new s[c.typename](c.lineno,c.colno),h.forEach(function(y,_){c[c.fields[_]]=y}))}return v&&g(c)||c}function A(c,g){return x(c,g,!0)}function P(c,g,v){var b=[],l=A(v?c[v]:c,function(u){var m;return u instanceof s.Block?u:((u instanceof s.Filter&&d.indexOf(g,u.name.value)!==-1||u instanceof s.CallExtensionAsync)&&(m=new s.Symbol(u.lineno,u.colno,o()),b.push(new s.FilterAsync(u.lineno,u.colno,u.name,u.args,m))),m)});return v?c[v]=l:c=l,b.length?(b.push(c),new s.NodeList(c.lineno,c.colno,b)):c}function S(c,g){return A(c,function(v){return v instanceof s.Output?P(v,g):v instanceof s.Set?P(v,g,"value"):v instanceof s.For?P(v,g,"arr"):v instanceof s.If?P(v,g,"cond"):v instanceof s.CallExtension?P(v,g,"args"):void 0})}function k(c){return x(c,function(g){if(g instanceof s.Block){var v=!1,b=o();g.body=x(g.body,function(l){if(l instanceof s.FunCall&&l.name.value==="super")return v=!0,new s.Symbol(l.lineno,l.colno,b)}),v&&g.body.children.unshift(new s.Super(0,0,g.name,new s.Symbol(0,0,b)))}})}function T(c){return A(c,function(g){if(!(!(g instanceof s.If)&&!(g instanceof s.For))){var v=!1;if(x(g,function(b){if(b instanceof s.FilterAsync||b instanceof s.IfAsync||b instanceof s.AsyncEach||b instanceof s.AsyncAll||b instanceof s.CallExtensionAsync)return v=!0,b}),v){if(g instanceof s.If)return new s.IfAsync(g.lineno,g.colno,g.cond,g.body,g.else_);if(g instanceof s.For&&!(g instanceof s.AsyncAll))return new s.AsyncEach(g.lineno,g.colno,g.arr,g.name,g.body,g.else_)}}})}function r(c,g){return T(k(S(c,g)))}function i(c,g){return r(c,g||[])}e.exports={transform:i}}),(function(e,a,n){"use strict";var s=n(0),d=n(2),a=e.exports={};function o(E,F){return E==null||E===!1?F:E}a.abs=Math.abs;function p(E){return E!==E}function x(E,F,D){var K,z=[],X=[];for(K=0;K<E.length;K++)K%F===0&&X.length&&(z.push(X),X=[]),X.push(E[K]);if(X.length){if(D)for(K=X.length;K<F;K++)X.push(D);z.push(X)}return z}a.batch=x;function A(E){E=o(E,"");var F=E.toLowerCase();return d.copySafeness(E,F.charAt(0).toUpperCase()+F.slice(1))}a.capitalize=A;function P(E,F){if(E=o(E,""),F=F||80,E.length>=F)return E;var D=F-E.length,K=s.repeat(" ",D/2-D%2),z=s.repeat(" ",D/2);return d.copySafeness(E,K+E+z)}a.center=P;function S(E,F,D){return D?E||F:E!==void 0?E:F}a.default=S;function k(E,F,D){if(!s.isObject(E))throw new s.TemplateError("dictsort filter: val must be an object");var K=[];for(var z in E)K.push([z,E[z]]);var X;if(D===void 0||D==="key")X=0;else if(D==="value")X=1;else throw new s.TemplateError("dictsort filter: You can only sort by either key or value");return K.sort(function(oe,ee){var le=oe[X],_e=ee[X];return F||(s.isString(le)&&(le=le.toUpperCase()),s.isString(_e)&&(_e=_e.toUpperCase())),le>_e?1:le===_e?0:-1}),K}a.dictsort=k;function T(E,F){return JSON.stringify(E,null,F)}a.dump=T;function r(E){return E instanceof d.SafeString?E:(E=E??"",d.markSafe(s.escape(E.toString())))}a.escape=r;function i(E){return E instanceof d.SafeString?E:(E=E??"",d.markSafe(E.toString()))}a.safe=i;function c(E){return E[0]}a.first=c;function g(E){return E=E??"",d.markSafe(s.escape(E.toString()))}a.forceescape=g;function v(E,F){return s.groupBy(E,F,this.env.opts.throwOnUndefined)}a.groupby=v;function b(E,F,D){if(E=o(E,""),E==="")return"";F=F||4;var K=E.split(`
`),z=s.repeat(" ",F),X=K.map(function(oe,ee){return ee===0&&!D?oe:""+z+oe}).join(`
`);return d.copySafeness(E,X)}a.indent=b;function l(E,F,D){return F=F||"",D&&(E=s.map(E,function(K){return K[D]})),E.join(F)}a.join=l;function u(E){return E[E.length-1]}a.last=u;function m(E){var F=o(E,"");return F!==void 0?typeof Map=="function"&&F instanceof Map||typeof Set=="function"&&F instanceof Set?F.size:s.isObject(F)&&!(F instanceof d.SafeString)?s.keys(F).length:F.length:0}a.length=m;function f(E){if(s.isString(E))return E.split("");if(s.isObject(E))return s._entries(E||{}).map(function(F){var D=F[0],K=F[1];return{key:D,value:K}});if(s.isArray(E))return E;throw new s.TemplateError("list filter: type not iterable")}a.list=f;function h(E){return E=o(E,""),E.toLowerCase()}a.lower=h;function y(E){return E==null?"":d.copySafeness(E,E.replace(/\r\n|\n/g,`<br />
`))}a.nl2br=y;function _(E){return E[Math.floor(Math.random()*E.length)]}a.random=_;function L(E){function F(D,K,z){K===void 0&&(K="truthy");var X=this,oe=X.env.getTest(K);return s.toArray(D).filter(function(le){return oe.call(X,le,z)===E})}return F}a.reject=L(!1);function R(E,F){return E.filter(function(D){return!D[F]})}a.rejectattr=R,a.select=L(!0);function C(E,F){return E.filter(function(D){return!!D[F]})}a.selectattr=C;function q(E,F,D,K){var z=E;if(F instanceof RegExp)return E.replace(F,D);typeof K>"u"&&(K=-1);var X="";if(typeof F=="number")F=""+F;else if(typeof F!="string")return E;if(typeof E=="number"&&(E=""+E),typeof E!="string"&&!(E instanceof d.SafeString))return E;if(F==="")return X=D+E.split("").join(D)+D,d.copySafeness(E,X);var oe=E.indexOf(F);if(K===0||oe===-1)return E;for(var ee=0,le=0;oe>-1&&(K===-1||le<K);)X+=E.substring(ee,oe)+D,ee=oe+F.length,le++,oe=E.indexOf(F,ee);return ee<E.length&&(X+=E.substring(ee)),d.copySafeness(z,X)}a.replace=q;function B(E){var F;return s.isString(E)?F=f(E):F=s.map(E,function(D){return D}),F.reverse(),s.isString(E)?d.copySafeness(E,F.join("")):F}a.reverse=B;function O(E,F,D){F=F||0;var K=Math.pow(10,F),z;return D==="ceil"?z=Math.ceil:D==="floor"?z=Math.floor:z=Math.round,z(E*K)/K}a.round=O;function w(E,F,D){for(var K=Math.floor(E.length/F),z=E.length%F,X=[],oe=0,ee=0;ee<F;ee++){var le=oe+ee*K;ee<z&&oe++;var _e=oe+(ee+1)*K,ge=E.slice(le,_e);D&&ee>=z&&ge.push(D),X.push(ge)}return X}a.slice=w;function j(E,F,D){return D===void 0&&(D=0),F&&(E=s.map(E,function(K){return K[F]})),D+E.reduce(function(K,z){return K+z},0)}a.sum=j,a.sort=d.makeMacro(["value","reverse","case_sensitive","attribute"],[],function(F,D,K,z){var X=this,oe=s.map(F,function(le){return le}),ee=s.getAttrGetter(z);return oe.sort(function(le,_e){var ge=z?ee(le):le,xe=z?ee(_e):_e;if(X.env.opts.throwOnUndefined&&z&&(ge===void 0||xe===void 0))throw new TypeError('sort: attribute "'+z+'" resolved to undefined');return!K&&s.isString(ge)&&s.isString(xe)&&(ge=ge.toLowerCase(),xe=xe.toLowerCase()),ge<xe?D?1:-1:ge>xe?D?-1:1:0}),oe});function I(E){return d.copySafeness(E,E)}a.string=I;function M(E,F){E=o(E,"");var D=/<\/?([a-z][a-z0-9]*)\b[^>]*>|<!--[\s\S]*?-->/gi,K=te(E.replace(D,"")),z="";return F?z=K.replace(/^ +| +$/gm,"").replace(/ +/g," ").replace(/(\r\n)/g,`
`).replace(/\n\n\n+/g,`

`):z=K.replace(/\s+/gi," "),d.copySafeness(E,z)}a.striptags=M;function $(E){E=o(E,"");var F=E.split(" ").map(function(D){return A(D)});return d.copySafeness(E,F.join(" "))}a.title=$;function te(E){return d.copySafeness(E,E.replace(/^\s*|\s*$/g,""))}a.trim=te;function Y(E,F,D,K){var z=E;if(E=o(E,""),F=F||255,E.length<=F)return E;if(D)E=E.substring(0,F);else{var X=E.lastIndexOf(" ",F);X===-1&&(X=F),E=E.substring(0,X)}return E+=K??"...",d.copySafeness(z,E)}a.truncate=Y;function ce(E){return E=o(E,""),E.toUpperCase()}a.upper=ce;function ue(E){var F=encodeURIComponent;if(s.isString(E))return F(E);var D=s.isArray(E)?E:s._entries(E);return D.map(function(K){var z=K[0],X=K[1];return F(z)+"="+F(X)}).join("&")}a.urlencode=ue;var Q=/^(?:\(|<|&lt;)?(.*?)(?:\.|,|\)|\n|&gt;)?$/,Z=/^[\w.!#$%&'*+\-\/=?\^`{|}~]+@[a-z\d\-]+(\.[a-z\d\-]+)+$/i,U=/^https?:\/\/.*$/,G=/^www\./,V=/\.(?:org|net|com)(?:\:|\/|$)/;function ie(E,F,D){p(F)&&(F=1/0);var K=D===!0?' rel="nofollow"':"",z=E.split(/(\s+)/).filter(function(X){return X&&X.length}).map(function(X){var oe=X.match(Q),ee=oe?oe[1]:X,le=ee.substr(0,F);return U.test(ee)?'<a href="'+ee+'"'+K+">"+le+"</a>":G.test(ee)?'<a href="http://'+ee+'"'+K+">"+le+"</a>":Z.test(ee)?'<a href="mailto:'+ee+'">'+ee+"</a>":V.test(ee)?'<a href="http://'+ee+'"'+K+">"+le+"</a>":X});return z.join("")}a.urlize=ie;function fe(E){E=o(E,"");var F=E?E.match(/\w+/g):null;return F?F.length:null}a.wordcount=fe;function pe(E,F){var D=parseFloat(E);return p(D)?F:D}a.float=pe;var ke=d.makeMacro(["value","default","base"],[],function(F,D,K){K===void 0&&(K=10);var z=parseInt(F,K);return p(z)?D:z});a.int=ke,a.d=a.default,a.e=a.escape}),(function(e,t,n){"use strict";function s(p,x){p.prototype=Object.create(x.prototype),p.prototype.constructor=p,d(p,x)}function d(p,x){return d=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(P,S){return P.__proto__=S,P},d(p,x)}var a=n(6),o=(function(p){s(x,p);function x(P){var S;return S=p.call(this)||this,S.precompiled=P||{},S}var A=x.prototype;return A.getSource=function(S){return this.precompiled[S]?{src:{type:"code",obj:this.precompiled[S]},path:S}:null},x})(a);e.exports={PrecompiledLoader:o}}),(function(e,t,n){"use strict";var s=n(2).SafeString;function d(_){return typeof _=="function"}t.callable=d;function a(_){return _!==void 0}t.defined=a;function o(_,L){return _%L===0}t.divisibleby=o;function p(_){return _ instanceof s}t.escaped=p;function x(_,L){return _===L}t.equalto=x,t.eq=t.equalto,t.sameas=t.equalto;function A(_){return _%2===0}t.even=A;function P(_){return!_}t.falsy=P;function S(_,L){return _>=L}t.ge=S;function k(_,L){return _>L}t.greaterthan=k,t.gt=t.greaterthan;function T(_,L){return _<=L}t.le=T;function r(_,L){return _<L}t.lessthan=r,t.lt=t.lessthan;function i(_){return _.toLowerCase()===_}t.lower=i;function c(_,L){return _!==L}t.ne=c;function g(_){return _===null}t.null=g;function v(_){return typeof _=="number"}t.number=v;function b(_){return _%2===1}t.odd=b;function l(_){return typeof _=="string"}t.string=l;function u(_){return!!_}t.truthy=u;function m(_){return _===void 0}t.undefined=m;function f(_){return _.toUpperCase()===_}t.upper=f;function h(_){return typeof Symbol<"u"?!!_[Symbol.iterator]:Array.isArray(_)||typeof _=="string"}t.iterable=h;function y(_){var L=_!=null&&typeof _=="object"&&!Array.isArray(_);return Set?L&&!(_ instanceof Set):L}t.mapping=y}),(function(e,t,n){"use strict";function s(o){var p=-1;return{current:null,reset:function(){p=-1,this.current=null},next:function(){return p++,p>=o.length&&(p=0),this.current=o[p],this.current}}}function d(o){o=o||",";var p=!0;return function(){var x=p?"":o;return p=!1,x}}function a(){return{range:function(p,x,A){typeof x>"u"?(x=p,p=0,A=1):A||(A=1);var P=[];if(A>0)for(var S=p;S<x;S+=A)P.push(S);else for(var k=p;k>x;k+=A)P.push(k);return P},cycler:function(){return s(Array.prototype.slice.call(arguments))},joiner:function(p){return d(p)}}}e.exports=a}),(function(e,t,n){var s=n(4);e.exports=function(a,o){function p(x,A){if(this.name=x,this.path=x,this.defaultEngine=A.defaultEngine,this.ext=s.extname(x),!this.ext&&!this.defaultEngine)throw new Error("No default engine was specified and no extension was provided.");this.ext||(this.name+=this.ext=(this.defaultEngine[0]!=="."?".":"")+this.defaultEngine)}return p.prototype.render=function(A,P){a.render(this.name,A,P)},o.set("view",p),o.set("nunjucksEnv",a),a}}),(function(e,t,n){"use strict";var s=n(4),d=n(4),a=n(0),o=a._prettifyError,p=n(5),x=n(7),A=x.Environment,P=n(24);function S(i,c){return Array.isArray(c)?c.some(function(g){return i.match(g)}):!1}function k(i,c){c=c||{},c.isString=!0;var g=c.env||new A([]),v=c.wrapper||P;if(!c.name)throw new Error('the "name" option is required when compiling a string');return v([r(i,c.name,g)],c)}function T(i,c){c=c||{};var g=c.env||new A([]),v=c.wrapper||P;if(c.isString)return k(i,c);var b=s.existsSync(i)&&s.statSync(i),l=[],u=[];function m(y){s.readdirSync(y).forEach(function(_){var L=d.join(y,_),R=L.substr(d.join(i,"/").length),C=s.statSync(L);C&&C.isDirectory()?(R+="/",S(R,c.exclude)||m(L)):S(R,c.include)&&u.push(L)})}if(b.isFile())l.push(r(s.readFileSync(i,"utf-8"),c.name||i,g));else if(b.isDirectory()){m(i);for(var f=0;f<u.length;f++){var h=u[f].replace(d.join(i,"/"),"");try{l.push(r(s.readFileSync(u[f],"utf-8"),h,g))}catch(y){if(c.force)console.error(y);else throw y}}}return v(l,c)}function r(i,c,g){g=g||new A([]);var v=g.asyncFilters,b=g.extensionsList,l;c=c.replace(/\\/g,"/");try{l=p.compile(i,v,b,c,g.opts)}catch(u){throw o(c,!1,u)}return{name:c,template:l}}e.exports={precompile:T,precompileString:k}}),(function(e,t,n){"use strict";function s(d,a){var o="";a=a||{};for(var p=0;p<d.length;p++){var x=JSON.stringify(d[p].name),A=d[p].template;o+="(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["+x+`] = (function() {
`+A+`
})();
`,a.asFunction&&(o+="return function(ctx, cb) { return nunjucks.render("+x+`, ctx, cb); }
`),o+=`})();
`}return o}e.exports=s}),(function(e,t,n){function s(){"use strict";var d=this.runtime,a=this.lib,o=this.compiler.Compiler,p=this.parser.Parser,x=this.nodes,A=this.lexer,P=d.contextOrFrameLookup,S=d.memberLookup,k,T;o&&(k=o.prototype.assertType),p&&(T=p.prototype.parseAggregate);function r(){d.contextOrFrameLookup=P,d.memberLookup=S,o&&(o.prototype.assertType=k),p&&(p.prototype.parseAggregate=T)}d.contextOrFrameLookup=function(m,f,h){var y=P.apply(this,arguments);if(y!==void 0)return y;switch(h){case"True":return!0;case"False":return!1;case"None":return null;default:return}};function i(u){return{index:u.index,lineno:u.lineno,colno:u.colno}}if(x&&o&&p){var c=x.Node.extend("Slice",{fields:["start","stop","step"],init:function(m,f,h,y,_){h=h||new x.Literal(m,f,null),y=y||new x.Literal(m,f,null),_=_||new x.Literal(m,f,1),this.parent(m,f,h,y,_)}});o.prototype.assertType=function(m){m instanceof c||k.apply(this,arguments)},o.prototype.compileSlice=function(m,f){this._emit("("),this._compileExpression(m.start,f),this._emit("),("),this._compileExpression(m.stop,f),this._emit("),("),this._compileExpression(m.step,f),this._emit(")")},p.prototype.parseAggregate=function(){var m=this,f=i(this.tokens);f.colno--,f.index--;try{return T.apply(this)}catch(B){var h=i(this.tokens),y=function(){return a._assign(m.tokens,h),B};a._assign(this.tokens,f),this.peeked=!1;var _=this.peekToken();if(_.type!==A.TOKEN_LEFT_BRACKET)throw y();this.nextToken();for(var L=new c(_.lineno,_.colno),R=!1,C=0;C<=L.fields.length&&!this.skip(A.TOKEN_RIGHT_BRACKET);C++){if(C===L.fields.length)if(R)this.fail("parseSlice: too many slice components",_.lineno,_.colno);else break;if(this.skip(A.TOKEN_COLON))R=!0;else{var q=L.fields[C];L[q]=this.parseExpression(),R=this.skip(A.TOKEN_COLON)||R}}if(!R)throw y();return new x.Array(_.lineno,_.colno,[L])}}}function g(u,m,f,h){u=u||[],m===null&&(m=h<0?u.length-1:0),f===null?f=h<0?-1:u.length:f<0&&(f+=u.length),m<0&&(m+=u.length);for(var y=[],_=m;!(_<0||_>u.length||h>0&&_>=f||h<0&&_<=f);_+=h)y.push(d.memberLookup(u,_));return y}function v(u,m){return Object.prototype.hasOwnProperty.call(u,m)}var b={pop:function(m){if(m===void 0)return this.pop();if(m>=this.length||m<0)throw new Error("KeyError");return this.splice(m,1)},append:function(m){return this.push(m)},remove:function(m){for(var f=0;f<this.length;f++)if(this[f]===m)return this.splice(f,1);throw new Error("ValueError")},count:function(m){for(var f=0,h=0;h<this.length;h++)this[h]===m&&f++;return f},index:function(m){var f;if((f=this.indexOf(m))===-1)throw new Error("ValueError");return f},find:function(m){return this.indexOf(m)},insert:function(m,f){return this.splice(m,0,f)}},l={items:function(){return a._entries(this)},values:function(){return a._values(this)},keys:function(){return a.keys(this)},get:function(m,f){var h=this[m];return h===void 0&&(h=f),h},has_key:function(m){return v(this,m)},pop:function(m,f){var h=this[m];if(h===void 0&&f!==void 0)h=f;else{if(h===void 0)throw new Error("KeyError");delete this[m]}return h},popitem:function(){var m=a.keys(this);if(!m.length)throw new Error("KeyError");var f=m[0],h=this[f];return delete this[f],[f,h]},setdefault:function(m,f){return f===void 0&&(f=null),m in this||(this[m]=f),this[m]},update:function(m){return a._assign(this,m),null}};return l.iteritems=l.items,l.itervalues=l.values,l.iterkeys=l.keys,d.memberLookup=function(m,f,h){return arguments.length===4?g.apply(this,arguments):(m=m||{},a.isArray(m)&&v(b,f)?b[f].bind(m):a.isObject(m)&&v(l,f)?l[f].bind(m):S.apply(this,arguments))},r}e.exports=s})])})});var ye={id:1,username:"demo",name:"김성진",role:"manager",manager_name:"김성진",password_must_change:!1,perms:["w_project","w_plan","w_order","w_purchase","w_stock","w_finance","w_master","approve","danger","users","audit"],role_label:"관리자 (전시용)",perms_custom:!1,tasks_ok:!1},sn=[["소리나무상사","스피커","한도윤",30,"월말 마감 30일"],["다온전자","앰프","서예린",30,"월말 마감 30일"],["한결부품","커넥터·부자재","문태오",0,"선결제"],["세종케이블","케이블","윤가람",15,"15일"],["바른음향유통","마이크·믹서","오세빈",45,"월말 마감 45일"],["미래랙시스템","랙·케이스","장하율",30,"월말 마감 30일"]],an=[["라인어레이 스피커","ULA-208","8인치 2웨이","대",24e5,"스피커","소리나무상사"],["서브우퍼","USB-18","18인치","대",18e5,"스피커","소리나무상사"],["리깅 프레임","URF-8","라인어레이용","개",64e4,"스피커","소리나무상사"],["천장 스피커","UCS-6","6인치 30W","개",68e3,"스피커","소리나무상사"],["파워앰프","UPA-2K","2CH 1000W","대",135e4,"앰프","다온전자"],["PA 방송 앰프","UPB-240","240W 5회로","대",89e4,"앰프","다온전자"],["디지털 믹서","UM-32","32CH","대",42e5,"믹서","바른음향유통"],["무선 마이크 세트","UW-2","핸드 2채널","세트",76e4,"마이크","바른음향유통"],["스피커 케이블","2C 2.5SQ","300m 롤","롤",285e3,"케이블","세종케이블"],["마이크 케이블","XLR 2P","100m 롤","롤",19e4,"케이블","세종케이블"],["스피콘 커넥터","NL4","4극","개",9800,"커넥터","한결부품"],["XLR 커넥터","XLR-3","수·암","개",4500,"커넥터","한결부품"],["랙 케이스","UR-12","12U 바퀴형","대",52e4,"랙","미래랙시스템"],["전원 분배기","PD-8","8구 순차","대",23e4,"랙","미래랙시스템"]],ft=[["PJ000001","가람시 문화회관 음향 개보수","가람시 문화회관(가상)",-60,45,98e6,"진행"],["PJ000002","새빛초 방송설비 교체","새빛초등학교(가상)",-20,30,24e6,"진행"],["PJ000003","한울교회 라인어레이 설치","한울교회(가상)",-5,70,62e6,"진행"],["PJ000004","소모품·예비 재고","울림음향",-200,null,0,"진행"]],on=[["PJ000004","다온전자",-160,-150,"s",[["PA 방송 앰프",2]],[[0,2,-152]]],["PJ000004","한결부품",-130,-125,"s",[["스피콘 커넥터",60],["XLR 커넥터",80]],[[0,60,-126],[1,80,-126]]],["PJ000004","세종케이블",-95,-90,"s",[["마이크 케이블",3]],[[0,3,-91]]],["PJ000001","한결부품",-50,-42,"s",[["스피콘 커넥터",40]],[[0,40,-43]]],["PJ000001","소리나무상사",-40,-10,"s",[["라인어레이 스피커",8],["리깅 프레임",2]],[[0,8,-12],[1,2,-12]]],["PJ000001","다온전자",-35,-5,"s",[["파워앰프",4]],[[0,2,-7]]],["PJ000001","세종케이블",-30,-20,"s",[["스피커 케이블",3],["마이크 케이블",2]],[[0,3,-21],[1,2,-21]]],["PJ000001","바른음향유통",-12,3,"s",[["디지털 믹서",1],["무선 마이크 세트",2]],[]],["PJ000002","다온전자",-8,10,"r",[["PA 방송 앰프",2]],[]],["PJ000002","소리나무상사",-6,12,"p",[["천장 스피커",40,65e3]],[]],["PJ000002","한결부품",-2,14,"a",[["스피콘 커넥터",20],["XLR 커넥터",30]],[]],["PJ000004","미래랙시스템",-1,9,"a",[["랙 케이스",2],["전원 분배기",2]],[]]],ln=[["PJ000001","라인어레이 스피커",8,"소리나무상사","발주",24e5,4],["PJ000001","리깅 프레임",2,"소리나무상사","발주",64e4,4],["PJ000001","파워앰프",4,"다온전자","발주",135e4,5],["PJ000001","스피커 케이블",3,"세종케이블","발주",285e3,6],["PJ000001","디지털 믹서",1,"바른음향유통","발주",42e5,7],["PJ000001","무선 마이크 세트",2,"바른음향유통","발주",76e4,7],["PJ000001","전원 분배기",2,"","확인 필요",null,null],["PJ000002","PA 방송 앰프",2,"다온전자","발주",89e4,8],["PJ000002","천장 스피커",40,"소리나무상사","발주",65e3,9],["PJ000002","스피콘 커넥터",20,"한결부품","발주",9800,10],["PJ000003","라인어레이 스피커",12,"소리나무상사","확정",23e5,null],["PJ000003","서브우퍼",4,"소리나무상사","확정",175e4,null],["PJ000003","리깅 프레임",2,"소리나무상사","견적받음",62e4,null],["PJ000003","파워앰프",6,"다온전자","확정",132e4,null],["PJ000003","디지털 믹서",1,"바른음향유통","견적요청",null,null],["PJ000003","스피커 케이블",4,"세종케이블","확정",28e4,null],["PJ000003","스피콘 커넥터",30,"","미발주",null,null],["PJ000003","랙 케이스",1,"미래랙시스템","재고 사용",null,null]];function ht(e){let t={vendors:[],items:[],projects:[],orders:[],lines:[],stock:[],stockLines:[],events:[],plan:[],planOrder:[],milestones:[],receipts:{},comments:[],userSettings:{},seq:{}},n=a=>t.seq[a]=(t.seq[a]||0)+1;sn.forEach(([a,o,p,x,A])=>t.vendors.push({id:n("vendor"),name:a,business_no:"",phone:"010-0000-0000",fax:"",email:"",contact_person:p,category:o,address:"가상시 울림로 "+(t.vendors.length+1)*10,note:"",payment_terms_days:x,payment_terms_label:A,created_at:e(-300)})),an.forEach(([a,o,p,x,A,P,S])=>{let k=n("item");t.items.push({id:k,code:"MT"+String(k).padStart(6,"0"),name:a,model:o,spec:p,unit:x,unit_price:A,note:"",category:P,supplier:S,status:"사용",consumable:0,created_at:e(-300),updated_at:e(-300)})}),ft.forEach(([a,o,p,x,A,P,S])=>t.projects.push({code:a,name:o,client_name:p,start_date:e(x),end_date:A==null?null:e(A),budget:P,status:S,manager_name:"김성진",description:"",contract_amount:P,used_count:0,last_used:null,z_folder:""})),t.seq.project=ft.length;let s=a=>t.items.find(o=>o.name===a),d={};return on.forEach(([a,o,p,x,A,P,S])=>{let k=t.projects.find(g=>g.code===a),T=e(p),r=d[T]=(d[T]||0)+1,i={id:n("order"),doc_no:`BF-${T.replace(/-/g,"/")}-${String(r).padStart(2,"0")}`,order_date:T,project_code:a,project_name:k.name,manager_name:"김성진",due_date:e(x),location:"울림음향 파주 창고",issuer:"울림음향",note:"",status:A==="a"?"승인대기":"승인완료",vat_mode:"exclusive",sent_at:A==="s"?e(p+1)+" 10:20:00":null,sent_to:null,sent_cc:null,created_at:T+" 09:10:00",printed_at:null,printed_by:null,revision_count:0,drafted:A==="r"||A==="s"?1:0,drafted_at:null,drafted_by:null,quoted_at:T+" 08:40:00",quoted_by:"김성진",approval_step:0};t.orders.push(i);let c=P.map(([g,v,b],l)=>{let u=s(g),m=b??u.unit_price,f=n("line");return t.lines.push({id:f,header_id:i.id,vendor_name:o,item_name:g,model:u.model,spec:u.spec,qty:v,unit_price:m,amount:v*m,vat_amount:Math.round(v*m*.1),note:"",position:l,item_id:u.id,vendor_id:t.vendors.find(h=>h.name===o).id}),f});t.events.push({id:n("event"),kind:"order",ref_id:i.id,occurred_at:i.created_at,event_kind:"order.created",summary:"발주서 작성",actor:"김성진"}),i.sent_at&&t.events.push({id:n("event"),kind:"order",ref_id:i.id,occurred_at:i.sent_at,event_kind:"order.sent",summary:`${o} 에 메일 보냄`,actor:"김성진"}),S.forEach(([g,v,b])=>Ke(t,n,i,c[g],v,e(b)))}),ln.forEach(([a,o,p,x,A,P,S],k)=>{let T=s(o),r=n("plan");t.plan.push({id:r,project_code:a,item_name:o,spec:T.spec,qty:p,unit:T.unit,vendor_name:x,status:A,quote_price:P,note:"",source:"물량표",position:k,created_at:e(-30),updated_at:e(-3),gu:"",per:null}),S!=null&&t.planOrder.push({plan_id:r,order_id:t.orders[S].id,line_key:o,linked_at:e(-10),linked_by:"김성진"})}),t.milestones.push({project:"가람시 문화회관 음향 개보수",kind:"설치",planned:e(20),done:null}),t}function Ke(e,t,n,s,d,a){let o=e.lines.find(S=>S.id===s),p=e.stock.filter(S=>S.move_date===a).length+1,x={id:t("stock"),doc_no:`입고-${a}-${p}`,move_type:"in",move_date:a,warehouse:"파주 창고",manager_name:"김성진",note:`발주 ${n.doc_no} 입고 ${d}`,created_at:a+" 14:00:00"};e.stock.push(x),e.stockLines.push({id:t("stockLine"),header_id:x.id,vendor_name:o.vendor_name,item_name:o.item_name,spec:o.spec,qty:d,order_line_id:o.id});let A=e.stockLines.filter(S=>S.order_line_id===o.id).reduce((S,k)=>S+k.qty,0);e.events.push({id:t("event"),kind:"order",ref_id:n.id,occurred_at:a+" 14:00:00",event_kind:"arrival.partial",summary:`${o.item_name} ${d} 입고 (누계 ${A}/${o.qty})`,actor:"김성진"}),e.lines.filter(S=>S.header_id===n.id).every(S=>e.stockLines.filter(k=>k.order_line_id===S.id).reduce((k,T)=>k+T.qty,0)>=S.qty)&&e.events.push({id:t("event"),kind:"order",ref_id:n.id,occurred_at:a+" 14:00:01",event_kind:"arrival.confirmed",summary:"전량 입고",actor:"김성진"})}var Se=rn(mt());var Fe={"base.html":`<!doctype html>\r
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
          {# 인쇄 미리보기(HTML) 를 모달로 — 이카운트식 인쇄 프로세스.\r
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
{# 진행 이력 — work-inbox 가 남긴 업무·통화 사실 (doc_events.py). 비고·메모와 별개, 추가만 됨 #}\r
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
    {# 이카운트식 헤더 — 라벨 왼쪽 고정폭 + 입력 오른쪽, 2열 정렬.\r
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
    {# 엑셀 붙여넣기는 사람이 잘 안 씀(Claude·진봇은 plans.add_lines 로 직접 넣음) — 인계 뒤 손으로 넣을 길이라 남기되 맨 뒤 #}\r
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
`,__static:{css:{"01-tokens.css":1,"02-shell.css":1,"03-base.css":1,"04-list-table.css":1,"05-side-panel.css":1,"06-bom.css":1,"07-dialog.css":1,"08-bom-tree.css":1,"09-doc-parts.css":1,"10-overlays.css":1,"11-print.css":1,"12-order-status.css":1,"13-kpi-users.css":1,"14-doc-form.css":1,"15-report.css":1,"16-filters.css":1,"17-bulk-send.css":1,"18-stepper.css":1,"19-doc-form-layout.css":1,"20-list-actions.css":1,"21-settings.css":1,"22-dashboard.css":1,"23-action-bar.css":1,"24-charts.css":1,"25-entity-cards.css":1,"26-misc.css":1,"27-login.css":1,"28-flow-board.css":1,"29-phone.css":1},core:{"01-form-draft.js":1,"02-reload-image.js":1,"03-toast.js":1,"04-dialog.js":1,"05-attachments.js":1,"06-multitab.js":1,"07-inline-edit.js":1,"08-inbox.js":1,"09-global-search.js":1,"10-row-select.js":1,"11-modal.js":1,"12-side-panel.js":1,"13-modal-stacked.js":1,"14-shortcuts.js":1,"15-field-hide.js":1,"16-filter-presets.js":1,"17-filters.js":1,"18-autocomplete.js":1,"19-bulk-actions.js":1,"20-phone-cards.js":1,"21-cell-title.js":1}}};var{runtime:Be,lib:nt}=Se.default;Se.default.installJinjaCompat();var{SafeString:Ue}=Be,$e=e=>e instanceof Ue?String(e):e,je=Se.default.compiler.Compiler.prototype,cn=je.compileGroup;je.compileGroup=function(e,t){return e.children.length>1?this._compileAggregate(e,t,"[","]"):cn.call(this,e,t)};var Ze=Se.default.nodes,rt=(e,...t)=>new Ze.FunCall(t[0].lineno,t[0].colno,new Ze.Symbol(t[0].lineno,t[0].colno,e),new Ze.NodeList(t[0].lineno,t[0].colno,t)),et=e=>e instanceof Ue?String(e)!=="":Array.isArray(e)?e.length>0:nt.isObject(e)?Object.keys(e).length>0:!!e;for(let[e,t]of[["compileIf","cond"],["compileInlineIf","cond"],["compileNot","target"]]){let n=je[e];je[e]=function(s,...d){return s.__py||(s[t]=rt("__pyTrue",s[t]),s.__py=!0),n.call(this,s,...d)}}je.compileOr=function(e,t){this.compile(rt("__pyOr",e.left,e.right),t)};je.compileAnd=function(e,t){this.compile(rt("__pyAnd",e.left,e.right),t)};var dn=(e,...t)=>{let n=0;return e.replace(/\{(\d*)(?::([^}]*))?\}/g,(s,d,a)=>pn(t[d===""?n++:Number(d)],a||""))};function pn(e,t){let n=/^([+]?)(,?)(?:\.(\d+))?([fdg%]?)$/.exec(t);if(!n||e==null||typeof e=="string")return e==null?"None":String(e);let[,s,d,a,o]=n,p=Number(e),x=o==="f"||a?p.toFixed(Number(a??6)):String(o==="d"?Math.round(p):p);if(d){let[A,P]=x.split(".");x=Number(A).toLocaleString("en-US")+(P?"."+P:""),A==="-0"&&(x="-"+x)}return(s==="+"&&p>=0?"+":"")+x}var vt={startswith(e){return Array.isArray(e)?e.some(t=>this.startsWith(t)):this.startsWith(e)},endswith(e){return Array.isArray(e)?e.some(t=>this.endsWith(t)):this.endsWith(e)},strip(){return this.trim()},lstrip(){return this.trimStart()},rstrip(){return this.trimEnd()},upper(){return this.toUpperCase()},lower(){return this.toLowerCase()},split(e){return e==null?this.trim().split(/\s+/).filter(Boolean):this.split(e)},join(e){return(e||[]).join(this)},format(...e){return dn(String(this),...e)},isdigit(){return/^\d+$/.test(this)}},un=Be.memberLookup;Be.memberLookup=function(e,t,n,s){let d=$e(e);if(typeof d=="string"){if(arguments.length===4)return d.slice(t??0,n??void 0);if(Object.prototype.hasOwnProperty.call(vt,t))return vt[t].bind(d)}return un.apply(this,arguments)};var fn=Be.inOperator;Be.inOperator=(e,t)=>t==null?!1:fn($e(e),$e(t));var tt=e=>e.length&&e[e.length-1]&&e[e.length-1].__keywords?e.pop():{},De=(e,t)=>String(t).split(".").reduce((n,s)=>n==null?n:n[s],e),hn={equalto:(e,t)=>e===t,eq:(e,t)=>e===t,"==":(e,t)=>e===t,ne:(e,t)=>e!==t,"!=":(e,t)=>e!==t,in:(e,t)=>(t||[]).includes(e),none:e=>e==null,defined:e=>e!==void 0,truthy:e=>!!e,falsy:e=>!e,gt:(e,t)=>e>t,lt:(e,t)=>e<t},_t=e=>(t,n,s,d)=>(t||[]).filter(a=>{let o=De(a,n);return(s?hn[s](o,d):!!o)===e});function mn(e,...t){let n=0;return String(e).replace(/%([0-9.+-]*)([sdgf%])/g,(s,d,a)=>{if(a==="%")return"%";let o=t[n++];if(a==="s")return o==null?"None":String(o);if(a==="g")return String(Number(Number(o).toPrecision(6)));let p=/^0(\d+)$/.exec(d),x=/\.(\d+)/.exec(d),A=a==="d"?String(Math.trunc(Number(o))):Number(o).toFixed(x?Number(x[1]):6);return p?A.padStart(Number(p[1]),"0"):A})}var vn=/^(?:\s|\(주\)|\(유\)|\(사\)|\(재\)|\(합\)|㈜|㈔|주식회사|유한회사|사단법인|재단법인)+/,gt={comma:e=>Math.round(Number(e)||0).toLocaleString("en-US"),manwon:e=>{let t=Math.round(Number(e)||0);return Math.abs(t)<1e4?t.toLocaleString("en-US"):Math.floor(t/1e4).toLocaleString("en-US")+"만"},date_note:(e,t)=>(e=String(e||"").slice(0,10),!e||String(t||"").includes(e.replace(/-/g,"/"))?"":new Ue(`<span class="cell-sub mono">${nt.escape(e)}</span>`)),mark:e=>{let n=[...String(e??"").replace(vn,"")].find(s=>/[\p{L}\p{N}]/u.test(s));return n?n.toUpperCase():"·"},format:(e,...t)=>mn($e(e),...t),tojson:e=>new Ue(JSON.stringify(e??null).replace(/</g,"\\u003c").replace(/>/g,"\\u003e").replace(/&/g,"\\u0026")),sum:(e,...t)=>{let n=tt(t),s=n.attribute??t[0],d=n.start??t[1]??0;return(e||[]).reduce((a,o)=>a+(Number(s?De(o,s):o)||0),d)},map:(e,...t)=>{let n=tt(t);return n.attribute?(e||[]).map(s=>De(s,n.attribute)):(e||[]).map(s=>gt[t[0]](s))},unique:(e,...t)=>{let n=tt(t),s=new Set;return(e||[]).filter(d=>{let a=n.attribute?De(d,n.attribute):d;return s.has(a)?!1:s.add(a)})},selectattr:_t(!0),rejectattr:_t(!1)},_n=[...new Set(Fe["base.html"].split(`
`).filter(e=>e.includes("{{ nav_item(")).flatMap(e=>[...e.matchAll(/'(\/[^']*)'/g)].map(t=>t[1])))],bt=(e,t)=>t!=="/"&&(e===t||e.startsWith(t+"/")),bn=Object.keys(Fe.__static.css).sort(),gn=Object.keys(Fe.__static.core).sort(),st={awaiting:"결재대기",approved:"결재완료",ready:"발주준비",ordered:"발주완료",partial:"부분입고",received:"구매서 작성"},yn={__pyTrue:et,__pyOr:(e,t)=>et(e)?e:t,__pyAnd:(e,t)=>et(e)?t:e,nav_active:(e,t,n)=>e===t?!0:(typeof n=="string"?[n]:n||[t]).some(d=>bt(e,d)&&!_n.some(a=>a.length>d.length&&bt(e,a))),can:(e,t)=>!!e&&(e.username==="admin"||(e.perms||[]).includes(t)),phone_cut:(e,t)=>/Mobi/.test(e.headers["user-agent"]||"")&&e.query_params.full!=="1"?(t||[]).slice(0,100):t,css_files:()=>bn,js_files:()=>gn,static_version:()=>"demo",default_vat_mode:()=>"exclusive",approval_viewer:()=>()=>null,pw_min_len:()=>8,share_path:()=>"/share/demo",order_status_label:st,order_status_pill:{awaiting:"pill-warning",approved:"pill-navy",ready:"pill-primary",ordered:"pill-info",partial:"pill-orange",received:"pill-success"}},kn=Se.default.Loader.extend({getSource(e){let t=Fe[e];if(t==null)throw new Error("서식 없음: "+e);return{src:t,path:e,noCache:!1}}}),it=new Se.default.Environment(new kn,{autoescape:!0});for(let[e,t]of Object.entries(gt))it.addFilter(e,t);for(let[e,t]of Object.entries(yn))it.addGlobal(e,t);var yt=(e,t)=>it.render(e,t),at=nt.escape;var kt=864e5,wt=e=>{let t=new Date(e);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`},wn=()=>{let e=new Date;return e.setHours(0,0,0,0),e.getTime()},re=e=>wt(wn()+e*kt),Te=()=>`${re(0)} ${new Date().toTimeString().slice(0,8)}`,ot=(e,t)=>Math.round((new Date(t)-new Date(e))/kt),lt="전시관에서는 막아 둔 화면입니다",N=null,Je=()=>N=ht(re),xt=e=>N=e,be=e=>N.seq[e]=(N.seq[e]||0)+1,Ve=class extends Error{},ve=e=>{throw new Ve(e)},Ee=e=>N.lines.filter(t=>t.header_id===e).sort((t,n)=>t.position-n.position),we=e=>N.stockLines.filter(t=>t.order_line_id===e).reduce((t,n)=>t+n.qty,0),Ge=e=>N.vendors.find(t=>t.name===e);function xn(e,t){let n=t.reduce((d,a)=>d+(a.qty||0),0),s=t.reduce((d,a)=>d+we(a.id),0);return n>0&&s>=n?"received":s>0?"partial":e.sent_at?"ordered":e.drafted?"ready":e.status==="승인완료"?"approved":"awaiting"}function Et(e){let t=Ee(e.id),n=t.reduce((o,p)=>o+p.amount,0),s=t.reduce((o,p)=>o+p.vat_amount,0),d=[...new Set(t.map(o=>o.vendor_name).filter(Boolean))],a=Ge(d[0]);return{...e,line_count:t.length,total_amount:n,vat_total:s,grand_total:e.vat_mode==="inclusive"?n:n+s,ordered_qty:t.reduce((o,p)=>o+p.qty,0),inbound_qty:t.reduce((o,p)=>o+we(p.id),0),vendors:d.join(","),first_vendor:d[0]||"",first_item:t[0]?.item_name||"",first_spec:t[0]?.spec||"",items_concat:t.map(o=>o.item_name).join(","),has_purchase:0,effective_status:xn(e,t),first_vendor_code:a?"S-"+String(a.id).padStart(4,"0"):"",first_vendor_category:a?.category||""}}var Ne=()=>N.orders.map(Et).sort((e,t)=>t.order_date.localeCompare(e.order_date)||t.id-e.id);function En(e){let t=`BF-${e.replace(/-/g,"/")}-`,n=Math.max(0,...N.orders.filter(s=>s.doc_no.startsWith(t)).map(s=>Number(s.doc_no.slice(t.length))||0))+1;return t+String(n).padStart(2,"0")}function Ot(e,t){t.length||ve("품목 줄이 하나도 없습니다");let n=e.order_date||re(0),s=N.projects.find(a=>a.code===e.project_code),d={id:be("order"),doc_no:e.doc_no||En(n),order_date:n,project_code:e.project_code||"",project_name:e.project_name||s?.name||"",manager_name:e.manager_name||ye.manager_name,due_date:e.due_date||null,location:e.location||"",issuer:e.issuer||"울림음향",note:e.note||"",status:"승인대기",vat_mode:e.vat_mode||"exclusive",sent_at:null,sent_to:null,sent_cc:null,created_at:Te(),printed_at:null,printed_by:null,revision_count:0,drafted:0,drafted_at:null,drafted_by:null,quoted_at:null,quoted_by:null,approval_step:0};return N.orders.push(d),St(d,t),Ie(d.id,"order.created","발주서 작성"),d}function St(e,t){N.lines=N.lines.filter(n=>n.header_id!==e.id||!1),t.forEach((n,s)=>{let d=Math.round(n.qty*n.unit_price),a=e.vat_mode==="inclusive"?d-Math.round(d/1.1):Math.round(d*.1),o=N.items.find(p=>p.name===n.item_name);n.vendor_name&&!Ge(n.vendor_name)&&N.vendors.push({id:be("vendor"),name:n.vendor_name,business_no:"",phone:"",fax:"",email:"",contact_person:"",category:"",address:"",note:"발주서에서 자동 등록",payment_terms_days:null,payment_terms_label:"",created_at:re(0)}),N.lines.push({id:n.id||be("line"),header_id:e.id,vendor_name:n.vendor_name||"",item_name:n.item_name,model:n.model||o?.model||"",spec:n.spec||"",qty:n.qty,unit_price:n.unit_price,amount:d,vat_amount:a,note:n.note||"",position:s,item_id:o?.id||null,vendor_id:Ge(n.vendor_name)?.id||null})})}var Ie=(e,t,n)=>N.events.push({id:be("event"),kind:"order",ref_id:e,occurred_at:Te(),event_kind:t,summary:n,actor:ye.name}),He=()=>N.projects.map(e=>({code:e.code,name:e.name}));function Tt(){let e={},t={};for(let n of N.items)e[n.name]={model:n.model,spec:n.spec,unit_price:n.unit_price},t[n.name]=[n.model,n.spec].filter(Boolean).join(" · ");return{today:re(0),projects:He(),suggest:{manager:["김성진","박하늘"],vendor:N.vendors.map(n=>n.name),item:N.items.map(n=>n.name),location:["울림음향 파주 창고","현장 직송"],warehouse:["파주 창고"],item_specs:t,item_details:e},issuers:[{id:1,code:"ULM",name:"울림음향",business_no:"",ceo:"",phone:""}],vendor_payment_terms:Object.fromEntries(N.vendors.filter(n=>n.payment_terms_label).map(n=>[n.name,{days:n.payment_terms_days,label:n.payment_terms_label}]))}}var On=/^(배송비|운송비|택배비|할인|잔금|선급|계약금)/;function Sn(e){let t=Ee(e.id),n=t.map(S=>({id:S.id,header_id:S.header_id,item_name:S.item_name,spec:S.spec,qty:S.qty,amount:S.amount,inbound:we(S.id)})),s=n.filter(S=>S.qty>0&&!On.test(S.item_name)).map(S=>({...S,remaining:S.qty-S.inbound})),d=N.events.filter(S=>S.ref_id===e.id).sort((S,k)=>S.occurred_at.localeCompare(k.occurred_at)),a=[...d].reverse().find(S=>S.event_kind==="arrival.confirmed"),o=e.effective_status==="received",p=n.some(S=>S.inbound>0),x=d.length?d[d.length-1].occurred_at.slice(0,10):e.order_date,A=Ge(e.first_vendor),P=e.due_date||re(ot(re(0),e.order_date)+(A?.payment_terms_days,7));return{id:e.id,doc_no:e.doc_no,date:e.order_date,due:e.due_date,project:e.project_name||"(사업 없음)",vendors:e.vendors.split(",").filter(Boolean).join(", "),item:t.length===1?`${t[0].item_name} × ${t[0].qty}`:`${t[0]?.item_name||""} 외 ${t.length-1}건`,lines:n,receipt_lines:s,amount:e.total_amount,stages:[["발주","done"],["구매서",""],["입고",o||a?"done":p?"partial":""],["정산",""],["계산서",""]],received:o,late:!o&&!!e.due_date&&e.due_date<re(0),overdue:!o&&!!e.due_date&&e.due_date<re(0),arrived:a?a.occurred_at.slice(0,10):null,checked:null,tasks:[],events:d.map(S=>({...S,task_no:null,label:S.summary})),quiet:ot(x,re(0)),eta:P,eta_src:e.due_date?"납기":"평소 걸린 날",buy_ids:[]}}function Tn(e,t,n){let s=re(-n),d=Ne().filter(r=>r.order_date>=s).map(Sn);t&&(d=d.filter(r=>[r.doc_no,r.project,r.vendors,r.item].some(i=>(i||"").includes(t))));let a=re(7),o=d.filter(r=>!r.received),p={late:o.filter(r=>r.due&&r.due<re(0)),soon:o.filter(r=>r.due&&r.due>=re(0)&&r.due<=a),quiet:o.filter(r=>r.quiet>=30)},x=new Set([...p.late,...p.soon,...p.quiet].map(r=>r.id)),A={todo:x.size,open:o.length,late:p.late.length,all:d.length},P=e==="all"?d:e==="open"?o:e==="late"?p.late:d.filter(r=>x.has(r.id)),S=new Map;for(let r of P)S.has(r.project)||S.set(r.project,[]),S.get(r.project).push(r);let k=[...S.entries()].sort((r,i)=>i[1].filter(c=>c.late).length-r[1].filter(c=>c.late).length||i[1][0].date.localeCompare(r[1][0].date)),T={};for(let[r,i]of S){let c=d.filter(l=>l.project===r),g=c.filter(l=>!l.received),v=g.sort((l,u)=>(u.eta||"").localeCompare(l.eta||""))[0]||null,b={};for(let l of["조립","출고","설치"]){let u=N.milestones.find(m=>m.project===r&&m.kind===l);b[l]={planned:u?.planned||null,done:u?.done||null}}T[r]={open:g.length,eta:v?.eta||null,by:v,orders:c,tasks:[],ms:b}}return{groups:k,counts:A,todo:p,plans:T,milestone_kinds:["조립","출고","설치"],today:re(0),receipt_token:"demo"+Date.now()}}var Ln=(e,t)=>N.lines.filter(s=>s.item_name===t&&N.orders.find(d=>d.id===s.header_id)?.project_code===e);function An(e){let t=N.planOrder.filter(k=>k.plan_id===e.id).map(k=>{let T=N.orders.find(i=>i.id===k.order_id);if(!T)return null;let r=Ee(T.id).filter(i=>i.item_name===k.line_key).map(i=>({header_id:T.id,item_name:i.item_name,spec:i.spec,qty:i.qty,unit_price:i.unit_price,vendor_name:i.vendor_name,inbound:we(i.id)}));return{order_id:T.id,doc_no:T.doc_no,date:T.order_date,line_key:k.line_key,lines:r,vendor:r[0]?.vendor_name||"",arrived:r.length>0&&r.every(i=>i.inbound>=i.qty)}}).filter(Boolean),n=t.reduce((k,T)=>k+T.lines.reduce((r,i)=>r+i.qty,0),0),s=t.reduce((k,T)=>k+T.lines.reduce((r,i)=>r+i.inbound,0),0),d=e.status;t.length&&(d=e.status==="입고"||n>0&&s>=n||t.every(k=>k.arrived)?"입고":"발주");let a=Ln(e.project_code,e.item_name),o=a.reduce((k,T)=>k+T.qty,0),p=a.length?{qty:o,short:Math.max(0,(e.qty||0)-o),last:N.orders.find(k=>k.id===a[a.length-1].header_id)?.order_date,vendor:a[a.length-1].vendor_name}:null,x=t.length&&n<(e.qty||0)?(e.qty||0)-n:0,A=N.lines.filter(k=>k.item_name===e.item_name),P=[...new Set(A.map(k=>k.vendor_name))].map(k=>{let T=A.filter(i=>i.vendor_name===k),r=T.sort((i,c)=>c.header_id-i.header_id)[0];return{vendor:k,count:T.length,date:N.orders.find(i=>i.id===r.header_id)?.order_date,price:r.unit_price,spec:r.spec}}),S=t.length?[]:a.map(k=>{let T=N.orders.find(r=>r.id===k.header_id);return{order_id:T.id,doc_no:T.doc_no,order_date:T.order_date,project_code:T.project_code,item_name:k.item_name,spec:k.spec,qty:k.qty,vendor_name:k.vendor_name,score:1}});return{...e,links:t,state:d,linked_qty:t.length?n:null,short:x,linked:t.length>0,received:s,order_cands:S,cands:P,ordered:p,files:[]}}var ze=e=>N.plan.filter(t=>t.project_code===e).sort((t,n)=>t.position-n.position).map(An);function jn(e){let t=N.projects.find(d=>d.code===e),n=ze(e).map(d=>({l:d,short:d.linked?Math.min(d.short,d.ordered?d.ordered.short:d.qty):d.ordered?d.ordered.short:d.qty})).filter(({l:d,short:a})=>d.status==="확정"&&d.vendor_name&&a>0);if(!n.length)return"만들 줄 없음 (견적 '확정' + 거래처 + 남은 수량 필요)";let s=new Map;for(let d of n)s.has(d.l.vendor_name)||s.set(d.l.vendor_name,[]),s.get(d.l.vendor_name).push(d);for(let[d,a]of s){let o=x=>N.items.find(A=>A.name===x),p=Ot({project_code:e,project_name:t.name,manager_name:ye.manager_name,note:"발주계획에서 만듦"},a.map(({l:x,short:A})=>({vendor_name:d,item_name:x.item_name,model:o(x.item_name)?.model,spec:x.spec,qty:A,unit_price:x.quote_price||0})));a.forEach(({l:x})=>N.planOrder.push({plan_id:x.id,order_id:p.id,line_key:x.item_name,linked_at:Te(),linked_by:ye.username}))}return`발주서 ${s.size}건 만듦 (결재대기): ${[...s.keys()].join(", ")}`}var Lt=[],J=(e,t,n)=>Lt.push({method:e,re:new RegExp("^"+t.replace(/\{(\w+)\}/g,(s,d)=>`(?<${d}>${/id$/.test(d)?"\\d+":"[^/]+"})`)+"$"),fn:n}),he=(e,t)=>({html:[e,t]}),ct=(e,t)=>t+(e.embed?(t.includes("?")?"&":"?")+"embed=1":""),We=(e,t)=>{let n=String(e??"").replace(/,/g,"").trim();if(n==="")return 0;let s=Number(n);return isFinite(s)||ve(`${t}: 숫자가 아님 '${e}'`),s};J("GET","/",e=>{let t=e.q.status||"all";t={active:"awaiting",done:"approved"}[t]||t,["all","awaiting","approved","ready","ordered","partial","received"].includes(t)||(t="all");let n=Ne(),s={all:n.length};for(let o of["awaiting","approved","ready","ordered","partial","received"])s[o]=n.filter(p=>p.effective_status===o).length;s.active=s.awaiting,s.done=s.approved;let d=t==="all"?n:n.filter(o=>o.effective_status===t),a=o=>[...new Set(o.filter(Boolean))].sort();return he("orders_list.html",{orders:d,orders_total:d.length,status:t,counts:s,filter_choices:{vendors:a(N.lines.map(o=>o.vendor_name)),projects:He().map(o=>({project_code:o.code,project_name:o.name})),managers:a(N.orders.map(o=>o.manager_name)),item_names:a(N.lines.map(o=>o.item_name))}})});var At=e=>{let t=N.orders.find(n=>n.id===Number(e));return t?{header:t,lines:Ee(t.id)}:null};J("GET","/orders/new",e=>he("order_form.html",{order:null,embed:e.embed,...Tt()}));J("GET","/orders/{id}",e=>{let t=At(e.p.id);if(!t)return{redirect:"/"};let n={},s=0,d=0;for(let A of t.lines){let P=we(A.id);s+=A.qty,d+=P,n[A.id]={ordered:A.qty,inbound:P,remaining:A.qty-P,fully_received:P>=A.qty}}let a=t.header,o=s?Math.round(d/s*100):0,p=N.events.filter(A=>A.ref_id===a.id).sort((A,P)=>P.occurred_at.localeCompare(A.occurred_at)),x={received_pct:o,total_ordered:s,total_inbound:d,steps:[{key:"quoted",label:"견적",done:!!a.quoted_at,at:a.quoted_at,manual:!0},{key:"approved",label:"결재",done:a.status==="승인완료",at:null,manual:!1},{key:"ordered",label:"발주",done:!!a.sent_at,at:a.sent_at,manual:!1},{key:"received",label:"입고",done:o>=100,at:null,manual:!1,partial:o>0&&o<100,pct:o},{key:"used",label:"출고",done:!1,at:null,manual:!1},{key:"paid",label:"정산",done:!1,at:null,manual:!1},{key:"tax",label:"계산서",done:!1,at:null,manual:!1,bonus:!0}]};return he("order_detail.html",{order:t,embed:e.embed,inbound_summary:n,process:x,events:p})});J("GET","/orders/{id}/edit",e=>{let t=At(e.p.id);return t?he("order_form.html",{order:t,embed:e.embed,...Tt()}):{redirect:"/"}});function jt(e){let t=Object.fromEntries(["doc_no","order_date","project_code","project_name","manager_name","due_date","location","issuer","vat_mode","note"].map(a=>[a,(e.get(a)||"").trim()]));t.order_date&&!/^\d{4}-\d{2}-\d{2}$/.test(t.order_date)&&ve(`발주일자 형식 오류 '${t.order_date}' (YYYY-MM-DD)`),t.project_code&&!t.project_name&&(t.project_name=N.projects.find(a=>a.code===t.project_code)?.name||"");let n=a=>e.getAll(a).length?e.getAll(a):e.getAll(a+"[]"),d=n("line_item").map((a,o)=>({item_name:(a||"").trim(),vendor_name:(n("line_vendor")[o]||"").trim(),model:n("line_model")[o]||"",spec:n("line_spec")[o]||"",qty:We(n("line_qty")[o],"수량"),unit_price:We(n("line_unit_price")[o],"단가"),note:n("line_note")[o]||""})).filter(a=>a.item_name);return{header:t,lines:d}}J("POST","/orders",e=>{let{header:t,lines:n}=jt(e.form);return n.length?(Ot(t,n),{redirect:ct(e,"/")}):{status:400,raw:"<h1>저장 실패</h1><p>품목 줄이 하나도 없습니다. 품명을 적은 줄이 있어야 저장됩니다.</p>"}});J("POST","/orders/{id}",e=>{let t=N.orders.find(a=>a.id===Number(e.p.id));if(!t)return{redirect:"/"};let{header:n,lines:s}=jt(e.form);if(!s.length)return{status:400,raw:"<h1>저장 실패</h1><p>품목 줄이 하나도 없습니다.</p>"};let d=Ee(t.id);return Object.assign(t,Object.fromEntries(Object.entries(n).filter(([a,o])=>a!=="doc_no"||o)),{revision_count:t.revision_count+1}),St(t,s.map(a=>({...a,id:d.find(o=>o.item_name===a.item_name&&o.spec===a.spec)?.id}))),Ie(t.id,"order.updated","발주서 수정"),{redirect:ct(e,`/orders/${t.id}`)}});J("POST","/orders/{id}/delete",e=>{let t=Number(e.p.id);return N.orders=N.orders.filter(n=>n.id!==t),N.lines=N.lines.filter(n=>n.header_id!==t),N.planOrder=N.planOrder.filter(n=>n.order_id!==t),{redirect:"/"}});J("POST","/orders/bulk-approve",e=>{let t=String(e.form.get("ids")||"").split(",").map(Number).filter(Boolean),n=N.orders.filter(s=>t.includes(s.id));if(e.form.get("undo")==="1"){let s=n.filter(d=>(d.status==="승인완료"||d.approval_step>0)&&!d.sent_at);return s.forEach(d=>{d.status="승인대기",d.approval_step=0}),{json:{ok:!0,changed:s.length,asked:t.length}}}return n.forEach(s=>{s.status!=="승인완료"&&(s.status="승인완료",Ie(s.id,"order.approved","결재 완료"))}),{redirect:"/"}});J("POST","/orders/{id}/status",e=>{let t=N.orders.find(n=>n.id===Number(e.p.id));return t?(t.status=e.form.get("status")||t.status,t.status==="승인완료"&&Ie(t.id,"order.approved","결재 완료"),{status:204,text:""}):{status:404,text:""}});J("POST","/orders/{id}/quoted/toggle",e=>{let t=N.orders.find(n=>n.id===Number(e.p.id));return t?(t.quoted_at=t.quoted_at?null:Te(),t.quoted_by=t.quoted_at?ye.name:null,{text:t.quoted_at?"1":"0"}):{status:404,text:""}});var Nt=(e,t)=>{e.drafted=t,e.drafted_at=t?Te():null,e.drafted_by=t?ye.name:null};J("POST","/orders/{id}/drafted/toggle",e=>{let t=N.orders.find(s=>s.id===Number(e.p.id));if(!t)return{status:404,json:{error:"없음"}};Nt(t,t.drafted?0:1);let n=Et(t).effective_status;return{json:{drafted:t.drafted,effective_status:n,effective_label:st[n]}}});J("POST","/orders/bulk-drafted",e=>{let t=String(e.form.get("ids")||"").split(",").map(Number);return N.orders.filter(n=>t.includes(n.id)).forEach(n=>Nt(n,e.form.get("drafted")==="1"?1:0)),{redirect:"/"}});J("POST","/api/orders/{id}/field",e=>{let t=N.orders.find(s=>s.id===Number(e.p.id)),n=e.form.get("field");return!t||!["due_date","manager_name","note"].includes(n)?{status:400,json:{ok:!1,error:"unsupported field"}}:(t[n]=e.form.get("value")||null,{json:{ok:!0}})});J("GET","/api/last-price",e=>{let t=N.lines.filter(n=>n.item_name===e.q.item&&(!e.q.vendor||n.vendor_name===e.q.vendor)).sort((n,s)=>s.header_id-n.header_id);return t.length?{json:{found:!0,price:t[0].unit_price,date:N.orders.find(n=>n.id===t[0].header_id)?.order_date,source:"order"}}:{json:{found:!1}}});J("GET","/api/price-history",e=>({json:{item:e.q.item,spec:e.q.spec||"",rows:N.lines.filter(t=>t.item_name===e.q.item).sort((t,n)=>n.header_id-t.header_id).slice(0,12).map(t=>({src:"발주",d:N.orders.find(n=>n.id===t.header_id)?.order_date,vendor_name:t.vendor_name,unit_price:t.unit_price}))}}));J("POST","/api/orders/read-doc",()=>({status:400,json:{error:"전시관에서는 견적서 읽기를 막아 두었습니다"}}));J("GET","/flow",e=>{let t=["todo","open","late","all"].includes(e.q.show)?e.q.show:"todo",n=Math.min(365,Math.max(7,Number(e.q.days)||365)),s=new URLSearchParams(e.q).toString();return he("flow_board.html",{show:t,q:e.q.q||"",days:n,stages:["발주","구매서","입고","정산","계산서"],back:"/flow"+(s?"?"+s:""),...Tn(t,e.q.q||"",n)})});J("POST","/flow/orders/{id}/arrival",e=>{let t=e.form,n=N.orders.find(o=>o.id===Number(e.p.id)),s=String(t.get("back")||"").startsWith("/flow")?t.get("back"):"/flow";n||ve("발주서가 없습니다");let d=t.get("state"),a=t.get("date")||re(0);if(["yes","no","undo","part"].includes(d)||ve("알 수 없는 입고 상태"),a>re(0)&&ve("입고일은 오늘 이후로 지정할 수 없습니다"),d==="part"){let o=t.get("request_id")||"",p=`${n.id}|${t.get("line_id")}|${t.get("qty")}|${a}`;if(o&&N.receipts[o])return N.receipts[o]!==p&&ve("같은 입고 요청의 내용이 달라졌습니다. 화면을 새로 고친 뒤 다시 하세요"),{redirect:s};let x=We(t.get("qty"),"수량");x<=0&&ve("수량은 0보다 커야 함");let A=Ee(n.id).find(S=>S.id===Number(t.get("line_id")));A||ve("이 발주서의 물건 품목을 골라 주세요");let P=A.qty-we(A.id);x>P&&ve(`받을 잔량 ${P}보다 많은 수량입니다`),Ke(N,be,n,A.id,x,a),o&&(N.receipts[o]=p)}else if(d==="yes")for(let o of Ee(n.id)){let p=o.qty-we(o.id);p>0&&Ke(N,be,n,o.id,p,a)}else Ie(n.id,d==="no"?"arrival.pending":"arrival.cancelled",d==="no"?"아직 안 옴":"입고 확인 취소");return{redirect:s}});J("POST","/flow/milestone",e=>{let t=e.form.get("project");for(let n of["조립","출고","설치"]){let s=e.form.get(`${n}_planned`)||null,d=e.form.get(`${n}_done`)||null;for(let o of[s,d])o&&!/^\d{4}-\d{2}-\d{2}$/.test(o)&&ve("날짜 형식이 맞지 않음");let a=N.milestones.find(o=>o.project===t&&o.kind===n);a?Object.assign(a,{planned:s,done:d}):(s||d)&&N.milestones.push({project:t,kind:n,planned:s,done:d})}return{redirect:String(e.form.get("back")||"/flow")}});J("GET","/dashboard",()=>{let e=Ne(),t=re(0),n=e.filter(p=>!["received"].includes(p.effective_status)),s=p=>{let A=Ee(p.id).filter(P=>we(P.id)<P.qty);return{id:p.id,doc_no:p.doc_no,order_date:p.order_date,project_name:p.project_name,manager_name:p.manager_name,due_date:p.due_date,status:p.status,remaining_lines:A.length,remaining_qty:A.reduce((P,S)=>P+S.qty-we(S.id),0),first_item:p.first_item,days_left:p.due_date?ot(t,p.due_date):null}},d=[];for(let p=5;p>=0;p--){let x=new Date;x.setDate(1),x.setMonth(x.getMonth()-p);let A=wt(x).slice(0,7);d.push({label:`${x.getMonth()+1}월`,ym:A,total:e.filter(P=>P.order_date.startsWith(A)).reduce((P,S)=>P+S.total_amount,0),is_current:p===0})}let a={};for(let p of N.lines)a[p.vendor_name]=(a[p.vendor_name]||0)+p.amount;let o=Object.values(a).reduce((p,x)=>p+x,0)||1;return he("dashboard.html",{today:t,overdue:n.filter(p=>p.due_date&&p.due_date<t).map(s),upcoming:n.filter(p=>p.due_date&&p.due_date>=t&&p.due_date<=re(14)).map(s),no_due:n.filter(p=>!p.due_date).map(s),unsent:e.filter(p=>["approved","ready"].includes(p.effective_status)).map(s),chart:d,chart_max:Math.max(1,...d.map(p=>p.total)),low_stock:[],top_vendors:Object.entries(a).sort((p,x)=>x[1]-p[1]).slice(0,5).map(([p,x])=>({vendor:p,total:x,share:Math.round(x/o*1e3)/10})),turnover:[],pending_approvals:e.filter(p=>p.status==="승인대기").slice(0,10),pending_inbound_purchases:[],upcoming_settlements:[],missing_drafts:[],price_drifts:[],flow:d.map(p=>({ym:p.ym,order_total:p.total,settle_total:0})),flow_max:Math.max(1,...d.map(p=>p.total))})});function Nn(e){let t=Ne().filter(n=>n.project_code===e.code);return{...e,used_count:t.length,last_used:t[0]?.order_date||null,order_count:t.length,line_count:t.reduce((n,s)=>n+s.line_count,0),done_count:t.filter(n=>n.effective_status==="received").length,spent_amount:t.reduce((n,s)=>n+s.total_amount,0),last_order_date:t[0]?.order_date||null}}J("GET","/projects",()=>{let e=N.projects.map(Nn),t=e.filter(s=>s.status==="진행"),n=t.filter(s=>s.budget);return he("projects_list.html",{projects:e,today:re(0),managers:["김성진"],stats:{active:t.length,total_spent:e.reduce((s,d)=>s+d.spent_amount,0),avg_budget_pct:n.length?Math.round(n.reduce((s,d)=>s+d.spent_amount/d.budget*100,0)/n.length):0,soon_due:t.filter(s=>s.end_date&&s.end_date<=re(30)).length}})});J("GET","/projects/{code}",e=>{let t=N.projects.find(o=>o.code===e.p.code);if(!t)return{status:404,html:["error.html",{code:404,title:"사업 없음",message:"그런 사업이 없습니다."}]};let n=ze(t.code),s={입고:"입고",발주:"발주"},d=n.map(o=>({state:o.state,linked_qty:o.linked_qty,short:o.short,linked:o.linked,received:o.received,name:o.item_name,spec:o.spec,gu:o.gu,need:o.qty,unit:o.unit,vendor:o.vendor_name,docs:o.links.map(p=>({id:p.order_id,doc_no:p.doc_no})),members:[],receipts:[],remaining:Math.max(0,(o.qty||0)-o.received),label:s[o.state]||(o.state==="재고 사용"?"재고 사용":o.received>0&&o.received<(o.qty||0)?"부분입고":"미정")})),a=Ne().filter(o=>o.project_code===t.code).map(o=>({...o,many_items:o.line_count>1,receipts:N.stock.filter(p=>p.note.includes(o.doc_no)).map(p=>{let x=N.stockLines.find(A=>A.header_id===p.id);return{item:x.item_name,date:p.move_date,qty:x.qty}})}));return he("project_view.html",{project:t,rows:d,orders:a,purchases:[],done:d.filter(o=>o.state==="입고").length,going:d.filter(o=>o.state==="발주").length,left:d.filter(o=>!["입고","발주","재고 사용"].includes(o.state)).length})});var Pt=["","미발주","확인 필요","견적요청","견적받음","결재 대기","확정","구두발주","재고 사용","발주","입고"];J("GET","/plans",e=>{let t=N.projects.filter(s=>N.plan.some(d=>d.project_code===s.code)).map(s=>{let d=ze(s.code),a=o=>d.filter(o).length;return{code:s.code,name:s.name,client:s.client_name,total:d.length,done:a(o=>o.state==="입고"),arrive:a(o=>o.state==="입고"),doing:a(o=>o.state==="발주"),decide:a(o=>!["발주","입고","재고 사용"].includes(o.state)),updated_at:d.reduce((o,p)=>p.updated_at>o?p.updated_at:o,""),finished:d.every(o=>["입고","재고 사용"].includes(o.state))}}),n=e.q.done==="1";return he("plans_list.html",{rows:n?t:t.filter(s=>!s.finished),projects:He(),hidden_done:t.filter(s=>s.finished).length,show_done:n})});J("GET","/plans/{code}",e=>{let t=N.projects.find(n=>n.code===e.p.code);return t?he("plan_detail.html",{project:t,lines:ze(t.code),folder:"",folder_saved:!0,files:[],photo_count:0,projects:He(),z_folders:[],statuses:Pt,msg:e.q.msg||"",item_hints:N.items.map(n=>n.name)}):{status:404,html:["error.html",{code:404,title:"사업 없음",message:"그런 사업이 없습니다."}]}});J("POST","/plans/{code}/orders",e=>({redirect:`/plans/${e.p.code}?msg=${encodeURIComponent(jn(e.p.code))}`}));J("POST","/plans/{code}/line",e=>{let t=(e.form.get("item_name")||"").trim(),n=String(e.form.get("qty")||"").replace(/,/g,"");if(!t||n&&!isFinite(Number(n)))return{redirect:`/plans/${e.p.code}?add=1&msg=${encodeURIComponent("품명은 꼭, 수량은 숫자로 적어 주세요")}`};let s=N.items.find(d=>d.name===t);return N.plan.push({id:be("plan"),project_code:e.p.code,item_name:t,spec:e.form.get("spec")||s?.spec||"",qty:n?Number(n):null,unit:e.form.get("unit")||s?.unit||"",vendor_name:"",status:e.form.get("status")||"미발주",quote_price:null,note:"",source:"직접",position:N.plan.length,created_at:re(0),updated_at:re(0),gu:"",per:null}),{redirect:`/plans/${e.p.code}?add=1`}});J("POST","/plans/{code}/paste",e=>{for(let t of String(e.form.get("text")||"").split(/\r?\n/).map(n=>n.split("	")).filter(n=>(n[0]||"").trim())){let[n,s,d,a]=t.map(o=>(o||"").trim());N.plan.push({id:be("plan"),project_code:e.p.code,item_name:n,spec:s||"",qty:d&&Number(d.replace(/,/g,""))||null,unit:a||"",vendor_name:"",status:"확인 필요",quote_price:null,note:"",source:e.form.get("source")||"직접",position:N.plan.length,created_at:re(0),updated_at:re(0),gu:"",per:null})}return{redirect:`/plans/${e.p.code}`}});J("POST","/plans/{code}/copy",e=>{let t=String(e.form.get("src")||"").split(" ")[0],n=N.plan.filter(s=>s.project_code===t);return n.length?(n.forEach(s=>N.plan.push({...s,id:be("plan"),project_code:e.p.code,status:"미발주",position:N.plan.length,created_at:re(0),updated_at:re(0)})),{redirect:`/plans/${e.p.code}?msg=${encodeURIComponent(`${n.length}줄 복사함`)}`}):{redirect:`/plans/${e.p.code}?msg=${encodeURIComponent("복사할 품목이 없습니다: "+t)}`}});var Pn=["item_name","spec","qty","unit","vendor_name","status","quote_price","note","gu","per"];J("POST","/plans/lines/{id}",e=>{let t=N.plan.find(s=>s.id===Number(e.p.id));if(!t)return{status:404,json:{ok:!1,error:"줄 없음"}};let n=Object.keys(e.json||{}).filter(s=>Pn.includes(s));if(!n.length)return{status:400,json:{ok:!1,error:"고칠 칸이 없습니다"}};for(let s of n){let d=e.json[s];if(s==="status"&&!Pt.includes(d))return{status:400,json:{ok:!1,error:"없는 상태: "+d}};["qty","quote_price","per"].includes(s)&&(d=String(d??"").replace(/,/g,"").trim()===""?null:Number(String(d).replace(/,/g,""))),t[s]=d}return t.updated_at=re(0),{json:{ok:!0}}});J("POST","/plans/lines/{id}/link",e=>(N.planOrder.push({plan_id:Number(e.p.id),order_id:Number(e.json.order_id),line_key:e.json.item,linked_at:Te(),linked_by:ye.username}),{json:{ok:!0}}));J("POST","/plans/lines/{id}/unlink",e=>(N.planOrder=N.planOrder.filter(t=>!(t.plan_id===Number(e.p.id)&&t.order_id===Number(e.json.order_id))),{json:{ok:!0}}));J("POST","/plans/lines/{id}/delete",e=>(N.plan=N.plan.filter(t=>t.id!==Number(e.p.id)),N.planOrder=N.planOrder.filter(t=>t.plan_id!==Number(e.p.id)),{json:{ok:!0}}));var Cn=e=>{let t=N.lines.filter(a=>a.vendor_name===e.name),n=re(0).slice(0,7),s=N.orders.filter(a=>t.some(o=>o.header_id===a.id)),d=s.filter(a=>a.order_date.startsWith(n));return{...e,month_count:d.length,month_amount:t.filter(a=>d.some(o=>o.id===a.header_id)).reduce((a,o)=>a+o.amount,0),last_order_date:s.map(a=>a.order_date).sort().pop()||null,on_time_rate:s.length?90:null,fail_rate:0,price_change_pct:0}};J("GET","/vendors",e=>he("vendors_list.html",{vendors:N.vendors.map(Cn),embed:e.embed}));J("GET","/vendors/new",e=>he("vendor_form.html",{vendor:null,embed:e.embed}));J("GET","/vendors/{id}/edit",e=>he("vendor_form.html",{vendor:N.vendors.find(t=>t.id===Number(e.p.id))||null,embed:e.embed}));var Rn=["name","business_no","phone","fax","email","contact_person","address","note","category","payment_terms_days","payment_terms_label"],Ct=(e,t)=>{let n=Object.fromEntries(Rn.map(s=>[s,(e.form.get(s)||"").trim()]));return n.name||ve("거래처 이름을 적어 주세요"),N.vendors.some(s=>s.name===n.name&&s!==t)?{status:400,raw:"<p>같은 이름의 거래처가 이미 있습니다.</p>"}:(n.payment_terms_days=n.payment_terms_days?Number(n.payment_terms_days):null,t?Object.assign(t,n):N.vendors.push({id:be("vendor"),...n,created_at:re(0)}),{redirect:t?ct(e,"/vendors"):"/vendors"})};J("POST","/vendors",e=>Ct(e,null));J("POST","/vendors/{id}",e=>Ct(e,N.vendors.find(t=>t.id===Number(e.p.id))));J("POST","/vendors/{id}/delete",e=>{let t=N.vendors.find(s=>s.id===Number(e.p.id)),n=t?N.lines.filter(s=>s.vendor_name===t.name).length:0;return n?{status:400,raw:`<p>이 거래처는 발주서 줄에 <b>${n}건</b> 쓰이고 있어 삭제할 수 없습니다.</p>`}:(N.vendors=N.vendors.filter(s=>s!==t),{redirect:"/vendors"})});var qn=e=>{let t=N.lines.filter(a=>a.item_name===e.name).sort((a,o)=>o.header_id-a.header_id),n=N.stockLines.filter(a=>a.item_name===e.name).reduce((a,o)=>a+o.qty,0),s=t[0]?.unit_price??null,d=t[1]?.unit_price??null;return{...e,balance:n,recent_price:s,prev_price:d,order_doc_count:new Set(t.map(a=>a.header_id)).size,purchase_doc_count:0,price_delta_pct:s&&d?Math.round((s-d)/d*1e3)/10:null}};J("GET","/items",e=>{let t=e.q.category||null,n=N.items.map(qn),s=t?n.filter(a=>a.category===t):n,d=[...new Set(N.items.map(a=>a.category))].sort();return he("items_list.html",{items:s,items_total:s.length,current_category:t,categories:[{category:null,label:"전체",n:n.length},...d.map(a=>({category:a,label:a,n:n.filter(o=>o.category===a).length}))],stats:{total:n.length,categories:d.length,asset_value:n.reduce((a,o)=>a+o.balance*(o.unit_price||0),0),new_count:0,eol_count:n.filter(a=>a.status==="단종").length}})});var Rt=(e,t)=>he("item_form.html",{item:t,embed:e.embed,vendors:N.vendors,categories:[...new Set(N.items.map(n=>n.category))].sort()});J("GET","/items/new",e=>Rt(e,null));J("GET","/items/{id}/edit",e=>Rt(e,N.items.find(t=>t.id===Number(e.p.id))||null));var Fn=["name","model","spec","unit","unit_price","note","category","supplier","status"],qt=(e,t)=>{let n=Object.fromEntries(Fn.map(s=>[s,(e.form.get(s)||"").trim()]));if(n.name||ve("품명을 적어 주세요"),N.items.some(s=>s!==t&&s.name===n.name&&s.spec===n.spec&&s.model===n.model))return{status:400,raw:"<p>같은 이름의 품목이 이미 있습니다.</p>"};if(n.unit_price=n.unit_price?We(n.unit_price,"단가"):0,t)Object.assign(t,n,{updated_at:re(0)});else{let s=be("item");N.items.push({id:s,code:"MT"+String(s).padStart(6,"0"),...n,consumable:0,created_at:re(0),updated_at:re(0)})}return{redirect:"/items"}};J("POST","/items",e=>qt(e,null));J("POST","/items/{id}",e=>qt(e,N.items.find(t=>t.id===Number(e.p.id))));J("POST","/items/{id}/delete",e=>(N.items=N.items.filter(t=>t.id!==Number(e.p.id)),{redirect:"/items"}));J("GET","/api/inbox",()=>{let e=Ne(),t=e.filter(d=>d.effective_status!=="received"&&d.due_date&&d.due_date<re(0)),n=e.filter(d=>d.effective_status==="awaiting"),s=[...t.map(d=>({kind:"late",severity:"danger",label:`납기 지남 · ${d.first_vendor}`,sub:`${d.doc_no} · 납기 ${d.due_date}`,href:"/flow?show=late"})),...n.length?[{kind:"approve",severity:"warning",label:`결재 대기 ${n.length}건`,sub:"발주서 목록 결재대기 탭",href:"/?status=awaiting"}]:[]];return{json:{items:s,count:s.length}}});J("GET","/api/search",e=>{let t=(e.q.q||"").trim();return t?{json:{results:[...N.orders.filter(s=>s.doc_no.includes(t)||s.project_name.includes(t)).slice(0,5).map(s=>({kind:"발주서",label:s.doc_no,sub:s.project_name,href:`/orders/${s.id}`})),...N.vendors.filter(s=>s.name.includes(t)).map(s=>({kind:"거래처",label:s.name,sub:s.category,href:`/vendors/${s.id}/edit`})),...N.items.filter(s=>s.name.includes(t)).map(s=>({kind:"품목",label:s.name,sub:s.spec,href:`/items/${s.id}/edit`})),...N.projects.filter(s=>s.name.includes(t)).map(s=>({kind:"사업",label:s.name,sub:s.code,href:`/projects/${s.code}`}))].slice(0,15)}}:{json:{results:[]}}});var Ft=e=>e.path.replace(/^\/api\/user-settings\//,"");J("GET","/api/user-settings/filter-preset/{scope}",()=>({json:{items:[]}}));J("POST","/api/user-settings/filter-preset/{scope}",()=>({json:{ok:!0,id:1}}));J("DELETE","/api/user-settings/filter-preset/{scope}",()=>({json:{ok:!0}}));J("GET","/api/user-settings/{kind}/{scope}",e=>({json:{value:N.userSettings[Ft(e)]??null}}));J("PUT","/api/user-settings/{kind}/{scope}",e=>(N.userSettings[Ft(e)]=e.json?.value??null,{json:{ok:!0}}));J("GET","/api/comments/order/{id}",e=>({json:{items:N.comments.filter(t=>t.ref===Number(e.p.id))}}));J("POST","/api/comments/order/{id}",e=>(N.comments.push({id:be("comment"),ref:Number(e.p.id),username:ye.name,body:e.form.get("body")||"",created_at:Te()}),{json:{ok:!0}}));J("DELETE","/api/comments/{cid}",e=>(N.comments=N.comments.filter(t=>t.id!==Number(e.p.cid)),{json:{ok:!0}}));J("GET","/api/attachments/order/{id}",()=>({json:{items:[]}}));var Bn=new Set(["POST","PUT","DELETE","PATCH"]);function Bt(e){for(let t of Lt){if(t.method!==e.method)continue;let n=t.re.exec(e.path);if(n)try{return{...t.fn({...e,p:n.groups||{}}),changed:Bn.has(e.method)}}catch(s){if(!(s instanceof Ve))throw s;return e.path.startsWith("/api/")?{status:400,json:{error:s.message}}:{status:400,html:["error.html",{code:400,title:"입력 오류",message:s.message}]}}}return e.path.startsWith("/api/")?{status:503,json:{error:lt}}:{status:200,blocked:!0,html:["error.html",{code:"전시",title:lt,message:"이 전시는 사업 → 발주계획 → 발주서 → 결재 → 입고 → 거래처·품목 흐름만 만져 볼 수 있습니다. 왼쪽 메뉴의 발주서·흐름·사업·발주계획·거래처·품목으로 돌아가세요."}]}}var Pe=self.registration.scope,Le=Pe+"app",In="orders|plans|flow|projects|vendors|items|dashboard|api|inbound|purchases|share|settings|logout|reports|sales|stock-moves|stock|tasks|bom-legacy|bom|locations|issuers|users|audit-log|trash|change-password|purchase-check|month-close|settlement|payment-queue|payables|profit|quote-ref|tax-invoices|delivery-notes",Mt=e=>e.replace(/(["'`(])\/static\//g,`$1${Pe}static/`).replace(new RegExp(`(["'\`])\\/(?=(?:${In})\\b|[?#]|["'\`])`,"g"),`$1${Le}/`),It=`<script>(function(){var B=${JSON.stringify(Pe)},A=${JSON.stringify(Le)};
function fix(u){return typeof u==="string"&&u.charAt(0)==="/"&&u.charAt(1)!=="/"&&u.indexOf(B)!==0&&u.indexOf(new URL(B).pathname)!==0?(u.indexOf("/static/")===0?B+u.slice(1):A+u):u}
window.__bfApp=fix;var f=window.fetch;window.fetch=function(i,o){return f.call(window,typeof i==="string"?fix(i):i,o)};
var xo=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(m,u){arguments[1]=fix(u);return xo.apply(this,arguments)};
var wo=window.open;window.open=function(u){arguments[0]=fix(u);return wo.apply(window,arguments)};})();<\/script>`,Mn=()=>`<script src="${Pe}../shell.js" data-name="바이플로우" data-reset="${Pe}" data-note="데이터는 모두 가짜 · 처음으로 누르면 처음 상태로"><\/script>`,Kn=`<style>.inbox-badge[hidden]{display:none}.shell{min-height:calc(100vh - var(--museum-band))}.side{top:var(--museum-band);height:calc(100vh - var(--museum-band))}
@media (max-width:760px),((pointer:coarse) and (max-height:500px)){.side{height:auto}.side .global-search-popup{top:calc(56px + var(--museum-band))}
.nav-panel:popover-open{top:var(--museum-band);height:calc(100dvh - var(--museum-band))}}</style>`,Dn=()=>new Promise((e,t)=>{let n=indexedDB.open("buyflow-demo",1);n.onupgradeneeded=()=>n.result.createObjectStore("s"),n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)}),Kt=async(e,t)=>{let n=await Dn();return new Promise((s,d)=>{let a=n.transaction("s",e),o=t(a.objectStore("s"));a.oncomplete=()=>s(o&&o.result),a.onerror=()=>d(a.error)})},pt=()=>Kt("readwrite",e=>e.put(N,"state")),Dt=null,Un=()=>Dt||(Dt=Kt("readonly",e=>e.get("state")).then(e=>e?xt(e):(Je(),pt())).catch(()=>Je()));self.addEventListener("install",()=>self.skipWaiting());self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));self.addEventListener("message",e=>{e.data?.type==="reset"&&(Je(),Dt=Promise.resolve(),e.waitUntil(pt().then(()=>e.ports[0]?.postMessage("ok"))))});var $n=e=>{let t={};for(let[n,s]of e)t[n]=s;return Object.defineProperty(t,"toString",{value:()=>e.toString(),enumerable:!1}),t};async function Vn(e){let t=e.headers.get("content-type")||"";if(t.includes("application/json"))return{form:new FormData,json:await e.json().catch(()=>({}))};if(t.includes("form"))return{form:await e.formData(),json:null};let n=await e.text();if(n.trim().startsWith("{"))try{return{form:new FormData,json:JSON.parse(n)}}catch{}return{form:new FormData,json:null}}var dt=(e,t=200)=>new Response(e,{status:t,headers:{"content-type":"text/html; charset=utf-8"}});async function Gn(e,t){await Un();let n=decodeURIComponent(t.pathname.slice(new URL(Le).pathname.length))||"/",s=$n(t.searchParams),d=["1","true"].includes(s.embed),{form:a,json:o}=e.method==="GET"?{form:new FormData,json:null}:await Vn(e),p;try{p=Bt({method:e.method,path:n,q:s,form:a,json:o,embed:d})}catch(k){console.error(k),p={status:500,html:["error.html",{code:500,title:"전시용 서버 오류",message:String(k&&k.message||k)}]}}if(p.changed&&await pt(),p.redirect)return Response.redirect(Le+p.redirect,303);if(p.json!==void 0)return new Response(JSON.stringify(p.json),{status:p.status||200,headers:{"content-type":"application/json"}});if(p.text!==void 0)return new Response(p.status===204?null:p.text,{status:p.status||200,headers:{"content-type":"text/plain; charset=utf-8"}});if(p.raw!==void 0)return dt(It+p.raw,p.status);let[x,A]=p.html,P={url:{path:n},query_params:s,headers:{"user-agent":e.headers.get("user-agent")||""},state:{user:ye}},S;try{S=yt(x,{embed:d,...A,request:P})}catch(k){return console.error(k),dt(`<pre>서식 오류 (${at(x)}): ${at(String(k.message||k))}</pre>`,500)}return S=Mt(S).replace(/<head>/i,`<head>${It}${d?"":Mn()}`),d||(S=S.replace(/<\/head>/i,`${Kn}</head>`)),dt(S,p.status||200)}self.addEventListener("fetch",e=>{let t=new URL(e.request.url);if(t.href===Le||t.href.startsWith(Le+"/")||t.href.startsWith(Le+"?"))return e.respondWith(Gn(e.request,t));t.href.startsWith(Pe+"static/")&&/\.(js|css)$/.test(t.pathname)&&e.respondWith(fetch(e.request).then(async n=>new Response(Mt(await n.text()),{status:n.status,headers:{"content-type":n.headers.get("content-type")||"text/plain"}})))});})();
/*! Bundled license information:

nunjucks/browser/nunjucks.js:
  (*! Browser bundle of nunjucks 3.2.4  *)
*/
