var Co=Object.defineProperty;var _i=e=>{throw TypeError(e)};var Mo=(e,t,n)=>t in e?Co(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var Je=(e,t,n)=>Mo(e,typeof t!="symbol"?t+"":t,n),cn=(e,t,n)=>t.has(e)||_i("Cannot "+n);var H=(e,t,n)=>(cn(e,t,"read from private field"),n?n.call(e):t.get(e)),z=(e,t,n)=>t.has(e)?_i("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,n),xe=(e,t,n,i)=>(cn(e,t,"write to private field"),i?i.call(e,n):t.set(e,n),n),R=(e,t,n)=>(cn(e,t,"access private method"),n);import{a as se,E as ne,x as A}from"./lit-element.CIht5NN8.js";import{f as So,e as $o,d as un}from"./dispatchElementEvent.BTGmFaSe.js";import{o as Nt}from"./map.DiiNQ3pp.js";import{n as I}from"./when.BR7zwNJC.js";import{e as Lo,a as Ro}from"./addCommonStyleSheet.B0XXRREc.js";import{d as k}from"./dayjs.min.lahZ2SOr.js";import{_ as Ht}from"./index.BUIxO2d3.js";import{s as He,u as Ai}from"./static.DC84-iQq.js";import{c as To}from"./repeat.9Pq2frlr.js";import{o as xt}from"./unsafe-html.RlppLW26.js";import"./toolcool-range-slider.min.BBXDELo7.js";import{g as Nn,f as Ci,b as et,l as Hn,a as ko}from"./index.Chiy-bHm.js";import{g as Fi,c as _e}from"./commonjsHelpers.BosuxZz1.js";import"./directive.CvdRHFdJ.js";import"./directive-helpers.BMu_cjfm.js";const Do=`
:host {
  display: flex;
  box-sizing: border-box;
  height: 100%;
  line-height: 1;
}
*,
*:before,
*:after {
  box-sizing: inherit;
}
form#itemfilter {
  height: 100%;
  width: 100%;
  max-width: 100%;
  display: flex;
  flex-direction: column;
}
form#itemfilter:not(.inline) {
  height: 100%;
  overflow: hidden;
}
details {
  width: 100%;
}
`;Ro();const Fn=`
${Lo}
.field {
  margin-block-end: 0;
}
.field>:is(input,textarea,select) {
  width: 100%;
}
.field.small>:is(input,textarea,select) {
  font-size: 0.75rem;
}

:host, :root {
  --primary-color: var(--primary);
  --secondary-color: var(--secondary);
  --item-color: color-mix(
    in srgb,
    var(--primary-color) 10%,
    transparent
  );
  --item-hover-color: color-mix(
    in srgb,
    var(--surface) 80%,
    transparent
  );
  --item-select-color: var(--surface-variant);
  --inline-bg-color: color-mix(
    in srgb,
    var(--secondary-color) 10%,
    transparent
  );
  --border-color: color-mix(
    in srgb,
    #000000 20%,
    transparent
  );
  --_background-color: var(--background-color, var(--eox-background-color, transparent));
  --_padding: var(--padding, 0.5rem);
  --_padding-vertical: var(--padding-vertical, 0.25rem);
  --_list-padding: var(--list-padding, 2rem);
  --_text-transform: var(--text-transform, capitalize);
  --_form-flex-direction: var(--form-flex-direction, column);
  --_filter-display: var(--filter-display, block);
  background-color: var(--_background-color);
  display: flex;
  flex-direction: column;
}
form#itemfilter {
  flex-direction: var(--_form-flex-direction);
  margin-top: 0;
}
eox-itemfilter-container {
  min-width: 200px;
  flex-grow: 0;
  flex-shrink: 0;
  overflow: hidden;
  height: 100%;
}
eox-itemfilter-results {
  flex-grow: 1;
  overflow: hidden;
  max-height: 100%;
  display: flex;
  flex-direction: column;
}
eox-itemfilter-results button.chip {
  pointer-events: none;
}
.list li {
  padding: 0 var(--_padding) !important;
}
.list.no-padding > li {
  padding: 0 !important;
}
li label {
  display: flex;
  align-items: center;
}
.title {
  text-transform: var(--_text-transform);
}
.title.highlight-enabled {
  text-transform: inherit;
}
.subtitle {
  opacity: .7;
}
.image {
  object-fit: cover;
  overflow: hidden;
}
.title-container {
  display: flex;
  flex-direction: column;
}
eox-itemfilter-expandcontainer {
  max-height: 400px;
  width: 100%;
}
eox-itemfilter-expandcontainer > [data-type=filter] {
  display: block;
  height: calc(100% - 32px);
  overflow-y: auto;
  overflow-x: hidden;
  max-width: 100%;
}
form#itemfilter.inline eox-itemfilter-expandcontainer {
  max-height: none;
}
form#itemfilter.inline eox-itemfilter-expandcontainer > [data-type=filter] {
  height: auto;
  overflow: visible;
}
[data-type=filter] .title,
details summary {
  text-transform: var(--_text-transform);
}
details summary nav {
  height: 32px;
}
details > summary {
  min-block-size: 0rem;
  padding: 0 var(--_padding);
  user-select: none;
}
details > summary i {
  transition: transform 0.1s ease-in-out;
}
details[open] > summary i {
  transform: rotate(90deg);
}
summary > * {
  pointer-events: all;
}
ul.multiselect.list > li,
ul.select.list > li,
details > div > ul#results.list > li {
  padding-left: var(--_list-padding) !important;
}
section:not(section:last-of-type) {
  margin-bottom: 1rem;
}
#section-results {
  overflow: hidden;
  flex: 1;
  display: flex;
  flex-direction: column;
  margin-top: 0;
}
#container-results {
  border-radius: none;
}
.no-results {
  padding-left: var(--_padding);
  padding-right: var(--_padding);
}
ul#results li:not(:hover) .result-action {
  display: none;
}
eox-layout {
  padding: var(--_padding-vertical) var(--_padding);
  gap: var(--card-gap, 16px);
  --column-width: var(--card-width, 300px);
  --row-height: var(--card-height, 200px);
}
eox-layout-item {
  position: relative;
  border-radius: var(--card-border-radius, 8px);
  cursor: pointer;
  transition: var(--card-transition);
  box-shadow: var(--card-box-shadow);
}
eox-layout-item:hover {
  transform: var(--card-hover-transform);
}
eox-layout-item > span {
  display: block;
  height: 100%;
}
eox-layout-item .image {
  width: 100%;
  height: 100%;
  transition: filter .3s ease-in-out;
  margin: 0;
}
eox-layout-item:hover .image {
  filter: brightness(.5);
}
eox-layout-item nav {
  height: 100%;
}
eox-layout-item .title-container {
  position: absolute;
  bottom: 0;
  color: white;
  padding: 20px;
  box-sizing: border-box;
  width: 100%;
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.85),
    transparent
  );
  padding-top: 25px;
}
eox-layout-item .title {
  font-weight: bold;
  font-family: var(--card-title-font);
}
eox-layout-item .result-action {
  position: absolute;
  top: 20px;
  right: 20px;
  background: #ffffffbb;
  padding: 8px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
}
ul#results eox-layout-item.highlighted .result-action > * {
  filter: none;
}
section {
  position: relative;
  background-color: var(--_background-color);
}
nav.title-nav {
  padding-left: var(--_padding);
  padding-right: var(--_padding);
}
eox-itemfilter-range {
  display: block;
  margin-left: var(--_list-padding);
  padding-right: var(--_padding);
}
.range-wrapper {
  margin-left: var(--_list-padding);
  padding-right: var(--_padding);
}
tc-range-slider {
  width: 100%;
  --width: 100%;
}
.range-labels {
  display: flex;
  justify-content: space-between;
}
.range-before,
.range-after {
  font-size: x-small;
}

.inline-content {
  max-height: 300px;
  overflow-y: auto;
  margin-top: 4px;
  padding: 8px;
}
.inline-container-wrapper {
  width: 100%;
  position: relative;
  height: var(--inline-container-height, auto);
}
.inline-container {
  position: relative;
  align-items: center;
  border: 1px solid var(--border-color);
  border-radius: 4px;
  flex: 1;
  justify-content: space-between;
  cursor: text;
  transition: all 0.2s ease-in-out;
  display: flex;
  inline-size: 100%;
  block-size: 100%;
  overflow-x: auto;
  overflow-y: hidden;
}
[popover] {
  position: fixed;
  top: 0;
  left: 0;
  margin: 0;
  padding: 0;
  border: none;
}
.input-container {
  display: flex;
  flex: 1;
  align-items: center;
}
.input-container input,
.input-container input:focus {
  height: 100%;
  border: none;
  outline: none;
  border: 0;
  min-width: 25%;
}
.button-container {
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  right: 1px;
  top: 5px;
  height: calc(100% - 10px);
  width: 34px;
  background: white;
}
button.icon {
  color: #004170;
  height: 24px;
  font-size: large;
  width: unset;
}
-container-results::-webkit-scrollbar,
.inline-container::-webkit-scrollbar,
.inline-content::-webkit-scrollbar,
form#itemfilter > div::-webkit-scrollbar {
  inline-size: 0.4rem;
  block-size: 0.4rem;
}
-container-results::-webkit-scrollbar-thumb,
.inline-container::-webkit-scrollbar-thumb,
.inline-content::-webkit-scrollbar-thumb,
form#itemfilter > div::-webkit-scrollbar-thumb {
  background: lightgrey;
  border-radius: 1rem;
  cursor: default;
}
.inline-container:is(:hover,:focus)::-webkit-scrollbar-thumb,
.inline-content:is(:hover,:focus)::-webkit-scrollbar-thumb,
form#itemfilter > div:is(:hover,:focus)::-webkit-scrollbar-thumb {
  background: var(--outline);
}
form#itemfilter > div::-webkit-scrollbar-thumb {
  background: transparent; 
}
.hidden {
  height: 0;
  padding: 0;
  border: none;
}
.hidden:hover {
  border: none;
}
.autocomplete-container,
.text-container {
  position: relative;
  align-items: center;
  width: 100%;
  box-sizing: border-box;
  justify-content: space-between;
  cursor: text;
}
.autocomplete-container .field input,
.text-container .field input {
  background: none !important;
  border-block-end-color: var(--outline);
  border-radius: 0 !important;
  box-shadow: none !important;
}
.autocomplete-container-wrapper,
.text-container-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  flex: 1;
  overflow-x: auto;
  -ms-overflow-style: none;
  scrollbar-width: none;
}
.autocomplete-container-wrapper::-webkit-scrollbar {
  display: none;
}
.chip-wrapper {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
.chip-wrapper::-webkit-scrollbar {
  display: none;
  width: 0;
  background: transparent;
}
.autocomplete-input,
.text-input {
  flex: 1;
  border: 1px solid var(--border-color);
  outline: none;
  box-sizing: border-box;
  margin-top: 0 !important;
  margin-bottom: 0 !important;
  min-width: 150px;
}
input[type="text"].text-input,
input[type="text"].autocomplete-input {
  padding: 9px 6px !important;
  border-radius: 4px;
}
.text-input:invalid {
  border: 1px solid red;
}
.selected-items {
  display: flex;
  flex-wrap: nowrap;
  gap: 4px;
}
.select li,
.multiselect li,
eox-itemfilter-results li {
  border-radius: .5rem !important;
  display: flex;
  justify-content: space-between;
  min-block-size: 32px !important;
  height: auto;
}
.select li label,
.multiselect li label {
  min-width: 0;
  max-width: 100%;
}
.select li label .title,
.multiselect li label .title {
  flex: 1;
  min-width: 0;
  max-width: 100%;
  width: 100%;
  overflow: visible;
}
.select li label .title .title-text,
.multiselect li label .title .title-text {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
  max-width: 100%;
  width: 100%;
}
.select li:hover,
.multiselect li:hover,
eox-itemfilter-results li:hover,
details summary:hover {
  background: var(--item-hover-color);
}
eox-itemfilter-results li.highlighted {
  background: var(--item-select-color);
}
mark.highlight {
  all: inherit;
  display: inline;
  background: yellow;
  color: black;
}
.selected-item span {
  margin-right: 8px;
}
.selected-item button {
  background: none;
  border: none;
  color: #fff;
  cursor: pointer;
  font-size: 16px;
  line-height: 1;
}
.multiselect-container,
.select-container {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.multiselect-container label,
.select-container label {
  display: flex;
  align-items: center;
  cursor: pointer;
}
.multiselect-container input,
.select-container input {
  margin-right: 8px;
  max-width: 170px;
}
.select-overflow {
  max-height: calc(32px * var(--select-filter-max-items));
  overflow-y: auto;
}
.chip-title strong {
  font-weight: 500;
}
.chip-wrapper {
  max-width: 100%;
  overflow-x: scroll;
}
.chip-container {
  display: flex;
  flex: 0;
  align-items: center;
  height: var(--inline-container-height, auto);
}
.chip {
  white-space: nowrap;
  max-height: calc(var(--inline-container-height, auto) - .5rem);
}
.input-container.field {
  min-width: 10rem;
}
.input-container.dirty-filter-input {
  margin-left: 25px;
}
.error-validation {
  position: relative;
  color: #ba1a1a !important;
  font-size: x-small;
}
.row {
  display: flex;
  flex-direction: row;
  gap: 8px;
}
@media (prefers-color-scheme: dark) {
  .error-validation {
    color: #ffb4ab !important;
  }
}
input {
  background-color: var(--_background-color);
}
`;var qe,Ot,zi;class Eo extends se{constructor(){super();z(this,Ot);z(this,qe,!1);this.filterObject={},this.unstyled=!1}static get properties(){return{filterObject:{attribute:!1,type:Object},unstyled:{type:Boolean}}}render(){return A`
      <style>
        ${!this.unstyled&&Fn}
      </style>

      ${I(this.filterObject.featured,()=>A`<slot name="filter"></slot>`,()=>A`<details
            @toggle="${R(this,Ot,zi)}"
            class="details-filter max-width"
            ?open=${this.filterObject.expanded||ne}
          >
            <summary
              class="square"
              @click=${()=>{xe(this,qe,!0)}}
            >
              <nav class="responsive tiny-space">
                <i class="small">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <title>chevron-right</title>
                    <path
                      d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"
                    />
                  </svg>
                </i>
                <span
                  class="title max"
                  style="${!this.filterObject.title&&"text-transform: var(--text-transform)"}"
                >
                  ${this.filterObject.title||this.filterObject.key||"Filter"}
                </span>
                <slot name="reset-button"></slot>
              </nav>
            </summary>
            <div>
              <slot name="filter"></slot>
            </div>
          </details>`)}
    `}}qe=new WeakMap,Ot=new WeakSet,zi=function(n){var i,r;if(this.dispatchEvent(new CustomEvent("details-toggled",{detail:n,bubbles:!0,composed:!0})),H(this,qe)){xe(this,qe,!1);const o=So(this,"eox-itemfilter");o&&$o(o,"details-toggled",{key:(i=this.filterObject)==null?void 0:i.key,title:(r=this.filterObject)==null?void 0:r.title},n)}};customElements.define("eox-itemfilter-expandcontainer",Eo);function Ce(e){return Array.isArray?Array.isArray(e):Ui(e)==="[object Array]"}function jo(e){if(typeof e=="string")return e;if(typeof e=="bigint")return e.toString();const t=e+"";return t=="0"&&1/e==-1/0?"-0":t}function yn(e){return e==null?"":jo(e)}function U(e){return typeof e=="string"}function Ct(e){return typeof e=="number"}function Oo(e){return e===!0||e===!1||Bo(e)&&Ui(e)=="[object Boolean]"}function qi(e){return typeof e=="object"}function Bo(e){return qi(e)&&e!==null}function Q(e){return e!=null}function _t(e){return!e.trim().length}function Ui(e){return e==null?e===void 0?"[object Undefined]":"[object Null]":Object.prototype.toString.call(e)}const Po="Incorrect 'index' type",bn="Invalid doc index: must be a non-negative integer within the bounds of the docs array",Io=e=>`Invalid value for key ${e}`,No=e=>`Pattern length exceeds max of ${e}.`,Ho=e=>`Missing ${e} property in key`,Fo=e=>`Property 'weight' in key '${e}' must be a positive integer`,zo="Fuse.match does not support useTokenSearch: token search requires corpus-level statistics (df, fieldCount) that a one-off string comparison does not have. Use new Fuse(...).search(...) instead.",Mi=Object.prototype.hasOwnProperty;var qo=class{constructor(e){this._keys=[],this._keyMap={};let t=0;e.forEach(n=>{const i=Ki(n);this._keys.push(i),this._keyMap[i.id]=i,t+=i.weight}),this._keys.forEach(n=>{n.weight/=t})}get(e){return this._keyMap[e]}keys(){return this._keys}toJSON(){return JSON.stringify(this._keys)}};function Ki(e){let t=null,n=null,i=null,r=1,o=null;if(U(e)||Ce(e))i=e,t=Si(e),n=Mt(e);else{if(!Mi.call(e,"name"))throw new Error(Ho("name"));const a=e.name;if(i=a,Mi.call(e,"weight")&&e.weight!==void 0&&(r=e.weight,r<=0))throw new Error(Fo(Mt(a)));t=Si(a),n=Mt(a),o=e.getFn??null}return{path:t,id:n,weight:r,src:i,getFn:o}}function Si(e){return Ce(e)?e:e.split(".")}function Mt(e){return Ce(e)?e.join("."):e}function Uo(e,t){const n=[];let i=!1;const r=(o,a,l,u)=>{if(Q(o))if(!a[l])n.push(u!==void 0?{v:o,i:u}:o);else{const h=o[a[l]];if(!Q(h))return;if(l===a.length-1&&(U(h)||Ct(h)||Oo(h)||typeof h=="bigint"))n.push(u!==void 0?{v:yn(h),i:u}:yn(h));else if(Ce(h)){i=!0;for(let f=0,p=h.length;f<p;f+=1)r(h[f],a,l+1,f)}else a.length&&r(h,a,l+1,u)}};return r(e,U(t)?t.split("."):t,0),i?n:n[0]}const Ko={includeMatches:!1,findAllMatches:!1,minMatchCharLength:1},Wo={isCaseSensitive:!1,ignoreDiacritics:!1,includeScore:!1,keys:[],shouldSort:!0,sortFn:(e,t)=>e.score===t.score?e.idx<t.idx?-1:1:e.score<t.score?-1:1},Vo={location:0,threshold:.6,distance:100},Go={useExtendedSearch:!1,useTokenSearch:!1,tokenize:void 0,tokenMatch:"any",getFn:Uo,ignoreLocation:!1,ignoreFieldNorm:!1,fieldNormWeight:1},M=Object.freeze({...Wo,...Ko,...Vo,...Go});function Yo(e){return e>=9&&e<=13||e===32||e===160}function Xo(e=1,t=3){const n=new Map,i=Math.pow(10,t);return{get(r){let o=0,a=!1;for(let u=0;u<r.length;u++)Yo(r.charCodeAt(u))?a=!1:a||(o++,a=!0);if(o===0&&(o=1),n.has(o))return n.get(o);const l=Math.round(i/Math.pow(o,.5*e))/i;return n.set(o,l),l},clear(){n.clear()}}}var zn=class{constructor({getFn:e=M.getFn,fieldNormWeight:t=M.fieldNormWeight}={}){this.norm=Xo(t,3),this.getFn=e,this.isCreated=!1,this.docs=[],this.keys=[],this._keysMap={},this.setIndexRecords()}setSources(e=[]){this.docs=e}setIndexRecords(e=[]){this.records=e}setKeys(e=[]){this.keys=e,this._keysMap={},e.forEach((t,n)=>{this._keysMap[t.id]=n})}create(){if(this.isCreated||!this.docs.length)return;this.isCreated=!0;const e=this.docs.length;this.records=new Array(e);let t=0;if(U(this.docs[0]))for(let n=0;n<e;n++){const i=this._createStringRecord(this.docs[n],n);i&&(this.records[t++]=i)}else for(let n=0;n<e;n++)this.records[t++]=this._createObjectRecord(this.docs[n],n);this.records.length=t,this.norm.clear()}add(e,t){if(!Number.isInteger(t)||t<0)throw new Error(bn);if(U(e)){const i=this._createStringRecord(e,t);return i&&this.records.push(i),i}const n=this._createObjectRecord(e,t);return this.records.push(n),n}removeAt(e){if(!Number.isInteger(e)||e<0)throw new Error(bn);for(let t=0,n=this.records.length;t<n;t+=1)if(this.records[t].i===e){this.records.splice(t,1);break}for(let t=0,n=this.records.length;t<n;t+=1)this.records[t].i>e&&(this.records[t].i-=1)}removeAll(e){const t=new Set;for(const i of e)Number.isInteger(i)&&i>=0&&t.add(i);if(t.size===0)return;this.records=this.records.filter(i=>!t.has(i.i));const n=Array.from(t).sort((i,r)=>i-r);for(const i of this.records){let r=0,o=n.length;for(;r<o;){const a=r+o>>>1;n[a]<i.i?r=a+1:o=a}i.i-=r}}getValueForItemAtKeyId(e,t){return e[this._keysMap[t]]}size(){return this.records.length}_createStringRecord(e,t){return!Q(e)||_t(e)?null:{v:e,i:t,n:this.norm.get(e)}}_createObjectRecord(e,t){const n={i:t,$:{}};for(let i=0,r=this.keys.length;i<r;i++){const o=this.keys[i],a=o.getFn?o.getFn(e):this.getFn(e,o.path);if(Q(a)){if(Ce(a)){const l=[];for(let u=0,h=a.length;u<h;u+=1){const f=a[u];if(Q(f)){if(U(f)){if(!_t(f)){const p={v:f,i:u,n:this.norm.get(f)};l.push(p)}}else if(Q(f.v)){const p=U(f.v)?f.v:yn(f.v);if(!_t(p)){const g={v:p,i:f.i,n:this.norm.get(p)};l.push(g)}}}}n.$[i]=l}else if(U(a)&&!_t(a)){const l={v:a,n:this.norm.get(a)};n.$[i]=l}}}return n}toJSON(){return{keys:this.keys.map(({getFn:e,...t})=>t),records:this.records}}};function Wi(e,t,{getFn:n=M.getFn,fieldNormWeight:i=M.fieldNormWeight}={}){const r=new zn({getFn:n,fieldNormWeight:i});return r.setKeys(e.map(Ki)),r.setSources(t),r.create(),r}function Zo(e,{getFn:t=M.getFn,fieldNormWeight:n=M.fieldNormWeight}={}){const{keys:i,records:r}=e,o=new zn({getFn:t,fieldNormWeight:n});return o.setKeys(i),o.setIndexRecords(r),o}function Qo(e=[],t=M.minMatchCharLength){const n=[];let i=-1,r=-1,o=0;for(let a=e.length;o<a;o+=1){const l=e[o];l&&i===-1?i=o:!l&&i!==-1&&(r=o-1,r-i+1>=t&&n.push([i,r]),i=-1)}return e[o-1]&&o-i>=t&&n.push([i,o-1]),n}function Jo(e,t,n,{location:i=M.location,distance:r=M.distance,threshold:o=M.threshold,findAllMatches:a=M.findAllMatches,minMatchCharLength:l=M.minMatchCharLength,includeMatches:u=M.includeMatches,ignoreLocation:h=M.ignoreLocation}={}){if(t.length>32)throw new Error(No(32));const f=t.length,p=e.length,g=Math.max(0,Math.min(i,p));let m=o,v=g;const b=(D,P)=>{const W=D/f;if(h)return W;const $e=Math.abs(g-P);return r?W+$e/r:$e?1:W},C=l>1||u,_=C?Array(p):[];let $;for(;($=e.indexOf(t,v))>-1;){const D=b(0,$);if(m=Math.min(D,m),v=$+f,C){let P=0;for(;P<f;)_[$+P]=1,P+=1}}v=-1;let L=[],j=1,Z=0,N=f+p;const me=1<<f-1;for(let D=0;D<f;D+=1){let P=0,W=N;for(;P<W;)b(D,g+W)<=m?P=W:N=W,W=Math.floor((N-P)/2+P);N=W;let $e=Math.max(1,g-W+1);const Ye=a?p:Math.min(g+W,p)+f,ye=Array(Ye+2);ye[Ye+1]=(1<<D)-1;for(let J=Ye;J>=$e;J-=1){const Xe=J-1,Yt=n[e[Xe]];if(ye[J]=(ye[J+1]<<1|1)&Yt,D&&(ye[J]|=(L[J+1]|L[J])<<1|1|L[J+1]),ye[J]&me&&(j=b(D,Xe),j<=m)){if(m=j,v=Xe,Z=D,v<=g)break;$e=Math.max(1,2*g-v)}}if(b(D+1,g)>m)break;L=ye}if(C&&v>=0){const D=Math.min(p-1,v+f-1+Z);for(let P=v;P<=D;P+=1)n[e[P]]&&(_[P]=1)}const oe={isMatch:v>=0,score:Math.max(.001,j)};if(C){const D=Qo(_,l);D.length?u&&(oe.indices=D):oe.isMatch=!1}return oe}function ea(e){const t={};for(let n=0,i=e.length;n<i;n+=1){const r=e.charAt(n);t[r]=(t[r]||0)|1<<i-n-1}return t}function qn(e){if(e.length<=1)return e;e.sort((n,i)=>n[0]-i[0]||n[1]-i[1]);const t=[e[0]];for(let n=1,i=e.length;n<i;n+=1){const r=t[t.length-1],o=e[n];o[0]<=r[1]+1?r[1]=Math.max(r[1],o[1]):t.push(o)}return t}const Vi={ł:"l",Ł:"L",đ:"d",Đ:"D",ø:"o",Ø:"O",ħ:"h",Ħ:"H",ŧ:"t",Ŧ:"T",ı:"i",ß:"ss"},ta=new RegExp("["+Object.keys(Vi).join("")+"]","g"),tt=typeof String.prototype.normalize=="function"?e=>e.normalize("NFD").replace(/[\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u08D3-\u08E1\u08E3-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962\u0963\u0981-\u0983\u09BC\u09BE-\u09C4\u09C7\u09C8\u09CB-\u09CD\u09D7\u09E2\u09E3\u09FE\u0A01-\u0A03\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81-\u0A83\u0ABC\u0ABE-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AE2\u0AE3\u0AFA-\u0AFF\u0B01-\u0B03\u0B3C\u0B3E-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B56\u0B57\u0B62\u0B63\u0B82\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD7\u0C00-\u0C04\u0C3E-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C81-\u0C83\u0CBC\u0CBE-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0D00-\u0D03\u0D3B\u0D3C\u0D3E-\u0D44\u0D46-\u0D48\u0D4A-\u0D4D\u0D57\u0D62\u0D63\u0D82\u0D83\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DF2\u0DF3\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB4-\u0EB9\u0EBB\u0EBC\u0EC8-\u0ECD\u0F18\u0F19\u0F35\u0F37\u0F39\u0F3E\u0F3F\u0F71-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102B-\u103E\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109D\u135D-\u135F\u1712-\u1714\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4-\u17D3\u17DD\u180B-\u180D\u1885\u1886\u18A9\u1920-\u192B\u1930-\u193B\u1A17-\u1A1B\u1A55-\u1A5E\u1A60-\u1A7C\u1A7F\u1AB0-\u1ABE\u1B00-\u1B04\u1B34-\u1B44\u1B6B-\u1B73\u1B80-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BF3\u1C24-\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE8\u1CED\u1CF2-\u1CF4\u1CF7-\u1CF9\u1DC0-\u1DF9\u1DFB-\u1DFF\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA823-\uA827\uA880\uA881\uA8B4-\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA953\uA980-\uA983\uA9B3-\uA9C0\uA9E5\uAA29-\uAA36\uAA43\uAA4C\uAA4D\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEB-\uAAEF\uAAF5\uAAF6\uABE3-\uABEA\uABEC\uABED\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F]/g,"").replace(ta,t=>Vi[t]):e=>e;var Un=class{constructor(e,{location:t=M.location,threshold:n=M.threshold,distance:i=M.distance,includeMatches:r=M.includeMatches,findAllMatches:o=M.findAllMatches,minMatchCharLength:a=M.minMatchCharLength,isCaseSensitive:l=M.isCaseSensitive,ignoreDiacritics:u=M.ignoreDiacritics,ignoreLocation:h=M.ignoreLocation}={}){if(this.options={location:t,threshold:n,distance:i,includeMatches:r,findAllMatches:o,minMatchCharLength:a,isCaseSensitive:l,ignoreDiacritics:u,ignoreLocation:h},e=l?e:e.toLowerCase(),e=u?tt(e):e,this.pattern=e,this.chunks=[],!this.pattern.length)return;const f=(g,m)=>{this.chunks.push({pattern:g,alphabet:ea(g),startIndex:m})},p=this.pattern.length;if(p>32){let g=0;const m=p%32,v=p-m;for(;g<v;)f(this.pattern.substr(g,32),g),g+=32;if(m){const b=p-32;f(this.pattern.substr(b),b)}}else f(this.pattern,0)}searchIn(e){const{isCaseSensitive:t,ignoreDiacritics:n,includeMatches:i}=this.options;if(e=t?e:e.toLowerCase(),e=n?tt(e):e,this.pattern===e){if(e.length<this.options.minMatchCharLength)return{isMatch:!1,score:1};const v={isMatch:!0,score:0};return i&&(v.indices=[[0,e.length-1]]),v}const{location:r,distance:o,threshold:a,findAllMatches:l,minMatchCharLength:u,ignoreLocation:h}=this.options,f=[];let p=0,g=!1;this.chunks.forEach(({pattern:v,alphabet:b,startIndex:C})=>{const{isMatch:_,score:$,indices:L}=Jo(e,v,b,{location:r+C,distance:o,threshold:a,findAllMatches:l,minMatchCharLength:u,includeMatches:i,ignoreLocation:h});_&&(g=!0),p+=$,_&&L&&f.push(...L)});const m={isMatch:g,score:g?p/this.chunks.length:1};return g&&i&&(m.indices=qn(f)),m}};const na=new Set(["fuzzy","include"]);function ia(e){return e.startsWith("inverse")}const vn=[{type:"exact",multiRegex:/^="(.*)"$/,singleRegex:/^=(.*)$/,create:e=>({type:"exact",search(t){const n=t===e;return{isMatch:n,score:n?0:1,indices:[0,e.length-1]}}})},{type:"include",multiRegex:/^'"(.*)"$/,singleRegex:/^'(.*)$/,create:e=>({type:"include",search(t){let n=0,i;const r=[],o=e.length;for(;(i=t.indexOf(e,n))>-1;)n=i+o,r.push([i,n-1]);const a=!!r.length;return{isMatch:a,score:a?0:1,indices:r}}})},{type:"prefix-exact",multiRegex:/^\^"(.*)"$/,singleRegex:/^\^(.*)$/,create:e=>({type:"prefix-exact",search(t){const n=t.startsWith(e);return{isMatch:n,score:n?0:1,indices:[0,e.length-1]}}})},{type:"inverse-prefix-exact",multiRegex:/^!\^"(.*)"$/,singleRegex:/^!\^(.*)$/,create:e=>({type:"inverse-prefix-exact",search(t){const n=!t.startsWith(e);return{isMatch:n,score:n?0:1,indices:[0,t.length-1]}}})},{type:"inverse-suffix-exact",multiRegex:/^!"(.*)"\$$/,singleRegex:/^!(.*)\$$/,create:e=>({type:"inverse-suffix-exact",search(t){const n=!t.endsWith(e);return{isMatch:n,score:n?0:1,indices:[0,t.length-1]}}})},{type:"suffix-exact",multiRegex:/^"(.*)"\$$/,singleRegex:/^(.*)\$$/,create:e=>({type:"suffix-exact",search(t){const n=t.endsWith(e);return{isMatch:n,score:n?0:1,indices:[t.length-e.length,t.length-1]}}})},{type:"inverse-exact",multiRegex:/^!"(.*)"$/,singleRegex:/^!(.*)$/,create:e=>({type:"inverse-exact",search(t){const n=t.indexOf(e)===-1;return{isMatch:n,score:n?0:1,indices:[0,t.length-1]}}})},{type:"fuzzy",multiRegex:/^"(.*)"$/,singleRegex:/^(.*)$/,create:(e,t={})=>{const n=new Un(e,{location:t.location??M.location,threshold:t.threshold??M.threshold,distance:t.distance??M.distance,includeMatches:t.includeMatches??M.includeMatches,findAllMatches:t.findAllMatches??M.findAllMatches,minMatchCharLength:t.minMatchCharLength??M.minMatchCharLength,isCaseSensitive:t.isCaseSensitive??M.isCaseSensitive,ignoreDiacritics:t.ignoreDiacritics??M.ignoreDiacritics,ignoreLocation:t.ignoreLocation??M.ignoreLocation});return{type:"fuzzy",search(i){return n.searchIn(i)}}}}],$i=vn.length,ra="\0",sa="|";function oa(e){const t=[],n=e.length;let i=0;for(;i<n;){for(;i<n&&e[i]===" ";)i++;if(i>=n)break;let r=i;for(;r<n&&e[r]!==" "&&e[r]!=='"';)r++;if(r<n&&e[r]==='"'){for(r++;r<n;){if(e[r]==='"'){const o=r+1;if(o>=n||e[o]===" "){r++;break}if(e[o]==="$"&&(o+1>=n||e[o+1]===" ")){r+=2;break}}r++}t.push(e.substring(i,r)),i=r}else{for(;r<n&&e[r]!==" ";)r++;t.push(e.substring(i,r)),i=r}}return t}function Li(e,t){const n=e.match(t);return n?n[1]:null}function aa(e,t={}){return e.replace(/\\\|/g,ra).split(sa).map(n=>{const i=oa(n.replace(/\u0000/g,"|").trim()).filter(o=>o&&!!o.trim()),r=[];for(let o=0,a=i.length;o<a;o+=1){const l=i[o];let u=!1,h=-1;for(;!u&&++h<$i;){const f=vn[h],p=Li(l,f.multiRegex);p&&(r.push(f.create(p,t)),u=!0)}if(!u)for(h=-1;++h<$i;){const f=vn[h],p=Li(l,f.singleRegex);if(p){r.push(f.create(p,t));break}}}return r})}var la=class{constructor(e,{isCaseSensitive:t=M.isCaseSensitive,ignoreDiacritics:n=M.ignoreDiacritics,includeMatches:i=M.includeMatches,minMatchCharLength:r=M.minMatchCharLength,ignoreLocation:o=M.ignoreLocation,findAllMatches:a=M.findAllMatches,location:l=M.location,threshold:u=M.threshold,distance:h=M.distance}={}){this.query=null,this.options={isCaseSensitive:t,ignoreDiacritics:n,includeMatches:i,minMatchCharLength:r,findAllMatches:a,ignoreLocation:o,location:l,threshold:u,distance:h},e=t?e:e.toLowerCase(),e=n?tt(e):e,this.pattern=e,this.query=aa(this.pattern,this.options)}static condition(e,t){return t.useExtendedSearch}searchIn(e){const t=this.query;if(!t)return{isMatch:!1,score:1};const{includeMatches:n,isCaseSensitive:i,ignoreDiacritics:r}=this.options;e=i?e:e.toLowerCase(),e=r?tt(e):e;let o=0;const a=[];let l=0,u=!1;for(let h=0,f=t.length;h<f;h+=1){const p=t[h];a.length=0,o=0,u=!1;for(let g=0,m=p.length;g<m;g+=1){const v=p[g],{isMatch:b,indices:C,score:_}=v.search(e);if(b)o+=1,l+=_,ia(v.type)&&(u=!0),n&&(na.has(v.type)?a.push(...C):a.push(C));else{l=0,o=0,a.length=0,u=!1;break}}if(o){const g={isMatch:!0,score:l/o};return u&&(g.hasInverse=!0),n&&(g.indices=qn(a)),g}}return{isMatch:!1,score:1}}};const wn=[];function Kn(...e){wn.push(...e)}function St(e,t){for(let n=0,i=wn.length;n<i;n+=1){const r=wn[n];if(r.condition(e,t))return new r(e,t)}return new Un(e,t)}const $t={AND:"$and",OR:"$or"},xn={PATH:"$path",PATTERN:"$val"},_n=e=>!!(e[$t.AND]||e[$t.OR]),ca=e=>!!e[xn.PATH],ua=e=>!Ce(e)&&qi(e)&&!_n(e),Ri=e=>({[$t.AND]:Object.keys(e).map(t=>({[t]:e[t]}))});function Gi(e,t,{auto:n=!0}={}){const i=r=>{if(U(r)){const u={keyId:null,pattern:r};return n&&(u.searcher=St(r,t)),u}const o=Object.keys(r),a=ca(r);if(!a&&o.length>1&&!_n(r))return i(Ri(r));if(ua(r)){const u=a?r[xn.PATH]:o[0],h=a?r[xn.PATTERN]:r[u];if(!U(h))throw new Error(Io(u));const f={keyId:Mt(u),pattern:h};return n&&(f.searcher=St(h,t)),f}const l={children:[],operator:o[0]};return o.forEach(u=>{const h=r[u];Ce(h)&&h.forEach(f=>{l.children.push(i(f))})}),l};return _n(e)||(e=Ri(e)),i(e)}function An(e,{ignoreFieldNorm:t=M.ignoreFieldNorm}){let n=1;return e.forEach(({key:i,norm:r,score:o})=>{const a=i?i.weight:null;n*=Math.pow(o===0&&a?Number.EPSILON:o,(a||1)*(t?1:r))}),n}function ha(e,{ignoreFieldNorm:t=M.ignoreFieldNorm}){e.forEach(n=>{n.score=An(n.matches,{ignoreFieldNorm:t})})}var fa=class{constructor(e,t){this.limit=e,this.heap=[],this.comparator=t}get size(){return this.heap.length}insert(e){this.size<this.limit?(this.heap.push(e),this._bubbleUp(this.size-1)):this.comparator(e,this.heap[0])<0&&(this.heap[0]=e,this._sinkDown(0))}extractSorted(){return this.heap.sort(this.comparator)}_bubbleUp(e){const t=this.heap;for(;e>0;){const n=e-1>>1;if(this.comparator(t[e],t[n])<=0)break;const i=t[e];t[e]=t[n],t[n]=i,e=n}}_sinkDown(e){const t=this.heap,n=t.length;let i=e;do{e=i;const r=2*e+1,o=2*e+2;if(r<n&&this.comparator(t[r],t[i])>0&&(i=r),o<n&&this.comparator(t[o],t[i])>0&&(i=o),i!==e){const a=t[e];t[e]=t[i],t[i]=a}}while(i!==e)}};function da(e){const t=[];return e.matches.forEach(n=>{if(!Q(n.indices)||!n.indices.length)return;const i={indices:n.indices,value:n.value};n.key&&(i.key=n.key.id),n.idx>-1&&(i.refIndex=n.idx),t.push(i)}),t}function pa(e,t,{includeMatches:n=M.includeMatches,includeScore:i=M.includeScore}={}){return e.map(r=>{const{idx:o}=r,a={item:t[o],refIndex:o};return n&&(a.matches=da(r)),i&&(a.score=r.score),a})}const ga=/[\p{L}\p{M}\p{N}_]+/gu,Ti=new WeakSet;function ma(e){Ti.has(e)||(Ti.add(e),console.warn(`[Fuse] tokenize regex ${e} lacks the global flag; only the first match per text will be returned. Add the 'g' flag.`))}function ya(e){if(typeof e=="function"){let t=!1;return n=>{const i=e(n);if(!t&&(t=!0,!Array.isArray(i)||i.some(r=>typeof r!="string")))throw new Error(`[Fuse] tokenize function must return string[]; received ${Array.isArray(i)?"array containing non-strings":typeof i}.`);return i}}return e instanceof RegExp?(e.global||ma(e),t=>t.match(e)||[]):t=>t.match(ga)||[]}function Cn({isCaseSensitive:e=!1,ignoreDiacritics:t=!1,tokenize:n}={}){const i=ya(n);return{tokenize(r){return e||(r=r.toLowerCase()),t&&(r=tt(r)),i(r)}}}var ba=class{static condition(e,t){return t.useTokenSearch}constructor(e,t){this.options=t,this.analyzer=Cn({isCaseSensitive:t.isCaseSensitive,ignoreDiacritics:t.ignoreDiacritics,tokenize:t.tokenize});const n=this.analyzer.tokenize(e),{df:i,fieldCount:r}=t._invertedIndex;this.termSearchers=[],this.idfWeights=[];for(const o of n){this.termSearchers.push(new Un(o,{location:t.location,threshold:t.threshold,distance:t.distance,includeMatches:t.includeMatches,findAllMatches:t.findAllMatches,minMatchCharLength:t.minMatchCharLength,isCaseSensitive:t.isCaseSensitive,ignoreDiacritics:t.ignoreDiacritics,ignoreLocation:!0}));const a=i.get(o)||0,l=Math.log(1+(r-a+.5)/(a+.5));this.idfWeights.push(l)}this.combineAll=t.tokenMatch==="all",this.numTerms=this.termSearchers.length,this.useMask=this.numTerms<=31}searchIn(e){if(!this.termSearchers.length)return{isMatch:!1,score:1};const t=[];let n=0,i=0,r=0,o=0;const a=this.combineAll&&!this.useMask?new Set:null;for(let h=0;h<this.termSearchers.length;h++){const f=this.termSearchers[h].searchIn(e),p=this.idfWeights[h];i+=p,f.isMatch&&(r++,n+=p*(1-f.score),f.indices&&t.push(...f.indices),this.combineAll&&(this.useMask?o|=1<<h:a.add(h)))}if(r===0)return{isMatch:!1,score:1};const l=i>0?1-n/i:0,u={isMatch:!0,score:Math.max(.001,l)};return this.options.includeMatches&&t.length&&(u.indices=qn(t)),this.combineAll&&(this.useMask?u.matchedMask=o:u.matchedTerms=a,u.termCount=this.numTerms),u}};function hn(e,t,n,i){const r=i.tokenize(t);if(!r.length)return;e.fieldCount++,e.docFieldCount.set(n,(e.docFieldCount.get(n)||0)+1);const o=new Set(r);let a=e.docTermFieldHits.get(n);a||(a=new Map,e.docTermFieldHits.set(n,a));for(const l of o)a.set(l,(a.get(l)||0)+1),e.df.set(l,(e.df.get(l)||0)+1)}function Yi(e,t,n,i){const{i:r,v:o,$:a}=t;if(o!==void 0){hn(e,o,r,i);return}if(a)for(let l=0;l<n;l++){const u=a[l];if(u)if(Array.isArray(u))for(const h of u)hn(e,h.v,r,i);else hn(e,u.v,r,i)}}function va(e,t,n){const i={fieldCount:0,df:new Map,docFieldCount:new Map,docTermFieldHits:new Map};for(const r of e)Yi(i,r,t,n);return i}function wa(e,t,n,i){Yi(e,t,n,i)}function xa(e,t){const n=e.docFieldCount.get(t);if(n===void 0)return;e.fieldCount-=n,e.docFieldCount.delete(t);const i=e.docTermFieldHits.get(t);if(i){for(const[r,o]of i){const a=(e.df.get(r)||0)-o;a<=0?e.df.delete(r):e.df.set(r,a)}e.docTermFieldHits.delete(t)}}function ki(e,t){if(t.length===0)return;const n=Array.from(new Set(t)).sort((l,u)=>l-u);for(const l of n)xa(e,l);const i=l=>{let u=0,h=n.length;for(;u<h;){const f=u+h>>>1;n[f]<l?u=f+1:h=f}return l-u},r=n[0],o=new Map;for(const[l,u]of e.docFieldCount)o.set(l>r?i(l):l,u);e.docFieldCount=o;const a=new Map;for(const[l,u]of e.docTermFieldHits)a.set(l>r?i(l):l,u);e.docTermFieldHits=a}var Me=class{constructor(e,t,n){this.options={...M,...t},this.options.useExtendedSearch,this.options.useTokenSearch,this._keyStore=new qo(this.options.keys),this._docs=e,this._myIndex=null,this._invertedIndex=null,this.setCollection(e,n),this._lastQuery=null,this._lastSearcher=null}_getSearcher(e){if(this._lastQuery===e)return this._lastSearcher;const t=St(e,this._invertedIndex?{...this.options,_invertedIndex:this._invertedIndex}:this.options);return this._lastQuery=e,this._lastSearcher=t,t}setCollection(e,t){if(this._docs=e,t&&!(t instanceof zn))throw new Error(Po);if(this._myIndex=t||Wi(this.options.keys,this._docs,{getFn:this.options.getFn,fieldNormWeight:this.options.fieldNormWeight}),this.options.useTokenSearch){const n=Cn({isCaseSensitive:this.options.isCaseSensitive,ignoreDiacritics:this.options.ignoreDiacritics,tokenize:this.options.tokenize});this._invertedIndex=va(this._myIndex.records,this._myIndex.keys.length,n)}this._invalidateSearcherCache()}add(e){if(!Q(e))return;this._docs.push(e);const t=this._myIndex.add(e,this._docs.length-1);if(this._invertedIndex&&t){const n=Cn({isCaseSensitive:this.options.isCaseSensitive,ignoreDiacritics:this.options.ignoreDiacritics,tokenize:this.options.tokenize});wa(this._invertedIndex,t,this._myIndex.keys.length,n)}this._invalidateSearcherCache()}remove(e=()=>!1){const t=[],n=[];for(let i=0,r=this._docs.length;i<r;i+=1)e(this._docs[i],i)&&(t.push(this._docs[i]),n.push(i));if(n.length){this._invertedIndex&&ki(this._invertedIndex,n);const i=new Set(n);this._docs=this._docs.filter((r,o)=>!i.has(o)),this._myIndex.removeAll(n),this._invalidateSearcherCache()}return t}removeAt(e){if(!Number.isInteger(e)||e<0||e>=this._docs.length)throw new Error(bn);this._invertedIndex&&ki(this._invertedIndex,[e]);const t=this._docs.splice(e,1)[0];return this._myIndex.removeAt(e),this._invalidateSearcherCache(),t}_invalidateSearcherCache(){this._lastQuery=null,this._lastSearcher=null}getIndex(){return this._myIndex}_normalizedKeys(){return this._myIndex.keys.map(e=>this._keyStore.get(e.id)||e)}search(e,t){const{limit:n=-1}=t||{},{includeMatches:i,includeScore:r,shouldSort:o,sortFn:a,ignoreFieldNorm:l}=this.options;if(U(e)&&!e.trim()){let g=this._docs.map((m,v)=>({item:m,refIndex:v}));return Ct(n)&&n>-1&&(g=g.slice(0,n)),g}const u=o&&Ct(n)&&n>0&&U(e),h=a,f=(g,m)=>h(g,m)||g.idx-m.idx;let p;if(u){const g=new fa(n,f);U(this._docs[0])?this._searchStringList(e,{heap:g,ignoreFieldNorm:l}):this._searchObjectList(e,{heap:g,ignoreFieldNorm:l}),p=g.extractSorted()}else p=U(e)?U(this._docs[0])?this._searchStringList(e):this._searchObjectList(e):this._searchLogical(e),ha(p,{ignoreFieldNorm:l}),o&&p.sort(U(e)?f:h),Ct(n)&&n>-1&&(p=p.slice(0,n));return pa(p,this._docs,{includeMatches:i,includeScore:r})}_searchStringList(e,{heap:t,ignoreFieldNorm:n}={}){const i=this._getSearcher(e),r=this.options.useTokenSearch&&this.options.tokenMatch==="all",{records:o}=this._myIndex,a=t?null:[];return o.forEach(({v:l,i:u,n:h})=>{if(!Q(l))return;const f=i.searchIn(l);if(f.isMatch){const p={score:f.score,value:l,norm:h,indices:f.indices};r&&(p.matchedMask=f.matchedMask,p.matchedTerms=f.matchedTerms,p.termCount=f.termCount);const g=[p];if(!r||this._coversAllTokens(g)){const m={item:l,idx:u,matches:g};t?(m.score=An(m.matches,{ignoreFieldNorm:n}),t.insert(m)):a.push(m)}}}),a}_searchLogical(e){const t=Gi(e,this.options),n=this._normalizedKeys(),i=(l,u,h)=>{if(!("children"in l)){const{keyId:m,searcher:v}=l;let b;return m===null?(b=[],n.forEach((C,_)=>{b.push(...this._findMatches({key:C,value:u[_],searcher:v}))})):b=this._findMatches({key:this._keyStore.get(m),value:this._myIndex.getValueForItemAtKeyId(u,m),searcher:v}),b&&b.length?[{idx:h,item:u,matches:b}]:[]}const{children:f,operator:p}=l,g=[];for(let m=0,v=f.length;m<v;m+=1){const b=f[m],C=i(b,u,h);if(C.length)g.push(...C);else if(p===$t.AND)return[]}return g},r=this._myIndex.records,o=new Map,a=[];return r.forEach(({$:l,i:u})=>{if(Q(l)){const h=i(t,l,u);h.length&&(o.has(u)||(o.set(u,{idx:u,item:l,matches:[]}),a.push(o.get(u))),h.forEach(({matches:f})=>{o.get(u).matches.push(...f)}))}}),a}_searchObjectList(e,{heap:t,ignoreFieldNorm:n}={}){const i=this._getSearcher(e),r=this.options.useTokenSearch&&this.options.tokenMatch==="all",{records:o}=this._myIndex,a=this._normalizedKeys(),l=t?null:[];return o.forEach(({$:u,i:h})=>{if(!Q(u))return;const f=[];let p=!1,g=!1;if(a.forEach((m,v)=>{const b=this._findMatches({key:m,value:u[v],searcher:i});b.length?(f.push(...b),b[0].hasInverse&&(g=!0)):p=!0}),!(g&&p)&&f.length&&(!r||this._coversAllTokens(f))){const m={idx:h,item:u,matches:f};t?(m.score=An(m.matches,{ignoreFieldNorm:n}),t.insert(m)):l.push(m)}}),l}_findMatches({key:e,value:t,searcher:n}){if(!Q(t))return[];const i=[];if(Ce(t))t.forEach(({v:r,i:o,n:a})=>{if(!Q(r))return;const l=n.searchIn(r);if(l.isMatch){const u={score:l.score,key:e,value:r,idx:o,norm:a,indices:l.indices,hasInverse:l.hasInverse};l.termCount!==void 0&&(u.matchedMask=l.matchedMask,u.matchedTerms=l.matchedTerms,u.termCount=l.termCount),i.push(u)}});else{const{v:r,n:o}=t,a=n.searchIn(r);if(a.isMatch){const l={score:a.score,key:e,value:r,norm:o,indices:a.indices,hasInverse:a.hasInverse};a.termCount!==void 0&&(l.matchedMask=a.matchedMask,l.matchedTerms=a.matchedTerms,l.termCount=a.termCount),i.push(l)}}return i}_coversAllTokens(e){const t=e.length?e[0].termCount:void 0;if(t===void 0)return!0;if(t<=31){let i=0;for(let r=0;r<e.length;r++)i|=e[r].matchedMask||0;return i===2**t-1}const n=new Set;for(let i=0;i<e.length;i++){const r=e[i].matchedTerms;if(r)for(const o of r)n.add(o)}return n.size===t}};Me.version="7.5.0";Me.createIndex=Wi;Me.parseIndex=Zo;Me.config=M;Me.match=function(e,t,n){if(n&&n.useTokenSearch)throw new Error(zo);return St(e,{...M,...n}).searchIn(t)};Me.parseQuery=Gi;Kn(la);Kn(ba);Me.use=function(...e){e.forEach(t=>Kn(t))};var Wn=Me;const _a=Object.freeze({aggregateResults:void 0,autoSpreadSingle:!1,enableHighlighting:!1,externalFilter:()=>{},filterProperties:[],fuseConfig:{},inlineMode:!1,matchAllWhenEmpty:!0,showResults:!0,idProperty:"id",titleProperty:"title",subTitleProperty:void 0,imageProperty:void 0,resultSorting:void 0,expandMultipleFilters:!0,expandResults:!0,expandMultipleResults:!0}),fn=["aggregateResults","autoSpreadSingle","enableHighlighting","externalFilter","filterProperties","fuseConfig","inlineMode","matchAllWhenEmpty","showResults","titleProperty","subTitleProperty","imageProperty","idProperty","resultSorting","expandMultipleFilters","expandResults","expandMultipleResults","items"],Ue="YYYY-MM-DD",Aa=.3;function Xi(e,t){const n=l=>l.inlineSearch&&l.type==="text",i=new Wn(t.filterProperties,{keys:["title"],...t.filterProperties.some(n)&&{threshold:Aa}});if(!(e.target instanceof HTMLInputElement))return;const r=e.target.value,a=i.search(r).map(l=>l.item.key||l.item.keys.join("|"));Object.keys(t.filters).forEach(l=>{n(t.filters[l])||(t.querySelector(`[data-details="${l}"]`).parentElement.style.display=a.includes(l)||!r?"":"none")})}function Vn(e){const t=e.renderRoot.querySelector("#eox-itemfilter-input-search");t.value="",e.inlineSearchText="",Xi({target:t},e)}function Zi(e){const t=e.renderRoot.querySelector("#eox-itemfilter-input-search"),n=t.value.trim(),i=Qi(e);!n||!i.length||(i.forEach(r=>{var o;(o=e.querySelector(`#${CSS.escape(`filter-${r.key}`.replace("|","-"))}`))==null||o.appendText(n)}),Vn(e),t.focus(),e.showDropdown=!1)}function Ca(e,t){e.key!=="Enter"||e.isComposing||Zi(t)}function Qi(e){return Object.values(e.filters).filter(t=>t.inlineSearch&&t.type==="text")}function Ma(e,t){if(!(e.target instanceof HTMLElement))return;const n=e.target.getAttribute("data-close").replace("|","-");t.querySelector(`#${CSS.escape(`filter-${n}`)}`).reset(),t.dispatchEvent(new CustomEvent("filter")),t.requestUpdate()}const Mn=Math.min,Fe=Math.max,Lt=Math.round,At=Math.floor,de=e=>({x:e,y:e});function Sa(e,t){return typeof e=="function"?e(t):e}function $a(e){return e.split("-")[0]}function La(e){return e.split("-")[1]}function Ra(e){return e==="x"?"y":"x"}function Ta(e){return e==="y"?"height":"width"}function Ji(e){const t=e[0];return t==="t"||t==="b"?"y":"x"}function ka(e){return Ra(Ji(e))}function Da(e){var t,n,i,r;return{top:(t=e.top)!=null?t:0,right:(n=e.right)!=null?n:0,bottom:(i=e.bottom)!=null?i:0,left:(r=e.left)!=null?r:0}}function Ea(e){return typeof e!="number"?Da(e):{top:e,right:e,bottom:e,left:e}}function Rt(e){const{x:t,y:n,width:i,height:r}=e;return{width:i,height:r,top:n,left:t,right:t+i,bottom:n+r,x:t,y:n}}function Di(e,t,n){let{reference:i,floating:r}=e;const o=Ji(t),a=ka(t),l=Ta(a),u=$a(t),h=o==="y",f=i.x+i.width/2-r.width/2,p=i.y+i.height/2-r.height/2,g=i[l]/2-r[l]/2;let m;switch(u){case"top":m={x:f,y:i.y-r.height};break;case"bottom":m={x:f,y:i.y+i.height};break;case"right":m={x:i.x+i.width,y:p};break;case"left":m={x:i.x-r.width,y:p};break;default:m={x:i.x,y:i.y}}const v=La(t);return v&&(m[a]+=g*(v==="end"?1:-1)*(n&&h?-1:1)),m}async function ja(e,t){var n;t===void 0&&(t={});const{x:i,y:r,platform:o,rects:a,elements:l,strategy:u}=e,{boundary:h="clippingAncestors",rootBoundary:f="viewport",elementContext:p="floating",altBoundary:g=!1,padding:m=0}=Sa(t,e),v=Ea(m),C=l[g?p==="floating"?"reference":"floating":p],_=Rt(await o.getClippingRect({element:(n=await(o.isElement==null?void 0:o.isElement(C)))==null||n?C:C.contextElement||await(o.getDocumentElement==null?void 0:o.getDocumentElement(l.floating)),boundary:h,rootBoundary:f,strategy:u})),$=p==="floating"?{x:i,y:r,width:a.floating.width,height:a.floating.height}:a.reference,L=await(o.getOffsetParent==null?void 0:o.getOffsetParent(l.floating)),j=await(o.isElement==null?void 0:o.isElement(L))&&await(o.getScale==null?void 0:o.getScale(L))||{x:1,y:1},Z=Rt(o.convertOffsetParentRelativeRectToViewportRelativeRect?await o.convertOffsetParentRelativeRectToViewportRelativeRect({elements:l,rect:$,offsetParent:L,strategy:u}):$);return{top:(_.top-Z.top+v.top)/j.y,bottom:(Z.bottom-_.bottom+v.bottom)/j.y,left:(_.left-Z.left+v.left)/j.x,right:(Z.right-_.right+v.right)/j.x}}const Oa=50,Ba=async(e,t,n)=>{const{placement:i="bottom",strategy:r="absolute",middleware:o=[],platform:a}=n,l=a.detectOverflow?a:{...a,detectOverflow:ja},u=await(a.isRTL==null?void 0:a.isRTL(t));let h=await a.getElementRects({reference:e,floating:t,strategy:r}),{x:f,y:p}=Di(h,i,u),g=i,m=0;const v={};for(let b=0;b<o.length;b++){const C=o[b];if(!C)continue;const{name:_,fn:$}=C,{x:L,y:j,data:Z,reset:N}=await $({x:f,y:p,initialPlacement:i,placement:g,strategy:r,middlewareData:v,rects:h,platform:l,elements:{reference:e,floating:t}});f=L??f,p=j??p,v[_]={...v[_],...Z},N&&m<Oa&&(m++,typeof N=="object"&&(N.placement&&(g=N.placement),N.rects&&(h=N.rects===!0?await a.getElementRects({reference:e,floating:t,strategy:r}):N.rects),{x:f,y:p}=Di(h,g,u)),b=-1)}return{x:f,y:p,placement:g,strategy:r,middlewareData:v}};function Ft(){return typeof window<"u"}function We(e){return er(e)?(e.nodeName||"").toLowerCase():"#document"}function X(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function ge(e){var t;return(t=(er(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function er(e){return Ft()?e instanceof Node||e instanceof X(e).Node:!1}function ie(e){return Ft()?e instanceof Element||e instanceof X(e).Element:!1}function Se(e){return Ft()?e instanceof HTMLElement||e instanceof X(e).HTMLElement:!1}function Ei(e){return!Ft()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof X(e).ShadowRoot}function zt(e){const{overflow:t,overflowX:n,overflowY:i,display:r}=re(e);return/auto|scroll|overlay|hidden|clip/.test(t+i+n)&&r!=="inline"&&r!=="contents"}function Pa(e){return/^(table|td|th)$/.test(We(e))}function qt(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}const Ia=/transform|translate|scale|rotate|perspective|filter/,Na=/paint|layout|strict|content/,ke=e=>!!e&&e!=="none";let dn;function Gn(e){const t=ie(e)?re(e):e;return ke(t.transform)||ke(t.translate)||ke(t.scale)||ke(t.rotate)||ke(t.perspective)||!Yn()&&(ke(t.backdropFilter)||ke(t.filter))||Ia.test(t.willChange||"")||Na.test(t.contain||"")}function Ha(e){let t=Ee(e);for(;Se(t)&&!nt(t);){if(Gn(t))return t;if(qt(t))return null;t=Ee(t)}return null}function Yn(){return dn==null&&(dn=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),dn}function nt(e){return/^(html|body|#document)$/.test(We(e))}function re(e){return X(e).getComputedStyle(e)}function Ut(e){return ie(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Ee(e){if(We(e)==="html")return e;const t=e.assignedSlot||e.parentNode||Ei(e)&&e.host||ge(e);return Ei(t)?t.host:t}function tr(e){const t=Ee(e);return nt(t)?(e.ownerDocument||e).body:Se(t)&&zt(t)?t:tr(t)}function it(e,t,n){var i;t===void 0&&(t=[]),n===void 0&&(n=!0);const r=tr(e),o=r===((i=e.ownerDocument)==null?void 0:i.body),a=X(r);if(o){const l=Sn(a);return t.concat(a,a.visualViewport||[],zt(r)?r:[],l&&n?it(l):[])}else return t.concat(r,it(r,[],n))}function Sn(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function nr(e){const t=re(e);let n=parseFloat(t.width)||0,i=parseFloat(t.height)||0;const r=Se(e),o=r?e.offsetWidth:n,a=r?e.offsetHeight:i,l=Lt(n)!==o||Lt(i)!==a;return l&&(n=o,i=a),{width:n,height:i,$:l}}function Xn(e){return ie(e)?e:e.contextElement}function ze(e){const t=Xn(e);if(!Se(t))return de(1);const n=t.getBoundingClientRect(),{width:i,height:r,$:o}=nr(t);let a=(o?Lt(n.width):n.width)/i,l=(o?Lt(n.height):n.height)/r;return(!a||!Number.isFinite(a))&&(a=1),(!l||!Number.isFinite(l))&&(l=1),{x:a,y:l}}const Fa=de(0);function ir(e){const t=X(e);return!Yn()||!t.visualViewport?Fa:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function za(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===X(e)}function je(e,t,n,i){t===void 0&&(t=!1),n===void 0&&(n=!1);const r=e.getBoundingClientRect(),o=Xn(e);let a=de(1);t&&(i?ie(i)&&(a=ze(i)):a=ze(e));const l=za(o,n,i)?ir(o):de(0);let u=(r.left+l.x)/a.x,h=(r.top+l.y)/a.y,f=r.width/a.x,p=r.height/a.y;if(o&&i){const g=X(o),m=ie(i)?X(i):i;let v=g,b=Sn(v);for(;b&&m!==v;){const C=ze(b),_=b.getBoundingClientRect(),$=re(b),L=_.left+(b.clientLeft+parseFloat($.paddingLeft))*C.x,j=_.top+(b.clientTop+parseFloat($.paddingTop))*C.y;u*=C.x,h*=C.y,f*=C.x,p*=C.y,u+=L,h+=j,v=X(b),b=Sn(v)}}return Rt({width:f,height:p,x:u,y:h})}function Kt(e,t){const n=Ut(e).scrollLeft;return t?t.left+n:je(ge(e)).left+n}function rr(e,t){const n=e.getBoundingClientRect(),i=n.left+t.scrollLeft-Kt(e,n),r=n.top+t.scrollTop;return{x:i,y:r}}function qa(e){let{elements:t,rect:n,offsetParent:i,strategy:r}=e;const o=r==="fixed",a=ge(i),l=t?qt(t.floating):!1;if(i===a||l&&o)return n;let u={scrollLeft:0,scrollTop:0},h=de(1);const f=de(0),p=Se(i);if((p||!o)&&((We(i)!=="body"||zt(a))&&(u=Ut(i)),p)){const m=je(i);h=ze(i),f.x=m.x+i.clientLeft,f.y=m.y+i.clientTop}const g=a&&!p&&!o?rr(a,u):de(0);return{width:n.width*h.x,height:n.height*h.y,x:n.x*h.x-u.scrollLeft*h.x+f.x+g.x,y:n.y*h.y-u.scrollTop*h.y+f.y+g.y}}function Ua(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function Ka(e){const t=Ut(e),n=e.ownerDocument.body,i=Fe(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),r=Fe(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight);let o=-t.scrollLeft+Kt(e);const a=-t.scrollTop;return re(n).direction==="rtl"&&(o+=Fe(e.clientWidth,n.clientWidth)-i),{width:i,height:r,x:o,y:a}}const Wa=25;function Va(e,t,n){n===void 0&&(n="viewport");const i=n==="layoutViewport",r=X(e),o=ge(e),a=r.visualViewport;let l=o.clientWidth,u=o.clientHeight,h=0,f=0;if(a){const g=!Yn()||t==="fixed";i?g||(h=-a.offsetLeft,f=-a.offsetTop):(l=a.width,u=a.height,g&&(h=a.offsetLeft,f=a.offsetTop))}if(Kt(o)<=0){const g=o.ownerDocument,m=g.body,v=getComputedStyle(m),b=g.compatMode==="CSS1Compat"&&parseFloat(v.marginLeft)+parseFloat(v.marginRight)||0,C=Math.abs(o.clientWidth-m.clientWidth-b),_=getComputedStyle(o).scrollbarGutter==="stable both-edges"?C/2:C;_<=Wa&&(l-=_)}return{width:l,height:u,x:h,y:f}}function Ga(e,t){const n=je(e,!0,t==="fixed"),i=n.top+e.clientTop,r=n.left+e.clientLeft,o=ze(e),a=e.clientWidth*o.x,l=e.clientHeight*o.y,u=r*o.x,h=i*o.y;return{width:a,height:l,x:u,y:h}}function ji(e,t,n){let i;if(t==="viewport"||t==="layoutViewport")i=Va(e,n,t);else if(t==="document")i=Ka(ge(e));else if(ie(t))i=Ga(t,n);else{const r=ir(e);i={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Rt(i)}function Ya(e,t){const n=t.get(e);if(n)return n;let i=it(e,[],!1).filter(l=>ie(l)&&We(l)!=="body"),r=null;const o=re(e).position==="fixed";let a=o?Ee(e):e;for(;ie(a)&&!nt(a);){const l=re(a),u=Gn(a),h=r?r.position:o?"fixed":"";!u&&(h==="fixed"||h==="absolute"&&l.position==="static")?i=i.filter(p=>p!==a):r=l,a=Ee(a)}return t.set(e,i),i}function Xa(e){let{element:t,boundary:n,rootBoundary:i,strategy:r}=e;const a=[...n==="clippingAncestors"?qt(t)?[]:Ya(t,this._c):[].concat(n),i],l=ji(t,a[0],r);let u=l.top,h=l.right,f=l.bottom,p=l.left;for(let g=1;g<a.length;g++){const m=ji(t,a[g],r);u=Fe(m.top,u),h=Mn(m.right,h),f=Mn(m.bottom,f),p=Fe(m.left,p)}return{width:h-p,height:f-u,x:p,y:u}}function Za(e){const{width:t,height:n}=nr(e);return{width:t,height:n}}function Qa(e,t,n){const i=Se(t),r=ge(t),o=n==="fixed",a=je(e,!0,o,t);let l={scrollLeft:0,scrollTop:0};const u=de(0);if((i||!o)&&((We(t)!=="body"||zt(r))&&(l=Ut(t)),i)){const g=je(t,!0,o,t);u.x=g.x+t.clientLeft,u.y=g.y+t.clientTop}!i&&r&&(u.x=Kt(r));const h=r&&!i&&!o?rr(r,l):de(0),f=a.left+l.scrollLeft-u.x-h.x,p=a.top+l.scrollTop-u.y-h.y;return{x:f,y:p,width:a.width,height:a.height}}function pn(e){return re(e).position==="static"}function Oi(e,t){if(!Se(e)||re(e).position==="fixed")return null;if(t)return t(e);let n=e.offsetParent;return ge(e)===n&&(n=n.ownerDocument.body),n}function sr(e,t){const n=X(e);if(qt(e))return n;if(!Se(e)){let r=Ee(e);for(;r&&!nt(r);){if(ie(r)&&!pn(r))return r;r=Ee(r)}return n}let i=Oi(e,t);for(;i&&Pa(i)&&pn(i);)i=Oi(i,t);return i&&nt(i)&&pn(i)&&!Gn(i)?n:i||Ha(e)||n}const Ja=async function(e){const t=this.getOffsetParent||sr,n=this.getDimensions,i=await n(e.floating);return{reference:Qa(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:i.width,height:i.height}}};function el(e){return re(e).direction==="rtl"}const tl={convertOffsetParentRelativeRectToViewportRelativeRect:qa,getDocumentElement:ge,getClippingRect:Xa,getOffsetParent:sr,getElementRects:Ja,getClientRects:Ua,getDimensions:Za,getScale:ze,isElement:ie,isRTL:el};function or(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function nl(e,t,n){let i=null,r;const o=ge(e);function a(){var f;clearTimeout(r),(f=i)==null||f.disconnect(),i=null}function l(f,p){f===void 0&&(f=!1),p===void 0&&(p=1),a();const g=e.getBoundingClientRect(),{left:m,top:v,width:b,height:C}=g;if(f||t(),!b||!C)return;const _=At(v),$=At(o.clientWidth-(m+b)),L=At(o.clientHeight-(v+C)),j=At(m),N={rootMargin:-_+"px "+-$+"px "+-L+"px "+-j+"px",threshold:Fe(0,Mn(1,p))||1};let me=!0;function oe(D){const P=D[0].intersectionRatio;if(!or(g,e.getBoundingClientRect()))return l();if(P!==p){if(!me)return l();P?l(!1,P):r=setTimeout(()=>{l(!1,1e-7)},1e3)}me=!1}try{i=new IntersectionObserver(oe,{...N,root:o.ownerDocument})}catch{i=new IntersectionObserver(oe,N)}i.observe(e)}const u=X(e),h=()=>l(n);return u.addEventListener("resize",h),l(!0),()=>{u.removeEventListener("resize",h),a()}}function il(e,t,n,i){i===void 0&&(i={});const{ancestorScroll:r=!0,ancestorResize:o=!0,elementResize:a=typeof ResizeObserver=="function",layoutShift:l=typeof IntersectionObserver=="function",animationFrame:u=!1}=i,h=Xn(e),f=r||o?[...h?it(h):[],...t?it(t):[]]:[];f.forEach(_=>{r&&_.addEventListener("scroll",n),o&&_.addEventListener("resize",n)});const p=h&&l?nl(h,n,o):null;let g=-1,m=null;a&&(m=new ResizeObserver(_=>{let[$]=_;$&&$.target===h&&m&&t&&(m.unobserve(t),cancelAnimationFrame(g),g=requestAnimationFrame(()=>{var L;(L=m)==null||L.observe(t)})),n()}),h&&!u&&m.observe(h),t&&m.observe(t));let v,b=u?je(e):null;u&&C();function C(){const _=je(e);b&&!or(b,_)&&n(),b=_,v=requestAnimationFrame(C)}return n(),()=>{var _;f.forEach($=>{r&&$.removeEventListener("scroll",n),o&&$.removeEventListener("resize",n)}),p==null||p(),(_=m)==null||_.disconnect(),m=null,u&&cancelAnimationFrame(v)}}const rl=(e,t,n)=>{const i=new Map,r=n??{},o={...tl,...r.platform,_c:i};return Ba(e,t,{...r,platform:o})};function sl(e){const t=e.renderRoot.querySelector(".inline-container-wrapper"),n=e.renderRoot.querySelector("[popover]");return il(t,n,()=>{n.matches(":popover-open")&&rl(t,n,{strategy:"fixed"}).then(({x:r,y:o})=>{Object.assign(n.style,{left:`${r}px`,top:`${o}px`,width:`${t.getBoundingClientRect().width}px`})})},{animationFrame:!0})}function ol(e,t){t.inlineMode&&e.stopPropagation()}function al(e){e.inlineMode&&(e.showDropdown=!0)}function ll(e,t){e.target instanceof HTMLInputElement&&(t.showDropdown=!0,Xi(e,t),t.inlineSearchText=e.target.value.trim())}function cl(e,t){t.inlineMode&&(e.stopPropagation(),t.showDropdown=!0)}function ul(e,t){t.inlineMode&&e.key==="Escape"&&t.showDropdown&&(Vn(t),t.showDropdown=!1)}function hl(e,t){t.inlineMode&&e.target instanceof HTMLElement&&e.target.tagName!=="DROPDOWN-FORM"&&e.target.tagName!=="EOX-ITEMFILTER"&&t.showDropdown&&(Vn(t),t.showDropdown=!1)}function ar(e,t,n={}){const i={type:"Feature"};return(n.id===0||n.id)&&(i.id=n.id),n.bbox&&(i.bbox=n.bbox),i.properties=t||{},i.geometry=e,i}function fl(e,t,n={}){if(e.length<2)throw new Error("coordinates must be an array of two or more positions");return ar({type:"LineString",coordinates:e},t,n)}function dl(e,t={}){const n={type:"FeatureCollection"};return t.id&&(n.id=t.id),t.bbox&&(n.bbox=t.bbox),n.features=e,n}function pl(e,t,n={}){return ar({type:"MultiLineString",coordinates:e},t,n)}function $n(e,t={}){const n=Nn(e);switch(!t.properties&&e.type==="Feature"&&(t.properties=e.properties),n.type){case"Polygon":return gl(n,t);case"MultiPolygon":return ml(n,t);default:throw new Error("invalid poly")}}function gl(e,t={}){const i=Nn(e).coordinates,r=t.properties?t.properties:e.type==="Feature"?e.properties:{};return lr(i,r)}function ml(e,t={}){const i=Nn(e).coordinates,r=t.properties?t.properties:e.type==="Feature"?e.properties:{},o=[];return i.forEach(a=>{o.push(lr(a,r))}),dl(o)}function lr(e,t){return e.length>1?pl(e,t):fl(e[0],t)}function yl(e,t,{ignoreSelfIntersections:n=!0}={ignoreSelfIntersections:!0}){let i=!0;return Ci(e,r=>{Ci(t,o=>{if(i===!1)return!1;i=bl(r.geometry,o.geometry,n)})}),i}function bl(e,t,n){switch(e.type){case"Point":switch(t.type){case"Point":return!_l(e.coordinates,t.coordinates);case"LineString":return!Tt(t,e);case"Polygon":return!et(e,t)}break;case"LineString":switch(t.type){case"Point":return!Tt(e,t);case"LineString":return!vl(e,t,n);case"Polygon":return!Bi(t,e,n)}break;case"Polygon":switch(t.type){case"Point":return!et(t,e);case"LineString":return!Bi(e,t,n);case"Polygon":return!wl(t,e,n)}}return!1}function Tt(e,t){for(let n=0;n<e.coordinates.length-1;n++)if(xl(e.coordinates[n],e.coordinates[n+1],t.coordinates))return!0;return!1}function vl(e,t,n){if(Hn(e,t,{ignoreSelfIntersections:n}).features.length>0)return!0;for(const r of e.coordinates)if(Tt(t,{coordinates:r}))return!0;for(const r of t.coordinates)if(Tt(e,{coordinates:r}))return!0;return!1}function Bi(e,t,n){for(const r of t.coordinates)if(et(r,e))return!0;return Hn(t,$n(e),{ignoreSelfIntersections:n}).features.length>0}function wl(e,t,n){for(const r of e.coordinates[0])if(et(r,t))return!0;for(const r of t.coordinates[0])if(et(r,e))return!0;return Hn($n(e),$n(t),{ignoreSelfIntersections:n}).features.length>0}function xl(e,t,n){const i=n[0]-e[0],r=n[1]-e[1],o=t[0]-e[0],a=t[1]-e[1];return i*a-r*o!==0?!1:Math.abs(o)>=Math.abs(a)?o>0?e[0]<=n[0]&&n[0]<=t[0]:t[0]<=n[0]&&n[0]<=e[0]:a>0?e[1]<=n[1]&&n[1]<=t[1]:t[1]<=n[1]&&n[1]<=e[1]}function _l(e,t){return e[0]===t[0]&&e[1]===t[1]}function Al(e,t,{ignoreSelfIntersections:n=!0}={}){return!yl(e,t,{ignoreSelfIntersections:n})}var Cl=Al;function Ml(e,t){return ko(t,e)}var Sl=Ml;const $l=(e,t)=>t?Cl(e,t):!0,Ll=(e,t)=>t?Sl(e,t):!0;function Rl(e,t="highlight",n="title"){const i=(r,o=[])=>{let a="",l=0,u=0;return o.forEach((h,f)=>{const p=h[1]+1;f&&u>h[0]||(u=h[1],a+=[r.substring(l,h[0]),`<mark class="${t}">`,r.substring(h[0],p),"</mark>"].join(""),l=p)}),a+=r.substring(l),a};return e.filter(({matches:r})=>r&&r.length).map(({item:r,matches:o})=>{const a={...r};return o.forEach(l=>{if(l.key!==n)return;const u=i(kt(l.value),Ol(l.indices));a.highlightedText=u}),a})}let cr;const Tl=(e,t)=>{cr=new Wn(e,{threshold:.4,distance:50,ignoreLocation:!0,includeMatches:!0,useExtendedSearch:!0,...t})},kl=async(e,t,n)=>{const i=Object.entries(t).filter(([,l])=>l.type==="text"||l.type==="select"||l.type==="multiselect").reduce((l,[u,h])=>{const f="$or",p=[],g=(m,v)=>{const b={};h.type==="text"?b[m]=`${v}`:b[u]=`="${m}"`,p.push(b)};return Object.entries(h.state).filter(([,m])=>m).forEach(([m,v])=>g(m,v)),p.length>0&&l.push({[f]:p}),l},[]);let r;if(!(i.length>0)&&n.matchAllWhenEmpty!==!1)r=e;else{const l={$and:[...i]},u=cr.search(l);r=n.enableHighlighting?Rl(u,"highlight",n.titleProperty):u.map(h=>h.item)}const o=Object.entries(t).filter(([,l])=>l.type==="range").reduce((l,[u,h])=>{const f=p=>h.format==="date"?k(p).valueOf():parseFloat(p);return l[u]={min:f(h.state.min),max:f(h.state.max),format:h.format},l},{});if(Object.keys(o).length>0){const l=[];for(let u=0;u<r.length;u++){const h={};for(const[f,p]of Object.entries(o)){const g=v=>p.format==="date"?k(v).valueOf():parseFloat(v),m=q(f,r[u]);m?Array.isArray(m)?h[f]=o[f].min<=g(m[1])&&g(m[0])<=o[f].max:g(m)>=o[f].min&&g(m)<=o[f].max?h[f]=!0:h[f]=!1:h[f]=!0}Object.values(h).every(f=>!!f)&&l.push(r[u])}r=[...l]}const a=Object.entries(t).filter(([,l])=>l.type==="spatial").reduce((l,[u,h])=>(l[u]={geometry:h.state.geometry,mode:h.state.mode},l),{});if(Object.values(a).map(l=>l.geometry).filter(l=>!!l).length>0){const l=[];for(let u=0;u<r.length;u++){const h={};for(const f of Object.keys(a)){const p=q(f,r[u]),g=a[f].mode||"within";p&&(g==="within"?Ll(p,a[f].geometry):$l(p,a[f].geometry))?h[f]=!0:h[f]=!1}Object.values(h).every(f=>!!f)&&l.push(r[u])}r=[...l]}return r};function Dl(e,t){return[{type:"Tile",source:{type:"XYZ",url:"https://tiles.maps.eox.at/wmts/1.0.0/osm_3857/default/g/{z}/{y}/{x}.jpg",attribution:"{ OSM: Data &copy; OpenStreetMap contributors and others, Rendering &copy; EOX }"}},{type:"Vector",properties:{id:"draw"},source:{type:"Vector",...e&&{format:"GeoJSON"},...e&&{url:t}},zIndex:1,interactions:[{type:"draw",options:{id:"drawInteraction",type:"Box",modify:!0}}]}]}function Wt(e){if(!e.dirty)return null;switch(e.type){case"multiselect":for(const n in e.state)e.state.hasOwnProperty(n)&&(e.state[n]=!1);break;case"range":e.state.min=e.min,e.state.max=e.max;break;case"select":for(const n in e.state)e.state.hasOwnProperty(n)&&(e.state[n]=!1);break;case"spatial":e.state.geometry=void 0;break;case"text":e.keys.forEach(n=>{e.state[n]=void 0});break}return delete e.stringifiedState,delete e.dirty,e}function Pi(e,t){return e*2+t}function El(e){return Object.keys(e).map(t=>({title:A`${e[t].title||e[t].key}:
      ${e[t].stringifiedState}`,key:t})).filter(t=>e[t.key].dirty)}function Ln(e){return Object.values(e).map(t=>t.dirty).filter(t=>t).length>0}async function jl(e,t,n){const i=n.externalFilter(e,t),r=typeof i=="string"||i instanceof String?i:i.url,o=typeof i=="object"&&"fetchFn"in i?await i.fetchFn(r):await fetch(r).then(async a=>await a.json());return i.key?q(i.key,o):o}function ur(e,t,n){let i;if(e.detail?i=e.detail.target:i=e.target,i!=null&&i.classList.contains("details-filter")){if(!i.open||t!=null&&t.expandMultipleFilters)return;n.shadowRoot.querySelectorAll("eox-itemfilter-expandcontainer").forEach(r=>{const o=r.shadowRoot.querySelector(".details-filter");o&&o!==i&&o.removeAttribute("open")})}else{if(!(i!=null&&i.open)||t!=null&&t.expandMultipleResults)return;n.querySelectorAll("details").forEach(r=>{r!==i&&r.removeAttribute("open")})}}function q(e,t){return typeof e=="function"?e(t):e!=null&&e.includes(".")?e.split(".").reduce((n,i)=>n&&n[i],t):t[e]}function kt(e){return e.split(" ").map(t=>t.charAt(0).toUpperCase()+t.slice(1)).join(" ")}function Ol(e,{mergeAdjacent:t=!1}={}){if(!Array.isArray(e))return[];const n=e.map(([r,o])=>r<=o?[r,o]:[o,r]).sort((r,o)=>r[0]-o[0]||r[1]-o[1]),i=[];for(const[r,o]of n){if(i.length===0){i.push([r,o]);continue}const a=i[i.length-1];(t?r<=a[1]+1:r<=a[1])?o>a[1]&&(a[1]=o):i.push([r,o])}return i}function Dt(e){return e.format==="date"}var T,hr,Rn,Tn,fr,kn,Dn,dr,En,pr,gr,mr,yr;class Bl extends se{constructor(){super();z(this,T);this.filterProperties={},this.unstyled=!1,this.inlineMode=!1,this.filters={},this.inlineSearchText="",this._handleClickOutside=R(this,T,fr).bind(this),this._handleKeyDown=R(this,T,kn).bind(this)}static get properties(){return{filterProperties:{attribute:!1,type:Object},inlineMode:{attribute:"inline-mode",type:Boolean},unstyled:{type:Boolean},filters:{state:!0,type:Object},inlineSearchText:{state:!0,type:String}}}set showDropdown(n){this.renderRoot.querySelector("[popover]").togglePopover(n)}get showDropdown(){var n;return(n=this.renderRoot.querySelector("[popover]"))==null?void 0:n.matches(":popover-open")}connectedCallback(){super.connectedCallback(),this.inlineMode&&R(this,T,Rn).call(this)}disconnectedCallback(){this.inlineMode&&R(this,T,Tn).call(this),super.disconnectedCallback()}_overlayCleanup(){}updateInline(){this.inlineMode&&this.requestUpdate()}updated(n){n.has("inlineMode")&&(this.inlineMode?R(this,T,Rn).call(this):R(this,T,Tn).call(this))}render(){return A`
      <style>
        ${!this.unstyled&&Fn}
      </style>
      ${this.inlineMode?A`
            <div
              class="inline-container-wrapper"
              @click="${R(this,T,Dn)}"
            >
              <div class="inline-container square border" part="container">
                <div class="chip-container">
                  <div class="chip-wrapper">
                    <eox-itemfilter-chips
                      .items=${El(this.filters)}
                      .controller=${{remove:n=>R(this,T,pr).call(this,n)}}
                    >
                    </eox-itemfilter-chips>
                  </div>

                  ${I(Ln(this.filters),()=>A`
                      <button
                        class="chip-close circle transparent small no-margin"
                        @click=${()=>this.dispatchEvent(new CustomEvent("reset"))}
                      >
                        ${this.unstyled?"x":A`
                              <i class="small">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  viewBox="0 0 24 24"
                                >
                                  <title>close</title>
                                  <path
                                    d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"
                                  />
                                </svg>
                              </i>
                            `}
                      </button>
                    `)}
                </div>
                <div
                  class="input-container field no-margin ${Ln(this.filters)?"dirty-filter-input":""}"
                >
                  <input
                    autocomplete="off"
                    id="eox-itemfilter-input-search"
                    type="text"
                    @click="${R(this,T,Dn)}"
                    @focus="${R(this,T,dr)}"
                    @input="${R(this,T,gr)}"
                    @keydown="${R(this,T,mr)}"
                    placeholder="Search and add filter"
                    aria-haspopup="true"
                    aria-expanded="${this.showDropdown}"
                  />
                </div>
              </div>
              <div
                popover="manual"
                class="square surface-container-lowest small-elevate"
              >
                <div
                  class="inline-content"
                  slot="content"
                  @keydown="${R(this,T,kn)}"
                  @click="${R(this,T,En)}"
                  @focus="${R(this,T,En)}"
                >
                  ${I(this.inlineSearchText&&Qi(this).length,()=>A`
                      <button
                        type="button"
                        class="transparent responsive left-align no-margin"
                        data-cy="inline-search-action"
                        @click=${R(this,T,yr)}
                      >
                        ${this.unstyled?ne:A`
                              <i class="small">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  viewBox="0 0 24 24"
                                >
                                  <title>search</title>
                                  <path
                                    d="M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z"
                                  />
                                </svg>
                              </i>
                            `}
                        <span class="truncate"
                          >Search for "${this.inlineSearchText}"</span
                        >
                      </button>
                    `)}
                  <slot name="section"></slot>
                </div>
              </div>
            </div>
          `:A`<slot name="section"></slot>`}
    `}}T=new WeakSet,hr=function(){setTimeout(()=>this._overlayCleanup=sl(this))},Rn=function(){document.addEventListener("click",this._handleClickOutside),document.addEventListener("focusout",this._handleClickOutside),document.addEventListener("keydown",this._handleKeyDown),R(this,T,hr).call(this)},Tn=function(){document.removeEventListener("click",this._handleClickOutside),document.removeEventListener("focusout",this._handleClickOutside),document.removeEventListener("keydown",this._handleKeyDown),this._overlayCleanup()},fr=function(n){hl(n,this)},kn=function(n){ul(n,this)},Dn=function(n){cl(n,this)},dr=function(){al(this)},En=function(n){ol(n,this)},pr=function(n){Ma(n,this)},gr=function(n){ll(n,this)},mr=function(n){Ca(n,this)},yr=function(){Zi(this)};customElements.define("eox-itemfilter-container",Bl);function Pl(e){const t=e.renderRoot.querySelector("input[type='text']");t.value="",Wt(e.filterObject),e.requestUpdate()}function Il(e,t){const n=t.renderRoot.querySelector("input[type='text']");n.value=[n.value,e].filter(Boolean).join(" "),t.debouncedInputHandler()}function Nl(e){const t=e.renderRoot.querySelector("input[type='text']");e.isValid=t.checkValidity(),e.filterObject.keys.forEach(n=>{e.filterObject.state[n]=t.value}),e.filterObject.dirty=!0,e.filterObject.stringifiedState=t.value,e.dispatchEvent(new CustomEvent("filter")),t.value===""&&e.reset()}function Hl(e){if(Wt(e.filterObject),e.filterObject){const t=e.filterObject.min,n=e.filterObject.max,i=e.querySelector("eox-timecontrol");i&&i.dateChange([k(t).format(),k(n).format()],i);const r=e.querySelector("tc-range-slider");r&&(r.value1!==t&&(r.value1=t),r.value2!==n&&(r.value2=n))}e.requestUpdate()}function Ii(e,t){const n=m=>Dt(t.filterObject)?k(m).valueOf():parseFloat(m),i=n(e.detail.values[0]),r=n(e.detail.values[1]),o=n(t.filterObject.state.min),a=n(t.filterObject.state.max),l=n(t.filterObject.min),u=n(t.filterObject.max);let h,f,p,g;Dt(t.filterObject)?(h=k(i).isSame(k(l),"day"),f=k(r).isSame(k(u),"day"),p=k(i).isSame(k(o),"day"),g=k(r).isSame(k(a),"day")):(h=i===l,f=r===u,p=i===o,g=r===a),!(p&&g)&&([t.filterObject.state.min,t.filterObject.state.max]=[i,r],h&&f?(delete t.filterObject.dirty,delete t.filterObject.stringifiedState):t.filterObject.dirty=!0,t.filterObject.dirty&&(t.filterObject.stringifiedState=t.filterObject.format==="date"?`${k(i).format(Ue)} - ${k(r).format(Ue)}`:`${i} - ${r}`),t.dispatchEvent(new CustomEvent("filter")),h&&f?t.reset():t.requestUpdate())}function Fl(e,t,n){const i=n.filterObject.state[e],r=Dt(n.filterObject)?k(i).format(Ue):i;return A`<div class="range-${t}">${r}</div>`}function zl(e){ql(-1,e,!1),Wt(e.filterObject),e.requestUpdate()}function ql(e,t,n=!0){t.selectedItems=[],Zn(t),vr(t,n)}function br(e,t){const n=t.selectedItems.indexOf(e);n>=0?t.selectedItems=t.selectedItems.filter((i,r)=>r!==n):t.type==="multiselect"?t.selectedItems=[...t.selectedItems,e]:(t.selectedItems=[e],t.showSuggestions=!1),Zn(t),vr(t)}function Ul(e,t){e.target instanceof HTMLInputElement&&(t.query=e.target.value,t.showSuggestions=!0)}function Kl(e,t){switch(e.key){case"ArrowDown":t.highlightedIndex=Math.min(t.highlightedIndex+1,t.filteredSuggestions.length-1);break;case"ArrowUp":t.highlightedIndex=Math.max(t.highlightedIndex-1,0);break;case"Enter":t.highlightedIndex>=0&&br(t.filteredSuggestions[t.highlightedIndex],t);break;case"Escape":t.showSuggestions=!1;break}}function Wl(e,t){(e.has("suggestions")||e.has("query"))&&Zn(t)}function Vl(e,t){var i;const n=((i=e.filterObject)==null?void 0:i.sort)||((r,o)=>r.toString().localeCompare(o.toString(),void 0,{numeric:!0}));return t.sort(n).map(r=>r)}function Zn(e){var i,r,o;const t=(((i=e.filterObject)==null?void 0:i.filterKeys)||e.suggestions).map(a=>`${a}`);let n=t;e.query&&(n=new Wn(t,{threshold:.4,ignoreLocation:!0}).search(e.query).map(l=>l.item)),e.filteredSuggestions=(r=e.filterObject)!=null&&r.filterKeys?n:Vl(e,n),(o=e.filterObject)!=null&&o.filterKeys&&(e.filterObject.state=t.reduce((a,l)=>(l in a||(a[l]=void 0),a),e.filterObject.state)),e.highlightedIndex=-1}function vr(e,t=!0){Object.keys(e.filterObject.state).forEach(n=>{e.filterObject.state[n]=e.selectedItems.includes(n)}),e.filterObject.stringifiedState=Object.keys(e.filterObject.state).filter(n=>e.filterObject.state[n]).join(", ")||"",e.filterObject.dirty=e.filterObject.stringifiedState.length>0,t&&e.dispatchEvent(new CustomEvent("filter")),e.requestUpdate()}function Gl(e){Wt(e.filterObject),e.renderRoot.querySelector("eox-itemfilter-spatial-filter").reset(),e.requestUpdate()}function Yl(e){e.renderRoot.querySelector("#eox-map").innerHTML="",wr(e)}function Xl(e,t){t.filterObject.state.mode=e;const n=new CustomEvent("filter",{detail:{[t.filterObject.key]:{}}});t.dispatchEvent(n)}function wr(e){const t=e.renderRoot.querySelector("#eox-map");t.innerHTML===""&&(t.innerHTML='<eox-map part="map" style="height: 400px"></eox-map>');const n=e.geometry&&Zl(e.geometry),i=Dl(e.geometry,n);e.eoxMap=e.renderRoot.querySelector("eox-map"),setTimeout(()=>{e.eoxMap.layers=i;const r=o=>{const a=new CustomEvent("filter",{detail:{geometry:{type:"Polygon",coordinates:o.getGeometry().clone().transform("EPSG:3857","EPSG:4326").getCoordinates()}}});e.dispatchEvent(a)};e.eoxMap.interactions.drawInteraction.on("drawend",o=>{r(o.feature),e.eoxMap.removeInteraction("drawInteraction")}),e.eoxMap.interactions.drawInteraction_modify.on("modifyend",o=>{r(o.features.getArray()[0])})},1e3)}function Zl(e){return`data:text/json,${encodeURIComponent(JSON.stringify({type:"FeatureCollection",features:[{type:"Feature",properties:null,geometry:e}]}))}`}var st,Bt;class Ql extends se{constructor(){super();z(this,st,()=>{Nl(this)});z(this,Bt,n=>{n.key==="Enter"&&n.target.value&&this.results&&this.results.length===1&&(this.dispatchEvent(new CustomEvent("result",{detail:this.results[0]})),n.target.value="",H(this,st).call(this))});Je(this,"debouncedInputHandler",Ht(H(this,st),500,{leading:!0}));this.filterObject={},this.results=null,this.unstyled=!1,this.tabIndex=0,this.isValid=!1}static get properties(){return{filterObject:{attribute:!1,type:Object},results:{state:!0,type:Array},tabIndex:{attribute:!1,type:Number},unstyled:{type:Boolean},isValid:{state:!0,type:Boolean}}}reset(){Pl(this)}appendText(n){Il(n,this)}createRenderRoot(){return this}render(){return I(this.filterObject,()=>{var n;return A`
        <style></style>
        <div class="text-container">
          <div
            class="text-container-wrapper field small"
            style="margin-left: var(--_list-padding)"
          >
            <input
              type="text"
              placeholder=${this.filterObject.placeholder}
              data-cy="search"
              class="text-input"
              part="input-search"
              value="${Object.values(this.filterObject.state)[0]}"
              tabindex=${this.tabIndex}
              pattern="${((n=this.filterObject.validation)==null?void 0:n.pattern)||".*"}"
              @input="${this.debouncedInputHandler}"
              @click=${i=>i.stopPropagation()}
              @keydown=${H(this,Bt)}
            />
          </div>
        </div>
        <small
          class="error-validation"
          style="margin-left: var(--_list-padding)"
          >${this.filterObject.validation&&this.isValid===!1?this.filterObject.validation.message:""}</small
        >
      `})}}st=new WeakMap,Bt=new WeakMap;customElements.define("eox-itemfilter-text",Ql);function Jl(e,t,n){if(!t||typeof t=="string"&&t.trim()==="")return[];const i=n.config.aggregateResults;return t==="No category"?e.filter(r=>{const o=r[i];return Array.isArray(o)?o.filter(Boolean).length===0:!o}):e.filter(r=>{const o=r[i];if(Array.isArray(o)){if(o.filter(Boolean).length===0)return!1}else if(!o)return!1;let a;return n.filters[i]&&(a=Object.keys(n.filters[i]).filter(u=>n.filters[i].state[u])),(a!=null&&a.length?a.includes(t):!0)&&Array.isArray(o)?o.includes(t):o===t})}function ec(e,t){return A`
    <details
      class="details-results"
      @toggle=${t.handleAccordion}
      ?open=${t.config.expandResults||ne}
    >
      <summary class="square">
        <nav class="responsive tiny-space">
          <i class="small">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <title>chevron-right</title>
              <path
                d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"
              />
            </svg>
          </i>
          <span class="title"> ${e} </span>
          <button
            class="chip"
            style="--_size: 1rem; padding: 0.7rem; font-size: small"
          >
            ${t.aggregateResults(t.results,e).length}
          </button>
        </nav>
      </summary>
      <div>
        ${xr(t,e)}
      </div>
    </details>
  `}function xr(e,t){const n=e.results,i=t?e.aggregateResults(n,t):n,r=e.config,o=a=>{var l;return((l=e.selectedResult)==null?void 0:l[r.idProperty])===a[r.idProperty]?"highlighted":ne};return Ai`
    ${e.resultType==="cards"?He("<eox-layout fill-grid>"):He('<ul id="results" class="list no-space" part="results">')}
      ${To(i,a=>a.id,a=>{var h;const l=((h=q(r.titleProperty,a))==null?void 0:h.toString())||"",u=a.highlightedText?l:kt(l);return Ai`
        ${e.resultType==="cards"?He("<eox-layout-item"):He("<li")}
            class="${o(a)}"
            title="${u}"
            @click=${()=>{e.selectedResult===a?e.selectedResult=null:e.selectedResult=a,e.dispatchEvent(new CustomEvent("result",{detail:e.selectedResult}))}}
            @mouseenter=${()=>{e.dispatchEvent(new CustomEvent("mouseenter:result",{detail:a}))}}
            @mouseleave=${()=>{e.dispatchEvent(new CustomEvent("mouseleave:result",{detail:a}))}}
          >
            <nav id="${a.id}" class="responsive tiny-space">
              ${I(r.subTitleProperty||r.imageProperty,()=>A`
                  ${I(e.resultType==="cards",()=>q(r.imageProperty,a)?A`
                            <img
                              loading="lazy"
                              fetchpriority="low"
                              class="image"
                              src="${q(r.imageProperty,a)}"
                            />
                          `:A`
                            <svg
                              class="image"
                              width="100%"
                              height="100%"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <rect
                                width="100%"
                                height="100%"
                                fill="var(--primary-color)"
                              />
                            </svg>
                          `,()=>A`
                      <i class="small">
                        ${q(r.imageProperty,a)?A`
                              <img
                                loading="lazy"
                                fetchpriority="low"
                                class="image"
                                src="${q(r.imageProperty,a)}"
                              />
                            `:A`
                              <svg
                                class="image"
                                width="100%"
                                height="100%"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <rect
                                  width="100%"
                                  height="100%"
                                  fill="var(--primary-color)"
                                />
                              </svg>
                            `}
                      </i>
                    `)}
                  <div class="title-container small-line max truncate">
                    <span
                      class="title truncate ${a.highlightedText?"highlight-enabled":""}"
                      title="${u}"
                      >${xt(a.highlightedText||q(r.titleProperty,a).toString())}</span
                    >
                    ${I(!!q(r.subTitleProperty,a),()=>A`
                        <small class="subtitle no-line truncate"
                          >${xt(q(r.subTitleProperty,a).toString())}</small
                        >
                      `)}
                  </div>
                `,()=>A`
                  <div class="small-line max truncate">
                    <span
                      class="title truncate ${a.highlightedText?"highlight-enabled":""}"
                      title="${u}"
                      >${xt(a.highlightedText||a[r.titleProperty])}</span
                    >
                  </div>
                `)}
              ${I(e.enableResultAction,()=>A`
                  <button
                    class="result-action square transparent primary-text small"
                    @click=${f=>{f.stopPropagation(),e.dispatchEvent(new CustomEvent("click:result-action",{detail:a}))}}
                  >
                    <icon class="small"
                      >${xt(e.resultActionIcon)}</icon
                    >
                  </button>
                `)}
            </nav>
          </li>
        `})}
    ${e.resultType==="cards"?He("</eox-layout>"):He("</ul>")}
  `}var pe,jn,_r,Ar;class tc extends se{constructor(){super();z(this,pe);this.config=null,this.results=null,this.filters={},this.resultAggregation=[],this.selectedResult=null,this.resultType="list",this.resultActionIcon=void 0}static get properties(){return{config:{attribute:!1,type:Object},results:{state:!0,type:Array},filters:{state:!0,type:Object},resultAggregation:{attribute:!1,type:Array},selectedResult:{state:!0,type:Object},resultType:{attribute:"result-type",type:String},resultActionIcon:{attribute:!1,type:String}}}aggregateResults(n,i){return Jl(n,i,this)}createRenderRoot(){return this}handleAccordion(n){ur(n,this.config,this)}render(){return A`
      <section id="section-results">
        <div slot="resultstitle"></div>
        <div id="container-results" class="scroll">
          ${I(this.results.length<1,()=>A`<small class="no-results">No matching items</small>`,()=>ne)}
          ${I(this.config.aggregateResults,()=>Nt(R(this,pe,Ar).call(this),n=>A`${I(this.aggregateResults(this.results,n).length===1&&this.config.autoSpreadSingle,()=>A`<div style="margin-left: -8px">
                        ${R(this,pe,jn).call(this,n)}
                      </div>`,()=>R(this,pe,_r).call(this,n))}`),()=>R(this,pe,jn).call(this))}
        </div>
      </section>
    `}}pe=new WeakSet,jn=function(n){return xr(this,n)},_r=function(n){return ec(n,this)},Ar=function(){const n=this.resultAggregation.filter(r=>this.aggregateResults(this.results,r).length);return this.aggregateResults(this.results,"No category").length>0&&n.push("No category"),n};customElements.define("eox-itemfilter-results",tc);var Ae,Mr,Sr,$r;class Cr extends se{constructor(){super();z(this,Ae);Je(this,"debouncedInputHandler",Ht(R(this,Ae,$r),500,{leading:!0}));this.filterObject={},this.suggestions=[],this.selectedItems=[],this.query="",this.showSuggestions=!1,this.highlightedIndex=-1,this.filteredSuggestions=[],this.type="select",this.unstyled=!1,this.tabIndex=0,this.inlineMode=!1}updated(n){n.has("filterObject")&&this.filterObject.state&&(this.selectedItems=Object.keys(this.filterObject.state).map(i=>this.filterObject.state[i]?i:null).filter(i=>!!i)),Wl(n,this)}reset(){zl(this)}firstUpdated(){this.filterObject.state&&(this.selectedItems=Object.keys(this.filterObject.state).map(n=>this.filterObject.state[n]?n:null).filter(n=>!!n),this.filterObject.stringifiedState=this.selectedItems.join(", ")||"",this.requestUpdate())}createRenderRoot(){return this}render(){const n=this.type.includes("multi")?"checkbox":"radio",i=this.filteredSuggestions.length>5?"select-overflow scroll":ne;return A`
      <style>
        :host,
        :root {
          --select-filter-max-items: 5;
        }
      </style>
      ${I((this.filterObject.filterKeys||this.suggestions).length>=10,()=>A`<div class="autocomplete-container">
            <div
              class="autocomplete-container-wrapper field small no-round"
              style="margin-left: var(--_list-padding)"
            >
              <input
                autocomplete="off"
                tabindex=${this.tabIndex}
                class="autocomplete-input"
                type="text"
                .value=${this.query}
                placeholder="${this.filterObject.placeholder||"Find..."}"
                @input=${R(this,Ae,Mr)}
                @keydown=${R(this,Ae,Sr)}
                @blur=${()=>this.showSuggestions=!1}
                @focus=${()=>this.showSuggestions=!0}
              />
            </div>
          </div>`)}
      <div class="select-container ${i}">
        <ul class="${this.type} list no-space">
          ${this.filteredSuggestions.map(r=>A`
              <li
                data-identifier="${r.toString().toLowerCase()}"
                data-title="${r}"
              >
                <label
                  class="${n} small max"
                  title="${kt(r.toString())}"
                >
                  <input
                    type="${n}"
                    name=${r}
                    .checked=${this.selectedItems.includes(r)}
                    @change=${()=>this.debouncedInputHandler(r)}
                    @keydown=${o=>{o.key===" "&&this.inlineMode&&this.debouncedInputHandler(r)}}
                    tabindex=${this.tabIndex+1}
                  />
                  <span
                    class="title small-line"
                    title="${kt(r.toString())}"
                  >
                    <span class="title-text">${r}</span>
                  </span>
                </label>
              </li>
            `)}
        </ul>
      </div>
    `}}Ae=new WeakSet,Mr=function(n){Ul(n,this)},Sr=function(n){Kl(n,this)},$r=function(n){br(n,this)},Je(Cr,"properties",{filterObject:{attribute:!1,type:Object},suggestions:{attribute:!1,type:Array},selectedItems:{state:!0,type:Array},query:{state:!0,type:String},showSuggestions:{state:!0,type:Boolean},highlightedIndex:{state:!0,type:Number},filteredSuggestions:{state:!0,type:Array},type:{attribute:!0,type:String},unstyled:{type:Boolean},tabIndex:{attribute:!1,type:Number},inlineMode:{attribute:"inline-mode",type:Boolean}});customElements.define("eox-itemfilter-select",Cr);var Be,Rr,On;class Lr extends se{constructor(){super();z(this,Be);this.filterObject={},this.suggestions=[],this.tabIndex=0,this.inlineMode=!1,this.inputHandler=R(this,Be,Rr).bind(this),this.debouncedInputHandler=Ht(this.inputHandler,500,{leading:!1})}reset(){Hl(this)}createRenderRoot(){return this}render(){return I(this.filterObject,()=>A`
        ${I(Dt(this.filterObject),()=>A`
            <eox-timecontrol
              .controlValues=${[{id:this.filterObject.key,title:this.filterObject.title||"Filter",timeControlValues:(this.filterObject.filterKeys||this.suggestions||[]).map(n=>typeof n=="object"?n:{date:n})}]}
              .initDate=${[k(this.filterObject.state.min||this.filterObject.min).format(),k(this.filterObject.state.max||this.filterObject.max).format()]}
              @select=${n=>{n.stopPropagation(),Ii(new CustomEvent("values",{detail:{values:[k(n.detail.date[0]).valueOf(),k(n.detail.date[1]).valueOf()]}}),this)}}
              @eox:activity=${n=>n.stopPropagation()}
            >
              <eox-timecontrol-date
                .format=${Ue}
              ></eox-timecontrol-date>
              <eox-timecontrol-picker
                style="${this.inlineMode?"margin-bottom: 1rem; display: block;":""}"
                ?popup=${!this.inlineMode}
                range
                show-dots
                .position=${["bottom","left"]}
              ></eox-timecontrol-picker>
            </eox-timecontrol>
          `,()=>A`
            <div style="display: flex; gap: .5rem; align-items: center;">
              ${R(this,Be,On).call(this,"min","before")}
              <tc-range-slider
                min="${this.filterObject.min}"
                max="${this.filterObject.max}"
                value1="${this.filterObject.state.min||this.filterObject.min}"
                value2="${this.filterObject.state.max||this.filterObject.max}"
                step="${this.filterObject.step||1}"
                @change=${this.debouncedInputHandler}
              ></tc-range-slider>
              ${R(this,Be,On).call(this,"max","after")}
            </div>
          `)}
      `)}}Be=new WeakSet,Rr=function(n){Ii(n,this)},On=function(n,i){return Fl(n,i,this)},Je(Lr,"properties",{filterObject:{attribute:!1,type:Object},suggestions:{attribute:!1,type:Array},tabIndex:{attribute:!1,type:Number},inlineMode:{attribute:"inline-mode",type:Boolean}});customElements.define("eox-itemfilter-range",Lr);var Pt,Tr;class nc extends se{constructor(){super();z(this,Pt);this.filterObject={},this.tabIndex=0}static get properties(){return{filterObject:{type:Object},tabIndex:{attribute:!1,type:Number}}}reset(){Gl(this)}createRenderRoot(){return this}render(){return I(this.filterObject,()=>{var n;return A`
        <div
          style="margin-left: var(--_list-padding); padding-right: var(--_padding)"
        >
          <nav class="no-margin wrap">
            ${Nt(["intersects","within"],i=>A`
                <label class="radio small small-text">
                  <input
                    tabindex=${this.tabIndex}
                    type="radio"
                    name="mode"
                    .checked="${(this.filterObject.state.mode||"")===i||ne}"
                    value="${i}"
                    @click=${()=>R(this,Pt,Tr).call(this,i)}
                  />
                  <span style="font-size: x-small">${i} geometry</span>
                </label>
              `)}
          </nav>
          <eox-itemfilter-spatial-filter
            exportparts="map: spatial-filter-map"
            .geometry="${(n=this.filterObject.state)==null?void 0:n.geometry}"
            @filter="${i=>{this.filterObject.state.geometry=i.detail.geometry,this.filterObject.dirty=!0,this.filterObject.stringifiedState="Polygon",this.dispatchEvent(new CustomEvent("filter"))}}"
          ></eox-itemfilter-spatial-filter>
        </div>
      `})}}Pt=new WeakSet,Tr=function(n){Xl(n,this)};customElements.define("eox-itemfilter-spatial",nc);var It,kr;class ic extends se{constructor(){super();z(this,It);this.geometry=null,this.eoxMap=null}static get properties(){return{geometry:{type:Object},eoxMap:{type:Object}}}firstUpdated(){R(this,It,kr).call(this)}reset(){Yl(this)}render(){return A`<div id="eox-map"></div>`}}It=new WeakSet,kr=function(){wr(this)};customElements.define("eox-itemfilter-spatial-filter",ic);function rc(e,t){t.renderRoot.querySelectorAll(".chip").forEach(n=>{n.classList.remove("highlighted")}),e.target instanceof HTMLElement&&e.target.classList.add("highlighted"),t.requestUpdate()}function sc(e,t){const{code:n,target:i}=e;i instanceof HTMLElement&&i.id!=="eox-itemfilter-input-search"||t.parentElement.classList.contains("hidden")&&["ArrowLeft","ArrowRight","Backspace"].includes(n)||(["Escape","Space","Enter"].includes(n)||e.stopPropagation(),["ArrowLeft","ArrowRight","Escape","Backspace"].includes(n)&&oc(n,e.target.value??"",t))}function oc(e,t,n){const i=n.renderRoot.querySelector(".chip.highlighted");if((e==="Escape"||t)&&i&&i.classList.remove("highlighted"),e==="Backspace"&&!t){if(n.items.length){i&&(i.querySelector(".chip-item-close").click(),n.items.splice(Array.from(n.renderRoot.querySelectorAll(".chip")).indexOf(i),1));const r=n.renderRoot.querySelectorAll(".chip")[n.renderRoot.querySelectorAll(".chip").length-1];r.classList.contains("highlighted")||r.classList.add("highlighted"),n.requestUpdate()}n._dispatchEvent()}if((e==="ArrowLeft"||e==="ArrowRight")&&!t){if(n.renderRoot.querySelectorAll(".chip").length<1)return;let r=0;const o=n.renderRoot.querySelector(".chip.highlighted");o&&(r=Array.from(n.renderRoot.querySelectorAll(".chip")).indexOf(o),o.classList.remove("highlighted")),r=r+(e==="ArrowLeft"?-1:1),e==="ArrowLeft"&&r<0&&(r=n.renderRoot.querySelectorAll(".chip").length-1),e==="ArrowRight"&&r>n.renderRoot.querySelectorAll(".chip").length-1&&(r=0),Array.from(n.renderRoot.querySelectorAll(".chip"))[r].classList.add("highlighted")}}var Pe,Bn,Dr;class ac extends se{constructor(){super();z(this,Pe);this.items={},this.controller={}}static get properties(){return{items:{attribute:!1,type:Object},controller:{attribute:!1,type:Object}}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.getRootNode().addEventListener("keydown",R(this,Pe,Bn).bind(this))}disconnectedCallback(){super.disconnectedCallback(),this.getRootNode().removeEventListener("keydown",R(this,Pe,Bn).bind(this))}_dispatchEvent(){this.dispatchEvent(new CustomEvent("items-selected",{detail:this.items}))}render(){return A`
      <span class="chip-container">
        ${Nt(this.items,n=>A`
            <span class="chip tiny-margin" @click=${R(this,Pe,Dr).bind(this)}>
              <span class="chip-title">${n.title}</span>
                <span
                  class="chip-item-close hidden"
                  data-close=${n.key}
                  @click=${i=>{i.stopPropagation(),this.controller.remove(i),this.requestUpdate()}}
                ></span>
              </span>
            </span>
          `)}
      </span>
    `}}Pe=new WeakSet,Bn=function(n){sc(n,this)},Dr=function(n){rc(n,this)};customElements.define("eox-itemfilter-chips",ac);var lc=200,Qn="__lodash_hash_undefined__",cc=1/0,uc="[object Function]",hc="[object GeneratorFunction]",fc=/[\\^$.*+?()[\]{}|]/g,dc=/^\[object .+?Constructor\]$/,pc=typeof _e=="object"&&_e&&_e.Object===Object&&_e,gc=typeof self=="object"&&self&&self.Object===Object&&self,Jn=pc||gc||Function("return this")();function mc(e,t){var n=e?e.length:0;return!!n&&bc(e,t,0)>-1}function yc(e,t,n,i){for(var r=e.length,o=n+-1;++o<r;)if(t(e[o],o,e))return o;return-1}function bc(e,t,n){if(t!==t)return yc(e,vc,n);for(var i=n-1,r=e.length;++i<r;)if(e[i]===t)return i;return-1}function vc(e){return e!==e}function wc(e,t){return e.has(t)}function xc(e,t){return e==null?void 0:e[t]}function _c(e){var t=!1;if(e!=null&&typeof e.toString!="function")try{t=!!(e+"")}catch{}return t}function Er(e){var t=-1,n=Array(e.size);return e.forEach(function(i){n[++t]=i}),n}var Ac=Array.prototype,Cc=Function.prototype,jr=Object.prototype,gn=Jn["__core-js_shared__"],Ni=function(){var e=/[^.]+$/.exec(gn&&gn.keys&&gn.keys.IE_PROTO||"");return e?"Symbol(src)_1."+e:""}(),Or=Cc.toString,ei=jr.hasOwnProperty,Mc=jr.toString,Sc=RegExp("^"+Or.call(ei).replace(fc,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$"),$c=Ac.splice,Lc=ti(Jn,"Map"),mn=ti(Jn,"Set"),rt=ti(Object,"create");function Oe(e){var t=-1,n=e?e.length:0;for(this.clear();++t<n;){var i=e[t];this.set(i[0],i[1])}}function Rc(){this.__data__=rt?rt(null):{}}function Tc(e){return this.has(e)&&delete this.__data__[e]}function kc(e){var t=this.__data__;if(rt){var n=t[e];return n===Qn?void 0:n}return ei.call(t,e)?t[e]:void 0}function Dc(e){var t=this.__data__;return rt?t[e]!==void 0:ei.call(t,e)}function Ec(e,t){var n=this.__data__;return n[e]=rt&&t===void 0?Qn:t,this}Oe.prototype.clear=Rc;Oe.prototype.delete=Tc;Oe.prototype.get=kc;Oe.prototype.has=Dc;Oe.prototype.set=Ec;function Ve(e){var t=-1,n=e?e.length:0;for(this.clear();++t<n;){var i=e[t];this.set(i[0],i[1])}}function jc(){this.__data__=[]}function Oc(e){var t=this.__data__,n=Vt(t,e);if(n<0)return!1;var i=t.length-1;return n==i?t.pop():$c.call(t,n,1),!0}function Bc(e){var t=this.__data__,n=Vt(t,e);return n<0?void 0:t[n][1]}function Pc(e){return Vt(this.__data__,e)>-1}function Ic(e,t){var n=this.__data__,i=Vt(n,e);return i<0?n.push([e,t]):n[i][1]=t,this}Ve.prototype.clear=jc;Ve.prototype.delete=Oc;Ve.prototype.get=Bc;Ve.prototype.has=Pc;Ve.prototype.set=Ic;function Ge(e){var t=-1,n=e?e.length:0;for(this.clear();++t<n;){var i=e[t];this.set(i[0],i[1])}}function Nc(){this.__data__={hash:new Oe,map:new(Lc||Ve),string:new Oe}}function Hc(e){return Gt(this,e).delete(e)}function Fc(e){return Gt(this,e).get(e)}function zc(e){return Gt(this,e).has(e)}function qc(e,t){return Gt(this,e).set(e,t),this}Ge.prototype.clear=Nc;Ge.prototype.delete=Hc;Ge.prototype.get=Fc;Ge.prototype.has=zc;Ge.prototype.set=qc;function Et(e){var t=-1,n=e?e.length:0;for(this.__data__=new Ge;++t<n;)this.add(e[t])}function Uc(e){return this.__data__.set(e,Qn),this}function Kc(e){return this.__data__.has(e)}Et.prototype.add=Et.prototype.push=Uc;Et.prototype.has=Kc;function Vt(e,t){for(var n=e.length;n--;)if(Jc(e[n][0],t))return n;return-1}function Wc(e){if(!Br(e)||Xc(e))return!1;var t=eu(e)||_c(e)?Sc:dc;return t.test(Zc(e))}function Vc(e,t,n){var i=-1,r=mc,o=e.length,a=!0,l=[],u=l;if(o>=lc){var h=Gc(e);if(h)return Er(h);a=!1,r=wc,u=new Et}else u=l;e:for(;++i<o;){var f=e[i],p=f;if(f=f!==0?f:0,a&&p===p){for(var g=u.length;g--;)if(u[g]===p)continue e;l.push(f)}else r(u,p,n)||(u!==l&&u.push(p),l.push(f))}return l}var Gc=mn&&1/Er(new mn([,-0]))[1]==cc?function(e){return new mn(e)}:tu;function Gt(e,t){var n=e.__data__;return Yc(t)?n[typeof t=="string"?"string":"hash"]:n.map}function ti(e,t){var n=xc(e,t);return Wc(n)?n:void 0}function Yc(e){var t=typeof e;return t=="string"||t=="number"||t=="symbol"||t=="boolean"?e!=="__proto__":e===null}function Xc(e){return!!Ni&&Ni in e}function Zc(e){if(e!=null){try{return Or.call(e)}catch{}try{return e+""}catch{}}return""}function Qc(e){return e&&e.length?Vc(e):[]}function Jc(e,t){return e===t||e!==e&&t!==t}function eu(e){var t=Br(e)?Mc.call(e):"";return t==uc||t==hc}function Br(e){var t=typeof e;return!!e&&(t=="object"||t=="function")}function tu(){}var nu=Qc;const Pn=Fi(nu);var jt={exports:{}};jt.exports;(function(e,t){var n=200,i="Expected a function",r="__lodash_hash_undefined__",o=1,a=2,l=9007199254740991,u="[object Arguments]",h="[object Array]",f="[object Boolean]",p="[object Date]",g="[object Error]",m="[object Function]",v="[object GeneratorFunction]",b="[object Map]",C="[object Number]",_="[object Object]",$="[object Promise]",L="[object RegExp]",j="[object Set]",Z="[object String]",N="[object Symbol]",me="[object WeakMap]",oe="[object ArrayBuffer]",D="[object DataView]",P="[object Float32Array]",W="[object Float64Array]",$e="[object Int8Array]",Ye="[object Int16Array]",ye="[object Int32Array]",J="[object Uint8Array]",Xe="[object Uint8ClampedArray]",Yt="[object Uint16Array]",Nr="[object Uint32Array]",Hr=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,Fr=/^\w*$/,zr=/^\./,qr=/[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,Ur=/[\\^$.*+?()[\]{}|]/g,Kr=/\\(\\)?/g,Wr=/^\[object .+?Constructor\]$/,Vr=/^(?:0|[1-9]\d*)$/,E={};E[P]=E[W]=E[$e]=E[Ye]=E[ye]=E[J]=E[Xe]=E[Yt]=E[Nr]=!0,E[u]=E[h]=E[oe]=E[f]=E[D]=E[p]=E[g]=E[m]=E[b]=E[C]=E[_]=E[L]=E[j]=E[Z]=E[me]=!1;var ni=typeof _e=="object"&&_e&&_e.Object===Object&&_e,Gr=typeof self=="object"&&self&&self.Object===Object&&self,be=ni||Gr||Function("return this")(),ii=t&&!t.nodeType&&t,ri=ii&&!0&&e&&!e.nodeType&&e,Yr=ri&&ri.exports===ii,si=Yr&&ni.process,oi=function(){try{return si&&si.binding("util")}catch{}}(),ai=oi&&oi.isTypedArray;function Xr(s,c){for(var d=-1,y=s?s.length:0,x=Array(y);++d<y;)x[d]=c(s[d],d,s);return x}function Zr(s,c){for(var d=-1,y=c.length,x=s.length;++d<y;)s[x+d]=c[d];return s}function Qr(s,c){for(var d=-1,y=s?s.length:0;++d<y;)if(c(s[d],d,s))return!0;return!1}function Jr(s){return function(c){return c==null?void 0:c[s]}}function es(s,c){for(var d=-1,y=Array(s);++d<s;)y[d]=c(d);return y}function ts(s){return function(c){return s(c)}}function ns(s,c){return s==null?void 0:s[c]}function Xt(s){var c=!1;if(s!=null&&typeof s.toString!="function")try{c=!!(s+"")}catch{}return c}function is(s){var c=-1,d=Array(s.size);return s.forEach(function(y,x){d[++c]=[x,y]}),d}function rs(s,c){return function(d){return s(c(d))}}function ss(s){var c=-1,d=Array(s.size);return s.forEach(function(y){d[++c]=y}),d}var os=Array.prototype,as=Function.prototype,at=Object.prototype,Zt=be["__core-js_shared__"],li=function(){var s=/[^.]+$/.exec(Zt&&Zt.keys&&Zt.keys.IE_PROTO||"");return s?"Symbol(src)_1."+s:""}(),ci=as.toString,ae=at.hasOwnProperty,Ie=at.toString,ls=RegExp("^"+ci.call(ae).replace(Ur,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$"),lt=be.Symbol,ui=be.Uint8Array,cs=at.propertyIsEnumerable,us=os.splice,hi=lt?lt.isConcatSpreadable:void 0,hs=rs(Object.keys,Object),Qt=Ne(be,"DataView"),Ze=Ne(be,"Map"),Jt=Ne(be,"Promise"),en=Ne(be,"Set"),tn=Ne(be,"WeakMap"),Qe=Ne(Object,"create"),fs=Re(Qt),ds=Re(Ze),ps=Re(Jt),gs=Re(en),ms=Re(tn),ct=lt?lt.prototype:void 0,nn=ct?ct.valueOf:void 0,fi=ct?ct.toString:void 0;function Le(s){var c=-1,d=s?s.length:0;for(this.clear();++c<d;){var y=s[c];this.set(y[0],y[1])}}function ys(){this.__data__=Qe?Qe(null):{}}function bs(s){return this.has(s)&&delete this.__data__[s]}function vs(s){var c=this.__data__;if(Qe){var d=c[s];return d===r?void 0:d}return ae.call(c,s)?c[s]:void 0}function ws(s){var c=this.__data__;return Qe?c[s]!==void 0:ae.call(c,s)}function xs(s,c){var d=this.__data__;return d[s]=Qe&&c===void 0?r:c,this}Le.prototype.clear=ys,Le.prototype.delete=bs,Le.prototype.get=vs,Le.prototype.has=ws,Le.prototype.set=xs;function le(s){var c=-1,d=s?s.length:0;for(this.clear();++c<d;){var y=s[c];this.set(y[0],y[1])}}function _s(){this.__data__=[]}function As(s){var c=this.__data__,d=ht(c,s);if(d<0)return!1;var y=c.length-1;return d==y?c.pop():us.call(c,d,1),!0}function Cs(s){var c=this.__data__,d=ht(c,s);return d<0?void 0:c[d][1]}function Ms(s){return ht(this.__data__,s)>-1}function Ss(s,c){var d=this.__data__,y=ht(d,s);return y<0?d.push([s,c]):d[y][1]=c,this}le.prototype.clear=_s,le.prototype.delete=As,le.prototype.get=Cs,le.prototype.has=Ms,le.prototype.set=Ss;function ce(s){var c=-1,d=s?s.length:0;for(this.clear();++c<d;){var y=s[c];this.set(y[0],y[1])}}function $s(){this.__data__={hash:new Le,map:new(Ze||le),string:new Le}}function Ls(s){return ft(this,s).delete(s)}function Rs(s){return ft(this,s).get(s)}function Ts(s){return ft(this,s).has(s)}function ks(s,c){return ft(this,s).set(s,c),this}ce.prototype.clear=$s,ce.prototype.delete=Ls,ce.prototype.get=Rs,ce.prototype.has=Ts,ce.prototype.set=ks;function ut(s){var c=-1,d=s?s.length:0;for(this.__data__=new ce;++c<d;)this.add(s[c])}function Ds(s){return this.__data__.set(s,r),this}function Es(s){return this.__data__.has(s)}ut.prototype.add=ut.prototype.push=Ds,ut.prototype.has=Es;function ue(s){this.__data__=new le(s)}function js(){this.__data__=new le}function Os(s){return this.__data__.delete(s)}function Bs(s){return this.__data__.get(s)}function Ps(s){return this.__data__.has(s)}function Is(s,c){var d=this.__data__;if(d instanceof le){var y=d.__data__;if(!Ze||y.length<n-1)return y.push([s,c]),this;d=this.__data__=new ce(y)}return d.set(s,c),this}ue.prototype.clear=js,ue.prototype.delete=Os,ue.prototype.get=Bs,ue.prototype.has=Ps,ue.prototype.set=Is;function Ns(s,c){var d=he(s)||on(s)?es(s.length,String):[],y=d.length,x=!!y;for(var w in s)ae.call(s,w)&&!(x&&(w=="length"||mi(w,y)))&&d.push(w);return d}function ht(s,c){for(var d=s.length;d--;)if(vi(s[d][0],c))return d;return-1}var Hs=io(qs);function Fs(s,c,d,y,x){var w=-1,S=s.length;for(d||(d=co),x||(x=[]);++w<S;){var O=s[w];d(O)?Zr(x,O):x[x.length]=O}return x}var zs=ro();function qs(s,c){return s&&zs(s,c,bt)}function di(s,c){c=dt(c,s)?[c]:pi(c);for(var d=0,y=c.length;s!=null&&d<y;)s=s[pt(c[d++])];return d&&d==y?s:void 0}function Us(s){return Ie.call(s)}function Ks(s,c){return s!=null&&c in Object(s)}function rn(s,c,d,y,x){return s===c?!0:s==null||c==null||!mt(s)&&!yt(c)?s!==s&&c!==c:Ws(s,c,rn,d,y,x)}function Ws(s,c,d,y,x,w){var S=he(s),O=he(c),B=h,F=h;S||(B=ve(s),B=B==u?_:B),O||(F=ve(c),F=F==u?_:F);var V=B==_&&!Xt(s),G=F==_&&!Xt(c),K=B==F;if(K&&!V)return w||(w=new ue),S||bo(s)?gi(s,c,d,y,x,w):so(s,c,B,d,y,x,w);if(!(x&a)){var ee=V&&ae.call(s,"__wrapped__"),te=G&&ae.call(c,"__wrapped__");if(ee||te){var we=ee?s.value():s,fe=te?c.value():c;return w||(w=new ue),d(we,fe,y,x,w)}}return K?(w||(w=new ue),oo(s,c,d,y,x,w)):!1}function Vs(s,c,d,y){var x=d.length,w=x;if(s==null)return!w;for(s=Object(s);x--;){var S=d[x];if(S[2]?S[1]!==s[S[0]]:!(S[0]in s))return!1}for(;++x<w;){S=d[x];var O=S[0],B=s[O],F=S[1];if(S[2]){if(B===void 0&&!(O in s))return!1}else{var V=new ue,G;if(!(G===void 0?rn(F,B,y,o|a,V):G))return!1}}return!0}function Gs(s){if(!mt(s)||ho(s))return!1;var c=wi(s)||Xt(s)?ls:Wr;return c.test(Re(s))}function Ys(s){return yt(s)&&an(s.length)&&!!E[Ie.call(s)]}function Xs(s){return typeof s=="function"?s:s==null?_o:typeof s=="object"?he(s)?eo(s[0],s[1]):Js(s):Ao(s)}function Zs(s){if(!fo(s))return hs(s);var c=[];for(var d in Object(s))ae.call(s,d)&&d!="constructor"&&c.push(d);return c}function Qs(s,c){var d=-1,y=gt(s)?Array(s.length):[];return Hs(s,function(x,w,S){y[++d]=c(x,w,S)}),y}function Js(s){var c=ao(s);return c.length==1&&c[0][2]?bi(c[0][0],c[0][1]):function(d){return d===s||Vs(d,s,c)}}function eo(s,c){return dt(s)&&yi(c)?bi(pt(s),c):function(d){var y=wo(d,s);return y===void 0&&y===c?xo(d,s):rn(c,y,void 0,o|a)}}function to(s){return function(c){return di(c,s)}}function no(s){if(typeof s=="string")return s;if(ln(s))return fi?fi.call(s):"";var c=s+"";return c=="0"&&1/s==-1/0?"-0":c}function pi(s){return he(s)?s:po(s)}function io(s,c){return function(d,y){if(d==null)return d;if(!gt(d))return s(d,y);for(var x=d.length,w=-1,S=Object(d);++w<x&&y(S[w],w,S)!==!1;);return d}}function ro(s){return function(c,d,y){for(var x=-1,w=Object(c),S=y(c),O=S.length;O--;){var B=S[++x];if(d(w[B],B,w)===!1)break}return c}}function gi(s,c,d,y,x,w){var S=x&a,O=s.length,B=c.length;if(O!=B&&!(S&&B>O))return!1;var F=w.get(s);if(F&&w.get(c))return F==c;var V=-1,G=!0,K=x&o?new ut:void 0;for(w.set(s,c),w.set(c,s);++V<O;){var ee=s[V],te=c[V];if(y)var we=S?y(te,ee,V,c,s,w):y(ee,te,V,s,c,w);if(we!==void 0){if(we)continue;G=!1;break}if(K){if(!Qr(c,function(fe,Te){if(!K.has(Te)&&(ee===fe||d(ee,fe,y,x,w)))return K.add(Te)})){G=!1;break}}else if(!(ee===te||d(ee,te,y,x,w))){G=!1;break}}return w.delete(s),w.delete(c),G}function so(s,c,d,y,x,w,S){switch(d){case D:if(s.byteLength!=c.byteLength||s.byteOffset!=c.byteOffset)return!1;s=s.buffer,c=c.buffer;case oe:return!(s.byteLength!=c.byteLength||!y(new ui(s),new ui(c)));case f:case p:case C:return vi(+s,+c);case g:return s.name==c.name&&s.message==c.message;case L:case Z:return s==c+"";case b:var O=is;case j:var B=w&a;if(O||(O=ss),s.size!=c.size&&!B)return!1;var F=S.get(s);if(F)return F==c;w|=o,S.set(s,c);var V=gi(O(s),O(c),y,x,w,S);return S.delete(s),V;case N:if(nn)return nn.call(s)==nn.call(c)}return!1}function oo(s,c,d,y,x,w){var S=x&a,O=bt(s),B=O.length,F=bt(c),V=F.length;if(B!=V&&!S)return!1;for(var G=B;G--;){var K=O[G];if(!(S?K in c:ae.call(c,K)))return!1}var ee=w.get(s);if(ee&&w.get(c))return ee==c;var te=!0;w.set(s,c),w.set(c,s);for(var we=S;++G<B;){K=O[G];var fe=s[K],Te=c[K];if(y)var xi=S?y(Te,fe,K,c,s,w):y(fe,Te,K,s,c,w);if(!(xi===void 0?fe===Te||d(fe,Te,y,x,w):xi)){te=!1;break}we||(we=K=="constructor")}if(te&&!we){var vt=s.constructor,wt=c.constructor;vt!=wt&&"constructor"in s&&"constructor"in c&&!(typeof vt=="function"&&vt instanceof vt&&typeof wt=="function"&&wt instanceof wt)&&(te=!1)}return w.delete(s),w.delete(c),te}function ft(s,c){var d=s.__data__;return uo(c)?d[typeof c=="string"?"string":"hash"]:d.map}function ao(s){for(var c=bt(s),d=c.length;d--;){var y=c[d],x=s[y];c[d]=[y,x,yi(x)]}return c}function Ne(s,c){var d=ns(s,c);return Gs(d)?d:void 0}var ve=Us;(Qt&&ve(new Qt(new ArrayBuffer(1)))!=D||Ze&&ve(new Ze)!=b||Jt&&ve(Jt.resolve())!=$||en&&ve(new en)!=j||tn&&ve(new tn)!=me)&&(ve=function(s){var c=Ie.call(s),d=c==_?s.constructor:void 0,y=d?Re(d):void 0;if(y)switch(y){case fs:return D;case ds:return b;case ps:return $;case gs:return j;case ms:return me}return c});function lo(s,c,d){c=dt(c,s)?[c]:pi(c);for(var y,x=-1,S=c.length;++x<S;){var w=pt(c[x]);if(!(y=s!=null&&d(s,w)))break;s=s[w]}if(y)return y;var S=s?s.length:0;return!!S&&an(S)&&mi(w,S)&&(he(s)||on(s))}function co(s){return he(s)||on(s)||!!(hi&&s&&s[hi])}function mi(s,c){return c=c??l,!!c&&(typeof s=="number"||Vr.test(s))&&s>-1&&s%1==0&&s<c}function dt(s,c){if(he(s))return!1;var d=typeof s;return d=="number"||d=="symbol"||d=="boolean"||s==null||ln(s)?!0:Fr.test(s)||!Hr.test(s)||c!=null&&s in Object(c)}function uo(s){var c=typeof s;return c=="string"||c=="number"||c=="symbol"||c=="boolean"?s!=="__proto__":s===null}function ho(s){return!!li&&li in s}function fo(s){var c=s&&s.constructor,d=typeof c=="function"&&c.prototype||at;return s===d}function yi(s){return s===s&&!mt(s)}function bi(s,c){return function(d){return d==null?!1:d[s]===c&&(c!==void 0||s in Object(d))}}var po=sn(function(s){s=vo(s);var c=[];return zr.test(s)&&c.push(""),s.replace(qr,function(d,y,x,w){c.push(x?w.replace(Kr,"$1"):y||d)}),c});function pt(s){if(typeof s=="string"||ln(s))return s;var c=s+"";return c=="0"&&1/s==-1/0?"-0":c}function Re(s){if(s!=null){try{return ci.call(s)}catch{}try{return s+""}catch{}}return""}function go(s,c){return Fs(mo(s,c))}function mo(s,c){var d=he(s)?Xr:Qs;return d(s,Xs(c))}function sn(s,c){if(typeof s!="function"||c&&typeof c!="function")throw new TypeError(i);var d=function(){var y=arguments,x=c?c.apply(this,y):y[0],w=d.cache;if(w.has(x))return w.get(x);var S=s.apply(this,y);return d.cache=w.set(x,S),S};return d.cache=new(sn.Cache||ce),d}sn.Cache=ce;function vi(s,c){return s===c||s!==s&&c!==c}function on(s){return yo(s)&&ae.call(s,"callee")&&(!cs.call(s,"callee")||Ie.call(s)==u)}var he=Array.isArray;function gt(s){return s!=null&&an(s.length)&&!wi(s)}function yo(s){return yt(s)&&gt(s)}function wi(s){var c=mt(s)?Ie.call(s):"";return c==m||c==v}function an(s){return typeof s=="number"&&s>-1&&s%1==0&&s<=l}function mt(s){var c=typeof s;return!!s&&(c=="object"||c=="function")}function yt(s){return!!s&&typeof s=="object"}function ln(s){return typeof s=="symbol"||yt(s)&&Ie.call(s)==N}var bo=ai?ts(ai):Ys;function vo(s){return s==null?"":no(s)}function wo(s,c,d){var y=s==null?void 0:di(s,c);return y===void 0?d:y}function xo(s,c){return s!=null&&lo(s,c,Ks)}function bt(s){return gt(s)?Ns(s):Zs(s)}function _o(s){return s}function Ao(s){return dt(s)?Jr(pt(s)):to(s)}e.exports=go})(jt,jt.exports);var iu=jt.exports;const In=Fi(iu);function ru(e,t,n){let i=[];e.filterProperties.length&&e.filterProperties.forEach(o=>{var p,g,m,v;const a={},l=b=>o.format==="date"?k(b).valueOf():parseFloat(b);t.forEach(b=>{var C,_;if(o.type==="range"){const $=q(o.key,b);if(Array.isArray($)){const L=[l($[0]),l($[1])];a.min=a.min!==void 0?Math.min(a.min,L[0]):L[0],a.max=a.max!==void 0?Math.max(a.max,L[1]):L[1]}else{const L=l($);a.min=a.min!==void 0?Math.min(a.min,L):L,a.max=a.max!==void 0?Math.max(a.max,L):L}return}o.type!=="text"&&(Array.isArray(b[o.key])?b[o.key].forEach($=>{a[$]=void 0}):o.type==="spatial"?(a.geometry=((C=o==null?void 0:o.state)==null?void 0:C.geometry)||void 0,a.geometry&&(o.stringifiedState=a.geometry.type),a.mode=o.mode||"intersects"):(_=o.key)!=null&&_.includes(".")?Pn(In(n.items,o.key)).filter($=>$).forEach($=>{a[$]=void 0}):a[b[o.key]]=void 0)});const u=o.key||o.keys.join("|"),h=n.filters[u];let f;if(o.state)if(o.type==="range"){const b=j=>o.format==="date"?k(j).valueOf():parseFloat(j),C=b(o.state.min),_=b(o.state.max),$=b(o.min??a.min),L=b(o.max??a.max);o.format==="date"?f=!k(C).isSame(k($),"day")||!k(_).isSame(k(L),"day")||void 0:f=C!==$||_!==L||void 0}else f=Object.values(o.state).some(b=>b)||void 0;if(n.filters[u]=Object.assign({type:o.type||"multiselect",dirty:f||(h==null?void 0:h.dirty),key:u},o.type==="range"?{min:a.min,max:a.max,format:o.format}:{},o),o.type==="range"&&n.filters[u].dirty){const b=$=>o.format==="date"?k($).valueOf():parseFloat($),C=b(((p=o.state)==null?void 0:p.min)!==void 0?o.state.min:(g=h==null?void 0:h.state)==null?void 0:g.min),_=b(((m=o.state)==null?void 0:m.max)!==void 0?o.state.max:(v=h==null?void 0:h.state)==null?void 0:v.max);n.filters[u].stringifiedState=o.format==="date"?`${k(C).format(Ue)} - ${k(_).format(Ue)}`:`${C} - ${_}`}if(n.filters[u].state=Object.assign({},a,(h==null?void 0:h.state)||{},o.state),o.type==="text"&&(n.filters[u].stringifiedState=Object.values(n.filters[u].state).find(Boolean)),o.type==="range"&&o.state){const b=C=>o.format==="date"?k(C).valueOf():parseFloat(C);o.state.min!==void 0&&(n.filters[u].state.min=b(o.state.min)),o.state.max!==void 0&&(n.filters[u].state.max=b(o.state.max))}}),e.matchAllWhenEmpty!==!1&&(n.results=n.sortResults(t),n.requestUpdate()),e.aggregateResults&&(i=Array.from(new Set(t.reduce((o,a)=>o.concat(a[e.aggregateResults]),[]))).filter(o=>o).sort((o,a)=>o.localeCompare(a)));const r=[];return Object.values(n.filters).forEach(o=>{o.type==="text"?o.keys.forEach(a=>{r.includes(a)||r.push(a)}):(o.type==="select"||o.type==="multiselect")&&(r.includes(o.key)||r.push(o.key))}),Tl(t,Object.assign({keys:r},e.fuseConfig)),i}async function su(e,t,n){let i;n.externalFilter?i=await jl(t,n.filters,e):i=await kl(t,n.filters,e),n.results=n.sortResults(i,{isExternalResult:!!n.externalFilter})}function ou(e,t,n){const i=`filter-${e.key}`.replace("|","-");switch(e.type){case"text":return A`<eox-itemfilter-text
        data-type="filter"
        data-cy="text-filter"
        slot="filter"
        id="${i}"
        .tabIndex=${t}
        .filterObject=${e}
        .results=${n.results}
        .unstyled=${n.unstyled}
        @result=${n.updateResult}
        @filter=${()=>n.search(!0)}
      ></eox-itemfilter-text>`;case"multiselect":case"select":return A`
        <eox-itemfilter-select
          .inlineMode=${n.inlineMode||!1}
          data-type="filter"
          id="${i}"
          .tabIndex=${t}
          .filterObject=${e}
          slot="filter"
          .suggestions="${Pn(In(n.items,e.key)).filter(r=>r)}"
          type="${e.type}"
          .unstyled=${n.unstyled}
          @filter=${()=>n.search(!0)}
        ></eox-itemfilter-select>
      `;case"range":return A`
        <eox-itemfilter-range
          .inlineMode=${n.inlineMode||!1}
          id="${i}"
          data-type="filter"
          .tabIndex=${t}
          .filterObject=${e}
          slot="filter"
          .suggestions="${Pn(In(n.items,e.key)).filter(r=>r)}"
          .unstyled=${n.unstyled}
          @filter=${()=>n.search(!0)}
        ></eox-itemfilter-range>
      `;case"spatial":return A`
        <eox-itemfilter-spatial
          id="${i}"
          data-type="filter"
          .tabIndex=${t}
          .filterObject=${e}
          slot="filter"
          @filter=${()=>n.search(!0)}
        ></eox-itemfilter-spatial>
      `;default:return A``}}function au(e,t,n={}){var a;const{resultSorting:i}=t;if(i===!1)return e;if(i===void 0)return n.isExternalResult||(a=t.fuseConfig)!=null&&a.shouldSort?e:[...e].sort((l,u)=>{const h=q(t.titleProperty,l)||"",f=q(t.titleProperty,u)||"";return h.toString().localeCompare(f.toString())});if(typeof i=="function")return[...e].sort(i);const r=typeof i=="string"?i:i.key,o=typeof i=="object"&&i.order==="desc"?-1:1;return r?[...e].sort((l,u)=>{const h=q(r,l)||"",f=q(r,u)||"";return h.toString().localeCompare(f.toString())*o}):e}function lu(e,t,n){return A`
    ${I(e.dirty,()=>A`
        <button
          type="button"
          tabindex=${t}
          slot="reset-button"
          class="reset-icon icon square primary-text transparent small no-margin"
          @click=${i=>{const r=i.target.parentElement.querySelector("[slot=filter]");r&&typeof r.reset=="function"&&r.reset(),n.search(!0),n.requestUpdate()}}
        >
          ${n.unstyled?"Reset":A`
                <i class="small">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <title>close</title>
                    <path
                      d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"
                    />
                  </svg>
                </i>
                <span class="tooltip left">Reset filter</span>
              `}
        </button>
      `)}
  `}function Hi(e,t=!1){e.renderRoot.querySelectorAll("[data-type='filter']").forEach(n=>{typeof n.reset=="function"&&n.reset()}),e.search(t)}var ot,De,Y,Ke,Pr,Ir;class cu extends se{constructor(){super();z(this,Ke);z(this,ot,[]);z(this,De,[]);z(this,Y,_a);this.items=null,this.filters={},this.results=[],this.selectedResult=null,this._debouncedSearch=Ht(this.searchHandler,100,{leading:!0}),this.search=(n=!1)=>{n&&(this._isUserFilter=!0),this._debouncedSearch()},this.aggregateResults=void 0,this.autoSpreadSingle=!1,this.enableHighlighting=!1,this.externalFilter=null,this.filterProperties=[],this.fuseConfig={},this.inlineMode=!1,this.matchAllWhenEmpty=!0,this.showResults=!0,this.titleProperty="title",this.subTitleProperty=void 0,this.imageProperty=void 0,this.resultSorting=void 0,this.idProperty="id",this.expandMultipleFilters=!0,this.expandResults=!0,this.expandMultipleResults=!0,this.resultType="list",this.enableResultAction=!1,this.resultActionIcon='<svg style="width: 24px;" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>click me!</title><path fill="currentColor" d="M11.5,11L17.88,16.37L17,16.55L16.36,16.67C15.73,16.8 15.37,17.5 15.65,18.07L15.92,18.65L17.28,21.59L15.86,22.25L14.5,19.32L14.24,18.74C13.97,18.15 13.22,17.97 12.72,18.38L12.21,18.78L11.5,19.35V11M10.76,8.69A0.76,0.76 0 0,0 10,9.45V20.9C10,21.32 10.34,21.66 10.76,21.66C10.95,21.66 11.11,21.6 11.24,21.5L13.15,19.95L14.81,23.57C14.94,23.84 15.21,24 15.5,24C15.61,24 15.72,24 15.83,23.92L18.59,22.64C18.97,22.46 19.15,22 18.95,21.63L17.28,18L19.69,17.55C19.85,17.5 20,17.43 20.12,17.29C20.39,16.97 20.35,16.5 20,16.21L11.26,8.86L11.25,8.87C11.12,8.76 10.95,8.69 10.76,8.69M15,10V8H20V10H15M13.83,4.76L16.66,1.93L18.07,3.34L15.24,6.17L13.83,4.76M10,0H12V5H10V0M3.93,14.66L6.76,11.83L8.17,13.24L5.34,16.07L3.93,14.66M3.93,3.34L5.34,1.93L8.17,4.76L6.76,6.17L3.93,3.34M7,10H2V8H7V10" /></svg>',this.styleOverride="",this.unstyled=!1}static get properties(){return{items:{type:Array},results:{state:!0,attribute:!1,type:Object},filters:{state:!0,attribute:!1,type:Object},selectedResult:{type:Object},aggregateResults:{attribute:"aggregate-results",type:String},autoSpreadSingle:{attribute:"auto-spread-single",type:Boolean},enableHighlighting:{attribute:"enable-highlighting",type:Boolean},filterProperties:{type:Array},fuseConfig:{type:Object},inlineMode:{attribute:"inline-mode",type:Boolean},matchAllWhenEmpty:{attribute:"match-all-when-empty",type:Boolean},showResults:{attribute:"show-result",type:Boolean},idProperty:{attribute:"id-property",type:String},titleProperty:{attribute:"title-property",type:String},subTitleProperty:{attribute:"sub-title-property",type:String},imageProperty:{attribute:"image-property",type:String},resultSorting:{type:Object},expandMultipleFilters:{attribute:"enable-multiple-filter",type:Boolean},expandResults:{attribute:"expand-result",type:Boolean},expandMultipleResults:{attribute:"expand-multiple-results",type:Boolean},externalFilter:{attribute:!1,type:Function},resultType:{attribute:"result-type",type:String},enableResultAction:{type:Boolean},resultActionIcon:{type:String},styleOverride:{type:String},unstyled:{type:Boolean}}}apply(){xe(this,Y,fn.reduce((n,i)=>(n[i]=this[i],n),{})),xe(this,ot,ru(H(this,Y),H(this,De),this)),this.search()}async searchHandler(){const n=!!this._isUserFilter;this._isUserFilter=!1,await su(H(this,Y),H(this,De),this),un(this,"filter",{detail:{results:this.results,filters:this.filters},activity:n,action:"filter"}),this.inlineMode&&this.renderRoot.querySelector("eox-itemfilter-container").updateInline(),this.requestUpdate()}sortResults(n,i){return au(n,H(this,Y),i)}resetFilters(n=!1){Hi(this,n)}firstUpdated(n){var r;let i={};fn.map(o=>{i={...i,[o]:this[o]}}),xe(this,Y,i),xe(this,De,((r=this.items)==null?void 0:r.map((o,a)=>Object.assign({id:o[this.idProperty]||`item-${a}`},o)))||[]),this.apply()}updated(n){var o;let i=!1,r=!1;fn.forEach(a=>{n.has(a)&&(H(this,Y)[a]=this[a],["items","filterProperties","idProperty","aggregateResults","fuseConfig","matchAllWhenEmpty","externalFilter"].includes(a)?i=!0:a==="resultSorting"&&(r=!0))}),i?(xe(this,De,((o=this.items)==null?void 0:o.map((a,l)=>Object.assign({id:a[this.idProperty]||`item-${l}`},a)))||[]),this.apply()):r&&this.search()}updateResult(n){this.selectedResult=n.detail,un(this,"select",{detail:this.selectedResult,activity:!0,action:"select",bubbles:!0,composed:!0}),this.requestUpdate()}mouseEnterResult(n){this.dispatchEvent(new CustomEvent("mouseenter:result",{detail:n.detail,bubbles:!0,composed:!0}))}mouseLeaveResult(n){this.dispatchEvent(new CustomEvent("mouseleave:result",{detail:n.detail,bubbles:!0,composed:!0}))}emitResultAction(n){un(this,"click:result-action",{detail:n.detail,activity:!0,action:"click:result-action",bubbles:!0,composed:!0})}render(){var n;return A`
      <style>
        ${Do}
        ${!this.unstyled&&Fn}
        ${this.styleOverride}
      </style>
      <form
        id="itemfilter"
        class=${this.inlineMode?"inline":ne}
        @submit="${i=>i.preventDefault()}"
      >
        ${I(this.filterProperties,()=>A`
            <div
              style="display: var(--filter-display); min-height: ${this.inlineMode?"100%":this.filterProperties.length>2?"50%":this.filterProperties.length*32+105+"px"}"
            >
              <eox-itemfilter-container
                .filters=${this.filters}
                .filterProperties=${this.filterProperties}
                .inlineMode=${this.inlineMode||!1}
                @reset=${()=>Hi(this,!0)}
                @filter=${()=>this.search(!0)}
              >
                <section
                  slot="section"
                  style="height: 100%; overflow: hidden; display: flex; flex-direction: column;"
                >
                  ${I(!this.inlineMode,()=>A`
                      <nav class="title-nav">
                        <div class="max">
                          <slot name="filterstitle"
                            ><p><strong>Filters</strong></p></slot
                          >
                        </div>
                        ${I(!this.inlineMode&&H(this,Y).filterProperties&&!this.inlineMode&&H(this,Y).filterProperties&&Ln(this.filters),()=>A`
                            <button
                              type="button"
                              id="filter-reset"
                              class="reset-icon border small"
                              data-cy="filter-reset"
                              @click=${()=>this.resetFilters(!0)}
                            >
                              ${this.unstyled?ne:A`
                                    <i class="small">
                                      <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                      >
                                        <title>close</title>
                                        <path
                                          d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"
                                        />
                                      </svg>
                                    </i>
                                  `}
                              <span class="small-text">Reset all</span>
                            </button>
                          `)}
                      </nav>
                    `)}
                  <div class="scroll" style="flex: 1; max-height: 100%">
                    <ul id="filters" class="list no-space">
                      ${Nt(Object.values(this.filters),(i,r)=>A` <li
                            class="no-padding"
                            style=${this.inlineMode&&i.inlineSearch&&i.type==="text"?"display: none":ne}
                          >
                            <eox-itemfilter-expandcontainer
                              .filterObject=${i}
                              @details-toggled=${o=>ur(o,H(this,Y),this)}
                              data-details="${i.key}"
                            >
                              ${R(this,Ke,Ir).call(this,i,Pi(r,1))}
                              ${R(this,Ke,Pr).call(this,i,Pi(r,2))}
                            </eox-itemfilter-expandcontainer>
                          </li>`)}
                    </ul>
                  </div>
                </section>
              </eox-itemfilter-container>
            </div>
          `)}
        ${I(((n=H(this,Y))==null?void 0:n.showResults)&&this.results,()=>A`
            <div class="small-space"></div>
            <eox-itemfilter-results
              .config=${H(this,Y)}
              .results=${this.results}
              .filters=${this.filters}
              .resultAggregation=${H(this,ot)}
              .selectedResult=${this.selectedResult}
              .resultType=${this.resultType}
              .enableResultAction=${this.enableResultAction}
              .resultActionIcon=${this.resultActionIcon}
              @result=${this.updateResult}
              @mouseenter:result=${this.mouseEnterResult}
              @mouseleave:result=${this.mouseLeaveResult}
              @click:result-action=${this.emitResultAction}
            >
              <nav class="title-nav">
                <slot name="resultstitle"
                  ><p><strong>Results</strong></p></slot
                >
              </nav>
            </eox-itemfilter-results>
          `)}
      </form>
    `}}ot=new WeakMap,De=new WeakMap,Y=new WeakMap,Ke=new WeakSet,Pr=function(n,i){return ou(n,i,this)},Ir=function(n,i){return lu(n,i,this)};customElements.define("eox-itemfilter",cu);export{cu as EOxItemFilter};
