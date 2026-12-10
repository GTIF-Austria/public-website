class m extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this._observer=new MutationObserver(()=>this._setupSlots())}connectedCallback(){this.shadowRoot.innerHTML=`
      <style>
        :host {
          display: block;
          position: relative;
          width: 100%;
          height: 100%;
          flex: 1 1 100%;
          overflow: hidden;
          container-type: inline-size;
        }
        ::slotted([slot="map"]) {
          position: absolute !important;
          top: 0 !important;
          left: 0 !important;
          width: 100% !important;
          height: 100% !important;
          z-index: 0 !important;
          display: block !important;
        }
        .sidebar, .sidebar-left {
          position: absolute;
          top: 1rem;
          left: 1rem;
          width: var(--eox-workspace-sidebar-width, clamp(280px, 24cqi, 380px));
          max-width: calc(100% - 2rem);
          max-height: calc(100% - 2rem);
          z-index: 10;
          pointer-events: none;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          overflow-y: auto;
          overflow-x: hidden;
          padding: 4px;
        }
        .sidebar-right {
          position: absolute;
          top: 1rem;
          right: 1rem;
          width: var(--eox-workspace-sidebar-width, clamp(280px, 24cqi, 380px));
          max-width: calc(100% - 2rem);
          max-height: calc(100% - 2rem);
          z-index: 10;
          pointer-events: none;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          overflow-y: auto;
          overflow-x: hidden;
          padding: 4px;
        }
        @container (max-width: 900px) {
          .sidebar, .sidebar-left, .sidebar-right {
            width: min(320px, calc(50% - 1.5rem));
            max-width: calc(50% - 1.5rem);
          }
        }
        @container (max-width: 600px) {
          .sidebar, .sidebar-left {
            top: 0.5rem;
            left: 0.5rem;
            right: 0.5rem;
            width: auto;
            max-width: calc(100% - 1rem);
            max-height: 45%;
          }
          .sidebar-right {
            top: auto;
            bottom: 0.5rem;
            left: 0.5rem;
            right: 0.5rem;
            width: auto;
            max-width: calc(100% - 1rem);
            max-height: 45%;
          }
        }
        .sidebar::-webkit-scrollbar, .sidebar-left::-webkit-scrollbar, .sidebar-right::-webkit-scrollbar {
          width: 6px;
        }
        .sidebar::-webkit-scrollbar-thumb, .sidebar-left::-webkit-scrollbar-thumb, .sidebar-right::-webkit-scrollbar-thumb {
          background-color: rgba(0,0,0,0.2);
          border-radius: 4px;
        }
        ::slotted([slot="sidebar"]),
        ::slotted([slot="sidebar-left"]),
        ::slotted([slot="sidebar-right"]),
        ::slotted([slot="right"]) {
          pointer-events: auto !important;
          width: 100% !important;
          height: auto !important;
          box-sizing: border-box !important;
        }
      </style>
      <slot name="map"></slot>
      <div class="sidebar sidebar-left">
        <slot name="sidebar"></slot>
        <slot name="sidebar-left"></slot>
      </div>
      <div class="sidebar-right">
        <slot name="sidebar-right"></slot>
        <slot name="right"></slot>
      </div>
      <slot></slot>
    `,this._setupSlots(),this._observer.observe(this,{childList:!0,subtree:!0})}disconnectedCallback(){this._observer&&this._observer.disconnect()}_setupSlots(){const o=Array.from(this.children);if(o.length===0)return;const e=o[0];if(e){e.hasAttribute("slot")||e.setAttribute("slot","map"),e.style.width="100%",e.style.height="100%",e.style.display="flex",e.style.flexDirection="row",e.style.position="absolute",e.style.top="0",e.style.left="0",e.style.zIndex="0";const i=Array.from(e.children||[]);i.length>=2&&i.forEach(t=>{t.style.flex="1 1 50%",t.style.width="50%",t.style.height="100%",t.style.position="relative",t.style.display="block",(t.querySelectorAll?Array.from(t.querySelectorAll("eox-map")):[]).forEach(r=>{r.style.width="100%",r.style.height="100%",r.style.display="block",r.map&&r.map.updateSize()})})}let s=!1;for(let i=1;i<o.length;i++){const t=o[i];t.id==="right_col"||t.getAttribute("slot")==="sidebar-right"||t.getAttribute("slot")==="right"||o.length>=3&&i>=2&&t.id!=="left_col"?(s=!0,(!t.hasAttribute("slot")||t.getAttribute("slot")!=="sidebar-right")&&t.setAttribute("slot","sidebar-right")):(!t.hasAttribute("slot")||t.getAttribute("slot")!=="sidebar")&&t.setAttribute("slot","sidebar"),t.style.width="100%",t.style.height="auto",t.style.boxSizing="border-box",(t.querySelectorAll?Array.from(t.querySelectorAll("a2ui-card, a2ui-basic-card")):[]).forEach(a=>{a.style.margin="0",a.style.width="100%",a.style.maxWidth="100%",a.style.height="auto",a.style.boxSizing="border-box",a.style.wordBreak="break-word",a.style.overflowWrap="break-word"})}if(this.shadowRoot){const i=this.shadowRoot.querySelector(".sidebar-right");i&&(i.style.display=s?"flex":"none")}}}customElements.define("eox-map-workspace",m);class b extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}connectedCallback(){this.shadowRoot.innerHTML=`
      <style>
        :host {
          display: block !important;
          width: 100% !important;
          height: 100% !important;
          position: relative !important;
          overflow: hidden !important;
        }
        .container {
          display: flex !important;
          flex-direction: row !important;
          width: 100% !important;
          height: 100% !important;
          position: relative !important;
        }
        ::slotted(*) {
          flex: 1 1 50% !important;
          width: 50% !important;
          height: 100% !important;
          position: relative !important;
          display: block !important;
          box-sizing: border-box !important;
        }
      </style>
      <div class="container">
        <slot></slot>
      </div>
    `}}customElements.get("eox-map-side-by-side")||customElements.define("eox-map-side-by-side",b);class g extends HTMLElement{static get observedAttributes(){return["column-width","fill-grid","gap","row-height"]}constructor(){super(),this.mediaBreakpoints=[0,600,1280],this.attachShadow({mode:"open"})}connectedCallback(){this.render()}render(){this.shadowRoot.innerHTML=`
    <style>
      :host {
        --row-height: ${this.getAttribute("row-height")||"1fr"};
        --column-width: ${this.getAttribute("column-width")||"1fr"};
        container-type: inline-size;
        display: grid;
        padding: ${this.getAttribute("gap")||0}px;
        height: 100%;
        box-sizing: border-box;
        gap: ${this.getAttribute("gap")||"0"}px;
        ${this.getAttribute("fill-grid")!==null?`
          grid-template-columns: var(--eox-layout-columns, repeat(auto-fill, minmax(var(--column-width, 300px), 1fr)));
          grid-template-rows: var(--eox-layout-rows, repeat(auto-fill, minmax(0, var(--row-height, 300px))));
          grid-auto-columns: var(--column-width, 300px);
          grid-auto-rows: var(--row-height, 300px);
          `:`
          grid-template-columns: var(--eox-layout-columns, repeat(12, ${this.getAttribute("column-width")?"var(--column-width)":"minmax(0, var(--column-width))"}));
          grid-template-rows: var(--eox-layout-rows, repeat(12, ${this.getAttribute("row-height")?"var(--row-height)":"minmax(0, var(--row-height))"}));
          `}
        overflow: auto;
      }
    </style>
    <slot></slot>
  `}attributeChangedCallback(o,e,s){e!==s&&(this[o]=s),this.render()}}class u extends HTMLElement{static get observedAttributes(){return["x","y","w","h"]}constructor(){super(),this.attachShadow({mode:"open"})}connectedCallback(){this.render()}render(){var e,s;const o=(i,t=0)=>i!=null&&i.toString().includes("/")?i.split("/")[t]:i;this.shadowRoot.innerHTML=`
      <style>
        :host {
          overflow: hidden;
        }
          ${(s=(e=this.parentElement)==null?void 0:e.mediaBreakpoints)==null?void 0:s.map((i,t)=>{const l=o(this.getAttribute("w"),t),r=o(this.getAttribute("h"),t),a=o(this.getAttribute("x"),t),h=o(this.getAttribute("y"),t),d=r==="auto",c=l==="0"||r==="0",p=this.parentElement&&this.parentElement.getAttribute("fill-grid")!==null;return`
              @container (min-width: ${i}px) {
                :host {
                  ${p?`
                    grid-column: span ${l};
                    grid-row: ${d?"auto":`span ${r}`};
                    `:`
                    grid-column: ${parseInt(a)+1} / span ${l};
                    grid-row: ${parseInt(h)+1} / ${d?"auto":`span ${r}`};
                    `}
                  ${d?"align-self: start; height: fit-content;":""}
                  display: ${c?"none":"block"};
                }
              }
              `}).join(`
`)}
      </style>
      <slot></slot>
    `}attributeChangedCallback(o,e,s){e!==s&&(this[o]=s),this.render()}}customElements.define("eox-layout",g);customElements.define("eox-layout-item",u);export{g as EOxLayout,u as EOxLayoutItem,b as EOxMapSideBySide,m as EOxMapWorkspace};
