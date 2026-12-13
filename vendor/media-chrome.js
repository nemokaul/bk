var i6=Object.defineProperty;var a6=(E)=>E;function t6(E,$){this[E]=a6.bind(null,$)}var lQ=(E,$)=>{for(var W in $)i6(E,W,{get:$[W],enumerable:!0,configurable:!0,set:t6.bind($,W)})};var rQ={};lQ(rQ,{WebkitPresentationModes:()=>DW,VolumeLevels:()=>W4,TextTrackModes:()=>c0,TextTrackKinds:()=>s,StreamTypes:()=>t,StateChangeEventToAttributeMap:()=>E4,ReadyStates:()=>$4,PointerTypes:()=>bE,MediaUIProps:()=>p1,MediaUIEvents:()=>z,MediaUIAttributes:()=>Z,MediaStateReceiverAttributes:()=>C,MediaStateChangeEvents:()=>j0,AvailabilityStates:()=>a,AttributeToStateChangeEventMap:()=>YW});var z={MEDIA_PLAY_REQUEST:"mediaplayrequest",MEDIA_PAUSE_REQUEST:"mediapauserequest",MEDIA_MUTE_REQUEST:"mediamuterequest",MEDIA_UNMUTE_REQUEST:"mediaunmuterequest",MEDIA_LOOP_REQUEST:"medialooprequest",MEDIA_VOLUME_REQUEST:"mediavolumerequest",MEDIA_SEEK_REQUEST:"mediaseekrequest",MEDIA_AIRPLAY_REQUEST:"mediaairplayrequest",MEDIA_ENTER_FULLSCREEN_REQUEST:"mediaenterfullscreenrequest",MEDIA_EXIT_FULLSCREEN_REQUEST:"mediaexitfullscreenrequest",MEDIA_PREVIEW_REQUEST:"mediapreviewrequest",MEDIA_ENTER_PIP_REQUEST:"mediaenterpiprequest",MEDIA_EXIT_PIP_REQUEST:"mediaexitpiprequest",MEDIA_ENTER_CAST_REQUEST:"mediaentercastrequest",MEDIA_EXIT_CAST_REQUEST:"mediaexitcastrequest",MEDIA_SHOW_TEXT_TRACKS_REQUEST:"mediashowtexttracksrequest",MEDIA_HIDE_TEXT_TRACKS_REQUEST:"mediahidetexttracksrequest",MEDIA_SHOW_SUBTITLES_REQUEST:"mediashowsubtitlesrequest",MEDIA_DISABLE_SUBTITLES_REQUEST:"mediadisablesubtitlesrequest",MEDIA_TOGGLE_SUBTITLES_REQUEST:"mediatogglesubtitlesrequest",MEDIA_PLAYBACK_RATE_REQUEST:"mediaplaybackraterequest",MEDIA_RENDITION_REQUEST:"mediarenditionrequest",MEDIA_AUDIO_TRACK_REQUEST:"mediaaudiotrackrequest",MEDIA_SEEK_TO_LIVE_REQUEST:"mediaseektoliverequest",REGISTER_MEDIA_STATE_RECEIVER:"registermediastatereceiver",UNREGISTER_MEDIA_STATE_RECEIVER:"unregistermediastatereceiver"},C={MEDIA_CHROME_ATTRIBUTES:"mediachromeattributes",MEDIA_CONTROLLER:"mediacontroller"},p1={MEDIA_AIRPLAY_UNAVAILABLE:"mediaAirplayUnavailable",MEDIA_AUDIO_TRACK_ENABLED:"mediaAudioTrackEnabled",MEDIA_AUDIO_TRACK_LIST:"mediaAudioTrackList",MEDIA_AUDIO_TRACK_UNAVAILABLE:"mediaAudioTrackUnavailable",MEDIA_BUFFERED:"mediaBuffered",MEDIA_CAST_UNAVAILABLE:"mediaCastUnavailable",MEDIA_CHAPTERS_CUES:"mediaChaptersCues",MEDIA_CURRENT_TIME:"mediaCurrentTime",MEDIA_DURATION:"mediaDuration",MEDIA_ENDED:"mediaEnded",MEDIA_ERROR:"mediaError",MEDIA_ERROR_CODE:"mediaErrorCode",MEDIA_ERROR_MESSAGE:"mediaErrorMessage",MEDIA_FULLSCREEN_UNAVAILABLE:"mediaFullscreenUnavailable",MEDIA_HAS_PLAYED:"mediaHasPlayed",MEDIA_HAS_SEEKED:"mediaHasSeeked",MEDIA_HEIGHT:"mediaHeight",MEDIA_IS_AIRPLAYING:"mediaIsAirplaying",MEDIA_IS_CASTING:"mediaIsCasting",MEDIA_IS_FULLSCREEN:"mediaIsFullscreen",MEDIA_IS_PIP:"mediaIsPip",MEDIA_LOADING:"mediaLoading",MEDIA_MUTED:"mediaMuted",MEDIA_LOOP:"mediaLoop",MEDIA_PAUSED:"mediaPaused",MEDIA_PIP_UNAVAILABLE:"mediaPipUnavailable",MEDIA_PLAYBACK_RATE:"mediaPlaybackRate",MEDIA_PREVIEW_CHAPTER:"mediaPreviewChapter",MEDIA_PREVIEW_COORDS:"mediaPreviewCoords",MEDIA_PREVIEW_IMAGE:"mediaPreviewImage",MEDIA_PREVIEW_TIME:"mediaPreviewTime",MEDIA_RENDITION_LIST:"mediaRenditionList",MEDIA_RENDITION_SELECTED:"mediaRenditionSelected",MEDIA_RENDITION_UNAVAILABLE:"mediaRenditionUnavailable",MEDIA_SEEKABLE:"mediaSeekable",MEDIA_STREAM_TYPE:"mediaStreamType",MEDIA_SUBTITLES_LIST:"mediaSubtitlesList",MEDIA_SUBTITLES_SHOWING:"mediaSubtitlesShowing",MEDIA_TARGET_LIVE_WINDOW:"mediaTargetLiveWindow",MEDIA_TIME_IS_LIVE:"mediaTimeIsLive",MEDIA_VOLUME:"mediaVolume",MEDIA_VOLUME_LEVEL:"mediaVolumeLevel",MEDIA_VOLUME_UNAVAILABLE:"mediaVolumeUnavailable",MEDIA_LANG:"mediaLang",MEDIA_WIDTH:"mediaWidth"},sQ=Object.entries(p1),Z=sQ.reduce((E,[$,W])=>{return E[$]=W.toLowerCase(),E},{}),e6={USER_INACTIVE_CHANGE:"userinactivechange",BREAKPOINTS_CHANGE:"breakpointchange",BREAKPOINTS_COMPUTED:"breakpointscomputed"},j0=sQ.reduce((E,[$,W])=>{return E[$]=W.toLowerCase(),E},{...e6}),E4=Object.entries(j0).reduce((E,[$,W])=>{let Q=Z[$];if(Q)E[W]=Q;return E},{userinactivechange:"userinactive"}),YW=Object.entries(Z).reduce((E,[$,W])=>{let Q=j0[$];if(Q)E[W]=Q;return E},{userinactive:"userinactivechange"}),s={SUBTITLES:"subtitles",CAPTIONS:"captions",DESCRIPTIONS:"descriptions",CHAPTERS:"chapters",METADATA:"metadata"},c0={DISABLED:"disabled",HIDDEN:"hidden",SHOWING:"showing"},$4={HAVE_NOTHING:0,HAVE_METADATA:1,HAVE_CURRENT_DATA:2,HAVE_FUTURE_DATA:3,HAVE_ENOUGH_DATA:4},bE={MOUSE:"mouse",PEN:"pen",TOUCH:"touch"},a={UNAVAILABLE:"unavailable",UNSUPPORTED:"unsupported"},t={LIVE:"live",ON_DEMAND:"on-demand",UNKNOWN:"unknown"},W4={HIGH:"high",MEDIUM:"medium",LOW:"low",OFF:"off"},DW={INLINE:"inline",FULLSCREEN:"fullscreen",PICTURE_IN_PICTURE:"picture-in-picture"};var Zq={};lQ(Zq,{serializeTimeRanges:()=>Y4,formatTime:()=>Z0,formatAsTimePhrase:()=>p0,emptyTimeRanges:()=>qq});function iQ(E){return E==null?void 0:E.map(Q4).join(" ")}function Q4(E){if(E){let{id:$,width:W,height:Q}=E;return[$,W,Q].filter((q)=>q!=null).join(":")}}function aQ(E){return E==null?void 0:E.map(q4).join(" ")}function q4(E){if(E){let{id:$,kind:W,language:Q,label:q}=E;return[$,W,Q,q].filter((J)=>J!=null).join(":")}}function HE(E){return typeof E==="number"&&!Number.isNaN(E)&&Number.isFinite(E)}var M1=(E)=>new Promise(($)=>setTimeout($,E));var Z4={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function v1(E){return String(E).replace(/[&<>"']/g,($)=>Z4[$])}var tQ={"Start airplay":"Start airplay","Stop airplay":"Stop airplay",Audio:"Audio",Captions:"Captions","Enable captions":"Enable captions","Disable captions":"Disable captions","Start casting":"Start casting","Stop casting":"Stop casting","Enter fullscreen mode":"Enter fullscreen mode","Exit fullscreen mode":"Exit fullscreen mode",Mute:"Mute",Unmute:"Unmute",Loop:"Loop","Enter picture in picture mode":"Enter picture in picture mode","Exit picture in picture mode":"Exit picture in picture mode",Play:"Play",Pause:"Pause","Playback rate":"Playback rate","Playback rate {playbackRate}":"Playback rate {playbackRate}",Quality:"Quality","Seek backward":"Seek backward","Seek forward":"Seek forward",Settings:"Settings",Auto:"Auto","audio player":"audio player","video player":"video player",volume:"volume",seek:"seek","closed captions":"closed captions","current playback rate":"current playback rate","playback time":"playback time","media loading":"media loading",settings:"settings","audio tracks":"audio tracks",quality:"quality",play:"play",pause:"pause",mute:"mute",unmute:"unmute","chapter: {chapterName}":"chapter: {chapterName}",live:"live",Off:"Off","start airplay":"start airplay","stop airplay":"stop airplay","start casting":"start casting","stop casting":"stop casting","enter fullscreen mode":"enter fullscreen mode","exit fullscreen mode":"exit fullscreen mode","enter picture in picture mode":"enter picture in picture mode","exit picture in picture mode":"exit picture in picture mode","seek to live":"seek to live","playing live":"playing live","seek back {seekOffset} seconds":"seek back {seekOffset} seconds","seek forward {seekOffset} seconds":"seek forward {seekOffset} seconds","Network Error":"Network Error","Decode Error":"Decode Error","Source Not Supported":"Source Not Supported","Encryption Error":"Encryption Error","A network error caused the media download to fail.":"A network error caused the media download to fail.","A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.":"A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.","An unsupported error occurred. The server or network failed, or your browser does not support this format.":"An unsupported error occurred. The server or network failed, or your browser does not support this format.","The media is encrypted and there are no keys to decrypt it.":"The media is encrypted and there are no keys to decrypt it.",hour:"hour",hours:"hours",minute:"minute",minutes:"minutes",second:"second",seconds:"seconds","{time} remaining":"{time} remaining","{currentTime} of {totalTime}":"{currentTime} of {totalTime}","video not loaded, unknown time.":"video not loaded, unknown time."};var eQ,oE={en:tQ},LE=((eQ=globalThis.navigator)==null?void 0:eQ.language)||"en",Eq=(E)=>{LE=E};var J4=(E)=>{var $,W,Q;let[q]=LE.split("-");return(($=oE[LE])==null?void 0:$[E])||((W=oE[q])==null?void 0:W[E])||((Q=oE.en)==null?void 0:Q[E])||E},$q=()=>{let[E]=LE.split("-");if(oE[LE])return LE;if(oE[E])return E;return"en"},K=(E,$={})=>J4(E).replace(/\{(\w+)\}/g,(W,Q)=>(Q in $)?String($[Q]):`{${Q}}`);var Wq=[{singular:"hour",plural:"hours"},{singular:"minute",plural:"minutes"},{singular:"second",plural:"seconds"}],Qq=(E,$)=>{let W=E===1?K(Wq[$].singular):K(Wq[$].plural);return`${E} ${W}`},p0=(E)=>{if(!HE(E))return"";let $=Math.abs(E),W=$!==E,J=[Math.floor($/3600),Math.floor($/60%60),Math.floor($%60)].map((D,X)=>D&&Qq(D,X)).filter((D)=>D).join(", ")||Qq(0,2);if(W)return K("{time} remaining",{time:J});return J};function Z0(E,$){let W=!1;if(E<0)W=!0,E=0-E;E=E<0?0:E;let Q=Math.floor(E%60),q=Math.floor(E/60%60),J=Math.floor(E/3600),D=Math.floor($/60%60),X=Math.floor($/3600);if(isNaN(E)||E===1/0)J=q=Q="0";return J=J>0||X>0?J+":":"",q=((J||D>=10)&&q<10?"0"+q:q)+":",Q=Q<10?"0"+Q:Q,(W?"-":"")+J+q+Q}var qq=Object.freeze({length:0,start(E){let $=E>>>0;if($>=this.length)throw new DOMException(`Failed to execute 'start' on 'TimeRanges': The index provided (${$}) is greater than or equal to the maximum bound (${this.length}).`);return 0},end(E){let $=E>>>0;if($>=this.length)throw new DOMException(`Failed to execute 'end' on 'TimeRanges': The index provided (${$}) is greater than or equal to the maximum bound (${this.length}).`);return 0}});function Y4(E=qq){return Array.from(E).map(($,W)=>[Number(E.start(W).toFixed(3)),Number(E.end(W).toFixed(3))].join(":")).join(" ")}class fW{addEventListener(){}removeEventListener(){}dispatchEvent(){return!0}}class zW extends fW{}class XW extends zW{constructor(){super(...arguments);this.role=null}}class Jq{observe(){}unobserve(){}disconnect(){}}var Yq={createElement:function(){return new _E.HTMLElement},createElementNS:function(){return new _E.HTMLElement},addEventListener(){},removeEventListener(){},dispatchEvent(E){return!1}},_E={ResizeObserver:Jq,document:Yq,Node:zW,Element:XW,HTMLElement:class extends XW{constructor(){super(...arguments);this.innerHTML=""}get content(){return new _E.DocumentFragment}},DocumentFragment:class extends fW{},customElements:{get:function(){},define:function(){},whenDefined:function(){}},localStorage:{getItem(E){return null},setItem(E,$){},removeItem(E){}},CustomEvent:function(){},getComputedStyle:function(){},navigator:{languages:[],get userAgent(){return""}},matchMedia(E){return{matches:!1,media:E}},DOMParser:class{parseFromString($,W){return{body:{textContent:$}}}}},Dq="global"in globalThis&&(globalThis==null?void 0:globalThis.global)===globalThis||typeof window>"u"||typeof window.customElements>"u",Xq=Object.keys(_E).every((E)=>(E in globalThis)),Y=Dq&&!Xq?_E:globalThis,o=Dq&&!Xq?Yq:globalThis.document;var fq=new WeakMap,KW=(E)=>{let $=fq.get(E);if(!$)fq.set(E,$=new Set);return $},zq=new Y.ResizeObserver((E)=>{for(let $ of E)for(let W of KW($.target))W($)});function u1(E,$){KW(E).add($),zq.observe(E)}function b1(E,$){let W=KW(E);if(W.delete($),!W.size)zq.unobserve(E)}function v(E){let $={};for(let W of E)$[W.name]=W.value;return $}function Kq(E){var $;return($=D4(E))!=null?$:M0(E,"media-controller")}function D4(E){var $;let{MEDIA_CONTROLLER:W}=C,Q=E.getAttribute(W);if(Q)return($=f4(E))==null?void 0:$.getElementById(Q)}var o1=(E,$,W=".value")=>{let Q=E.querySelector(W);if(!Q)return;Q.textContent=$},X4=(E,$)=>{let W=`slot[name="${$}"]`,Q=E.shadowRoot.querySelector(W);if(!Q)return[];return Q.children},_1=(E,$)=>X4(E,$)[0],R0=(E,$)=>{if(!E||!$)return!1;if(E==null?void 0:E.contains($))return!0;return R0(E,$.getRootNode().host)},M0=(E,$)=>{if(!E)return null;let W=E.closest($);if(W)return W;return M0(E.getRootNode().host,$)};function HW(E=document){var $;let W=E==null?void 0:E.activeElement;if(!W)return null;return($=HW(W.shadowRoot))!=null?$:W}function f4(E){var $;let W=($=E==null?void 0:E.getRootNode)==null?void 0:$.call(E);if(W instanceof ShadowRoot||W instanceof Document)return W;return null}function m1(E,{depth:$=3,checkOpacity:W=!0,checkVisibilityCSS:Q=!0}={}){if(E.checkVisibility)return E.checkVisibility({checkOpacity:W,checkVisibilityCSS:Q});let q=E;while(q&&$>0){let J=getComputedStyle(q);if(W&&J.opacity==="0"||Q&&J.visibility==="hidden"||J.display==="none")return!1;q=q.parentElement,$--}return!0}function Hq(E,$,W,Q){let q=Q.x-W.x,J=Q.y-W.y,D=q*q+J*J;if(D===0)return 0;let X=((E-W.x)*q+($-W.y)*J)/D;return Math.max(0,Math.min(1,X))}function g(E,$){let W=z4(E,(Q)=>Q===$);if(W)return W;return LW(E,$)}function z4(E,$){var W,Q;let q;for(q of(W=E.querySelectorAll("style:not([media])"))!=null?W:[]){let J;try{J=(Q=q.sheet)==null?void 0:Q.cssRules}catch{continue}for(let D of J!=null?J:[])if($(D.selectorText))return D}}function LW(E,$){var W,Q;let q=(W=E.querySelectorAll("style:not([media])"))!=null?W:[],J=q==null?void 0:q[q.length-1];if(!(J==null?void 0:J.sheet))return console.warn("Media Chrome: No style sheet found on style tag of",E),{style:{setProperty:()=>{},removeProperty:()=>"",getPropertyValue:()=>""}};let D=J==null?void 0:J.sheet.insertRule(`${$}{}`,J.sheet.cssRules.length);return(Q=J.sheet.cssRules)==null?void 0:Q[D]}function h(E,$,W=Number.NaN){let Q=E.getAttribute($);return Q!=null?+Q:W}function w(E,$,W){let Q=+W;if(W==null||Number.isNaN(Q)){if(E.hasAttribute($))E.removeAttribute($);return}if(h(E,$,void 0)===Q)return;E.setAttribute($,`${Q}`)}function x(E,$){return E.hasAttribute($)}function P(E,$,W){if(W==null){if(E.hasAttribute($))E.removeAttribute($);return}if(x(E,$)==W)return;E.toggleAttribute($,W)}function I(E,$,W=null){var Q;return(Q=E.getAttribute($))!=null?Q:W}function k(E,$,W){if(W==null){if(E.hasAttribute($))E.removeAttribute($);return}let Q=`${W}`;if(I(E,$,void 0)===Q)return;E.setAttribute($,Q)}var Lq=(E,$,W)=>{if(!$.has(E))throw TypeError("Cannot "+W)},X0=(E,$,W)=>{return Lq(E,$,"read from private field"),W?W.call(E):$.get(E)},K4=(E,$,W)=>{if($.has(E))throw TypeError("Cannot add the same private member more than once");$ instanceof WeakSet?$.add(E):$.set(E,W)},n1=(E,$,W,Q)=>{return Lq(E,$,"write to private field"),Q?Q.call(E,W):$.set(E,W),W},r;function H4(E){return`
    <style>
      :host {
        display: var(--media-control-display, var(--media-gesture-receiver-display, inline-block));
        box-sizing: border-box;
      }
    </style>
  `}class mE extends Y.HTMLElement{constructor(){super();if(K4(this,r,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let E=v(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(E)}}static get observedAttributes(){return[C.MEDIA_CONTROLLER,Z.MEDIA_PAUSED]}attributeChangedCallback(E,$,W){var Q,q,J,D,X;if(E===C.MEDIA_CONTROLLER){if($)(q=(Q=X0(this,r))==null?void 0:Q.unassociateElement)==null||q.call(Q,this),n1(this,r,null);if(W&&this.isConnected)n1(this,r,(J=this.getRootNode())==null?void 0:J.getElementById(W)),(X=(D=X0(this,r))==null?void 0:D.associateElement)==null||X.call(D,this)}}connectedCallback(){var E,$;if(this.tabIndex=-1,this.setAttribute("aria-hidden","true"),n1(this,r,L4(this)),this.getAttribute(C.MEDIA_CONTROLLER))($=(E=X0(this,r))==null?void 0:E.associateElement)==null||$.call(E,this);if(!X0(this,r))return;if(X0(this,r).addEventListener("pointerdown",this),X0(this,r).addEventListener("click",this),!X0(this,r).hasAttribute("tabindex"))X0(this,r).tabIndex=0}disconnectedCallback(){var E,$,W,Q;if(this.getAttribute(C.MEDIA_CONTROLLER))($=(E=X0(this,r))==null?void 0:E.unassociateElement)==null||$.call(E,this);(W=X0(this,r))==null||W.removeEventListener("pointerdown",this),(Q=X0(this,r))==null||Q.removeEventListener("click",this),n1(this,r,null)}handleEvent(E){var $;let W=($=E.composedPath())==null?void 0:$[0];if(!["video","media-controller"].includes(W==null?void 0:W.localName))return;if(E.type==="pointerdown")this._pointerType=E.pointerType;else if(E.type==="click"){let{clientX:q,clientY:J}=E,{left:D,top:X,width:H,height:U}=this.getBoundingClientRect(),B=q-D,y=J-X;if(B<0||y<0||B>H||y>U||H===0&&U===0)return;let F=this._pointerType||"mouse";if(this._pointerType=void 0,F===bE.TOUCH){this.handleTap(E);return}else if(F===bE.MOUSE||F===bE.PEN){this.handleMouseClick(E);return}}}get mediaPaused(){return x(this,Z.MEDIA_PAUSED)}set mediaPaused(E){P(this,Z.MEDIA_PAUSED,E)}handleTap(E){}handleMouseClick(E){let $=this.mediaPaused?z.MEDIA_PLAY_REQUEST:z.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new Y.CustomEvent($,{composed:!0,bubbles:!0}))}}r=new WeakMap;mE.shadowRootOptions={mode:"open"};mE.getTemplateHTML=H4;function L4(E){var $;let W=E.getAttribute(C.MEDIA_CONTROLLER);if(W)return($=E.getRootNode())==null?void 0:$.getElementById(W);return M0(E,"media-controller")}if(!Y.customElements.get("media-gesture-receiver"))Y.customElements.define("media-gesture-receiver",mE);var d1=mE;var PW=(E,$,W)=>{if(!$.has(E))throw TypeError("Cannot "+W)},u=(E,$,W)=>{return PW(E,$,"read from private field"),W?W.call(E):$.get(E)},e=(E,$,W)=>{if($.has(E))throw TypeError("Cannot add the same private member more than once");$ instanceof WeakSet?$.add(E):$.set(E,W)},f0=(E,$,W,Q)=>{return PW(E,$,"write to private field"),Q?Q.call(E,W):$.set(E,W),W},z0=(E,$,W)=>{return PW(E,$,"access private method"),W},nE,r1,FE,PE,xE,FW,RE,l1,RW,Fq,xW,Rq,dE,i1,a1,GW,GE,lE,v0,s1,G={AUDIO:"audio",AUTOHIDE:"autohide",BREAKPOINTS:"breakpoints",GESTURES_DISABLED:"gesturesdisabled",KEYBOARD_CONTROL:"keyboardcontrol",NO_AUTOHIDE:"noautohide",USER_INACTIVE:"userinactive",AUTOHIDE_OVER_CONTROLS:"autohideovercontrols"};function F4(E){return`
    <style>
      
      :host([${Z.MEDIA_IS_FULLSCREEN}]) ::slotted([slot=media]) {
        outline: none;
      }

      :host {
        box-sizing: border-box;
        position: relative;
        display: inline-block;
        line-height: 0;
        background-color: var(--media-background-color, #000);
        overflow: hidden;
      }

      :host(:not([${G.AUDIO}])) [part~=layer]:not([part~=media-layer]) {
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        right: 0;
        display: flex;
        flex-flow: column nowrap;
        align-items: start;
        pointer-events: none;
        background: none;
      }

      slot[name=media] {
        display: var(--media-slot-display, contents);
      }

      
      :host([${G.AUDIO}]) slot[name=media] {
        display: var(--media-slot-display, none);
      }

      
      :host([${G.AUDIO}]) [part~=layer][part~=gesture-layer] {
        height: 0;
        display: block;
      }

      
      :host(:not([${G.AUDIO}])[${G.GESTURES_DISABLED}]) ::slotted([slot=gestures-chrome]),
          :host(:not([${G.AUDIO}])[${G.GESTURES_DISABLED}]) media-gesture-receiver[slot=gestures-chrome] {
        display: none;
      }

      
      ::slotted(:not([slot=media]):not([slot=poster]):not(media-loading-indicator):not([role=dialog]):not([hidden])) {
        pointer-events: auto;
      }

      :host(:not([${G.AUDIO}])) *[part~=layer][part~=centered-layer] {
        align-items: center;
        justify-content: center;
      }

      :host(:not([${G.AUDIO}])) ::slotted(media-gesture-receiver[slot=gestures-chrome]),
      :host(:not([${G.AUDIO}])) media-gesture-receiver[slot=gestures-chrome] {
        align-self: stretch;
        flex-grow: 1;
      }

      slot[name=middle-chrome] {
        display: inline;
        flex-grow: 1;
        pointer-events: none;
        background: none;
      }

      
      ::slotted([slot=media]),
      ::slotted([slot=poster]) {
        width: 100%;
        height: 100%;
      }

      
      :host(:not([${G.AUDIO}])) .spacer {
        flex-grow: 1;
      }

      
      :host(:-webkit-full-screen) {
        
        width: 100% !important;
        height: 100% !important;
      }

      
      ::slotted(:not([slot=media]):not([slot=poster]):not([${G.NO_AUTOHIDE}]):not([hidden]):not([role=dialog])) {
        opacity: 1;
        transition: var(--media-control-transition-in, opacity 0.25s);
      }

      
      :host([${G.USER_INACTIVE}]:not([${Z.MEDIA_PAUSED}]):not([${Z.MEDIA_IS_AIRPLAYING}]):not([${Z.MEDIA_IS_CASTING}]):not([${G.AUDIO}])) ::slotted(:not([slot=media]):not([slot=poster]):not([${G.NO_AUTOHIDE}]):not([role=dialog])) {
        opacity: 0;
        transition: var(--media-control-transition-out, opacity 1s);
      }

      :host([${G.USER_INACTIVE}]:not([${G.NO_AUTOHIDE}]):not([${Z.MEDIA_PAUSED}]):not([${Z.MEDIA_IS_CASTING}]):not([${G.AUDIO}])) ::slotted([slot=media]) {
        cursor: none;
      }

      :host([${G.USER_INACTIVE}][${G.AUTOHIDE_OVER_CONTROLS}]:not([${G.NO_AUTOHIDE}]):not([${Z.MEDIA_PAUSED}]):not([${Z.MEDIA_IS_CASTING}]):not([${G.AUDIO}])) * {
        --media-cursor: none;
        cursor: none;
      }


      ::slotted(media-control-bar)  {
        align-self: stretch;
      }

      
      
      :host(:not([${G.AUDIO}])[${Z.MEDIA_HAS_PLAYED}]) slot[name=poster],
      :host(:not([${G.AUDIO}])[${Z.MEDIA_STREAM_TYPE}="${t.ON_DEMAND}"][${Z.MEDIA_HAS_SEEKED}]) slot[name=poster] {
        display: none;
      }

      ::slotted([role=dialog]) {
        width: 100%;
        height: 100%;
        align-self: center;
      }

      ::slotted([role=menu]) {
        align-self: end;
      }
    </style>

    <slot name="media" part="layer media-layer"></slot>
    <slot name="poster" part="layer poster-layer"></slot>
    <slot name="gestures-chrome" part="layer gesture-layer">
      <media-gesture-receiver slot="gestures-chrome">
        <template shadowrootmode="${d1.shadowRootOptions.mode}">
          ${d1.getTemplateHTML({})}
        </template>
      </media-gesture-receiver>
    </slot>
    <span part="layer vertical-layer">
      <slot name="top-chrome" part="top chrome"></slot>
      <slot name="middle-chrome" part="middle chrome"></slot>
      <slot name="centered-chrome" part="layer centered-layer center centered chrome"></slot>
      
      <slot part="bottom chrome"></slot>
    </span>
    <slot name="dialog" part="layer dialog-layer"></slot>
  `}var R4=Object.values(Z),x4="sm:384 md:576 lg:768 xl:960";function P4(E){xq(E.target,E.contentRect.width)}function xq(E,$){var W;if(!E.isConnected)return;let Q=(W=E.getAttribute(G.BREAKPOINTS))!=null?W:x4,q=G4(Q),J=N4(q,$),D=!1;if(Object.keys(q).forEach((X)=>{if(J.includes(X)){if(!E.hasAttribute(`breakpoint${X}`))E.setAttribute(`breakpoint${X}`,""),D=!0;return}if(E.hasAttribute(`breakpoint${X}`))E.removeAttribute(`breakpoint${X}`),D=!0}),D){let X=new CustomEvent(j0.BREAKPOINTS_CHANGE,{detail:J});E.dispatchEvent(X)}if(!E.breakpointsComputed)E.breakpointsComputed=!0,E.dispatchEvent(new CustomEvent(j0.BREAKPOINTS_COMPUTED,{bubbles:!0,composed:!0}))}function G4(E){let $=E.split(/\s+/);return Object.fromEntries($.map((W)=>W.split(":")))}function N4(E,$){return Object.keys(E).filter((W)=>{return $>=parseInt(E[W])})}class t0 extends Y.HTMLElement{constructor(){super();if(e(this,RW),e(this,xW),e(this,dE),e(this,a1),e(this,GE),e(this,nE,void 0),e(this,r1,0),e(this,FE,null),e(this,PE,null),e(this,xE,void 0),this.breakpointsComputed=!1,e(this,FW,(E)=>{let $=this.media;for(let W of E){if(W.type!=="childList")continue;let Q=W.removedNodes;for(let q of Q){if(q.slot!="media"||W.target!=this)continue;let J=W.previousSibling&&W.previousSibling.previousElementSibling;if(!J||!$)this.mediaUnsetCallback(q);else{let D=J.slot!=="media";while((J=J.previousSibling)!==null)if(J.slot=="media")D=!1;if(D)this.mediaUnsetCallback(q)}}if($){for(let q of W.addedNodes)if(q===$)this.handleMediaUpdated($)}}}),e(this,RE,!1),e(this,l1,(E)=>{if(u(this,RE))return;setTimeout(()=>{P4(E),f0(this,RE,!1)},0),f0(this,RE,!0)}),e(this,v0,void 0),e(this,s1,()=>{if(!u(this,v0).assignedElements({flatten:!0}).length){if(u(this,FE))this.mediaUnsetCallback(u(this,FE));return}this.handleMediaUpdated(this.media)}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let E=v(this.attributes),$=this.constructor.getTemplateHTML(E);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe($):this.shadowRoot.innerHTML=$}f0(this,nE,new MutationObserver(u(this,FW)))}static get observedAttributes(){return[G.AUTOHIDE,G.GESTURES_DISABLED].concat(R4).filter((E)=>![Z.MEDIA_RENDITION_LIST,Z.MEDIA_AUDIO_TRACK_LIST,Z.MEDIA_CHAPTERS_CUES,Z.MEDIA_WIDTH,Z.MEDIA_HEIGHT,Z.MEDIA_ERROR,Z.MEDIA_ERROR_MESSAGE].includes(E))}attributeChangedCallback(E,$,W){if(E.toLowerCase()==G.AUTOHIDE)this.autohide=W}get media(){let E=this.querySelector(":scope > [slot=media]");if((E==null?void 0:E.nodeName)=="SLOT")E=E.assignedElements({flatten:!0})[0];return E}async handleMediaUpdated(E){if(!E)return;if(f0(this,FE,E),E.localName.includes("-"))await Y.customElements.whenDefined(E.localName);this.mediaSetCallback(E)}connectedCallback(){var E;u(this,nE).observe(this,{childList:!0,subtree:!0}),u1(this,u(this,l1));let W=this.getAttribute(G.AUDIO)!=null?K("audio player"):K("video player");this.setAttribute("role","region"),this.setAttribute("aria-label",W),this.handleMediaUpdated(this.media),this.setAttribute(G.USER_INACTIVE,""),xq(this,this.getBoundingClientRect().width);let Q=this.querySelector(":scope > slot[slot=media]");if(Q)f0(this,v0,Q),u(this,v0).addEventListener("slotchange",u(this,s1));this.addEventListener("pointerdown",this),this.addEventListener("pointermove",this),this.addEventListener("pointerup",this),this.addEventListener("mouseleave",this),this.addEventListener("keyup",this),(E=Y.window)==null||E.addEventListener("mouseup",this)}disconnectedCallback(){var E;if(b1(this,u(this,l1)),clearTimeout(u(this,PE)),u(this,nE).disconnect(),this.media)this.mediaUnsetCallback(this.media);if((E=Y.window)==null||E.removeEventListener("mouseup",this),this.removeEventListener("pointerdown",this),this.removeEventListener("pointermove",this),this.removeEventListener("pointerup",this),this.removeEventListener("mouseleave",this),this.removeEventListener("keyup",this),u(this,v0))u(this,v0).removeEventListener("slotchange",u(this,s1)),f0(this,v0,null);f0(this,RE,!1)}mediaSetCallback(E){}mediaUnsetCallback(E){f0(this,FE,null)}handleEvent(E){switch(E.type){case"pointerdown":f0(this,r1,E.timeStamp);break;case"pointermove":z0(this,RW,Fq).call(this,E);break;case"pointerup":z0(this,xW,Rq).call(this,E);break;case"mouseleave":z0(this,dE,i1).call(this);break;case"mouseup":this.removeAttribute(G.KEYBOARD_CONTROL);break;case"keyup":z0(this,GE,lE).call(this),this.setAttribute(G.KEYBOARD_CONTROL,"");break}}set autohide(E){let $=Number(E);f0(this,xE,isNaN($)?0:$)}get autohide(){return(u(this,xE)===void 0?2:u(this,xE)).toString()}get breakpoints(){return I(this,G.BREAKPOINTS)}set breakpoints(E){k(this,G.BREAKPOINTS,E)}get audio(){return x(this,G.AUDIO)}set audio(E){P(this,G.AUDIO,E)}get gesturesDisabled(){return x(this,G.GESTURES_DISABLED)}set gesturesDisabled(E){P(this,G.GESTURES_DISABLED,E)}get keyboardControl(){return x(this,G.KEYBOARD_CONTROL)}set keyboardControl(E){P(this,G.KEYBOARD_CONTROL,E)}get noAutohide(){return x(this,G.NO_AUTOHIDE)}set noAutohide(E){P(this,G.NO_AUTOHIDE,E)}get autohideOverControls(){return x(this,G.AUTOHIDE_OVER_CONTROLS)}set autohideOverControls(E){P(this,G.AUTOHIDE_OVER_CONTROLS,E)}get userInteractive(){return x(this,G.USER_INACTIVE)}set userInteractive(E){P(this,G.USER_INACTIVE,E)}}nE=new WeakMap;r1=new WeakMap;FE=new WeakMap;PE=new WeakMap;xE=new WeakMap;FW=new WeakMap;RE=new WeakMap;l1=new WeakMap;RW=new WeakSet;Fq=function(E){if(E.pointerType!=="mouse"){if(E.timeStamp-u(this,r1)<250)return}z0(this,a1,GW).call(this),clearTimeout(u(this,PE));let $=this.hasAttribute(G.AUTOHIDE_OVER_CONTROLS);if([this,this.media].includes(E.target)||$)z0(this,GE,lE).call(this)};xW=new WeakSet;Rq=function(E){if(E.pointerType==="touch"){let $=!this.hasAttribute(G.USER_INACTIVE);if([this,this.media].includes(E.target)&&$)z0(this,dE,i1).call(this);else z0(this,GE,lE).call(this)}else if(E.composedPath().some(($)=>["media-play-button","media-fullscreen-button"].includes($==null?void 0:$.localName)))z0(this,GE,lE).call(this)};dE=new WeakSet;i1=function(){if(u(this,xE)<0)return;if(this.hasAttribute(G.USER_INACTIVE))return;this.setAttribute(G.USER_INACTIVE,"");let E=new Y.CustomEvent(j0.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!0});this.dispatchEvent(E)};a1=new WeakSet;GW=function(){if(!this.hasAttribute(G.USER_INACTIVE))return;this.removeAttribute(G.USER_INACTIVE);let E=new Y.CustomEvent(j0.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!1});this.dispatchEvent(E)};GE=new WeakSet;lE=function(){z0(this,a1,GW).call(this),clearTimeout(u(this,PE));let E=parseInt(this.autohide);if(E<0)return;f0(this,PE,setTimeout(()=>{z0(this,dE,i1).call(this)},E*1000))};v0=new WeakMap;s1=new WeakMap;t0.shadowRootOptions={mode:"open"};t0.getTemplateHTML=F4;if(!Y.customElements.get("media-container"))Y.customElements.define("media-container",t0);var V4=t0;var UW=(E,$,W)=>{if(!$.has(E))throw TypeError("Cannot "+W)},EE=(E,$,W)=>{return UW(E,$,"read from private field"),W?W.call(E):$.get(E)},A0=(E,$,W)=>{if($.has(E))throw TypeError("Cannot add the same private member more than once");$ instanceof WeakSet?$.add(E):$.set(E,W)},yW=(E,$,W,Q)=>{return UW(E,$,"write to private field"),Q?Q.call(E,W):$.set(E,W),W},e0=(E,$,W)=>{return UW(E,$,"access private method"),W},e1,rE,$E,t1,NW,VW,Pq,BW,Gq,SW,Nq,CW,Vq,kW,Bq;function B4(E){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        display: var(--media-dialog-display, inline-flex);
        justify-content: center;
        align-items: center;
        
        transition-behavior: allow-discrete;
        visibility: hidden;
        opacity: 0;
        transform: translateY(2px) scale(.99);
        pointer-events: none;
      }

      :host([open]) {
        transition: display .2s, visibility 0s, opacity .2s ease-out, transform .15s ease-out;
        visibility: visible;
        opacity: 1;
        transform: translateY(0) scale(1);
        pointer-events: auto;
      }

      #content {
        display: flex;
        position: relative;
        box-sizing: border-box;
        width: min(320px, 100%);
        word-wrap: break-word;
        max-height: 100%;
        overflow: auto;
        text-align: center;
        line-height: 1.4;
      }
    </style>
    ${this.getSlotTemplateHTML(E)}
  `}function S4(E){return`
    <slot id="content"></slot>
  `}var sE={OPEN:"open",ANCHOR:"anchor"};class x0 extends Y.HTMLElement{constructor(){super();A0(this,t1),A0(this,VW),A0(this,BW),A0(this,SW),A0(this,CW),A0(this,kW),A0(this,e1,!1),A0(this,rE,null),A0(this,$E,null)}static get observedAttributes(){return[sE.OPEN,sE.ANCHOR]}get open(){return x(this,sE.OPEN)}set open(E){P(this,sE.OPEN,E)}handleEvent(E){switch(E.type){case"invoke":e0(this,SW,Nq).call(this,E);break;case"focusout":e0(this,CW,Vq).call(this,E);break;case"keydown":e0(this,kW,Bq).call(this,E);break}}connectedCallback(){if(e0(this,t1,NW).call(this),!this.role)this.role="dialog";this.addEventListener("invoke",this),this.addEventListener("focusout",this),this.addEventListener("keydown",this)}disconnectedCallback(){this.removeEventListener("invoke",this),this.removeEventListener("focusout",this),this.removeEventListener("keydown",this)}attributeChangedCallback(E,$,W){if(e0(this,t1,NW).call(this),E===sE.OPEN&&W!==$)if(this.open)e0(this,VW,Pq).call(this);else e0(this,BW,Gq).call(this)}focus(){yW(this,rE,HW());let E=!this.dispatchEvent(new Event("focus",{composed:!0,cancelable:!0})),$=!this.dispatchEvent(new Event("focusin",{composed:!0,bubbles:!0,cancelable:!0}));if(E||$)return;let W=this.querySelector('[autofocus], [tabindex]:not([tabindex="-1"]), [role="menu"]');W==null||W.focus()}get keysUsed(){return["Escape","Tab"]}}e1=new WeakMap;rE=new WeakMap;$E=new WeakMap;t1=new WeakSet;NW=function(){if(EE(this,e1))return;if(yW(this,e1,!0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let E=v(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(E),queueMicrotask(()=>{let{style:$}=g(this.shadowRoot,":host");$.setProperty("transition","display .15s, visibility .15s, opacity .15s ease-in, transform .15s ease-in")})}};VW=new WeakSet;Pq=function(){var E;(E=EE(this,$E))==null||E.setAttribute("aria-expanded","true"),this.dispatchEvent(new Event("open",{composed:!0,bubbles:!0})),this.addEventListener("transitionend",()=>this.focus(),{once:!0})};BW=new WeakSet;Gq=function(){var E;(E=EE(this,$E))==null||E.setAttribute("aria-expanded","false"),this.dispatchEvent(new Event("close",{composed:!0,bubbles:!0}))};SW=new WeakSet;Nq=function(E){if(yW(this,$E,E.relatedTarget),!R0(this,E.relatedTarget))this.open=!this.open};CW=new WeakSet;Vq=function(E){var $;if(!R0(this,E.relatedTarget)){if(($=EE(this,rE))==null||$.focus(),EE(this,$E)&&EE(this,$E)!==E.relatedTarget&&this.open)this.open=!1}};kW=new WeakSet;Bq=function(E){var $,W,Q,q,J;let{key:D,ctrlKey:X,altKey:H,metaKey:U}=E;if(X||H||U)return;if(!this.keysUsed.includes(D))return;if(E.preventDefault(),E.stopPropagation(),D==="Tab"){if(E.shiftKey)(W=($=this.previousElementSibling)==null?void 0:$.focus)==null||W.call($);else(q=(Q=this.nextElementSibling)==null?void 0:Q.focus)==null||q.call(Q);this.blur()}else if(D==="Escape")(J=EE(this,rE))==null||J.focus(),this.open=!1};x0.shadowRootOptions={mode:"open"};x0.getTemplateHTML=B4;x0.getSlotTemplateHTML=S4;if(!Y.customElements.get("media-chrome-dialog"))Y.customElements.define("media-chrome-dialog",x0);var C4=x0;var k4=(E,$,W)=>{if(!$.has(E))throw TypeError("Cannot "+W)},u0=(E,$,W)=>{return k4(E,$,"read from private field"),W?W.call(E):$.get(E)},Sq=(E,$,W)=>{if($.has(E))throw TypeError("Cannot add the same private member more than once");$ instanceof WeakSet?$.add(E):$.set(E,W)},NE,VE,iE={HOTKEYS:"hotkeys"},U4=[{keys:[{key:" ",label:"Space"},{key:"k"}],description:"Toggle Playback"},{keys:[{key:"m"}],description:"Toggle mute"},{keys:[{key:"f"}],description:"Toggle fullscreen"},{keys:[{key:"c"}],description:"Toggle captions or subtitles, if available"},{keys:[{key:"p"}],description:"Toggle Picture in Picture"},{keys:[{key:"ArrowLeft",label:"←"},{key:"j"}],description:"Seek back 10s"},{keys:[{key:"ArrowRight",label:"→"},{key:"l"}],description:"Seek forward 10s"},{keys:[{key:"ArrowUp",label:"↑"}],description:"Turn volume up"},{keys:[{key:"ArrowDown",label:"↓"}],description:"Turn volume down"},{keys:[{key:"<",label:"< (SHIFT+,)"}],description:"Decrease playback rate"},{keys:[{key:">",label:"> (SHIFT+.)"}],description:"Increase playback rate"},{keys:[{key:"shift+/",label:"SHIFT+/"}],description:"Show keyboard shortcuts"}];function E$(E){return E===" "?"nospace":`no${E.toLowerCase()}`}function y4(E){let $=new Set(E==null?void 0:E.split(/\s+/));return U4.map(({keys:W,description:Q})=>({keys:W.filter(({key:q})=>!$.has(E$(q))),description:Q})).filter(({keys:W})=>W.length)}function I4(E){return`
    <style>
      :host {
        position: fixed;
        top: 0;
        left: 0;
        z-index: 9999;
        background: rgb(20 20 30 / .8);
        backdrop-filter: blur(10px);
      }

      #content {
        display: block;
        width: clamp(400px, 40vw, 700px);
        max-width: 90vw;
        text-align: left;
      }

      h2 {
        margin: 0 0 1.5rem 0;
        font-size: 1.5rem;
        font-weight: 500;
        text-align: center;
      }

      .shortcuts-table {
        width: 100%;
        border-collapse: collapse;
      }

      .shortcuts-table tr {
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      }

      .shortcuts-table tr:last-child {
        border-bottom: none;
      }

      .shortcuts-table td {
        padding: 0.75rem 0.5rem;
      }

      .shortcuts-table td:first-child {
        text-align: right;
        padding-right: 1rem;
        width: 40%;
        min-width: 120px;
      }

      .shortcuts-table td:last-child {
        padding-left: 1rem;
      }

      .key {
        display: inline-block;
        background: rgba(255, 255, 255, 0.15);
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 4px;
        padding: 0.25rem 0.5rem;
        font-family: 'Courier New', monospace;
        font-size: 0.9rem;
        font-weight: 500;
        min-width: 1.5rem;
        text-align: center;
        margin: 0 0.2rem;
      }

      .description {
        color: rgba(255, 255, 255, 0.9);
        font-size: 0.95rem;
      }

      .key-combo {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 0.3rem;
      }

      .key-separator {
        color: rgba(255, 255, 255, 0.5);
        font-size: 0.9rem;
      }
    </style>
    <slot id="content">
      ${Cq(E[iE.HOTKEYS])}
    </slot>
  `}function Cq(E){return`
    <h2>Keyboard Shortcuts</h2>
    <table class="shortcuts-table">${y4(E).map(({keys:W,description:Q})=>{return`
        <tr>
          <td>
            <div class="key-combo">${W.map(({key:J,label:D=J},X)=>X>0?`<span class="key-separator">or</span><span class="key">${D}</span>`:`<span class="key">${D}</span>`).join("")}</div>
          </td>
          <td class="description">${Q}</td>
        </tr>
      `}).join("")}</table>
  `}class $$ extends x0{constructor(){super(...arguments);Sq(this,NE,(E)=>{var $;if(!this.open)return;let W=($=this.shadowRoot)==null?void 0:$.querySelector("#content");if(!W)return;let Q=E.composedPath(),q=Q[0]===this||Q.includes(this),J=Q.includes(W);if(q&&!J)this.open=!1}),Sq(this,VE,(E)=>{if(!this.open)return;let $=E.shiftKey&&(E.key==="/"||E.key==="?");if((E.key==="Escape"||$)&&!E.ctrlKey&&!E.altKey&&!E.metaKey)this.open=!1,E.preventDefault(),E.stopPropagation()})}static get observedAttributes(){return[...super.observedAttributes,iE.HOTKEYS]}get hotkeys(){var E;return(E=I(this,iE.HOTKEYS))!=null?E:void 0}set hotkeys(E){k(this,iE.HOTKEYS,E)}connectedCallback(){if(super.connectedCallback(),this.open)this.addEventListener("click",u0(this,NE)),document.addEventListener("keydown",u0(this,VE))}disconnectedCallback(){this.removeEventListener("click",u0(this,NE)),document.removeEventListener("keydown",u0(this,VE))}attributeChangedCallback(E,$,W){var Q;if(super.attributeChangedCallback(E,$,W),E==="open")if(this.open)this.addEventListener("click",u0(this,NE)),document.addEventListener("keydown",u0(this,VE));else this.removeEventListener("click",u0(this,NE)),document.removeEventListener("keydown",u0(this,VE));else if(E===iE.HOTKEYS&&W!==$){let q=(Q=this.shadowRoot)==null?void 0:Q.querySelector("#content");if(q)q.innerHTML=Cq(W)}}}NE=new WeakMap;VE=new WeakMap;$$.getSlotTemplateHTML=I4;if(!Y.customElements.get("media-keyboard-shortcuts-dialog"))Y.customElements.define("media-keyboard-shortcuts-dialog",$$);var O4=$$;var kq=(E,$,W)=>{if(!$.has(E))throw TypeError("Cannot "+W)},d=(E,$,W)=>{return kq(E,$,"read from private field"),W?W.call(E):$.get(E)},aE=(E,$,W)=>{if($.has(E))throw TypeError("Cannot add the same private member more than once");$ instanceof WeakSet?$.add(E):$.set(E,W)},W$=(E,$,W,Q)=>{return kq(E,$,"write to private field"),Q?Q.call(E,W):$.set(E,W),W},BE,SE,Q$,WE,w0,b0;class tE{constructor(E,$,{defaultValue:W}={defaultValue:void 0}){aE(this,w0),aE(this,BE,void 0),aE(this,SE,void 0),aE(this,Q$,void 0),aE(this,WE,new Set),W$(this,BE,E),W$(this,SE,$),W$(this,Q$,new Set(W))}[Symbol.iterator](){return d(this,w0,b0).values()}get length(){return d(this,w0,b0).size}get value(){var E;return(E=[...d(this,w0,b0)].join(" "))!=null?E:""}set value(E){var $;if(E===this.value)return;W$(this,WE,new Set),this.add(...($=E==null?void 0:E.split(" "))!=null?$:[])}toString(){return this.value}item(E){return[...d(this,w0,b0)][E]}values(){return d(this,w0,b0).values()}forEach(E,$){d(this,w0,b0).forEach(E,$)}add(...E){var $,W;if(E.forEach((Q)=>d(this,WE).add(Q)),this.value===""&&!(($=d(this,BE))==null?void 0:$.hasAttribute(`${d(this,SE)}`)))return;(W=d(this,BE))==null||W.setAttribute(`${d(this,SE)}`,`${this.value}`)}remove(...E){var $;E.forEach((W)=>d(this,WE).delete(W)),($=d(this,BE))==null||$.setAttribute(`${d(this,SE)}`,`${this.value}`)}contains(E){return d(this,w0,b0).has(E)}toggle(E,$){if(typeof $<"u")if($)return this.add(E),!0;else return this.remove(E),!1;if(this.contains(E))return this.remove(E),!1;return this.add(E),!0}replace(E,$){return this.remove(E),this.add($),E===$}}BE=new WeakMap;SE=new WeakMap;Q$=new WeakMap;WE=new WeakMap;w0=new WeakSet;b0=function(){return d(this,WE).size?d(this,WE):d(this,Q$)};var h4=(E="")=>E.split(/\s+/),Uq=(E="")=>{let[$,W,Q]=E.split(":"),q=Q!==void 0?decodeURIComponent(Q):void 0;return{kind:$==="cc"?s.CAPTIONS:s.SUBTITLES,language:W,label:q}},IW=(E="",$={})=>{return h4(E).map((W)=>{let Q=Uq(W);return{...$,...Q}})},OW=(E)=>{if(!E)return[];if(Array.isArray(E))return E.map(($)=>{if(typeof $==="string")return Uq($);return $});if(typeof E==="string")return IW(E);return[E]},T4=({kind:E,label:$,language:W}={kind:"subtitles"})=>{return`${E==="captions"?"cc":"sb"}:${W}:${encodeURIComponent($!=null?$:"")}`},eE=(E=[])=>{return Array.prototype.map.call(E,T4).join(" ")},c4=(E,$)=>(W)=>W[E]===$,yq=(E)=>{let $=Object.entries(E).map(([W,Q])=>{return c4(W,Q)});return(W)=>$.every((Q)=>Q(W))},QE=(E,$=[],W=[])=>{let Q=OW(W).map(yq),q=(J)=>{return Q.some((D)=>D(J))};Array.from($).filter(q).forEach((J)=>{J.mode=E})},qE=(E,$=()=>!0)=>{if(!(E==null?void 0:E.textTracks))return[];let W=typeof $==="function"?$:yq($);return Array.from(E.textTracks).filter(W)},Iq=(E)=>{var $;return!!(($=E.mediaSubtitlesShowing)==null?void 0:$.length)||E.hasAttribute(Z.MEDIA_SUBTITLES_SHOWING)};var hq=(E)=>{var $;let{media:W,fullscreenElement:Q}=E;try{let q=Q&&"requestFullscreen"in Q?"requestFullscreen":Q&&("webkitRequestFullScreen"in Q)?"webkitRequestFullScreen":void 0;if(q){let J=($=Q[q])==null?void 0:$.call(Q);if(J instanceof Promise)return J.catch(()=>{})}else if(W==null?void 0:W.webkitEnterFullscreen)W.webkitEnterFullscreen();else if(W==null?void 0:W.requestFullscreen)W.requestFullscreen()}catch(q){console.error(q)}},Oq="exitFullscreen"in o?"exitFullscreen":("webkitExitFullscreen"in o)?"webkitExitFullscreen":("webkitCancelFullScreen"in o)?"webkitCancelFullScreen":void 0,Tq=(E)=>{var $;let{documentElement:W}=E;if(Oq){let Q=($=W==null?void 0:W[Oq])==null?void 0:$.call(W);if(Q instanceof Promise)return Q.catch(()=>{})}},E1="fullscreenElement"in o?"fullscreenElement":("webkitFullscreenElement"in o)?"webkitFullscreenElement":void 0,A4=(E)=>{let{documentElement:$,media:W}=E,Q=$==null?void 0:$[E1];if(!Q&&"webkitDisplayingFullscreen"in W&&"webkitPresentationMode"in W&&W.webkitDisplayingFullscreen&&W.webkitPresentationMode===DW.FULLSCREEN)return W;return Q},cq=(E)=>{var $;let{media:W,documentElement:Q,fullscreenElement:q=W}=E;if(!W||!Q)return!1;let J=A4(E);if(!J)return!1;if(J===q||J===W)return!0;if(J.localName.includes("-")){let D=J.shadowRoot;if(!(E1 in D))return R0(J,q);while(D==null?void 0:D[E1]){if(D[E1]===q)return!0;D=($=D[E1])==null?void 0:$.shadowRoot}}return!1},w4="fullscreenEnabled"in o?"fullscreenEnabled":("webkitFullscreenEnabled"in o)?"webkitFullscreenEnabled":void 0,Aq=(E)=>{let{documentElement:$,media:W}=E;return!!($==null?void 0:$[w4])||W&&"webkitSupportsFullscreen"in W};var q$,hW=()=>{var E,$;if(q$)return q$;return q$=($=(E=o)==null?void 0:E.createElement)==null?void 0:$.call(E,"video"),q$},wq=async(E=hW())=>{if(!E)return!1;let $=E.volume;E.volume=$/2+0.1;let W=new AbortController,Q=await Promise.race([g4(E,W.signal),j4(E,$)]);return W.abort(),Q},g4=(E,$)=>{return new Promise((W)=>{E.addEventListener("volumechange",()=>W(!0),{signal:$})})},j4=async(E,$)=>{for(let W=0;W<10;W++){if(E.volume===$)return!1;await M1(10)}return E.volume!==$},p4=/.*Version\/.*Safari\/.*/.test(Y.navigator.userAgent),TW=(E=hW())=>{if(Y.matchMedia("(display-mode: standalone)").matches&&p4)return!1;return typeof(E==null?void 0:E.requestPictureInPicture)==="function"},cW=(E=hW())=>{return Aq({documentElement:o,media:E})},gq=cW(),jq=TW(),pq=!!Y.WebKitPlaybackTargetAvailabilityEvent,Mq=!!Y.chrome;var CE=(E)=>{return qE(E.media,($)=>{return[s.SUBTITLES,s.CAPTIONS].includes($.kind)}).sort(($,W)=>$.kind>=W.kind?1:-1)},AW=(E)=>{return qE(E.media,($)=>{return $.mode===c0.SHOWING&&[s.SUBTITLES,s.CAPTIONS].includes($.kind)})},Z$=(E,$)=>{let W=CE(E),Q=AW(E),q=!!Q.length;if(!W.length)return;if($===!1||q&&$!==!0)QE(c0.DISABLED,W,Q);else if($===!0||!q&&$!==!1){let J=W[0],{options:D}=E;if(!(D==null?void 0:D.noSubtitlesLangPref)){let B=Y.localStorage.getItem("media-chrome-pref-subtitles-lang"),y=B?[B,...Y.navigator.languages]:Y.navigator.languages,F=W.filter((L)=>{return y.some((N)=>L.language.toLowerCase().startsWith(N.split("-")[0]))}).sort((L,N)=>{let S=y.findIndex((c)=>L.language.toLowerCase().startsWith(c.split("-")[0])),V=y.findIndex((c)=>N.language.toLowerCase().startsWith(c.split("-")[0]));return S-V});if(F[0])J=F[0]}let{language:X,label:H,kind:U}=J;QE(c0.DISABLED,W,Q),QE(c0.SHOWING,W,[{language:X,label:H,kind:U}])}},J$=(E,$)=>{if(E===$)return!0;if(E==null||$==null)return!1;if(typeof E!==typeof $)return!1;if(typeof E==="number"&&Number.isNaN(E)&&Number.isNaN($))return!0;if(typeof E!=="object")return!1;if(Array.isArray(E))return M4(E,$);return Object.entries(E).every(([W,Q])=>(W in $)&&J$(Q,$[W]))},M4=(E,$)=>{let W=Array.isArray(E),Q=Array.isArray($);if(W!==Q)return!1;if(!(W||Q))return!0;if(E.length!==$.length)return!1;return E.every((q,J)=>J$(q,$[J]))};var v4=Object.values(t),Y$,u4=wq().then((E)=>{return Y$=E,Y$}),vq=async(...E)=>{await Promise.all(E.filter(($)=>$).map(async($)=>{if(!(("localName"in $)&&$ instanceof Y.HTMLElement))return;let W=$.localName;if(!W.includes("-"))return;let Q=Y.customElements.get(W);if(Q&&$ instanceof Q)return;await Y.customElements.whenDefined(W),Y.customElements.upgrade($)}))},b4=new Y.DOMParser,o4=(E)=>E?b4.parseFromString(E,"text/html").body.textContent||E:E,kE={mediaError:{get(E,$){let{media:W}=E;if(($==null?void 0:$.type)==="playing")return;return W==null?void 0:W.error},mediaEvents:["emptied","error","playing"]},mediaErrorCode:{get(E,$){var W;let{media:Q}=E;if(($==null?void 0:$.type)==="playing")return;return(W=Q==null?void 0:Q.error)==null?void 0:W.code},mediaEvents:["emptied","error","playing"]},mediaErrorMessage:{get(E,$){var W,Q;let{media:q}=E;if(($==null?void 0:$.type)==="playing")return;return(Q=(W=q==null?void 0:q.error)==null?void 0:W.message)!=null?Q:""},mediaEvents:["emptied","error","playing"]},mediaWidth:{get(E){var $;let{media:W}=E;return($=W==null?void 0:W.videoWidth)!=null?$:0},mediaEvents:["resize"]},mediaHeight:{get(E){var $;let{media:W}=E;return($=W==null?void 0:W.videoHeight)!=null?$:0},mediaEvents:["resize"]},mediaPaused:{get(E){var $;let{media:W}=E;return($=W==null?void 0:W.paused)!=null?$:!0},set(E,$){var W;let{media:Q}=$;if(!Q)return;if(E)Q.pause();else(W=Q.play())==null||W.catch(()=>{})},mediaEvents:["play","playing","pause","emptied"]},mediaHasPlayed:{get(E,$){let{media:W}=E;if(!W)return!1;if(!$)return!W.paused;return $.type==="playing"},mediaEvents:["playing","emptied"]},mediaHasSeeked:{get(E,$){let{media:W}=E;if(!W)return!1;if(!$)return!!W.seeking;return $.type==="seeking"},mediaEvents:["seeking","emptied"]},mediaEnded:{get(E){var $;let{media:W}=E;return($=W==null?void 0:W.ended)!=null?$:!1},mediaEvents:["seeked","ended","emptied"]},mediaPlaybackRate:{get(E){var $;let{media:W}=E;return($=W==null?void 0:W.playbackRate)!=null?$:1},set(E,$){let{media:W}=$;if(!W)return;if(!Number.isFinite(+E))return;W.playbackRate=+E},mediaEvents:["ratechange","loadstart"]},mediaMuted:{get(E){var $;let{media:W}=E;return($=W==null?void 0:W.muted)!=null?$:!1},set(E,$){let{media:W,options:{noMutedPref:Q}={}}=$;if(!W)return;W.muted=E;try{let q=Y.localStorage.getItem("media-chrome-pref-muted")!==null,J=W.hasAttribute("muted");if(Q){if(q)Y.localStorage.removeItem("media-chrome-pref-muted");return}if(J&&!q)return;Y.localStorage.setItem("media-chrome-pref-muted",E?"true":"false")}catch(q){console.debug("Error setting muted pref",q)}},mediaEvents:["volumechange"],stateOwnersUpdateHandlers:[(E,$)=>{let{options:{noMutedPref:W}}=$,{media:Q}=$;if(!Q||Q.muted||W)return;try{let q=Y.localStorage.getItem("media-chrome-pref-muted")==="true";kE.mediaMuted.set(q,$),E(q)}catch(q){console.debug("Error getting muted pref",q)}}]},mediaLoop:{get(E){let{media:$}=E;return $==null?void 0:$.loop},set(E,$){let{media:W}=$;if(!W)return;W.loop=E},mediaEvents:["medialooprequest"]},mediaVolume:{get(E){var $;let{media:W}=E;return($=W==null?void 0:W.volume)!=null?$:1},set(E,$){let{media:W,options:{noVolumePref:Q}={}}=$;if(!W)return;try{if(E==null)Y.localStorage.removeItem("media-chrome-pref-volume");else if(!W.hasAttribute("muted")&&!Q)Y.localStorage.setItem("media-chrome-pref-volume",E.toString())}catch(q){console.debug("Error setting volume pref",q)}if(!Number.isFinite(+E))return;W.volume=+E},mediaEvents:["volumechange"],stateOwnersUpdateHandlers:[(E,$)=>{let{options:{noVolumePref:W}}=$;if(W)return;try{let{media:Q}=$;if(!Q)return;let q=Y.localStorage.getItem("media-chrome-pref-volume");if(q==null)return;kE.mediaVolume.set(+q,$),E(+q)}catch(Q){console.debug("Error getting volume pref",Q)}}]},mediaVolumeLevel:{get(E){let{media:$}=E;if(typeof($==null?void 0:$.volume)>"u")return"high";if($.muted||$.volume===0)return"off";if($.volume<0.5)return"low";if($.volume<0.75)return"medium";return"high"},mediaEvents:["volumechange"]},mediaCurrentTime:{get(E){var $;let{media:W}=E;return($=W==null?void 0:W.currentTime)!=null?$:0},set(E,$){let{media:W}=$;if(!W||!HE(E))return;W.currentTime=E},mediaEvents:["timeupdate","loadedmetadata","seeking"]},mediaDuration:{get(E){let{media:$,options:{defaultDuration:W}={}}=E;if(W&&(!$||!$.duration||Number.isNaN($.duration)||!Number.isFinite($.duration)))return W;return Number.isFinite($==null?void 0:$.duration)?$.duration:Number.NaN},mediaEvents:["durationchange","loadedmetadata","emptied"]},mediaLoading:{get(E){let{media:$}=E;return($==null?void 0:$.readyState)<3},mediaEvents:["waiting","playing","emptied"]},mediaSeekable:{get(E){var $;let{media:W}=E;if(!(($=W==null?void 0:W.seekable)==null?void 0:$.length))return;let Q=W.seekable.start(0),q=W.seekable.end(W.seekable.length-1);if(!Q&&!q)return;return[Number(Q.toFixed(3)),Number(q.toFixed(3))]},mediaEvents:["loadedmetadata","emptied","progress","seekablechange"]},mediaBuffered:{get(E){var $;let{media:W}=E,Q=($=W==null?void 0:W.buffered)!=null?$:[];return Array.from(Q).map((q,J)=>[Number(Q.start(J).toFixed(3)),Number(Q.end(J).toFixed(3))])},mediaEvents:["progress","emptied"]},mediaStreamType:{get(E){let{media:$,options:{defaultStreamType:W}={}}=E,Q=[t.LIVE,t.ON_DEMAND].includes(W)?W:void 0;if(!$)return Q;let{streamType:q}=$;if(v4.includes(q)){if(q===t.UNKNOWN)return Q;return q}let J=$.duration;if(J===1/0)return t.LIVE;else if(Number.isFinite(J))return t.ON_DEMAND;return Q},mediaEvents:["emptied","durationchange","loadedmetadata","streamtypechange"]},mediaTargetLiveWindow:{get(E){let{media:$}=E;if(!$)return Number.NaN;let{targetLiveWindow:W}=$,Q=kE.mediaStreamType.get(E);if((W==null||Number.isNaN(W))&&Q===t.LIVE)return 0;return W},mediaEvents:["emptied","durationchange","loadedmetadata","streamtypechange","targetlivewindowchange"]},mediaTimeIsLive:{get(E){let{media:$,options:{liveEdgeOffset:W=10}={}}=E;if(!$)return!1;if(typeof $.liveEdgeStart==="number"){if(Number.isNaN($.liveEdgeStart))return!1;return $.currentTime>=$.liveEdgeStart}if(kE.mediaStreamType.get(E)!==t.LIVE)return!1;let q=$.seekable;if(!q)return!0;if(!q.length)return!1;let J=q.end(q.length-1)-W;return $.currentTime>=J},mediaEvents:["playing","timeupdate","progress","waiting","emptied"]},mediaSubtitlesList:{get(E){return CE(E).map(({kind:$,label:W,language:Q})=>({kind:$,label:W,language:Q}))},mediaEvents:["loadstart"],textTracksEvents:["addtrack","removetrack"]},mediaSubtitlesShowing:{get(E){return AW(E).map(({kind:$,label:W,language:Q})=>({kind:$,label:W,language:Q}))},mediaEvents:["loadstart"],textTracksEvents:["addtrack","removetrack","change"],stateOwnersUpdateHandlers:[(E,$)=>{var W,Q;let{media:q,options:J}=$;if(!q)return;let D=(X)=>{var H;if(!J.defaultSubtitles)return;if(X&&![s.CAPTIONS,s.SUBTITLES].includes((H=X==null?void 0:X.track)==null?void 0:H.kind))return;Z$($,!0)};return q.addEventListener("loadstart",D),(W=q.textTracks)==null||W.addEventListener("addtrack",D),(Q=q.textTracks)==null||Q.addEventListener("removetrack",D),()=>{var X,H;q.removeEventListener("loadstart",D),(X=q.textTracks)==null||X.removeEventListener("addtrack",D),(H=q.textTracks)==null||H.removeEventListener("removetrack",D)}}]},mediaChaptersCues:{get(E){var $;let{media:W}=E;if(!W)return[];let[Q]=qE(W,{kind:s.CHAPTERS});return Array.from(($=Q==null?void 0:Q.cues)!=null?$:[]).map(({text:q,startTime:J,endTime:D})=>({text:o4(q),startTime:J,endTime:D}))},mediaEvents:["loadstart","loadedmetadata"],textTracksEvents:["addtrack","removetrack","change"],stateOwnersUpdateHandlers:[(E,$)=>{var W;let{media:Q}=$;if(!Q)return;let q=Q.querySelector('track[kind="chapters"][default][src]'),J=(W=Q.shadowRoot)==null?void 0:W.querySelector(':is(video,audio) > track[kind="chapters"][default][src]');return q==null||q.addEventListener("load",E),J==null||J.addEventListener("load",E),()=>{q==null||q.removeEventListener("load",E),J==null||J.removeEventListener("load",E)}}]},mediaIsPip:{get(E){var $,W;let{media:Q,documentElement:q}=E;if(!Q||!q)return!1;if(!q.pictureInPictureElement)return!1;if(q.pictureInPictureElement===Q)return!0;if(q.pictureInPictureElement instanceof HTMLMediaElement){if(!(($=Q.localName)==null?void 0:$.includes("-")))return!1;return R0(Q,q.pictureInPictureElement)}if(q.pictureInPictureElement.localName.includes("-")){let J=q.pictureInPictureElement.shadowRoot;while(J==null?void 0:J.pictureInPictureElement){if(J.pictureInPictureElement===Q)return!0;J=(W=J.pictureInPictureElement)==null?void 0:W.shadowRoot}}return!1},set(E,$){let{media:W}=$;if(!W)return;if(E){if(!o.pictureInPictureEnabled){console.warn("MediaChrome: Picture-in-picture is not enabled");return}if(!W.requestPictureInPicture){console.warn("MediaChrome: The current media does not support picture-in-picture");return}let Q=()=>{console.warn("MediaChrome: The media is not ready for picture-in-picture. It must have a readyState > 0.")};W.requestPictureInPicture().catch((q)=>{if(q.code===11){if(!W.src){console.warn("MediaChrome: The media is not ready for picture-in-picture. It must have a src set.");return}if(W.readyState===0&&W.preload==="none"){let J=()=>{W.removeEventListener("loadedmetadata",D),W.preload="none"},D=()=>{W.requestPictureInPicture().catch(Q),J()};W.addEventListener("loadedmetadata",D),W.preload="metadata",setTimeout(()=>{if(W.readyState===0)Q();J()},1000)}else throw q}else throw q})}else if(o.pictureInPictureElement)o.exitPictureInPicture()},mediaEvents:["enterpictureinpicture","leavepictureinpicture"]},mediaRenditionList:{get(E){var $;let{media:W}=E;return[...($=W==null?void 0:W.videoRenditions)!=null?$:[]].map((Q)=>({...Q}))},mediaEvents:["emptied","loadstart"],videoRenditionsEvents:["addrendition","removerendition"]},mediaRenditionSelected:{get(E){var $,W,Q;let{media:q}=E;return(Q=(W=q==null?void 0:q.videoRenditions)==null?void 0:W[($=q.videoRenditions)==null?void 0:$.selectedIndex])==null?void 0:Q.id},set(E,$){let{media:W}=$;if(!(W==null?void 0:W.videoRenditions)){console.warn("MediaController: Rendition selection not supported by this media.");return}let Q=E,q=Array.prototype.findIndex.call(W.videoRenditions,(J)=>J.id==Q);if(W.videoRenditions.selectedIndex!=q)W.videoRenditions.selectedIndex=q},mediaEvents:["emptied"],videoRenditionsEvents:["addrendition","removerendition","change"]},mediaAudioTrackList:{get(E){var $;let{media:W}=E;return[...($=W==null?void 0:W.audioTracks)!=null?$:[]]},mediaEvents:["emptied","loadstart"],audioTracksEvents:["addtrack","removetrack"]},mediaAudioTrackEnabled:{get(E){var $,W;let{media:Q}=E;return(W=[...($=Q==null?void 0:Q.audioTracks)!=null?$:[]].find((q)=>q.enabled))==null?void 0:W.id},set(E,$){let{media:W}=$;if(!(W==null?void 0:W.audioTracks)){console.warn("MediaChrome: Audio track selection not supported by this media.");return}let Q=E;for(let q of W.audioTracks)q.enabled=Q==q.id},mediaEvents:["emptied"],audioTracksEvents:["addtrack","removetrack","change"]},mediaIsFullscreen:{get(E){return cq(E)},set(E,$,W){var Q,q;if(!E)Tq($);else if(hq($),W.detail&&!((Q=$.media)==null?void 0:Q.inert))(q=$.media)==null||q.focus()},rootEvents:["fullscreenchange","webkitfullscreenchange"],mediaEvents:["webkitbeginfullscreen","webkitendfullscreen","webkitpresentationmodechanged"]},mediaIsCasting:{get(E){var $;let{media:W}=E;if(!(W==null?void 0:W.remote)||(($=W.remote)==null?void 0:$.state)==="disconnected")return!1;return W.remote.state==="connected"},set(E,$){var W,Q;let{media:q}=$;if(!q)return;if(E&&((W=q.remote)==null?void 0:W.state)!=="disconnected")return;if(!E&&((Q=q.remote)==null?void 0:Q.state)!=="connected")return;if(typeof q.remote.prompt!=="function"){console.warn("MediaChrome: Casting is not supported in this environment");return}q.remote.prompt().catch(()=>{})},remoteEvents:["connect","connecting","disconnect"]},mediaIsAirplaying:{get(){return!1},set(E,$){let{media:W}=$;if(!W)return;if(!(W.webkitShowPlaybackTargetPicker&&Y.WebKitPlaybackTargetAvailabilityEvent)){console.error("MediaChrome: received a request to select AirPlay but AirPlay is not supported in this environment");return}W.webkitShowPlaybackTargetPicker()},mediaEvents:["webkitcurrentplaybacktargetiswirelesschanged"]},mediaFullscreenUnavailable:{get(E){let{media:$}=E;if(!gq||!cW($))return a.UNSUPPORTED;return}},mediaPipUnavailable:{get(E){let{media:$}=E;if(!jq||!TW($))return a.UNSUPPORTED;else if($==null?void 0:$.disablePictureInPicture)return a.UNAVAILABLE;return}},mediaVolumeUnavailable:{get(E){let{media:$}=E;if(Y$===!1||($==null?void 0:$.volume)==null)return a.UNSUPPORTED;return},stateOwnersUpdateHandlers:[(E)=>{if(Y$==null)u4.then(($)=>E($?void 0:a.UNSUPPORTED))}]},mediaCastUnavailable:{get(E,{availability:$="not-available"}={}){var W;let{media:Q}=E;if(!Mq||!((W=Q==null?void 0:Q.remote)==null?void 0:W.state))return a.UNSUPPORTED;if($==null||$==="available")return;return a.UNAVAILABLE},stateOwnersUpdateHandlers:[(E,$)=>{var W;let{media:Q}=$;if(!Q)return;if(!(Q.disableRemotePlayback||Q.hasAttribute("disableremoteplayback")))(W=Q==null?void 0:Q.remote)==null||W.watchAvailability((J)=>{E({availability:J?"available":"not-available"})}).catch((J)=>{if(J.name==="NotSupportedError")E({availability:null});else E({availability:"not-available"})});return()=>{var J;(J=Q==null?void 0:Q.remote)==null||J.cancelWatchAvailability().catch(()=>{})}}]},mediaAirplayUnavailable:{get(E,$){if(!pq)return a.UNSUPPORTED;if(($==null?void 0:$.availability)==="not-available")return a.UNAVAILABLE;return},mediaEvents:["webkitplaybacktargetavailabilitychanged"],stateOwnersUpdateHandlers:[(E,$)=>{var W;let{media:Q}=$;if(!Q)return;if(!(Q.disableRemotePlayback||Q.hasAttribute("disableremoteplayback")))(W=Q==null?void 0:Q.remote)==null||W.watchAvailability((J)=>{E({availability:J?"available":"not-available"})}).catch((J)=>{if(J.name==="NotSupportedError")E({availability:null});else E({availability:"not-available"})});return()=>{var J;(J=Q==null?void 0:Q.remote)==null||J.cancelWatchAvailability().catch(()=>{})}}]},mediaRenditionUnavailable:{get(E){var $;let{media:W}=E;if(!(W==null?void 0:W.videoRenditions))return a.UNSUPPORTED;if(!(($=W.videoRenditions)==null?void 0:$.length))return a.UNAVAILABLE;return},mediaEvents:["emptied","loadstart"],videoRenditionsEvents:["addrendition","removerendition"]},mediaAudioTrackUnavailable:{get(E){var $,W;let{media:Q}=E;if(!(Q==null?void 0:Q.audioTracks))return a.UNSUPPORTED;if(((W=($=Q.audioTracks)==null?void 0:$.length)!=null?W:0)<=1)return a.UNAVAILABLE;return},mediaEvents:["emptied","loadstart"],audioTracksEvents:["addtrack","removetrack"]},mediaLang:{get(E){let{options:{mediaLang:$}={}}=E;return $!=null?$:"en"}}};var uq={[z.MEDIA_PREVIEW_REQUEST](E,$,{detail:W}){var Q,q,J;let{media:D}=$,X=W!=null?W:void 0,H=void 0,U=void 0;if(D&&X!=null){let[L]=qE(D,{kind:s.METADATA,label:"thumbnails"}),N=Array.prototype.find.call((Q=L==null?void 0:L.cues)!=null?Q:[],(S,V,c)=>{if(V===0)return S.endTime>X;if(V===c.length-1)return S.startTime<=X;return S.startTime<=X&&S.endTime>X});if(N){let S=!/'^(?:[a-z]+:)?\/\//i.test(N.text)?(q=D==null?void 0:D.querySelector('track[label="thumbnails"]'))==null?void 0:q.src:void 0,V=new URL(N.text,S);U=new URLSearchParams(V.hash).get("#xywh").split(",").map((O0)=>+O0),H=V.href}}let B=E.mediaDuration.get($),F=(J=E.mediaChaptersCues.get($).find((L,N,S)=>{if(N===S.length-1&&B===L.endTime)return L.startTime<=X&&L.endTime>=X;return L.startTime<=X&&L.endTime>X}))==null?void 0:J.text;if(W!=null&&F==null)F="";return{mediaPreviewTime:X,mediaPreviewImage:H,mediaPreviewCoords:U,mediaPreviewChapter:F}},[z.MEDIA_PAUSE_REQUEST](E,$){E.mediaPaused.set(!0,$)},[z.MEDIA_PLAY_REQUEST](E,$){var W,Q,q,J;let D="mediaPaused",X=!1,H=E.mediaStreamType.get($)===t.LIVE,U=!((W=$.options)==null?void 0:W.noAutoSeekToLive),B=E.mediaTargetLiveWindow.get($)>0;if(H&&U&&!B){let y=(Q=E.mediaSeekable.get($))==null?void 0:Q[1];if(y){let F=(J=(q=$.options)==null?void 0:q.seekToLiveOffset)!=null?J:0,L=y-F;E.mediaCurrentTime.set(L,$)}}E.mediaPaused.set(!1,$)},[z.MEDIA_PLAYBACK_RATE_REQUEST](E,$,{detail:W}){let q=W;E.mediaPlaybackRate.set(q,$)},[z.MEDIA_MUTE_REQUEST](E,$){E.mediaMuted.set(!0,$)},[z.MEDIA_UNMUTE_REQUEST](E,$){if(!E.mediaVolume.get($))E.mediaVolume.set(0.25,$);E.mediaMuted.set(!1,$)},[z.MEDIA_LOOP_REQUEST](E,$,{detail:W}){let q=!!W;return E.mediaLoop.set(q,$),{mediaLoop:q}},[z.MEDIA_VOLUME_REQUEST](E,$,{detail:W}){let q=W;if(q&&E.mediaMuted.get($))E.mediaMuted.set(!1,$);E.mediaVolume.set(q,$)},[z.MEDIA_SEEK_REQUEST](E,$,{detail:W}){let q=W;E.mediaCurrentTime.set(q,$)},[z.MEDIA_SEEK_TO_LIVE_REQUEST](E,$){var W,Q,q;let J="mediaCurrentTime",D=(W=E.mediaSeekable.get($))==null?void 0:W[1];if(Number.isNaN(Number(D)))return;let X=(q=(Q=$.options)==null?void 0:Q.seekToLiveOffset)!=null?q:0,H=D-X;E.mediaCurrentTime.set(H,$)},[z.MEDIA_SHOW_SUBTITLES_REQUEST](E,$,{detail:W}){var Q;let{options:q}=$,J=CE($),D=OW(W),X=(Q=D[0])==null?void 0:Q.language;if(X&&!q.noSubtitlesLangPref)Y.localStorage.setItem("media-chrome-pref-subtitles-lang",X);QE(c0.SHOWING,J,D)},[z.MEDIA_DISABLE_SUBTITLES_REQUEST](E,$,{detail:W}){let Q=CE($),q=W!=null?W:[];QE(c0.DISABLED,Q,q)},[z.MEDIA_TOGGLE_SUBTITLES_REQUEST](E,$,{detail:W}){Z$($,W)},[z.MEDIA_RENDITION_REQUEST](E,$,{detail:W}){let q=W;E.mediaRenditionSelected.set(q,$)},[z.MEDIA_AUDIO_TRACK_REQUEST](E,$,{detail:W}){let q=W;E.mediaAudioTrackEnabled.set(q,$)},[z.MEDIA_ENTER_PIP_REQUEST](E,$){if(E.mediaIsFullscreen.get($))E.mediaIsFullscreen.set(!1,$);E.mediaIsPip.set(!0,$)},[z.MEDIA_EXIT_PIP_REQUEST](E,$){E.mediaIsPip.set(!1,$)},[z.MEDIA_ENTER_FULLSCREEN_REQUEST](E,$,W){if(E.mediaIsPip.get($))E.mediaIsPip.set(!1,$);E.mediaIsFullscreen.set(!0,$,W)},[z.MEDIA_EXIT_FULLSCREEN_REQUEST](E,$){E.mediaIsFullscreen.set(!1,$)},[z.MEDIA_ENTER_CAST_REQUEST](E,$){if(E.mediaIsFullscreen.get($))E.mediaIsFullscreen.set(!1,$);E.mediaIsCasting.set(!0,$)},[z.MEDIA_EXIT_CAST_REQUEST](E,$){E.mediaIsCasting.set(!1,$)},[z.MEDIA_AIRPLAY_REQUEST](E,$){E.mediaIsAirplaying.set(!0,$)}};var bq=({media:E,fullscreenElement:$,documentElement:W,stateMediator:Q=kE,requestMap:q=uq,options:J={},monitorStateOwnersOnlyWithSubscriptions:D=!0})=>{let X=[],H={options:{...J}},U=Object.freeze({mediaPreviewTime:void 0,mediaPreviewImage:void 0,mediaPreviewCoords:void 0,mediaPreviewChapter:void 0}),B=(S)=>{if(S==null)return;if(J$(S,U))return;U=Object.freeze({...U,...S}),X.forEach((V)=>V(U))},y=()=>{let S=Object.entries(Q).reduce((V,[c,{get:O0}])=>{return V[c]=O0(H),V},{});B(S)},F={},L=void 0,N=async(S,V)=>{var c,O0,i0,fE,h0,T0,vE,a0,NQ,VQ,BQ,SQ,CQ,kQ,UQ,yQ;let o6=!!L;if(L={...H,...L!=null?L:{},...S},o6)return;await vq(...Object.values(S));let zE=X.length>0&&V===0&&D,IQ=H.media!==L.media,OQ=((c=H.media)==null?void 0:c.textTracks)!==((O0=L.media)==null?void 0:O0.textTracks),hQ=((i0=H.media)==null?void 0:i0.videoRenditions)!==((fE=L.media)==null?void 0:fE.videoRenditions),TQ=((h0=H.media)==null?void 0:h0.audioTracks)!==((T0=L.media)==null?void 0:T0.audioTracks),cQ=((vE=H.media)==null?void 0:vE.remote)!==((a0=L.media)==null?void 0:a0.remote),AQ=H.documentElement!==L.documentElement,wQ=!!H.media&&(IQ||zE),gQ=!!((NQ=H.media)==null?void 0:NQ.textTracks)&&(OQ||zE),jQ=!!((VQ=H.media)==null?void 0:VQ.videoRenditions)&&(hQ||zE),pQ=!!((BQ=H.media)==null?void 0:BQ.audioTracks)&&(TQ||zE),MQ=!!((SQ=H.media)==null?void 0:SQ.remote)&&(cQ||zE),vQ=!!H.documentElement&&(AQ||zE),JW=wQ||gQ||jQ||pQ||MQ||vQ,KE=X.length===0&&V===1&&D,uQ=!!L.media&&(IQ||KE),bQ=!!((CQ=L.media)==null?void 0:CQ.textTracks)&&(OQ||KE),oQ=!!((kQ=L.media)==null?void 0:kQ.videoRenditions)&&(hQ||KE),_Q=!!((UQ=L.media)==null?void 0:UQ.audioTracks)&&(TQ||KE),mQ=!!((yQ=L.media)==null?void 0:yQ.remote)&&(cQ||KE),nQ=!!L.documentElement&&(AQ||KE),dQ=uQ||bQ||oQ||_Q||mQ||nQ;if(!(JW||dQ)){Object.entries(L).forEach(([A,uE])=>{H[A]=uE}),y(),L=void 0;return}Object.entries(Q).forEach(([A,{get:uE,mediaEvents:_6=[],textTracksEvents:m6=[],videoRenditionsEvents:n6=[],audioTracksEvents:d6=[],remoteEvents:l6=[],rootEvents:s6=[],stateOwnersUpdateHandlers:r6=[]}])=>{if(!F[A])F[A]={};let $0=(p)=>{let b=uE(H,p);B({[A]:b})},n;n=F[A].mediaEvents,_6.forEach((p)=>{if(n&&wQ)H.media.removeEventListener(p,n),F[A].mediaEvents=void 0;if(uQ)L.media.addEventListener(p,$0),F[A].mediaEvents=$0}),n=F[A].textTracksEvents,m6.forEach((p)=>{var b,D0;if(n&&gQ)(b=H.media.textTracks)==null||b.removeEventListener(p,n),F[A].textTracksEvents=void 0;if(bQ)(D0=L.media.textTracks)==null||D0.addEventListener(p,$0),F[A].textTracksEvents=$0}),n=F[A].videoRenditionsEvents,n6.forEach((p)=>{var b,D0;if(n&&jQ)(b=H.media.videoRenditions)==null||b.removeEventListener(p,n),F[A].videoRenditionsEvents=void 0;if(oQ)(D0=L.media.videoRenditions)==null||D0.addEventListener(p,$0),F[A].videoRenditionsEvents=$0}),n=F[A].audioTracksEvents,d6.forEach((p)=>{var b,D0;if(n&&pQ)(b=H.media.audioTracks)==null||b.removeEventListener(p,n),F[A].audioTracksEvents=void 0;if(_Q)(D0=L.media.audioTracks)==null||D0.addEventListener(p,$0),F[A].audioTracksEvents=$0}),n=F[A].remoteEvents,l6.forEach((p)=>{var b,D0;if(n&&MQ)(b=H.media.remote)==null||b.removeEventListener(p,n),F[A].remoteEvents=void 0;if(mQ)(D0=L.media.remote)==null||D0.addEventListener(p,$0),F[A].remoteEvents=$0}),n=F[A].rootEvents,s6.forEach((p)=>{if(n&&vQ)H.documentElement.removeEventListener(p,n),F[A].rootEvents=void 0;if(nQ)L.documentElement.addEventListener(p,$0),F[A].rootEvents=$0});let j1=F[A].stateOwnersUpdateHandlers;if(j1&&JW)(Array.isArray(j1)?j1:[j1]).forEach((b)=>{if(typeof b==="function")b()});if(dQ){let p=r6.map((b)=>b($0,L)).filter((b)=>typeof b==="function");F[A].stateOwnersUpdateHandlers=p.length===1?p[0]:p}else if(JW)F[A].stateOwnersUpdateHandlers=void 0}),Object.entries(L).forEach(([A,uE])=>{H[A]=uE}),y(),L=void 0};return N({media:E,fullscreenElement:$,documentElement:W,options:J}),{dispatch(S){let{type:V,detail:c}=S;if(q[V]&&U.mediaErrorCode==null){B(q[V](Q,H,S));return}if(V==="mediaelementchangerequest")N({media:c});else if(V==="fullscreenelementchangerequest")N({fullscreenElement:c});else if(V==="documentelementchangerequest")N({documentElement:c});else if(V==="optionschangerequest")Object.entries(c!=null?c:{}).forEach(([O0,i0])=>{H.options[O0]=i0}),y()},getState(){return U},subscribe(S){return N({},X.length+1),X.push(S),S(U),()=>{let V=X.indexOf(S);if(V>=0)N({},X.length-1),X.splice(V,1)}}}};var MW=(E,$,W)=>{if(!$.has(E))throw TypeError("Cannot "+W)},R=(E,$,W)=>{return MW(E,$,"read from private field"),W?W.call(E):$.get(E)},W0=(E,$,W)=>{if($.has(E))throw TypeError("Cannot add the same private member more than once");$ instanceof WeakSet?$.add(E):$.set(E,W)},K0=(E,$,W,Q)=>{return MW(E,$,"write to private field"),Q?Q.call(E,W):$.set(E,W),W},o0=(E,$,W)=>{return MW(E,$,"access private method"),W},g0,$1,O,Q0,W1,P0,D$,Q1,X$,wW,JE,f$,gW,q1,z$,jW,sq,rq=["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Enter"," ","f","m","k","c","l","j",">","<","p"],oq=10,_q=0.025,mq=0.25,_4=0.25,m4=2,f={DEFAULT_SUBTITLES:"defaultsubtitles",DEFAULT_STREAM_TYPE:"defaultstreamtype",DEFAULT_DURATION:"defaultduration",FULLSCREEN_ELEMENT:"fullscreenelement",HOTKEYS:"hotkeys",KEYBOARD_BACKWARD_SEEK_OFFSET:"keyboardbackwardseekoffset",KEYBOARD_FORWARD_SEEK_OFFSET:"keyboardforwardseekoffset",KEYBOARD_DOWN_VOLUME_STEP:"keyboarddownvolumestep",KEYBOARD_UP_VOLUME_STEP:"keyboardupvolumestep",KEYS_USED:"keysused",LANG:"lang",LOOP:"loop",LIVE_EDGE_OFFSET:"liveedgeoffset",NO_AUTO_SEEK_TO_LIVE:"noautoseektolive",NO_DEFAULT_STORE:"nodefaultstore",NO_HOTKEYS:"nohotkeys",NO_MUTED_PREF:"nomutedpref",NO_SUBTITLES_LANG_PREF:"nosubtitleslangpref",NO_VOLUME_PREF:"novolumepref",SEEK_TO_LIVE_OFFSET:"seektoliveoffset"};class vW extends t0{constructor(){super();W0(this,X$),W0(this,f$),W0(this,q1),W0(this,jW),this.mediaStateReceivers=[],this.associatedElementSubscriptions=new Map,W0(this,g0,new tE(this,f.HOTKEYS)),W0(this,$1,void 0),W0(this,O,void 0),W0(this,Q0,null),W0(this,W1,void 0),W0(this,P0,void 0),W0(this,D$,($)=>{var W;(W=R(this,O))==null||W.dispatch($)}),W0(this,Q1,void 0),W0(this,JE,($)=>{let{key:W,shiftKey:Q}=$;if(!(Q&&(W==="/"||W==="?")||rq.includes(W))){this.removeEventListener("keyup",R(this,JE));return}this.keyboardShortcutHandler($)}),this.associateElement(this);let E={};K0(this,W1,($)=>{Object.entries($).forEach(([W,Q])=>{if(W in E&&E[W]===Q)return;this.propagateMediaState(W,Q);let q=W.toLowerCase(),J=new Y.CustomEvent(YW[q],{composed:!0,detail:Q});this.dispatchEvent(J)}),E=$})}static get observedAttributes(){return super.observedAttributes.concat(f.NO_HOTKEYS,f.HOTKEYS,f.DEFAULT_STREAM_TYPE,f.DEFAULT_SUBTITLES,f.DEFAULT_DURATION,f.NO_MUTED_PREF,f.NO_VOLUME_PREF,f.LANG,f.LOOP,f.LIVE_EDGE_OFFSET,f.SEEK_TO_LIVE_OFFSET,f.NO_AUTO_SEEK_TO_LIVE)}get mediaStore(){return R(this,O)}set mediaStore(E){var $,W;if(R(this,O))($=R(this,P0))==null||$.call(this),K0(this,P0,void 0);if(K0(this,O,E),!R(this,O)&&!this.hasAttribute(f.NO_DEFAULT_STORE)){o0(this,X$,wW).call(this);return}K0(this,P0,(W=R(this,O))==null?void 0:W.subscribe(R(this,W1)))}get fullscreenElement(){var E;return(E=R(this,$1))!=null?E:this}set fullscreenElement(E){var $;if(this.hasAttribute(f.FULLSCREEN_ELEMENT))this.removeAttribute(f.FULLSCREEN_ELEMENT);K0(this,$1,E),($=R(this,O))==null||$.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement})}get defaultSubtitles(){return x(this,f.DEFAULT_SUBTITLES)}set defaultSubtitles(E){P(this,f.DEFAULT_SUBTITLES,E)}get defaultStreamType(){return I(this,f.DEFAULT_STREAM_TYPE)}set defaultStreamType(E){k(this,f.DEFAULT_STREAM_TYPE,E)}get defaultDuration(){return h(this,f.DEFAULT_DURATION)}set defaultDuration(E){w(this,f.DEFAULT_DURATION,E)}get noHotkeys(){return x(this,f.NO_HOTKEYS)}set noHotkeys(E){P(this,f.NO_HOTKEYS,E)}get keysUsed(){return I(this,f.KEYS_USED)}set keysUsed(E){k(this,f.KEYS_USED,E)}get liveEdgeOffset(){return h(this,f.LIVE_EDGE_OFFSET)}set liveEdgeOffset(E){w(this,f.LIVE_EDGE_OFFSET,E)}get noAutoSeekToLive(){return x(this,f.NO_AUTO_SEEK_TO_LIVE)}set noAutoSeekToLive(E){P(this,f.NO_AUTO_SEEK_TO_LIVE,E)}get noVolumePref(){return x(this,f.NO_VOLUME_PREF)}set noVolumePref(E){P(this,f.NO_VOLUME_PREF,E)}get noMutedPref(){return x(this,f.NO_MUTED_PREF)}set noMutedPref(E){P(this,f.NO_MUTED_PREF,E)}get noSubtitlesLangPref(){return x(this,f.NO_SUBTITLES_LANG_PREF)}set noSubtitlesLangPref(E){P(this,f.NO_SUBTITLES_LANG_PREF,E)}get noDefaultStore(){return x(this,f.NO_DEFAULT_STORE)}set noDefaultStore(E){P(this,f.NO_DEFAULT_STORE,E)}get resolvedLang(){return $q()}attributeChangedCallback(E,$,W){var Q,q,J,D,X,H,U,B,y,F,L,N;if(super.attributeChangedCallback(E,$,W),E===f.NO_HOTKEYS){if(W!==$&&W===""){if(this.hasAttribute(f.HOTKEYS))console.warn("Media Chrome: Both `hotkeys` and `nohotkeys` have been set. All hotkeys will be disabled.");this.disableHotkeys()}else if(W!==$&&W===null)this.enableHotkeys();o0(this,q1,z$).call(this)}else if(E===f.HOTKEYS)R(this,g0).value=W,o0(this,q1,z$).call(this);else if(E===f.DEFAULT_SUBTITLES&&W!==$)(Q=R(this,O))==null||Q.dispatch({type:"optionschangerequest",detail:{defaultSubtitles:this.hasAttribute(f.DEFAULT_SUBTITLES)}});else if(E===f.DEFAULT_STREAM_TYPE)(J=R(this,O))==null||J.dispatch({type:"optionschangerequest",detail:{defaultStreamType:(q=this.getAttribute(f.DEFAULT_STREAM_TYPE))!=null?q:void 0}});else if(E===f.LIVE_EDGE_OFFSET&&W!==$)(D=R(this,O))==null||D.dispatch({type:"optionschangerequest",detail:{liveEdgeOffset:this.hasAttribute(f.LIVE_EDGE_OFFSET)?+this.getAttribute(f.LIVE_EDGE_OFFSET):void 0,seekToLiveOffset:this.hasAttribute(f.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(f.SEEK_TO_LIVE_OFFSET):this.hasAttribute(f.LIVE_EDGE_OFFSET)?+this.getAttribute(f.LIVE_EDGE_OFFSET):void 0}});else if(E===f.SEEK_TO_LIVE_OFFSET&&W!==$)(X=R(this,O))==null||X.dispatch({type:"optionschangerequest",detail:{seekToLiveOffset:this.hasAttribute(f.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(f.SEEK_TO_LIVE_OFFSET):this.hasAttribute(f.LIVE_EDGE_OFFSET)?+this.getAttribute(f.LIVE_EDGE_OFFSET):void 0}});else if(E===f.NO_AUTO_SEEK_TO_LIVE)(H=R(this,O))==null||H.dispatch({type:"optionschangerequest",detail:{noAutoSeekToLive:this.hasAttribute(f.NO_AUTO_SEEK_TO_LIVE)}});else if(E===f.FULLSCREEN_ELEMENT){let S=W?(U=this.getRootNode())==null?void 0:U.getElementById(W):void 0;K0(this,$1,S),(B=R(this,O))==null||B.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement})}else if(E===f.LANG&&W!==$)Eq(W),(y=R(this,O))==null||y.dispatch({type:"optionschangerequest",detail:{mediaLang:W}});else if(E===f.LOOP&&W!==$)(F=R(this,O))==null||F.dispatch({type:z.MEDIA_LOOP_REQUEST,detail:W!=null});else if(E===f.NO_VOLUME_PREF&&W!==$)(L=R(this,O))==null||L.dispatch({type:"optionschangerequest",detail:{noVolumePref:this.hasAttribute(f.NO_VOLUME_PREF)}});else if(E===f.NO_MUTED_PREF&&W!==$)(N=R(this,O))==null||N.dispatch({type:"optionschangerequest",detail:{noMutedPref:this.hasAttribute(f.NO_MUTED_PREF)}})}connectedCallback(){var E,$,W;if(this.associateElement(this),!R(this,O)&&!this.hasAttribute(f.NO_DEFAULT_STORE))o0(this,X$,wW).call(this);if((E=R(this,O))==null||E.dispatch({type:"documentelementchangerequest",detail:o}),($=R(this,O))==null||$.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement}),super.connectedCallback(),R(this,O)&&!R(this,P0))K0(this,P0,(W=R(this,O))==null?void 0:W.subscribe(R(this,W1)));if(R(this,Q1)!==void 0&&R(this,O)&&this.media)setTimeout(()=>{var Q,q,J;if((q=(Q=this.media)==null?void 0:Q.textTracks)==null?void 0:q.length)(J=R(this,O))==null||J.dispatch({type:z.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:R(this,Q1)})},0);this.hasAttribute(f.NO_HOTKEYS)?this.disableHotkeys():this.enableHotkeys()}disconnectedCallback(){var E,$,W,Q,q,J;if((E=super.disconnectedCallback)==null||E.call(this),this.disableHotkeys(),R(this,O)){let D=R(this,O).getState();K0(this,Q1,!!(($=D.mediaSubtitlesShowing)==null?void 0:$.length)),(W=R(this,O))==null||W.dispatch({type:"fullscreenelementchangerequest",detail:void 0}),(Q=R(this,O))==null||Q.dispatch({type:"documentelementchangerequest",detail:void 0}),(q=R(this,O))==null||q.dispatch({type:z.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:!1})}if(R(this,P0))(J=R(this,P0))==null||J.call(this),K0(this,P0,void 0);if(this.unassociateElement(this),R(this,Q0))R(this,Q0).remove(),K0(this,Q0,null)}mediaSetCallback(E){var $;if(super.mediaSetCallback(E),($=R(this,O))==null||$.dispatch({type:"mediaelementchangerequest",detail:E}),!E.hasAttribute("tabindex"))E.tabIndex=-1}mediaUnsetCallback(E){var $;super.mediaUnsetCallback(E),($=R(this,O))==null||$.dispatch({type:"mediaelementchangerequest",detail:void 0})}propagateMediaState(E,$){lq(this.mediaStateReceivers,E,$)}associateElement(E){if(!E)return;let{associatedElementSubscriptions:$}=this;if($.has(E))return;let W=this.registerMediaStateReceiver.bind(this),Q=this.unregisterMediaStateReceiver.bind(this),q=i4(E,W,Q);Object.values(z).forEach((J)=>{E.addEventListener(J,R(this,D$))}),$.set(E,q)}unassociateElement(E){if(!E)return;let{associatedElementSubscriptions:$}=this;if(!$.has(E))return;$.get(E)(),$.delete(E),Object.values(z).forEach((Q)=>{E.removeEventListener(Q,R(this,D$))})}registerMediaStateReceiver(E){if(!E)return;let $=this.mediaStateReceivers;if($.indexOf(E)>-1)return;if($.push(E),R(this,O))Object.entries(R(this,O).getState()).forEach(([Q,q])=>{lq([E],Q,q)})}unregisterMediaStateReceiver(E){let $=this.mediaStateReceivers,W=$.indexOf(E);if(W<0)return;$.splice(W,1)}enableHotkeys(){this.addEventListener("keydown",o0(this,f$,gW))}disableHotkeys(){this.removeEventListener("keydown",o0(this,f$,gW)),this.removeEventListener("keyup",R(this,JE))}get hotkeys(){return R(this,g0)}set hotkeys(E){k(this,f.HOTKEYS,E)}keyboardShortcutHandler(E){var $,W,Q,q,J,D,X,H,U;let B=E.target;if(((Q=(W=($=B.getAttribute(f.KEYS_USED))==null?void 0:$.split(" "))!=null?W:B==null?void 0:B.keysUsed)!=null?Q:[]).map((V)=>V==="Space"?" ":V).filter(Boolean).includes(E.key))return;let F,L,N;if(R(this,g0).contains(E$(E.key)))return;if(E.shiftKey&&(E.key==="/"||E.key==="?")&&R(this,g0).contains("noshift+/"))return;switch(E.key){case" ":case"k":F=R(this,O).getState().mediaPaused?z.MEDIA_PLAY_REQUEST:z.MEDIA_PAUSE_REQUEST,this.dispatchEvent(new Y.CustomEvent(F,{composed:!0,bubbles:!0}));break;case"m":F=this.mediaStore.getState().mediaVolumeLevel==="off"?z.MEDIA_UNMUTE_REQUEST:z.MEDIA_MUTE_REQUEST,this.dispatchEvent(new Y.CustomEvent(F,{composed:!0,bubbles:!0}));break;case"f":F=this.mediaStore.getState().mediaIsFullscreen?z.MEDIA_EXIT_FULLSCREEN_REQUEST:z.MEDIA_ENTER_FULLSCREEN_REQUEST,this.dispatchEvent(new Y.CustomEvent(F,{composed:!0,bubbles:!0}));break;case"c":this.dispatchEvent(new Y.CustomEvent(z.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}));break;case"ArrowLeft":case"j":{let V=this.hasAttribute(f.KEYBOARD_BACKWARD_SEEK_OFFSET)?+this.getAttribute(f.KEYBOARD_BACKWARD_SEEK_OFFSET):oq;L=Math.max(((q=this.mediaStore.getState().mediaCurrentTime)!=null?q:0)-V,0),N=new Y.CustomEvent(z.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:L}),this.dispatchEvent(N);break}case"ArrowRight":case"l":{let V=this.hasAttribute(f.KEYBOARD_FORWARD_SEEK_OFFSET)?+this.getAttribute(f.KEYBOARD_FORWARD_SEEK_OFFSET):oq;L=Math.max(((J=this.mediaStore.getState().mediaCurrentTime)!=null?J:0)+V,0),N=new Y.CustomEvent(z.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:L}),this.dispatchEvent(N);break}case"ArrowUp":{let V=this.hasAttribute(f.KEYBOARD_UP_VOLUME_STEP)?+this.getAttribute(f.KEYBOARD_UP_VOLUME_STEP):_q;L=Math.min(((D=this.mediaStore.getState().mediaVolume)!=null?D:1)+V,1),N=new Y.CustomEvent(z.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:L}),this.dispatchEvent(N);break}case"ArrowDown":{let V=this.hasAttribute(f.KEYBOARD_DOWN_VOLUME_STEP)?+this.getAttribute(f.KEYBOARD_DOWN_VOLUME_STEP):_q;L=Math.max(((X=this.mediaStore.getState().mediaVolume)!=null?X:1)-V,0),N=new Y.CustomEvent(z.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:L}),this.dispatchEvent(N);break}case"<":{let V=(H=this.mediaStore.getState().mediaPlaybackRate)!=null?H:1;L=Math.max(V-mq,_4).toFixed(2),N=new Y.CustomEvent(z.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:L}),this.dispatchEvent(N);break}case">":{let V=(U=this.mediaStore.getState().mediaPlaybackRate)!=null?U:1;L=Math.min(V+mq,m4).toFixed(2),N=new Y.CustomEvent(z.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:L}),this.dispatchEvent(N);break}case"/":case"?":{if(E.shiftKey)o0(this,jW,sq).call(this);break}case"p":{F=this.mediaStore.getState().mediaIsPip?z.MEDIA_EXIT_PIP_REQUEST:z.MEDIA_ENTER_PIP_REQUEST,N=new Y.CustomEvent(F,{composed:!0,bubbles:!0}),this.dispatchEvent(N);break}default:break}}}g0=new WeakMap;$1=new WeakMap;O=new WeakMap;Q0=new WeakMap;W1=new WeakMap;P0=new WeakMap;D$=new WeakMap;Q1=new WeakMap;X$=new WeakSet;wW=function(){var E;this.mediaStore=bq({media:this.media,fullscreenElement:this.fullscreenElement,options:{defaultSubtitles:this.hasAttribute(f.DEFAULT_SUBTITLES),defaultDuration:this.hasAttribute(f.DEFAULT_DURATION)?+this.getAttribute(f.DEFAULT_DURATION):void 0,defaultStreamType:(E=this.getAttribute(f.DEFAULT_STREAM_TYPE))!=null?E:void 0,liveEdgeOffset:this.hasAttribute(f.LIVE_EDGE_OFFSET)?+this.getAttribute(f.LIVE_EDGE_OFFSET):void 0,seekToLiveOffset:this.hasAttribute(f.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(f.SEEK_TO_LIVE_OFFSET):this.hasAttribute(f.LIVE_EDGE_OFFSET)?+this.getAttribute(f.LIVE_EDGE_OFFSET):void 0,noAutoSeekToLive:this.hasAttribute(f.NO_AUTO_SEEK_TO_LIVE),noVolumePref:this.hasAttribute(f.NO_VOLUME_PREF),noMutedPref:this.hasAttribute(f.NO_MUTED_PREF),noSubtitlesLangPref:this.hasAttribute(f.NO_SUBTITLES_LANG_PREF)}})};JE=new WeakMap;f$=new WeakSet;gW=function(E){var $;let{metaKey:W,altKey:Q,ctrlKey:q,key:J,shiftKey:D}=E,X=D&&(J==="/"||J==="?");if(X&&(($=R(this,Q0))==null?void 0:$.open)){this.removeEventListener("keyup",R(this,JE));return}if(W||Q||q||!X&&!rq.includes(J)){this.removeEventListener("keyup",R(this,JE));return}let H=E.target,U=H instanceof HTMLElement&&(H.tagName.toLowerCase()==="media-volume-range"||H.tagName.toLowerCase()==="media-time-range");if([" ","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(J)&&!R(this,g0).contains(E$(J))&&!U)E.preventDefault();this.addEventListener("keyup",R(this,JE),{once:!0})};q1=new WeakSet;z$=function(){if(!R(this,Q0))return;if(R(this,Q0).hotkeys=R(this,g0).value||void 0,this.noHotkeys||R(this,g0).contains("noshift+/"))R(this,Q0).open=!1};jW=new WeakSet;sq=function(){if(!R(this,Q0))K0(this,Q0,o.createElement("media-keyboard-shortcuts-dialog")),o0(this,q1,z$).call(this),this.appendChild(R(this,Q0));R(this,Q0).open=!0};var n4=Object.values(Z),d4=Object.values(p1),iq=(E)=>{var $,W,Q,q;let{observedAttributes:J}=E.constructor;if(!J&&(($=E.nodeName)==null?void 0:$.includes("-")))Y.customElements.upgrade(E),{observedAttributes:J}=E.constructor;let D=(q=(Q=(W=E==null?void 0:E.getAttribute)==null?void 0:W.call(E,C.MEDIA_CHROME_ATTRIBUTES))==null?void 0:Q.split)==null?void 0:q.call(Q,/\s+/);if(!Array.isArray(J||D))return[];return(J||D).filter((X)=>n4.includes(X))},l4=(E)=>{var $,W;if((($=E.nodeName)==null?void 0:$.includes("-"))&&!!Y.customElements.get((W=E.nodeName)==null?void 0:W.toLowerCase())&&!(E instanceof Y.customElements.get(E.nodeName.toLowerCase())))Y.customElements.upgrade(E);return d4.some((Q)=>(Q in E))},pW=(E)=>{return l4(E)||!!iq(E).length},nq=(E)=>{var $;return($=E==null?void 0:E.join)==null?void 0:$.call(E,":")},dq={[Z.MEDIA_SUBTITLES_LIST]:eE,[Z.MEDIA_SUBTITLES_SHOWING]:eE,[Z.MEDIA_SEEKABLE]:nq,[Z.MEDIA_BUFFERED]:(E)=>E==null?void 0:E.map(nq).join(" "),[Z.MEDIA_PREVIEW_COORDS]:(E)=>E==null?void 0:E.join(" "),[Z.MEDIA_RENDITION_LIST]:iQ,[Z.MEDIA_AUDIO_TRACK_LIST]:aQ},s4=async(E,$,W)=>{var Q,q;if(!E.isConnected)await M1(0);if(typeof W==="boolean"||W==null)return P(E,$,W);if(typeof W==="number")return w(E,$,W);if(typeof W==="string")return k(E,$,W);if(Array.isArray(W)&&!W.length)return E.removeAttribute($);let J=(q=(Q=dq[$])==null?void 0:Q.call(dq,W))!=null?q:W;return E.setAttribute($,J)},r4=(E)=>{var $;return!!(($=E.closest)==null?void 0:$.call(E,'*[slot="media"]'))},ZE=(E,$)=>{if(r4(E))return;let W=(q,J)=>{var D,X;if(pW(q))J(q);let{children:H=[]}=q!=null?q:{},U=(X=(D=q==null?void 0:q.shadowRoot)==null?void 0:D.children)!=null?X:[];[...H,...U].forEach((y)=>ZE(y,J))},Q=E==null?void 0:E.nodeName.toLowerCase();if(Q.includes("-")&&!pW(E)){Y.customElements.whenDefined(Q).then(()=>{W(E,$)});return}W(E,$)},lq=(E,$,W)=>{E.forEach((Q)=>{if($ in Q){Q[$]=W;return}let q=iq(Q),J=$.toLowerCase();if(!q.includes(J))return;s4(Q,J,W)})},i4=(E,$,W)=>{ZE(E,$);let Q=(B)=>{var y;let F=(y=B==null?void 0:B.composedPath()[0])!=null?y:B.target;$(F)},q=(B)=>{var y;let F=(y=B==null?void 0:B.composedPath()[0])!=null?y:B.target;W(F)};E.addEventListener(z.REGISTER_MEDIA_STATE_RECEIVER,Q),E.addEventListener(z.UNREGISTER_MEDIA_STATE_RECEIVER,q);let J=(B)=>{B.forEach((y)=>{let{addedNodes:F=[],removedNodes:L=[],type:N,target:S,attributeName:V}=y;if(N==="childList")Array.prototype.forEach.call(F,(c)=>ZE(c,$)),Array.prototype.forEach.call(L,(c)=>ZE(c,W));else if(N==="attributes"&&V===C.MEDIA_CHROME_ATTRIBUTES)if(pW(S))$(S);else W(S)})},D=[],X=(B)=>{let y=B.target;if(y.name==="media")return;D.forEach((F)=>ZE(F,W)),D=[...y.assignedElements({flatten:!0})],D.forEach((F)=>ZE(F,$))};E.addEventListener("slotchange",X);let H=new MutationObserver(J);return H.observe(E,{childList:!0,attributes:!0,subtree:!0}),()=>{ZE(E,W),E.removeEventListener("slotchange",X),H.disconnect(),E.removeEventListener(z.REGISTER_MEDIA_STATE_RECEIVER,Q),E.removeEventListener(z.UNREGISTER_MEDIA_STATE_RECEIVER,q)}};if(!Y.customElements.get("media-controller"))Y.customElements.define("media-controller",vW);var a4=vW;var UE={PLACEMENT:"placement",BOUNDS:"bounds"};function t4(E){return`
    <style>
      :host {
        --_tooltip-background-color: var(--media-tooltip-background-color, var(--media-secondary-color, rgba(20, 20, 30, .7)));
        --_tooltip-background: var(--media-tooltip-background, var(--_tooltip-background-color));
        --_tooltip-arrow-half-width: calc(var(--media-tooltip-arrow-width, 12px) / 2);
        --_tooltip-arrow-height: var(--media-tooltip-arrow-height, 5px);
        --_tooltip-arrow-background: var(--media-tooltip-arrow-color, var(--_tooltip-background-color));
        position: relative;
        pointer-events: none;
        display: var(--media-tooltip-display, inline-flex);
        justify-content: center;
        align-items: center;
        box-sizing: border-box;
        z-index: var(--media-tooltip-z-index, 1);
        background: var(--_tooltip-background);
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        font: var(--media-font,
          var(--media-font-weight, 400)
          var(--media-font-size, 13px) /
          var(--media-text-content-height, var(--media-control-height, 18px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        padding: var(--media-tooltip-padding, .35em .7em);
        border: var(--media-tooltip-border, none);
        border-radius: var(--media-tooltip-border-radius, 5px);
        filter: var(--media-tooltip-filter, drop-shadow(0 0 4px rgba(0, 0, 0, .2)));
        white-space: var(--media-tooltip-white-space, nowrap);
      }

      :host([hidden]) {
        display: none;
      }

      img, svg {
        display: inline-block;
      }

      #arrow {
        position: absolute;
        width: 0px;
        height: 0px;
        border-style: solid;
        display: var(--media-tooltip-arrow-display, block);
      }

      :host(:not([placement])),
      :host([placement="top"]) {
        position: absolute;
        bottom: calc(100% + var(--media-tooltip-distance, 12px));
        left: 50%;
        transform: translate(calc(-50% - var(--media-tooltip-offset-x, 0px)), 0);
      }
      :host(:not([placement])) #arrow,
      :host([placement="top"]) #arrow {
        top: 100%;
        left: 50%;
        border-width: var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width) 0 var(--_tooltip-arrow-half-width);
        border-color: var(--_tooltip-arrow-background) transparent transparent transparent;
        transform: translate(calc(-50% + var(--media-tooltip-offset-x, 0px)), 0);
      }

      :host([placement="right"]) {
        position: absolute;
        left: calc(100% + var(--media-tooltip-distance, 12px));
        top: 50%;
        transform: translate(0, -50%);
      }
      :host([placement="right"]) #arrow {
        top: 50%;
        right: 100%;
        border-width: var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width) 0;
        border-color: transparent var(--_tooltip-arrow-background) transparent transparent;
        transform: translate(0, -50%);
      }

      :host([placement="bottom"]) {
        position: absolute;
        top: calc(100% + var(--media-tooltip-distance, 12px));
        left: 50%;
        transform: translate(calc(-50% - var(--media-tooltip-offset-x, 0px)), 0);
      }
      :host([placement="bottom"]) #arrow {
        bottom: 100%;
        left: 50%;
        border-width: 0 var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width);
        border-color: transparent transparent var(--_tooltip-arrow-background) transparent;
        transform: translate(calc(-50% + var(--media-tooltip-offset-x, 0px)), 0);
      }

      :host([placement="left"]) {
        position: absolute;
        right: calc(100% + var(--media-tooltip-distance, 12px));
        top: 50%;
        transform: translate(0, -50%);
      }
      :host([placement="left"]) #arrow {
        top: 50%;
        left: 100%;
        border-width: var(--_tooltip-arrow-half-width) 0 var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height);
        border-color: transparent transparent transparent var(--_tooltip-arrow-background);
        transform: translate(0, -50%);
      }
      
      :host([placement="none"]) #arrow {
        display: none;
      }
    </style>
    <slot></slot>
    <div id="arrow"></div>
  `}class Z1 extends Y.HTMLElement{constructor(){super();if(this.updateXOffset=()=>{var E;if(!m1(this,{checkOpacity:!1,checkVisibilityCSS:!1}))return;let $=this.placement;if($==="left"||$==="right"){this.style.removeProperty("--media-tooltip-offset-x");return}let W=getComputedStyle(this),Q=(E=M0(this,"#"+this.bounds))!=null?E:Kq(this);if(!Q)return;let{x:q,width:J}=Q.getBoundingClientRect(),{x:D,width:X}=this.getBoundingClientRect(),H=D+X,U=q+J,B=W.getPropertyValue("--media-tooltip-offset-x"),y=B?parseFloat(B.replace("px","")):0,F=W.getPropertyValue("--media-tooltip-container-margin"),L=F?parseFloat(F.replace("px","")):0,N=D-q+y-L,S=H-U+y+L;if(N<0){this.style.setProperty("--media-tooltip-offset-x",`${N}px`);return}if(S>0){this.style.setProperty("--media-tooltip-offset-x",`${S}px`);return}this.style.removeProperty("--media-tooltip-offset-x")},!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let E=v(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(E)}if(this.arrowEl=this.shadowRoot.querySelector("#arrow"),Object.prototype.hasOwnProperty.call(this,"placement")){let E=this.placement;delete this.placement,this.placement=E}}static get observedAttributes(){return[UE.PLACEMENT,UE.BOUNDS]}get placement(){return I(this,UE.PLACEMENT)}set placement(E){k(this,UE.PLACEMENT,E)}get bounds(){return I(this,UE.BOUNDS)}set bounds(E){k(this,UE.BOUNDS,E)}}Z1.shadowRootOptions={mode:"open"};Z1.getTemplateHTML=t4;if(!Y.customElements.get("media-tooltip"))Y.customElements.define("media-tooltip",Z1);var K$=Z1;var oW=(E,$,W)=>{if(!$.has(E))throw TypeError("Cannot "+W)},_=(E,$,W)=>{return oW(E,$,"read from private field"),W?W.call(E):$.get(E)},YE=(E,$,W)=>{if($.has(E))throw TypeError("Cannot add the same private member more than once");$ instanceof WeakSet?$.add(E):$.set(E,W)},H$=(E,$,W,Q)=>{return oW(E,$,"write to private field"),Q?Q.call(E,W):$.set(E,W),W},aq=(E,$,W)=>{return oW(E,$,"access private method"),W},G0,IE,uW,tq,m0,yE,L$,bW,eq,_0={TOOLTIP_PLACEMENT:"tooltipplacement",DISABLED:"disabled",NO_TOOLTIP:"notooltip"};function e4(E,$={}){return`
    <style>
      :host {
        position: relative;
        font: var(--media-font,
          var(--media-font-weight, bold)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        padding: var(--media-button-padding, var(--media-control-padding, 10px));
        justify-content: var(--media-button-justify-content, center);
        display: inline-flex;
        align-items: center;
        vertical-align: middle;
        box-sizing: border-box;
        transition: background .15s linear;
        pointer-events: auto;
        cursor: var(--media-cursor, pointer);
        -webkit-tap-highlight-color: transparent;
      }

      
      :host(:focus-visible) {
        box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        outline: 0;
      }
      
      :host(:where(:focus)) {
        box-shadow: none;
        outline: 0;
      }

      :host(:hover) {
        background: var(--media-control-hover-background, rgba(50 50 70 / .7));
      }

      slot[name="icon"] {
        display: inline-flex;
        align-items: center;
      }

      svg, img, ::slotted(svg), ::slotted(img) {
        width: var(--media-button-icon-width);
        height: var(--media-button-icon-height, var(--media-control-height, 24px));
        transform: var(--media-button-icon-transform);
        transition: var(--media-button-icon-transition);
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        vertical-align: middle;
        max-width: 100%;
        max-height: 100%;
        min-width: 100%;
      }

      media-tooltip {
        
        max-width: 0;
        overflow-x: clip;
        opacity: 0;
        transition: opacity .3s, max-width 0s 9s;
      }

      :host(:hover) media-tooltip,
      :host(:focus-visible) media-tooltip {
        max-width: 100vw;
        opacity: 1;
        transition: opacity .3s;
      }

      :host([notooltip]) slot[name="tooltip"] {
        display: none;
      }
    </style>

    ${this.getSlotTemplateHTML(E,$)}

    <slot name="tooltip">
      <media-tooltip part="tooltip" aria-hidden="true">
        <template shadowrootmode="${K$.shadowRootOptions.mode}">
          ${K$.getTemplateHTML({})}
        </template>
        <slot name="tooltip-content">
          ${this.getTooltipContentHTML(E)}
        </slot>
      </media-tooltip>
    </slot>
  `}function E5(E,$){return`
    <slot></slot>
  `}function $5(){return""}class T extends Y.HTMLElement{constructor(){super();if(YE(this,uW),YE(this,bW),YE(this,G0,void 0),this.preventClick=!1,this.tooltipEl=null,YE(this,IE,(E)=>{if(!this.preventClick)this.handleClick(E);setTimeout(_(this,m0),0)}),YE(this,m0,()=>{var E,$;($=(E=this.tooltipEl)==null?void 0:E.updateXOffset)==null||$.call(E)}),YE(this,yE,(E)=>{let{key:$}=E;if(!this.keysUsed.includes($)){this.removeEventListener("keyup",_(this,yE));return}if(!this.preventClick)this.handleClick(E)}),YE(this,L$,(E)=>{let{metaKey:$,altKey:W,key:Q}=E;if($||W||!this.keysUsed.includes(Q)){this.removeEventListener("keyup",_(this,yE));return}this.addEventListener("keyup",_(this,yE),{once:!0})}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let E=v(this.attributes),$=this.constructor.getTemplateHTML(E);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe($):this.shadowRoot.innerHTML=$}this.tooltipEl=this.shadowRoot.querySelector("media-tooltip")}static get observedAttributes(){return["disabled",_0.TOOLTIP_PLACEMENT,C.MEDIA_CONTROLLER,Z.MEDIA_LANG]}enable(){this.addEventListener("click",_(this,IE)),this.addEventListener("keydown",_(this,L$)),this.tabIndex=0}disable(){this.removeEventListener("click",_(this,IE)),this.removeEventListener("keydown",_(this,L$)),this.removeEventListener("keyup",_(this,yE)),this.tabIndex=-1}attributeChangedCallback(E,$,W){var Q,q,J,D,X;if(E===C.MEDIA_CONTROLLER){if($)(q=(Q=_(this,G0))==null?void 0:Q.unassociateElement)==null||q.call(Q,this),H$(this,G0,null);if(W&&this.isConnected)H$(this,G0,(J=this.getRootNode())==null?void 0:J.getElementById(W)),(X=(D=_(this,G0))==null?void 0:D.associateElement)==null||X.call(D,this)}else if(E==="disabled"&&W!==$)if(W==null)this.enable();else this.disable();else if(E===_0.TOOLTIP_PLACEMENT&&this.tooltipEl&&W!==$)this.tooltipEl.placement=W;else if(E===Z.MEDIA_LANG)this.shadowRoot.querySelector('slot[name="tooltip-content"]').innerHTML=this.constructor.getTooltipContentHTML();if(aq(this,uW,tq).call(this))_(this,m0).call(this)}connectedCallback(){var E,$,W;let{style:Q}=g(this.shadowRoot,":host");if(Q.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),!this.hasAttribute("disabled"))this.enable();else this.disable();this.setAttribute("role","button");let q=this.getAttribute(C.MEDIA_CONTROLLER);if(q)H$(this,G0,(E=this.getRootNode())==null?void 0:E.getElementById(q)),(W=($=_(this,G0))==null?void 0:$.associateElement)==null||W.call($,this);Y.customElements.whenDefined("media-tooltip").then(()=>aq(this,bW,eq).call(this))}disconnectedCallback(){var E,$;this.disable(),($=(E=_(this,G0))==null?void 0:E.unassociateElement)==null||$.call(E,this),H$(this,G0,null),this.removeEventListener("mouseenter",_(this,m0)),this.removeEventListener("focus",_(this,m0)),this.removeEventListener("click",_(this,IE))}get keysUsed(){return["Enter"," "]}get tooltipPlacement(){return I(this,_0.TOOLTIP_PLACEMENT)}set tooltipPlacement(E){k(this,_0.TOOLTIP_PLACEMENT,E)}get mediaController(){return I(this,C.MEDIA_CONTROLLER)}set mediaController(E){k(this,C.MEDIA_CONTROLLER,E)}get disabled(){return x(this,_0.DISABLED)}set disabled(E){P(this,_0.DISABLED,E)}get noTooltip(){return x(this,_0.NO_TOOLTIP)}set noTooltip(E){P(this,_0.NO_TOOLTIP,E)}handleClick(E){}}G0=new WeakMap;IE=new WeakMap;uW=new WeakSet;tq=function(){try{return this.matches(":hover, :focus-visible")}catch{return this.matches(":hover, :focus")}};m0=new WeakMap;yE=new WeakMap;L$=new WeakMap;bW=new WeakSet;eq=function(){this.addEventListener("mouseenter",_(this,m0)),this.addEventListener("focus",_(this,m0)),this.addEventListener("click",_(this,IE));let E=this.tooltipPlacement;if(E&&this.tooltipEl)this.tooltipEl.placement=E};T.shadowRootOptions={mode:"open"};T.getTemplateHTML=e4;T.getSlotTemplateHTML=E5;T.getTooltipContentHTML=$5;if(!Y.customElements.get("media-chrome-button"))Y.customElements.define("media-chrome-button",T);var W5=T;var E6=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.13 3H3.87a.87.87 0 0 0-.87.87v13.26a.87.87 0 0 0 .87.87h3.4L9 16H5V5h16v11h-4l1.72 2h3.4a.87.87 0 0 0 .87-.87V3.87a.87.87 0 0 0-.86-.87Zm-8.75 11.44a.5.5 0 0 0-.76 0l-4.91 5.73a.5.5 0 0 0 .38.83h9.82a.501.501 0 0 0 .38-.83l-4.91-5.73Z"/>
</svg>
`;function Q5(E){return`
    <style>
      :host([${Z.MEDIA_IS_AIRPLAYING}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${Z.MEDIA_IS_AIRPLAYING}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${Z.MEDIA_IS_AIRPLAYING}]) slot[name=tooltip-enter],
      :host(:not([${Z.MEDIA_IS_AIRPLAYING}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${E6}</slot>
      <slot name="exit">${E6}</slot>
    </slot>
  `}function q5(){return`
    <slot name="tooltip-enter">${K("start airplay")}</slot>
    <slot name="tooltip-exit">${K("stop airplay")}</slot>
  `}var $6=(E)=>{let $=E.mediaIsAirplaying?K("stop airplay"):K("start airplay");E.setAttribute("aria-label",$)};class J1 extends T{static get observedAttributes(){return[...super.observedAttributes,Z.MEDIA_IS_AIRPLAYING,Z.MEDIA_AIRPLAY_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),$6(this)}attributeChangedCallback(E,$,W){if(super.attributeChangedCallback(E,$,W),E===Z.MEDIA_IS_AIRPLAYING)$6(this)}get mediaIsAirplaying(){return x(this,Z.MEDIA_IS_AIRPLAYING)}set mediaIsAirplaying(E){P(this,Z.MEDIA_IS_AIRPLAYING,E)}get mediaAirplayUnavailable(){return I(this,Z.MEDIA_AIRPLAY_UNAVAILABLE)}set mediaAirplayUnavailable(E){k(this,Z.MEDIA_AIRPLAY_UNAVAILABLE,E)}handleClick(){let E=new Y.CustomEvent(z.MEDIA_AIRPLAY_REQUEST,{composed:!0,bubbles:!0});this.dispatchEvent(E)}}J1.getSlotTemplateHTML=Q5;J1.getTooltipContentHTML=q5;if(!Y.customElements.get("media-airplay-button"))Y.customElements.define("media-airplay-button",J1);var Z5=J1;var J5=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.83 5.68a2.58 2.58 0 0 0-2.3-2.5c-3.62-.24-11.44-.24-15.06 0a2.58 2.58 0 0 0-2.3 2.5c-.23 4.21-.23 8.43 0 12.64a2.58 2.58 0 0 0 2.3 2.5c3.62.24 11.44.24 15.06 0a2.58 2.58 0 0 0 2.3-2.5c.23-4.21.23-8.43 0-12.64Zm-11.39 9.45a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.92 3.92 0 0 1 .92-2.77 3.18 3.18 0 0 1 2.43-1 2.94 2.94 0 0 1 2.13.78c.364.359.62.813.74 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.17 1.61 1.61 0 0 0-1.29.58 2.79 2.79 0 0 0-.5 1.89 3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.48 1.48 0 0 0 1-.37 2.1 2.1 0 0 0 .59-1.14l1.4.44a3.23 3.23 0 0 1-1.07 1.69Zm7.22 0a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.88 3.88 0 0 1 .93-2.77 3.14 3.14 0 0 1 2.42-1 3 3 0 0 1 2.16.82 2.8 2.8 0 0 1 .73 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.21 1.61 1.61 0 0 0-1.29.58A2.79 2.79 0 0 0 15 12a3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.44 1.44 0 0 0 1-.37 2.1 2.1 0 0 0 .6-1.15l1.4.44a3.17 3.17 0 0 1-1.1 1.7Z"/>
</svg>`,Y5=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M17.73 14.09a1.4 1.4 0 0 1-1 .37 1.579 1.579 0 0 1-1.27-.58A3 3 0 0 1 15 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34A2.89 2.89 0 0 0 19 9.07a3 3 0 0 0-2.14-.78 3.14 3.14 0 0 0-2.42 1 3.91 3.91 0 0 0-.93 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.17 3.17 0 0 0 1.07-1.74l-1.4-.45c-.083.43-.3.822-.62 1.12Zm-7.22 0a1.43 1.43 0 0 1-1 .37 1.58 1.58 0 0 1-1.27-.58A3 3 0 0 1 7.76 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34a2.81 2.81 0 0 0-.74-1.32 2.94 2.94 0 0 0-2.13-.78 3.18 3.18 0 0 0-2.43 1 4 4 0 0 0-.92 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.23 3.23 0 0 0 1.07-1.74l-1.4-.45a2.06 2.06 0 0 1-.6 1.07Zm12.32-8.41a2.59 2.59 0 0 0-2.3-2.51C18.72 3.05 15.86 3 13 3c-2.86 0-5.72.05-7.53.17a2.59 2.59 0 0 0-2.3 2.51c-.23 4.207-.23 8.423 0 12.63a2.57 2.57 0 0 0 2.3 2.5c1.81.13 4.67.19 7.53.19 2.86 0 5.72-.06 7.53-.19a2.57 2.57 0 0 0 2.3-2.5c.23-4.207.23-8.423 0-12.63Zm-1.49 12.53a1.11 1.11 0 0 1-.91 1.11c-1.67.11-4.45.18-7.43.18-2.98 0-5.76-.07-7.43-.18a1.11 1.11 0 0 1-.91-1.11c-.21-4.14-.21-8.29 0-12.43a1.11 1.11 0 0 1 .91-1.11C7.24 4.56 10 4.49 13 4.49s5.76.07 7.43.18a1.11 1.11 0 0 1 .91 1.11c.21 4.14.21 8.29 0 12.43Z"/>
</svg>`;function D5(E){return`
    <style>
      :host([aria-checked="true"]) slot[name=off] {
        display: none !important;
      }

      
      :host(:not([aria-checked="true"])) slot[name=on] {
        display: none !important;
      }

      :host([aria-checked="true"]) slot[name=tooltip-enable],
      :host(:not([aria-checked="true"])) slot[name=tooltip-disable] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="on">${J5}</slot>
      <slot name="off">${Y5}</slot>
    </slot>
  `}function X5(){return`
    <slot name="tooltip-enable">${K("Enable captions")}</slot>
    <slot name="tooltip-disable">${K("Disable captions")}</slot>
  `}var W6=(E)=>{E.setAttribute("aria-checked",Iq(E).toString())};class Y1 extends T{static get observedAttributes(){return[...super.observedAttributes,Z.MEDIA_SUBTITLES_LIST,Z.MEDIA_SUBTITLES_SHOWING]}connectedCallback(){super.connectedCallback(),this.setAttribute("role","switch"),this.setAttribute("aria-label",K("closed captions")),W6(this)}attributeChangedCallback(E,$,W){if(super.attributeChangedCallback(E,$,W),E===Z.MEDIA_SUBTITLES_SHOWING)W6(this)}get mediaSubtitlesList(){return Q6(this,Z.MEDIA_SUBTITLES_LIST)}set mediaSubtitlesList(E){q6(this,Z.MEDIA_SUBTITLES_LIST,E)}get mediaSubtitlesShowing(){return Q6(this,Z.MEDIA_SUBTITLES_SHOWING)}set mediaSubtitlesShowing(E){q6(this,Z.MEDIA_SUBTITLES_SHOWING,E)}handleClick(){this.dispatchEvent(new Y.CustomEvent(z.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}))}}Y1.getSlotTemplateHTML=D5;Y1.getTooltipContentHTML=X5;var Q6=(E,$)=>{let W=E.getAttribute($);return W?IW(W):[]},q6=(E,$,W)=>{if(!(W==null?void 0:W.length)){E.removeAttribute($);return}let Q=eE(W);if(E.getAttribute($)===Q)return;E.setAttribute($,Q)};if(!Y.customElements.get("media-captions-button"))Y.customElements.define("media-captions-button",Y1);var f5=Y1;var z5='<svg aria-hidden="true" viewBox="0 0 24 24"><g><path class="cast_caf_icon_arch0" d="M1,18 L1,21 L4,21 C4,19.3 2.66,18 1,18 L1,18 Z"/><path class="cast_caf_icon_arch1" d="M1,14 L1,16 C3.76,16 6,18.2 6,21 L8,21 C8,17.13 4.87,14 1,14 L1,14 Z"/><path class="cast_caf_icon_arch2" d="M1,10 L1,12 C5.97,12 10,16.0 10,21 L12,21 C12,14.92 7.07,10 1,10 L1,10 Z"/><path class="cast_caf_icon_box" d="M21,3 L3,3 C1.9,3 1,3.9 1,5 L1,8 L3,8 L3,5 L21,5 L21,19 L14,19 L14,21 L21,21 C22.1,21 23,20.1 23,19 L23,5 C23,3.9 22.1,3 21,3 L21,3 Z"/></g></svg>',K5='<svg aria-hidden="true" viewBox="0 0 24 24"><g><path class="cast_caf_icon_arch0" d="M1,18 L1,21 L4,21 C4,19.3 2.66,18 1,18 L1,18 Z"/><path class="cast_caf_icon_arch1" d="M1,14 L1,16 C3.76,16 6,18.2 6,21 L8,21 C8,17.13 4.87,14 1,14 L1,14 Z"/><path class="cast_caf_icon_arch2" d="M1,10 L1,12 C5.97,12 10,16.0 10,21 L12,21 C12,14.92 7.07,10 1,10 L1,10 Z"/><path class="cast_caf_icon_box" d="M21,3 L3,3 C1.9,3 1,3.9 1,5 L1,8 L3,8 L3,5 L21,5 L21,19 L14,19 L14,21 L21,21 C22.1,21 23,20.1 23,19 L23,5 C23,3.9 22.1,3 21,3 L21,3 Z"/><path class="cast_caf_icon_boxfill" d="M5,7 L5,8.63 C8,8.6 13.37,14 13.37,17 L19,17 L19,7 Z"/></g></svg>';function H5(E){return`
    <style>
      :host([${Z.MEDIA_IS_CASTING}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${Z.MEDIA_IS_CASTING}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${Z.MEDIA_IS_CASTING}]) slot[name=tooltip-enter],
      :host(:not([${Z.MEDIA_IS_CASTING}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${z5}</slot>
      <slot name="exit">${K5}</slot>
    </slot>
  `}function L5(){return`
    <slot name="tooltip-enter">${K("Start casting")}</slot>
    <slot name="tooltip-exit">${K("Stop casting")}</slot>
  `}var Z6=(E)=>{let $=E.mediaIsCasting?K("stop casting"):K("start casting");E.setAttribute("aria-label",$)};class D1 extends T{static get observedAttributes(){return[...super.observedAttributes,Z.MEDIA_IS_CASTING,Z.MEDIA_CAST_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),Z6(this)}attributeChangedCallback(E,$,W){if(super.attributeChangedCallback(E,$,W),E===Z.MEDIA_IS_CASTING)Z6(this)}get mediaIsCasting(){return x(this,Z.MEDIA_IS_CASTING)}set mediaIsCasting(E){P(this,Z.MEDIA_IS_CASTING,E)}get mediaCastUnavailable(){return I(this,Z.MEDIA_CAST_UNAVAILABLE)}set mediaCastUnavailable(E){k(this,Z.MEDIA_CAST_UNAVAILABLE,E)}handleClick(){let E=this.mediaIsCasting?z.MEDIA_EXIT_CAST_REQUEST:z.MEDIA_ENTER_CAST_REQUEST;this.dispatchEvent(new Y.CustomEvent(E,{composed:!0,bubbles:!0}))}}D1.getSlotTemplateHTML=H5;D1.getTooltipContentHTML=L5;if(!Y.customElements.get("media-cast-button"))Y.customElements.define("media-cast-button",D1);var F5=D1;var rW=(E,$,W)=>{if(!$.has(E))throw TypeError("Cannot "+W)},M=(E,$,W)=>{return rW(E,$,"read from private field"),W?W.call(E):$.get(E)},i=(E,$,W)=>{if($.has(E))throw TypeError("Cannot add the same private member more than once");$ instanceof WeakSet?$.add(E):$.set(E,W)},n0=(E,$,W,Q)=>{return rW(E,$,"write to private field"),Q?Q.call(E,W):$.set(E,W),W},H0=(E,$,W)=>{return rW(E,$,"access private method"),W},N0,C$,F$,R$,L0,B$,x$,P$,G$,iW,J6,N$,_W,V$,mW,S$,aW,nW,Y6,dW,D6,lW,X6,sW,f6;function R5(E){return`
    <style>
      :host {
        --_focus-box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        --_media-range-padding: var(--media-range-padding, var(--media-control-padding, 10px));

        box-shadow: var(--_focus-visible-box-shadow, none);
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        height: calc(var(--media-control-height, 24px) + 2 * var(--_media-range-padding));
        display: inline-flex;
        align-items: center;
        
        vertical-align: middle;
        box-sizing: border-box;
        position: relative;
        width: 100px;
        transition: background .15s linear;
        cursor: var(--media-cursor, pointer);
        pointer-events: auto;
        touch-action: none; 
      }

      
      input[type=range]:focus {
        outline: 0;
      }
      input[type=range]:focus::-webkit-slider-runnable-track {
        outline: 0;
      }

      :host(:hover) {
        background: var(--media-control-hover-background, rgb(50 50 70 / .7));
      }

      #leftgap {
        padding-left: var(--media-range-padding-left, var(--_media-range-padding));
      }

      #rightgap {
        padding-right: var(--media-range-padding-right, var(--_media-range-padding));
      }

      #startpoint,
      #endpoint {
        position: absolute;
      }

      #endpoint {
        right: 0;
      }

      #container {
        
        width: var(--media-range-track-width, 100%);
        transform: translate(var(--media-range-track-translate-x, 0px), var(--media-range-track-translate-y, 0px));
        position: relative;
        height: 100%;
        display: flex;
        align-items: center;
        min-width: 40px;
      }

      #range {
        
        display: var(--media-time-range-hover-display, block);
        bottom: var(--media-time-range-hover-bottom, 0);
        height: var(--media-time-range-hover-height, max(100% , 25px));
        width: 100%;
        position: absolute;
        cursor: var(--media-cursor, pointer);

        -webkit-appearance: none; 
        -webkit-tap-highlight-color: transparent;
        background: transparent; 
        margin: 0;
        z-index: 1;
      }

      @media (hover: hover) {
        #range {
          bottom: var(--media-time-range-hover-bottom, 0);
          height: var(--media-time-range-hover-height, max(100%, 20px));
        }
      }

      
      
      #range::-webkit-slider-thumb {
        -webkit-appearance: none;
        background: transparent;
        width: .1px;
        height: .1px;
      }

      
      #range::-moz-range-thumb {
        background: transparent;
        border: transparent;
        width: .1px;
        height: .1px;
      }

      #appearance {
        height: var(--media-range-track-height, 4px);
        display: flex;
        flex-direction: column;
        justify-content: center;
        width: 100%;
        position: absolute;
        
        will-change: transform;
      }

      #track {
        background: var(--media-range-track-background, rgb(255 255 255 / .2));
        border-radius: var(--media-range-track-border-radius, 1px);
        border: var(--media-range-track-border, none);
        outline: var(--media-range-track-outline);
        outline-offset: var(--media-range-track-outline-offset);
        backdrop-filter: var(--media-range-track-backdrop-filter);
        -webkit-backdrop-filter: var(--media-range-track-backdrop-filter);
        box-shadow: var(--media-range-track-box-shadow, none);
        position: absolute;
        width: 100%;
        height: 100%;
        overflow: hidden;
      }

      #progress,
      #pointer {
        position: absolute;
        height: 100%;
        will-change: width;
      }

      #progress {
        background: var(--media-range-bar-color, var(--media-primary-color, rgb(238 238 238)));
        transition: var(--media-range-track-transition);
      }

      #pointer {
        background: var(--media-range-track-pointer-background);
        border-right: var(--media-range-track-pointer-border-right);
        transition: visibility .25s, opacity .25s;
        visibility: hidden;
        opacity: 0;
      }

      @media (hover: hover) {
        :host(:hover) #pointer {
          transition: visibility .5s, opacity .5s;
          visibility: visible;
          opacity: 1;
        }
      }

      #thumb,
      ::slotted([slot=thumb]) {
        width: var(--media-range-thumb-width, 10px);
        height: var(--media-range-thumb-height, 10px);
        transition: var(--media-range-thumb-transition);
        transform: var(--media-range-thumb-transform, none);
        opacity: var(--media-range-thumb-opacity, 1);
        translate: -50%;
        position: absolute;
        left: 0;
        cursor: var(--media-cursor, pointer);
      }

      #thumb {
        border-radius: var(--media-range-thumb-border-radius, 10px);
        background: var(--media-range-thumb-background, var(--media-primary-color, rgb(238 238 238)));
        box-shadow: var(--media-range-thumb-box-shadow, 1px 1px 1px transparent);
        border: var(--media-range-thumb-border, none);
      }

      :host([disabled]) #thumb {
        background-color: #777;
      }

      .segments #appearance {
        height: var(--media-range-segment-hover-height, 7px);
      }

      #track {
        clip-path: url(#segments-clipping);
      }

      #segments {
        --segments-gap: var(--media-range-segments-gap, 2px);
        position: absolute;
        width: 100%;
        height: 100%;
      }

      #segments-clipping {
        transform: translateX(calc(var(--segments-gap) / 2));
      }

      #segments-clipping:empty {
        display: none;
      }

      #segments-clipping rect {
        height: var(--media-range-track-height, 4px);
        y: calc((var(--media-range-segment-hover-height, 7px) - var(--media-range-track-height, 4px)) / 2);
        transition: var(--media-range-segment-transition, transform .1s ease-in-out);
        transform: var(--media-range-segment-transform, scaleY(1));
        transform-origin: center;
      }

      /* Visible label for accessibility - positioned off-screen but technically visible (Firefox requires visible labels) */
      #range-label {
        position: absolute;
        left: -10000px;
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        pointer-events: none;
      }
    </style>
    <div id="leftgap"></div>
    <div id="container">
      <div id="startpoint"></div>
      <div id="endpoint"></div>
      <div id="appearance">
        <div id="track" part="track">
          <div id="pointer"></div>
          <div id="progress" part="progress"></div>
        </div>
        <slot name="thumb">
          <div id="thumb" part="thumb"></div>
        </slot>
        <svg id="segments" aria-hidden="true"><clipPath id="segments-clipping"></clipPath></svg>
      </div>
        <input id="range" type="range" min="0" max="1" step="any" value="0">
        <label for="range" id="range-label"></label>

      ${this.getContainerTemplateHTML(E)}
    </div>
    <div id="rightgap"></div>
  `}function x5(E){return""}class V0 extends Y.HTMLElement{constructor(){super();if(i(this,iW),i(this,N$),i(this,V$),i(this,S$),i(this,nW),i(this,dW),i(this,lW),i(this,sW),i(this,N0,void 0),i(this,C$,void 0),i(this,F$,void 0),i(this,R$,void 0),i(this,L0,{}),i(this,B$,[]),i(this,x$,()=>{if(this.range.matches(":focus-visible")){let{style:E}=g(this.shadowRoot,":host");E.setProperty("--_focus-visible-box-shadow","var(--_focus-box-shadow)")}}),i(this,P$,()=>{let{style:E}=g(this.shadowRoot,":host");E.removeProperty("--_focus-visible-box-shadow")}),i(this,G$,()=>{let E=this.shadowRoot.querySelector("#segments-clipping");if(E)E.parentNode.append(E)}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let E=v(this.attributes),$=this.constructor.getTemplateHTML(E);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe($):this.shadowRoot.innerHTML=$}this.container=this.shadowRoot.querySelector("#container"),n0(this,F$,this.shadowRoot.querySelector("#startpoint")),n0(this,R$,this.shadowRoot.querySelector("#endpoint")),this.range=this.shadowRoot.querySelector("#range"),this.appearance=this.shadowRoot.querySelector("#appearance")}static get observedAttributes(){return["disabled","aria-disabled",C.MEDIA_CONTROLLER]}attributeChangedCallback(E,$,W){var Q,q,J,D,X;if(E===C.MEDIA_CONTROLLER){if($)(q=(Q=M(this,N0))==null?void 0:Q.unassociateElement)==null||q.call(Q,this),n0(this,N0,null);if(W&&this.isConnected)n0(this,N0,(J=this.getRootNode())==null?void 0:J.getElementById(W)),(X=(D=M(this,N0))==null?void 0:D.associateElement)==null||X.call(D,this)}else if(E==="disabled"||E==="aria-disabled"&&$!==W)if(W==null)this.range.removeAttribute(E),H0(this,N$,_W).call(this);else this.range.setAttribute(E,W),H0(this,V$,mW).call(this)}connectedCallback(){var E,$,W;let{style:Q}=g(this.shadowRoot,":host");Q.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),M(this,L0).pointer=g(this.shadowRoot,"#pointer"),M(this,L0).progress=g(this.shadowRoot,"#progress"),M(this,L0).thumb=g(this.shadowRoot,'#thumb, ::slotted([slot="thumb"])'),M(this,L0).activeSegment=g(this.shadowRoot,"#segments-clipping rect:nth-child(0)");let q=this.getAttribute(C.MEDIA_CONTROLLER);if(q)n0(this,N0,(E=this.getRootNode())==null?void 0:E.getElementById(q)),(W=($=M(this,N0))==null?void 0:$.associateElement)==null||W.call($,this);this.updateBar(),this.shadowRoot.addEventListener("focusin",M(this,x$)),this.shadowRoot.addEventListener("focusout",M(this,P$)),H0(this,N$,_W).call(this),u1(this.container,M(this,G$))}disconnectedCallback(){var E,$;H0(this,V$,mW).call(this),($=(E=M(this,N0))==null?void 0:E.unassociateElement)==null||$.call(E,this),n0(this,N0,null),this.shadowRoot.removeEventListener("focusin",M(this,x$)),this.shadowRoot.removeEventListener("focusout",M(this,P$)),b1(this.container,M(this,G$))}updatePointerBar(E){var $;($=M(this,L0).pointer)==null||$.style.setProperty("width",`${this.getPointerRatio(E)*100}%`)}updateBar(){var E,$;let W=this.range.valueAsNumber*100;(E=M(this,L0).progress)==null||E.style.setProperty("width",`${W}%`),($=M(this,L0).thumb)==null||$.style.setProperty("left",`${W}%`)}updateSegments(E){let $=this.shadowRoot.querySelector("#segments-clipping");if($.textContent="",this.container.classList.toggle("segments",!!(E==null?void 0:E.length)),!(E==null?void 0:E.length))return;let W=[...new Set([+this.range.min,...E.flatMap((q)=>[q.start,q.end]),+this.range.max])];n0(this,B$,[...W]);let Q=W.pop();for(let[q,J]of W.entries()){let[D,X]=[q===0,q===W.length-1],H=D?"calc(var(--segments-gap) / -1)":`${J*100}%`,B=`calc(${((X?Q:W[q+1])-J)*100}%${D||X?"":" - var(--segments-gap)"})`,y=o.createElementNS("http://www.w3.org/2000/svg","rect"),F=LW(this.shadowRoot,`#segments-clipping rect:nth-child(${q+1})`);F.style.setProperty("x",H),F.style.setProperty("width",B),$.append(y)}}getPointerRatio(E){return Hq(E.clientX,E.clientY,M(this,F$).getBoundingClientRect(),M(this,R$).getBoundingClientRect())}get dragging(){return this.hasAttribute("dragging")}handleEvent(E){switch(E.type){case"pointermove":H0(this,sW,f6).call(this,E);break;case"input":this.updateBar();break;case"pointerenter":H0(this,nW,Y6).call(this,E);break;case"pointerdown":H0(this,S$,aW).call(this,E);break;case"pointerup":H0(this,dW,D6).call(this);break;case"pointerleave":H0(this,lW,X6).call(this);break}}get keysUsed(){return["ArrowUp","ArrowRight","ArrowDown","ArrowLeft"]}}N0=new WeakMap;C$=new WeakMap;F$=new WeakMap;R$=new WeakMap;L0=new WeakMap;B$=new WeakMap;x$=new WeakMap;P$=new WeakMap;G$=new WeakMap;iW=new WeakSet;J6=function(E){let $=M(this,L0).activeSegment;if(!$)return;let W=this.getPointerRatio(E),q=`#segments-clipping rect:nth-child(${M(this,B$).findIndex((J,D,X)=>{let H=X[D+1];return H!=null&&W>=J&&W<=H})+1})`;if($.selectorText!=q||!$.style.transform)$.selectorText=q,$.style.setProperty("transform","var(--media-range-segment-hover-transform, scaleY(2))")};N$=new WeakSet;_W=function(){if(this.hasAttribute("disabled")||!this.isConnected)return;this.addEventListener("input",this),this.addEventListener("pointerdown",this),this.addEventListener("pointerenter",this)};V$=new WeakSet;mW=function(){var E,$;this.removeEventListener("input",this),this.removeEventListener("pointerdown",this),this.removeEventListener("pointerenter",this),this.removeEventListener("pointerleave",this),(E=Y.window)==null||E.removeEventListener("pointerup",this),($=Y.window)==null||$.removeEventListener("pointermove",this)};S$=new WeakSet;aW=function(E){var $;n0(this,C$,E.composedPath().includes(this.range)),($=Y.window)==null||$.addEventListener("pointerup",this,{once:!0})};nW=new WeakSet;Y6=function(E){var $;if(E.pointerType!=="mouse")H0(this,S$,aW).call(this,E);this.addEventListener("pointerleave",this,{once:!0}),($=Y.window)==null||$.addEventListener("pointermove",this)};dW=new WeakSet;D6=function(){var E;(E=Y.window)==null||E.removeEventListener("pointerup",this),this.toggleAttribute("dragging",!1),this.range.disabled=this.hasAttribute("disabled")};lW=new WeakSet;X6=function(){var E,$;this.removeEventListener("pointerleave",this),(E=Y.window)==null||E.removeEventListener("pointermove",this),this.toggleAttribute("dragging",!1),this.range.disabled=this.hasAttribute("disabled"),($=M(this,L0).activeSegment)==null||$.style.removeProperty("transform")};sW=new WeakSet;f6=function(E){if(E.pointerType==="pen"&&E.buttons===0)return;if(this.toggleAttribute("dragging",E.buttons===1||E.pointerType!=="mouse"),this.updatePointerBar(E),H0(this,iW,J6).call(this,E),this.dragging&&(E.pointerType!=="mouse"||!M(this,C$)))this.range.disabled=!0,this.range.valueAsNumber=this.getPointerRatio(E),this.range.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))};V0.shadowRootOptions={mode:"open"};V0.getTemplateHTML=R5;V0.getContainerTemplateHTML=x5;if(!Y.customElements.get("media-chrome-range"))Y.customElements.define("media-chrome-range",V0);var P5=V0;var z6=(E,$,W)=>{if(!$.has(E))throw TypeError("Cannot "+W)},k$=(E,$,W)=>{return z6(E,$,"read from private field"),W?W.call(E):$.get(E)},G5=(E,$,W)=>{if($.has(E))throw TypeError("Cannot add the same private member more than once");$ instanceof WeakSet?$.add(E):$.set(E,W)},U$=(E,$,W,Q)=>{return z6(E,$,"write to private field"),Q?Q.call(E,W):$.set(E,W),W},B0;function N5(E){return`
    <style>
      :host {
        
        box-sizing: border-box;
        display: var(--media-control-display, var(--media-control-bar-display, inline-flex));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        --media-loading-indicator-icon-height: 44px;
      }

      ::slotted(media-time-range),
      ::slotted(media-volume-range) {
        min-height: 100%;
      }

      ::slotted(media-time-range),
      ::slotted(media-clip-selector) {
        flex-grow: 1;
      }

      ::slotted([role="menu"]) {
        position: absolute;
      }
    </style>

    <slot></slot>
  `}class X1 extends Y.HTMLElement{constructor(){super();if(G5(this,B0,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let E=v(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(E)}}static get observedAttributes(){return[C.MEDIA_CONTROLLER]}attributeChangedCallback(E,$,W){var Q,q,J,D,X;if(E===C.MEDIA_CONTROLLER){if($)(q=(Q=k$(this,B0))==null?void 0:Q.unassociateElement)==null||q.call(Q,this),U$(this,B0,null);if(W&&this.isConnected)U$(this,B0,(J=this.getRootNode())==null?void 0:J.getElementById(W)),(X=(D=k$(this,B0))==null?void 0:D.associateElement)==null||X.call(D,this)}}connectedCallback(){var E,$,W;let Q=this.getAttribute(C.MEDIA_CONTROLLER);if(Q)U$(this,B0,(E=this.getRootNode())==null?void 0:E.getElementById(Q)),(W=($=k$(this,B0))==null?void 0:$.associateElement)==null||W.call($,this)}disconnectedCallback(){var E,$;($=(E=k$(this,B0))==null?void 0:E.unassociateElement)==null||$.call(E,this),U$(this,B0,null)}}B0=new WeakMap;X1.shadowRootOptions={mode:"open"};X1.getTemplateHTML=N5;if(!Y.customElements.get("media-control-bar"))Y.customElements.define("media-control-bar",X1);var V5=X1;var K6=(E,$,W)=>{if(!$.has(E))throw TypeError("Cannot "+W)},y$=(E,$,W)=>{return K6(E,$,"read from private field"),W?W.call(E):$.get(E)},B5=(E,$,W)=>{if($.has(E))throw TypeError("Cannot add the same private member more than once");$ instanceof WeakSet?$.add(E):$.set(E,W)},I$=(E,$,W,Q)=>{return K6(E,$,"write to private field"),Q?Q.call(E,W):$.set(E,W),W},S0;function S5(E,$={}){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        background: var(--media-text-background, var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7))));
        padding: var(--media-control-padding, 10px);
        display: inline-flex;
        justify-content: center;
        align-items: center;
        vertical-align: middle;
        box-sizing: border-box;
        text-align: center;
        pointer-events: auto;
      }

      
      :host(:focus-visible) {
        box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        outline: 0;
      }

      
      :host(:where(:focus)) {
        box-shadow: none;
        outline: 0;
      }
    </style>

    ${this.getSlotTemplateHTML(E,$)}
  `}function C5(E,$){return`
    <slot></slot>
  `}class E0 extends Y.HTMLElement{constructor(){super();if(B5(this,S0,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let E=v(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(E)}}static get observedAttributes(){return[C.MEDIA_CONTROLLER]}attributeChangedCallback(E,$,W){var Q,q,J,D,X;if(E===C.MEDIA_CONTROLLER){if($)(q=(Q=y$(this,S0))==null?void 0:Q.unassociateElement)==null||q.call(Q,this),I$(this,S0,null);if(W&&this.isConnected)I$(this,S0,(J=this.getRootNode())==null?void 0:J.getElementById(W)),(X=(D=y$(this,S0))==null?void 0:D.associateElement)==null||X.call(D,this)}}connectedCallback(){var E,$,W;let{style:Q}=g(this.shadowRoot,":host");Q.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`);let q=this.getAttribute(C.MEDIA_CONTROLLER);if(q)I$(this,S0,(E=this.getRootNode())==null?void 0:E.getElementById(q)),(W=($=y$(this,S0))==null?void 0:$.associateElement)==null||W.call($,this)}disconnectedCallback(){var E,$;($=(E=y$(this,S0))==null?void 0:E.unassociateElement)==null||$.call(E,this),I$(this,S0,null)}}S0=new WeakMap;E0.shadowRootOptions={mode:"open"};E0.getTemplateHTML=S5;E0.getSlotTemplateHTML=C5;if(!Y.customElements.get("media-text-display"))Y.customElements.define("media-text-display",E0);var k5=E0;var L6=(E,$,W)=>{if(!$.has(E))throw TypeError("Cannot "+W)},H6=(E,$,W)=>{return L6(E,$,"read from private field"),W?W.call(E):$.get(E)},U5=(E,$,W)=>{if($.has(E))throw TypeError("Cannot add the same private member more than once");$ instanceof WeakSet?$.add(E):$.set(E,W)},y5=(E,$,W,Q)=>{return L6(E,$,"write to private field"),Q?Q.call(E,W):$.set(E,W),W},f1;function I5(E,$){return`
    <slot>${Z0($.mediaDuration)}</slot>
  `}class O$ extends E0{constructor(){var E;super();U5(this,f1,void 0),y5(this,f1,this.shadowRoot.querySelector("slot")),H6(this,f1).textContent=Z0((E=this.mediaDuration)!=null?E:0)}static get observedAttributes(){return[...super.observedAttributes,Z.MEDIA_DURATION]}attributeChangedCallback(E,$,W){if(E===Z.MEDIA_DURATION)H6(this,f1).textContent=Z0(+W);super.attributeChangedCallback(E,$,W)}get mediaDuration(){return h(this,Z.MEDIA_DURATION)}set mediaDuration(E){w(this,Z.MEDIA_DURATION,E)}}f1=new WeakMap;O$.getSlotTemplateHTML=I5;if(!Y.customElements.get("media-duration-display"))Y.customElements.define("media-duration-display",O$);var O5=O$;var h5={2:K("Network Error"),3:K("Decode Error"),4:K("Source Not Supported"),5:K("Encryption Error")},T5={2:K("A network error caused the media download to fail."),3:K("A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format."),4:K("An unsupported error occurred. The server or network failed, or your browser does not support this format."),5:K("The media is encrypted and there are no keys to decrypt it.")},h$=(E)=>{var $,W;if(E.code===1)return null;return{title:($=h5[E.code])!=null?$:`Error ${E.code}`,message:(W=T5[E.code])!=null?W:E.message}};var R6=(E,$,W)=>{if(!$.has(E))throw TypeError("Cannot "+W)},c5=(E,$,W)=>{return R6(E,$,"read from private field"),W?W.call(E):$.get(E)},A5=(E,$,W)=>{if($.has(E))throw TypeError("Cannot add the same private member more than once");$ instanceof WeakSet?$.add(E):$.set(E,W)},w5=(E,$,W,Q)=>{return R6(E,$,"write to private field"),Q?Q.call(E,W):$.set(E,W),W},T$;function g5(E){let $=+E.mediaerrorcode;return`
    <style>
      :host {
        background: rgb(20 20 30 / .8);
      }

      #content {
        display: block;
        padding: 1.2em 1.5em;
      }

      h3,
      p {
        margin-block: 0 .3em;
      }
    </style>
    <slot name="error-${$}" id="content">
      ${x6({code:$,message:E.mediaerrormessage})}
    </slot>
  `}function j5(E){return E.code&&h$(E)!==null}function x6(E){var $;let{title:W,message:Q}=($=h$(E))!=null?$:{},q=v1(E.code),J="";if(W)J+=`<slot name="error-${q}-title"><h3>${v1(W)}</h3></slot>`;if(Q)J+=`<slot name="error-${q}-message"><p>${v1(Q)}</p></slot>`;return J}var F6=[Z.MEDIA_ERROR_CODE,Z.MEDIA_ERROR_MESSAGE];class z1 extends x0{constructor(){super(...arguments);A5(this,T$,null)}static get observedAttributes(){return[...super.observedAttributes,...F6]}formatErrorMessage(E){return this.constructor.formatErrorMessage(E)}attributeChangedCallback(E,$,W){var Q;if(super.attributeChangedCallback(E,$,W),!F6.includes(E))return;let q=(Q=this.mediaError)!=null?Q:{code:this.mediaErrorCode,message:this.mediaErrorMessage};if(this.open=j5(q),this.open){if(this.shadowRoot.querySelector("slot").name=`error-${this.mediaErrorCode}`,this.shadowRoot.querySelector("#content").innerHTML=this.formatErrorMessage(q),!this.hasAttribute("aria-label")){let{title:J}=h$(q);if(J)this.setAttribute("aria-label",J)}}}get mediaError(){return c5(this,T$)}set mediaError(E){w5(this,T$,E)}get mediaErrorCode(){return h(this,"mediaerrorcode")}set mediaErrorCode(E){w(this,"mediaerrorcode",E)}get mediaErrorMessage(){return I(this,"mediaerrormessage")}set mediaErrorMessage(E){k(this,"mediaerrormessage",E)}}T$=new WeakMap;z1.getSlotTemplateHTML=g5;z1.formatErrorMessage=x6;if(!Y.customElements.get("media-error-dialog"))Y.customElements.define("media-error-dialog",z1);var p5=z1;var G6=(E,$,W)=>{if(!$.has(E))throw TypeError("Cannot "+W)},M5=(E,$,W)=>{return G6(E,$,"read from private field"),W?W.call(E):$.get(E)},v5=(E,$,W)=>{if($.has(E))throw TypeError("Cannot add the same private member more than once");$ instanceof WeakSet?$.add(E):$.set(E,W)},u5=(E,$,W,Q)=>{return G6(E,$,"write to private field"),Q?Q.call(E,W):$.set(E,W),W},c$,b5=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M16 3v2.5h3.5V9H22V3h-6ZM4 9h2.5V5.5H10V3H4v6Zm15.5 9.5H16V21h6v-6h-2.5v3.5ZM6.5 15H4v6h6v-2.5H6.5V15Z"/>
</svg>`,o5=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M18.5 6.5V3H16v6h6V6.5h-3.5ZM16 21h2.5v-3.5H22V15h-6v6ZM4 17.5h3.5V21H10v-6H4v2.5Zm3.5-11H4V9h6V3H7.5v3.5Z"/>
</svg>`;function _5(E){return`
    <style>
      :host([${Z.MEDIA_IS_FULLSCREEN}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${Z.MEDIA_IS_FULLSCREEN}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${Z.MEDIA_IS_FULLSCREEN}]) slot[name=tooltip-enter],
      :host(:not([${Z.MEDIA_IS_FULLSCREEN}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${b5}</slot>
      <slot name="exit">${o5}</slot>
    </slot>
  `}function m5(){return`
    <slot name="tooltip-enter">${K("Enter fullscreen mode")}</slot>
    <slot name="tooltip-exit">${K("Exit fullscreen mode")}</slot>
  `}var P6=(E)=>{let $=E.mediaIsFullscreen?K("exit fullscreen mode"):K("enter fullscreen mode");E.setAttribute("aria-label",$)};class K1 extends T{constructor(){super(...arguments);v5(this,c$,null)}static get observedAttributes(){return[...super.observedAttributes,Z.MEDIA_IS_FULLSCREEN,Z.MEDIA_FULLSCREEN_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),P6(this)}attributeChangedCallback(E,$,W){if(super.attributeChangedCallback(E,$,W),E===Z.MEDIA_IS_FULLSCREEN)P6(this)}get mediaFullscreenUnavailable(){return I(this,Z.MEDIA_FULLSCREEN_UNAVAILABLE)}set mediaFullscreenUnavailable(E){k(this,Z.MEDIA_FULLSCREEN_UNAVAILABLE,E)}get mediaIsFullscreen(){return x(this,Z.MEDIA_IS_FULLSCREEN)}set mediaIsFullscreen(E){P(this,Z.MEDIA_IS_FULLSCREEN,E)}handleClick(E){u5(this,c$,E);let $=M5(this,c$)instanceof PointerEvent,W=this.mediaIsFullscreen?new Y.CustomEvent(z.MEDIA_EXIT_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0}):new Y.CustomEvent(z.MEDIA_ENTER_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0,detail:$});this.dispatchEvent(W)}}c$=new WeakMap;K1.getSlotTemplateHTML=_5;K1.getTooltipContentHTML=m5;if(!Y.customElements.get("media-fullscreen-button"))Y.customElements.define("media-fullscreen-button",K1);var n5=K1;var{MEDIA_TIME_IS_LIVE:A$,MEDIA_PAUSED:H1}=Z,{MEDIA_SEEK_TO_LIVE_REQUEST:d5,MEDIA_PLAY_REQUEST:l5}=z,s5='<svg viewBox="0 0 6 12" aria-hidden="true"><circle cx="3" cy="6" r="2"></circle></svg>';function r5(E){return`
    <style>
      :host { --media-tooltip-display: none; }
      
      slot[name=indicator] > *,
      :host ::slotted([slot=indicator]) {
        
        min-width: auto;
        fill: var(--media-live-button-icon-color, rgb(140, 140, 140));
        color: var(--media-live-button-icon-color, rgb(140, 140, 140));
      }

      :host([${A$}]:not([${H1}])) slot[name=indicator] > *,
      :host([${A$}]:not([${H1}])) ::slotted([slot=indicator]) {
        fill: var(--media-live-button-indicator-color, rgb(255, 0, 0));
        color: var(--media-live-button-indicator-color, rgb(255, 0, 0));
      }

      :host([${A$}]:not([${H1}])) {
        cursor: var(--media-cursor, not-allowed);
      }

      slot[name=text]{
        text-transform: uppercase;
      }

    </style>

    <slot name="indicator">${s5}</slot>
    
    <slot name="spacer">&nbsp;</slot><slot name="text">${K("live")}</slot>
  `}var N6=(E)=>{var $;let W=E.mediaPaused||!E.mediaTimeIsLive,Q=W?K("seek to live"):K("playing live");E.setAttribute("aria-label",Q);let q=($=E.shadowRoot)==null?void 0:$.querySelector('slot[name="text"]');if(q)q.textContent=K("live");W?E.removeAttribute("aria-disabled"):E.setAttribute("aria-disabled","true")};class w$ extends T{static get observedAttributes(){return[...super.observedAttributes,A$,H1]}connectedCallback(){super.connectedCallback(),N6(this)}attributeChangedCallback(E,$,W){super.attributeChangedCallback(E,$,W),N6(this)}get mediaPaused(){return x(this,Z.MEDIA_PAUSED)}set mediaPaused(E){P(this,Z.MEDIA_PAUSED,E)}get mediaTimeIsLive(){return x(this,Z.MEDIA_TIME_IS_LIVE)}set mediaTimeIsLive(E){P(this,Z.MEDIA_TIME_IS_LIVE,E)}handleClick(){if(!this.mediaPaused&&this.mediaTimeIsLive)return;if(this.dispatchEvent(new Y.CustomEvent(d5,{composed:!0,bubbles:!0})),this.hasAttribute(H1))this.dispatchEvent(new Y.CustomEvent(l5,{composed:!0,bubbles:!0}))}}w$.getSlotTemplateHTML=r5;if(!Y.customElements.get("media-live-button"))Y.customElements.define("media-live-button",w$);var i5=w$;var B6=(E,$,W)=>{if(!$.has(E))throw TypeError("Cannot "+W)},L1=(E,$,W)=>{return B6(E,$,"read from private field"),W?W.call(E):$.get(E)},V6=(E,$,W)=>{if($.has(E))throw TypeError("Cannot add the same private member more than once");$ instanceof WeakSet?$.add(E):$.set(E,W)},F1=(E,$,W,Q)=>{return B6(E,$,"write to private field"),Q?Q.call(E,W):$.set(E,W),W},C0,j$,g$={LOADING_DELAY:"loadingdelay",NO_AUTOHIDE:"noautohide"},S6=500,a5=`
<svg aria-hidden="true" viewBox="0 0 100 100">
  <path d="M73,50c0-12.7-10.3-23-23-23S27,37.3,27,50 M30.9,50c0-10.5,8.5-19.1,19.1-19.1S69.1,39.5,69.1,50">
    <animateTransform
       attributeName="transform"
       attributeType="XML"
       type="rotate"
       dur="1s"
       from="0 50 50"
       to="360 50 50"
       repeatCount="indefinite" />
  </path>
</svg>
`;function t5(E){return`
    <style>
      :host {
        display: var(--media-control-display, var(--media-loading-indicator-display, inline-block));
        vertical-align: middle;
        box-sizing: border-box;
        --_loading-indicator-delay: var(--media-loading-indicator-transition-delay, ${S6}ms);
      }

      #status {
        color: rgba(0,0,0,0);
        width: 0px;
        height: 0px;
      }

      :host slot[name=icon] > *,
      :host ::slotted([slot=icon]) {
        opacity: var(--media-loading-indicator-opacity, 0);
        transition: opacity 0.15s;
      }

      :host([${Z.MEDIA_LOADING}]:not([${Z.MEDIA_PAUSED}])) slot[name=icon] > *,
      :host([${Z.MEDIA_LOADING}]:not([${Z.MEDIA_PAUSED}])) ::slotted([slot=icon]) {
        opacity: var(--media-loading-indicator-opacity, 1);
        transition: opacity 0.15s var(--_loading-indicator-delay);
      }

      :host #status {
        visibility: var(--media-loading-indicator-opacity, hidden);
        transition: visibility 0.15s;
      }

      :host([${Z.MEDIA_LOADING}]:not([${Z.MEDIA_PAUSED}])) #status {
        visibility: var(--media-loading-indicator-opacity, visible);
        transition: visibility 0.15s var(--_loading-indicator-delay);
      }

      svg, img, ::slotted(svg), ::slotted(img) {
        width: var(--media-loading-indicator-icon-width);
        height: var(--media-loading-indicator-icon-height, 100px);
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        vertical-align: middle;
      }
    </style>

    <slot name="icon">${a5}</slot>
    <div id="status" role="status" aria-live="polite">${K("media loading")}</div>
  `}class R1 extends Y.HTMLElement{constructor(){super();if(V6(this,C0,void 0),V6(this,j$,S6),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let E=v(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(E)}}static get observedAttributes(){return[C.MEDIA_CONTROLLER,Z.MEDIA_PAUSED,Z.MEDIA_LOADING,g$.LOADING_DELAY]}attributeChangedCallback(E,$,W){var Q,q,J,D,X;if(E===g$.LOADING_DELAY&&$!==W)this.loadingDelay=Number(W);else if(E===C.MEDIA_CONTROLLER){if($)(q=(Q=L1(this,C0))==null?void 0:Q.unassociateElement)==null||q.call(Q,this),F1(this,C0,null);if(W&&this.isConnected)F1(this,C0,(J=this.getRootNode())==null?void 0:J.getElementById(W)),(X=(D=L1(this,C0))==null?void 0:D.associateElement)==null||X.call(D,this)}}connectedCallback(){var E,$,W;let Q=this.getAttribute(C.MEDIA_CONTROLLER);if(Q)F1(this,C0,(E=this.getRootNode())==null?void 0:E.getElementById(Q)),(W=($=L1(this,C0))==null?void 0:$.associateElement)==null||W.call($,this)}disconnectedCallback(){var E,$;($=(E=L1(this,C0))==null?void 0:E.unassociateElement)==null||$.call(E,this),F1(this,C0,null)}get loadingDelay(){return L1(this,j$)}set loadingDelay(E){F1(this,j$,E);let{style:$}=g(this.shadowRoot,":host");$.setProperty("--_loading-indicator-delay",`var(--media-loading-indicator-transition-delay, ${E}ms)`)}get mediaPaused(){return x(this,Z.MEDIA_PAUSED)}set mediaPaused(E){P(this,Z.MEDIA_PAUSED,E)}get mediaLoading(){return x(this,Z.MEDIA_LOADING)}set mediaLoading(E){P(this,Z.MEDIA_LOADING,E)}get mediaController(){return I(this,C.MEDIA_CONTROLLER)}set mediaController(E){k(this,C.MEDIA_CONTROLLER,E)}get noAutohide(){return x(this,g$.NO_AUTOHIDE)}set noAutohide(E){P(this,g$.NO_AUTOHIDE,E)}}C0=new WeakMap;j$=new WeakMap;R1.shadowRootOptions={mode:"open"};R1.getTemplateHTML=t5;if(!Y.customElements.get("media-loading-indicator"))Y.customElements.define("media-loading-indicator",R1);var e5=R1;var E8=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M16.5 12A4.5 4.5 0 0 0 14 8v2.18l2.45 2.45a4.22 4.22 0 0 0 .05-.63Zm2.5 0a6.84 6.84 0 0 1-.54 2.64L20 16.15A8.8 8.8 0 0 0 21 12a9 9 0 0 0-7-8.77v2.06A7 7 0 0 1 19 12ZM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25A6.92 6.92 0 0 1 14 18.7v2.06A9 9 0 0 0 17.69 19l2 2.05L21 19.73l-9-9L4.27 3ZM12 4 9.91 6.09 12 8.18V4Z"/>
</svg>`,C6=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4Z"/>
</svg>`,$8=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4ZM14 3.23v2.06a7 7 0 0 1 0 13.42v2.06a9 9 0 0 0 0-17.54Z"/>
</svg>`;function W8(E){return`
    <style>
      :host(:not([${Z.MEDIA_VOLUME_LEVEL}])) slot[name=icon] slot:not([name=high]),
      :host([${Z.MEDIA_VOLUME_LEVEL}=high]) slot[name=icon] slot:not([name=high]) {
        display: none !important;
      }

      :host([${Z.MEDIA_VOLUME_LEVEL}=off]) slot[name=icon] slot:not([name=off]) {
        display: none !important;
      }

      :host([${Z.MEDIA_VOLUME_LEVEL}=low]) slot[name=icon] slot:not([name=low]) {
        display: none !important;
      }

      :host([${Z.MEDIA_VOLUME_LEVEL}=medium]) slot[name=icon] slot:not([name=medium]) {
        display: none !important;
      }

      :host(:not([${Z.MEDIA_VOLUME_LEVEL}=off])) slot[name=tooltip-unmute],
      :host([${Z.MEDIA_VOLUME_LEVEL}=off]) slot[name=tooltip-mute] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="off">${E8}</slot>
      <slot name="low">${C6}</slot>
      <slot name="medium">${C6}</slot>
      <slot name="high">${$8}</slot>
    </slot>
  `}function Q8(){return`
    <slot name="tooltip-mute">${K("Mute")}</slot>
    <slot name="tooltip-unmute">${K("Unmute")}</slot>
  `}var k6=(E)=>{let W=E.mediaVolumeLevel==="off"?K("unmute"):K("mute");E.setAttribute("aria-label",W)};class x1 extends T{static get observedAttributes(){return[...super.observedAttributes,Z.MEDIA_VOLUME_LEVEL]}connectedCallback(){super.connectedCallback(),k6(this)}attributeChangedCallback(E,$,W){if(super.attributeChangedCallback(E,$,W),E===Z.MEDIA_VOLUME_LEVEL)k6(this)}get mediaVolumeLevel(){return I(this,Z.MEDIA_VOLUME_LEVEL)}set mediaVolumeLevel(E){k(this,Z.MEDIA_VOLUME_LEVEL,E)}handleClick(){let E=this.mediaVolumeLevel==="off"?z.MEDIA_UNMUTE_REQUEST:z.MEDIA_MUTE_REQUEST;this.dispatchEvent(new Y.CustomEvent(E,{composed:!0,bubbles:!0}))}}x1.getSlotTemplateHTML=W8;x1.getTooltipContentHTML=Q8;if(!Y.customElements.get("media-mute-button"))Y.customElements.define("media-mute-button",x1);var q8=x1;var U6=`<svg aria-hidden="true" viewBox="0 0 28 24">
  <path d="M24 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h20a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1Zm-1 16H5V5h18v14Zm-3-8h-7v5h7v-5Z"/>
</svg>`;function Z8(E){return`
    <style>
      :host([${Z.MEDIA_IS_PIP}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      :host(:not([${Z.MEDIA_IS_PIP}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${Z.MEDIA_IS_PIP}]) slot[name=tooltip-enter],
      :host(:not([${Z.MEDIA_IS_PIP}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${U6}</slot>
      <slot name="exit">${U6}</slot>
    </slot>
  `}function J8(){return`
    <slot name="tooltip-enter">${K("Enter picture in picture mode")}</slot>
    <slot name="tooltip-exit">${K("Exit picture in picture mode")}</slot>
  `}var y6=(E)=>{let $=E.mediaIsPip?K("exit picture in picture mode"):K("enter picture in picture mode");E.setAttribute("aria-label",$)};class P1 extends T{static get observedAttributes(){return[...super.observedAttributes,Z.MEDIA_IS_PIP,Z.MEDIA_PIP_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),y6(this)}attributeChangedCallback(E,$,W){if(super.attributeChangedCallback(E,$,W),E===Z.MEDIA_IS_PIP)y6(this)}get mediaPipUnavailable(){return I(this,Z.MEDIA_PIP_UNAVAILABLE)}set mediaPipUnavailable(E){k(this,Z.MEDIA_PIP_UNAVAILABLE,E)}get mediaIsPip(){return x(this,Z.MEDIA_IS_PIP)}set mediaIsPip(E){P(this,Z.MEDIA_IS_PIP,E)}handleClick(){let E=this.mediaIsPip?z.MEDIA_EXIT_PIP_REQUEST:z.MEDIA_ENTER_PIP_REQUEST;this.dispatchEvent(new Y.CustomEvent(E,{composed:!0,bubbles:!0}))}}P1.getSlotTemplateHTML=Z8;P1.getTooltipContentHTML=J8;if(!Y.customElements.get("media-pip-button"))Y.customElements.define("media-pip-button",P1);var Y8=P1;var D8=(E,$,W)=>{if(!$.has(E))throw TypeError("Cannot "+W)},OE=(E,$,W)=>{return D8(E,$,"read from private field"),W?W.call(E):$.get(E)},X8=(E,$,W)=>{if($.has(E))throw TypeError("Cannot add the same private member more than once");$ instanceof WeakSet?$.add(E):$.set(E,W)},d0,tW={RATES:"rates"},f8=[1,1.2,1.5,1.7,2],G1=1;function eW(E){return Math.round(E*100)/100}function z8(E){return`
    <style>
      :host {
        min-width: 5ch;
        padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
      }
    </style>
    <slot name="icon">${E.mediaplaybackrate?eW(+E.mediaplaybackrate):G1}x</slot>
  `}function K8(){return K("Playback rate")}class N1 extends T{constructor(){var E;super();X8(this,d0,new tE(this,tW.RATES,{defaultValue:f8})),this.container=this.shadowRoot.querySelector('slot[name="icon"]'),this.container.innerHTML=`${eW((E=this.mediaPlaybackRate)!=null?E:G1)}x`}static get observedAttributes(){return[...super.observedAttributes,Z.MEDIA_PLAYBACK_RATE,tW.RATES]}attributeChangedCallback(E,$,W){if(super.attributeChangedCallback(E,$,W),E===tW.RATES)OE(this,d0).value=W;if(E===Z.MEDIA_PLAYBACK_RATE){let Q=W?+W:Number.NaN,q=eW(!Number.isNaN(Q)?Q:G1);this.container.innerHTML=`${q}x`,this.setAttribute("aria-label",K("Playback rate {playbackRate}",{playbackRate:q}))}}get rates(){return OE(this,d0)}set rates(E){if(!E)OE(this,d0).value="";else if(Array.isArray(E))OE(this,d0).value=E.join(" ");else if(typeof E==="string")OE(this,d0).value=E}get mediaPlaybackRate(){return h(this,Z.MEDIA_PLAYBACK_RATE,G1)}set mediaPlaybackRate(E){w(this,Z.MEDIA_PLAYBACK_RATE,E)}handleClick(){var E,$;let W=Array.from(OE(this,d0).values(),(J)=>+J).sort((J,D)=>J-D),Q=($=(E=W.find((J)=>J>this.mediaPlaybackRate))!=null?E:W[0])!=null?$:G1,q=new Y.CustomEvent(z.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:Q});this.dispatchEvent(q)}}d0=new WeakMap;N1.getSlotTemplateHTML=z8;N1.getTooltipContentHTML=K8;if(!Y.customElements.get("media-playback-rate-button"))Y.customElements.define("media-playback-rate-button",N1);var H8=N1;var L8=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="m6 21 15-9L6 3v18Z"/>
</svg>`,F8=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M6 20h4V4H6v16Zm8-16v16h4V4h-4Z"/>
</svg>`;function R8(E){return`
    <style>
      :host([${Z.MEDIA_PAUSED}]) slot[name=pause],
      :host(:not([${Z.MEDIA_PAUSED}])) slot[name=play] {
        display: none !important;
      }

      :host([${Z.MEDIA_PAUSED}]) slot[name=tooltip-pause],
      :host(:not([${Z.MEDIA_PAUSED}])) slot[name=tooltip-play] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="play">${L8}</slot>
      <slot name="pause">${F8}</slot>
    </slot>
  `}function x8(){return`
    <slot name="tooltip-play">${K("Play")}</slot>
    <slot name="tooltip-pause">${K("Pause")}</slot>
  `}var I6=(E)=>{let $=E.mediaPaused?K("play"):K("pause");E.setAttribute("aria-label",$)};class V1 extends T{static get observedAttributes(){return[...super.observedAttributes,Z.MEDIA_PAUSED,Z.MEDIA_ENDED]}connectedCallback(){super.connectedCallback(),I6(this)}attributeChangedCallback(E,$,W){if(super.attributeChangedCallback(E,$,W),E===Z.MEDIA_PAUSED||E===Z.MEDIA_LANG)I6(this)}get mediaPaused(){return x(this,Z.MEDIA_PAUSED)}set mediaPaused(E){P(this,Z.MEDIA_PAUSED,E)}handleClick(){let E=this.mediaPaused?z.MEDIA_PLAY_REQUEST:z.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new Y.CustomEvent(E,{composed:!0,bubbles:!0}))}}V1.getSlotTemplateHTML=R8;V1.getTooltipContentHTML=x8;if(!Y.customElements.get("media-play-button"))Y.customElements.define("media-play-button",V1);var P8=V1;var k0={PLACEHOLDER_SRC:"placeholdersrc",SRC:"src"};function G8(E){return`
    <style>
      :host {
        pointer-events: none;
        display: var(--media-poster-image-display, inline-block);
        box-sizing: border-box;
      }

      img {
        max-width: 100%;
        max-height: 100%;
        min-width: 100%;
        min-height: 100%;
        background-repeat: no-repeat;
        background-position: var(--media-poster-image-background-position, var(--media-object-position, center));
        background-size: var(--media-poster-image-background-size, var(--media-object-fit, contain));
        object-fit: var(--media-object-fit, contain);
        object-position: var(--media-object-position, center);
      }
    </style>

    <img part="poster img" aria-hidden="true" id="image"/>
  `}var N8=(E)=>{E.style.removeProperty("background-image")},V8=(E,$)=>{E.style["background-image"]=`url('${$}')`};class B1 extends Y.HTMLElement{static get observedAttributes(){return[k0.PLACEHOLDER_SRC,k0.SRC]}constructor(){super();if(!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let E=v(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(E)}this.image=this.shadowRoot.querySelector("#image")}attributeChangedCallback(E,$,W){if(E===k0.SRC)if(W==null)this.image.removeAttribute(k0.SRC);else this.image.setAttribute(k0.SRC,W);if(E===k0.PLACEHOLDER_SRC)if(W==null)N8(this.image);else V8(this.image,W)}get placeholderSrc(){return I(this,k0.PLACEHOLDER_SRC)}set placeholderSrc(E){k(this,k0.SRC,E)}get src(){return I(this,k0.SRC)}set src(E){k(this,k0.SRC,E)}}B1.shadowRootOptions={mode:"open"};B1.getTemplateHTML=G8;if(!Y.customElements.get("media-poster-image"))Y.customElements.define("media-poster-image",B1);var B8=B1;var O6=(E,$,W)=>{if(!$.has(E))throw TypeError("Cannot "+W)},S8=(E,$,W)=>{return O6(E,$,"read from private field"),W?W.call(E):$.get(E)},C8=(E,$,W)=>{if($.has(E))throw TypeError("Cannot add the same private member more than once");$ instanceof WeakSet?$.add(E):$.set(E,W)},k8=(E,$,W,Q)=>{return O6(E,$,"write to private field"),Q?Q.call(E,W):$.set(E,W),W},p$;class EQ extends E0{constructor(){super();C8(this,p$,void 0),k8(this,p$,this.shadowRoot.querySelector("slot"))}static get observedAttributes(){return[...super.observedAttributes,Z.MEDIA_PREVIEW_CHAPTER,Z.MEDIA_LANG]}attributeChangedCallback(E,$,W){if(super.attributeChangedCallback(E,$,W),E===Z.MEDIA_PREVIEW_CHAPTER||E===Z.MEDIA_LANG){if(W!==$&&W!=null)if(S8(this,p$).textContent=W,W!==""){let Q=K("chapter: {chapterName}",{chapterName:W});this.setAttribute("aria-valuetext",Q)}else this.removeAttribute("aria-valuetext")}}get mediaPreviewChapter(){return I(this,Z.MEDIA_PREVIEW_CHAPTER)}set mediaPreviewChapter(E){k(this,Z.MEDIA_PREVIEW_CHAPTER,E)}}p$=new WeakMap;if(!Y.customElements.get("media-preview-chapter-display"))Y.customElements.define("media-preview-chapter-display",EQ);var U8=EQ;var h6=(E,$,W)=>{if(!$.has(E))throw TypeError("Cannot "+W)},M$=(E,$,W)=>{return h6(E,$,"read from private field"),W?W.call(E):$.get(E)},y8=(E,$,W)=>{if($.has(E))throw TypeError("Cannot add the same private member more than once");$ instanceof WeakSet?$.add(E):$.set(E,W)},v$=(E,$,W,Q)=>{return h6(E,$,"write to private field"),Q?Q.call(E,W):$.set(E,W),W},U0;function I8(E){return`
    <style>
      :host {
        box-sizing: border-box;
        display: var(--media-control-display, var(--media-preview-thumbnail-display, inline-block));
        overflow: hidden;
      }

      img {
        display: none;
        position: relative;
      }
    </style>
    <img crossorigin loading="eager" decoding="async">
  `}class S1 extends Y.HTMLElement{constructor(){super();if(y8(this,U0,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let E=v(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(E)}}static get observedAttributes(){return[C.MEDIA_CONTROLLER,Z.MEDIA_PREVIEW_IMAGE,Z.MEDIA_PREVIEW_COORDS]}connectedCallback(){var E,$,W;let Q=this.getAttribute(C.MEDIA_CONTROLLER);if(Q)v$(this,U0,(E=this.getRootNode())==null?void 0:E.getElementById(Q)),(W=($=M$(this,U0))==null?void 0:$.associateElement)==null||W.call($,this)}disconnectedCallback(){var E,$;($=(E=M$(this,U0))==null?void 0:E.unassociateElement)==null||$.call(E,this),v$(this,U0,null)}attributeChangedCallback(E,$,W){var Q,q,J,D,X;if([Z.MEDIA_PREVIEW_IMAGE,Z.MEDIA_PREVIEW_COORDS].includes(E))this.update();if(E===C.MEDIA_CONTROLLER){if($)(q=(Q=M$(this,U0))==null?void 0:Q.unassociateElement)==null||q.call(Q,this),v$(this,U0,null);if(W&&this.isConnected)v$(this,U0,(J=this.getRootNode())==null?void 0:J.getElementById(W)),(X=(D=M$(this,U0))==null?void 0:D.associateElement)==null||X.call(D,this)}}get mediaPreviewImage(){return I(this,Z.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(E){k(this,Z.MEDIA_PREVIEW_IMAGE,E)}get mediaPreviewCoords(){let E=this.getAttribute(Z.MEDIA_PREVIEW_COORDS);if(!E)return;return E.split(/\s+/).map(($)=>+$)}set mediaPreviewCoords(E){if(!E){this.removeAttribute(Z.MEDIA_PREVIEW_COORDS);return}this.setAttribute(Z.MEDIA_PREVIEW_COORDS,E.join(" "))}update(){let E=this.mediaPreviewCoords,$=this.mediaPreviewImage;if(!(E&&$))return;let[W,Q,q,J]=E,D=$.split("#")[0],X=getComputedStyle(this),{maxWidth:H,maxHeight:U,minWidth:B,minHeight:y}=X,F=X.getPropertyValue("--media-preview-thumbnail-object-fit").trim()||"contain",L,N;if(F==="fill"){let h0=parseInt(H)/q,T0=parseInt(U)/J,vE=parseInt(B)/q,a0=parseInt(y)/J;L=h0<1?h0:Math.max(h0,vE),N=T0<1?T0:Math.max(T0,a0)}else{let h0=Math.min(parseInt(H)/q,parseInt(U)/J),T0=Math.max(parseInt(B)/q,parseInt(y)/J),a0=h0<1?h0:T0>1?T0:1;L=a0,N=a0}let{style:S}=g(this.shadowRoot,":host"),V=g(this.shadowRoot,"img").style,c=this.shadowRoot.querySelector("img"),i0=Math.min(L,N)<1?"min":"max";S.setProperty(`${i0}-width`,"initial","important"),S.setProperty(`${i0}-height`,"initial","important"),S.width=`${q*L}px`,S.height=`${J*N}px`;let fE=()=>{V.width=`${this.imgWidth*L}px`,V.height=`${this.imgHeight*N}px`,V.display="block"};if(c.src!==D)c.onload=()=>{this.imgWidth=c.naturalWidth,this.imgHeight=c.naturalHeight,fE(),c.onload=null},c.src=D,fE();fE(),V.transform=`translate(-${W*L}px, -${Q*N}px)`}}U0=new WeakMap;S1.shadowRootOptions={mode:"open"};S1.getTemplateHTML=I8;if(!Y.customElements.get("media-preview-thumbnail"))Y.customElements.define("media-preview-thumbnail",S1);var u$=S1;var c6=(E,$,W)=>{if(!$.has(E))throw TypeError("Cannot "+W)},T6=(E,$,W)=>{return c6(E,$,"read from private field"),W?W.call(E):$.get(E)},O8=(E,$,W)=>{if($.has(E))throw TypeError("Cannot add the same private member more than once");$ instanceof WeakSet?$.add(E):$.set(E,W)},h8=(E,$,W,Q)=>{return c6(E,$,"write to private field"),Q?Q.call(E,W):$.set(E,W),W},C1;class $Q extends E0{constructor(){super();O8(this,C1,void 0),h8(this,C1,this.shadowRoot.querySelector("slot")),T6(this,C1).textContent=Z0(0)}static get observedAttributes(){return[...super.observedAttributes,Z.MEDIA_PREVIEW_TIME]}attributeChangedCallback(E,$,W){if(super.attributeChangedCallback(E,$,W),E===Z.MEDIA_PREVIEW_TIME&&W!=null)T6(this,C1).textContent=Z0(parseFloat(W))}get mediaPreviewTime(){return h(this,Z.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(E){w(this,Z.MEDIA_PREVIEW_TIME,E)}}C1=new WeakMap;if(!Y.customElements.get("media-preview-time-display"))Y.customElements.define("media-preview-time-display",$Q);var T8=$Q;var hE={SEEK_OFFSET:"seekoffset"},WQ=30,c8=(E)=>`
  <svg aria-hidden="true" viewBox="0 0 20 24">
    <defs>
      <style>.text{font-size:8px;font-family:Arial-BoldMT, Arial;font-weight:700;}</style>
    </defs>
    <text class="text value" transform="translate(2.18 19.87)">${E}</text>
    <path d="M10 6V3L4.37 7 10 10.94V8a5.54 5.54 0 0 1 1.9 10.48v2.12A7.5 7.5 0 0 0 10 6Z"/>
  </svg>`;function A8(E,$){return`
    <slot name="icon">${c8($.seekOffset)}</slot>
  `}var w8=(E,$)=>{E.setAttribute("aria-label",K("seek back {seekOffset} seconds",{seekOffset:$}))};function g8(){return K("Seek backward")}var j8=0;class k1 extends T{static get observedAttributes(){return[...super.observedAttributes,Z.MEDIA_CURRENT_TIME,hE.SEEK_OFFSET]}connectedCallback(){super.connectedCallback(),this.seekOffset=h(this,hE.SEEK_OFFSET,WQ)}attributeChangedCallback(E,$,W){if(super.attributeChangedCallback(E,$,W),w8(this,this.seekOffset),E===hE.SEEK_OFFSET)this.seekOffset=h(this,hE.SEEK_OFFSET,WQ)}get seekOffset(){return h(this,hE.SEEK_OFFSET,WQ)}set seekOffset(E){w(this,hE.SEEK_OFFSET,E),this.setAttribute("aria-label",K("seek back {seekOffset} seconds",{seekOffset:this.seekOffset})),o1(_1(this,"icon"),this.seekOffset)}get mediaCurrentTime(){return h(this,Z.MEDIA_CURRENT_TIME,j8)}set mediaCurrentTime(E){w(this,Z.MEDIA_CURRENT_TIME,E)}handleClick(){let E=Math.max(this.mediaCurrentTime-this.seekOffset,0),$=new Y.CustomEvent(z.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:E});this.dispatchEvent($)}}k1.getSlotTemplateHTML=A8;k1.getTooltipContentHTML=g8;if(!Y.customElements.get("media-seek-backward-button"))Y.customElements.define("media-seek-backward-button",k1);var p8=k1;var TE={SEEK_OFFSET:"seekoffset"},QQ=30,M8=(E)=>`
  <svg aria-hidden="true" viewBox="0 0 20 24">
    <defs>
      <style>.text{font-size:8px;font-family:Arial-BoldMT, Arial;font-weight:700;}</style>
    </defs>
    <text class="text value" transform="translate(8.9 19.87)">${E}</text>
    <path d="M10 6V3l5.61 4L10 10.94V8a5.54 5.54 0 0 0-1.9 10.48v2.12A7.5 7.5 0 0 1 10 6Z"/>
  </svg>`;function v8(E,$){return`
    <slot name="icon">${M8($.seekOffset)}</slot>
  `}var u8=(E,$)=>{E.setAttribute("aria-label",K("seek forward {seekOffset} seconds",{seekOffset:$}))};function b8(){return K("Seek forward")}var o8=0;class U1 extends T{static get observedAttributes(){return[...super.observedAttributes,Z.MEDIA_CURRENT_TIME,TE.SEEK_OFFSET]}connectedCallback(){super.connectedCallback(),this.seekOffset=h(this,TE.SEEK_OFFSET,QQ)}attributeChangedCallback(E,$,W){if(super.attributeChangedCallback(E,$,W),u8(this,this.seekOffset),E===TE.SEEK_OFFSET)this.seekOffset=h(this,TE.SEEK_OFFSET,QQ)}get seekOffset(){return h(this,TE.SEEK_OFFSET,QQ)}set seekOffset(E){w(this,TE.SEEK_OFFSET,E),this.setAttribute("aria-label",K("seek forward {seekOffset} seconds",{seekOffset:this.seekOffset})),o1(_1(this,"icon"),this.seekOffset)}get mediaCurrentTime(){return h(this,Z.MEDIA_CURRENT_TIME,o8)}set mediaCurrentTime(E){w(this,Z.MEDIA_CURRENT_TIME,E)}handleClick(){let E=this.mediaCurrentTime+this.seekOffset,$=new Y.CustomEvent(z.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:E});this.dispatchEvent($)}}U1.getSlotTemplateHTML=v8;U1.getTooltipContentHTML=b8;if(!Y.customElements.get("media-seek-forward-button"))Y.customElements.define("media-seek-forward-button",U1);var _8=U1;var JQ=(E,$,W)=>{if(!$.has(E))throw TypeError("Cannot "+W)},F0=(E,$,W)=>{return JQ(E,$,"read from private field"),W?W.call(E):$.get(E)},DE=(E,$,W)=>{if($.has(E))throw TypeError("Cannot add the same private member more than once");$ instanceof WeakSet?$.add(E):$.set(E,W)},YQ=(E,$,W,Q)=>{return JQ(E,$,"write to private field"),Q?Q.call(E,W):$.set(E,W),W},s0=(E,$,W)=>{return JQ(E,$,"access private method"),W},cE,y0,m$,DQ,w6,_$,XQ,y1,b$,o$,qQ,l0={REMAINING:"remaining",SHOW_DURATION:"showduration",NO_TOGGLE:"notoggle"},A6=[...Object.values(l0),Z.MEDIA_CURRENT_TIME,Z.MEDIA_DURATION,Z.MEDIA_SEEKABLE],g6=["Enter"," "],m8="&nbsp;/&nbsp;",ZQ=(E,{timesSep:$=m8}={})=>{var W,Q;let q=(W=E.mediaCurrentTime)!=null?W:0,[,J]=(Q=E.mediaSeekable)!=null?Q:[],D=0;if(Number.isFinite(E.mediaDuration))D=E.mediaDuration;else if(Number.isFinite(J))D=J;let X=E.remaining?Z0(0-(D-q)):Z0(q);if(!E.showDuration)return X;return`${X}${$}${Z0(D)}`},n8=(E)=>{var $;let W=E.mediaCurrentTime,[,Q]=($=E.mediaSeekable)!=null?$:[],q=null;if(Number.isFinite(E.mediaDuration))q=E.mediaDuration;else if(Number.isFinite(Q))q=Q;if(W==null||q===null){E.setAttribute("aria-description",K("video not loaded, unknown time."));return}let J=E.remaining?p0(0-(q-W)):p0(W);if(!E.showDuration){E.setAttribute("aria-description",J);return}let D=p0(q),X=K("{currentTime} of {totalTime}",{currentTime:J,totalTime:D});E.setAttribute("aria-description",X)};function d8(E,$){return`
    <slot>${ZQ($)}</slot>
  `}var l8=(E)=>{E.setAttribute("aria-label",K("playback time"))};class n$ extends E0{constructor(){super();DE(this,DQ),DE(this,_$),DE(this,y1),DE(this,o$),DE(this,cE,void 0),DE(this,y0,null),DE(this,m$,(E)=>{let{metaKey:$,altKey:W,key:Q}=E;if($||W||!g6.includes(Q)){this.removeEventListener("keyup",F0(this,y0));return}this.addEventListener("keyup",F0(this,y0))}),YQ(this,cE,this.shadowRoot.querySelector("slot")),F0(this,cE).innerHTML=`${ZQ(this)}`}static get observedAttributes(){return[...super.observedAttributes,...A6,"disabled"]}connectedCallback(){let{style:E}=g(this.shadowRoot,":host(:hover:not([notoggle]))");E.setProperty("cursor","var(--media-cursor, pointer)"),E.setProperty("background","var(--media-control-hover-background, rgba(50 50 70 / .7))"),this.setAttribute("aria-label",K("playback time")),s0(this,y1,b$).call(this),super.connectedCallback()}toggleTimeDisplay(){if(this.noToggle)return;if(this.hasAttribute("remaining"))this.removeAttribute("remaining");else this.setAttribute("remaining","")}disconnectedCallback(){this.disable(),s0(this,_$,XQ).call(this),super.disconnectedCallback()}attributeChangedCallback(E,$,W){if(l8(this),A6.includes(E))this.update();else if(E==="disabled"&&W!==$)if(W==null)s0(this,y1,b$).call(this);else s0(this,o$,qQ).call(this);else if(E===l0.NO_TOGGLE&&W!==$)if(this.noToggle)s0(this,o$,qQ).call(this);else s0(this,y1,b$).call(this);super.attributeChangedCallback(E,$,W)}enable(){if(!this.noToggle)this.tabIndex=0}disable(){this.tabIndex=-1}get remaining(){return x(this,l0.REMAINING)}set remaining(E){P(this,l0.REMAINING,E)}get showDuration(){return x(this,l0.SHOW_DURATION)}set showDuration(E){P(this,l0.SHOW_DURATION,E)}get noToggle(){return x(this,l0.NO_TOGGLE)}set noToggle(E){P(this,l0.NO_TOGGLE,E)}get mediaDuration(){return h(this,Z.MEDIA_DURATION)}set mediaDuration(E){w(this,Z.MEDIA_DURATION,E)}get mediaCurrentTime(){return h(this,Z.MEDIA_CURRENT_TIME)}set mediaCurrentTime(E){w(this,Z.MEDIA_CURRENT_TIME,E)}get mediaSeekable(){let E=this.getAttribute(Z.MEDIA_SEEKABLE);if(!E)return;return E.split(":").map(($)=>+$)}set mediaSeekable(E){if(E==null){this.removeAttribute(Z.MEDIA_SEEKABLE);return}this.setAttribute(Z.MEDIA_SEEKABLE,E.join(":"))}update(){let E=ZQ(this);if(n8(this),E!==F0(this,cE).innerHTML)F0(this,cE).innerHTML=E}}cE=new WeakMap;y0=new WeakMap;m$=new WeakMap;DQ=new WeakSet;w6=function(){if(F0(this,y0))return;YQ(this,y0,(E)=>{let{key:$}=E;if(!g6.includes($)){this.removeEventListener("keyup",F0(this,y0));return}this.toggleTimeDisplay()}),this.addEventListener("keydown",F0(this,m$)),this.addEventListener("click",this.toggleTimeDisplay)};_$=new WeakSet;XQ=function(){if(F0(this,y0))this.removeEventListener("keyup",F0(this,y0)),this.removeEventListener("keydown",F0(this,m$)),this.removeEventListener("click",this.toggleTimeDisplay),YQ(this,y0,null)};y1=new WeakSet;b$=function(){if(!this.noToggle&&!this.hasAttribute("disabled"))this.setAttribute("role","button"),this.enable(),s0(this,DQ,w6).call(this)};o$=new WeakSet;qQ=function(){this.removeAttribute("role"),this.disable(),s0(this,_$,XQ).call(this)};n$.getSlotTemplateHTML=d8;if(!Y.customElements.get("media-time-display"))Y.customElements.define("media-time-display",n$);var s8=n$;var j6=(E,$,W)=>{if(!$.has(E))throw TypeError("Cannot "+W)},l=(E,$,W)=>{return j6(E,$,"read from private field"),W?W.call(E):$.get(E)},I0=(E,$,W)=>{if($.has(E))throw TypeError("Cannot add the same private member more than once");$ instanceof WeakSet?$.add(E):$.set(E,W)},q0=(E,$,W,Q)=>{return j6(E,$,"write to private field"),Q?Q.call(E,W):$.set(E,W),W},r8=(E,$,W,Q)=>({set _(q){q0(E,$,q,W)},get _(){return l(E,$,Q)}}),AE,d$,wE,I1,l$,s$,r$,gE,XE,i$;class fQ{constructor(E,$,W){I0(this,AE,void 0),I0(this,d$,void 0),I0(this,wE,void 0),I0(this,I1,void 0),I0(this,l$,void 0),I0(this,s$,void 0),I0(this,r$,void 0),I0(this,gE,void 0),I0(this,XE,0),I0(this,i$,(Q=performance.now())=>{q0(this,XE,requestAnimationFrame(l(this,i$))),q0(this,I1,performance.now()-l(this,wE));let q=1000/this.fps;if(l(this,I1)>q){q0(this,wE,Q-l(this,I1)%q);let J=1000/((Q-l(this,d$))/++r8(this,l$)._),D=(Q-l(this,s$))/1000/this.duration,X=l(this,r$)+D*this.playbackRate;if(X-l(this,AE).valueAsNumber>0)q0(this,gE,this.playbackRate/this.duration/J);else q0(this,gE,0.995*l(this,gE)),X=l(this,AE).valueAsNumber+l(this,gE);this.callback(X)}}),q0(this,AE,E),this.callback=$,this.fps=W}start(){if(l(this,XE)!==0)return;q0(this,wE,performance.now()),q0(this,d$,l(this,wE)),q0(this,l$,0),l(this,i$).call(this)}stop(){if(l(this,XE)===0)return;cancelAnimationFrame(l(this,XE)),q0(this,XE,0)}update({start:E,duration:$,playbackRate:W}){let Q=E-l(this,AE).valueAsNumber,q=Math.abs($-this.duration);if(Q>0||Q<-0.5/$||q>=0.5)this.callback(E);q0(this,r$,E),q0(this,s$,performance.now()),this.duration=$,this.playbackRate=W}}AE=new WeakMap;d$=new WeakMap;wE=new WeakMap;I1=new WeakMap;l$=new WeakMap;s$=new WeakMap;r$=new WeakMap;gE=new WeakMap;XE=new WeakMap;i$=new WeakMap;var FQ=(E,$,W)=>{if(!$.has(E))throw TypeError("Cannot "+W)},j=(E,$,W)=>{return FQ(E,$,"read from private field"),W?W.call(E):$.get(E)},m=(E,$,W)=>{if($.has(E))throw TypeError("Cannot add the same private member more than once");$ instanceof WeakSet?$.add(E):$.set(E,W)},J0=(E,$,W,Q)=>{return FQ(E,$,"write to private field"),Q?Q.call(E,W):$.set(E,W),W},Y0=(E,$,W)=>{return FQ(E,$,"access private method"),W},jE,r0,e$,h1,EW,t$,T1,c1,pE,ME,O1,zQ,p6,KQ,$W,RQ,WW,xQ,QW,PQ,HQ,M6,A1,qW,LQ,v6,i8=(E)=>{let $=E.range,W=p0(+u6(E)),Q=p0(+E.mediaSeekableEnd),q=!(W&&Q)?K("video not loaded, unknown time."):K("{currentTime} of {totalTime}",{currentTime:W,totalTime:Q});$.setAttribute("aria-valuetext",q)};function a8(E){return`
    <style>
      :host {
        --media-box-border-radius: 4px;
        --media-box-padding-left: 10px;
        --media-box-padding-right: 10px;
        --media-preview-border-radius: var(--media-box-border-radius);
        --media-box-arrow-offset: var(--media-box-border-radius);
        --_control-background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        --_preview-background: var(--media-preview-background, var(--_control-background));

        
        contain: layout;
      }

      #buffered {
        background: var(--media-time-range-buffered-color, rgb(255 255 255 / .4));
        position: absolute;
        height: 100%;
        will-change: width;
      }

      #preview-rail,
      #current-rail {
        width: 100%;
        position: absolute;
        left: 0;
        bottom: 100%;
        pointer-events: none;
        will-change: transform;
      }

      [part~="box"] {
        width: min-content;
        
        position: absolute;
        bottom: 100%;
        flex-direction: column;
        align-items: center;
        transform: translateX(-50%);
      }

      [part~="current-box"] {
        display: var(--media-current-box-display, var(--media-box-display, flex));
        margin: var(--media-current-box-margin, var(--media-box-margin, 0 0 5px));
        visibility: hidden;
      }

      [part~="preview-box"] {
        display: var(--media-preview-box-display, var(--media-box-display, flex));
        margin: var(--media-preview-box-margin, var(--media-box-margin, 0 0 5px));
        transition-property: var(--media-preview-transition-property, visibility, opacity);
        transition-duration: var(--media-preview-transition-duration-out, .25s);
        transition-delay: var(--media-preview-transition-delay-out, 0s);
        visibility: hidden;
        opacity: 0;
      }

      :host(:is([${Z.MEDIA_PREVIEW_IMAGE}], [${Z.MEDIA_PREVIEW_TIME}])[dragging]) [part~="preview-box"] {
        transition-duration: var(--media-preview-transition-duration-in, .5s);
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
        opacity: 1;
      }

      @media (hover: hover) {
        :host(:is([${Z.MEDIA_PREVIEW_IMAGE}], [${Z.MEDIA_PREVIEW_TIME}]):hover) [part~="preview-box"] {
          transition-duration: var(--media-preview-transition-duration-in, .5s);
          transition-delay: var(--media-preview-transition-delay-in, .25s);
          visibility: visible;
          opacity: 1;
        }
      }

      media-preview-thumbnail,
      ::slotted(media-preview-thumbnail) {
        visibility: hidden;
        
        transition: visibility 0s .25s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-thumbnail-background, var(--_preview-background));
        box-shadow: var(--media-preview-thumbnail-box-shadow, 0 0 4px rgb(0 0 0 / .2));
        max-width: var(--media-preview-thumbnail-max-width, 180px);
        max-height: var(--media-preview-thumbnail-max-height, 160px);
        min-width: var(--media-preview-thumbnail-min-width, 120px);
        min-height: var(--media-preview-thumbnail-min-height, 80px);
        border: var(--media-preview-thumbnail-border);
        border-radius: var(--media-preview-thumbnail-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius) 0 0);
      }

      :host([${Z.MEDIA_PREVIEW_IMAGE}][dragging]) media-preview-thumbnail,
      :host([${Z.MEDIA_PREVIEW_IMAGE}][dragging]) ::slotted(media-preview-thumbnail) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
      }

      @media (hover: hover) {
        :host([${Z.MEDIA_PREVIEW_IMAGE}]:hover) media-preview-thumbnail,
        :host([${Z.MEDIA_PREVIEW_IMAGE}]:hover) ::slotted(media-preview-thumbnail) {
          transition-delay: var(--media-preview-transition-delay-in, .25s);
          visibility: visible;
        }

        :host([${Z.MEDIA_PREVIEW_TIME}]:hover) {
          --media-time-range-hover-display: block;
        }
      }

      media-preview-chapter-display,
      ::slotted(media-preview-chapter-display) {
        font-size: var(--media-font-size, 13px);
        line-height: 17px;
        min-width: 0;
        visibility: hidden;
        
        transition: min-width 0s, border-radius 0s, margin 0s, padding 0s, visibility 0s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-chapter-background, var(--_preview-background));
        border-radius: var(--media-preview-chapter-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius)
          var(--media-preview-border-radius) var(--media-preview-border-radius));
        padding: var(--media-preview-chapter-padding, 3.5px 9px);
        margin: var(--media-preview-chapter-margin, 0 0 5px);
        text-shadow: var(--media-preview-chapter-text-shadow, 0 0 4px rgb(0 0 0 / .75));
      }

      :host([${Z.MEDIA_PREVIEW_IMAGE}]) media-preview-chapter-display,
      :host([${Z.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-chapter-display) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        border-radius: var(--media-preview-chapter-border-radius, 0);
        padding: var(--media-preview-chapter-padding, 3.5px 9px 0);
        margin: var(--media-preview-chapter-margin, 0);
        min-width: 100%;
      }

      media-preview-chapter-display[${Z.MEDIA_PREVIEW_CHAPTER}],
      ::slotted(media-preview-chapter-display[${Z.MEDIA_PREVIEW_CHAPTER}]) {
        visibility: visible;
      }

      media-preview-chapter-display:not([aria-valuetext]),
      ::slotted(media-preview-chapter-display:not([aria-valuetext])) {
        display: none;
      }

      media-preview-time-display,
      ::slotted(media-preview-time-display),
      media-time-display,
      ::slotted(media-time-display) {
        font-size: var(--media-font-size, 13px);
        line-height: 17px;
        min-width: 0;
        
        transition: min-width 0s, border-radius 0s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-time-background, var(--_preview-background));
        border-radius: var(--media-preview-time-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius)
          var(--media-preview-border-radius) var(--media-preview-border-radius));
        padding: var(--media-preview-time-padding, 3.5px 9px);
        margin: var(--media-preview-time-margin, 0);
        text-shadow: var(--media-preview-time-text-shadow, 0 0 4px rgb(0 0 0 / .75));
        transform: translateX(min(
          max(calc(50% - var(--_box-width) / 2),
          calc(var(--_box-shift, 0))),
          calc(var(--_box-width) / 2 - 50%)
        ));
      }

      :host([${Z.MEDIA_PREVIEW_IMAGE}]) media-preview-time-display,
      :host([${Z.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-time-display) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        border-radius: var(--media-preview-time-border-radius,
          0 0 var(--media-preview-border-radius) var(--media-preview-border-radius));
        min-width: 100%;
      }

      :host([${Z.MEDIA_PREVIEW_TIME}]:hover) {
        --media-time-range-hover-display: block;
      }

      [part~="arrow"],
      ::slotted([part~="arrow"]) {
        display: var(--media-box-arrow-display, inline-block);
        transform: translateX(min(
          max(calc(50% - var(--_box-width) / 2 + var(--media-box-arrow-offset)),
          calc(var(--_box-shift, 0))),
          calc(var(--_box-width) / 2 - 50% - var(--media-box-arrow-offset))
        ));
        
        border-color: transparent;
        border-top-color: var(--media-box-arrow-background, var(--_control-background));
        border-width: var(--media-box-arrow-border-width,
          var(--media-box-arrow-height, 5px) var(--media-box-arrow-width, 6px) 0);
        border-style: solid;
        justify-content: center;
        height: 0;
      }
    </style>
    <div id="preview-rail">
      <slot name="preview" part="box preview-box">
        <media-preview-thumbnail>
          <template shadowrootmode="${u$.shadowRootOptions.mode}">
            ${u$.getTemplateHTML({})}
          </template>
        </media-preview-thumbnail>
        <media-preview-chapter-display></media-preview-chapter-display>
        <media-preview-time-display></media-preview-time-display>
        <slot name="preview-arrow"><div part="arrow"></div></slot>
      </slot>
    </div>
    <div id="current-rail">
      <slot name="current" part="box current-box">
        
      </slot>
    </div>
  `}var a$=(E,$=E.mediaCurrentTime)=>{let W=Number.isFinite(E.mediaSeekableStart)?E.mediaSeekableStart:0,Q=Number.isFinite(E.mediaDuration)?E.mediaDuration:E.mediaSeekableEnd;if(Number.isNaN(Q))return 0;let q=($-W)/(Q-W);return Math.max(0,Math.min(q,1))},u6=(E,$=E.range.valueAsNumber)=>{let W=Number.isFinite(E.mediaSeekableStart)?E.mediaSeekableStart:0,Q=Number.isFinite(E.mediaDuration)?E.mediaDuration:E.mediaSeekableEnd;if(Number.isNaN(Q))return 0;return $*(Q-W)+W};class w1 extends V0{constructor(){super();m(this,zQ),m(this,$W),m(this,WW),m(this,QW),m(this,HQ),m(this,A1),m(this,LQ),m(this,jE,null),m(this,r0,void 0),m(this,e$,void 0),m(this,h1,void 0),m(this,EW,void 0),m(this,t$,void 0),m(this,T1,void 0),m(this,c1,void 0),m(this,pE,void 0),m(this,ME,void 0),m(this,O1,()=>{if(Y0(this,zQ,p6).call(this))j(this,r0).start();else j(this,r0).stop()}),m(this,KQ,(W)=>{if(this.dragging)return;if(HE(W))this.range.valueAsNumber=W;if(!j(this,ME))this.updateBar()}),this.shadowRoot.querySelector("#track").insertAdjacentHTML("afterbegin",'<div id="buffered" part="buffered"></div>'),J0(this,e$,this.shadowRoot.querySelectorAll('[part~="box"]')),J0(this,EW,this.shadowRoot.querySelector('[part~="preview-box"]')),J0(this,t$,this.shadowRoot.querySelector('[part~="current-box"]'));let $=getComputedStyle(this);J0(this,T1,parseInt($.getPropertyValue("--media-box-padding-left"))),J0(this,c1,parseInt($.getPropertyValue("--media-box-padding-right"))),J0(this,r0,new fQ(this.range,j(this,KQ),60))}static get observedAttributes(){return[...super.observedAttributes,Z.MEDIA_PAUSED,Z.MEDIA_DURATION,Z.MEDIA_SEEKABLE,Z.MEDIA_CURRENT_TIME,Z.MEDIA_PREVIEW_IMAGE,Z.MEDIA_PREVIEW_TIME,Z.MEDIA_PREVIEW_CHAPTER,Z.MEDIA_BUFFERED,Z.MEDIA_PLAYBACK_RATE,Z.MEDIA_LOADING,Z.MEDIA_ENDED]}connectedCallback(){var E;super.connectedCallback(),this.range.setAttribute("aria-label",K("seek")),j(this,O1).call(this),J0(this,jE,this.getRootNode()),(E=j(this,jE))==null||E.addEventListener("transitionstart",this)}disconnectedCallback(){var E;super.disconnectedCallback(),j(this,r0).stop(),(E=j(this,jE))==null||E.removeEventListener("transitionstart",this),J0(this,jE,null)}attributeChangedCallback(E,$,W){if(super.attributeChangedCallback(E,$,W),$==W)return;if(E===Z.MEDIA_CURRENT_TIME||E===Z.MEDIA_PAUSED||E===Z.MEDIA_ENDED||E===Z.MEDIA_LOADING||E===Z.MEDIA_DURATION||E===Z.MEDIA_SEEKABLE)j(this,r0).update({start:a$(this),duration:this.mediaSeekableEnd-this.mediaSeekableStart,playbackRate:this.mediaPlaybackRate}),j(this,O1).call(this),i8(this);else if(E===Z.MEDIA_BUFFERED)this.updateBufferedBar();if(E===Z.MEDIA_DURATION||E===Z.MEDIA_SEEKABLE)this.mediaChaptersCues=j(this,pE),this.updateBar()}get mediaChaptersCues(){return j(this,pE)}set mediaChaptersCues(E){var $;J0(this,pE,E),this.updateSegments(($=j(this,pE))==null?void 0:$.map((W)=>({start:a$(this,W.startTime),end:a$(this,W.endTime)})))}get mediaPaused(){return x(this,Z.MEDIA_PAUSED)}set mediaPaused(E){P(this,Z.MEDIA_PAUSED,E)}get mediaLoading(){return x(this,Z.MEDIA_LOADING)}set mediaLoading(E){P(this,Z.MEDIA_LOADING,E)}get mediaDuration(){return h(this,Z.MEDIA_DURATION)}set mediaDuration(E){w(this,Z.MEDIA_DURATION,E)}get mediaCurrentTime(){return h(this,Z.MEDIA_CURRENT_TIME)}set mediaCurrentTime(E){w(this,Z.MEDIA_CURRENT_TIME,E)}get mediaPlaybackRate(){return h(this,Z.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(E){w(this,Z.MEDIA_PLAYBACK_RATE,E)}get mediaBuffered(){let E=this.getAttribute(Z.MEDIA_BUFFERED);if(!E)return[];return E.split(" ").map(($)=>$.split(":").map((W)=>+W))}set mediaBuffered(E){if(!E){this.removeAttribute(Z.MEDIA_BUFFERED);return}let $=E.map((W)=>W.join(":")).join(" ");this.setAttribute(Z.MEDIA_BUFFERED,$)}get mediaSeekable(){let E=this.getAttribute(Z.MEDIA_SEEKABLE);if(!E)return;return E.split(":").map(($)=>+$)}set mediaSeekable(E){if(E==null){this.removeAttribute(Z.MEDIA_SEEKABLE);return}this.setAttribute(Z.MEDIA_SEEKABLE,E.join(":"))}get mediaSeekableEnd(){var E;let[,$=this.mediaDuration]=(E=this.mediaSeekable)!=null?E:[];return $}get mediaSeekableStart(){var E;let[$=0]=(E=this.mediaSeekable)!=null?E:[];return $}get mediaPreviewImage(){return I(this,Z.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(E){k(this,Z.MEDIA_PREVIEW_IMAGE,E)}get mediaPreviewTime(){return h(this,Z.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(E){w(this,Z.MEDIA_PREVIEW_TIME,E)}get mediaEnded(){return x(this,Z.MEDIA_ENDED)}set mediaEnded(E){P(this,Z.MEDIA_ENDED,E)}updateBar(){super.updateBar(),this.updateBufferedBar(),this.updateCurrentBox()}updateBufferedBar(){var E;let $=this.mediaBuffered;if(!$.length)return;let W;if(!this.mediaEnded){let q=this.mediaCurrentTime,[,J=this.mediaSeekableStart]=(E=$.find(([D,X])=>D<=q&&q<=X))!=null?E:[];W=a$(this,J)}else W=1;let{style:Q}=g(this.shadowRoot,"#buffered");Q.setProperty("width",`${W*100}%`)}updateCurrentBox(){if(!this.shadowRoot.querySelector('slot[name="current"]').assignedElements().length)return;let $=g(this.shadowRoot,"#current-rail"),W=g(this.shadowRoot,'[part~="current-box"]'),Q=Y0(this,$W,RQ).call(this,j(this,t$)),q=Y0(this,WW,xQ).call(this,Q,this.range.valueAsNumber),J=Y0(this,QW,PQ).call(this,Q,this.range.valueAsNumber);$.style.transform=`translateX(${q})`,$.style.setProperty("--_range-width",`${Q.range.width}`),W.style.setProperty("--_box-shift",`${J}`),W.style.setProperty("--_box-width",`${Q.box.width}px`),W.style.setProperty("visibility","initial")}handleEvent(E){switch(super.handleEvent(E),E.type){case"input":Y0(this,LQ,v6).call(this);break;case"pointermove":Y0(this,HQ,M6).call(this,E);break;case"pointerup":if(j(this,ME))J0(this,ME,!1);break;case"pointerdown":J0(this,ME,!0);break;case"pointerleave":Y0(this,A1,qW).call(this,null);break;case"transitionstart":if(R0(E.target,this))setTimeout(()=>j(this,O1).call(this),0);break}}}jE=new WeakMap;r0=new WeakMap;e$=new WeakMap;h1=new WeakMap;EW=new WeakMap;t$=new WeakMap;T1=new WeakMap;c1=new WeakMap;pE=new WeakMap;ME=new WeakMap;O1=new WeakMap;zQ=new WeakSet;p6=function(){return this.isConnected&&!this.mediaPaused&&!this.mediaLoading&&!this.mediaEnded&&this.mediaSeekableEnd>0&&m1(this)};KQ=new WeakMap;$W=new WeakSet;RQ=function(E){var $;let Q=(($=this.getAttribute("bounds")?M0(this,`#${this.getAttribute("bounds")}`):this.parentElement)!=null?$:this).getBoundingClientRect(),q=this.range.getBoundingClientRect(),J=E.offsetWidth,D=-(q.left-Q.left-J/2),X=Q.right-q.left-J/2;return{box:{width:J,min:D,max:X},bounds:Q,range:q}};WW=new WeakSet;xQ=function(E,$){let W=`${$*100}%`,{width:Q,min:q,max:J}=E.box;if(!Q)return W;if(!Number.isNaN(q))W=`max(${`calc(1 / var(--_range-width) * 100 * ${q}% + var(--media-box-padding-left))`}, ${W})`;if(!Number.isNaN(J)){let X=`calc(1 / var(--_range-width) * 100 * ${J}% - var(--media-box-padding-right))`;W=`min(${W}, ${X})`}return W};QW=new WeakSet;PQ=function(E,$){let{width:W,min:Q,max:q}=E.box,J=$*E.range.width;if(J<Q+j(this,T1)){let D=E.range.left-E.bounds.left-j(this,T1);return`${J-W/2+D}px`}if(J>q-j(this,c1)){let D=E.bounds.right-E.range.right-j(this,c1);return`${J+W/2-D-E.range.width}px`}return 0};HQ=new WeakSet;M6=function(E){let $=[...j(this,e$)].some((B)=>E.composedPath().includes(B));if(!this.dragging&&($||!E.composedPath().includes(this))){Y0(this,A1,qW).call(this,null);return}let W=this.mediaSeekableEnd;if(!W)return;let Q=g(this.shadowRoot,"#preview-rail"),q=g(this.shadowRoot,'[part~="preview-box"]'),J=Y0(this,$W,RQ).call(this,j(this,EW)),D=(E.clientX-J.range.left)/J.range.width;D=Math.max(0,Math.min(1,D));let X=Y0(this,WW,xQ).call(this,J,D),H=Y0(this,QW,PQ).call(this,J,D);Q.style.transform=`translateX(${X})`,Q.style.setProperty("--_range-width",`${J.range.width}`),q.style.setProperty("--_box-shift",`${H}`),q.style.setProperty("--_box-width",`${J.box.width}px`);let U=Math.round(j(this,h1))-Math.round(D*W);if(Math.abs(U)<1&&D>0.01&&D<0.99)return;J0(this,h1,D*W),Y0(this,A1,qW).call(this,j(this,h1))};A1=new WeakSet;qW=function(E){this.dispatchEvent(new Y.CustomEvent(z.MEDIA_PREVIEW_REQUEST,{composed:!0,bubbles:!0,detail:E}))};LQ=new WeakSet;v6=function(){j(this,r0).stop();let E=u6(this);this.dispatchEvent(new Y.CustomEvent(z.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:E}))};w1.shadowRootOptions={mode:"open"};w1.getContainerTemplateHTML=a8;if(!Y.customElements.get("media-time-range"))Y.customElements.define("media-time-range",w1);var t8=w1;var e8=(E,$,W)=>{if(!$.has(E))throw TypeError("Cannot "+W)},b6=(E,$,W)=>{return e8(E,$,"read from private field"),W?W.call(E):$.get(E)},EZ=(E,$,W)=>{if($.has(E))throw TypeError("Cannot add the same private member more than once");$ instanceof WeakSet?$.add(E):$.set(E,W)},ZW,$Z=1,WZ=(E)=>{if(E.mediaMuted)return 0;return E.mediaVolume},QZ=(E)=>`${Math.round(E*100)}%`;class GQ extends V0{constructor(){super(...arguments);EZ(this,ZW,()=>{let E=this.range.value,$=new Y.CustomEvent(z.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:E});this.dispatchEvent($)})}static get observedAttributes(){return[...super.observedAttributes,Z.MEDIA_VOLUME,Z.MEDIA_MUTED,Z.MEDIA_VOLUME_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),this.range.setAttribute("aria-label",K("volume")),this.range.addEventListener("input",b6(this,ZW))}disconnectedCallback(){this.range.removeEventListener("input",b6(this,ZW)),super.disconnectedCallback()}attributeChangedCallback(E,$,W){if(super.attributeChangedCallback(E,$,W),E===Z.MEDIA_VOLUME||E===Z.MEDIA_MUTED)this.range.valueAsNumber=WZ(this),this.range.setAttribute("aria-valuetext",QZ(this.range.valueAsNumber)),this.updateBar()}get mediaVolume(){return h(this,Z.MEDIA_VOLUME,$Z)}set mediaVolume(E){w(this,Z.MEDIA_VOLUME,E)}get mediaMuted(){return x(this,Z.MEDIA_MUTED)}set mediaMuted(E){P(this,Z.MEDIA_MUTED,E)}get mediaVolumeUnavailable(){return I(this,Z.MEDIA_VOLUME_UNAVAILABLE)}set mediaVolumeUnavailable(E){k(this,Z.MEDIA_VOLUME_UNAVAILABLE,E)}}ZW=new WeakMap;if(!Y.customElements.get("media-volume-range"))Y.customElements.define("media-volume-range",GQ);var qZ=GQ;function ZZ(E){return`
      <style>
        :host {
          min-width: 4ch;
          padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
          width: 100%;
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 1rem;
          font-weight: var(--media-button-font-weight, normal);
        }

        #checked-indicator {
          display: none;
        }

        :host([${Z.MEDIA_LOOP}]) #checked-indicator {
          display: block;
        }
      </style>
      
      <span id="icon">
     </span>

      <div id="checked-indicator">
        <svg aria-hidden="true" viewBox="0 1 24 24" part="checked-indicator indicator">
          <path d="m10 15.17 9.193-9.191 1.414 1.414-10.606 10.606-6.364-6.364 1.414-1.414 4.95 4.95Z"/>
        </svg>
      </div>
    `}function JZ(){return K("Loop")}class g1 extends T{constructor(){super(...arguments);this.container=null}static get observedAttributes(){return[...super.observedAttributes,Z.MEDIA_LOOP]}connectedCallback(){var E;if(super.connectedCallback(),this.setAttribute("role","switch"),this.container=((E=this.shadowRoot)==null?void 0:E.querySelector("#icon"))||null,this.container)this.container.textContent=K("Loop")}attributeChangedCallback(E,$,W){if(super.attributeChangedCallback(E,$,W),E===Z.MEDIA_LOOP&&this.container)this.setAttribute("aria-checked",this.mediaLoop?"true":"false")}get mediaLoop(){return x(this,Z.MEDIA_LOOP)}set mediaLoop(E){P(this,Z.MEDIA_LOOP,E)}handleClick(){let E=!this.mediaLoop,$=new Y.CustomEvent(z.MEDIA_LOOP_REQUEST,{composed:!0,bubbles:!0,detail:E});this.dispatchEvent($)}}g1.getSlotTemplateHTML=ZZ;g1.getTooltipContentHTML=JZ;if(!Y.customElements.get("media-loop-button"))Y.customElements.define("media-loop-button",g1);var YZ=g1;export{Zq as timeUtils,K as t,rQ as constants,qZ as MediaVolumeRange,K$ as MediaTooltip,t8 as MediaTimeRange,s8 as MediaTimeDisplay,k5 as MediaTextDisplay,_8 as MediaSeekForwardButton,p8 as MediaSeekBackwardButton,T8 as MediaPreviewTimeDisplay,u$ as MediaPreviewThumbnail,U8 as MediaPreviewChapterDisplay,B8 as MediaPosterImage,H8 as MediaPlaybackRateButton,P8 as MediaPlayButton,Y8 as MediaPipButton,q8 as MediaMuteButton,YZ as MediaLoopButton,e5 as MediaLoadingIndicator,i5 as MediaLiveButton,O4 as MediaKeyboardShortcutsDialog,d1 as MediaGestureReceiver,n5 as MediaFullscreenButton,p5 as MediaErrorDialog,O5 as MediaDurationDisplay,a4 as MediaController,V5 as MediaControlBar,V4 as MediaContainer,P5 as MediaChromeRange,C4 as MediaChromeDialog,W5 as MediaChromeButton,F5 as MediaCastButton,f5 as MediaCaptionsButton,Z5 as MediaAirplayButton};
