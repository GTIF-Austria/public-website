const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/chunks/main.LU9_tlkw.js","assets/chunks/lit-element.CIht5NN8.js","assets/chunks/when.BR7zwNJC.js","assets/chunks/repeat.9Pq2frlr.js","assets/chunks/directive.CvdRHFdJ.js","assets/chunks/directive-helpers.BMu_cjfm.js","assets/chunks/live.BZd1J1mE.js","assets/chunks/addCommonStyleSheet.B0XXRREc.js","assets/chunks/dispatchElementEvent.BTGmFaSe.js","assets/chunks/unsafe-html.RlppLW26.js","assets/chunks/map.DiiNQ3pp.js","assets/chunks/main.CIv8uiyf.js","assets/chunks/GeoTIFF.BK90rCME.js","assets/chunks/framework.wEIh457k.js","assets/chunks/commonjsHelpers.BosuxZz1.js","assets/chunks/safeCloneValue.qA8hrvIz.js","assets/chunks/index.BUIxO2d3.js","assets/chunks/main.FBoJLwzX.js","assets/chunks/browser.Csajhrk9.js","assets/chunks/toolcool-range-slider.min.BBXDELo7.js","assets/chunks/utils.DR4EIRXZ.js","assets/chunks/index.s51gsZ0M.js","assets/chunks/index.BIJR-IiI.js"])))=>i.map(i=>d[i]);
var pt=Object.defineProperty;var mt=(t,i,e)=>i in t?pt(t,i,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[i]=e;var _=(t,i,e)=>mt(t,typeof i!="symbol"?i+"":i,e);import{aD as G,a1 as H,Y as gt,o as L,c as V,k as O,N as yt,j as bt,t as vt,e as I,b as wt,h as J}from"./framework.wEIh457k.js";import{_ as xt,a_ as kt,aG as _t,Y as Tt,a9 as Ct,aa as Et,a$ as X,b0 as Y,cc as K,bE as St,bD as At,cd as jt,b5 as Lt,b8 as Q,ce as Ot,cf as Dt,cg as Ft}from"./eo-dash.BrApe0HD.js";import $t from"./EodashLayoutSwitcher-BRCqMUyZ.D_sxJy78.js";import{u as Vt}from"./useActivity-COHZMI92.CPV5dKuc.js";import"./main.IJxgzCfm.js";import{f as It,u as Rt,T as Bt,x as D,b as E,i as Pt,a as Ut}from"./lit-element.CIht5NN8.js";import{s as Nt,l as P,h as U,a as zt,b as tt,q as qt,t as Mt,o as Wt,p as Gt,f as Ht}from"./d3-scale.DyqrGUGd.js";import{e as Jt,i as Xt,t as Yt}from"./directive.CvdRHFdJ.js";import"./commonjsHelpers.BosuxZz1.js";import"./main.CIv8uiyf.js";import"./addCommonStyleSheet.B0XXRREc.js";import"./dispatchElementEvent.BTGmFaSe.js";import"./GeoTIFF.BK90rCME.js";import"./safeCloneValue.qA8hrvIz.js";import"./VTooltip-BxedrcSh.DUBCsHHE.js";import"./forwardRefs-bQgX5t2S.diCc5QaP.js";import"./transition-CEsyjk3t.D4ngmNg8.js";import"./dayjs.min.lahZ2SOr.js";import"./when.BR7zwNJC.js";import"./live.BZd1J1mE.js";import"./directive-helpers.BMu_cjfm.js";import"./index.BIJR-IiI.js";import"./map.DiiNQ3pp.js";import"./toolcool-range-slider.min.BBXDELo7.js";/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Kt=t=>(i,e)=>{e!==void 0?e.addInitializer(()=>{customElements.define(t,i)}):customElements.define(t,i)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Zt={attribute:!0,type:String,converter:Rt,reflect:!1,hasChanged:It},Qt=(t=Zt,i,e)=>{const{kind:r,metadata:s}=e;let n=globalThis.litPropertyMetadata.get(s);if(n===void 0&&globalThis.litPropertyMetadata.set(s,n=new Map),r==="setter"&&((t=Object.create(t)).wrapped=!0),n.set(e.name,t),r==="accessor"){const{name:a}=e;return{set(o){const l=i.get.call(this);i.set.call(this,o),this.requestUpdate(a,l,t)},init(o){return o!==void 0&&this.C(a,void 0,t,o),o}}}if(r==="setter"){const{name:a}=e;return function(o){const l=this[a];i.call(this,o),this.requestUpdate(a,l,t)}}throw Error("Unsupported decorator location: "+r)};function g(t){return(i,e)=>typeof e=="object"?Qt(t,i,e):((r,s,n)=>{const a=s.hasOwnProperty(n);return s.constructor.createProperty(n,r),a?Object.getOwnPropertyDescriptor(s,n):void 0})(t,i,e)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const te=(t,i,e)=>(e.configurable=!0,e.enumerable=!0,Reflect.decorate&&typeof i!="object"&&Object.defineProperty(t,i,e),e);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ee(t,i){return(e,r,s)=>{const n=a=>{var o;return((o=a.renderRoot)==null?void 0:o.querySelector(t))??null};return te(e,r,{get(){return n(this)}})}}class ie{constructor(i){this.cle=i}setColorScale(){switch(this.cle.scaleType){case"continuous":this.setContinousColorScale();break;case"log10":this.setLogColorScale();break;case"discrete":this.setDiscreteColorScale();break;case"threshold":this.setThresholdColorScale();break;case"categorical":this.setCategoricalColorScale();break;default:this.invalidScaleType(this.cle.scaleType)}}setContinousColorScale(){const{interpolator:i,domain:e,range:r}=this.cle;this.colorScale=i?Nt(i).domain(e):P().range(r).domain(e).interpolate(U)}setLogColorScale(){const{interpolator:i,domain:e,range:r}=this.cle;this.colorScale=i?zt(i).domain(e):tt().range(r).domain(e).interpolate(U)}setDiscreteColorScale(){this.colorScale=qt().domain(this.cle.domain).range(this.cle.range)}setThresholdColorScale(){const i=this.cle.domain;this.colorScale=Mt().domain(i.slice(1,i.length-1)).range(this.cle.range)}setCategoricalColorScale(){this.colorScale=Wt().domain(this.cle.domain).range(this.cle.range)}invalidScaleType(i){throw new Error(`invalid property scaletype: ${i}.
      Must be one of "categorical", "continuous", "discrete", "threshold".`)}}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const R=Jt(class extends Xt{constructor(t){var i;if(super(t),t.type!==Yt.ATTRIBUTE||t.name!=="class"||((i=t.strings)==null?void 0:i.length)>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(i=>t[i]).join(" ")+" "}update(t,[i]){var r,s;if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(n=>n!=="")));for(const n in i)i[n]&&!((r=this.nt)!=null&&r.has(n))&&this.st.add(n);return this.render(i)}const e=t.element.classList;for(const n of this.st)n in i||(e.remove(n),this.st.delete(n));for(const n in i){const a=!!i[n];a===this.st.has(n)||(s=this.nt)!=null&&s.has(n)||(a?(e.add(n),this.st.add(n)):(e.remove(n),this.st.delete(n)))}return Bt}});class se{constructor(i){this.cle=i}render(){const i=this.cle.titleText?D`<p class="legend-title">${this.cle.titleText}</p>`:"",e={hidden:this.cle.scaleType==="categorical"},r={hidden:this.cle.scaleType!=="categorical","categorical-container":!0};return D`<div
      class="cle-container"
      style="width:${this.cle.width}px; height:auto;"
    >
      ${i}
      <slot name="subtitle"></slot>
      <svg
        class=${R(e)}
        width=${this.cle.width}
        height=${this.cle.height}
      >
        <!-- discrete and threshold -->
        <g class="rects">${this.renderDiscreteThreshold()}</g>
        <!-- continuous -->
        ${this.renderContinuous()}
        <!-- axis ticks -->
        ${this.renderAxis()}
      </svg>
      <ul class=${R(r)}>
        ${this.renderCategorical()}
      </ul>
      <slot name="footer"></slot>
    </div>`}renderCategorical(){if(this.cle.scaleType!=="categorical")return"";const{markType:i,colorScale:e,domain:r}=this.cle,s={"legend-item":!0,line:i==="line",circle:i==="circle"};return D`${r.map(n=>D`<li
          class=${R(s)}
          style="--color:${e(n)}"
        >
          ${n}
        </li>`)}`}renderContinuous(){var c;if(this.cle.scaleType!=="continuous"&&this.cle.scaleType!=="log10"||this.cle.colorScale===null)return"";const{colorScale:i,marginTop:e,marginLeft:r,marginRight:s,tickSize:n,width:a,range:o}=this.cle,l=this.cle.marginBottom+n,h=this.cle.height+n,d=((c=i.interpolator)==null?void 0:c.call(i))||Gt(U,o);return E`<image
      x=${r}
      y=${e}
      width=${a-s-r}
      height=${h-e-l}
      preserveAspectRatio="none"
      href=${this.getColorRamp(d).toDataURL()}
    ></image>`}renderDiscreteThreshold(){if(this.cle.scaleType!=="discrete"&&this.cle.scaleType!=="threshold")return"";const{tickSize:i,marginTop:e,marginLeft:r,colorScale:s,xScale:n}=this.cle,a=this.cle.height+i,o=this.cle.marginBottom+i,l=s.range(),h=c=>s.invertExtent(c).map(n)[0]||r,d=c=>{let[u,b]=s.invertExtent(c).map(n);return u=u||0,b=b||n.range()[1],b-u};return E`${l.map(c=>E`<rect x=${h(c)} y=${e} width=${d(c)} height=${a-e-o} fill=${c}></rect>`)}`}renderAxis(){if(!this.cle.xScale||this.cle.scaleType==="categorical")return"";const{ticks:i,tickSize:e,tickFormat:r,tickFormatter:s,tickValues:n,xScale:a,marginTop:o}=this.cle,l=this.cle.height+e,h=this.cle.marginBottom+e,d=n!=null&&n.length?n:a.ticks.apply(a,[i,r]),c=Math.max(e,0)+3,u=()=>d.map(b=>E`<g class="tick" transform='translate(${a(b)},0)'>
      <line stroke="currentColor" y2="${e}" y1="${o+h-l}"></line>
      <text fill="currentColor" y="${c}" dy="0.71em">${s(b)}</text>
      </g>`);return E`<g
      class="x-axis"
      transform="translate(0, ${l-h})"
      text-anchor="middle"
    >${u()}</g>`}getColorRamp(i,e=256){const r=document.createElement("canvas");r.setAttribute("height","1"),r.setAttribute("width",`${e}`);const s=r.getContext("2d");for(let n=0;n<e;n++)s.fillStyle=i(n/(e-1)),s.fillRect(n,0,1,1);return r}}const re=325,ne=32,ae=6,oe=12,le=16,ce=12,N=5,he=6,et=".1f",de=[0,1],ue=["#ffffcc","#a1dab4","#41b6c4","#2c7fb8","#253494"],fe="Color Legend Element",pe="circle",me="continuous",ge=["domain","range","interpolator","scaleType"],ye=["scaleType","ticks","tickSize","tickValues","tickFormat","tickFormatter","domain","range","marginLeft","marginRight","marginBottom","marginTop","width","height"];class be{constructor(i){this.cle=i}setXScale(){const{scaleType:i,marginLeft:e,width:r,marginRight:s}=this.cle;switch(i){case"continuous":this.xScale=P().domain(this.cle.domain).range([e,r-s]);break;case"log10":this.xScale=tt().domain(this.cle.domain).range([e,r-s]).nice();break;case"discrete":case"threshold":this.xScale=P().domain([this.cle.domain[0],this.cle.domain[this.cle.domain.length-1]]).rangeRound([e,r-s]);break;case"categorical":this.xScale=null;break;default:throw new Error(`Unrecognized scaleType: ${i}`)}}handleAxisTicks(){var i,e,r;if(this.cle.scaleType==="log10"&&!this.cle.tickValues)this.cle.tickValues=this.xScale.ticks(this.cle.ticks||N);else if((this.cle.scaleType==="discrete"||this.cle.scaleType==="threshold")&&!this.cle.tickValues){const[s,n]=this.xScale.domain();this.cle.tickValues=[s,...((e=(i=this.cle.colorScale)==null?void 0:i.thresholds)==null?void 0:e.call(i))||this.cle.colorScale.domain(),n]}typeof this.cle.tickFormatter!="function"&&((r=this.cle.tickFormat)!=null&&r.length&&this.cle.scaleType!=="log10"?this.cle.tickFormatter=Ht(this.cle.tickFormat):this.cle.tickFormatter=this.xScale.tickFormat(this.cle.ticks||N,this.cle.tickFormat||et))}}const ve=Pt`
  :host {
    --cle-font-family: sans-serif;
    --cle-font-family-title: var(--cle-font-family);
    --cle-font-size: 0.75rem;
    --cle-font-size-title: 0.875rem;
    --cle-letter-spacing: 0.3px;
    --cle-letter-spacing-title: 0.25px;
    --cle-font-weight: 400;
    --cle-font-weight-title: 500;
    --cle-color: currentColor;
    --cle-background: #fff;
    --cle-padding: 0.375rem;
    --cle-border: none;
    --cle-border-radius: 0;
    --cle-box-sizing: content-box;
    --cle-columns: 2;
    --cle-column-width: auto;
    --cle-item-margin: 0.375rem 0.75rem 0 0;
    --cle-line-width: 24px;
    --cle-line-height: 2px;
    --cle-swatch-size: 10px;
    --cle-swatch-width: var(--cle-swatch-size);
    --cle-swatch-height: var(--cle-swatch-size);
    --cle-swatch-margin: 0 0.5rem 0 0;
  }

  :host([hidden]),
  .hidden {
    display: none !important;
  }

  div.cle-container {
    font-family: var(--cle-font-family);
    font-size: var(--cle-font-size);
    font-weight: var(--cle-font-weight);
    letter-spacing: var(--cle-letter-spacing);
    color: var(--cle-color);
    background: var(--cle-background);
    display: inline-block;
    padding: var(--cle-padding);
    border: var(--cle-border);
    border-radius: var(--cle-border-radius);
    box-sizing: var(--cle-box-sizing);
  }

  svg {
    display: block;
    overflow: visible;
  }

  svg text {
    font-family: var(--cle-font-family);
    font-size: var(--cle-font-size);
    fill: var(--cle-color);
  }

  p.legend-title {
    margin: 0;
    font-family: var(--cle-font-family-title);
    font-size: var(--cle-font-size-title);
    font-weight: var(--cle-font-weight-title);
    letter-spacing: var(--cle-letter-spacing-title);
  }

  ul.categorical-container {
    padding: 0;
    margin: 0;
    column-count: var(--cle-columns);
    column-width: var(--cle-column-width);
  }

  .legend-item {
    display: inline-flex;
    align-items: center;
    margin: var(--cle-item-margin);
  }

  .legend-item::before {
    content: "";
    width: var(--cle-swatch-width);
    height: var(--cle-swatch-height);
    margin: var(--cle-swatch-margin);
    background: var(--color);
  }

  .legend-item.line::before {
    width: var(--cle-line-width);
    height: var(--cle-line-height);
  }

  .legend-item.circle::before {
    border-radius: 50%;
  }
`;var m=function(t,i,e,r){var s=arguments.length,n=s<3?i:r===null?r=Object.getOwnPropertyDescriptor(i,e):r,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(t,i,e,r);else for(var o=t.length-1;o>=0;o--)(a=t[o])&&(n=(s<3?a(n):s>3?a(i,e,n):a(i,e))||n);return s>3&&n&&Object.defineProperty(i,e,n),n};let p=class extends Ut{constructor(){super(...arguments),this.titleText=fe,this.width=re,this.height=ne,this.marginTop=ae,this.marginRight=oe,this.marginBottom=le,this.marginLeft=ce,this.scaleType=me,this.domain=de,this.range=ue,this.markType=pe,this.ticks=N,this.tickFormat=et,this.tickSize=he,this.colorScaleSetter=new ie(this),this.axisTickSetter=new be(this),this.renderer=new se(this)}get interpolator(){return this._interpolator}set interpolator(i){if(typeof i=="function"){const e=this.interpolator;this._interpolator=i,this.requestUpdate("interpolator",e)}else throw new Error("interpolator must be a function.")}get tickFormatter(){return this._tickFormatter}set tickFormatter(i){if(typeof i=="function"){const e=this.tickFormatter;this._tickFormatter=i,this.requestUpdate("tickFormatter",e)}else throw new Error("tickFormatter must be a function.")}get colorScale(){return this.colorScaleSetter.colorScale}get xScale(){return this.axisTickSetter.xScale}render(){return this.renderer.render()}willUpdate(i){ge.some(e=>i.has(e))&&this.colorScaleSetter.setColorScale(),ye.some(e=>i.has(e))&&(this.axisTickSetter.setXScale(),this.axisTickSetter.handleAxisTicks())}};p.styles=[ve];m([g({type:String})],p.prototype,"titleText",void 0);m([g({type:Number})],p.prototype,"width",void 0);m([g({type:Number})],p.prototype,"height",void 0);m([g({type:Number})],p.prototype,"marginTop",void 0);m([g({type:Number})],p.prototype,"marginRight",void 0);m([g({type:Number})],p.prototype,"marginBottom",void 0);m([g({type:Number})],p.prototype,"marginLeft",void 0);m([g({type:String})],p.prototype,"scaleType",void 0);m([g({type:Array})],p.prototype,"domain",void 0);m([g({type:Array})],p.prototype,"range",void 0);m([g({type:String})],p.prototype,"markType",void 0);m([g({type:Number})],p.prototype,"ticks",void 0);m([g({type:String})],p.prototype,"tickFormat",void 0);m([g({type:Number})],p.prototype,"tickSize",void 0);m([g({type:Array})],p.prototype,"tickValues",void 0);m([ee("svg")],p.prototype,"svg",void 0);m([g({attribute:!1})],p.prototype,"interpolator",null);m([g({attribute:!1})],p.prototype,"tickFormatter",null);p=m([Kt("color-legend")],p);function we(t,i,e){const r=t.get("_jsonDefinition"),s=i.bands;if(!Ot(r)||!s)return;const n=r.source.bands;JSON.stringify(s)!==JSON.stringify(n)&&Q(e,Dt((e==null?void 0:e.layers)??[],t.get("id"),[{...r,source:{...r.source,bands:[...s]}}]))}function xe(t,i){const[e,r]=t.split("?"),s=new URLSearchParams(r||"");for(const[a,o]of Object.entries(i))o!=null&&o!==""?s.set(a,o):s.delete(a);const n=s.toString();return n?`${e}?${n}`:e}function ke(t,i){var o,l,h,d;const e=t.get("_jsonDefinition");if(!e||e.type!=="VectorTile"&&e.type!=="Vector")return!1;const r=(l=(o=e.properties)==null?void 0:o.layerConfig)==null?void 0:l.schema,s=Ft(r,i);if(Object.keys(s).length===0)return!1;let n=t.get("originalUrl")||((h=e.source)==null?void 0:h.url);if(!n||typeof n!="string"||n.startsWith("data:"))return!1;t.get("originalUrl")||t.set("originalUrl",n);const a=xe(n,s);if((d=e.source)!=null&&d.url){if(e.source.url===a||(e.source.url=a,t.get("injectedUrl")===a))return!1;const c=t.getSource();if(t.set("injectedUrl",a),c)return"setUrl"in c?c.setUrl(a):"setUrls"in c&&c.setUrls([a]),"refresh"in c&&typeof c.refresh=="function"&&c.refresh(),!0}return!1}function it(t){return!(t===null||typeof t!="object"||t.nodeType||t===t.window||t.constructor&&!S(t.constructor.prototype,"isPrototypeOf"))}function st(t){return it(t)?F({},t):Array.isArray(t)?t.map(st):t}function F(t,...i){return i.forEach(e=>{e&&Object.keys(e).forEach(r=>{e[r]&&it(e[r])?(S(t,r)||(t[r]={}),F(t[r],e[r])):Array.isArray(e[r])?t[r]=st(e[r]):t[r]=e[r]})}),t}function S(t,i){return t&&Object.prototype.hasOwnProperty.call(t,i)}var _e=class{constructor(t,i){this.defaults=i,this.jsoneditor=t.jsoneditor,this.theme=this.jsoneditor.theme,this.template_engine=this.jsoneditor.template,this.iconlib=this.jsoneditor.iconlib,this.translate=this.jsoneditor.translate||this.defaults.translate,this.translateProperty=this.jsoneditor.translateProperty||this.defaults.translateProperty,this.original_schema=t.schema,this.schema=this.jsoneditor.expandSchema(this.original_schema),this.active=!0,this.isUiOnly=!1,this.options=F({},this.options||{},this.schema.options||{},t.schema.options||{},t),this.enforceConstEnabled=this.options.enforce_const??this.jsoneditor.options.enforce_const,this.formname=this.jsoneditor.options.form_name_root||"root",!t.path&&!this.schema.id&&(this.schema.id=this.formname),this.path=t.path||this.formname,this.formname=t.formname||this.path.replace(/\.([^.]+)/g,"[$1]"),this.parent=t.parent,this.key=this.parent!==void 0?this.path.split(".").slice(this.parent.path.split(".").length).join("."):this.path,this.link_watchers=[],this.watchLoop=!1,this.optInWidget=this.options.opt_in_widget??this.jsoneditor.options.opt_in_widget,t.container&&this.setContainer(t.container),this.registerDependencies()}onChildEditorChange(t,i){this.onChange(!0,!1,i)}notify(){this.path&&this.jsoneditor.notifyWatchers(this.path)}change(t){this.parent?this.parent.onChildEditorChange(this,t):this.jsoneditor&&this.jsoneditor.onChange(t)}onChange(t,i,e){this.notify(),i||this.watch_listener&&this.watch_listener(),t&&this.change(e)}register(){if(this.jsoneditor.registerEditor(this),this.input&&!this.label){const t=this.getTitle()||this.formname;this.input.setAttribute("aria-label",t)}this.onChange()}unregister(){this.jsoneditor&&this.jsoneditor.unregisterEditor(this)}getNumColumns(){return 12}isActive(){return this.active}activate(){this.active=!0,this.optInCheckbox.checked=!0,this.enable(),this.change()}deactivate(){this.isRequired()||(this.active=!1,this.optInCheckbox.checked=!1,this.disable(),this.change())}registerDependencies(){this.dependenciesFulfilled=!0;const t=this.options.dependencies;t&&Object.keys(t).forEach(i=>{let e;i.startsWith(this.jsoneditor.root.path)?e=i:(e=this.path.split("."),e[e.length-1]=i,e=e.join(".")),this.jsoneditor.watch(e,()=>{this.evaluateDependencies()})})}evaluateDependencies(){const t=this.container||this.control;if(!t||this.jsoneditor===null)return;const i=this.options.dependencies;if(!i)return;const e=this.dependenciesFulfilled;this.dependenciesFulfilled=!0,Object.keys(i).forEach(s=>{let n;s.startsWith(this.jsoneditor.root.path)?n=s:(n=this.path.split("."),n[n.length-1]=s,n=n.join("."));const a=i[s];this.checkDependency(n,a)}),this.dependenciesFulfilled!==e&&this.notify();let r=this.dependenciesFulfilled?"block":"none";this.options.hidden&&(r="none"),t.tagName==="TD"?Object.keys(t.childNodes).forEach(s=>t.childNodes[s].style.display=r):t.style.display=r}checkDependency(t,i){if(this.path===t||this.jsoneditor===null)return;const e=this.jsoneditor.getEditor(t),r=e?e.getValue():void 0;!e||!e.dependenciesFulfilled||r===void 0||r===null?this.dependenciesFulfilled=!1:Array.isArray(i)?this.dependenciesFulfilled=i.some(s=>{if(JSON.stringify(r)===JSON.stringify(s))return!0}):typeof i=="object"?typeof r!="object"?this.dependenciesFulfilled=i===r:Object.keys(i).some(s=>{if(!S(i,s))return!1;if(!S(r,s)||i[s]!==r[s])return this.dependenciesFulfilled=!1,!0}):typeof i=="string"||typeof i=="number"?this.dependenciesFulfilled=this.dependenciesFulfilled&&r===i:typeof i=="boolean"&&(i?this.dependenciesFulfilled=this.dependenciesFulfilled&&(r||r.length>0):this.dependenciesFulfilled=this.dependenciesFulfilled&&(!r||r.length===0))}setContainer(t){this.container=t,this.setContainerAttributes(),this.schema.id&&this.container.setAttribute("data-schemaid",this.schema.id),this.schema.type&&typeof this.schema.type=="string"&&this.container.setAttribute("data-schematype",this.schema.type),this.container.setAttribute("data-schemapath",this.path)}setOptInCheckbox(){let t;this.optInWidget==="switch"?t=this.theme.getOptInSwitch(this.formname):t=this.theme.getOptInCheckbox(this.formname),this.optInCheckbox=t.checkbox,this.optInContainer=t.container,this.optInCheckbox.addEventListener("click",()=>{this.isActive()?this.deactivate():this.activate()});const i=this.jsoneditor.options.show_opt_in,e=typeof this.parent.options.show_opt_in<"u",r=e&&this.parent.options.show_opt_in===!0,s=e&&this.parent.options.show_opt_in===!1;(r||!s&&i||!e&&i)&&this.parent&&this.parent.schema.type==="object"&&!this.isRequired()&&this.header&&(this.header.insertBefore(this.optInContainer,this.header.firstChild),this.optInAppended=!0)}preBuild(){}build(){}postBuild(){this.setupWatchListeners(),this.addLinks(),this.register(),this.setValue(this.getDefault(),!0),this.updateHeaderText(),this.onWatchedFieldChange(),this.options.titleHidden&&(this.theme.visuallyHidden(this.label),this.theme.visuallyHidden(this.header)),this.enforceConstEnabled&&this.schema.const&&this.disable()}setupWatchListeners(){if(this.watched={},this.schema.vars&&(this.schema.watch=this.schema.vars),this.watched_values={},this.watch_listener=()=>{this.refreshWatchedFieldValues()&&this.onWatchedFieldChange()},S(this.schema,"watch")){let t,i,e,r,s;const n=this.container.getAttribute("data-schemapath");Object.keys(this.schema.watch).forEach(a=>{if(t=this.schema.watch[a],Array.isArray(t)){if(t.length<2)return;i=[t[0]].concat(t[1].split("."))}else i=t.split("."),this.theme.closest(this.container,`[data-schemaid="${i[0]}"]`)||i.unshift("#");if(e=i.shift(),e==="#"&&(e=this.jsoneditor.schema.id||this.jsoneditor.root.formname),r=this.theme.closest(this.container,`[data-schemaid="${e}"]`),!r)throw new Error(`Could not find ancestor node with id ${e}`);const o=i.join(".");s=o?`${r.getAttribute("data-schemapath")}.${o}`:r.getAttribute("data-schemapath"),n.startsWith(s)&&(this.watchLoop=!0),this.jsoneditor.watch(s,this.watch_listener),this.watched[a]=s})}this.schema.headerTemplate&&(this.header_template=this.jsoneditor.compileTemplate(this.schema.headerTemplate,this.template_engine))}addLinks(){if(!this.no_link_holder&&(this.link_holder=this.theme.getLinksHolder(),typeof this.description<"u"?this.description.parentNode.insertBefore(this.link_holder,this.description):this.container.appendChild(this.link_holder),this.schema.links))for(let t=0;t<this.schema.links.length;t++)this.addLink(this.getLink(this.schema.links[t]))}onMove(){}getButton(t,i,e,r=[]){const s=`json-editor-btn-${i}`;this.iconlib?i=this.iconlib.getIcon(i):i=null,t=this.translate(t,r),e=this.translate(e,r),!i&&e&&(t=e,e=null);const n=this.theme.getButton(t,i,e);return n.classList.add(s),n}setButtonText(t,i,e,r,s=[]){return this.iconlib?e=this.iconlib.getIcon(e):e=null,i=this.translate(i,s),r=this.translate(r,s),!e&&r&&(i=r,r=null),this.theme.setButtonText(t,i,e,r)}addLink(t){this.link_holder&&this.link_holder.appendChild(t)}getLink(t){let i,e;const r=(t.mediaType||"application/javascript").split("/")[0],s=this.jsoneditor.compileTemplate(t.href,this.template_engine),n=this.jsoneditor.compileTemplate(t.rel?t.rel:t.href,this.template_engine);let a=null;if(t.download&&(a=t.download),a&&a!==!0&&(a=this.jsoneditor.compileTemplate(a,this.template_engine)),r==="image"){i=this.theme.getBlockLinkHolder(),e=document.createElement("a"),e.setAttribute("target","_blank");const o=document.createElement("img");this.theme.createImageLink(i,e,o),this.link_watchers.push(l=>{const h=s(l),d=n(l);e.setAttribute("href",h),e.setAttribute("title",d||h),o.setAttribute("src",h)})}else if(["audio","video"].includes(r)){i=this.theme.getBlockLinkHolder(),e=this.theme.getBlockLink(),e.setAttribute("target","_blank");const o=document.createElement(r);o.setAttribute("controls","controls"),this.theme.createMediaLink(i,e,o),this.link_watchers.push(l=>{const h=s(l),d=n(l);e.setAttribute("href",h),e.textContent=d||h,o.setAttribute("src",h)})}else e=i=this.theme.getBlockLink(),i.setAttribute("target","_blank"),i.textContent=t.rel,i.style.display="none",this.link_watchers.push(o=>{const l=s(o),h=n(o);l&&(i.style.display=""),i.setAttribute("href",l),i.textContent=h||l});return a&&e&&(a===!0?e.setAttribute("download",""):this.link_watchers.push(o=>{e.setAttribute("download",a(o))})),t.class&&t.class.split(" ").forEach(o=>{e.classList.add(o)}),i}refreshWatchedFieldValues(){if(!this.watched_values)return;const t={};let i=!1;return this.watched&&Object.keys(this.watched).forEach(e=>{const r=this.jsoneditor.getEditor(this.watched[e]),s=r?r.getValue():null;this.watched_values[e]!==s&&(i=!0),t[e]=s}),t.self=this.getValue(),this.watched_values.self!==t.self&&(i=!0),this.watched_values=t,i}getWatchedFieldValues(){return this.watched_values}updateHeaderText(){if(this.header){const t=this.getHeaderText();if(this.header.children.length){for(let i=0;i<this.header.childNodes.length;i++)if(this.header.childNodes[i].nodeType===3){this.header.childNodes[i].nodeValue=this.cleanText(t);break}}else window.DOMPurify?this.header.innerHTML=window.DOMPurify.sanitize(t):this.header.textContent=this.cleanText(t)}}purify(t){return typeof t!="string"||(window.DOMPurify?t=window.DOMPurify.sanitize(t):t=this.cleanText(t)),t}getHeaderText(t){return this.header_text?this.header_text:t?this.translateProperty(this.schema.title):this.getTitle()}getPathDepth(){return this.path.split(".").length}cleanText(t){const i=new window.DOMParser().parseFromString(t,"text/html");return i.body?i.body.textContent:""}onWatchedFieldChange(){let t;if(this.header_template){t=F(this.getWatchedFieldValues(),{key:this.key,i:this.key,i0:this.key*1,i1:this.key*1+1,title:this.getTitle()}),this.editors&&Object.keys(this.editors).length&&(t.properties={},Object.keys(this.editors).forEach(e=>{const r=this.editors[e];if(r.schema&&r.schema.enum&&r.schema.options&&r.schema.options.enum_titles){const s=r.schema.enum.indexOf(r.value);t.properties[e]={enumTitle:r.options.enum_titles[s]}}}));const i=this.header_template(t);i!==this.header_text&&(this.header_text=i,this.updateHeaderText(),this.notify())}if(this.link_watchers.length){t=this.getWatchedFieldValues();for(let i=0;i<this.link_watchers.length;i++)this.link_watchers[i](t)}}setValue(t){t=this.applyConstFilter(t),this.value=t}applyConstFilter(t){return this.enforceConstEnabled&&typeof this.schema.const<"u"&&(t=this.schema.const),t}getValue(){if(this.dependenciesFulfilled)return this.value}refreshValue(){}getChildEditors(){return!1}destroy(){this.unregister(this),this.watched&&Object.values(this.watched).forEach(t=>this.jsoneditor.unwatch(t,this.watch_listener)),this.watched=null,this.watched_values=null,this.watch_listener=null,this.header_text=null,this.header_template=null,this.value=null,this.container&&this.container.parentNode&&this.container.parentNode.removeChild(this.container),this.container=null,this.jsoneditor=null,this.schema=null,this.path=null,this.key=null,this.parent=null}isDefaultRequired(){return this.isRequired()||!!this.jsoneditor.options.use_default_values}getDefault(){if(this.enforceConstEnabled&&this.schema.const)return this.schema.const;if(typeof this.schema.default<"u")return this.schema.default;if(typeof this.schema.enum<"u")return this.schema.enum[0];let t=this.schema.type||this.schema.oneOf;if(t&&Array.isArray(t)&&(t=t[0]),t&&typeof t=="object"&&(t=t.type),t&&Array.isArray(t)&&(t=t[0]),typeof t=="string"){if(t==="number")return this.isDefaultRequired()?0:void 0;if(t==="boolean")return this.isDefaultRequired()?!1:void 0;if(t==="integer")return this.isDefaultRequired()?0:void 0;if(t==="string")return this.isDefaultRequired()?"":void 0;if(t==="null")return null;if(t==="object")return{};if(t==="array")return[]}}getTitle(){return this.translateProperty(this.schema.title||this.key||this.formname)}enable(){this.disabled=!1}disable(){this.disabled=!0}isEnabled(){return!this.disabled}isRequired(){return typeof this.schema.required=="boolean"?this.schema.required:this.parent&&this.parent.schema&&Array.isArray(this.parent.schema.required)?this.parent.schema.required.includes(this.key):!!this.jsoneditor.options.required_by_default}getDisplayText(t){const i=[],e={};t.forEach(s=>{s.title&&(e[s.title]=e[s.title]||0,e[s.title]++),s.description&&(e[s.description]=e[s.description]||0,e[s.description]++),s.format&&(e[s.format]=e[s.format]||0,e[s.format]++),s.type&&(e[s.type]=e[s.type]||0,e[s.type]++)}),t.forEach(s=>{let n;typeof s=="string"?n=s:s.title&&e[s.title]<=1?n=s.title:s.format&&e[s.format]<=1?n=s.format:s.type&&e[s.type]<=1?n=s.type:s.description&&e[s.description]<=1?n=s.description:s.title?n=s.title:s.format?n=s.format:s.type?n=s.type:s.description?n=s.description:JSON.stringify(s).length<500?n=JSON.stringify(s):n="type",i.push(n)});const r={};return i.forEach((s,n)=>{r[s]=r[s]||0,r[s]++,e[s]>1&&(i[n]=`${s} ${r[s]}`)}),i}getValidId(t){return t=t===void 0?"":t.toString(),t.replace(/\s+/g,"-")}setInputAttributes(t,i){if(this.schema.options&&this.schema.options.inputAttributes){const e=this.schema.options.inputAttributes,r=["name","type"].concat(t),s=i||this.input;Object.keys(e).forEach(n=>{r.includes(n.toLowerCase())||s.setAttribute(n,e[n])})}}setContainerAttributes(){if(this.schema.options&&this.schema.options.containerAttributes){const t=this.schema.options.containerAttributes,i=["data-schemapath","data-schematype","data-schemaid"];Object.keys(t).forEach(e=>{i.includes(e.toLowerCase())||this.container.setAttribute(e,t[e])})}}expandCallbacks(t,i){const e=this.defaults.callbacks[t];return Object.entries(i).forEach(([r,s])=>{s===Object(s)?i[r]=this.expandCallbacks(t,s):typeof s=="string"&&typeof e=="object"&&typeof e[s]=="function"&&(i[r]=e[s].bind(null,this))}),i}showValidationErrors(t){}};function Te(t,i){var s,n,a,o,l;const e=i==="bands"?((s=t.items)==null?void 0:s.enum)??[]:((n=t.options)==null?void 0:n.enum)??t.enum??[],r=i==="bands"?(o=(a=t.items)==null?void 0:a.options)==null?void 0:o.colors:((l=t.options)==null?void 0:l.colors)||[];return r&&r.length===e.length?r:e.map(h=>{let d=0;for(let c=0;c<h.length;c++)d=h.charCodeAt(c)+((d<<5)-d);return[16,8,0].map(c=>(d>>>c&255|128).toString(16)).reduce((c,u)=>c+u,"#")})}function Ce(t,i,e){const r=i.indexOf(t);return r!==-1?e[r]:"#000000"}function rt(t,i){const e=document.createElement("div");return e.dataset.band=t,e.textContent=i,e.draggable=!0,e.ondragstart=r=>{var s;(s=r.dataTransfer)==null||s.setData("band",t)},e}function nt(t,i,e){var s;const r=document.createElement("div");r.classList.add("bands-palette"),i.forEach((n,a)=>{const o=e[a];r.appendChild(rt(n,o))}),(s=t.control)==null||s.appendChild(r)}function at(t,i){const e=document.createElement("style");return e.innerHTML=`
    /* Base styles for all band elements */
    [data-band] {
      display: inline-flex;
      border: 1px solid var(--outline, darkgrey);
      border-radius: 50%;
      height: 40px;
      aspect-ratio: 1/1;
      padding: 4px;
      margin: 2px;
      align-items: center;
      justify-content: center;
      cursor: move;
      font-size: 10px;
      font-weight: 500;
      transition: box-shadow 150ms ease;
    }
    [data-band]:hover {
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
    }

    /* One card holding the palette and the slots */
    .bands-editor {
      background: var(--surface-container, #f0f0f0);
      border: 1px solid var(--outline-variant, #ccc);
      border-radius: 4px;
      padding: 12px;
      margin: 8px 0;
    }
    .bands-editor hr {
      border: none;
      border-top: 1px solid var(--outline-variant, #ccc);
      margin: 8px 0;
    }

    /* Centered palette of draggable bands */
    .bands-palette {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 4px;
      padding: 8px 0;
    }

    /* Band color styles */
    ${t.map(r=>`[data-band="${r}"] { background: ${Ce(r,t,i)}; color: black; }`).join(`
`)}

    /* Drop slot styles */
    [data-slot] {
      display: inline-flex;
      width: 50px;
      height: 50px;
      aspect-ratio: 1/1;
      padding: 1px;
      border: 2px solid var(--outline, #666);
      background: var(--surface-container-low, #f0f0f0);
      border-radius: 50%;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      margin: 2px;
      position: relative;
      box-sizing: border-box;
      transition: border-color 150ms ease, background 150ms ease;
    }
    [data-slot]:hover {
      border-color: var(--primary, #333);
      background: var(--surface-container-high, #f9f9f9);
    }
    [data-slot]::before {
      content: attr(data-slot);
      position: absolute;
      font-size: 12px;
      font-weight: bold;
      color: var(--on-surface-variant, #666);
      z-index: 0;
    }

    /* slots row inside the card */
    .slots-container {
      font-family: monospace;
      font-size: 18px;
      color: var(--on-surface, inherit);
      padding: 8px 0;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 4px;
    }

    .formula-text {
      font-size: 18px;
      margin: 0 2px;
    }

    /* RGB channel affordance */
    .rgb-slots [data-slot] {
      border-style: dashed;
    }
    .rgb-slots [data-slot="R"] { border-color: #e57373; }
    .rgb-slots [data-slot="G"] { border-color: #81c784; }
    .rgb-slots [data-slot="B"] { border-color: #64b5f6; }
  `,e}function ot(t,i){const e=document.createElement("div");return e.dataset.slot=t,e.ondrop=i,e.ondragover=r=>r.preventDefault(),e}function lt(t,i,e){z(t),t.appendChild(rt(i,e))}function z(t){var i;(i=t.querySelector("[data-band]"))==null||i.remove()}function Ee(t,i,e,r){var n,a;const s=at(e,i);(n=t.control)==null||n.appendChild(s),nt(t,e,r),(a=t.control)==null||a.appendChild(document.createElement("hr")),Se(t)}function Se(t){var e;const i=document.createElement("div");i.classList.add("slots-container","rgb-slots"),t.rgbSlots=["R","G","B"].map((r,s)=>{const a=ot(r,o=>{var d;o.preventDefault();const l=(d=o.dataTransfer)==null?void 0:d.getData("band");if(!l)return;const h=[...t.getValue()||[]];h[s]=l,t.setValue(h),t.onChange(!0)});return i.appendChild(a),a}),(e=t.control)==null||e.appendChild(i)}function Ae(t){var e;const i=t.getValue()||[];(e=t.rgbSlots)==null||e.forEach((r,s)=>{var a,o;const n=i[s];if(!n){z(r);return}lt(r,n,((o=t.bandTitles)==null?void 0:o[(a=t.bands)==null?void 0:a.indexOf(n)])||n)})}var ct=/\{\{([^}]+)\}\}/g;function je(t,i,e,r){var a,o;const s=t.schema.formulaTemplate||"{{A}}",n=at(e,i);(a=t.control)==null||a.appendChild(n),nt(t,e,r),(o=t.control)==null||o.appendChild(document.createElement("hr")),Oe(t,s)}function Le(t){const i=t.schema.formulaTemplate||"{{A}}",e=t.variableValues||{};return i.replace(ct,(r,s)=>e[s.trim()]||r)}function B(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function ht(t,i){const e=t.bands??[];if(!i||!e.length)return null;const r=t.schema.formulaTemplate||"{{A}}",s=[...e].sort((d,c)=>c.length-d.length).map(B).join("|"),n=[],a={},o=r.split(/(\{\{[^}]+\}\})/).map(d=>{const c=d.match(/^\{\{([^}]+)\}\}$/);if(!c)return B(d);const u=c[1].trim();return a[u]?`\\${a[u]}`:(n.push(u),a[u]=n.length,`(${s}|${B(d)})`)}).join(""),l=i.match(new RegExp(`^${o}$`));if(!l)return null;const h={};return n.forEach((d,c)=>{const u=l[c+1];u&&!u.startsWith("{{")&&(h[d]=u)}),h}function Oe(t,i){var r;const e=document.createElement("div");e.classList.add("slots-container"),t.variableSlots={},i.split(/(\{\{[^}]+\}\})/).forEach(s=>{if(!s)return;if(!s.match(ct)){if(s=s.trim(),s){const o=document.createElement("span");o.classList.add("formula-text"),o.textContent=s,e.appendChild(o)}return}const n=s.replace(/[{}]/g,"").trim(),a=ot(n,o=>{var h;o.preventDefault();const l=(h=o.dataTransfer)==null?void 0:h.getData("band");l&&(t.variableValues[n]=l,t.setValue(Le(t)),t.onChange(!0))});e.appendChild(a),t.variableSlots[n]||(t.variableSlots[n]=[]),t.variableSlots[n].push(a)}),(r=t.control)==null||r.appendChild(e)}function De(t){var i;t.variableValues={...ht(t,t.getValue())??((i=t.options)==null?void 0:i.defaultVariables)??{}},Object.keys(t.variableSlots??{}).forEach(e=>{var a,o;const r=t.variableSlots[e],s=t.variableValues[e];if(!s){r.forEach(z);return}const n=((o=t.bandTitles)==null?void 0:o[(a=t.bands)==null?void 0:a.indexOf(s)])||s;r.forEach(l=>lt(l,s,n))})}var Z=class dt extends _e{constructor(){super(...arguments);_(this,"variableSlots",{});_(this,"rgbSlots",[]);_(this,"variableValues",{});_(this,"bands",[]);_(this,"bandTitles",[]);_(this,"colors",[])}build(){var r,s,n,a,o,l,h;if(super.build(),this.schema.watch)return;const e=this.schema.format||"bands";this.bands=e==="bands"?(r=this.schema.items)==null?void 0:r.enum:((s=this.schema.options)==null?void 0:s.enum)??this.schema.enum??[],this.bandTitles=e==="bands"?(a=(n=this.schema.items)==null?void 0:n.options)==null?void 0:a.enum_titles:((o=this.schema.options)==null?void 0:o.enum_titles)||this.bands,this.colors=Te(this.schema,e),this.control=document.createElement("div"),this.control.classList.add("form-control","bands-editor"),e==="bands"?Ee(this,this.colors,this.bands,this.bandTitles):e==="bands-arithmetic"&&je(this,this.colors,this.bands,this.bandTitles),this.label=document.createElement("span"),this.label.classList.add("je-header"),this.label.textContent=this.schema.title??"",(l=this.container)==null||l.appendChild(this.label),(h=this.container)==null||h.appendChild(this.control)}setValue(e){super.setValue(e),(this.schema.format||"bands")==="bands"?Ae(this):De(this)}onWatchedFieldChange(){super.onWatchedFieldChange();const{watched:e,jsoneditor:r,path:s}=this,[n]=Object.values(e??{}),a=n&&r.getEditor(n);if(!(a instanceof dt))return;const o=ht(a,a.getValue());if(!o)return;const l=[...new Set(Object.values(o))],h=s.slice(0,s.lastIndexOf("."));let d=JSON.stringify(l)!==JSON.stringify(this.getValue());for(const[c,u]of Object.entries(o)){const b=l.indexOf(u)+1,v=r.getEditor(`${h}.${c}`);v&&v.getValue()!==b&&(v.setValue(b),d=!0)}d&&(this.setValue(l),this.onChange(!0))}},Fe=[{type:"array",format:"bands",func:Z},{type:"string",format:"bands-arithmetic",func:Z}],$e="eox-layercontrol[data-v-62bba0f7]{overflow:auto}",Ve={class:"d-flex flex-column"},Ie=["for",".tools",".colormapRegistry",".customEditorInterfaces"],Re={slot:"layerstitle",class:"d-flex justify-space-between ma-2 pa-2 flex-shrink-0"},Be={key:0},di=xt({__name:"EodashLayerControl",props:{map:{type:String,default:"first"},tools:{type:Array,default:()=>["datetime","info","config","legend","opacity"]},title:{type:[String,Boolean],default:"Layers"},cssVars:{type:Object,default:()=>({})},layoutIcon:{type:String,default:kt},layoutTarget:{type:String},datetimeDebounce:{type:Number,default:500}},async setup(t){let i,e;const r=Vt(),s=f=>{const y=f.detail.element==="eox-layercontrol"&&["layerConfig:change","datetime:updated"].includes(f.detail.action??""),w=f.detail.element==="eox-jsonform"&&f.detail.action==="change"&&f.composedPath().some(x=>x instanceof Element&&x.localName==="eox-layercontrol-layer-config");(y||w)&&f.stopPropagation()};customElements.get("eox-layercontrol")||([i,e]=G(()=>H(()=>import("./main.LU9_tlkw.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]))),await i,e()),customElements.get("eox-jsonform")||([i,e]=G(()=>H(()=>import("./main.FBoJLwzX.js"),__vite__mapDeps([17,1,8,15,2,18,14,19,20,21,7,22]))),await i,e());const n=t,a=J(()=>!!n.layoutTarget&&!!n.layoutIcon),{selectedCompareStac:o,selectedStac:l,colormapRegistry:h}=_t(Tt()),d=J(()=>n.map==="second"?X.value!==null&&o.value!==null:Y.value!==null&&l.value!==null),c=n.map==="second"?Ct:Et,u=n.map==="second"?X:Y,b=async f=>{var q,M;const{layer:y,datetime:w}=f.detail;if((q=y.get("layerDatetime"))!=null&&q.sliceMap)return;const x=K(c,y.get("id"));if(!x)return;const{layers:T,projections:A}=await x.updateLayers(w,y.get("id"),((M=u.value)==null?void 0:M.layers)??[]);if(!T.length)return;await jt(A);const k=T.find(C=>{var W;return((W=C==null?void 0:C.properties)==null?void 0:W.id)===Lt}),j=(k==null?void 0:k.type)==="Group"?k.layers:void 0;j!=null&&j.length&&(j.forEach(C=>{C.properties.layerControlExpand=!0,C.properties.layerControlToolsExpand=!0}),await Q(u.value,T,n.map==="second"?"compareLayertime:updated":"layertime:updated"))};let v,$;const ut=f=>{clearTimeout(v),v=setTimeout(()=>{b(f),f.isUser===!0&&r("layer-config-change",{source:"layer-control",field:"datetime",layerId:f.detail.layer.get("id"),layerTitle:f.detail.layer.get("title"),datetime:f.detail.datetime},f,n.map==="second"?"compare":"primary")},n.datetimeDebounce)},ft=f=>{var T,A,k;we(f.detail.layer,f.detail.jsonformValue,u.value);const{layer:y,jsonformValue:w}=f.detail;clearTimeout($),$=setTimeout(()=>{ke(y,w)},300);const x=(A=(T=y.get("_jsonDefinition"))==null?void 0:T.properties)==null?void 0:A.layerConfig;(k=K(c,y.get("id")))==null||k.persistLayerConfig(x,w),n.map==="second"?St.value=f.detail.jsonformValue:At.value=f.detail.jsonformValue,f.isUser===!0&&r("layer-config-change",{source:"layer-control",field:"config",layerId:y.get("id"),layerTitle:y.get("title"),config:w},f,n.map==="second"?"compare":"primary")};return gt(()=>{clearTimeout(v),clearTimeout($)}),(f,y)=>(L(),V("span",Ve,[d.value?(L(),V("eox-layercontrol",{key:O(u),style:yt(t.cssVars),for:O(u),".tools":t.tools,".colormapRegistry":O(h),".showLayerZoomState":!0,".customEditorInterfaces":O(Fe),toolsAsList:"true","onDatetime:updated":ut,"on:layerConfig:change":ft,"onEox:activity":s},[bt("span",Re,[t.title?(L(),V("h4",Be,vt(t.title),1)):I("v-if",!0),a.value?(L(),wt($t,{key:1,target:t.layoutTarget,icon:t.layoutIcon},null,8,["target","icon"])):I("v-if",!0)])],44,Ie)):I("v-if",!0)]))}},[["styles",[$e]],["__scopeId","data-v-62bba0f7"]]);export{di as default};
