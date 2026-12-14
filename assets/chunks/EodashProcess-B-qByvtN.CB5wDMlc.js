var Ce=Object.defineProperty;var ce=e=>{throw TypeError(e)};var $e=(e,a,t)=>a in e?Ce(e,a,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[a]=t;var I=(e,a,t)=>$e(e,typeof a!="symbol"?a+"":a,t),de=(e,a,t)=>a.has(e)||ce("Cannot "+t);var v=(e,a,t)=>(de(e,a,"read from private field"),t?t.call(e):a.get(e)),H=(e,a,t)=>a.has(e)?ce("Cannot add the same private member more than once"):a instanceof WeakSet?a.add(e):a.set(e,t),V=(e,a,t,s)=>(de(e,a,"write to private field"),s?s.call(e,t):a.set(e,t),t);import{_ as xe,aG as Be,Y as Ae,a$ as Ne,b0 as Oe,a0 as Je,X as Ue,L as Ge,ch as Pe,aK as ue,ci as Re,b7 as je,a3 as _e,a4 as qe,bh as Ke,P as Ze,Q as ze,$ as pe,a1 as he}from"./eo-dash._KCe-aVF.js";import{u as We}from"./useActivity-COHZMI92.CPV5dKuc.js";import Qe,{t as Xe,n as Ye}from"./ProcessList-CDlbNl40.He7GFq-6.js";import Ee from"./EodashChart-BSW05-3U.Dz3fcfMU.js";import{i as fe,u as De,h as Te}from"./handling-Bvyg5E5A.zi1JXDqS.js";import{m as et,g as tt,u as at}from"./async-sO7iRIYH.CtlAv4Bg.js";import"./main.yc0MMYOW.js";import{E as R,a as se,x as u}from"./lit-element.CIht5NN8.js";import{a as st,e as rt,d as Fe}from"./dispatchElementEvent.B_NhjaLk.js";import{e as it,i as nt}from"./directive.CvdRHFdJ.js";import{m as ot}from"./directive-helpers.BMu_cjfm.js";import{n as D}from"./when.BR7zwNJC.js";import{x as lt,y as ct,z as dt,A as ut}from"./GeoTIFF.BK90rCME.js";import{h as pt}from"./main.DO15CL3e.js";import{W as ht}from"./WKT.CuOFb9wZ.js";import"./main.SBL8qlK5.js";import{a4 as ft,q as X,o as $,c as T,j as mt,E as yt,k as Q,e as P,b as ee,w as me,a as ye,p as x,h as te,v as gt,P as Se,x as vt}from"./framework.wEIh457k.js";import"./commonjsHelpers.BosuxZz1.js";import"./tooltip-DV3h9pMn.tbQRKKH_.js";import"./VTooltip-BxedrcSh.DJhGAVAr.js";import"./forwardRefs-bQgX5t2S.Dz7LOryp.js";import"./transition-CEsyjk3t.BhE9rjYb.js";import"./safeCloneValue.qA8hrvIz.js";import"./utils.DR4EIRXZ.js";import"./index.s51gsZ0M.js";import"./d3-scale.DyqrGUGd.js";import"./browser.Csajhrk9.js";import"./toolcool-range-slider.min.BBXDELo7.js";import"./index.BIJR-IiI.js";/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const wt=it(class extends nt{constructor(){super(...arguments),this.key=R}render(e,a){return this.key=e,a}update(e,[a,t]){return a!==this.key&&(ot(e),this.key=a),t}}),bt=e=>{e.hoverInteraction=e.eoxMap.selectInteractions.SelectLayerHoverInteraction,e.clickInteraction=e.eoxMap.selectInteractions.SelectLayerClickInteraction;const a=()=>{e.requestUpdate()};e.hoverInteraction.selectStyleLayer.on("change",a),e.clickInteraction.selectStyleLayer.on("change",a)},Ft=(e,a,t)=>{if(e.clickId===a)return;const s=t?[]:[a];e.hoverInteraction.highlightById(s)},St=(e,a,t)=>{e.stopPropagation();const s=Number(e.target.getAttribute("index")),r=a.drawLayer.getSource().getFeatures()[s];a.drawLayer.getSource().removeFeature(r),a.drawnFeatures.splice(s,1),t.emitDrawnFeatures(!0),a.requestUpdate()},ge={duration:750,padding:[20,20,20,20]},ve={type:"FeatureCollection",features:[]},Ht=(e,a)=>{const{clickId:t,drawLayer:s,olMap:r,clickInteraction:i}=a,l=i.getId(e);if(t===l){const o=s.getSource().getExtent();r.getView().fit(o,ge),i.highlightById([])}else{const o=a.eoxMap.projection||"EPSG:3857",d=a.eoxDrawTools.projection,g=e.clone().getGeometry().transform(d,o).getExtent();i.highlightById([l]),r.getView().fit(g,ge)}a.requestUpdate()};class He extends se{constructor(){super();I(this,"hoverInteraction");I(this,"clickInteraction");I(this,"hoverId");I(this,"clickId");this.eoxDrawTools=null,this.eoxMap=null,this.olMap=null,this.draw=null,this.drawLayer=null,this.drawnFeatures=[],this.featureName="Feature",this.featureNameKey=null,this.modify=null,this.unstyled=!1}_handleDelete(t){St(t,this,this.eoxDrawTools),this.dispatchEvent(new CustomEvent("changed",{bubbles:!0}))}_handleFeatureSelectAndDeselect(t){Ht(t,this)}_handleHoverFeature(t,s=!1){Ft(this,t,s)}firstUpdated(){bt(this)}createRenderRoot(){return this}render(){var s,r;this.hoverId=(s=this.hoverInteraction)==null?void 0:s.selectedFids[0],this.clickId=(r=this.clickInteraction)==null?void 0:r.selectedFids[0];const t=u`<svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <title>trash-can-outline</title>
      <path
        d="M9,3V4H4V6H5V19A2,2 0 0,0 7,21H17A2,2 0 0,0 19,19V6H20V4H15V3H9M7,6H17V19H7V6M9,8V17H11V8H9M13,8V17H15V8H13Z"
      />
    </svg>`;return u`
      <ul class="list no-space">
        ${this.drawnFeatures.map((i,l)=>{var h;const n=l+1,o=Object.values(this.eoxMap.selectInteractions)[0].getId(i),d=this.hoverId===o,g=this.clickId===o,y=d?"surface-container-low":g?"fill":R,b=(h=this.featureNameKey)==null?void 0:h.split("."),S=i.get(this.featureNameKey)||(b==null?void 0:b.reduce((F,L)=>F==null?void 0:F[L],{...i.getProperties()})),p=S||`${this.featureName} ${n}`;return wt(n,u`
              <li
                class="${y} no-round"
                @mouseover=${()=>this._handleHoverFeature(o)}
                @mouseout=${()=>this._handleHoverFeature(o,!0)}
                @click="${()=>this._handleFeatureSelectAndDeselect(i)}"
              >
                <div class="max">
                  <span class="title">${p}</span>
                </div>
                <button
                  index=${l}
                  data-cy="deleteFeatureBtn"
                  class="transparent square small error-text front"
                  @click="${this._handleDelete}"
                >
                  ${this.unstyled?"x":u`<i class="small">${t}</i>`}
                </button>
              </li>
            `)})}
      </ul>
    `}}I(He,"properties",{eoxDrawTools:{attribute:!1,state:!0},eoxMap:{attribute:!1,state:!0},olMap:{attribute:!1,state:!0},draw:{attribute:!1,state:!0},drawLayer:{attribute:!1,state:!0},drawnFeatures:{attribute:!1,state:!0,type:Array},featureName:{attribute:!1,state:!0,type:String},featureNameKey:{attribute:!1,state:!0,type:String},modify:{attribute:!1,state:!0},unstyled:{type:Boolean}});customElements.define("eox-drawtools-list",He);const Vt=e=>{const{multipleFeatures:a,drawnFeatures:t,currentlyDrawing:s}=e,r=!a&&(t==null?void 0:t.length)>0||s,i=!(t!=null&&t.length)&&!s;return{drawDisabled:r,discardDisabled:i}};function Lt(e){navigator.clipboard.writeText(e).then(function(){},function(a){console.error("Could not copy text: ",a)})}const kt=(e,a)=>new lt().writeFeaturesObject(e,a),It=(e,a)=>new ht().writeFeatures(e,a);var j,_;class Ve extends se{constructor(){super();H(this,j,!0);H(this,_,!0);this.multipleFeatures=!1,this.drawnFeatures=[],this.importFeatures=!1,this.showEditor=!1,this.currentlyDrawing=!1,this.drawFunc=null,this.geoJSON="",this.type="Polygon",this.unstyled=!1,this.select=!1}updateButtonStates(){const{drawDisabled:t,discardDisabled:s}=Vt(this);V(this,j,t),V(this,_,s)}createRenderRoot(){return this}render(){this.updateButtonStates();const t=this.currentlyDrawing?"drawing":"draw",s={Polygon:u`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <title>shape-polygon-plus</title>
        <path
          d="M17,15.7V13H19V17L10,21L3,14L7,5H11V7H8.3L5.4,13.6L10.4,18.6L17,15.7M22,5V7H19V10H17V7H14V5H17V2H19V5H22Z"
        />
      </svg>`,Point:u`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <title>vector-point-plus</title>
          <path
            d="M9 9V15H15V9H9M11 11H13V13H11V11M18 15V18H15V20H18V23H20V20H23V18H20V15H18Z"
          />
        </svg>
      `,Circle:u`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <title>shape-circle-plus</title>
          <path
            d="M11,19A6,6 0 0,0 17,13H19A8,8 0 0,1 11,21A8,8 0 0,1 3,13A8,8 0 0,1 11,5V7A6,6 0 0,0 5,13A6,6 0 0,0 11,19M19,5H22V7H19V10H17V7H14V5H17V2H19V5Z"
          />
        </svg>
      `,LineString:u`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <title>vector-polyline-plus</title>
          <path
            d="M2 3V9H4.95L6.95 15H6V21H12V16.41L17.41 11H22V5H16V9.57L10.59 15H9.06L7.06 9H8V3H2M4 5H6V7H4V5M18 7H20V9H18V7M18 15V18H15V20H18V23H20V20H23V18H20V15H18M8 17H10V19H8V17Z"
          />
        </svg>
      `,Box:u`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <title>shape-rectangle-plus</title>
          <path
            d="M19,6H22V8H19V11H17V8H14V6H17V3H19V6M17,17V14H19V19H3V6H11V8H5V17H17Z"
          />
        </svg>
      `},r=u`<svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <title>cursor-default-click</title>
      <path
        d="M10.76,8.69A0.76,0.76 0 0,0 10,9.45V20.9C10,21.32 10.34,21.66 10.76,21.66C10.95,21.66 11.11,21.6 11.24,21.5L13.15,19.95L14.81,23.57C14.94,23.84 15.21,24 15.5,24C15.61,24 15.72,24 15.83,23.92L18.59,22.64C18.97,22.46 19.15,22 18.95,21.63L17.28,18L19.69,17.55C19.85,17.5 20,17.43 20.12,17.29C20.39,16.97 20.35,16.5 20,16.21L11.26,8.86L11.25,8.87C11.12,8.76 10.95,8.69 10.76,8.69M15,10V8H20V10H15M13.83,4.76L16.66,1.93L18.07,3.34L15.24,6.17L13.83,4.76M10,0H12V5H10V0M3.93,14.66L6.76,11.83L8.17,13.24L5.34,16.07L3.93,14.66M3.93,3.34L5.34,1.93L8.17,4.76L6.76,6.17L3.93,3.34M7,10H2V8H7V10"
      />
    </svg>`,i=u`<svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <title>trash-can-outline</title>
      <path
        d="M9,3V4H4V6H5V19A2,2 0 0,0 7,21H17A2,2 0 0,0 19,19V6H20V4H15V3H9M7,6H17V19H7V6M9,8V17H11V8H9M13,8V17H15V8H13Z"
      />
    </svg>`,l=u`<svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <title>pencil-outline</title>
      <path
        d="M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z"
      />
    </svg>`,n=u`<svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <title>import</title>
      <path
        d="M14,12L10,8V11H2V13H10V16M20,18V6C20,4.89 19.1,4 18,4H6A2,2 0 0,0 4,6V9H6V6H18V18H6V15H4V18A2,2 0 0,0 6,20H18A2,2 0 0,0 20,18Z"
      />
    </svg>`,o=u`<svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <title>content-copy</title>
      <path
        d="M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z"
      />
    </svg>`;return u`
      <nav>
        <slot></slot>
        <div class="max">
          <!-- Draw Button -->
          <button
            data-cy="drawBtn"
            class="transparent square primary-text no-margin small"
            title="${this.unstyled?this.select?"Select":"Draw":""}"
            ?disabled="${v(this,j)||R}"
            @click="${()=>this.drawFunc.start()}"
          >
            ${this.unstyled?t:u`
                  <i class="small"
                    >${this.select?r:s[this.type]}</i
                  >
                  <span class="tooltip bottom">
                    ${this.select?"Select":"Draw"}
                  </span>
                `}
          </button>

          <!-- Discard Button -->
          <button
            data-cy="discardBtn"
            class="transparent square error-text no-margin small"
            title="${this.unstyled?"Discard":""}"
            ?disabled="${v(this,_)||R}"
            @click="${()=>this.drawFunc.discard()}"
          >
            ${this.unstyled?"discard":u`
                  <i class="small">${i}</i>
                  <span class="tooltip bottom">Discard</span>
                `}
          </button>
        </div>

        <!-- Editor Button -->
        ${D(this.showEditor,()=>u`
            <button
              data-cy="editorBtn"
              class="transparent circle primary-text no-margin small"
              title="${this.unstyled?"Edit features":""}"
              @click=${()=>this.renderRoot.querySelector("#editor").classList.toggle("hidden")}
            >
              ${this.unstyled?"import":u`
                    <i class="small">${l}</i>
                    <span class="tooltip bottom">Edit features</span>
                  `}
            </button>
          `)}

        <!-- Import Button -->
        ${D(this.importFeatures,()=>u`
            <!-- Import Input Field : Hidden -->
            <input
              type="file"
              id="import-file"
              style="display: none;"
              @change=${this.drawFunc.import}
            />

            <!-- Main Import Button -->
            <button
              data-cy="importBtn"
              class="transparent circle primary-text no-margin small"
              title="${this.unstyled?"Import features":""}"
              @click=${()=>this.querySelector("#import-file").click()}
            >
              ${this.unstyled?"import":u`
                    <i class="small">${n}</i>
                    <span class="tooltip bottom">Import features</span>
                  `}
            </button>
          `)}
      </nav>

      <!-- Geo JSON Wrapper -->
      ${D(this.showEditor,()=>u`
          <div id="editor" class="field border extra hidden">
            <!-- Geo JSON Editor -->
            <textarea
              style="font-family: monospace; font-size: small; line-height: 1.4; padding: 0.4rem;"
              @drop=${this.drawFunc.import}
              @input=${this.drawFunc.editor}
              .value=${this.geoJSON}
            ></textarea>

            <!-- Geo JSON Copy Button -->
            <button
              data-cy="copyBtn"
              class="circle absolute bottom right medium-margin aloha"
              style="z-index: 1"
              @click=${()=>Lt(this.geoJSON)}
            >
              ${this.unstyled?"copy":u`
                    <i class="tiny">${o}</i>
                    <span class="tooltip top">Copy</span>
                  `}
            </button>
          </div>
        `)}
    `}}j=new WeakMap,_=new WeakMap,I(Ve,"properties",{multipleFeatures:{attribute:!1,type:Boolean},drawnFeatures:{attribute:!1,state:!0,type:Array},currentlyDrawing:{attribute:!1,state:!0,type:Boolean},drawFunc:{attribute:!1,type:Object},select:{type:Boolean},importFeatures:{attribute:"import-features",type:Boolean},showEditor:{attribute:"show-editor",type:Boolean},geoJSON:{attribute:"geo-json",type:String},type:{attribute:"type",type:String},unstyled:{type:Boolean}});customElements.define("eox-drawtools-controller",Ve);st();const Mt=`
  ${rt}
  :host {
    --padding: 0.5rem;
  }
  .drawtitle {
    padding-left: var(--padding);
    padding-right: var(--padding);
  }
  .hidden {
    display: none;
  }
`,Ct=(e,a=!1)=>{(()=>{var s;if(e.emitDrawnFeatures(a),!e.multipleFeatures)(s=e.draw)==null||s.setActive(!1),e.selectionEvents.removeSelectionEvent(),e.currentlyDrawing=!1;else if(e.continuous)if(!e.layerId)e.drawLayer.getSource().clear(),e.drawnFeatures=[];else{const i=e.drawLayer.getSource().getFeatures().at(-1);if(e.drawLayer.getSource().clear(),!i)return;e.drawLayer.getSource().addFeature(i),e.drawnFeatures=[i]}})(),e.requestUpdate()},$t=e=>{const a=()=>{var s;e.drawLayer.set("isDrawingEnabled",!0),(s=e.draw)==null||s.setActive(!0),e.selectionEvents.addSelectionEvent()},t=()=>{e.currentlyDrawing=!0,e.requestUpdate()};a(),t()},ae=(e,a,t)=>{var o,d,g,y;if(!t||!a)return;const s=a.getLayerById(t),r=s?JSON.parse(JSON.stringify(s.get("_jsonDefinition"))):null;if(!r){console.error(`Layer with id ${t} not found`);return}const i={type:"select",active:!1,options:{id:"SelectLayerHoverInteraction",condition:"pointermove",active:!1,style:((o=e.featureStyles)==null?void 0:o.hover)||{"fill-color":"rgba(0, 0, 0,0.0)","stroke-color":"#3399CC","stroke-width":2.5}}},l={type:"select",options:{id:"SelectLayerClickInteraction",condition:"click",multi:e.multipleFeatures,modify:e.allowModify,active:!1,style:((d=e.featureStyles)==null?void 0:d.click)||{"fill-color":"rgba(0, 0, 0,0.0)","stroke-color":"rgba(0, 0, 0,0.0)"}}};r.interactions=[i,l],a.addOrUpdateLayer(r),Le(a.layers,t,[r]);const n=e.draw;e.draw=a.selectInteractions.SelectLayerClickInteraction,n==null||n.setActive(!1),(g=a.selectInteractions.SelectLayerClickInteraction)==null||g.setActive(!1),(y=a.selectInteractions.SelectLayerHoverInteraction)==null||y.setActive(!1)};function Le(e,a,t){const s=e.findIndex(r=>r.properties.id===a);if(s!==-1)return e.splice(s,1,...t),e;for(const r of e)if(r.type==="Group"){const i=Le(r.layers,a,t);i!=null&&i.length&&(r.layers=i)}return e}const B=e=>{const a=e.getGeometry();if(!a)return;let t="";if(a.getType()==="Polygon"||a.getType()==="MultiPolygon"){const s=ct(a);s>1e6?t=(s/1e6).toFixed(2)+" km²":t=s.toFixed(2)+" m²"}else if(a.getType()==="LineString"||a.getType()==="MultiLineString"){const s=dt(a);s>1e3?t=(s/1e3).toFixed(2)+" km":t=s.toFixed(2)+" m"}else if(a.getType()==="Circle"){const s=a.getRadius(),r=Math.PI*Math.pow(s,2);r>1e6?t=(r/1e6).toFixed(2)+" km²":t=r.toFixed(2)+" m²"}t&&e.get("measure")!==t&&e.set("measure",t)},xt=e=>{const a=e.drawLayer.getSource(),t=s=>{const r=s.feature;r&&(B(r),r.getGeometry().on("change",()=>B(r)))};a.on("addfeature",t),a.getFeatures().forEach(s=>{B(s),s.getGeometry().on("change",()=>B(s))})},we=(e,a)=>{var d,g,y,b,S;const s=pt(e.for),r=s.map,i="0, 65, 112";e.drawLayer=s.addOrUpdateLayer({zIndex:100,type:"Vector",properties:{id:"drawLayer",layerControlHide:!0,isDrawingEnabled:!1,multipleFeatures:a},source:{type:"Vector"},style:((d=e.featureStyles)==null?void 0:d.layer)||{"fill-color":`rgba(${i}, 0.1)`,"stroke-color":`rgba(${i}, 1)`,"stroke-width":2,"circle-radius":5,"circle-fill-color":`rgba(${i}, 1)`,...e.measure&&{"text-value":["coalesce",["get","measure"],""],"text-fill-color":`rgba(${i}, 1)`,"text-stroke-color":"white","text-stroke-width":3,"text-font":"bold 14px sans-serif","text-overflow":!0}},interactions:[{type:"draw",options:{active:!1,id:"drawInteraction",type:e.type,modify:e.allowModify,stopClick:!0,style:((g=e.featureStyles)==null?void 0:g.layer)||{"fill-color":`rgba(${i}, 0.1)`,"stroke-color":`rgba(${i}, 1)`,"stroke-width":1,"stroke-line-dash":[7,3],"circle-radius":5,"circle-fill-color":`rgba(${i}, 1)`,...e.measure&&{"text-value":["coalesce",["get","measure"],""],"text-fill-color":`rgba(${i}, 1)`,"text-stroke-color":"white","text-stroke-width":3,"text-font":"bold 14px sans-serif","text-overflow":!0}}}},...e.layerId?[]:[{type:"select",options:{id:"SelectLayerHoverInteraction",condition:"pointermove",style:((y=e.featureStyles)==null?void 0:y.hover)||{"fill-color":`rgba(${i}, 0.2)`,"stroke-color":`rgba(${i}, 1)`,"stroke-width":2},tooltip:!1}},{type:"select",options:{id:"SelectLayerClickInteraction",condition:"click",panIn:!0,style:((b=e.featureStyles)==null?void 0:b.click)||{"fill-color":`rgba(${i}, 0.2)`,"stroke-color":`rgba(${i}, 1)`,"stroke-width":2}}}]]}),e.draw=s.interactions.drawInteraction,e.modify=s.interactions.drawInteraction_modify,ae(e,s,e.layerId),e.measure&&xt(e);const l=()=>e.onModifyEnd(),n=p=>{const h=!!(p!=null&&p.isUser);Ct(e,h)};return(S=e.modify)==null||S.on("modifyend",l),e.measure&&e.draw&&typeof e.draw.on=="function"&&e.draw.on("drawstart",p=>{const h=p.feature;B(h),h.getGeometry().on("change",()=>B(h))}),s.addEventListener("addfeatures",n),{EoxMap:s,OlMap:r,reset:p=>{var h;!p.eoxMap||!p.drawLayer||(p.drawLayer.getSource().clear(),p.eoxMap.map.removeLayer(p.drawLayer),(h=p.modify)==null||h.un("modifyend",l),p.eoxMap.removeEventListener("addfeatures",n),p.layerId||(p.draw=null),p.modify=null)}}},Bt=(e,a=!1)=>{const t=()=>{var i;e.drawnFeatures=[],(i=e.draw)==null||i.setActive(!1),!!e.layerId&&e.selectionEvents.removeSelectionEvent(),e.drawLayer.getSource().clear(),e.geoJSON=null},s=()=>{e.emitDrawnFeatures(a),e.currentlyDrawing=!1,e.requestUpdate()};t(),s()},At=(e,a)=>{setTimeout(()=>{const s=e.drawLayer.getSource().getFeatures(),r=e.eoxMap.projection||"EPSG:3857",i=e.projection,l=i?s.map(o=>{o=o.clone();const d=o.getGeometry().transform(r,i);return o.setGeometry(d),o}):s;e.setDrawnFeaturesInternal?e.setDrawnFeaturesInternal(l):e.drawnFeatures=l;let n;switch(e.format){case"geojson":n=kt(e.drawnFeatures);break;case"wkt":n=It(e.drawnFeatures);break;case"feature":n=e.drawnFeatures;break;default:n=e.drawnFeatures;break}e.updateGeoJSON(),e.requestUpdate(),a(n)},0)},Nt=e=>{const a=r=>{if((r==null?void 0:r.detail.id)!=="SelectLayerClickInteraction"||!r.detail.feature)return;typeof r.detail.feature.getGeometry().getCoordinates!="function"&&(r.detail.feature=ut(r.detail.feature)),e.drawLayer.getSource().addFeature(r.detail.feature);const i=Fe(e.eoxMap,"addfeatures",{detail:r.detail,activity:!1,action:"addfeatures"});i.isUser=!0};return{addSelectionEvent:()=>{if(e.layerId){const r=e.eoxMap.selectInteractions.SelectLayerHoverInteraction;r==null||r.setActive(!0),e.eoxMap.addEventListener("select",a)}},removeSelectionEvent:()=>{var i;const r=(i=e.eoxMap.selectInteractions)==null?void 0:i.SelectLayerHoverInteraction;r&&(r.selectedFids=[],r==null||r.setActive(!1)),e.eoxMap.removeEventListener("select",a)}}},Ot=(e,a,t,s)=>{if(a){if(t){s&&t!==s&&be(e,a),ae(e,a,t);return}if(!t&&s){be(e,a);return}}};function be(e,a){a&&(e.discardDrawing(),e.selectionEvents.removeSelectionEvent(),e.draw=a.interactions.drawInteraction,a.selectInteractions.SelectLayerClickInteraction.remove(),a.selectInteractions.SelectLayerHoverInteraction.remove())}const ke=e=>{var a;e.currentlyDrawing&&((a=e.draw)==null||a.setActive(!1),e.currentlyDrawing=!1,e.requestUpdate())},Jt=(e,a)=>{e.key==="Escape"&&ke(a)};function Ut(e,a){const t=e.drawnFeatures.indexOf(a);t>-1&&Ie(e,t)}function Ie(e,a){if(a>-1&&a<e.drawnFeatures.length){const t=[...e.drawnFeatures];t.splice(a,1),e.drawnFeatures=t,e.emitDrawnFeatures()}}function Gt(e,a){function t(i){i.preventDefault(),i.stopPropagation()}function s(i){i.srcElement.style.opacity="0.4"}function r(i){i.srcElement.style.opacity="1"}["dragenter","dragover","dragleave","drop"].forEach(i=>{a.addEventListener(i,t,!1),["dragenter","dragover"].includes(i)?a.addEventListener(i,s,!1):a.addEventListener(i,r,!1)}),a.addEventListener("drop",i=>Me(i,e),!1)}function Pt(e){e.preventDefault(),e.stopPropagation()}function Me(e,a){Pt(e);let t;"dataTransfer"in e&&e.dataTransfer?t=e.dataTransfer.files:e.target&&"files"in e.target?t=e.target.files:t=[],Array.from(t).forEach(s=>Rt(s,a)),e.target&&"value"in e.target&&(e.target.value="")}function Rt(e,a){const t=new FileReader;t.readAsText(e),t.onloadend=function(){typeof t.result=="string"&&a.handleFeatureChange(t.result,!1,!0,!0)}}var A,q,K,N,O,Z,J,z;class jt extends se{constructor(){super();H(this,A);H(this,q);H(this,K);H(this,N);H(this,O,!1);H(this,Z);H(this,J,[]);H(this,z,t=>Jt(t,this));this.allowModify=!1,this.for="eox-map",this.currentlyDrawing=!1,this.draw=null,this.drawLayer=null,this.layerId="",this.featureName="Feature",this.featureNameKey=null,this.featureStyles=null,this.modify=null,this.multipleFeatures=!1,this.measure=!1,this.importFeatures=!1,this.showEditor=!1,this.showList=!1,this.projection="EPSG:4326",this.type="Polygon",this.selectionEvents=null,this.format="feature",this.unstyled=!1,this.noShadow=!1}static get properties(){return{allowModify:{attribute:"allow-modify",type:Boolean},for:{type:String},currentlyDrawing:{attribute:!1,state:!0,type:Boolean},continuous:{type:Boolean},draw:{attribute:!1,state:!0},drawLayer:{attribute:!1,state:!0},drawnFeatures:{attribute:!1,state:!0,type:Array},featureName:{attribute:"feature-name",type:String},featureNameKey:{attribute:"feature-name-key",type:String},layerId:{attribute:"layer-id",type:String},featureStyles:{type:Object},modify:{attribute:!1,state:!0},multipleFeatures:{attribute:"multiple-features",type:Boolean},measure:{type:Boolean},importFeatures:{attribute:"import-features",type:Boolean},showEditor:{attribute:"show-editor",type:Boolean},showList:{attribute:"show-list",type:Boolean},projection:{type:String},noShadow:{attribute:"no-shadow",type:Boolean},format:{type:String},type:{type:String},unstyled:{type:Boolean}}}set continuous(t){V(this,Z,t),t&&(this.multipleFeatures=!0)}get continuous(){return v(this,Z)}setDrawnFeaturesInternal(t){V(this,O,!0),this.drawnFeatures=t,V(this,O,!1)}set drawnFeatures(t){var r;const s=v(this,J);if(V(this,J,t),this.drawLayer&&!v(this,O)){if(this.drawLayer.getSource().clear(),t!=null&&t.length){const i=((r=this.eoxMap)==null?void 0:r.projection)||"EPSG:3857",l=this.projection||"EPSG:4326";let n=t;i!==l&&(n=t.map(o=>{o=o.clone();const d=o.getGeometry().transform(l,i);return o.setGeometry(d),o})),this.drawLayer.getSource().addFeatures(n)}this.updateGeoJSON()}this.requestUpdate("drawnFeatures",s)}get drawnFeatures(){return v(this,J)}set layerId(t){Ot(this,this.eoxMap,t,v(this,N)),V(this,N,t)}get layerId(){return v(this,N)}startDrawing(){$t(this)}stopDrawing(){ke(this)}discardDrawing(t=!1){Bt(this,t)}removeFeature(t){Ut(this,t)}removeFeatureByIndex(t){Ie(this,t)}handleFeatureChange(t,s=!1,r=!0,i=!1){this.eoxMap.parseTextToFeature(t||JSON.stringify(ve),this.drawLayer,this.eoxMap,s,r,i)}handleFilesChange(t){Me(t,this)}onModifyEnd(){this.emitDrawnFeatures(!0)}updateGeoJSON(){V(this,K,JSON.stringify(this.eoxMap.parseFeature(this.drawnFeatures)||ve,void 0,2))}emitDrawnFeatures(t=!1){At(this,r=>{Fe(this,"drawupdate",{detail:r,activity:t,action:"drawupdate"})})}createRenderRoot(){return this.noShadow?this:super.createRenderRoot()}updateLayer(){this.resetLayer&&this.resetLayer(this);const{EoxMap:t,OlMap:s,reset:r}=we(this,this.multipleFeatures);this.resetLayer=r,this.eoxMap=t,V(this,q,s)}firstUpdated(){var t;this.updateLayer(),this.selectionEvents=Nt(this),this.importFeatures&&Gt(this,this.eoxMap),((t=this.drawnFeatures)==null?void 0:t.length)>0?this.drawnFeatures=[...this.drawnFeatures]:this.updateGeoJSON(),this.requestUpdate()}updated(t){((r=>t.has(r)&&t.get(r)!==void 0)("for")||t.has("type")&&t.get("type")!==this.type||t.has("measure")&&t.get("measure")!==this.measure)&&(this.updateLayer(),this.currentlyDrawing=!1)}get eoxMap(){return v(this,A)}set eoxMap(t){const s=v(this,A);V(this,A,t),this.requestUpdate("eoxMap",s)}connectedCallback(){if(super.connectedCallback(),document.addEventListener("keydown",v(this,z)),this.drawLayer&&this.eoxMap){const{reset:t}=we(this,this.multipleFeatures);this.resetLayer=t}}disconnectedCallback(){var t;super.disconnectedCallback(),document.removeEventListener("keydown",v(this,z)),(t=this.resetLayer)==null||t.call(this,this)}render(){var t;return u`
      <style>
        :host { display: block; }
        ${!this.unstyled&&Mt}
      </style>

      <div class="drawtitle">
        <slot name="drawtitle"
          ><p><strong>Draw</strong></p></slot
        >
      </div>

      <!-- Controller Component -->
      <eox-drawtools-controller
        .drawFunc=${{start:()=>this.startDrawing(),discard:()=>this.discardDrawing(!0),editor:s=>this.handleFeatureChange(s.target.value,!0,!0,!0),import:s=>this.handleFilesChange(s)}}
        ?select=${!!this.layerId}
        .unstyled=${this.unstyled}
        .drawnFeatures=${this.drawnFeatures}
        .currentlyDrawing=${this.currentlyDrawing}
        .multipleFeatures=${this.multipleFeatures}
        .importFeatures=${this.importFeatures}
        .showEditor=${this.showEditor}
        .geoJSON=${v(this,K)}
        .type=${this.type}
      ></eox-drawtools-controller>

      <!-- List Component -->
      ${this.showList&&((t=this.drawnFeatures)!=null&&t.length)?u`<eox-drawtools-list
            .eoxDrawTools=${this}
            .eoxMap=${this.eoxMap}
            .olMap=${v(this,q)}
            .draw=${this.draw}
            .drawLayer=${this.drawLayer}
            .drawnFeatures=${this.drawnFeatures}
            .featureName=${this.featureName}
            .featureNameKey=${this.featureNameKey}
            .modify=${this.modify}
            .unstyled=${this.unstyled}
            @changed=${()=>{this.updateGeoJSON(),this.requestUpdate()}}
          ></eox-drawtools-list>`:R}
    `}}A=new WeakMap,q=new WeakMap,K=new WeakMap,N=new WeakMap,O=new WeakMap,Z=new WeakMap,J=new WeakMap,z=new WeakMap;customElements.define("eox-drawtools",jt);var _t=({selectedStac:e,jsonformSchema:a,jsonformEl:t,isProcessed:s,processResults:r,loading:i,isPolling:l,mapElement:n})=>{gt(async()=>{var o;await fe({enableCompare:((o=n.value)==null?void 0:o.id)==="compare",selectedStac:e,jsonformSchema:a,isProcessed:s,processResults:r,loading:i,isPolling:l,mapElement:n.value})}),je(async o=>{var y,b,S,p;const d=((y=n.value)==null?void 0:y.id)==="compare",g=d?"compareLayers:updated":"layers:updated";if((d?["compareLayertime:updated","compareTime:updated"]:["layertime:updated","time:updated"]).includes(o)){const h=await De({jsonformSchema:a.value,newLayers:d?_e():qe(),enableCompare:d,mapElement:n.value});if(h){const F=Object.values(h.properties??{}).some(U=>{var W,G;return(G=(W=U==null?void 0:U.options)==null?void 0:W.drawtools)==null?void 0:G.layerId})&&!((S=(b=n.value)==null?void 0:b.selectInteractions)!=null&&S.SelectLayerClickInteraction),L=F||JSON.stringify(h)!==JSON.stringify(a.value),M=(p=t.value)==null?void 0:p.value;L&&M&&typeof M=="object"&&(h.default=JSON.parse(JSON.stringify(M))),F&&(a.value=null,await Se()),a.value=h}}o===g&&await fe({enableCompare:d,selectedStac:e,jsonformSchema:a,isProcessed:s,processResults:r,loading:i,isPolling:l,mapElement:n.value})})};function qt(e,a,t,s){const r=Ke(()=>s(),200);X(t,l=>{var n;e.value=((n=l==null?void 0:l.options)==null?void 0:n.execute)||!1});const i=X([e,a],async([l,n],[o,d])=>{var g,y;d&&d.removeEventListener("change",r),l&&n&&(n.removeEventListener("change",r),n.addEventListener("change",r),(g=n.editor)!=null&&g.ready?r():(await Se(),(y=n.editor)!=null&&y.ready&&r()))},{immediate:!0});vt(()=>{a.value&&a.value.removeEventListener("change",r),i()})}var Kt="eox-jsonform{flex-shrink:0;min-height:0;padding:0 12px}.bg-surface:has(.eodash-process-container){height:calc(100% - 30px);overflow:hidden}.eodash-process-container{flex-direction:column;height:100%;display:flex;overflow:hidden}.eodash-process-content{scrollbar-gutter:stable;flex-direction:column;flex-grow:1;min-height:0;display:flex;overflow:hidden auto}.eodash-process-content>.eodash-chart-wrapper:not(.fit-x-layout):not(.intrinsic-height-layout){flex:1 1 0;height:auto;min-height:180px}.eodash-process-content>.eodash-chart-wrapper.fit-x-layout,.eodash-process-content>.eodash-chart-wrapper.intrinsic-height-layout{flex:none;height:auto!important}.eodash-process-actions{text-align:right;background:inherit;border-top:1px solid #0000001a;flex-shrink:0;padding:4px 12px}",Zt={ref:"container",class:"eodash-process-container"},zt={class:"eodash-process-content"},Wt=[".schema"],Qt={key:0,class:"eodash-process-actions"},La=xe({__name:"index",props:{enableCompare:{type:Boolean,default:!1},vegaEmbedOptions:{type:Object,default(){return{actions:{fullscreen:!1}}}}},setup(e){const a=We(),t=x(!1),s=x(null),r=ft("jsonformEl");let i=null;const l=c=>{d.value&&c.isUser===!0&&(i=c)};X(r,(c,f)=>{f&&f.removeEventListener("change",l),i=null,c&&c.addEventListener("change",l)}),X(r,c=>{if(c&&c.shadowRoot){const f="eodash-drawtools-inline-style";if(!c.shadowRoot.getElementById(f)){const m=document.createElement("style");m.id=f,m.textContent=`
        /* Compact standard form elements */
        .form-control, .form-group {
          margin-bottom: 8px !important;
        }
        .form-control > label, .form-group > label {
          margin-bottom: 2px !important;
          font-size: 0.9em;
        }
        
        /* Specific layout for drawtools */
        .form-control:has(eox-drawtools) {
          position: relative;
          padding: 8px 12px !important;
          border: none !important;
          background: transparent !important;
          margin-bottom: 8px !important;
        }
        .form-control:has(eox-drawtools) > label {
          position: absolute;
          left: 12px;
          top: 8px;
          margin: 0 !important;
          width: calc(100% - 180px); /* Give label maximum available width */
          line-height: 1.2;
          display: flex;
          align-items: flex-start;
          padding-top: 8px;
          pointer-events: none; /* Let clicks pass through to buttons if they overlap slightly */
        }
        .form-control:has(eox-drawtools) > eox-drawtools {
          display: block;
          width: 100%;
        }
      `,c.shadowRoot.appendChild(m)}const w=()=>{var k;const m=(k=c==null?void 0:c.shadowRoot)==null?void 0:k.querySelector("eox-drawtools");if(m&&m.shadowRoot&&!m.shadowRoot.getElementById("eodash-drawtools-indent-style")){const C=document.createElement("style");return C.id="eodash-drawtools-indent-style",C.textContent=`
            eox-drawtools-controller {
              display: flex;
              justify-content: flex-end; /* Push buttons to the right */
              min-height: 40px;
              width: 100%;
            }
            eox-drawtools-list {
              display: block;
              margin-top: 10px;
              width: 100%;
            }
          `,m.shadowRoot.appendChild(C),!0}return!1};if(!w()){const m=new MutationObserver(()=>{w()&&m.disconnect()});m.observe(c.shadowRoot,{childList:!0,subtree:!0})}}});const n=te(()=>{var c;return(c=S.value)==null?void 0:c.links.filter(f=>f.endpoint==="eoxhub_workspaces").length}),o=x(!1),d=x(!1),g=x(!1),y=x([]),b=te(()=>!d.value&&!!s.value&&!!r.value),{selectedStac:S,selectedCompareStac:p}=Be(Ae()),h=e.enableCompare?p:S,F=e.enableCompare?Ne:Oe,L=e.enableCompare?Je:Ue,M=e.enableCompare?Xe:Ye,U=te(()=>{var c;return L.value+((c=F.value)==null?void 0:c.id)+JSON.stringify(s.value)});_t({selectedStac:h,mapElement:F,jsonformSchema:s,jsonformEl:r,isProcessed:t,processResults:y,loading:o,isPolling:g});const W=c=>{const f=y.value.filter(Boolean);f.length&&a("process-download",{indicator:L.value,source:"download-button",fileCount:f.length},c,e.enableCompare?"compare":"primary"),f.forEach(w=>{var k;let m="";typeof w=="string"?(m=w.includes("/")?w.split("/").pop()??"":w,m=m.includes("?")?m.split("?")[0]:m):m=((k=h.value)==null?void 0:k.id)+"_process_results.json",et(m,w)})},G=async c=>{var C,re,ie,ne;const f=(c==null?void 0:c.type)==="click"?c:i;if(i=null,tt(s.value).some(Y=>{var oe,le;const E=(le=(oe=r.value)==null?void 0:oe.value)==null?void 0:le[Y];return!E||Array.isArray(E)&&!E.length})){t.value=!1;const Y=e.enableCompare?Ze:ze;Y.value=null;return}const w=(C=r.value)==null?void 0:C.editor.validate();if(w!=null&&w.length){console.warn("[eodash] Form validation failed",w);return}f&&a("process-execute",{processId:(re=h.value)==null?void 0:re.id,indicator:L.value,parameters:(ie=r.value)==null?void 0:ie.value,source:f.type==="click"?"execute-button":"auto-execute"},f,e.enableCompare?"compare":"primary"),y.value=[];const m=e.enableCompare?pe.value:he.value;await Te({jobs:M,selectedStac:h,jsonformEl:r,jsonformSchema:s,loading:o,isPolling:g,processResults:y,mapElement:F.value}),t.value=!0,n.value&&at(M,L.value);const k=e.enableCompare?pe.value:he.value;f&&k&&k!==m&&a("poi-change",{poi:k,previousPoi:m||null,indicator:L.value,mapId:(ne=F.value)==null?void 0:ne.id},f,e.enableCompare?"compare":"primary")};return qt(d,r,s,G),(c,f)=>($(),T("div",Zt,[mt("div",zt,[yt(Qe,{"map-element":Q(F),"enable-compare":e.enableCompare},null,8,["map-element","enable-compare"]),s.value?($(),T("eox-jsonform",{key:U.value,ref_key:"jsonformEl",ref:r,".schema":s.value},null,40,Wt)):P("v-if",!0),Q(Ge)?P("v-if",!0):($(),ee(Ee,{key:1,"vega-embed-options":e.vegaEmbedOptions,"enable-compare":e.enableCompare},null,8,["vega-embed-options","enable-compare"]))]),b.value||y.value.length&&t.value&&!n.value?($(),T("div",Qt,[b.value?($(),ee(ue,{key:0,loading:o.value,style:{"margin-right":"8px"},"append-icon":[Q(Pe)],density:"comfortable",size:"small",onClick:G},{default:me(()=>[...f[0]||(f[0]=[ye(" Execute ",-1)])]),_:1},8,["loading","append-icon"])):P("v-if",!0),y.value.length&&t.value&&!n.value?($(),ee(ue,{key:1,color:"primary",style:{"margin-right":"8px"},"append-icon":[Q(Re)],size:"small",density:"comfortable",onClick:W},{default:me(()=>[...f[1]||(f[1]=[ye(" Download ",-1)])]),_:1},8,["append-icon"])):P("v-if",!0)])):P("v-if",!0)],512))}},[["styles",[Kt]]]);export{La as default};
