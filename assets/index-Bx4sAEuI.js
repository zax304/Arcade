(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var A=class{#e=new Map;constructor(e){for(let t of Object.keys(e??{})){let n=e?.[t];n&&this.on(t,n)}}on(e,t){let n=this.#e.get(e);return n||this.#e.set(e,n=new Set),n.add(t),this}off(e,t){let n=this.#e.get(e);return n?.delete(t)&&n.size===0&&this.#e.delete(e),this}emit(e,...[t]){let n=this.#e.get(e);if(!n)return;let r=Object.freeze({type:e,detail:t});for(let e of[...n])try{e(r)}catch(e){queueMicrotask(()=>{throw e})}}};function M(e,t){let n=n=>M(e.then(async e=>(await n(e),e)),t),r={then:(t,n)=>e.then(t,n),catch:t=>e.catch(t),finally:t=>e.finally(t),[Symbol.toStringTag]:`PromisePlay`,config:(t=>t===void 0?e.then(e=>e.config()):n(e=>e.config(t))),options:(t=>t===void 0?e.then(e=>e.options()):n(e=>e.options(t))),assets:(t=>t===void 0?e.then(e=>e.assets()):n(e=>e.assets(t))),storage:(t=>t===void 0?e.then(e=>e.storage()):n(e=>e.storage(t))),mount:e=>n(t=>t.mount(e)),on:(e,n)=>(t.on(e,n),r),off:(e,n)=>(t.off(e,n),r),restart:e=>n(t=>t.restart(e)),destroy:()=>e.then(e=>e.destroy())};return r}var N=class{#e;#t;#n;#r;#i;constructor(e,t,n){this.#e=e,this.#n=n??new A(t?.on),this.#t={config:B(e.config,t?.config),options:B(e.options,t?.options),assets:B(e.assets,t?.assets),storage:B(e.storage,t?.storage)},this.#r=t?.mount}mounted(e){}patched(e,t){}emit(e,...t){this.#n.emit(e,...t)}get target(){return this.#r}config(e){return arguments.length===0?Promise.resolve(this.#o(`config`)):this.#s(`config`,e)}options(e){return arguments.length===0?Promise.resolve(this.#o(`options`)):this.#s(`options`,e)}assets(e){return arguments.length===0?Promise.resolve(this.#o(`assets`)):this.#s(`assets`,e)}storage(e){return arguments.length===0?Promise.resolve(this.#o(`storage`)):this.#s(`storage`,e)}mount(e){return this.#r=e,this.#c(()=>this.#a())}on(e,t){return this.#n.on(e,t),M(Promise.resolve(this),this.#n)}off(e,t){return this.#n.off(e,t),M(Promise.resolve(this),this.#n)}restart(e){return this.#c(async()=>{e&&Object.assign(this.#t.options,e),await this.#a();let t={...this.#t.options};await this.open(t),this.#u(`start`,t)})}async destroy(){await this.#l(async()=>{await this.close(),this.#r=void 0,this.#i=void 0,this.#u(`exit`,void 0)})}async#a(){this.#r&&this.#r!==this.#i&&(this.#i=this.#r,await this.mounted(this.#r))}#o(e){let t=this.#e[e],n=this.#t[e],r={};for(let e of Object.keys(t))r[e]={...t[e],value:n[e]};return r}#s(e,t){return Object.assign(this.#t[e],t),this.#c(async()=>{await this.patched(e,t??{})})}#c(e){return M(this.#l(e),this.#n)}async#l(e){try{return await e(),this}catch(e){let t=e instanceof Error?e:Error(String(e));throw this.#u(`error`,t),t}}#u(e,t){this.#n.emit(e,t)}};function B(e,t){let n={};for(let[t,r]of Object.entries(e))r.default!==void 0&&(n[t]=r.default);return Object.assign(n,t)}var i=class{#e;#t;events;constructor(e){this.#e={...e},this.events=new A(e?.on)}config(e){return arguments.length===0?this.#n().config():this.#r(`config`,e)}options(e){return arguments.length===0?this.#n().options():this.#r(`options`,e)}assets(e){return arguments.length===0?this.#n().assets():this.#r(`assets`,e)}storage(e){return arguments.length===0?this.#n().storage():this.#r(`storage`,e)}mount(e){return this.#e.mount=e,this.#t?.mount(e),this}on(e,t){return this.events.on(e,t),this}off(e,t){return this.events.off(e,t),this}start(e){return this.#t??=this.createPlay(this.#e,this.events),this.#t.restart(e)}#n(){return this.#t??this.createPlay(this.#e,this.events)}#r(e,t){return this.#e[e]={...this.#e[e],...t},this.#t&&t&&this.#t[e](t),this}};Object.freeze({ArrowUp:`up`,ArrowDown:`down`,ArrowLeft:`left`,ArrowRight:`right`,Enter:`accept`," ":`accept`,Escape:`back`,Backspace:`back`,Tab:`more`,v:`more`,V:`more`,ContextMenu:`more`,q:`prev`,Q:`prev`,e:`next`,E:`next`,F1:`menu`}),Object.freeze({0:`accept`,1:`back`,2:`more`,3:`more`,4:`prev`,5:`next`,9:`menu`,12:`up`,13:`down`,14:`left`,15:`right`}),Object.freeze({delay:380,interval:110,axis:.6}),Object.freeze({"--wg-bg":`#07080c`,"--wg-surface":`rgb(18 20 28 / 0.78)`,"--wg-line":`rgb(255 255 255 / 0.12)`,"--wg-text":`#f4f6fb`,"--wg-muted":`#8e97a9`,"--wg-ok":`#4ade80`,"--wg-danger":`#f87171`,"--wg-focus":`#ffffff`,"--wg-focus-ring":`0 0 0 3px #ffffff`,"--wg-radius":`22px`,"--wg-radius-small":`12px`,"--wg-gap":`16px`,"--wg-font-display":`'Unbounded Variable', 'Unbounded', system-ui, sans-serif`,"--wg-font-ui":`'Inter Variable', 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif`,"--wg-ease":`cubic-bezier(0.2, 0.8, 0.2, 1)`,"--wg-safe-top":`env(safe-area-inset-top, 0px)`,"--wg-safe-bottom":`env(safe-area-inset-bottom, 0px)`}),Object.freeze({up:12,down:13,left:14,right:15}),Object.freeze({megadrive:{system:`megadrive`,title:`Mega Drive`,aspect:4/3,faces:[{label:`X`,index:2,x:.18,y:.32,size:.25},{label:`Y`,index:3,x:.5,y:.26,size:.25},{label:`Z`,index:4,x:.82,y:.2,size:.25},{label:`A`,index:0,x:.18,y:.7,size:.3},{label:`B`,index:1,x:.5,y:.64,size:.3},{label:`C`,index:5,x:.82,y:.58,size:.3}],start:{label:`Start`,index:9}},neogeo:{system:`neogeo`,title:`Neo Geo`,aspect:4/3,faces:[{label:`D`,index:3,x:.5,y:.18,size:.32,color:`#3b82f6`},{label:`C`,index:2,x:.18,y:.5,size:.32,color:`#22c55e`},{label:`B`,index:1,x:.82,y:.5,size:.32,color:`#facc15`},{label:`A`,index:0,x:.5,y:.82,size:.32,color:`#ef4444`}],select:{label:`Select`,index:8},start:{label:`Start`,index:9}},snes:{system:`snes`,title:`Super Nintendo`,aspect:4/3,faces:[{label:`X`,index:3,x:.5,y:.18,size:.32,color:`#3b82f6`},{label:`Y`,index:2,x:.18,y:.5,size:.32,color:`#22c55e`},{label:`A`,index:1,x:.82,y:.5,size:.32,color:`#ef4444`},{label:`B`,index:0,x:.5,y:.82,size:.32,color:`#facc15`}],l:{label:`L`,index:4},r:{label:`R`,index:5},select:{label:`Select`,index:8},start:{label:`Start`,index:9}},gba:{system:`gba`,title:`Game Boy Advance`,aspect:1.5,faces:[{label:`B`,index:1,x:.28,y:.64,size:.38},{label:`A`,index:0,x:.72,y:.4,size:.38}],l:{label:`L`,index:4},r:{label:`R`,index:5},select:{label:`Select`,index:8},start:{label:`Start`,index:9}},gbc:{system:`gbc`,title:`Game Boy Color`,aspect:10/9,faces:[{label:`B`,index:1,x:.28,y:.64,size:.38},{label:`A`,index:0,x:.72,y:.4,size:.38}],select:{label:`Select`,index:8},start:{label:`Start`,index:9}},gb:{system:`gb`,title:`Game Boy`,aspect:10/9,faces:[{label:`B`,index:1,x:.28,y:.64,size:.38},{label:`A`,index:0,x:.72,y:.4,size:.38}],select:{label:`Select`,index:8},start:{label:`Start`,index:9}}}),Object.freeze({"settings.title":{en:`Settings`,es:`Ajustes`},"settings.group.video":{en:`Video`,es:`Vídeo`},"settings.group.audio":{en:`Audio`,es:`Audio`},"settings.group.emulation":{en:`Emulation`,es:`Emulación`},"settings.group.game":{en:`Game`,es:`Juego`},"settings.group.controls":{en:`Controls`,es:`Controles`},"settings.yes":{en:`Yes`,es:`Sí`},"settings.no":{en:`No`,es:`No`},"settings.restart":{en:`Applies on restart`,es:`Se aplica al reiniciar`},"settings.reset":{en:`Reset to defaults`,es:`Restablecer`},"settings.resetAsk":{en:`Put every setting back to its default?`,es:`¿Volver a dejar todos los ajustes como venían?`},"settings.hints":{en:`A / ◀ ▶ Change · Y Details · B Back`,es:`A / ◀ ▶ Cambiar · Y Detalles · B Volver`},"controls.capture":{en:`Press a key or a button… (Escape cancels)`,es:`Pulsa una tecla o un botón… (Escape cancela)`},"controls.none":{en:`—`,es:`—`},"fullscreen.toggle":{en:`Fullscreen`,es:`Pantalla completa`},"perf.fps":{en:`{fps} fps`,es:`{fps} fps`},"perf.frame":{en:`{avg} ms (worst {worst})`,es:`{avg} ms (peor {worst})`},"perf.dropped":{en:`{dropped} dropped`,es:`{dropped} perdidos`}}),Object.freeze({keepScreenOn:{default:!0,live:!0,group:`video`,label:{en:`Keep the screen on`,es:`Mantener la pantalla encendida`},description:`Holds a screen Wake Lock while the game runs, released when it is paused or hidden.`},showPerformance:{default:!1,live:!0,group:`video`,label:{en:`Show performance`,es:`Mostrar rendimiento`},description:`An overlay with frames per second, frame time and dropped frames.`}}),Object.freeze({frameSync:{default:`display`,enum:[`display`,`audio`],valueLabels:[{en:`Display`,es:`Pantalla`},{en:`Audio`,es:`Audio`}],live:!0,group:`emulation`,label:{en:`Sync`,es:`Sincronización`},description:`What paces the frames: the display refresh, or the audio clock (steady on 120 Hz screens).`}}),Object.freeze([`A`,`B`,`X`,`Y`,`LB`,`RB`,`LT`,`RT`,`Select`,`Start`,`L3`,`R3`,`↑`,`↓`,`←`,`→`,`Home`]),Object.freeze({" ":`Space`,ArrowUp:`↑`,ArrowDown:`↓`,ArrowLeft:`←`,ArrowRight:`→`,Escape:`Esc`}),Object.freeze({ArrowUp:`↑`,ArrowDown:`↓`,ArrowLeft:`←`,ArrowRight:`→`,Escape:`Esc`,ShiftLeft:`Shift (L)`,ShiftRight:`Shift (R)`,ControlLeft:`Ctrl (L)`,ControlRight:`Ctrl (R)`,AltLeft:`Alt (L)`,AltRight:`Alt (R)`,MetaLeft:`Meta (L)`,MetaRight:`Meta (R)`}),Object.freeze([8,3]);var a={region:`auto`,interpolation:`gaussian`,renderFilter:`pixelated`,cropOverscan:!0,aspect:`4:3`,multitap:!1,maxSpriteTilesPerLine:34,superFXClockMultiplier:100,volume:1,gamepads:!0,logLevel:`error`,escMenu:!0},o={auto:0,ntsc:1,pal:2},s={none:0,linear:1,gaussian:2,cubic:3,sinc:4},c={off:0,error:1,debug:2},ee=[{id:`video`,label:`Video`,options:[{key:`renderFilter`,label:`Image filtering`,description:`Scaling filter applied when the picture is stretched to the canvas. Pixelated keeps pixel art crisp; smooth softens it.`,type:`enum`,default:a.renderFilter,values:[{value:`pixelated`,label:`Pixelated`},{value:`smooth`,label:`Smooth`}]},{key:`aspect`,label:`Aspect ratio`,description:`Presented aspect ratio: 4:3 is the picture as it looked on a CRT; 1:1 shows square pixels.`,type:`enum`,default:a.aspect,values:[{value:`4:3`,label:`4:3`},{value:`1:1`,label:`1:1`}]},{key:`cropOverscan`,label:`Crop overscan`,description:`Crop the picture to 224 lines. Off shows the full 239-line output, including the rows many games leave as garbage.`,type:`boolean`,default:a.cropOverscan}]},{id:`audio`,label:`Audio`,options:[{key:`volume`,label:`Volume`,description:`Master audio volume.`,type:`number`,default:a.volume,values:[{value:0,label:`Mute`},{value:.25,label:`25%`},{value:.5,label:`50%`},{value:.75,label:`75%`},{value:1,label:`100%`}],range:{minimum:0,maximum:1}},{key:`interpolation`,label:`DSP interpolation`,description:`How the DSP resamples its 8-bit samples. Gaussian is what the real hardware does; the others trade accuracy for sharpness.`,type:`enum`,default:a.interpolation,values:[{value:`none`,label:`None`},{value:`linear`,label:`Linear`},{value:`gaussian`,label:`Gaussian`},{value:`cubic`,label:`Cubic`},{value:`sinc`,label:`Sinc`}]}]},{id:`emulation`,label:`Emulation`,options:[{key:`region`,label:`Region`,description:`Video standard: auto follows the cartridge header, or force NTSC (60.098Hz) / PAL (50.007Hz). The core reads it while mapping the cartridge, so the game restarts to apply it.`,type:`enum`,default:a.region,requiresReset:!0,values:[{value:`auto`,label:`Auto`},{value:`ntsc`,label:`NTSC`},{value:`pal`,label:`PAL`}]},{key:`maxSpriteTilesPerLine`,label:`Sprite limit`,description:`Sprite tiles drawn per scanline. 34 matches hardware, flicker included; 128 removes sprite dropout.`,type:`number`,default:a.maxSpriteTilesPerLine,integer:!0,values:[{value:34,label:`Hardware`},{value:128,label:`No limit`}]},{key:`superFXClockMultiplier`,label:`Super FX clock`,description:`Super FX clock as a percentage of stock. Above 100 speeds up Star Fox / Yoshi’s Island; it is a hack, not accuracy.`,type:`number`,default:a.superFXClockMultiplier,integer:!0,values:[{value:50,label:`50%`},{value:100,label:`100%`},{value:200,label:`200%`},{value:400,label:`400%`}],range:{minimum:50,maximum:400}}]},{id:`controllers`,label:`Controllers`,options:[{key:`multitap`,label:`Multitap`,description:`Emulate the 5-player Multitap in controller port 2, giving pads 2-5. Only a handful of games support it.`,type:`boolean`,default:a.multitap},{key:`gamepads`,label:`Gamepads`,description:`Poll connected gamepads (standard mapping) each frame.`,type:`boolean`,default:a.gamepads}]},{id:`debug`,label:`Debug`,options:[{key:`logLevel`,label:`Core logging`,description:`Core messages printed to the browser console: errors and warnings, or also its informational ones.`,type:`enum`,default:a.logLevel,values:[{value:`off`,label:`Off`},{value:`error`,label:`Errors`},{value:`debug`,label:`Debug`}]}]}],l=ee.flatMap(e=>e.options),u=new Map(l.map(e=>[e.key,e]));function d(e){return u.get(e)}function f(e,t){if(e.type===`boolean`)return typeof t==`boolean`?t:void 0;if(e.type===`enum`){let n=String(t);return e.values.some(e=>e.value===n)?n:void 0}let n=typeof t==`number`?t:Number(t);if(Number.isFinite(n))return e.range?Math.min(e.range.maximum,Math.max(e.range.minimum,n)):e.values.some(e=>e.value===n)?n:void 0}var p={width:256,height:224,aspect:`4:3`},m={video:`video`,audio:`audio`,emulation:`emulation`,controllers:`emulation`},h={renderFilter:{label:`Suavizado`,values:{pixelated:`Píxeles nítidos`,smooth:`Suavizado`}},aspect:{label:`Proporción`},cropOverscan:{label:`Recortar el overscan`},volume:{label:`Volumen`,values:{Mute:`Silencio`}},interpolation:{label:`Interpolación del DSP`,values:{none:`Ninguna`,linear:`Lineal`,gaussian:`Gaussiana`,cubic:`Cúbica`}},region:{label:`Región`,values:{auto:`Automática`}},maxSpriteTilesPerLine:{label:`Límite de sprites`,values:{Hardware:`El de la consola`,"No limit":`Sin límite`}},superFXClockMultiplier:{label:`Reloj del Super FX`},multitap:{label:`Multitap`},gamepads:{label:`Mandos`}},g=e=>ee.find(t=>t.options.some(t=>t.key===e))?.id,_={config:{jsUrl:{live:!1,description:`Emscripten glue URL. Defaults to ./snes9x.js.`},wasmUrl:{live:!1,description:`WASM URL. Defaults to ./snes9x.wasm.`}},options:{...Object.fromEntries(l.map(e=>[e.key,{default:e.default,description:e.description,live:!e.requiresReset,...e.type===`boolean`?{enum:[!0,!1]}:{enum:e.values.map(e=>e.value)},...function(e){let t=m[g(e.key)??``];if(!t)return{};let n=h[e.key],r=n?{en:e.label,es:n.label}:e.label;return e.type===`boolean`?{label:r,group:t}:{label:r,group:t,valueLabels:e.values.map(e=>{let t=n?.values?.[String(e.value)]??n?.values?.[e.label];return t?{en:e.label,es:t}:e.label})}}(e)}])),escMenu:{default:!0,enum:[!0,!1],live:!1,description:`The built-in settings overlay on Escape. Off when the engine app runs the game (its pause menu has Escape).`}},assets:{rom:{allowedTypes:[`.sfc`,`.smc`,`.fig`,`.swc`],live:!1,description:`The Super Nintendo / Super Famicom cartridge. Required to start.`}},storage:{namespace:{default:`default`,live:!1,description:`Folder for this game's battery RAM and save states (OPFS snes9x/<namespace>/).`},persist:{enum:[`opfs`,null],live:!1,description:`null keeps nothing; otherwise the folder is mirrored to OPFS.`}}},te=`
:host {
  --accent: var(--snes9x-menu-accent, var(--demo-accent, #6657b2));
  --accent-2: var(--snes9x-menu-accent-2, var(--demo-accent2, #c44a5c));
  --text: var(--snes9x-menu-text, #ececf2);
  --muted: var(--snes9x-menu-muted, #9494a6);
  --panel: var(--snes9x-menu-panel, rgba(18, 17, 25, 0.96));

  position: absolute;
  inset: 0;
  z-index: 30;
  display: none;
  font-family: var(--demo-font-sans, system-ui, -apple-system, "Segoe UI", sans-serif);
  color: var(--text);
}

:host([open]) { display: block; }

.scrim {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: clamp(0.5rem, 3vh, 2rem);
  background: rgba(0, 0, 0, 0.62);
  backdrop-filter: blur(3px);
}

.panel {
  display: flex;
  flex-direction: column;
  width: min(34rem, 100%);
  max-height: 100%;
  background: var(--panel);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-top: 2px solid var(--accent);
  border-radius: 4px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.7);
  overflow: hidden;
}

/* The panel only takes focus to keep keystrokes off the game; the row
   highlight is what tracks the selection, so a ring around the whole dialog
   would just be noise. */
.panel:focus { outline: none; }

header {
  display: flex;
  align-items: baseline;
  gap: 0.6rem;
  padding: 0.85rem 1rem 0.7rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.09);
}

h2 {
  margin: 0;
  font-size: 0.85rem;
  font-weight: 800;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--accent);
}

.system {
  margin-left: auto;
  font-family: var(--demo-font-mono, ui-monospace, monospace);
  font-size: 0.65rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
}

.body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 0.35rem 0.35rem 0.6rem;
  scrollbar-width: thin;
}

h3 {
  margin: 0.7rem 0 0.25rem;
  padding: 0 0.65rem;
  font-family: var(--demo-font-mono, ui-monospace, monospace);
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted);
}

.row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.4rem 0.65rem;
  border-left: 2px solid transparent;
  border-radius: 2px;
  cursor: default;
}

.row[data-active="true"] {
  background: rgba(255, 255, 255, 0.06);
  border-left-color: var(--accent);
}

.label {
  flex: 1;
  min-width: 0;
  font-size: 0.82rem;
}

.tag {
  margin-left: 0.4rem;
  padding: 0.05rem 0.3rem;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 2px;
  font-family: var(--demo-font-mono, ui-monospace, monospace);
  font-size: 0.55rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
  vertical-align: middle;
}

.control {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0.2rem;
}

.chip {
  padding: 0.2rem 0.5rem;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.03);
  color: var(--muted);
  font: inherit;
  font-size: 0.72rem;
  cursor: pointer;
}

.chip:hover { border-color: rgba(255, 255, 255, 0.32); color: var(--text); }

.chip[aria-checked="true"] {
  background: rgba(255, 255, 255, 0.1);
  border-color: var(--accent-2);
  color: var(--text);
  font-weight: 600;
}

footer {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  padding: 0.7rem 1rem 0.85rem;
  border-top: 1px solid rgba(255, 255, 255, 0.09);
}

.desc {
  min-height: 2.2em;
  margin: 0;
  font-size: 0.7rem;
  line-height: 1.35;
  color: var(--muted);
}

.actions { display: flex; gap: 0.4rem; }

.action {
  flex: 1;
  padding: 0.4rem 0.5rem;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.04);
  color: var(--text);
  font: inherit;
  font-size: 0.72rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
}

.action:hover { border-color: rgba(255, 255, 255, 0.34); }

.action[data-active="true"] {
  border-color: var(--accent);
  background: rgba(255, 255, 255, 0.1);
}

.keys {
  font-family: var(--demo-font-mono, ui-monospace, monospace);
  font-size: 0.6rem;
  letter-spacing: 0.06em;
  color: var(--muted);
  text-align: center;
}

@media (prefers-reduced-motion: no-preference) {
  :host([open]) .panel { animation: rise 120ms ease-out; }
  @keyframes rise {
    from { opacity: 0; transform: translateY(6px); }
    to { opacity: 1; transform: none; }
  }
}
`,v=[{value:!1,label:`Off`},{value:!0,label:`On`}];function ne(e){return e.type===`boolean`?v:e.values}var y=224,re=239,b={b:0,y:1,select:2,start:3,up:4,down:5,left:6,right:7,a:8,x:9,l:10,r:11},x={"p1.up":`ArrowUp`,"p1.down":`ArrowDown`,"p1.left":`ArrowLeft`,"p1.right":`ArrowRight`,"p1.a":`KeyS`,"p1.b":`KeyX`,"p1.x":`KeyA`,"p1.y":`KeyZ`,"p1.l":`KeyQ`,"p1.r":`KeyW`,"p1.start":`Enter`,"p1.select":`ShiftRight`,"p2.up":`KeyI`,"p2.down":`KeyK`,"p2.left":`KeyJ`,"p2.right":`KeyL`,"p2.a":`KeyH`,"p2.b":`KeyN`,"p2.x":`KeyG`,"p2.y":`KeyB`,"p2.l":`KeyT`,"p2.r":`KeyY`,"p2.start":`Digit2`,"p2.select":`Digit1`},ie=`
class Snes9xSink extends AudioWorkletProcessor {
  constructor() {
    super();
    this.cap = 32768; // frames
    this.buf = new Float32Array(this.cap * 2);
    this.r = 0;
    this.w = 0;
    this.consumed = 0;
    this.lastPost = 0;
    this.port.onmessage = (e) => {
      const s = e.data; // Int16Array, interleaved stereo
      const frames = s.length >> 1;
      for (let i = 0; i < frames; i++) {
        if (this.w - this.r >= this.cap) break; // full: drop excess
        const idx = (this.w % this.cap) * 2;
        this.buf[idx] = s[i * 2] / 32768;
        this.buf[idx + 1] = s[i * 2 + 1] / 32768;
        this.w++;
      }
    };
  }
  process(inputs, outputs) {
    const out = outputs[0];
    const L = out[0];
    const R = out[1] || out[0];
    const n = L.length;
    for (let i = 0; i < n; i++) {
      if (this.r < this.w) {
        const idx = (this.r % this.cap) * 2;
        L[i] = this.buf[idx];
        R[i] = this.buf[idx + 1];
        this.r++;
      } else {
        L[i] = 0;
        R[i] = 0;
      }
    }
    this.consumed += n;
    if (this.consumed - this.lastPost >= 1024) {
      this.port.postMessage(this.consumed);
      this.lastPost = this.consumed;
    }
    return true;
  }
}
registerProcessor('snes9x-sink', Snes9xSink);
`,S=new Map;async function C(e,t){if(typeof navigator>`u`||!navigator.storage?.getDirectory)return null;try{let n=await navigator.storage.getDirectory();for(let r of e.split(`/`).filter(Boolean))n=await n.getDirectoryHandle(r,{create:t});return n}catch{return null}}function w(e,t){let n=e._malloc(t.length);return e.HEAPU8.set(t,n),n}var ae=Object.freeze({b:0,a:1,y:2,x:3,l:4,r:5,select:8,start:9,up:12,down:13,left:14,right:15});async function T(e){let{canvas:t,rom:n}=e,r=function(e){let t=`snes9x:options:${e}`,n=()=>{try{return typeof localStorage>`u`?null:localStorage}catch{return null}};return{load(){try{let e=n()?.getItem(t);if(!e)return{};let r=JSON.parse(e);if(!r||typeof r!=`object`||Array.isArray(r))return{};let i={};for(let[e,t]of Object.entries(r)){let n=d(e);if(!n)continue;let r=f(n,t);r!==void 0&&(i[e]=r)}return i}catch{return{}}},save(e){try{n()?.setItem(t,JSON.stringify(e))}catch{}},clear(){try{n()?.removeItem(t)}catch{}}}}(e.settingsKey),i=e.options,u={...a},p=r.load();for(let e of l){let t=p[e.key];t!==void 0&&(u[e.key]=t);let n=i[e.key];if(n===void 0)continue;let r=f(e,n);r!==void 0&&(u[e.key]=r)}typeof i.escMenu==`boolean`&&(u.escMenu=i.escMenu),t.style.imageRendering=u.renderFilter===`pixelated`?`pixelated`:`auto`;let m=t.getContext(`2d`);if(!m)throw Error(`snes9x: could not acquire a 2d canvas context`);let h=new AudioContext,g=Math.round(h.sampleRate),_=URL.createObjectURL(new Blob([ie],{type:`application/javascript`}));await h.audioWorklet.addModule(_),URL.revokeObjectURL(_);let v=new AudioWorkletNode(h,`snes9x-sink`,{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2]}),T=h.createGain();T.gain.value=Math.max(0,Math.min(1,u.volume));let E=h.createMediaStreamDestination();v.connect(T),T.connect(h.destination),T.connect(E);let D=0,O=0;v.port.onmessage=e=>{O=e.data};let k=e.jsUrl??new URL(`/Arcade/assets/snes9x-D4qtOktR.js`,``+import.meta.url).href,oe=e.wasmUrl??new URL(`./snes9x.wasm`,k).href;await function(e){let t=S.get(e);if(t)return t;let n=new Promise((t,n)=>{let r=document.createElement(`script`);r.src=e,r.async=!0,r.onload=()=>t(),r.onerror=()=>n(Error(`snes9x: failed to load script: ${e}`)),document.head.appendChild(r)});return S.set(e,n),n}(k);let se=globalThis;if(typeof se.createSnes9xModule!=`function`)throw Error(`snes9x: unable to initialize runtime module from snes9x.js`);let A=await se.createSnes9xModule({locateFile(e){return e.endsWith(`.wasm`)?oe:new URL(e,k).href}});if(A._s9xwasm_set_loglevel(c[u.logLevel]),!A._s9xwasm_setup(g,o[u.region],s[u.interpolation]))throw Error(`snes9x: core initialization failed`);A._s9xwasm_set_multitap(+!!u.multitap),A._s9xwasm_set_sprite_tiles_per_line?.(u.maxSpriteTilesPerLine),A._s9xwasm_set_superfx_multiplier?.(u.superFXClockMultiplier);let j=w(A,n),M=A._s9xwasm_load_rom(j,n.length);if(A._free(j),!M)throw Error(`snes9x: ROM load failed — is this a valid .sfc/.smc cartridge image?`);let N=A._s9xwasm_framerate_micro()/1e6,ce=g/N,P=e.persist&&typeof navigator<`u`,F=A._s9xwasm_sram_size(),le=async()=>{if(!P||!F)return;let t=await C(e.storagePath,!1);if(t)try{let e=await t.getFileHandle(`sram.bin`),n=new Uint8Array(await(await e.getFile()).arrayBuffer());n.length===F&&(A.HEAPU8.set(n,A._s9xwasm_sram_ptr()),I=n)}catch{}},I=null,L=async()=>{if(!P||!F)return!1;let t=A._s9xwasm_sram_ptr(),n=A.HEAPU8.slice(t,t+F);if(I&&I.length===n.length&&I.every((e,t)=>e===n[t]))return!1;let r=await C(e.storagePath,!0);if(!r)return!1;try{let e=await(await r.getFileHandle(`sram.bin`,{create:!0})).createWritable();return await e.write(n),await e.close(),I=n,!0}catch{return!1}};A._s9xwasm_reset(),await le();let R=[0,0,0,0,0],z=[0,0,0,0,0],B=[-1,-1,-1,-1,-1],ue=new Map,V=()=>{for(let e=0;e<5;e++){let t=R[e]|z[e];t!==B[e]&&(B[e]=t,A._s9xwasm_input(e,t))}},H=e=>{ue=new Map;for(let[t,n]of Object.entries(e)){let e=t.indexOf(`.`);if(e<0||!n)continue;let r={p1:0,p2:1,p3:2,p4:3,p5:4}[t.slice(0,e)],i=b[t.slice(e+1)];r!==void 0&&i!==void 0&&ue.set(n,{pad:r,bit:i})}};H(x);let U={...ae},W=e=>{let t={...x};for(let[n,r]of Object.entries(e.keys??{}))if(typeof r==`string`&&r){for(let[e,n]of Object.entries(t))n===r&&delete t[e];t[`p1.${n}`]=r}H(t),U={...ae};for(let[t,n]of Object.entries(e.buttons??{}))Number.isInteger(n)&&t in U&&(U[t]=n);R.fill(0),V()},de=(e,t)=>{let n=ue.get(e);if(!n)return!1;let r=1<<n.bit;return R[n.pad]=t?R[n.pad]|r:R[n.pad]&~r,V(),!0},et=e=>{e.repeat||de(e.code,!0)&&e.preventDefault()},tt=e=>{de(e.code,!1)&&e.preventDefault()};window.addEventListener(`keydown`,et),window.addEventListener(`keyup`,tt);let nt=()=>{if(!u.gamepads||!navigator.getGamepads)return;let e=navigator.getGamepads(),t=u.multitap?5:2,n=!1;for(let r=0;r<t;r++){let t=e[r],i=0;if(t&&t.connected){let e=e=>!!t.buttons[U[e]]?.pressed,n=e=>t.axes[e]??0;for(let t of[`b`,`a`,`y`,`x`,`l`,`r`,`select`,`start`])e(t)&&(i|=1<<b[t]);(e(`up`)||n(1)<-.4)&&(i|=1<<b.up),(e(`down`)||n(1)>.4)&&(i|=1<<b.down),(e(`left`)||n(0)<-.4)&&(i|=1<<b.left),(e(`right`)||n(0)>.4)&&(i|=1<<b.right)}i!==z[r]&&(z[r]=i,n=!0)}n&&V()},G=()=>{h.state===`suspended`&&h.resume()};window.addEventListener(`pointerdown`,G),window.addEventListener(`keydown`,G);let K=null,q=0,J=0,rt=()=>{q&&(t.style.aspectRatio=u.aspect===`4:3`?`4 / 3`:`${q} / ${J}`,e.onResize?.())},it=()=>{let e=A._s9xwasm_frame_width(),n=A._s9xwasm_frame_height();if(e<=0||n<=0)return;let r=0,i=n;u.cropOverscan&&(n===re?(r=7,i=y):n===478&&(r=14,i=448)),e===q&&i===J&&K||(t.width=e,t.height=i,K=m.createImageData(e,i),q=e,J=i,rt());let a=A._s9xwasm_frame_rgba()+r*e*4;K.data.set(A.HEAPU8.subarray(a,a+e*i*4)),m.putImageData(K,0,0)},at=Math.round(g*.09),Y=0,X=!1,Z=!1,ot=0,Q=0,st=null,ct=-1,lt=0,ut=!1,dt=e=>{let t=h.currentTime;return t===ct?e-lt>500&&(ut=!0):(ct=t,lt=e,ut=!1),!ut},en=e=>{for(let t=0;t<e;t++){A._s9xwasm_skip_render(+(t<e-1));let n=A._s9xwasm_exec();if(n>0){let e=A._s9xwasm_audio_ptr(),t=A.HEAP16.slice(e>>1,(e>>1)+n);v.port.postMessage(t,[t.buffer]),D+=n>>1}}},tn=t=>{if(!X||Z)return;Y=requestAnimationFrame(tn),nt();let n=0;if(h.state===`running`&&dt(t)){let e=D-O,t=at-e;t>0&&(n=Math.ceil(t/ce)),Q=0}else{Q||(Q=t,ot=0);let e=Math.floor((t-Q)/1e3*N);n=e-ot,ot=e}(n=Math.max(0,Math.min(5,n)))>0&&(en(n),it(),e.onFrames?.(n))},nn=()=>{Y&&cancelAnimationFrame(Y),Q=0,Y=requestAnimationFrame(tn)},rn=u.region,an=()=>{let e=A._s9xwasm_sram_ptr(),t=F?A.HEAPU8.slice(e,e+F):null;A._s9xwasm_set_region?.(o[u.region]);let r=w(A,n),i=A._s9xwasm_load_rom(r,n.length);if(A._free(r),!i)throw Error(`snes9x: ROM re-load failed while changing region`);rn=u.region,N=A._s9xwasm_framerate_micro()/1e6,ce=g/N,A._s9xwasm_reset(),t&&A.HEAPU8.set(t,A._s9xwasm_sram_ptr())},$={renderFilter:e=>{t.style.imageRendering=e===`pixelated`?`pixelated`:`auto`},aspect:()=>rt(),cropOverscan:()=>{J=0,it()},volume:e=>{T.gain.value=Math.max(0,Math.min(1,Number(e)))},gamepads:e=>{e||(z.fill(0),V())},multitap:e=>A._s9xwasm_set_multitap(+!!e),logLevel:e=>A._s9xwasm_set_loglevel(c[e])},on=A._s9xwasm_set_interpolation;on&&($.interpolation=e=>on.call(A,s[e]));let sn=A._s9xwasm_set_sprite_tiles_per_line;sn&&($.maxSpriteTilesPerLine=e=>sn.call(A,Number(e)));let cn=A._s9xwasm_set_superfx_multiplier;cn&&($.superFXClockMultiplier=e=>cn.call(A,Number(e))),A._s9xwasm_set_region&&($.region=()=>{});let ln=function(e,t){let n=e=>t[e],r=e=>!!d(e)&&n(e)!==void 0,i=t=>d(t)?e[t]:void 0,a=(t,r)=>{let i=d(t),a=n(t);if(!i||!a)return!1;let o=f(i,r);return o!==void 0&&(e[t]=o,a(o),!0)};return{supports:r,read:i,write:a,values(){let t={};for(let n of l)r(n.key)&&(t[n.key]=e[n.key]);return t},restoreDefaults(){for(let e of l)a(e.key,e.default)}}}(u,$),un=u.escMenu?function(e){let{mount:t,config:n}=e,r=document.createElement(`div`);r.className=`snes9x-menu`;let i=r.attachShadow({mode:`open`}),a=document.createElement(`style`);a.textContent=te;let o=document.createElement(`div`);o.className=`panel`,o.setAttribute(`role`,`dialog`),o.setAttribute(`aria-modal`,`true`),o.setAttribute(`aria-label`,`Emulator settings`),o.tabIndex=-1;let s=document.createElement(`div`);s.className=`scrim`,s.appendChild(o),i.append(a,s),t===document.body?r.style.position=`fixed`:getComputedStyle(t).position===`static`&&(t.style.position=`relative`),t.appendChild(r);let c=[],l=0,u=!1,d=null,f=document.createElement(`p`);f.className=`desc`;function p(e){if(c.length===0)return;l=(e%c.length+c.length)%c.length,c.forEach((e,t)=>{let n=e.kind===`option`?e.row:e.el;n.dataset.active=String(t===l)});let t=c[l];f.textContent=t.kind===`option`?t.option.description:t.description,(t.kind===`option`?t.row:t.el).scrollIntoView({block:`nearest`})}function m(e){let t=n.read(e.key);return String(t===void 0?e.default:t)}function h(e){let t=m(e.option);for(let n of e.chips)n.setAttribute(`aria-checked`,String(n.dataset.value===t))}function g(t,r){if(!n.write(t.key,r))return;let i=c.find(e=>e.kind===`option`&&e.option.key===t.key);i&&h(i),e.onChange?.(n.values())}function _(e,t){let n=ne(e);g(e,n[(n.findIndex(t=>String(t.value)===m(e))+t+n.length)%n.length].value)}function v(e){let t=document.createElement(`div`);t.className=`row`;let n=document.createElement(`div`);if(n.className=`label`,n.textContent=e.label,e.requiresReset){let e=document.createElement(`span`);e.className=`tag`,e.textContent=`needs reset`,n.appendChild(e)}let r=document.createElement(`div`);r.className=`control`;let i=ne(e).map(t=>{let n=document.createElement(`button`);return n.type=`button`,n.className=`chip`,n.setAttribute(`role`,`radio`),n.dataset.value=String(t.value),n.textContent=t.label,n.addEventListener(`click`,()=>{p(c.findIndex(t=>t.kind===`option`&&t.option===e)),g(e,t.value)}),r.appendChild(n),n});t.append(n,r);let a=c.length;t.addEventListener(`mouseenter`,()=>p(a)),c.push({kind:`option`,option:e,row:t,chips:i}),y.appendChild(t)}let y=document.createElement(`div`);y.className=`body`;let re=document.createElement(`header`),b=document.createElement(`h2`);b.textContent=`Settings`;let x=document.createElement(`span`);x.className=`system`,x.textContent=`Super Nintendo`,re.append(b,x);for(let e of ee){let t=e.options.filter(e=>n.supports(e.key));if(t.length===0)continue;let r=document.createElement(`h3`);r.textContent=e.label,y.appendChild(r),t.forEach(v)}let ie=document.createElement(`footer`),S=document.createElement(`div`);function C(e,t,n){let r=document.createElement(`button`);r.type=`button`,r.className=`action`,r.textContent=e;let i=c.length;r.addEventListener(`click`,()=>{p(i),n()}),r.addEventListener(`mouseenter`,()=>p(i)),S.appendChild(r),c.push({kind:`action`,description:t,el:r,run:n})}S.className=`actions`,C(`Resume`,`Close this menu and return to the game.`,()=>T()),C(`Restore defaults`,`Reset every setting above to its default.`,()=>{n.restoreDefaults();for(let e of c)e.kind===`option`&&h(e);e.onRestoreDefaults?.(),e.onChange?.(n.values())}),C(`Reset game`,`Reboot the console. Unsaved progress is lost.`,()=>{e.onReset(),T()});let w=document.createElement(`p`);w.className=`keys`,w.textContent=`↑ ↓ select · ← → change · Enter apply · Esc close`,ie.append(f,S,w),o.append(re,y,ie),s.addEventListener(`mousedown`,e=>{e.target===s&&T()});function ae(){if(!u){u=!0;for(let e of c)e.kind===`option`&&h(e);r.setAttribute(`open`,``),d=document.activeElement,p(l),o.focus({preventScroll:!0})}}function T(){u&&(u=!1,r.removeAttribute(`open`),d instanceof HTMLElement&&d.focus({preventScroll:!0}),d=null)}function E(){u?T():ae()}let D=e=>{e.key===`Escape`?(e.preventDefault(),e.stopImmediatePropagation(),E()):u&&(e.stopImmediatePropagation(),function(e){let t=c[l];switch(e.key){case`ArrowDown`:return p(l+1),!0;case`ArrowUp`:return p(l-1),!0;case`ArrowRight`:return t?.kind===`option`&&_(t.option,1),!0;case`ArrowLeft`:return t?.kind===`option`&&_(t.option,-1),!0;case`Home`:return p(0),!0;case`End`:return p(c.length-1),!0;case`Enter`:case` `:return t?.kind===`action`?t.run():t?.kind===`option`&&_(t.option,1),!0;default:return!1}}(e)&&e.preventDefault())},O=e=>{u&&e.stopImmediatePropagation()};return window.addEventListener(`keydown`,D,!0),window.addEventListener(`keypress`,O,!0),p(0),{get isOpen(){return u},open:ae,close:T,toggle:E,destroy(){window.removeEventListener(`keydown`,D,!0),window.removeEventListener(`keypress`,O,!0),r.remove()}}}({mount:e.menuMount,config:ln,onReset:()=>dn.reset(),onChange:e=>r.save(e),onRestoreDefaults:()=>r.clear()}):null,dn={audioStream:E.stream,config:ln,menu:un,aspect:()=>u.aspect===`4:3`||!q?4/3:q/J,start(){X||(X=!0,Z=!1,G(),nn(),P&&F&&(st=setInterval(()=>void L(),15e3)))},pause(){X&&!Z&&(Z=!0,cancelAnimationFrame(Y),Y=0,h.suspend(),L())},resume(){X&&Z&&(Z=!1,h.resume(),nn())},reset:()=>{u.region===rn?A._s9xwasm_reset():an()},saveState(){let e=A._s9xwasm_state_size(),t=A._s9xwasm_state_save();if(!t||!e)throw Error(`snes9x: failed to save state`);return A.HEAPU8.slice(t,t+e)},loadState(e){let t=w(A,e),n=A._s9xwasm_state_load(t,e.length);return A._free(t),n&&(A._s9xwasm_skip_render(0),it()),!!n},snapshot(){return q?new Promise(e=>t.toBlob(t=>e(t),`image/png`)):Promise.resolve(null)},persistSram:L,setControls:W,async destroy(){X=!1,Z=!1,Y&&cancelAnimationFrame(Y),Y=0,st&&clearInterval(st),st=null,await L(),window.removeEventListener(`keydown`,et),window.removeEventListener(`keyup`,tt),window.removeEventListener(`pointerdown`,G),window.removeEventListener(`keydown`,G),un?.destroy(),v.disconnect(),T.disconnect(),await h.close().catch(()=>{})}};return dn}var E=`snes9x`,D=`default`;async function O(e,t){if(typeof navigator>`u`||!navigator.storage?.getDirectory)return null;try{let n=await navigator.storage.getDirectory();for(let r of e.split(`/`).filter(Boolean))n=await n.getDirectoryHandle(r,{create:t});return n}catch{return null}}async function k(e){let t=typeof e==`function`?await e():e;if(t==null)return null;if(t instanceof Uint8Array)return t;if(t instanceof ArrayBuffer)return new Uint8Array(t);throw TypeError(`snes9x: an asset must be a Uint8Array, an ArrayBuffer or a thunk returning one`)}var oe=class extends N{#e=null;#t=!1;#n=null;#r=new Set;#i=null;#a=null;#o=!1;#s=null;#c=null;#l=D;#u=`${E}/${D}`;#d=!0;#f=new Map;#p=()=>{document.visibilityState===`hidden`&&this.flushSaves()};constructor(e,t){super(_,e,t)}get namespace(){return this.#l}get storagePath(){return this.#u}get pausedBy(){return this.#i}get audioStream(){return this.#g().audioStream}get settings(){return this.#g().config}setControls(e){this.#n=e,this.#e?.setControls(e)}onFrames(e){return this.#r.add(e),()=>this.#r.delete(e)}async snapshot(){return this.#e?this.#e.snapshot():null}get states(){let e=this.#g(),t={state:e=>`slot_${e}.state`,png:e=>`slot_${e}.png`,lock:e=>`slot_${e}.lock`},n=e=>{if(e===9||Number.isInteger(e)&&e>=0&&e<4)return e;throw RangeError(`snes9x: a state slot is 0-3 or 9, not ${e}`)},r=e=>this.#f.has(t.lock(e)),i=e=>{if(r(e))throw Error(`snes9x: state slot ${e} is locked`)},a=e=>{n(e);let i=this.#f.get(t.state(e)),a=i?this.#f.get(t.png(e)):void 0;return{slot:e,savedAt:i?new Date(i.at):null,thumbnail:a?new Blob([a.bytes],{type:`image/png`}):null,locked:r(e)}};return{list:()=>Array.from({length:4},(e,t)=>a(t)),get:a,save:async(r,a={})=>{n(r),i(r);let o=e.saveState(),s=a.thumbnail?new Uint8Array(await a.thumbnail.arrayBuffer()):null;await this.#v(t.state(r),o),s?await this.#v(t.png(r),s):await this.#y([t.png(r)]),this.emit(`saves`,{files:[t.state(r),t.png(r)]})},load:r=>{n(r);let i=this.#f.get(t.state(r));return i?e.loadState(i.bytes):!1},copy:async(e,r)=>{n(e),n(r),i(r);let a=this.#f.get(t.state(e));if(!a)throw Error(`snes9x: state slot ${e} is empty`);let o=this.#f.get(t.png(e));await this.#v(t.state(r),a.bytes),o?await this.#v(t.png(r),o.bytes):await this.#y([t.png(r)]),this.emit(`saves`,{files:[t.state(r),t.png(r)]})},lock:async(e,r)=>{if(n(e),r){if(!this.#f.has(t.state(e)))throw Error(`snes9x: state slot ${e} is empty`);await this.#v(t.lock(e),new Uint8Array([1]))}else await this.#y([t.lock(e)]);this.emit(`saves`,{files:[t.lock(e)]})},remove:async e=>{n(e),i(e);let r=[t.state(e),t.png(e)];await this.#y(r),this.emit(`saves`,{files:r})}}}pause(e=`host`){let t=this.#e;!t||this.#i||(this.#i=e,t.pause(),this.flushSaves(),this.emit(`pause`,{owner:e}))}resume(e=`host`){let t=this.#e;t&&this.#i===e&&(this.#i=null,t.resume(),this.emit(`resume`,{owner:e}))}async flushSaves(){this.#e&&this.#d&&await this.#e.persistSram()&&this.emit(`saves`,{files:[`sram.bin`]})}mounted(e){e instanceof HTMLCanvasElement?(this.#a=e,this.#o=!1,this.#s=e.parentElement):(this.#a=document.createElement(`canvas`),this.#o=!0,this.#s=e,e.appendChild(this.#a));let t=this.#a;t.width=p.width,t.height=p.height,t.tabIndex=0,t.style.display=`block`,t.addEventListener(`contextmenu`,e=>e.preventDefault()),this.#s&&this.#o&&(this.#c?.disconnect(),this.#c=new ResizeObserver(()=>this.#b()),this.#c.observe(this.#s),this.#b())}async open(e){if(this.#t)throw Error(`snes9x: this engine has been destroyed and cannot be started again — build a new Snes9xSDK`);this.#e?(this.#i&&this.resume(this.#i),this.#e.reset()):await this.#m()}patched(e,t){if(e===`options`&&this.#e)for(let[e,n]of Object.entries(t))this.#e.config.write(e,n)}async close(){document.removeEventListener(`visibilitychange`,this.#p),window.removeEventListener(`pagehide`,this.#p);let e=this.#e;e&&await e.destroy(),this.#c?.disconnect(),this.#c=null,this.#o&&this.#a?.remove(),this.#a=null,this.#e=null,this.#i=null,this.#t=!0}async#m(){let e=await this.#h(`config`),t=await this.#h(`options`),n=await this.#h(`assets`),r=await this.#h(`storage`),i=this.#a;if(!i)throw Error(`snes9x: mount() an element (or a canvas) before start()`);let a=await k(n.rom);if(!a)throw Error(`snes9x: no ROM — hand one over as assets.rom (bytes or a thunk)`);let o=function(e,t){let n=typeof t==`string`?t.split(`/`).map(e=>e.trim()).filter(e=>e&&e!==`.`&&e!==`..`).map(e=>e.replace(/[^A-Za-z0-9._-]/g,`_`)):[],r=n.length>1&&n[0]===e;r&&n.shift();let i=n.join(`/`)||D;return{namespace:i,path:`${e}/${i}`,prefixed:r}}(E,r.namespace);this.#l=o.namespace,this.#u=o.path,this.#d=r.persist!==null,this.#d&&await this.#_(),this.#e=await T({canvas:i,rom:a,storagePath:this.#u,settingsKey:this.#l,persist:this.#d,options:t,jsUrl:e.jsUrl,wasmUrl:e.wasmUrl,menuMount:this.#s??document.body,onResize:()=>this.#b(),onFrames:e=>{for(let t of this.#r)t(e)}}),this.#n&&this.#e.setControls(this.#n),this.#e.start(),this.#d&&(document.addEventListener(`visibilitychange`,this.#p),window.addEventListener(`pagehide`,this.#p)),this.#b()}async#h(e){let t=await this[e](),n={};for(let[e,r]of Object.entries(t))r.value!==void 0&&(n[e]=r.value);return n}#g(){if(!this.#e)throw Error(`snes9x: the engine is not running — start() it first`);return this.#e}async#_(){let e=await O(this.#u,!1);if(e)for await(let[t,n]of e.entries()){if(n.kind!==`file`||!t.startsWith(`slot_`))continue;let e=await n.getFile();this.#f.set(t,{bytes:new Uint8Array(await e.arrayBuffer()),at:e.lastModified})}}async#v(e,t){if(this.#f.set(e,{bytes:t,at:Date.now()}),!this.#d)return;let n=await O(this.#u,!0);if(!n)return;let r=await(await n.getFileHandle(e,{create:!0})).createWritable();await r.write(t),await r.close()}async#y(e){for(let t of e)this.#f.delete(t);if(!this.#d)return;let t=await O(this.#u,!1);for(let n of e)await t?.removeEntry(n).catch(()=>{})}#b(){let e=this.#a,t=this.#s;if(!e||!t||!this.#o)return;let{width:n,height:r}=t.getBoundingClientRect();if(!n||!r)return;let i=this.#e?.aspect()??4/3,a=Math.min(n,r*i);e.style.width=`${Math.floor(a)}px`,e.style.height=`${Math.floor(a/i)}px`}},se=class extends i{static id=E;static version=`0.1.1`;static name=`Snes9x`;static description=`Snes9x, the Super Nintendo / Super Famicom emulator, compiled to WebAssembly — enhancement chips included. Ships no games: the player provides the ROM, and it never leaves their browser.`;createPlay(e,t){return new oe(e,t)}},e=[`Super Mario World`,`Super Mario Kart`,`The Legend of Zelda: A Link to the Past`,`Super Metroid`,`Donkey Kong Country`,`Kirby Super Star`,`Street Fighter II Turbo`,`Contra III: The Alien Wars`,`F-Zero`],j=[{id:1,name:`Mario Kart`,game:`Super Mario Kart`,players:2,maxPlayers:4,host:`PlayerOne`,privacy:`Public`},{id:2,name:`legend of zelda`,game:`The Legend of Zelda: A Link to the Past`,players:1,maxPlayers:2,host:`PixelKnight`,privacy:`Public`},{id:3,name:`Metroid`,game:`Super Metroid`,players:1,maxPlayers:2,host:`SamusFan`,privacy:`Private`}],t=document.querySelector(`#app`);t.innerHTML=`
  <header class="topbar">
    <div class="logo">ARCADE<span>.</span></div>
    <nav>
      <a href="#rooms">Rooms</a>
      <a href="#games">Games</a>
      <a href="#controllers">Controllers</a>
    </nav>
    <button class="create-button" id="createRoom">Create room</button>
  </header>

  <main>
    <section class="hero">
      <p class="eyebrow">THE RETRO MULTIPLAYER HUB</p>
      <h1>Play together.<br><span>Stay retro.</span></h1>
      <p>Find a room, invite your friends and play classic SNES games together.</p>
      <a href="#rooms" class="primary-button">Explore rooms</a>
    </section>
<section class="rom-section">
  <div>
    <p class="eyebrow">YOUR LIBRARY</p>
    <h2>Load a SNES ROM</h2>
    <p>Select a locally stored ROM file to prepare it for the emulator.</p>
  </div>

  <label class="primary-button" for="romInput">
    Import ROM
  </label>
  <input id="romInput" type="file" accept=".sfc,.smc" hidden>
  <p id="romStatus">No ROM selected</p>
<div id="stage"></div>
</section>

    <section class="controllers-section" id="controllers">
      <div class="section-heading">
        <div>
          <p class="eyebrow">INPUT SETTINGS</p>
          <h2>Controllers</h2>
        </div>
        <span class="platform-tag" id="controllerCount">0 CONNECTED</span>
      </div>

      <div class="controller-panel">
        <div class="controller-status">
          <h3>Connected gamepads</h3>
          <p class="controller-hint">Connect a controller, then press any button to let the browser detect it.</p>
          <div id="gamepadList" class="gamepad-list">
            <p class="empty-controller">No controllers detected.</p>
          </div>
        </div>

        <div class="controller-settings">
          <h3>Keyboard · Player 1</h3>
          <p class="controller-hint">Select a key, then press the replacement key.</p>
          <div id="keyboardMappings" class="mapping-list"></div>
        </div>

        <div class="controller-settings">
          <h3>Gamepad buttons</h3>
          <p class="controller-hint">This button layout applies to every connected gamepad.</p>
          <div id="gamepadMappings" class="mapping-list"></div>
        </div>
        <p id="controllerStatus" class="controller-hint" aria-live="polite">Changes apply when a ROM is running.</p>
      </div>
    </section>

    <section class="games-section" id="games">
      <div class="section-heading">
        <div>
          <p class="eyebrow">THE LIBRARY</p>
          <h2>SNES games</h2>
        </div>
        <span class="platform-tag">SUPER NINTENDO</span>
      </div>
      <div class="game-list" id="gameList"></div>
    </section>

    <section class="rooms-section" id="rooms">
      <div class="section-heading">
        <div>
          <p class="eyebrow">PLAY WITH OTHERS</p>
          <h2>Active rooms</h2>
        </div>
        <span id="roomCount"></span>
      </div>

      <div class="room-list" id="roomList"></div>
    </section>
  </main>

  <div class="modal hidden" id="roomModal">
    <div class="modal-content">
      <button class="close-button" id="closeModal">×</button>
      <p class="eyebrow">NEW SESSION</p>
      <h2>Create a room</h2>

      <form id="roomForm">
        <label>Room name</label>
        <input id="roomName" placeholder="My SNES room" required>

        <label>Game</label>
        <select id="roomGame">
          ${e.map(e=>`<option>${e}</option>`).join(``)}
        </select>

        <label>Maximum players</label>
        <select id="maxPlayers">
          <option value="2">2 players</option>
          <option value="3">3 players</option>
          <option value="4">4 players</option>
        </select>

        <label>Privacy</label>
        <select id="privacy">
          <option>Public</option>
          <option>Private</option>
        </select>

        <button class="primary-button" type="submit">Create room</button>
      </form>
    </div>
  </div>
`;var n=document.querySelector(`#gameList`),ce=document.querySelector(`#roomList`),P=document.querySelector(`#roomCount`),F=document.querySelector(`#roomModal`);function le(){P.textContent=`${j.length} rooms`,ce.innerHTML=j.map(e=>`
    <article class="room-card">
      <div class="room-info">
        <span class="platform-tag">SNES</span>
        <h3>${e.name}</h3>
        <p>${e.game}</p>
        <small>Hosted by ${e.host}</small>
      </div>

      <div class="room-details">
        <span>${e.players}/${e.maxPlayers} players</span>
        <span>${e.privacy}</span>
        <button class="join-button" data-room="${e.id}">
          ${e.players>=e.maxPlayers?`Full`:`Join`}
        </button>
      </div>
    </article>
  `).join(``),document.querySelectorAll(`.join-button`).forEach(e=>{e.addEventListener(`click`,()=>{let t=j.find(t=>t.id===Number(e.dataset.room));t.players>=t.maxPlayers||alert(`Room joining will be connected to the multiplayer backend later.`)})})}document.querySelector(`#createRoom`).addEventListener(`click`,()=>{F.classList.remove(`hidden`)}),document.querySelector(`#closeModal`).addEventListener(`click`,()=>{F.classList.add(`hidden`)}),document.querySelector(`#roomForm`).addEventListener(`submit`,e=>{e.preventDefault(),j.push({id:Date.now(),name:document.querySelector(`#roomName`).value,game:document.querySelector(`#roomGame`).value,players:1,maxPlayers:Number(document.querySelector(`#maxPlayers`).value),host:`You`,privacy:document.querySelector(`#privacy`).value}),le(),F.classList.add(`hidden`),e.target.reset()}),n.innerHTML=e.map(e=>`
    <div class="game-card">
      <span class="game-icon">🎮</span>
      <span>${e}</span>
    </div>
  `).join(``);var I=null,L={keys:{},buttons:{b:0,a:1,y:2,x:3,l:4,r:5,select:8,start:9,up:12,down:13,left:14,right:15}},R={up:`Up`,down:`Down`,left:`Left`,right:`Right`,a:`A`,b:`B`,x:`X`,y:`Y`,l:`L`,r:`R`,start:`Start`,select:`Select`},z=document.querySelector(`#keyboardMappings`),r=document.querySelector(`#gamepadMappings`),ue=document.querySelector(`#gamepadList`),V=document.querySelector(`#controllerStatus`);function H(){z.innerHTML=Object.entries(R).map(([e,t])=>{var n;return`
    <div class="mapping-row">
      <span>${t}</span>
      <button type="button" class="mapping-key" data-key-control="${e}">${L.keys[e]?(n=L.keys[e],{ArrowUp:`↑`,ArrowDown:`↓`,ArrowLeft:`←`,ArrowRight:`→`,Enter:`Enter`,ShiftRight:`Right Shift`,Space:`Space`}[n]||n.replace(/^Key/,``).replace(/^Digit/,``)):`Default`}</button>
    </div>
  `}).join(``),z.querySelectorAll(`[data-key-control]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.keyControl;e.textContent=`Press a key...`,e.classList.add(`listening`);let n=e=>{e.preventDefault(),e.stopPropagation(),e.code===`Escape`?window.removeEventListener(`keydown`,n,!0):(L.keys[t]=e.code,window.removeEventListener(`keydown`,n,!0),U()),H()};window.addEventListener(`keydown`,n,!0)})})}function U(){I?(I.setControls({keys:{...L.keys},buttons:{...L.buttons}}),V.textContent=`Controller settings applied.`):V.textContent=`Settings saved for the next ROM session.`}function W(){let e=Array.from(navigator.getGamepads?navigator.getGamepads():[]).filter(Boolean);document.querySelector(`#controllerCount`).textContent=`${e.length} CONNECTED`,ue.innerHTML=e.length?e.map((e,t)=>`
    <div class="gamepad-item">
      <span class="gamepad-dot"></span>
      <div><strong>${e.id||`Gamepad ${t+1}`}</strong><small>Player ${t+1} · Browser slot ${e.index}</small></div>
    </div>
  `).join(``):`<p class="empty-controller">No controllers detected. Connect one and press a button.</p>`}H(),r.innerHTML=Object.entries(L.buttons).map(([e,t])=>`
    <label class="mapping-row">
      <span>${R[e]}</span>
      <select data-pad-control="${e}">
        ${Array.from({length:32},(e,n)=>`<option value="${n}" ${n===t?`selected`:``}>Button ${n}</option>`).join(``)}
      </select>
    </label>
  `).join(``),r.querySelectorAll(`[data-pad-control]`).forEach(e=>{e.addEventListener(`change`,()=>{L.buttons[e.dataset.padControl]=Number(e.value),U()})}),W(),window.addEventListener(`gamepadconnected`,W),window.addEventListener(`gamepaddisconnected`,W),setInterval(W,1e3),document.querySelector(`#romInput`).addEventListener(`change`,async e=>{let t=e.target.files[0];if(!t)return;let n=document.querySelector(`#romStatus`);try{n.textContent=`Starting SNES emulator...`;let e=new Uint8Array(await t.arrayBuffer());I=await new se().config({jsUrl:`/Arcade/assets/snes9x.js`,wasmUrl:`/Arcade/assets/snes9x.wasm`}).assets({rom:e}).storage({namespace:`arcade`}).mount(document.querySelector(`#stage`)).start(),U(),n.textContent=`Running: ${t.name}`}catch(e){console.error(e),n.textContent=`Error: ${e.message}`}}),le(),document.addEventListener(`visibilitychange`,()=>{I&&(document.hidden?I.pause():I.resume())}),window.addEventListener(`keydown`,e=>{I&&[`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,` `].includes(e.key)&&e.preventDefault()},{passive:!1});