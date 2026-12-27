(function(){var e=Object.defineProperty,t=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(e){throw n=[e],e}},n=(t,n)=>{let r={};for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n||e(r,Symbol.toStringTag,{value:`Module`}),r},r,i=t((()=>{r=()=>void 0}));
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function a(){if(typeof self<`u`)return self;if(typeof window<`u`)return window;if(typeof global<`u`)return global;throw Error(`Unable to locate global object.`)}
/**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function o(){return typeof navigator<`u`&&typeof navigator.userAgent==`string`?navigator.userAgent:``}function s(){return typeof window<`u`&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(o())}function c(){return typeof navigator<`u`&&navigator.userAgent===`Cloudflare-Workers`}function l(){let e=typeof chrome==`object`?chrome.runtime:typeof browser==`object`?browser.runtime:void 0;return typeof e==`object`&&e.id!==void 0}function u(){return typeof navigator==`object`&&navigator.product===`ReactNative`}function d(){let e=o();return e.indexOf(`MSIE `)>=0||e.indexOf(`Trident/`)>=0}function f(){try{return typeof indexedDB==`object`}catch{return!1}}function p(){return new Promise((e,t)=>{try{let n=!0,r=`validate-browser-context-for-indexeddb-analytics-module`,i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(r),e(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{t(i.error?.message||``)}}catch(e){t(e)}})}
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function ee(e,t){try{let n=0,r=``;for(;n<e.length;){let i=e.indexOf(`{$`,n);if(i===-1){r+=e.substring(n);break}let a=e.indexOf(`}`,i+2);if(a===-1){r+=e.substring(n);break}let o=e.substring(i+2,a),s=t[o];r+=e.substring(n,i)+(s==null?`<${o}?>`:String(s)),n=a+1}return r}catch{return e}}
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function te(e){for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t))return!1;return!0}function m(e,t){if(e===t)return!0;let n=Object.keys(e),r=Object.keys(t);for(let i of n){if(!r.includes(i))return!1;let n=e[i],a=t[i];if(ne(n)&&ne(a)){if(!m(n,a))return!1}else if(n!==a)return!1}for(let e of r)if(!n.includes(e))return!1;return!0}function ne(e){return typeof e==`object`&&!!e}
/**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function h(e){let t=[];for(let[n,r]of Object.entries(e))Array.isArray(r)?r.forEach(e=>{t.push(encodeURIComponent(n)+`=`+encodeURIComponent(e))}):t.push(encodeURIComponent(n)+`=`+encodeURIComponent(r));return t.length?`&`+t.join(`&`):``}function g(e){let t={};return e.replace(/^\?/,``).split(`&`).forEach(e=>{if(e){let[n,r]=e.split(`=`);t[decodeURIComponent(n)]=decodeURIComponent(r)}}),t}function _(e){let t=e.indexOf(`?`);if(!t)return``;let n=e.indexOf(`#`,t);return e.substring(t,n>0?n:void 0)}
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function re(e,t){let n=new Ee(e,t);return n.subscribe.bind(n)}function ie(e,t){if(typeof e!=`object`||!e)return!1;for(let n of t)if(n in e&&typeof e[n]==`function`)return!0;return!1}function ae(){}
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function v(e){return e&&e._delegate?e._delegate:e}
/**
* @license
* Copyright 2025 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function oe(e){try{return(e.startsWith(`http://`)||e.startsWith(`https://`)?new URL(e).hostname:e).endsWith(`.cloudworkstations.dev`)}catch{return!1}}async function se(e){return(await fetch(e,{credentials:`include`})).ok}var ce,le,ue,de,fe,pe,me,he,ge,_e,ve,ye,be,xe,Se,Ce,we,Te,Ee,De=t((()=>{i(),ce=function(e){let t=[],n=0;for(let r=0;r<e.length;r++){let i=e.charCodeAt(r);i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=i&63|128):(i&64512)==55296&&r+1<e.length&&(e.charCodeAt(r+1)&64512)==56320?(i=65536+((i&1023)<<10)+(e.charCodeAt(++r)&1023),t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=i&63|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=i&63|128)}return t},le=function(e){let t=[],n=0,r=0;for(;n<e.length;){let i=e[n++];if(i<128)t[r++]=String.fromCharCode(i);else if(i>191&&i<224){let a=e[n++];t[r++]=String.fromCharCode((i&31)<<6|a&63)}else if(i>239&&i<365){let a=e[n++],o=e[n++],s=e[n++],c=((i&7)<<18|(a&63)<<12|(o&63)<<6|s&63)-65536;t[r++]=String.fromCharCode(55296+(c>>10)),t[r++]=String.fromCharCode(56320+(c&1023))}else{let a=e[n++],o=e[n++];t[r++]=String.fromCharCode((i&15)<<12|(a&63)<<6|o&63)}}return t.join(``)},ue={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789`,get ENCODED_VALS(){return this.ENCODED_VALS_BASE+`+/=`},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+`-_.`},HAS_NATIVE_SUPPORT:typeof atob==`function`,encodeByteArray(e,t){if(!Array.isArray(e))throw Error(`encodeByteArray takes an array as a parameter`);this.init_();let n=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let t=0;t<e.length;t+=3){let i=e[t],a=t+1<e.length,o=a?e[t+1]:0,s=t+2<e.length,c=s?e[t+2]:0,l=i>>2,u=(i&3)<<4|o>>4,d=(o&15)<<2|c>>6,f=c&63;s||(f=64,a||(d=64)),r.push(n[l],n[u],n[d],n[f])}return r.join(``)},encodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(e):this.encodeByteArray(ce(e),t)},decodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(e):le(this.decodeStringToByteArray(e,t))},decodeStringToByteArray(e,t){this.init_();let n=t?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let t=0;t<e.length;){let i=n[e.charAt(t++)],a=t<e.length?n[e.charAt(t)]:0;++t;let o=t<e.length?n[e.charAt(t)]:64;++t;let s=t<e.length?n[e.charAt(t)]:64;if(++t,i==null||a==null||o==null||s==null)throw new de;let c=i<<2|a>>4;if(r.push(c),o!==64){let e=a<<4&240|o>>2;if(r.push(e),s!==64){let e=o<<6&192|s;r.push(e)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let e=0;e<this.ENCODED_VALS.length;e++)this.byteToCharMap_[e]=this.ENCODED_VALS.charAt(e),this.charToByteMap_[this.byteToCharMap_[e]]=e,this.byteToCharMapWebSafe_[e]=this.ENCODED_VALS_WEBSAFE.charAt(e),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[e]]=e,e>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(e)]=e,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(e)]=e)}}},de=class extends Error{constructor(){super(...arguments),this.name=`DecodeBase64StringError`}},fe=function(e){let t=ce(e);return ue.encodeByteArray(t,!0)},pe=function(e){return fe(e).replace(/\./g,``)},me=function(e){try{return ue.decodeString(e,!0)}catch(e){console.error(`base64Decode failed: `,e)}return null},he=()=>a().__FIREBASE_DEFAULTS__,ge=()=>{if(typeof process>`u`||process.env===void 0)return;let e=process.env.__FIREBASE_DEFAULTS__;if(e)return JSON.parse(e)},_e=()=>{if(typeof document>`u`)return;let e;try{e=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let t=e&&me(e[1]);return t&&JSON.parse(t)},ve=()=>{try{return r()||he()||ge()||_e()}catch(e){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${e}`);return}},ye=e=>ve()?.emulatorHosts?.[e],be=()=>ve()?.config,xe=e=>ve()?.[`_${e}`],Se=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),typeof e==`function`&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,n))}}},Ce=`FirebaseError`,we=class e extends Error{constructor(t,n,r){super(n),this.code=t,this.customData=r,this.name=Ce,Object.setPrototypeOf(this,e.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Te.prototype.create)}},Te=class{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){let n=t[0]||{},r=`${this.service}/${e}`,i=this.errors[e],a=i?ee(i,n):`Error`,o=`${this.serviceName}: ${a} (${r}).`;return new we(r,o,n)}},Ee=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(e=>{this.error(e)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,n){let r;if(e===void 0&&t===void 0&&n===void 0)throw Error(`Missing Observer.`);r=ie(e,[`next`,`error`,`complete`])?e:{next:e,error:t,complete:n},r.next===void 0&&(r.next=ae),r.error===void 0&&(r.error=ae),r.complete===void 0&&(r.complete=ae);let i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?r.error(this.finalError):r.complete()}catch{}}),this.observers.push(r),i}unsubscribeOne(e){this.observers!==void 0&&this.observers[e]!==void 0&&(delete this.observers[e],--this.observerCount,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(e){typeof console<`u`&&console.error&&console.error(e)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}}));
/**
* @license
* Copyright 2025 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function Oe(e){return e===je?void 0:e}function ke(e){return e.instantiationMode===`EAGER`}var Ae,je,Me,Ne,Pe=t((()=>{De(),Ae=class{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode=`LAZY`,this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}},je=`[DEFAULT]`,Me=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let e=new Se;if(this.instancesDeferred.set(t,e),this.isInitialized(t)||this.shouldAutoInitialize())try{let n=this.getOrInitializeService({instanceIdentifier:t});n&&e.resolve(n)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),n=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(e){if(n)return null;throw e}if(n)return null;throw Error(`Service ${this.name} is not available`)}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,this.shouldAutoInitialize()){if(ke(e))try{this.getOrInitializeService({instanceIdentifier:je})}catch{}for(let[e,t]of this.instancesDeferred.entries()){let n=this.normalizeInstanceIdentifier(e);try{let e=this.getOrInitializeService({instanceIdentifier:n});t.resolve(e)}catch{}}}}clearInstance(e=je){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(e=>`INTERNAL`in e).map(e=>e.INTERNAL.delete()),...e.filter(e=>`_delete`in e).map(e=>e._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=je){return this.instances.has(e)}getOptions(e=je){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let r=this.getOrInitializeService({instanceIdentifier:n,options:t});for(let[e,t]of this.instancesDeferred.entries())n===this.normalizeInstanceIdentifier(e)&&t.resolve(r);return r}onInit(e,t){let n=this.normalizeInstanceIdentifier(t),r=this.onInitCallbacks.get(n)??new Set;r.add(e),this.onInitCallbacks.set(n,r);let i=this.instances.get(n);return i&&e(i,n),()=>{r.delete(e)}}invokeOnInitCallbacks(e,t){let n=this.onInitCallbacks.get(t);if(n)for(let r of n)try{r(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let n=this.instances.get(e);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:Oe(e),options:t}),this.instances.set(e,n),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(n,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,n)}catch{}return n||null}normalizeInstanceIdentifier(e=je){return this.component?this.component.multipleInstances?e:je:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!==`EXPLICIT`}},Ne=class{constructor(e){
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new Me(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}})),Fe,y,Ie,Le,Re,ze,Be,Ve=t((()=>{
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
Fe=[],(function(e){e[e.DEBUG=0]=`DEBUG`,e[e.VERBOSE=1]=`VERBOSE`,e[e.INFO=2]=`INFO`,e[e.WARN=3]=`WARN`,e[e.ERROR=4]=`ERROR`,e[e.SILENT=5]=`SILENT`})(y||={}),Ie={debug:y.DEBUG,verbose:y.VERBOSE,info:y.INFO,warn:y.WARN,error:y.ERROR,silent:y.SILENT},Le=y.INFO,Re={[y.DEBUG]:`log`,[y.VERBOSE]:`log`,[y.INFO]:`info`,[y.WARN]:`warn`,[y.ERROR]:`error`},ze=(e,t,...n)=>{if(t<e.logLevel)return;let r=new Date().toISOString(),i=Re[t];if(i)console[i](`[${r}]  ${e.name}:`,...n);else throw Error(`Attempted to log a message with an invalid logType (value: ${t})`)},Be=class{constructor(e){this.name=e,this._logLevel=Le,this._logHandler=ze,this._userLogHandler=null,Fe.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in y))throw TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e==`string`?Ie[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!=`function`)throw TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,y.DEBUG,...e),this._logHandler(this,y.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,y.VERBOSE,...e),this._logHandler(this,y.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,y.INFO,...e),this._logHandler(this,y.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,y.WARN,...e),this._logHandler(this,y.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,y.ERROR,...e),this._logHandler(this,y.ERROR,...e)}}}));function He(){return Xe||=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction]}function Ue(){return Ze||=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey]}function We(e){let t=new Promise((t,n)=>{let r=()=>{e.removeEventListener(`success`,i),e.removeEventListener(`error`,a)},i=()=>{t(b(e.result)),r()},a=()=>{n(e.error),r()};e.addEventListener(`success`,i),e.addEventListener(`error`,a)});return t.then(t=>{t instanceof IDBCursor&&Qe.set(t,e)}).catch(()=>{}),nt.set(t,e),t}function Ge(e){if($e.has(e))return;let t=new Promise((t,n)=>{let r=()=>{e.removeEventListener(`complete`,i),e.removeEventListener(`error`,a),e.removeEventListener(`abort`,a)},i=()=>{t(),r()},a=()=>{n(e.error||new DOMException(`AbortError`,`AbortError`)),r()};e.addEventListener(`complete`,i),e.addEventListener(`error`,a),e.addEventListener(`abort`,a)});$e.set(e,t)}function Ke(e){rt=e(rt)}function qe(e){return e===IDBDatabase.prototype.transaction&&!(`objectStoreNames`in IDBTransaction.prototype)?function(t,...n){let r=e.call(it(this),t,...n);return et.set(r,t.sort?t.sort():[t]),b(r)}:Ue().includes(e)?function(...t){return e.apply(it(this),t),b(Qe.get(this))}:function(...t){return b(e.apply(it(this),t))}}function Je(e){return typeof e==`function`?qe(e):(e instanceof IDBTransaction&&Ge(e),Ye(e,He())?new Proxy(e,rt):e)}function b(e){if(e instanceof IDBRequest)return We(e);if(tt.has(e))return tt.get(e);let t=Je(e);return t!==e&&(tt.set(e,t),nt.set(t,e)),t}var Ye,Xe,Ze,Qe,$e,et,tt,nt,rt,it,at=t((()=>{Ye=(e,t)=>t.some(t=>e instanceof t),Qe=new WeakMap,$e=new WeakMap,et=new WeakMap,tt=new WeakMap,nt=new WeakMap,rt={get(e,t,n){if(e instanceof IDBTransaction){if(t===`done`)return $e.get(e);if(t===`objectStoreNames`)return e.objectStoreNames||et.get(e);if(t===`store`)return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return b(e[t])},set(e,t,n){return e[t]=n,!0},has(e,t){return e instanceof IDBTransaction&&(t===`done`||t===`store`)||t in e}},it=e=>nt.get(e)}));function ot(e,t,{blocked:n,upgrade:r,blocking:i,terminated:a}={}){let o=indexedDB.open(e,t),s=b(o);return r&&o.addEventListener(`upgradeneeded`,e=>{r(b(o.result),e.oldVersion,e.newVersion,b(o.transaction),e)}),n&&o.addEventListener(`blocked`,e=>n(e.oldVersion,e.newVersion,e)),s.then(e=>{a&&e.addEventListener(`close`,()=>a()),i&&e.addEventListener(`versionchange`,e=>i(e.oldVersion,e.newVersion,e))}).catch(()=>{}),s}function st(e,t){if(!(e instanceof IDBDatabase&&!(t in e)&&typeof t==`string`))return;if(ut.get(t))return ut.get(t);let n=t.replace(/FromIndex$/,``),r=t!==n,i=lt.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(i||ct.includes(n)))return;let a=async function(e,...t){let a=this.transaction(e,i?`readwrite`:`readonly`),o=a.store;return r&&(o=o.index(t.shift())),(await Promise.all([o[n](...t),i&&a.done]))[0]};return ut.set(t,a),a}var ct,lt,ut,dt=t((()=>{at(),ct=[`get`,`getKey`,`getAll`,`getAllKeys`,`count`],lt=[`put`,`add`,`delete`,`clear`],ut=new Map,Ke(e=>({...e,get:(t,n,r)=>st(t,n)||e.get(t,n,r),has:(t,n)=>!!st(t,n)||e.has(t,n)}))}));
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function ft(e){return e.getComponent()?.type===`VERSION`}
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function pt(e,t){try{e.container.addComponent(t)}catch(n){S.debug(`Component ${t.name} failed to register with FirebaseApp ${e.name}`,n)}}function mt(e){let t=e.name;if(ln.has(t))return S.debug(`There were multiple attempts to register component ${t}.`),!1;ln.set(t,e);for(let t of sn.values())pt(t,e);for(let t of cn.values())pt(t,e);return!0}function ht(e,t){let n=e.container.getProvider(`heartbeat`).getImmediate({optional:!0});return n&&n.triggerHeartbeat(),e.container.getProvider(t)}function x(e){return e!=null&&e.settings!==void 0}
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2023 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function gt(e,t={}){let n=e;typeof t!=`object`&&(t={name:t});let r={name:an,automaticDataCollectionEnabled:!0,...t},i=r.name;if(typeof i!=`string`||!i)throw C.create(`bad-app-name`,{appName:String(i)});if(n||=be(),!n)throw C.create(`no-options`);let a=sn.get(i);if(a){if(!m(n,a.options))throw C.create(`duplicate-app`,{appName:i,mismatchedParam:`options`,oldValue:JSON.stringify(a.options),newValue:JSON.stringify(n)});if(m(r,a.config))return a;throw C.create(`duplicate-app`,{appName:i,mismatchedParam:`config`,oldValue:JSON.stringify(a.config),newValue:JSON.stringify(r)})}let o=new Ne(i);for(let e of ln.values())o.addComponent(e);let s=new un(n,r,o);return sn.set(i,s),s}function _t(e=an){let t=sn.get(e);if(!t&&e===`[DEFAULT]`&&be())return gt();if(!t)throw C.create(`no-app`,{appName:e});return t}function vt(e,t,n){let r=on[e]??e;n&&(r+=`-${n}`);let i=r.match(/\s|\//),a=t.match(/\s|\//);if(i||a){let e=[`Unable to register library "${r}" with version "${t}":`];i&&e.push(`library name "${r}" contains illegal characters (whitespace or "/")`),i&&a&&e.push(`and`),a&&e.push(`version name "${t}" contains illegal characters (whitespace or "/")`),S.warn(e.join(` `));return}mt(new Ae(`${r}-version`,()=>({library:r,version:t}),`VERSION`))}
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function yt(){return hn||=ot(fn,pn,{upgrade:(e,t)=>{if(t===0)try{e.createObjectStore(mn)}catch(e){console.warn(e)}}}).catch(e=>{throw C.create(`idb-open`,{originalErrorMessage:e.message})}),hn}async function bt(e){try{let t=(await yt()).transaction(mn),n=await t.objectStore(mn).get(St(e));return await t.done,n}catch(e){if(e instanceof we)S.warn(e.message);else{let t=C.create(`idb-get`,{originalErrorMessage:e?.message});S.warn(t.message)}}}async function xt(e,t){try{let n=(await yt()).transaction(mn,`readwrite`);await n.objectStore(mn).put(t,St(e)),await n.done}catch(e){if(e instanceof we)S.warn(e.message);else{let t=C.create(`idb-set`,{originalErrorMessage:e?.message});S.warn(t.message)}}}function St(e){return`${e.name}!${e.options.appId}`}
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function Ct(){return new Date().toISOString().substring(0,10)}function wt(e,t=gn){let n=[],r=e.slice();for(let i of e){let e=n.find(e=>e.agent===i.agent);if(!e){if(n.push({agent:i.agent,dates:[i.date]}),Tt(n)>t){n.pop();break}}else if(e.dates.push(i.date),Tt(n)>t){e.dates.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}function Tt(e){return pe(JSON.stringify({version:2,heartbeats:e})).length}function Et(e){if(e.length===0)return-1;let t=0,n=e[0].date;for(let r=1;r<e.length;r++)e[r].date<n&&(n=e[r].date,t=r);return t}
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function Dt(e){mt(new Ae(`platform-logger`,e=>new Ot(e),`PRIVATE`)),mt(new Ae(`heartbeat`,e=>new vn(e),`PRIVATE`)),vt(kt,At,e),vt(kt,At,`esm2020`),vt(`fire-js`,``)}var Ot,kt,At,S,jt,Mt,Nt,Pt,Ft,It,Lt,Rt,zt,Bt,Vt,Ht,Ut,Wt,Gt,Kt,qt,Jt,Yt,Xt,Zt,Qt,$t,en,tn,nn,rn,an,on,sn,cn,ln,C,un,dn,fn,pn,mn,hn,gn,_n,vn,yn,bn=t((()=>{
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
Pe(),Ve(),De(),dt(),Ot=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(e=>{if(ft(e)){let t=e.getImmediate();return`${t.library}/${t.version}`}return null}).filter(e=>e).join(` `)}},kt=`@firebase/app`,At=`0.16.2`,S=new Be(`@firebase/app`),jt=`@firebase/app-compat`,Mt=`@firebase/analytics-compat`,Nt=`@firebase/analytics`,Pt=`@firebase/app-check-compat`,Ft=`@firebase/app-check`,It=`@firebase/auth`,Lt=`@firebase/auth-compat`,Rt=`@firebase/database`,zt=`@firebase/data-connect`,Bt=`@firebase/database-compat`,Vt=`@firebase/functions`,Ht=`@firebase/functions-compat`,Ut=`@firebase/installations`,Wt=`@firebase/installations-compat`,Gt=`@firebase/messaging`,Kt=`@firebase/messaging-compat`,qt=`@firebase/performance`,Jt=`@firebase/performance-compat`,Yt=`@firebase/remote-config`,Xt=`@firebase/remote-config-compat`,Zt=`@firebase/storage`,Qt=`@firebase/storage-compat`,$t=`@firebase/firestore`,en=`@firebase/ai`,tn=`@firebase/firestore-compat`,nn=`firebase`,rn=`12.19.0`,an=`[DEFAULT]`,on={[kt]:`fire-core`,[jt]:`fire-core-compat`,[Nt]:`fire-analytics`,[Mt]:`fire-analytics-compat`,[Ft]:`fire-app-check`,[Pt]:`fire-app-check-compat`,[It]:`fire-auth`,[Lt]:`fire-auth-compat`,[Rt]:`fire-rtdb`,[zt]:`fire-data-connect`,[Bt]:`fire-rtdb-compat`,[Vt]:`fire-fn`,[Ht]:`fire-fn-compat`,[Ut]:`fire-iid`,[Wt]:`fire-iid-compat`,[Gt]:`fire-fcm`,[Kt]:`fire-fcm-compat`,[qt]:`fire-perf`,[Jt]:`fire-perf-compat`,[Yt]:`fire-rc`,[Xt]:`fire-rc-compat`,[Zt]:`fire-gcs`,[Qt]:`fire-gcs-compat`,[$t]:`fire-fst`,[tn]:`fire-fst-compat`,[en]:`fire-vertex`,"fire-js":`fire-js`,[nn]:`fire-js-all`},sn=new Map,cn=new Map,ln=new Map,C=new Te(`app`,`Firebase`,{"no-app":`No Firebase App '{$appName}' has been created - call initializeApp() first`,"bad-app-name":`Illegal App name: '{$appName}'`,"duplicate-app":`Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.`,"app-deleted":`Firebase App named '{$appName}' already deleted`,"server-app-deleted":`Firebase Server App has been deleted`,"no-options":`Need to provide options, when not being deployed to hosting via source.`,"invalid-app-argument":`firebase.{$appName}() takes either no argument or a Firebase App instance.`,"invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":`Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.`,"idb-get":`Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.`,"idb-set":`Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.`,"idb-delete":`Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.`,"finalization-registry-not-supported":`FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.`,"invalid-server-app-environment":`FirebaseServerApp is not for use in browser environments.`}),un=class{constructor(e,t,n){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=n,this.container.addComponent(new Ae(`app`,()=>this,`PUBLIC`))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw C.create(`app-deleted`,{appName:this._name})}},dn=rn,fn=`firebase-heartbeat-database`,pn=1,mn=`firebase-heartbeat-store`,hn=null,gn=1024,_n=30,vn=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider(`app`).getImmediate();this._storage=new yn(t),this._heartbeatsCachePromise=this._storage.read().then(e=>(this._heartbeatsCache=e,e))}async triggerHeartbeat(){try{let e=this.container.getProvider(`platform-logger`).getImmediate().getPlatformInfoString(),t=Ct();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===t||this._heartbeatsCache.heartbeats.some(e=>e.date===t))return;if(this._heartbeatsCache.heartbeats.push({date:t,agent:e}),this._heartbeatsCache.heartbeats.length>_n){let e=Et(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(e,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){S.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return``;let e=Ct(),{heartbeatsToSend:t,unsentEntries:n}=wt(this._heartbeatsCache.heartbeats),r=pe(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,n.length>0?(this._heartbeatsCache.heartbeats=n,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(e){return S.warn(e),``}}},yn=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return f()?p().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let e=await bt(this.app);return e?.heartbeats?e:{heartbeats:[]}}return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let t=await this.read();return xt(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??t.lastSentHeartbeatDate,heartbeats:e.heartbeats})}}async add(e){if(await this._canUseIndexedDBPromise){let t=await this.read();return xt(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??t.lastSentHeartbeatDate,heartbeats:[...t.heartbeats,...e.heartbeats]})}}},Dt(``)})),xn=t((()=>{
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
bn(),bn(),vt(`firebase`,`12.19.0`,`app`)})),Sn,Cn,wn,Tn,En,Dn,On,kn,An,jn,Mn,Nn,Pn,Fn,In,Ln,Rn,zn,Bn,Vn=t((()=>{
/*! Capacitor: https://capacitorjs.com/ - MIT License */
(function(e){e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`})(Sn||={}),Cn=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},wn=e=>e?.androidBridge?`android`:e?.webkit?.messageHandlers?.bridge?`ios`:`web`,Tn=e=>{let t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>t===null?wn(e):t.name,a=()=>i()!==`web`,o=e=>!!(l.get(e)?.platforms.has(i())||s(e)),s=e=>n.PluginHeaders?.find(t=>t.name===e),c=t=>e.console.error(t),l=new Map;return n.convertFileSrc||=e=>e,n.getPlatform=i,n.handleError=c,n.isNativePlatform=a,n.isPluginAvailable=o,n.registerPlugin=(e,a={})=>{let o=l.get(e);if(o)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),o.proxy;let c=i(),u=s(e),d,f=async()=>(!d&&c in a?d=d=typeof a[c]==`function`?await a[c]():a[c]:t!==null&&!d&&`web`in a&&(d=d=typeof a.web==`function`?await a.web():a.web),d),p=(t,r)=>{if(u){let i=u?.methods.find(e=>r===e.name);if(i)return i.rtype===`promise`?t=>n.nativePromise(e,r.toString(),t):(t,i)=>n.nativeCallback(e,r.toString(),t,i);if(t)return t[r]?.bind(t)}else if(t)return t[r]?.bind(t);else throw new Cn(`"${e}" plugin is not implemented on ${c}`,Sn.Unimplemented)},ee=t=>{let n,r=(...r)=>{let i=f().then(i=>{let a=p(i,t);if(a){let e=a(...r);return n=e?.remove,e}throw new Cn(`"${e}.${t}()" is not implemented on ${c}`,Sn.Unimplemented)});return t===`addListener`&&(i.remove=async()=>n()),i};return r.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(r,"name",{value:t,writable:!1,configurable:!1}),r},te=ee(`addListener`),m=ee(`removeListener`),ne=(e,t)=>{let n=te({eventName:e},t),r=async()=>{let r=await n;m({eventName:e,callbackId:r},t)},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},h=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return u?ne:te;case`removeListener`:return m;default:return ee(t)}}});return r[e]=h,l.set(e,{name:e,proxy:h,platforms:new Set([...Object.keys(a),...u?[c]:[]])}),h},n.Exception=Cn,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},En=e=>e.Capacitor=Tn(e),Dn=En(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),On=Dn.registerPlugin,kn=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(!r){if(n){let n=this.retainedEventArguments[e];n||=[],n.push(t),this.retainedEventArguments[e]=n}return}r.forEach(e=>e(t))}hasListeners(e){return!!this.listeners[e]?.length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e=`not implemented`){return new Dn.Exception(e,Sn.Unimplemented)}unavailable(e=`not available`){return new Dn.Exception(e,Sn.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},An=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),jn=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),Mn=class extends kn{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=jn(n).trim(),r=jn(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=An(e.key),n=An(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}},On(`CapacitorCookies`,{web:()=>new Mn}),Nn=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),Pn=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},Fn=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,In=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=Pn(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},Ln=class extends kn{async request(e){let t=In(e,e.webFetchExtra),n=Fn(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{};a.includes(`application/json`)&&(o=`json`);let s,c;switch(o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await Nn(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}},On(`CapacitorHttp`,{web:()=>new Ln}),(function(e){e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`})(Rn||={}),(function(e){e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`})(zn||={}),Bn=class extends kn{async setStyle(){this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}},On(`SystemBars`,{web:()=>new Bn})})),Hn,Un,Wn=t((()=>{(function(e){e.IndexedDbLocal=`INDEXED_DB_LOCAL`,e.InMemory=`IN_MEMORY`,e.BrowserLocal=`BROWSER_LOCAL`,e.BrowserSession=`BROWSER_SESSION`})(Hn||={}),(function(e){e.APPLE=`apple.com`,e.FACEBOOK=`facebook.com`,e.GAME_CENTER=`gc.apple.com`,e.GITHUB=`github.com`,e.GOOGLE=`google.com`,e.MICROSOFT=`microsoft.com`,e.PLAY_GAMES=`playgames.google.com`,e.TWITTER=`twitter.com`,e.YAHOO=`yahoo.com`,e.PASSWORD=`password`,e.PHONE=`phone`})(Un||={})}));
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function Gn(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function Kn(e,...t){Eo.logLevel<=y.WARN&&Eo.warn(`Auth (${dn}): ${e}`,...t)}function qn(e,...t){Eo.logLevel<=y.ERROR&&Eo.error(`Auth (${dn}): ${e}`,...t)}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function w(e,...t){throw Xn(e,...t)}function T(e,...t){return Xn(e,...t)}function Jn(e,t,n){let r={...wo(),[t]:n};return new Te(`auth`,`Firebase`,r).create(t,{appName:e.name})}function E(e){return Jn(e,`operation-not-supported-in-this-environment`,`Operations that alter the current user are not supported in conjunction with FirebaseServerApp`)}function Yn(e,t,n){let r=n;if(!(t instanceof r))throw r.name!==t.constructor.name&&w(e,`argument-error`),Jn(e,`argument-error`,`Type of ${t.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function Xn(e,...t){if(typeof e!=`string`){let n=t[0],r=[...t.slice(1)];return r[0]&&(r[0].appName=e.name),e._errorFactory.create(n,...r)}return To.create(e,...t)}function D(e,t,...n){if(!e)throw Xn(t,...n)}function O(e){let t=`INTERNAL ASSERTION FAILED: `+e;throw qn(t),Error(t)}function k(e,t){e||O(t)}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function Zn(){return typeof self<`u`&&self.location?.href||``}function Qn(){return $n()===`http:`||$n()===`https:`}function $n(){return typeof self<`u`&&self.location?.protocol||null}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function er(){return typeof navigator<`u`&&navigator&&`onLine`in navigator&&typeof navigator.onLine==`boolean`&&(Qn()||l()||`connection`in navigator)?navigator.onLine:!0}function tr(){if(typeof navigator>`u`)return null;let e=navigator;return e.languages&&e.languages[0]||e.language||null}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function nr(e,t){k(e.emulator,`Emulator should always be set here`);let{url:n}=e.emulator;return t?`${n}${t.startsWith(`/`)?t.slice(1):t}`:n}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function A(e,t){return e.tenantId&&!t.tenantId?{...t,tenantId:e.tenantId}:t}async function j(e,t,n,r,i={}){return rr(e,i,async()=>{let i={},a={};r&&(t===`GET`?a=r:i={body:JSON.stringify(r)});let o=h({...a,key:e.config.apiKey}).slice(1),s=await e._getAdditionalHeaders();s[`Content-Type`]=`application/json`,e.languageCode&&(s[`X-Firebase-Locale`]=e.languageCode);let l={method:t,headers:s,...i};return c()||(l.referrerPolicy=`strict-origin-when-cross-origin`),e.emulatorConfig&&oe(e.emulatorConfig.host)&&(l.credentials=`include`),Oo.fetch()(await ir(e,e.config.apiHost,n,o),l)})}async function rr(e,t,n){e._canInitEmulator=!1;let r={...ko,...t};try{let t=new Mo(e),i=await Promise.race([n(),t.promise]);t.clearNetworkTimeout();let a=await i.json();if(`needConfirmation`in a)throw or(e,`account-exists-with-different-credential`,a);if(i.ok&&!(`errorMessage`in a))return a;{let[t,n]=(i.ok?a.errorMessage:a.error.message).split(` : `);if(t===`FEDERATED_USER_ID_ALREADY_LINKED`)throw or(e,`credential-already-in-use`,a);if(t===`EMAIL_EXISTS`)throw or(e,`email-already-in-use`,a);if(t===`USER_DISABLED`)throw or(e,`user-disabled`,a);let o=r[t]||t.toLowerCase().replace(/[_\s]+/g,`-`);if(n)throw Jn(e,o,n);w(e,o)}}catch(t){if(t instanceof we)throw t;w(e,`network-request-failed`,{message:String(t)})}}async function M(e,t,n,r,i={}){let a=await j(e,t,n,r,i);return`mfaPendingCredential`in a&&w(e,`multi-factor-auth-required`,{_serverResponse:a}),a}async function ir(e,t,n,r){let i=`${t}${n}?${r}`,a=e,o=a.config.emulator?nr(e.config,i):`${e.config.apiScheme}://${i}`;return Ao.includes(n)&&(await a._persistenceManagerAvailable,a._getPersistenceType()===`COOKIE`)?a._getPersistence()._getFinalTarget(o).toString():o}function ar(e){switch(e){case`ENFORCE`:return`ENFORCE`;case`AUDIT`:return`AUDIT`;case`OFF`:return`OFF`;default:return`ENFORCEMENT_STATE_UNSPECIFIED`}}function or(e,t,n){let r={appName:e.name};n.email&&(r.email=n.email),n.phoneNumber&&(r.phoneNumber=n.phoneNumber);let i=T(e,t,r);return i.customData._tokenResponse=n,i}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function sr(e){return e!==void 0&&e.getResponse!==void 0}function cr(e){return e!==void 0&&e.enterprise!==void 0}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function lr(e){return(await j(e,`GET`,`/v1/recaptchaParams`)).recaptchaSiteKey||``}async function ur(e,t){return j(e,`GET`,`/v2/recaptchaConfig`,A(e,t))}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function dr(e,t){return j(e,`POST`,`/v1/accounts:delete`,t)}async function fr(e,t){return j(e,`POST`,`/v1/accounts:update`,t)}async function pr(e,t){return j(e,`POST`,`/v1/accounts:lookup`,t)}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function mr(e){if(e)try{let t=new Date(Number(e));if(!isNaN(t.getTime()))return t.toUTCString()}catch{}}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function hr(e,t=!1){let n=v(e),r=await n.getIdToken(t),i=_r(r);D(i&&i.exp&&i.auth_time&&i.iat,n.auth,`internal-error`);let a=typeof i.firebase==`object`?i.firebase:void 0,o=a?.sign_in_provider;return{claims:i,token:r,authTime:mr(gr(i.auth_time)),issuedAtTime:mr(gr(i.iat)),expirationTime:mr(gr(i.exp)),signInProvider:o||null,signInSecondFactor:a?.sign_in_second_factor||null}}function gr(e){return Number(e)*1e3}function _r(e){let[t,n,r]=e.split(`.`);if(t===void 0||n===void 0||r===void 0)return qn(`JWT malformed, contained fewer than 3 sections`),null;try{let e=me(n);return e?JSON.parse(e):(qn(`Failed to decode base64 JWT payload`),null)}catch(e){return qn(`Caught error parsing JWT payload as JSON`,e?.toString()),null}}function vr(e){let t=_r(e);return D(t,`internal-error`),D(t.exp!==void 0,`internal-error`),D(t.iat!==void 0,`internal-error`),Number(t.exp)-Number(t.iat)}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function yr(e,t,n=!1){if(n)return t;try{return await t}catch(t){throw t instanceof we&&br(t)&&e.auth.currentUser===e&&await e.auth.signOut(),t}}function br({code:e}){return e===`auth/user-disabled`||e===`auth/user-token-expired`}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function xr(e){let t=e.auth,n=await yr(e,pr(t,{idToken:await e.getIdToken()}));D(n?.users.length,t,`internal-error`);let r=n.users[0];e._notifyReloadListener(r);let i=r.providerUserInfo?.length?wr(r.providerUserInfo):[],a=Cr(e.providerData,i),o=e.isAnonymous,s=!(e.email&&r.passwordHash)&&!a?.length,c=o?s:!1,l={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:a,metadata:new Fo(r.createdAt,r.lastLoginAt),isAnonymous:c};Object.assign(e,l)}async function Sr(e){let t=v(e);await xr(t),await t.auth._persistUserIfCurrent(t),t.auth._notifyListenersIfCurrent(t)}function Cr(e,t){return[...e.filter(e=>!t.some(t=>t.providerId===e.providerId)),...t]}function wr(e){return e.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||``,displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function Tr(e,t){let n=await rr(e,{},async()=>{let n=h({grant_type:`refresh_token`,refresh_token:t}).slice(1),{tokenApiHost:r,apiKey:i}=e.config,a=await ir(e,r,`/v1/token`,`key=${i}`),o=await e._getAdditionalHeaders();o[`Content-Type`]=`application/x-www-form-urlencoded`;let s={method:`POST`,headers:o,body:n};return e.emulatorConfig&&oe(e.emulatorConfig.host)&&(s.credentials=`include`),Oo.fetch()(a,s)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function Er(e,t){return j(e,`POST`,`/v2/accounts:revokeToken`,A(e,t))}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function Dr(e,t){D(typeof e==`string`||e===void 0,`internal-error`,{appName:t})}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function N(e){k(e instanceof Function,`Expected a class definition`);let t=Ro.get(e);return t?(k(t instanceof e,`Instance stored in cache mismatched with class`),t):(t=new e,Ro.set(e,t),t)}
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function Or(e,t,n){return`firebase:${e}:${t}:${n}`}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function kr(e){let t=e.toLowerCase();if(t.includes(`opera/`)||t.includes(`opr/`)||t.includes(`opios/`))return`Opera`;if(Nr(t))return`IEMobile`;if(t.includes(`msie`)||t.includes(`trident/`))return`IE`;if(t.includes(`edge/`))return`Edge`;if(Ar(t))return`Firefox`;if(t.includes(`silk/`))return`Silk`;if(Fr(t))return`Blackberry`;if(Ir(t))return`Webos`;if(jr(t))return`Safari`;if((t.includes(`chrome/`)||Mr(t))&&!t.includes(`edge/`))return`Chrome`;if(Pr(t))return`Android`;{let t=e.match(/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/);if(t?.length===2)return t[1]}return`Other`}function Ar(e=o()){return/firefox\//i.test(e)}function jr(e=o()){let t=e.toLowerCase();return t.includes(`safari/`)&&!t.includes(`chrome/`)&&!t.includes(`crios/`)&&!t.includes(`android`)}function Mr(e=o()){return/crios\//i.test(e)}function Nr(e=o()){return/iemobile/i.test(e)}function Pr(e=o()){return/android/i.test(e)}function Fr(e=o()){return/blackberry/i.test(e)}function Ir(e=o()){return/webos/i.test(e)}function Lr(e=o()){return/iphone|ipad|ipod/i.test(e)||/macintosh/i.test(e)&&/mobile/i.test(e)}function Rr(e=o()){return Lr(e)&&!!window.navigator?.standalone}function zr(){return d()&&document.documentMode===10}function Br(e=o()){return Lr(e)||Pr(e)||Ir(e)||Fr(e)||/windows phone/i.test(e)||Nr(e)}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function Vr(e,t=[]){let n;switch(e){case`Browser`:n=kr(o());break;case`Worker`:n=`${kr(o())}-${e}`;break;default:n=e}let r=t.length?t.join(`,`):`FirebaseCore-web`;return`${n}/JsCore/${dn}/${r}`}
/**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2023 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function Hr(e,t={}){return j(e,`GET`,`/v2/passwordPolicy`,A(e,t))}
/**
* @license
* Copyright 2023 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function P(e){return v(e)}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function Ur(e){qo=e}function Wr(e){return qo.loadJS(e)}function Gr(){return qo.recaptchaV2Script}function Kr(){return qo.recaptchaEnterpriseScript}function qr(){return qo.gapiScript}function Jr(e){return`__${e}${Math.floor(Math.random()*1e6)}`}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function Yr(e){let t=[];for(let n=0;n<e;n++)t.push(`1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ`.charAt(Math.floor(Math.random()*62)));return t.join(``)}
/**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function Xr(e,t,n,r=!1,i=!1){let a=new is(e),o;if(i)o=ns;else try{o=await a.verify(n)}catch{o=await a.verify(n,!0)}let s={...t};if(n===`mfaSmsEnrollment`||n===`mfaSmsSignIn`){if(`phoneEnrollmentInfo`in s){let e=s.phoneEnrollmentInfo.phoneNumber,t=s.phoneEnrollmentInfo.recaptchaToken;Object.assign(s,{phoneEnrollmentInfo:{phoneNumber:e,recaptchaToken:t,captchaResponse:o,clientType:`CLIENT_TYPE_WEB`,recaptchaVersion:`RECAPTCHA_ENTERPRISE`}})}else if(`phoneSignInInfo`in s){let e=s.phoneSignInInfo.recaptchaToken;Object.assign(s,{phoneSignInInfo:{recaptchaToken:e,captchaResponse:o,clientType:`CLIENT_TYPE_WEB`,recaptchaVersion:`RECAPTCHA_ENTERPRISE`}})}return s}return r?Object.assign(s,{captchaResp:o}):Object.assign(s,{captchaResponse:o}),Object.assign(s,{clientType:`CLIENT_TYPE_WEB`}),Object.assign(s,{recaptchaVersion:`RECAPTCHA_ENTERPRISE`}),s}async function Zr(e,t,n,r,i){return i===`EMAIL_PASSWORD_PROVIDER`?e._getRecaptchaConfig()?.isProviderEnabled(`EMAIL_PASSWORD_PROVIDER`)?r(e,await Xr(e,t,n,n===`getOobCode`)):r(e,t).catch(async i=>i.code===`auth/missing-recaptcha-token`?(console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`),r(e,await Xr(e,t,n,n===`getOobCode`))):Promise.reject(i)):i===`PHONE_PROVIDER`?e._getRecaptchaConfig()?.isProviderEnabled(`PHONE_PROVIDER`)?r(e,await Xr(e,t,n)).catch(async i=>e._getRecaptchaConfig()?.getProviderEnforcementState(`PHONE_PROVIDER`)===`AUDIT`&&(i.code===`auth/missing-recaptcha-token`||i.code===`auth/invalid-app-credential`)?(console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${n} flow.`),r(e,await Xr(e,t,n,!1,!0))):Promise.reject(i)):r(e,await Xr(e,t,n,!1,!0)):Promise.reject(i+` provider is not supported.`)}async function Qr(e){let t=P(e),n=await ur(t,{clientType:`CLIENT_TYPE_WEB`,version:`RECAPTCHA_ENTERPRISE`}),r=new No(n);t.tenantId==null?t._agentRecaptchaConfig=r:t._tenantRecaptchaConfigs[t.tenantId]=r,r.isAnyProviderEnabled()&&new is(t).verify()}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function $r(e,t){let n=ht(e,`auth`);if(n.isInitialized()){let e=n.getImmediate();if(m(n.getOptions(),t??{}))return e;w(e,`already-initialized`)}return n.initialize({options:t})}function ei(e,t){let n=t?.persistence||[],r=(Array.isArray(n)?n:[n]).map(N);t?.errorMap&&e._updateErrorMap(t.errorMap),e._initializeWithPersistence(r,t?.popupRedirectResolver)}function ti(e,t,n){let r=P(e);D(/^https?:\/\//.test(t),r,`invalid-emulator-scheme`);let i=!!n?.disableWarnings,a=ni(t),{host:o,port:s}=ri(t),c=s===null?``:`:${s}`,l={url:`${a}//${o}${c}/`},u=Object.freeze({host:o,port:s,protocol:a.replace(`:`,``),options:Object.freeze({disableWarnings:i})});if(!r._canInitEmulator){D(r.config.emulator&&r.emulatorConfig,r,`emulator-config-failed`),D(m(l,r.config.emulator)&&m(u,r.emulatorConfig),r,`emulator-config-failed`);return}r.config.emulator=l,r.emulatorConfig=u,r.settings.appVerificationDisabledForTesting=!0,oe(o)?se(`${a}//${o}${c}`):i||ai()}function ni(e){let t=e.indexOf(`:`);return t<0?``:e.substr(0,t+1)}function ri(e){let t=ni(e),n=/(\/\/)?([^?#/]+)/.exec(e.substr(t.length));if(!n)return{host:``,port:null};let r=n[2].split(`@`).pop()||``,i=/^(\[[^\]]+\])(:|$)/.exec(r);if(i){let e=i[1];return{host:e,port:ii(r.substr(e.length+1))}}{let[e,t]=r.split(`:`);return{host:e,port:ii(t)}}}function ii(e){if(!e)return null;let t=Number(e);return isNaN(t)?null:t}function ai(){function e(){let e=document.createElement(`p`),t=e.style;e.innerText=`Running in emulator mode. Do not use with production credentials.`,t.position=`fixed`,t.width=`100%`,t.backgroundColor=`#ffffff`,t.border=`.1em solid #000000`,t.color=`#b50000`,t.bottom=`0px`,t.left=`0px`,t.margin=`0px`,t.zIndex=`10000`,t.textAlign=`center`,e.classList.add(`firebase-emulator-warning`),document.body.appendChild(e)}typeof console<`u`&&typeof console.info==`function`&&console.info(`WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.`),typeof window<`u`&&typeof document<`u`&&(document.readyState===`loading`?window.addEventListener(`DOMContentLoaded`,e):e())}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function oi(e,t){return j(e,`POST`,`/v1/accounts:resetPassword`,A(e,t))}async function si(e,t){return j(e,`POST`,`/v1/accounts:update`,t)}async function ci(e,t){return j(e,`POST`,`/v1/accounts:signUp`,t)}async function li(e,t){return j(e,`POST`,`/v1/accounts:update`,A(e,t))}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function ui(e,t){return M(e,`POST`,`/v1/accounts:signInWithPassword`,A(e,t))}async function di(e,t){return j(e,`POST`,`/v1/accounts:sendOobCode`,A(e,t))}async function fi(e,t){return di(e,t)}async function pi(e,t){return di(e,t)}async function mi(e,t){return di(e,t)}async function hi(e,t){return di(e,t)}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function gi(e,t){return M(e,`POST`,`/v1/accounts:signInWithEmailLink`,A(e,t))}async function _i(e,t){return M(e,`POST`,`/v1/accounts:signInWithEmailLink`,A(e,t))}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function vi(e,t){return M(e,`POST`,`/v1/accounts:signInWithIdp`,A(e,t))}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function yi(e,t){return j(e,`POST`,`/v1/accounts:sendVerificationCode`,A(e,t))}async function bi(e,t){return M(e,`POST`,`/v1/accounts:signInWithPhoneNumber`,A(e,t))}async function xi(e,t){let n=await M(e,`POST`,`/v1/accounts:signInWithPhoneNumber`,A(e,t));if(n.temporaryProof)throw or(e,`account-exists-with-different-credential`,n);return n}async function Si(e,t){return M(e,`POST`,`/v1/accounts:signInWithPhoneNumber`,A(e,{...t,operation:`REAUTH`}),cs)}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function Ci(e){switch(e){case`recoverEmail`:return`RECOVER_EMAIL`;case`resetPassword`:return`PASSWORD_RESET`;case`signIn`:return`EMAIL_SIGNIN`;case`verifyEmail`:return`VERIFY_EMAIL`;case`verifyAndChangeEmail`:return`VERIFY_AND_CHANGE_EMAIL`;case`revertSecondFactorAddition`:return`REVERT_SECOND_FACTOR_ADDITION`;default:return null}}function wi(e){let t=g(_(e)).link,n=t?g(_(t)).deep_link_id:null,r=g(_(e)).deep_link_id;return(r?g(_(r)).link:null)||r||n||t||e}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function Ti(e,t){return M(e,`POST`,`/v1/accounts:signUp`,A(e,t))}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function Ei(e){return e.providerId?e.providerId:`phoneNumber`in e?`phone`:null}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function Di(e){if(x(e.app))return Promise.reject(E(e));let t=P(e);if(await t._initializationPromise,t.currentUser?.isAnonymous)return new gs({user:t.currentUser,providerId:null,operationType:`signIn`});let n=await Ti(t,{returnSecureToken:!0}),r=await gs._fromIdTokenResponse(t,`signIn`,n,!0);return await t._updateCurrentUser(r.user),r}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function Oi(e,t,n,r){return(t===`reauthenticate`?n._getReauthenticationResolver(e):n._getIdTokenResponse(e)).catch(n=>{throw n.code===`auth/multi-factor-auth-required`?_s._fromErrorAndOperation(e,n,t,r):n})}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function ki(e){return new Set(e.map(({providerId:e})=>e).filter(e=>!!e))}
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function Ai(e,t){let n=v(e);await Mi(!0,n,t);let{providerUserInfo:r}=await fr(n.auth,{idToken:await n.getIdToken(),deleteProvider:[t]}),i=ki(r||[]);return n.providerData=n.providerData.filter(e=>i.has(e.providerId)),i.has(`phone`)||(n.phoneNumber=null),await n.auth._persistUserIfCurrent(n),n}async function ji(e,t,n=!1){let r=await yr(e,t._linkToIdToken(e.auth,await e.getIdToken()),n);return gs._forOperation(e,`link`,r)}async function Mi(e,t,n){await xr(t);let r=ki(t.providerData),i=e===!1?`provider-already-linked`:`no-such-provider`;D(r.has(n)===e,t.auth,i)}
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function Ni(e,t,n=!1){let{auth:r}=e;if(x(r.app))return Promise.reject(E(r));let i=`reauthenticate`;try{let a=await yr(e,Oi(r,i,t,e),n);D(a.idToken,r,`internal-error`);let o=_r(a.idToken);D(o,r,`internal-error`);let{sub:s}=o;return D(e.uid===s,r,`user-mismatch`),gs._forOperation(e,i,a)}catch(e){throw e?.code===`auth/user-not-found`&&w(r,`user-mismatch`),e}}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function Pi(e,t,n=!1){if(x(e.app))return Promise.reject(E(e));let r=`signIn`,i=await Oi(e,r,t),a=await gs._fromIdTokenResponse(e,r,i);return n||await e._updateCurrentUser(a.user),a}async function Fi(e,t){return Pi(P(e),t)}async function Ii(e,t){let n=v(e);return await Mi(!1,n,t.providerId),ji(n,t)}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function Li(e,t){return M(e,`POST`,`/v1/accounts:signInWithCustomToken`,A(e,t))}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function Ri(e,t){if(x(e.app))return Promise.reject(E(e));let n=P(e),r=await Li(n,{token:t,returnSecureToken:!0}),i=await gs._fromIdTokenResponse(n,`signIn`,r);return await n._updateCurrentUser(i.user),i}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function zi(e,t,n){D(n.url?.length>0,e,`invalid-continue-uri`),D(n.dynamicLinkDomain===void 0||n.dynamicLinkDomain.length>0,e,`invalid-dynamic-link-domain`),D(n.linkDomain===void 0||n.linkDomain.length>0,e,`invalid-hosting-link-domain`),t.continueUrl=n.url,t.dynamicLinkDomain=n.dynamicLinkDomain,t.linkDomain=n.linkDomain,t.canHandleCodeInApp=n.handleCodeInApp,n.iOS&&(D(n.iOS.bundleId.length>0,e,`missing-ios-bundle-id`),t.iOSBundleId=n.iOS.bundleId),n.android&&(D(n.android.packageName.length>0,e,`missing-android-pkg-name`),t.androidInstallApp=n.android.installApp,t.androidMinimumVersionCode=n.android.minimumVersion,t.androidPackageName=n.android.packageName)}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function Bi(e){let t=P(e);t._getPasswordPolicyInternal()&&await t._updatePasswordPolicy()}async function Vi(e,t,n){let r=P(e),i={requestType:`PASSWORD_RESET`,email:t,clientType:`CLIENT_TYPE_WEB`};n&&zi(r,i,n),await Zr(r,i,`getOobCode`,pi,`EMAIL_PASSWORD_PROVIDER`)}async function Hi(e,t,n){await oi(v(e),{oobCode:t,newPassword:n}).catch(async t=>{throw t.code===`auth/password-does-not-meet-requirements`&&Bi(e),t})}async function Ui(e,t){await li(v(e),{oobCode:t})}async function Wi(e,t,n){if(x(e.app))return Promise.reject(E(e));let r=P(e),i=await Zr(r,{returnSecureToken:!0,email:t,password:n,clientType:`CLIENT_TYPE_WEB`},`signUpPassword`,Ti,`EMAIL_PASSWORD_PROVIDER`).catch(t=>{throw t.code===`auth/password-does-not-meet-requirements`&&Bi(e),t}),a=await gs._fromIdTokenResponse(r,`signIn`,i);return await r._updateCurrentUser(a.user),a}function Gi(e,t,n){return x(e.app)?Promise.reject(E(e)):Fi(v(e),R.credential(t,n)).catch(async t=>{throw t.code===`auth/password-does-not-meet-requirements`&&Bi(e),t})}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function Ki(e,t,n){let r=P(e),i={requestType:`EMAIL_SIGNIN`,email:t,clientType:`CLIENT_TYPE_WEB`};function a(e,t){D(t.handleCodeInApp,r,`argument-error`),t&&zi(r,e,t)}a(i,n),await Zr(r,i,`getOobCode`,mi,`EMAIL_PASSWORD_PROVIDER`)}function qi(e,t){return us.parseLink(t)?.operation===`EMAIL_SIGNIN`}async function Ji(e,t,n){if(x(e.app))return Promise.reject(E(e));let r=v(e),i=R.credentialWithLink(t,n||Zn());return D(i._tenantId===(r.tenantId||null),r,`tenant-id-mismatch`),Fi(r,i)}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function Yi(e,t){return j(e,`POST`,`/v1/accounts:createAuthUri`,A(e,t))}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function Xi(e,t){let n={identifier:t,continueUri:Qn()?Zn():`http://localhost`},{signinMethods:r}=await Yi(v(e),n);return r||[]}async function Zi(e,t){let n=v(e),r={requestType:`VERIFY_EMAIL`,idToken:await e.getIdToken()};t&&zi(n.auth,r,t);let{email:i}=await fi(n.auth,r);i!==e.email&&await e.reload()}async function Qi(e,t,n){let r=v(e),i={requestType:`VERIFY_AND_CHANGE_EMAIL`,idToken:await e.getIdToken(),newEmail:t};n&&zi(r.auth,i,n);let{email:a}=await hi(r.auth,i);a!==e.email&&await e.reload()}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function $i(e,t){return j(e,`POST`,`/v1/accounts:update`,t)}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function ea(e,t){let{displayName:n,photoURL:r}=t;if(n===void 0&&r===void 0)return;let i=v(e),a={idToken:await i.getIdToken(),displayName:n,photoUrl:r,returnSecureToken:!0},o=await yr(i,$i(i.auth,a));i.displayName=o.displayName||null,i.photoURL=o.photoUrl||null;let s=i.providerData.find(({providerId:e})=>e===`password`);s&&(s.displayName=i.displayName,s.photoURL=i.photoURL),await i._updateTokensIfNecessary(o)}function ta(e,t){let n=v(e);return x(n.auth.app)?Promise.reject(E(n.auth)):ra(n,t,null)}function na(e,t){return ra(v(e),null,t)}async function ra(e,t,n){let{auth:r}=e,i={idToken:await e.getIdToken(),returnSecureToken:!0};t&&(i.email=t),n&&(i.password=n);let a=await yr(e,si(r,i));await e._updateTokensIfNecessary(a,!0)}
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function ia(e){if(!e)return null;let{providerId:t}=e,n=e.rawUserInfo?JSON.parse(e.rawUserInfo):{},r=e.isNewUser||e.kind===`identitytoolkit#SignupNewUserResponse`;if(!t&&e?.idToken){let t=_r(e.idToken)?.firebase?.sign_in_provider;if(t)return new vs(r,t!==`anonymous`&&t!==`custom`?t:null)}if(!t)return null;switch(t){case`facebook.com`:return new bs(r,n);case`github.com`:return new xs(r,n);case`google.com`:return new Ss(r,n);case`twitter.com`:return new Cs(r,n,e.screenName||null);case`custom`:case`anonymous`:return new vs(r,null);default:return new vs(r,t,n)}}function aa(e){let{user:t,_tokenResponse:n}=e;return t.isAnonymous&&!n?{providerId:null,isNewUser:!1,profile:null}:ia(n)}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function oa(e,t){return v(e).setPersistence(t)}function sa(e,t,n,r){return v(e).onIdTokenChanged(t,n,r)}function ca(e,t,n){return v(e).beforeAuthStateChanged(t,n)}function la(e){return v(e).signOut()}function ua(e,t){return P(e).revokeAccessToken(t)}async function da(e){return v(e).delete()}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function fa(e,t){return j(e,`POST`,`/v2/accounts/mfaEnrollment:start`,A(e,t))}function pa(e,t){return j(e,`POST`,`/v2/accounts/mfaEnrollment:finalize`,A(e,t))}function ma(e,t){return j(e,`POST`,`/v2/accounts/mfaEnrollment:start`,A(e,t))}function ha(e,t){return j(e,`POST`,`/v2/accounts/mfaEnrollment:finalize`,A(e,t))}
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2025 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function ga(e){let t=e.replace(/[\\^$.*+?()[\]{}|]/g,`\\$&`),n=RegExp(`${t}=([^;]+)`);return document.cookie.match(n)?.[1]??null}function _a(e){return`${window.location.protocol===`http:`?`__dev_`:`__HOST-`}FIREBASE_${e.split(`:`)[3]}`}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function va(e){return Promise.all(e.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(e){return{fulfilled:!1,reason:e}}}))}
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function ya(e=``,t=10){let n=``;for(let e=0;e<t;e++)n+=Math.floor(Math.random()*10);return e+n}
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function F(){return window}function ba(e){F().location.href=e}
/**
* @license
* Copyright 2020 Google LLC.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function xa(){return F().WorkerGlobalScope!==void 0&&typeof F().importScripts==`function`}async function Sa(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function Ca(){return navigator?.serviceWorker?.controller||null}function wa(){return xa()?self:null}
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function Ta(e,t){return e.transaction([Rs],t?`readwrite`:`readonly`).objectStore(Rs)}function Ea(){let e=indexedDB.deleteDatabase(Is);return new Bs(e).toPromise()}function Da(){let e=indexedDB.open(Is,Ls);return new Promise((t,n)=>{e.addEventListener(`error`,()=>{n(e.error)}),e.addEventListener(`upgradeneeded`,()=>{let t=e.result;try{t.createObjectStore(Rs,{keyPath:zs})}catch(e){n(e)}}),e.addEventListener(`success`,async()=>{let n=e.result;n.objectStoreNames.contains(Rs)?t(n):(n.close(),await Ea(),t(await Da()))})})}async function Oa(e,t,n){let r=Ta(e,!0).put({[zs]:t,value:n});return new Bs(r).toPromise()}async function ka(e,t){let n=Ta(e,!1).get(t),r=await new Bs(n).toPromise();return r===void 0?null:r.value}function Aa(e,t){let n=Ta(e,!0).delete(t);return new Bs(n).toPromise()}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function ja(e,t){return j(e,`POST`,`/v2/accounts/mfaSignIn:start`,A(e,t))}function Ma(e,t){return j(e,`POST`,`/v2/accounts/mfaSignIn:finalize`,A(e,t))}function Na(e,t){return j(e,`POST`,`/v2/accounts/mfaSignIn:finalize`,A(e,t))}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function Pa(e){return e.length<=6&&/^\s*[a-zA-Z0-9\-]*\s*$/.test(e)}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function Fa(){let e=null;return new Promise(t=>{if(document.readyState===`complete`){t();return}e=()=>t(),window.addEventListener(`load`,e)}).catch(t=>{throw e&&window.removeEventListener(`load`,e),t})}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function Ia(e,t,n){if(x(e.app))return Promise.reject(E(e));let r=P(e),i=await Ra(r,t,v(n));return new Qs(i,e=>Fi(r,e))}async function La(e,t,n){let r=v(e);await Mi(!1,r,`phone`);let i=await Ra(r.auth,t,v(n));return new Qs(i,e=>Ii(r,e))}async function Ra(e,t,n){if(!e._getRecaptchaConfig())try{await Qr(e)}catch{console.log(`Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.`)}try{let r;if(r=typeof t==`string`?{phoneNumber:t}:t,`session`in r){let t=r.session;if(`phoneNumber`in r)return D(t.type===`enroll`,e,`internal-error`),(await Zr(e,{idToken:t.credential,phoneEnrollmentInfo:{phoneNumber:r.phoneNumber,clientType:`CLIENT_TYPE_WEB`}},`mfaSmsEnrollment`,async(e,t)=>t.phoneEnrollmentInfo.captchaResponse===ns?(D(n?.type===Ys,e,`argument-error`),fa(e,await za(e,t,n))):fa(e,t),`PHONE_PROVIDER`).catch(e=>Promise.reject(e))).phoneSessionInfo.sessionInfo;{D(t.type===`signin`,e,`internal-error`);let i=r.multiFactorHint?.uid||r.multiFactorUid;return D(i,e,`missing-multi-factor-info`),(await Zr(e,{mfaPendingCredential:t.credential,mfaEnrollmentId:i,phoneSignInInfo:{clientType:`CLIENT_TYPE_WEB`}},`mfaSmsSignIn`,async(e,t)=>t.phoneSignInInfo.captchaResponse===ns?(D(n?.type===Ys,e,`argument-error`),ja(e,await za(e,t,n))):ja(e,t),`PHONE_PROVIDER`).catch(e=>Promise.reject(e))).phoneResponseInfo.sessionInfo}}return(await Zr(e,{phoneNumber:r.phoneNumber,clientType:`CLIENT_TYPE_WEB`},`sendVerificationCode`,async(e,t)=>t.captchaResponse===ns?(D(n?.type===Ys,e,`argument-error`),yi(e,await za(e,t,n))):yi(e,t),`PHONE_PROVIDER`).catch(e=>Promise.reject(e))).sessionInfo}finally{n?._reset()}}async function za(e,t,n){D(n.type===Ys,e,`argument-error`);let r=await n.verify();D(typeof r==`string`,e,`argument-error`);let i={...t};if(`phoneEnrollmentInfo`in i){let e=i.phoneEnrollmentInfo.phoneNumber,t=i.phoneEnrollmentInfo.captchaResponse,n=i.phoneEnrollmentInfo.clientType,a=i.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(i,{phoneEnrollmentInfo:{phoneNumber:e,recaptchaToken:r,captchaResponse:t,clientType:n,recaptchaVersion:a}}),i}if(`phoneSignInInfo`in i){let e=i.phoneSignInInfo.captchaResponse,t=i.phoneSignInInfo.clientType,n=i.phoneSignInInfo.recaptchaVersion;return Object.assign(i,{phoneSignInInfo:{recaptchaToken:r,captchaResponse:e,clientType:t,recaptchaVersion:n}}),i}return Object.assign(i,{recaptchaToken:r}),i}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function Ba(e,t){return t?N(t):(D(e._popupRedirectResolver,e,`argument-error`),e._popupRedirectResolver)}
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function Va(e){return Pi(e.auth,new ec(e),e.bypassAuthState)}function Ha(e){let{auth:t,user:n}=e;return D(n,t,`internal-error`),Ni(n,new ec(e),e.bypassAuthState)}async function Ua(e){let{auth:t,user:n}=e;return D(n,t,`internal-error`),ji(n,new ec(e),e.bypassAuthState)}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function Wa(e,t,n){if(x(e.app))return Promise.reject(T(e,`operation-not-supported-in-this-environment`));let r=P(e);Yn(e,t,ds);let i=Ba(r,n);return new rc(r,`signInViaPopup`,t,i).executeNotNull()}async function Ga(e,t,n){let r=v(e);Yn(r.auth,t,ds);let i=Ba(r.auth,n);return new rc(r.auth,`linkViaPopup`,t,i,r).executeNotNull()}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function Ka(e,t){let n=Xa(t),r=Ya(e);if(!await r._isAvailable())return!1;let i=await r._get(n)===`true`;return await r._remove(n),i}async function qa(e,t){return Ya(e)._set(Xa(t),`true`)}function Ja(e,t){ac.set(e._key(),t)}function Ya(e){return N(e._redirectPersistence)}function Xa(e){return Or(ic,e.config.apiKey,e.name)}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function Za(e,t,n){return Qa(e,t,n)}async function Qa(e,t,n){if(x(e.app))return Promise.reject(E(e));let r=P(e);Yn(e,t,ds),await r._initializationPromise;let i=Ba(r,n);return await qa(i,r),i._openRedirect(r,t,`signInViaRedirect`)}function $a(e,t,n){return eo(e,t,n)}async function eo(e,t,n){let r=v(e);Yn(r.auth,t,ds),await r.auth._initializationPromise;let i=Ba(r.auth,n);await Mi(!1,r,t.providerId),await qa(i,r.auth);let a=await ro(r);return i._openRedirect(r.auth,t,`linkViaRedirect`,a)}async function to(e,t){return await P(e)._initializationPromise,no(e,t,!1)}async function no(e,t,n=!1){if(x(e.app))return Promise.reject(E(e));let r=P(e),i=Ba(r,t),a=await new oc(r,i,n).execute();return a&&!n&&(delete a.user._redirectEventId,await r._persistUserIfCurrent(a.user),await r._setRedirectUser(null,t)),a}async function ro(e){let t=ya(`${e.uid}:::`);return e._redirectEventId=t,await e.auth._setRedirectUser(e),await e.auth._persistUserIfCurrent(e),t}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function io(e){return[e.type,e.eventId,e.sessionId,e.tenantId].filter(e=>e).join(`-`)}function ao({type:e,error:t}){return e===`unknown`&&t?.code===`auth/no-auth-event`}function oo(e){switch(e.type){case`signInViaRedirect`:case`linkViaRedirect`:case`reauthViaRedirect`:return!0;case`unknown`:return ao(e);default:return!1}}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function so(e,t={}){return j(e,`GET`,`/v1/projects`,t)}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function co(e){if(e.config.emulator)return;let{authorizedDomains:t}=await so(e);for(let e of t)try{if(lo(e))return}catch{}w(e,`unauthorized-domain`)}function lo(e){let t=Zn(),{protocol:n,hostname:r}=new URL(t);if(e.startsWith(`chrome-extension://`)){let i=new URL(e);return i.hostname===``&&r===``?n===`chrome-extension:`&&e.replace(`chrome-extension://`,``)===t.replace(`chrome-extension://`,``):n===`chrome-extension:`&&i.hostname===r}if(!uc.test(n))return!1;if(lc.test(e))return r===e;let i=e.replace(/\./g,`\\.`);return RegExp(`^(.+\\.`+i+`|`+i+`)$`,`i`).test(r)}
/**
* @license
* Copyright 2020 Google LLC.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function uo(){let e=F().___jsl;if(e?.H){for(let t of Object.keys(e.H))if(e.H[t].r=e.H[t].r||[],e.H[t].L=e.H[t].L||[],e.H[t].r=[...e.H[t].L],e.CP)for(let t=0;t<e.CP.length;t++)e.CP[t]=null}}function fo(e){return new Promise((t,n)=>{function r(){uo(),gapi.load(`gapi.iframes`,{callback:()=>{t(gapi.iframes.getContext())},ontimeout:()=>{uo(),n(T(e,`network-request-failed`))},timeout:dc.get()})}if(F().gapi?.iframes?.Iframe)t(gapi.iframes.getContext());else if(F().gapi?.load)r();else{let t=Jr(`iframefcb`);return F()[t]=()=>{gapi.load?r():n(T(e,`network-request-failed`))},Wr(`${qr()}?onload=${t}`).catch(e=>n(e))}}).catch(e=>{throw fc=null,e})}function po(e){return fc||=fo(e),fc}
/**
* @license
* Copyright 2020 Google LLC.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function mo(e){let t=e.config;D(t.authDomain,e,`auth-domain-config-required`);let n=t.emulator?nr(t,hc):`https://${e.config.authDomain}/${mc}`,r={apiKey:t.apiKey,appName:e.name,v:dn},i=_c.get(e.config.apiHost);i&&(r.eid=i);let a=e._getFrameworks();return a.length&&(r.fw=a.join(`,`)),`${n}?${h(r).slice(1)}`}async function ho(e){let t=await po(e),n=F().gapi;return D(n,e,`internal-error`),t.open({where:document.body,url:mo(e),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:gc,dontclear:!0},t=>new Promise(async(n,r)=>{await t.restyle({setHideOnLeave:!1});let i=T(e,`network-request-failed`),a=F().setTimeout(()=>{r(i)},pc.get());function o(){F().clearTimeout(a),n(t)}t.ping(o).then(o,()=>{r(i)})}))}
/**
* @license
* Copyright 2020 Google LLC.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function go(e,t,n,r=yc,i=bc){let a=Math.max((window.screen.availHeight-i)/2,0).toString(),s=Math.max((window.screen.availWidth-r)/2,0).toString(),c=``,l={...vc,width:r.toString(),height:i.toString(),top:a,left:s},u=o().toLowerCase();n&&(c=Mr(u)?xc:n),Ar(u)&&(t||=Sc,l.scrollbars=`yes`);let d=Object.entries(l).reduce((e,[t,n])=>`${e}${t}=${n},`,``);if(Rr(u)&&c!==`_self`)return _o(t||``,c),new Cc(null);let f=window.open(t||``,c,d);D(f,e,`popup-blocked`);try{f.focus()}catch{}return new Cc(f)}function _o(e,t){let n=document.createElement(`a`);n.href=e,n.target=t;let r=document.createEvent(`MouseEvent`);r.initMouseEvent(`click`,!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(r)}
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
async function vo(e,t,n,r,i,a){D(e.config.authDomain,e,`auth-domain-config-required`),D(e.config.apiKey,e,`invalid-api-key`);let o={apiKey:e.config.apiKey,appName:e.name,authType:n,redirectUrl:r,v:dn,eventId:i};if(t instanceof ds){t.setDefaultLanguage(e.languageCode),o.providerId=t.providerId||``,te(t.getCustomParameters())||(o.customParameters=JSON.stringify(t.getCustomParameters()));for(let[e,t]of Object.entries(a||{}))o[e]=t}if(t instanceof fs){let e=t.getScopes().filter(e=>e!==``);e.length>0&&(o.scopes=e.join(`,`))}e.tenantId&&(o.tid=e.tenantId);let s=o;for(let e of Object.keys(s))s[e]===void 0&&delete s[e];let c=await e._getAppCheckToken(),l=c?`#${Ec}=${encodeURIComponent(c)}`:``;return`${yo(e)}?${h(s).slice(1)}${l}`}function yo({config:e}){return e.emulator?nr(e,Tc):`https://${e.authDomain}/${wc}`}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function bo(e){return e===void 0||e?.length===0}
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function xo(e){switch(e){case`Node`:return`node`;case`ReactNative`:return`rn`;case`Worker`:return`webworker`;case`Cordova`:return`cordova`;case`WebExtension`:return`web-extension`;default:return}}function So(e){mt(new Ae(`auth`,(t,{options:n})=>{let r=t.getProvider(`app`).getImmediate(),i=t.getProvider(`heartbeat`),a=t.getProvider(`app-check-internal`),{apiKey:o,authDomain:s}=r.options;D(o&&!o.includes(`:`),`invalid-api-key`,{appName:r.name});let c={apiKey:o,authDomain:s,clientPlatform:e,apiHost:`identitytoolkit.googleapis.com`,tokenApiHost:`securetoken.googleapis.com`,apiScheme:`https`,sdkClientVersion:Vr(e)},l=new Go(r,i,a,c);return ei(l,n),l},`PUBLIC`).setInstantiationMode(`EXPLICIT`).setInstanceCreatedCallback((e,t,n)=>{e.getProvider(`auth-internal`).initialize()})),mt(new Ae(`auth-internal`,e=>(e=>new Rc(e))(P(e.getProvider(`auth`).getImmediate())),`PRIVATE`).setInstantiationMode(`EXPLICIT`)),vt(Ic,Lc,xo(e)),vt(Ic,Lc,`esm2020`)}
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function I(e=_t()){let t=ht(e,`auth`);if(t.isInitialized())return t.getImmediate();let n=$r(e,{popupRedirectResolver:kc,persistence:[Ws,ks,Ns]}),r=xe(`authTokenSyncURL`);if(r&&typeof isSecureContext==`boolean`&&isSecureContext){let e=new URL(r,location.origin);if(location.origin===e.origin){let t=Vc(e.toString());ca(n,t,()=>t(n.currentUser)),sa(n,e=>t(e))}}let i=ye(`auth`);return i&&ti(n,`http://${i}`),n}function Co(){return document.getElementsByTagName(`head`)?.[0]??document}var wo,To,Eo,Do,Oo,ko,Ao,jo,Mo,No,Po,Fo,Io,Lo,Ro,zo,Bo,Vo,Ho,Uo,Wo,Go,Ko,qo,Jo,Yo,Xo,Zo,Qo,$o,es,ts,ns,rs,is,as,os,ss,L,cs,ls,us,R,ds,fs,z,ps,B,ms,hs,gs,_s,vs,ys,bs,xs,Ss,Cs,ws,Ts,Es,Ds,Os,ks,As,js,Ms,Ns,Ps,Fs,Is,Ls,Rs,zs,Bs,Vs,Hs,Us,Ws,Gs,Ks,qs,Js,Ys,Xs,Zs,Qs,$s,ec,tc,nc,rc,ic,ac,oc,sc,cc,lc,uc,dc,fc,pc,mc,hc,gc,_c,vc,yc,bc,xc,Sc,Cc,wc,Tc,Ec,Dc,Oc,kc,Ac,jc,Mc,Nc,Pc,Fc,Ic,Lc,Rc,zc,Bc,Vc,Hc=t((()=>{bn(),De(),Ve(),Pe(),wo=Gn,To=new Te(`auth`,`Firebase`,Gn()),Eo=new Be(`@firebase/auth`),Do=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,k(t>e,`Short delay should be less than long delay!`),this.isMobile=s()||u()}get(){return er()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}},Oo=class{static initialize(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<`u`&&`fetch`in self)return self.fetch;if(typeof globalThis<`u`&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<`u`)return fetch;O(`Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill`)}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<`u`&&`Headers`in self)return self.Headers;if(typeof globalThis<`u`&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<`u`)return Headers;O(`Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill`)}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<`u`&&`Response`in self)return self.Response;if(typeof globalThis<`u`&&globalThis.Response)return globalThis.Response;if(typeof Response<`u`)return Response;O(`Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill`)}},ko={CREDENTIAL_MISMATCH:`custom-token-mismatch`,MISSING_CUSTOM_TOKEN:`internal-error`,INVALID_IDENTIFIER:`invalid-email`,MISSING_CONTINUE_URI:`internal-error`,INVALID_PASSWORD:`wrong-password`,MISSING_PASSWORD:`missing-password`,INVALID_LOGIN_CREDENTIALS:`invalid-credential`,EMAIL_EXISTS:`email-already-in-use`,PASSWORD_LOGIN_DISABLED:`operation-not-allowed`,INVALID_IDP_RESPONSE:`invalid-credential`,INVALID_PENDING_TOKEN:`invalid-credential`,FEDERATED_USER_ID_ALREADY_LINKED:`credential-already-in-use`,MISSING_REQ_TYPE:`internal-error`,EMAIL_NOT_FOUND:`user-not-found`,RESET_PASSWORD_EXCEED_LIMIT:`too-many-requests`,EXPIRED_OOB_CODE:`expired-action-code`,INVALID_OOB_CODE:`invalid-action-code`,MISSING_OOB_CODE:`internal-error`,CREDENTIAL_TOO_OLD_LOGIN_AGAIN:`requires-recent-login`,INVALID_ID_TOKEN:`invalid-user-token`,TOKEN_EXPIRED:`user-token-expired`,USER_NOT_FOUND:`user-token-expired`,TOO_MANY_ATTEMPTS_TRY_LATER:`too-many-requests`,PASSWORD_DOES_NOT_MEET_REQUIREMENTS:`password-does-not-meet-requirements`,INVALID_CODE:`invalid-verification-code`,INVALID_SESSION_INFO:`invalid-verification-id`,INVALID_TEMPORARY_PROOF:`invalid-credential`,MISSING_SESSION_INFO:`missing-verification-id`,SESSION_EXPIRED:`code-expired`,MISSING_ANDROID_PACKAGE_NAME:`missing-android-pkg-name`,UNAUTHORIZED_DOMAIN:`unauthorized-continue-uri`,INVALID_OAUTH_CLIENT_ID:`invalid-oauth-client-id`,ADMIN_ONLY_OPERATION:`admin-restricted-operation`,INVALID_MFA_PENDING_CREDENTIAL:`invalid-multi-factor-session`,MFA_ENROLLMENT_NOT_FOUND:`multi-factor-info-not-found`,MISSING_MFA_ENROLLMENT_ID:`missing-multi-factor-info`,MISSING_MFA_PENDING_CREDENTIAL:`missing-multi-factor-session`,SECOND_FACTOR_EXISTS:`second-factor-already-in-use`,SECOND_FACTOR_LIMIT_EXCEEDED:`maximum-second-factor-count-exceeded`,BLOCKING_FUNCTION_ERROR_RESPONSE:`internal-error`,RECAPTCHA_NOT_ENABLED:`recaptcha-not-enabled`,MISSING_RECAPTCHA_TOKEN:`missing-recaptcha-token`,INVALID_RECAPTCHA_TOKEN:`invalid-recaptcha-token`,INVALID_RECAPTCHA_ACTION:`invalid-recaptcha-action`,MISSING_CLIENT_TYPE:`missing-client-type`,MISSING_RECAPTCHA_VERSION:`missing-recaptcha-version`,INVALID_RECAPTCHA_VERSION:`invalid-recaptcha-version`,INVALID_REQ_TYPE:`invalid-req-type`},Ao=[`/v1/accounts:signInWithCustomToken`,`/v1/accounts:signInWithEmailLink`,`/v1/accounts:signInWithIdp`,`/v1/accounts:signInWithPassword`,`/v1/accounts:signInWithPhoneNumber`,`/v1/token`],jo=new Do(3e4,6e4),Mo=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((e,t)=>{this.timer=setTimeout(()=>t(T(this.auth,`network-request-failed`)),jo.get())})}},No=class{constructor(e){if(this.siteKey=``,this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw Error(`recaptchaKey undefined`);this.siteKey=e.recaptchaKey.split(`/`)[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return ar(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)===`ENFORCE`||this.getProviderEnforcementState(e)===`AUDIT`}isAnyProviderEnabled(){return this.isProviderEnabled(`EMAIL_PASSWORD_PROVIDER`)||this.isProviderEnabled(`PHONE_PROVIDER`)}},Po=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){let e=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),e}{this.errorBackoff=3e4;let e=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,e)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code===`auth/network-request-failed`&&this.schedule(!0);return}this.schedule()}},Fo=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=mr(this.lastLoginAt),this.creationTime=mr(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}},Io=class e{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){D(e.idToken,`internal-error`),D(e.idToken!==void 0,`internal-error`),D(e.refreshToken!==void 0,`internal-error`);let t=`expiresIn`in e&&e.expiresIn!==void 0?Number(e.expiresIn):vr(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){D(e.length!==0,`internal-error`);let t=vr(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(D(this.refreshToken,e,`user-token-expired`),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:n,refreshToken:r,expiresIn:i}=await Tr(e,t);this.updateTokensAndExpiration(n,r,Number(i))}updateTokensAndExpiration(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+n*1e3}static fromJSON(t,n){let{refreshToken:r,accessToken:i,expirationTime:a}=n,o=new e;return r&&(D(typeof r==`string`,`internal-error`,{appName:t}),o.refreshToken=r),i&&(D(typeof i==`string`,`internal-error`,{appName:t}),o.accessToken=i),a&&(D(typeof a==`number`,`internal-error`,{appName:t}),o.expirationTime=a),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new e,this.toJSON())}_performRefresh(){return O(`not implemented`)}},Lo=class e{constructor({uid:e,auth:t,stsTokenManager:n,...r}){this.providerId=`firebase`,this.proactiveRefresh=new Po(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=n,this.accessToken=n.accessToken,this.displayName=r.displayName||null,this.email=r.email||null,this.emailVerified=r.emailVerified||!1,this.phoneNumber=r.phoneNumber||null,this.photoURL=r.photoURL||null,this.isAnonymous=r.isAnonymous||!1,this.tenantId=r.tenantId||null,this.providerData=r.providerData?[...r.providerData]:[],this.metadata=new Fo(r.createdAt||void 0,r.lastLoginAt||void 0)}async getIdToken(e){let t=await yr(this,this.stsTokenManager.getToken(this.auth,e));return D(t,this.auth,`internal-error`),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return hr(this,e)}reload(){return Sr(this)}_assign(e){this!==e&&(D(this.uid===e.uid,this.auth,`internal-error`),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(e=>({...e})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(t){let n=new e({...this,auth:t,stsTokenManager:this.stsTokenManager._clone()});return n.metadata._copy(this.metadata),n}_onReload(e){D(!this.reloadListener,this.auth,`internal-error`),this.reloadListener=e,this.reloadUserInfo&&=(this._notifyReloadListener(this.reloadUserInfo),null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),t&&await xr(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(x(this.auth.app))return Promise.reject(E(this.auth));let e=await this.getIdToken();return await yr(this,dr(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||``}static _fromJSON(t,n){let r=n.displayName??void 0,i=n.email??void 0,a=n.phoneNumber??void 0,o=n.photoURL??void 0,s=n.tenantId??void 0,c=n._redirectEventId??void 0,l=n.createdAt??void 0,u=n.lastLoginAt??void 0,{uid:d,emailVerified:f,isAnonymous:p,providerData:ee,stsTokenManager:te}=n;D(d&&te,t,`internal-error`);let m=Io.fromJSON(this.name,te);D(typeof d==`string`,t,`internal-error`),Dr(r,t.name),Dr(i,t.name),D(typeof f==`boolean`,t,`internal-error`),D(typeof p==`boolean`,t,`internal-error`),Dr(a,t.name),Dr(o,t.name),Dr(s,t.name),Dr(c,t.name),Dr(l,t.name),Dr(u,t.name);let ne=new e({uid:d,auth:t,email:i,emailVerified:f,displayName:r,isAnonymous:p,photoURL:o,phoneNumber:a,tenantId:s,stsTokenManager:m,createdAt:l,lastLoginAt:u});return ee&&Array.isArray(ee)&&(ne.providerData=ee.map(e=>({...e}))),c&&(ne._redirectEventId=c),ne}static async _fromIdTokenResponse(t,n,r=!1){let i=new Io;i.updateFromServerResponse(n);let a=new e({uid:n.localId,auth:t,stsTokenManager:i,isAnonymous:r});return await xr(a),a}static async _fromGetAccountInfoResponse(t,n,r){let i=n.users[0];D(i.localId!==void 0,`internal-error`);let a=i.providerUserInfo===void 0?[]:wr(i.providerUserInfo),o=!(i.email&&i.passwordHash)&&!a?.length,s=new Io;s.updateFromIdToken(r);let c=new e({uid:i.localId,auth:t,stsTokenManager:s,isAnonymous:o}),l={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:a,metadata:new Fo(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!a?.length};return Object.assign(c,l),c}},Ro=new Map,zo=class{constructor(){this.type=`NONE`,this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}},zo.type=`NONE`,Bo=zo,Vo=class e{constructor(e,t,n){this.persistence=e,this.auth=t,this.userKey=n;let{config:r,name:i}=this.auth;this.fullUserKey=Or(this.userKey,r.apiKey,i),this.fullPersistenceKey=Or(`persistence`,r.apiKey,i),this.boundEventHandler=t._onStorageEvent.bind(t);try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e==`string`){let t=await pr(this.auth,{idToken:e}).catch(()=>void 0);return t?Lo._fromGetAccountInfoResponse(this.auth,t,e):null}return Lo._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(t,n,r=`authUser`){if(!n.length)return new e(N(Bo),t,r);let i=(await Promise.all(n.map(async e=>{try{if(await e._isAvailable())return e}catch{return}}))).filter(e=>e),a=i[0]||N(Bo),o=Or(r,t.config.apiKey,t.name),s=null;for(let e of n)try{let n=await e._get(o);if(n){let r;if(typeof n==`string`){let e=await pr(t,{idToken:n}).catch(()=>void 0);if(!e)break;r=await Lo._fromGetAccountInfoResponse(t,e,n)}else r=Lo._fromJSON(t,n);e!==a&&(s=r),a=e;break}}catch{}let c=i.filter(e=>e._shouldAllowMigration);return!a._shouldAllowMigration||!c.length?new e(a,t,r):(a=c[0],s&&await a._set(o,s.toJSON()),await Promise.all(n.map(async e=>{if(e!==a)try{await e._remove(o)}catch{}})),new e(a,t,r))}},Ho=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let n=t=>new Promise((n,r)=>{try{n(e(t))}catch(e){r(e)}});n.onAbort=t,this.queue.push(n);let r=this.queue.length-1;return()=>{this.queue[r]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let n of this.queue)await n(e),n.onAbort&&t.push(n.onAbort)}catch(e){t.reverse();for(let e of t)try{e()}catch{}throw this.auth._errorFactory.create(`login-blocked`,{originalMessage:e?.message})}}},Uo=6,Wo=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??Uo,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState===`ENFORCEMENT_STATE_UNSPECIFIED`&&(this.enforcementState=`OFF`),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join(``)??``,this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&=t.meetsMinPasswordLength??!0,t.isValid&&=t.meetsMaxPasswordLength??!0,t.isValid&&=t.containsLowercaseLetter??!0,t.isValid&&=t.containsUppercaseLetter??!0,t.isValid&&=t.containsNumericCharacter??!0,t.isValid&&=t.containsNonAlphanumericCharacter??!0,t}validatePasswordLengthOptions(e,t){let n=this.customStrengthOptions.minPasswordLength,r=this.customStrengthOptions.maxPasswordLength;n&&(t.meetsMinPasswordLength=e.length>=n),r&&(t.meetsMaxPasswordLength=e.length<=r)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let n;for(let r=0;r<e.length;r++)n=e.charAt(r),this.updatePasswordCharacterOptionsStatuses(t,n>=`a`&&n<=`z`,n>=`A`&&n<=`Z`,n>=`0`&&n<=`9`,this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,t,n,r,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||=t),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||=n),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||=r),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||=i)}},Go=class{constructor(e,t,n,r){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=n,this.config=r,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Ko(this),this.idTokenSubscription=new Ko(this),this.beforeStateQueue=new Ho(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=To,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=r.sdkClientVersion,this._persistenceManagerAvailable=new Promise(e=>this._resolvePersistenceManagerAvailable=e)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=N(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await Vo.create(this,e)}catch(e){Kn(`Failed to initialize persistence: ${e}`),this.persistenceManager=await Vo.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(t)}catch(e){Kn(`Failed to initialize current user: ${e}`),await this.directlySetCurrentUser(null).catch(()=>{})}this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await pr(this,{idToken:e}),n=await Lo._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(n)}catch(e){console.warn(`FirebaseServerApp could not login user with provided authIdToken: `,e),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(x(this.app)){let e=this.app.settings.authIdToken;return e?new Promise(t=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(e).then(t,t))}):this.directlySetCurrentUser(null)}let t=await this.assertedPersistence.getCurrentUser(),n=t,r=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let t=this.redirectUser?._redirectEventId,i=n?._redirectEventId,a=await this.tryRedirectSignIn(e);(!t||t===i)&&a?.user&&(n=a.user,r=!0)}if(!n)return this.directlySetCurrentUser(null);if(!n._redirectEventId){if(r)try{await this.beforeStateQueue.runMiddleware(n)}catch(e){n=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(e))}return n?this.reloadAndSetCurrentUserOrClear(n):this.directlySetCurrentUser(null)}return D(this._popupRedirectResolver,this,`argument-error`),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===n._redirectEventId?this.directlySetCurrentUser(n):this.reloadAndSetCurrentUserOrClear(n)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await xr(e)}catch(e){if(e?.code!==`auth/network-request-failed`)return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=tr()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(x(this.app))return Promise.reject(E(this));let t=e?v(e):null;return t&&D(t.auth.config.apiKey===this.config.apiKey,this,`invalid-user-token`),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&D(this.tenantId===e.tenantId,this,`tenant-id-mismatch`),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return x(this.app)?Promise.reject(E(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return x(this.app)?Promise.reject(E(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(N(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion===this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?t.validatePassword(e):Promise.reject(this._errorFactory.create(`unsupported-password-policy-schema-version`,{}))}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await Hr(this),t=new Wo(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Te(`auth`,`Firebase`,e())}onAuthStateChanged(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let n=this.onAuthStateChanged(()=>{n(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t={providerId:`apple.com`,tokenType:`ACCESS_TOKEN`,token:e,idToken:await this.currentUser.getIdToken()};this.tenantId!=null&&(t.tenantId=this.tenantId),await Er(this,t)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let n=await this.getOrInitRedirectPersistenceManager(t);return e===null?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&N(e)||this._popupRedirectResolver;D(t,this,`argument-error`),this.redirectPersistenceManager=await Vo.create(this,[N(t._redirectPersistence)],`redirectUser`),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,n,r){if(this._deleted)return()=>{};let i=typeof t==`function`?t:t.next.bind(t),a=!1,o=this._isInitialized?Promise.resolve():this._initializationPromise;if(D(o,this,`internal-error`),o.then(()=>{a||i(this.currentUser)}).catch(e=>{if(!a){if(typeof t!=`function`&&t.error)t.error(e);else if(n)n(e);else throw e}}),typeof t==`function`){let i=e.addObserver(t,n,r);return()=>{a=!0,i()}}{let n=e.addObserver(t);return()=>{a=!0,n()}}}async directlySetCurrentUser(e){if(this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,this.persistenceManager)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(e){let t=e?.message||String(e),n=Jn(this,`internal-error`,`An internal AuthError has occurred: ${t}`);throw n.customData={originalError:e},n}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return D(this.persistenceManager,this,`internal-error`),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Vr(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e[`X-Firebase-gmpid`]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e[`X-Firebase-Client`]=t);let n=await this._getAppCheckToken();return n&&(e[`X-Firebase-AppCheck`]=n),e}async _getAppCheckToken(){if(x(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&Kn(`Error while retrieving App Check token: ${e.error}`),e?.token}},Ko=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=re(e=>this.observer=e)}get next(){return D(this.observer,this.auth,`internal-error`),this.observer.next.bind(this.observer)}},qo={async loadJS(){throw Error(`Unable to load external scripts`)},recaptchaV2Script:``,recaptchaEnterpriseScript:``,gapiScript:``},Jo=500,Yo=6e4,Xo=0xe8d4a51000,Zo=class{constructor(e){this.auth=e,this.counter=Xo,this._widgets=new Map}render(e,t){let n=this.counter;return this._widgets.set(n,new es(e,this.auth.name,t||{})),this.counter++,n}reset(e){let t=e||Xo;this._widgets.get(t)?.delete(),this._widgets.delete(t)}getResponse(e){let t=e||Xo;return this._widgets.get(t)?.getResponse()||``}async execute(e){let t=e||Xo;return this._widgets.get(t)?.execute(),``}},Qo=class{constructor(){this.enterprise=new $o}ready(e){e()}execute(e,t){return Promise.resolve(`token`)}render(e,t){return``}},$o=class{ready(e){e()}execute(e,t){return Promise.resolve(`token`)}render(e,t){return``}},es=class{constructor(e,t,n){this.params=n,this.timerId=null,this.deleted=!1,this.responseToken=null,this.clickHandler=()=>{this.execute()};let r=typeof e==`string`?document.getElementById(e):e;D(r,`argument-error`,{appName:t}),this.container=r,this.isVisible=this.params.size!==`invisible`,this.isVisible?this.execute():this.container.addEventListener(`click`,this.clickHandler)}getResponse(){return this.checkIfDeleted(),this.responseToken}delete(){this.checkIfDeleted(),this.deleted=!0,this.timerId&&=(clearTimeout(this.timerId),null),this.container.removeEventListener(`click`,this.clickHandler)}execute(){this.checkIfDeleted(),!this.timerId&&(this.timerId=window.setTimeout(()=>{this.responseToken=Yr(50);let{callback:e,"expired-callback":t}=this.params;if(e)try{e(this.responseToken)}catch{}this.timerId=window.setTimeout(()=>{if(this.timerId=null,this.responseToken=null,t)try{t()}catch{}this.isVisible&&this.execute()},Yo)},Jo))}checkIfDeleted(){if(this.deleted)throw Error(`reCAPTCHA mock was already deleted!`)}},ts=`recaptcha-enterprise`,ns=`NO_RECAPTCHA`,rs=`onFirebaseAuthREInstanceReady`,is=class e{constructor(e){this.type=ts,this.auth=P(e)}async verify(t=`verify`,n=!1){async function r(e){if(!n){if(e.tenantId==null&&e._agentRecaptchaConfig!=null)return e._agentRecaptchaConfig.siteKey;if(e.tenantId!=null&&e._tenantRecaptchaConfigs[e.tenantId]!==void 0)return e._tenantRecaptchaConfigs[e.tenantId].siteKey}return new Promise(async(t,n)=>{ur(e,{clientType:`CLIENT_TYPE_WEB`,version:`RECAPTCHA_ENTERPRISE`}).then(r=>{if(r.recaptchaKey===void 0)n(Error(`recaptcha Enterprise site key undefined`));else{let n=new No(r);return e.tenantId==null?e._agentRecaptchaConfig=n:e._tenantRecaptchaConfigs[e.tenantId]=n,t(n.siteKey)}}).catch(e=>{n(e)})})}function i(e,n,r){let i=window.grecaptcha;cr(i)?i.enterprise.ready(()=>{i.enterprise.execute(e,{action:t}).then(e=>{n(e)}).catch(()=>{n(ns)})}):r(Error(`No reCAPTCHA enterprise script loaded.`))}return this.auth.settings.appVerificationDisabledForTesting?new Qo().execute(`siteKey`,{action:`verify`}):new Promise((t,a)=>{r(this.auth).then(async r=>{if(!n&&cr(window.grecaptcha)&&e.scriptInjectionDeferred)await e.scriptInjectionDeferred.promise,i(r,t,a);else{if(typeof window>`u`){a(Error(`RecaptchaVerifier is only supported in browser`));return}let n=Kr();n.length!==0&&(n+=r+`&onload=${rs}`),e.scriptInjectionDeferred=new Se,window[rs]=()=>{e.scriptInjectionDeferred?.resolve()},Wr(n).then(()=>e.scriptInjectionDeferred?.promise).then(()=>{i(r,t,a)}).catch(e=>{a(e)})}}).catch(e=>{a(e)})})}},is.scriptInjectionDeferred=null,as=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return O(`not implemented`)}_getIdTokenResponse(e){return O(`not implemented`)}_linkToIdToken(e,t){return O(`not implemented`)}_getReauthenticationResolver(e){return O(`not implemented`)}},os=class e extends as{constructor(e,t,n,r=null){super(`password`,n),this._email=e,this._password=t,this._tenantId=r}static _fromEmailAndPassword(t,n){return new e(t,n,`password`)}static _fromEmailAndCode(t,n,r=null){return new e(t,n,`emailLink`,r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e==`string`?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod===`password`)return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod===`emailLink`)return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case`password`:return Zr(e,{returnSecureToken:!0,email:this._email,password:this._password,clientType:`CLIENT_TYPE_WEB`},`signInWithPassword`,ui,`EMAIL_PASSWORD_PROVIDER`);case`emailLink`:return gi(e,{email:this._email,oobCode:this._password});default:w(e,`internal-error`)}}async _linkToIdToken(e,t){switch(this.signInMethod){case`password`:return Zr(e,{idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:`CLIENT_TYPE_WEB`},`signUpPassword`,ci,`EMAIL_PASSWORD_PROVIDER`);case`emailLink`:return _i(e,{idToken:t,email:this._email,oobCode:this._password});default:w(e,`internal-error`)}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}},ss=`http://localhost`,L=class e extends as{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(t){let n=new e(t.providerId,t.signInMethod);return t.idToken||t.accessToken?(t.idToken&&(n.idToken=t.idToken),t.accessToken&&(n.accessToken=t.accessToken),t.nonce&&!t.pendingToken&&(n.nonce=t.nonce),t.pendingToken&&(n.pendingToken=t.pendingToken)):t.oauthToken&&t.oauthTokenSecret?(n.accessToken=t.oauthToken,n.secret=t.oauthTokenSecret):w(`argument-error`),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(t){let{providerId:n,signInMethod:r,...i}=typeof t==`string`?JSON.parse(t):t;if(!n||!r)return null;let a=new e(n,r);return a.idToken=i.idToken||void 0,a.accessToken=i.accessToken||void 0,a.secret=i.secret,a.nonce=i.nonce,a.pendingToken=i.pendingToken||null,a}_getIdTokenResponse(e){return vi(e,this.buildRequest())}_linkToIdToken(e,t){let n=this.buildRequest();return n.idToken=t,vi(e,n)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,vi(e,t)}buildRequest(){let e={requestUri:ss,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=h(t)}return e}},cs={USER_NOT_FOUND:`user-not-found`},ls=class e extends as{constructor(e){super(`phone`,`phone`),this.params=e}static _fromVerification(t,n){return new e({verificationId:t,verificationCode:n})}static _fromTokenResponse(t,n){return new e({phoneNumber:t,temporaryProof:n})}_getIdTokenResponse(e){return bi(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return xi(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return Si(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:n,verificationCode:r}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:n,code:r}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(t){typeof t==`string`&&(t=JSON.parse(t));let{verificationId:n,verificationCode:r,phoneNumber:i,temporaryProof:a}=t;return!r&&!n&&!i&&!a?null:new e({verificationId:n,verificationCode:r,phoneNumber:i,temporaryProof:a})}},us=class e{constructor(e){let t=g(_(e)),n=t.apiKey??null,r=t.oobCode??null,i=Ci(t.mode??null);D(n&&r&&i,`argument-error`),this.apiKey=n,this.operation=i,this.code=r,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(t){let n=wi(t);try{return new e(n)}catch{return null}}},R=class e{constructor(){this.providerId=e.PROVIDER_ID}static credential(e,t){return os._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let n=us.parseLink(t);return D(n,`argument-error`),os._fromEmailAndCode(e,n.code,n.tenantId)}},R.PROVIDER_ID=`password`,R.EMAIL_PASSWORD_SIGN_IN_METHOD=`password`,R.EMAIL_LINK_SIGN_IN_METHOD=`emailLink`,ds=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}},fs=class extends ds{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}},z=class e extends fs{static credentialFromJSON(e){let t=typeof e==`string`?JSON.parse(e):e;return D(`providerId`in t&&`signInMethod`in t,`argument-error`),L._fromParams(t)}credential(e){return this._credential({...e,nonce:e.rawNonce})}_credential(e){return D(e.idToken||e.accessToken,`argument-error`),L._fromParams({...e,providerId:this.providerId,signInMethod:this.providerId})}static credentialFromResult(t){return e.oauthCredentialFromTaggedObject(t)}static credentialFromError(t){return e.oauthCredentialFromTaggedObject(t.customData||{})}static oauthCredentialFromTaggedObject({_tokenResponse:t}){if(!t)return null;let{oauthIdToken:n,oauthAccessToken:r,oauthTokenSecret:i,pendingToken:a,nonce:o,providerId:s}=t;if(!r&&!i&&!n&&!a||!s)return null;try{return new e(s)._credential({idToken:n,accessToken:r,nonce:o,pendingToken:a})}catch{return null}}},ps=class e extends fs{constructor(){super(`facebook.com`)}static credential(t){return L._fromParams({providerId:e.PROVIDER_ID,signInMethod:e.FACEBOOK_SIGN_IN_METHOD,accessToken:t})}static credentialFromResult(t){return e.credentialFromTaggedObject(t)}static credentialFromError(t){return e.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:t}){if(!t||!(`oauthAccessToken`in t)||!t.oauthAccessToken)return null;try{return e.credential(t.oauthAccessToken)}catch{return null}}},ps.FACEBOOK_SIGN_IN_METHOD=`facebook.com`,ps.PROVIDER_ID=`facebook.com`,B=class e extends fs{constructor(){super(`google.com`),this.addScope(`profile`)}static credential(t,n){return L._fromParams({providerId:e.PROVIDER_ID,signInMethod:e.GOOGLE_SIGN_IN_METHOD,idToken:t,accessToken:n})}static credentialFromResult(t){return e.credentialFromTaggedObject(t)}static credentialFromError(t){return e.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:t}){if(!t)return null;let{oauthIdToken:n,oauthAccessToken:r}=t;if(!n&&!r)return null;try{return e.credential(n,r)}catch{return null}}},B.GOOGLE_SIGN_IN_METHOD=`google.com`,B.PROVIDER_ID=`google.com`,ms=class e extends fs{constructor(){super(`github.com`)}static credential(t){return L._fromParams({providerId:e.PROVIDER_ID,signInMethod:e.GITHUB_SIGN_IN_METHOD,accessToken:t})}static credentialFromResult(t){return e.credentialFromTaggedObject(t)}static credentialFromError(t){return e.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:t}){if(!t||!(`oauthAccessToken`in t)||!t.oauthAccessToken)return null;try{return e.credential(t.oauthAccessToken)}catch{return null}}},ms.GITHUB_SIGN_IN_METHOD=`github.com`,ms.PROVIDER_ID=`github.com`,hs=class e extends fs{constructor(){super(`twitter.com`)}static credential(t,n){return L._fromParams({providerId:e.PROVIDER_ID,signInMethod:e.TWITTER_SIGN_IN_METHOD,oauthToken:t,oauthTokenSecret:n})}static credentialFromResult(t){return e.credentialFromTaggedObject(t)}static credentialFromError(t){return e.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:t}){if(!t)return null;let{oauthAccessToken:n,oauthTokenSecret:r}=t;if(!n||!r)return null;try{return e.credential(n,r)}catch{return null}}},hs.TWITTER_SIGN_IN_METHOD=`twitter.com`,hs.PROVIDER_ID=`twitter.com`,gs=class e{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(t,n,r,i=!1){let a=await Lo._fromIdTokenResponse(t,r,i),o=Ei(r);return new e({user:a,providerId:o,_tokenResponse:r,operationType:n})}static async _forOperation(t,n,r){await t._updateTokensIfNecessary(r,!0);let i=Ei(r);return new e({user:t,providerId:i,_tokenResponse:r,operationType:n})}},_s=class e extends we{constructor(t,n,r,i){super(n.code,n.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,e.prototype),this.customData={appName:t.name,tenantId:t.tenantId??void 0,_serverResponse:n.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(t,n,r,i){return new e(t,n,r,i)}},vs=class{constructor(e,t,n={}){this.isNewUser=e,this.providerId=t,this.profile=n}},ys=class extends vs{constructor(e,t,n,r){super(e,t,n),this.username=r}},bs=class extends vs{constructor(e,t){super(e,`facebook.com`,t)}},xs=class extends ys{constructor(e,t){super(e,`github.com`,t,typeof t?.login==`string`?t?.login:null)}},Ss=class extends vs{constructor(e,t){super(e,`google.com`,t)}},Cs=class extends ys{constructor(e,t,n){super(e,`twitter.com`,t,n)}},ws=`__sak`,Ts=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(ws,`1`),this.storage.removeItem(ws),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}},Es=1e3,Ds=10,Os=class extends Ts{constructor(){super(()=>window.localStorage,`LOCAL`),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Br(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let n=this.storage.getItem(t),r=this.localCache[t];n!==r&&e(t,r,n)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((e,t,n)=>{this.notifyListeners(e,n)});return}let n=e.key;t?this.detachListener():this.stopPolling();let r=()=>{let e=this.storage.getItem(n);!t&&this.localCache[n]===e||this.notifyListeners(n,e)},i=this.storage.getItem(n);zr()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(r,Ds):r()}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let e of Array.from(n))e(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,n)=>{this.onStorageEvent(new StorageEvent(`storage`,{key:e,oldValue:t,newValue:n}),!0)})},Es)}stopPolling(){this.pollTimer&&=(clearInterval(this.pollTimer),null)}attachListener(){window.addEventListener(`storage`,this.boundEventHandler)}detachListener(){window.removeEventListener(`storage`,this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}},Os.type=`LOCAL`,ks=Os,As=1e3,js=class{constructor(){this.type=`COOKIE`,this.listenerUnsubscribes=new Map}_getFinalTarget(e){let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set(`finalTarget`,e),t}async _isAvailable(){return typeof isSecureContext==`boolean`&&!isSecureContext||typeof navigator>`u`||typeof document>`u`?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=_a(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:ga(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let t=_a(e);document.cookie=`${t}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch(`/__cookies__`,{method:`DELETE`}).catch(()=>void 0)}_addListener(e,t){if(!this._isAvailable())return;let n=_a(e);if(window.cookieStore){let e=(e=>{let r=e.changed.find(e=>e.name===n);r&&t(r.value),e.deleted.find(e=>e.name===n)&&t(null)});return this.listenerUnsubscribes.set(t,()=>window.cookieStore.removeEventListener(`change`,e)),window.cookieStore.addEventListener(`change`,e)}let r=ga(n),i=setInterval(()=>{let e=ga(n);e!==r&&(t(e),r=e)},As);this.listenerUnsubscribes.set(t,()=>clearInterval(i))}_removeListener(e,t){let n=this.listenerUnsubscribes.get(t);n&&(n(),this.listenerUnsubscribes.delete(t))}},js.type=`COOKIE`,Ms=class extends Ts{constructor(){super(()=>window.sessionStorage,`SESSION`)}_addListener(e,t){}_removeListener(e,t){}},Ms.type=`SESSION`,Ns=Ms,Ps=class e{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(t){let n=this.receivers.find(e=>e.isListeningto(t));if(n)return n;let r=new e(t);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:n,eventType:r,data:i}=t.data,a=this.handlersMap[r];if(!a?.size)return;t.ports[0].postMessage({status:`ack`,eventId:n,eventType:r});let o=await va(Array.from(a).map(async e=>e(t.origin,i)));t.ports[0].postMessage({status:`done`,eventId:n,eventType:r,response:o})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener(`message`,this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener(`message`,this.boundEventHandler)}},Ps.receivers=[],Fs=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener(`message`,e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,n=50){let r=typeof MessageChannel<`u`?new MessageChannel:null;if(!r)throw Error(`connection_unavailable`);let i,a;return new Promise((o,s)=>{let c=ya(``,20);r.port1.start();let l=setTimeout(()=>{s(Error(`unsupported_event`))},n);a={messageChannel:r,onMessage(e){let t=e;if(t.data.eventId===c)switch(t.data.status){case`ack`:clearTimeout(l),i=setTimeout(()=>{s(Error(`timeout`))},3e3);break;case`done`:clearTimeout(i),o(t.data.response);break;default:clearTimeout(l),clearTimeout(i),s(Error(`invalid_response`))}}},this.handlers.add(a),r.port1.addEventListener(`message`,a.onMessage),this.target.postMessage({eventType:e,eventId:c,data:t},[r.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}},Is=`firebaseLocalStorageDb`,Ls=1,Rs=`firebaseLocalStorage`,zs=`fbase_key`,Bs=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener(`success`,()=>{e(this.request.result)}),this.request.addEventListener(`error`,()=>{t(this.request.error)})})}},Vs=800,Hs=3,Us=class{registerLifecycleListeners(){typeof window<`u`&&typeof window.addEventListener==`function`&&(window.addEventListener(`pagehide`,this.onPageHide),window.addEventListener(`pageshow`,this.onPageShow))}unregisterLifecycleListeners(){typeof window<`u`&&typeof window.removeEventListener==`function`&&(window.removeEventListener(`pagehide`,this.onPageHide),window.removeEventListener(`pageshow`,this.onPageShow))}constructor(){this.type=`LOCAL`,this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopPolling(),this.dbPromise&&=(this.dbPromise.then(e=>e.close()).catch(()=>{}),null)},this.onPageShow=()=>{this.isClosing&&(this.isClosing=!1,Object.keys(this.listeners).length>0&&this.startPolling())},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.dbPromise?this.dbPromise:(this.dbPromise=Da(),this.dbPromise.catch(()=>{this.dbPromise=null}),this.dbPromise)}async _withRetries(e){let t=0;for(;;)try{return await e(await this._openDb())}catch(e){if(t++>Hs)throw e;if(this.dbPromise){let e=this.dbPromise;this.dbPromise=null;try{(await e).close()}catch{}}}}async initializeServiceWorkerMessaging(){return xa()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Ps._getInstance(wa()),this.receiver._subscribe(`keyChanged`,async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe(`ping`,async(e,t)=>[`keyChanged`])}async initializeSender(){if(this.activeServiceWorker=await Sa(),!this.activeServiceWorker)return;this.sender=new Fs(this.activeServiceWorker);let e=await this.sender._send(`ping`,{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes(`keyChanged`)&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||Ca()!==this.activeServiceWorker))try{await this.sender._send(`keyChanged`,{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{return indexedDB?(await this._withRetries(async e=>{await Oa(e,ws,`1`),await Aa(e,ws)}),!0):!1}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(n=>Oa(n,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(t=>ka(t,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>Aa(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){if(this.isClosing)return[];try{let e=await this._withRetries(e=>{let t=Ta(e,!1).getAll();return new Bs(t).toPromise()});if(this.isClosing||!e||this.pendingWrites!==0)return[];let t=[],n=new Set;if(e.length!==0)for(let{fbase_key:r,value:i}of e)n.add(r),JSON.stringify(this.localCache[r])!==JSON.stringify(i)&&(this.notifyListeners(r,i),t.push(r));for(let e of Object.keys(this.localCache))this.localCache[e]&&!n.has(e)&&(this.notifyListeners(e,null),t.push(e));return t}catch(e){return this.isClosing||Kn(`Firebase Auth cross-tab polling failed with error: ${e}`),[]}}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let e of Array.from(n))e(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),Vs)}stopPolling(){this.pollTimer&&=(clearInterval(this.pollTimer),null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.startPolling(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopPolling(),this.unregisterLifecycleListeners())}},Us.type=`LOCAL`,Ws=Us,Gs=Jr(`rcb`),Ks=new Do(3e4,6e4),qs=class{constructor(){this.hostLanguage=``,this.counter=0,this.librarySeparatelyLoaded=!!F().grecaptcha?.render}load(e,t=``){return D(Pa(t),e,`argument-error`),this.shouldResolveImmediately(t)&&sr(F().grecaptcha)?Promise.resolve(F().grecaptcha):new Promise((n,r)=>{let i=F().setTimeout(()=>{r(T(e,`network-request-failed`))},Ks.get());F()[Gs]=()=>{F().clearTimeout(i),delete F()[Gs];let a=F().grecaptcha;if(!a||!sr(a)){r(T(e,`internal-error`));return}let o=a.render;a.render=(e,t)=>{let n=o(e,t);return this.counter++,n},this.hostLanguage=t,n(a)},Wr(`${Gr()}?${h({onload:Gs,render:`explicit`,hl:t})}`).catch(()=>{clearTimeout(i),r(T(e,`internal-error`))})})}clearedOneInstance(){this.counter--}shouldResolveImmediately(e){return!!F().grecaptcha?.render&&(e===this.hostLanguage||this.counter>0||this.librarySeparatelyLoaded)}},Js=class{async load(e){return new Zo(e)}clearedOneInstance(){}},Ys=`recaptcha`,Xs={theme:`light`,type:`image`},Zs=class{constructor(e,t,n={...Xs}){this.parameters=n,this.type=Ys,this.destroyed=!1,this.widgetId=null,this.tokenChangeListeners=new Set,this.renderPromise=null,this.recaptcha=null,this.auth=P(e),this.isInvisible=this.parameters.size===`invisible`,D(typeof document<`u`,this.auth,`operation-not-supported-in-this-environment`);let r=typeof t==`string`?document.getElementById(t):t;D(r,this.auth,`argument-error`),this.container=r,this.parameters.callback=this.makeTokenCallback(this.parameters.callback),this._recaptchaLoader=this.auth.settings.appVerificationDisabledForTesting?new Js:new qs,this.validateStartingState()}async verify(){this.assertNotDestroyed();let e=await this.render(),t=this.getAssertedRecaptcha();return t.getResponse(e)||new Promise(n=>{let r=e=>{e&&(this.tokenChangeListeners.delete(r),n(e))};this.tokenChangeListeners.add(r),this.isInvisible&&t.execute(e)})}render(){try{this.assertNotDestroyed()}catch(e){return Promise.reject(e)}return this.renderPromise||=this.makeRenderPromise().catch(e=>{throw this.renderPromise=null,e}),this.renderPromise}_reset(){this.assertNotDestroyed(),this.widgetId!==null&&this.getAssertedRecaptcha().reset(this.widgetId)}clear(){this.assertNotDestroyed(),this.destroyed=!0,this._recaptchaLoader.clearedOneInstance(),this.isInvisible||this.container.childNodes.forEach(e=>{this.container.removeChild(e)})}validateStartingState(){D(!this.parameters.sitekey,this.auth,`argument-error`),D(this.isInvisible||!this.container.hasChildNodes(),this.auth,`argument-error`),D(typeof document<`u`,this.auth,`operation-not-supported-in-this-environment`)}makeTokenCallback(e){return t=>{if(this.tokenChangeListeners.forEach(e=>e(t)),typeof e==`function`)e(t);else if(typeof e==`string`){let n=F()[e];typeof n==`function`&&n(t)}}}assertNotDestroyed(){D(!this.destroyed,this.auth,`internal-error`)}async makeRenderPromise(){if(await this.init(),!this.widgetId){let e=this.container;if(!this.isInvisible){let t=document.createElement(`div`);e.appendChild(t),e=t}this.widgetId=this.getAssertedRecaptcha().render(e,this.parameters)}return this.widgetId}async init(){D(Qn()&&!xa(),this.auth,`internal-error`),await Fa(),this.recaptcha=await this._recaptchaLoader.load(this.auth,this.auth.languageCode||void 0);let e=await lr(this.auth);D(e,this.auth,`internal-error`),this.parameters.sitekey=e}getAssertedRecaptcha(){return D(this.recaptcha,this.auth,`internal-error`),this.recaptcha}},Qs=class{constructor(e,t){this.verificationId=e,this.onConfirmation=t}confirm(e){let t=ls._fromVerification(this.verificationId,e);return this.onConfirmation(t)}},$s=class e{constructor(t){this.providerId=e.PROVIDER_ID,this.auth=P(t)}verifyPhoneNumber(e,t){return Ra(this.auth,e,v(t))}static credential(e,t){return ls._fromVerification(e,t)}static credentialFromResult(t){let n=t;return e.credentialFromTaggedObject(n)}static credentialFromError(t){return e.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:n}=e;return t&&n?ls._fromTokenResponse(t,n):null}},$s.PROVIDER_ID=`phone`,$s.PHONE_SIGN_IN_METHOD=`phone`,ec=class extends as{constructor(e){super(`custom`,`custom`),this.params=e}_getIdTokenResponse(e){return vi(e,this._buildIdpRequest())}_linkToIdToken(e,t){return vi(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return vi(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}},tc=class{constructor(e,t,n,r,i=!1){this.auth=e,this.resolver=n,this.user=r,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(e){this.reject(e)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:n,postBody:r,tenantId:i,error:a,type:o}=e;if(a){this.reject(a);return}let s={auth:this.auth,requestUri:t,sessionId:n,tenantId:i||void 0,postBody:r||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(o)(s))}catch(e){this.reject(e)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case`signInViaPopup`:case`signInViaRedirect`:return Va;case`linkViaPopup`:case`linkViaRedirect`:return Ua;case`reauthViaPopup`:case`reauthViaRedirect`:return Ha;default:w(this.auth,`internal-error`)}}resolve(e){k(this.pendingPromise,`Pending promise was never set`),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){k(this.pendingPromise,`Pending promise was never set`),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}},nc=new Do(2e3,1e4),rc=class e extends tc{constructor(t,n,r,i,a){super(t,n,i,a),this.provider=r,this.authWindow=null,this.pollId=null,e.currentPopupAction&&e.currentPopupAction.cancel(),e.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return D(e,this.auth,`internal-error`),e}async onExecution(){k(this.filter.length===1,`Popup operations only handle one event`);let e=ya();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(e=>{this.reject(e)}),this.resolver._isIframeWebStorageSupported(this.auth,e=>{e||this.reject(T(this.auth,`web-storage-unsupported`))}),this.pollUserCancellation()}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(T(this.auth,`cancelled-popup-request`))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,e.currentPopupAction=null}pollUserCancellation(){let e=()=>{if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(T(this.auth,`popup-closed-by-user`))},8e3);return}this.pollId=window.setTimeout(e,nc.get())};e()}},rc.currentPopupAction=null,ic=`pendingRedirect`,ac=new Map,oc=class extends tc{constructor(e,t,n=!1){super(e,[`signInViaRedirect`,`linkViaRedirect`,`reauthViaRedirect`,`unknown`],t,void 0,n),this.eventId=null}async execute(){let e=ac.get(this.auth._key());if(!e){try{let t=await Ka(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(t)}catch(t){e=()=>Promise.reject(t)}ac.set(this.auth._key(),e)}return this.bypassAuthState||ac.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type===`signInViaRedirect`)return super.onAuthEvent(e);if(e.type===`unknown`){this.resolve(null);return}if(e.eventId){let t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}},sc=6e5,cc=class{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(n=>{this.isEventForConsumer(e,n)&&(t=!0,this.sendToConsumer(e,n),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!oo(e)?t:(this.hasHandledPotentialRedirect=!0,t||=(this.queuedRedirectEvent=e,!0),t)}sendToConsumer(e,t){if(e.error&&!ao(e)){let n=e.error.code?.split(`auth/`)[1]||`internal-error`;t.onError(T(this.auth,n))}else t.onAuthEvent(e)}isEventForConsumer(e,t){let n=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&n}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=sc&&this.cachedEventUids.clear(),this.cachedEventUids.has(io(e))}saveEventToCache(e){this.cachedEventUids.add(io(e)),this.lastProcessedEventTime=Date.now()}},lc=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,uc=/^https?/,dc=new Do(3e4,6e4),fc=null,pc=new Do(5e3,15e3),mc=`__/auth/iframe`,hc=`emulator/auth/iframe`,gc={style:{position:`absolute`,top:`-100px`,width:`1px`,height:`1px`},"aria-hidden":`true`,tabindex:`-1`},_c=new Map([[`identitytoolkit.googleapis.com`,`p`],[`staging-identitytoolkit.sandbox.googleapis.com`,`s`],[`test-identitytoolkit.sandbox.googleapis.com`,`t`]]),vc={location:`yes`,resizable:`yes`,statusbar:`yes`,toolbar:`no`},yc=500,bc=600,xc=`_blank`,Sc=`http://localhost`,Cc=class{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}},wc=`__/auth/handler`,Tc=`emulator/auth/handler`,Ec=`fac`,Dc=`webStorageSupport`,Oc=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Ns,this._completeRedirectFn=no,this._overrideRedirectResult=Ja}async _openPopup(e,t,n,r){return k(this.eventManagers[e._key()]?.manager,`_initialize() not called before _openPopup()`),go(e,await vo(e,t,n,Zn(),r),ya())}async _openRedirect(e,t,n,r){return await this._originValidation(e),ba(await vo(e,t,n,Zn(),r)),new Promise(()=>{})}_initialize(e){let t=e._key();if(this.eventManagers[t]){let{manager:e,promise:n}=this.eventManagers[t];return e?Promise.resolve(e):(k(n,`If manager is not set, promise should be`),n)}let n=this.initAndGetManager(e);return this.eventManagers[t]={promise:n},n.catch(()=>{delete this.eventManagers[t]}),n}async initAndGetManager(e){let t=await ho(e),n=new cc(e);return t.register(`authEvent`,t=>(D(t?.authEvent,e,`invalid-auth-event`),{status:n.onEvent(t.authEvent)?`ACK`:`ERROR`}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:n},this.iframes[e._key()]=t,n}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Dc,{type:Dc},n=>{let r=n?.[0]?.[Dc];r!==void 0&&t(!!r),w(e,`internal-error`)},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=co(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return Br()||jr()||Lr()}},kc=Oc,Ac=class{constructor(e){this.factorId=e}_process(e,t,n){switch(t.type){case`enroll`:return this._finalizeEnroll(e,t.credential,n);case`signin`:return this._finalizeSignIn(e,t.credential);default:return O(`unexpected MultiFactorSessionType`)}}},jc=class e extends Ac{constructor(e){super(`phone`),this.credential=e}static _fromCredential(t){return new e(t)}_finalizeEnroll(e,t,n){return pa(e,{idToken:t,displayName:n,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return Ma(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Mc=class{constructor(){}static assertion(e){return jc._fromCredential(e)}},Mc.FACTOR_ID=`phone`,Nc=class{static assertionForEnrollment(e,t){return Pc._fromSecret(e,t)}static assertionForSignIn(e,t){return Pc._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;D(t.user?.auth!==void 0,`internal-error`);let n=await ma(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return Fc._fromStartTotpMfaEnrollmentResponse(n,t.user.auth)}},Nc.FACTOR_ID=`totp`,Pc=class e extends Ac{constructor(e,t,n){super(`totp`),this.otp=e,this.enrollmentId=t,this.secret=n}static _fromSecret(t,n){return new e(n,void 0,t)}static _fromEnrollmentId(t,n){return new e(n,t)}async _finalizeEnroll(e,t,n){return D(this.secret!==void 0,e,`argument-error`),ha(e,{idToken:t,displayName:n,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){D(this.enrollmentId!==void 0&&this.otp!==void 0,e,`argument-error`);let n={verificationCode:this.otp};return Na(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:n})}},Fc=class e{constructor(e,t,n,r,i,a,o){this.sessionInfo=a,this.auth=o,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=n,this.codeIntervalSeconds=r,this.enrollmentCompletionDeadline=i}static _fromStartTotpMfaEnrollmentResponse(t,n){return new e(t.totpSessionInfo.sharedSecretKey,t.totpSessionInfo.hashingAlgorithm,t.totpSessionInfo.verificationCodeLength,t.totpSessionInfo.periodSec,new Date(t.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),t.totpSessionInfo.sessionInfo,n)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let n=!1;return(bo(e)||bo(t))&&(n=!0),n&&(bo(e)&&(e=this.auth.currentUser?.email||`unknownuser`),bo(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}},Ic=`@firebase/auth`,Lc=`1.13.6`,Rc=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(t=>{e(t?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){D(this.auth._initializationPromise,`dependent-sdk-initialized-before-auth`)}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}},zc=xe(`authIdTokenMaxAge`)||300,Bc=null,Vc=e=>async t=>{let n=t&&await t.getIdTokenResult(),r=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(r&&r>zc)return;let i=n?.token;Bc!==i&&(Bc=i,await fetch(e,{method:i?`POST`:`DELETE`,headers:i?{Authorization:`Bearer ${i}`}:{}}))},Ur({loadJS(e){return new Promise((t,n)=>{let r=document.createElement(`script`);r.setAttribute(`src`,e),r.onload=t,r.onerror=e=>{let t=T(`internal-error`);t.customData=e,n(t)},r.type=`text/javascript`,r.charset=`UTF-8`,Co().appendChild(r)})},gapiScript:`https://apis.google.com/js/api.js`,recaptchaV2Script:`https://www.google.com/recaptcha/api.js`,recaptchaEnterpriseScript:`https://www.google.com/recaptcha/enterprise.js?render=`}),So(`Browser`)})),Uc=t((()=>{Hc(),bn(),Ve()})),Wc=t((()=>{Uc()})),Gc=n({FirebaseAuthenticationWeb:()=>V}),V,Kc=t((()=>{Vn(),xn(),Wc(),Wn(),V=class e extends kn{constructor(){super(),this.lastConfirmationResult=new Map;let e=I();e.onAuthStateChanged(e=>this.handleAuthStateChange(e)),e.onIdTokenChanged(e=>void this.handleIdTokenChange(e))}async applyActionCode(e){return Ui(await this.getAuthInstance(e?.appName),e.oobCode)}async createUserWithEmailAndPassword(e){let t=await Wi(await this.getAuthInstance(e?.appName),e.email,e.password);return this.createSignInResult(t,null)}async confirmPasswordReset(e){return Hi(await this.getAuthInstance(e?.appName),e.oobCode,e.newPassword)}async confirmVerificationCode(t){let{verificationCode:n,verificationId:r}=t;if(!r)throw Error(e.ERROR_VERIFICATION_ID_MISSING);if(!n)throw Error(e.ERROR_VERIFICATION_CODE_MISSING);let i=this.lastConfirmationResult.get(r);if(!i){let e=$s.credential(r,n),t=await Fi(I(),e);return this.createSignInResult(t,null)}let a=await i.confirm(n);return this.createSignInResult(a,null)}async deleteUser(t){let n=(await this.getAuthInstance(t?.appName)).currentUser;if(!n)throw Error(e.ERROR_NO_USER_SIGNED_IN);return da(n)}async fetchSignInMethodsForEmail(e){return{signInMethods:await Xi(await this.getAuthInstance(e?.appName),e.email)}}async getPendingAuthResult(){throw this.unimplemented(`Not implemented on web.`)}async getCurrentUser(e){let t=await this.getAuthInstance(e?.appName);return{user:this.createUserResult(t.currentUser)}}async getIdToken(t){let n=await this.getAuthInstance(t?.appName);if(!n.currentUser)throw Error(e.ERROR_NO_USER_SIGNED_IN);return{token:await n.currentUser.getIdToken(t?.forceRefresh)||``}}async getIdTokenResult(t){let n=await this.getAuthInstance(t?.appName);if(!n.currentUser)throw Error(e.ERROR_NO_USER_SIGNED_IN);let r=await n.currentUser.getIdTokenResult(t?.forceRefresh);return Object.assign(Object.assign({},r),{authTime:Date.parse(r.authTime),expirationTime:Date.parse(r.expirationTime),issuedAtTime:Date.parse(r.issuedAtTime)})}async getRedirectResult(){let e=await to(I()),t=e?z.credentialFromResult(e):null;return this.createSignInResult(e,t)}async getTenantId(e){return{tenantId:(await this.getAuthInstance(e?.appName)).tenantId}}async isSignInWithEmailLink(e){return{isSignInWithEmailLink:qi(I(),e.emailLink)}}async linkWithApple(e){let t=new z(Un.APPLE);this.applySignInOptions(e||{},t);let n=await this.linkCurrentUserWithPopupOrRedirect(t,e?.mode),r=z.credentialFromResult(n);return this.createSignInResult(n,r)}async linkWithEmailAndPassword(e){let t=R.credential(e.email,e.password),n=await this.getAuthInstance(e?.appName),r=await this.linkCurrentUserWithCredential(n,t);return this.createSignInResult(r,t)}async linkWithEmailLink(e){let t=R.credentialWithLink(e.email,e.emailLink),n=await this.getAuthInstance(e?.appName),r=await this.linkCurrentUserWithCredential(n,t);return this.createSignInResult(r,t)}async linkWithFacebook(e){let t=new ps;this.applySignInOptions(e||{},t);let n=await this.linkCurrentUserWithPopupOrRedirect(t,e?.mode),r=ps.credentialFromResult(n);return this.createSignInResult(n,r)}async linkWithGameCenter(){throw this.unimplemented(`Not implemented on web.`)}async linkWithGithub(e){let t=new ms;this.applySignInOptions(e||{},t);let n=await this.linkCurrentUserWithPopupOrRedirect(t,e?.mode),r=ms.credentialFromResult(n);return this.createSignInResult(n,r)}async linkWithGoogle(e){let t=new B;this.applySignInOptions(e||{},t);let n=await this.linkCurrentUserWithPopupOrRedirect(t,e?.mode),r=B.credentialFromResult(n);return this.createSignInResult(n,r)}async linkWithMicrosoft(e){let t=new z(Un.MICROSOFT);this.applySignInOptions(e||{},t);let n=await this.linkCurrentUserWithPopupOrRedirect(t,e?.mode),r=z.credentialFromResult(n);return this.createSignInResult(n,r)}async linkWithOpenIdConnect(e){let t=new z(e.providerId);this.applySignInOptions(e,t);let n=await this.linkCurrentUserWithPopupOrRedirect(t,e.mode),r=z.credentialFromResult(n);return this.createSignInResult(n,r)}async linkWithPhoneNumber(t){let n=I().currentUser;if(!n)throw Error(e.ERROR_NO_USER_SIGNED_IN);if(!t.phoneNumber)throw Error(e.ERROR_PHONE_NUMBER_MISSING);if(!t.recaptchaVerifier||!(t.recaptchaVerifier instanceof Zs))throw Error(e.ERROR_RECAPTCHA_VERIFIER_MISSING);try{let r=await La(n,t.phoneNumber,t.recaptchaVerifier),{verificationId:i}=r;this.lastConfirmationResult.set(i,r);let a={verificationId:i};this.notifyListeners(e.PHONE_CODE_SENT_EVENT,a)}catch(t){let n={message:this.getErrorMessage(t),code:this.getErrorCode(t)};this.notifyListeners(e.PHONE_VERIFICATION_FAILED_EVENT,n)}}async linkWithPlayGames(){throw this.unimplemented(`Not implemented on web.`)}async linkWithTwitter(e){let t=new hs;this.applySignInOptions(e||{},t);let n=await this.linkCurrentUserWithPopupOrRedirect(t,e?.mode),r=hs.credentialFromResult(n);return this.createSignInResult(n,r)}async linkWithYahoo(e){let t=new z(Un.YAHOO);this.applySignInOptions(e||{},t);let n=await this.linkCurrentUserWithPopupOrRedirect(t,e?.mode),r=z.credentialFromResult(n);return this.createSignInResult(n,r)}async reload(t){let n=(await this.getAuthInstance(t?.appName)).currentUser;if(!n)throw Error(e.ERROR_NO_USER_SIGNED_IN);return Sr(n)}async revokeAccessToken(e){return ua(await this.getAuthInstance(e?.appName),e.token)}async sendEmailVerification(t){let n=(await this.getAuthInstance(t?.appName)).currentUser;if(!n)throw Error(e.ERROR_NO_USER_SIGNED_IN);return Zi(n,t?.actionCodeSettings)}async sendPasswordResetEmail(e){return Vi(await this.getAuthInstance(e?.appName),e.email,e.actionCodeSettings)}async sendSignInLinkToEmail(e){return Ki(await this.getAuthInstance(e?.appName),e.email,e.actionCodeSettings)}async setLanguageCode(e){let t=await this.getAuthInstance(e?.appName);t.languageCode=e.languageCode}async setPersistence(e){let t=await this.getAuthInstance(e?.appName);switch(e.persistence){case Hn.BrowserLocal:await oa(t,ks);break;case Hn.BrowserSession:await oa(t,Ns);break;case Hn.IndexedDbLocal:await oa(t,Ws);break;case Hn.InMemory:await oa(t,Bo)}}async setTenantId(e){let t=await this.getAuthInstance(e?.appName);t.tenantId=e.tenantId}async signInAnonymously(e){let t=await Di(await this.getAuthInstance(e?.appName));return this.createSignInResult(t,null)}async signInWithApple(e){let t=new z(Un.APPLE);this.applySignInOptions(e||{},t);let n=await this.signInWithPopupOrRedirect(t,e?.mode),r=z.credentialFromResult(n);return this.createSignInResult(n,r)}async signInWithCustomToken(e){let t=await Ri(await this.getAuthInstance(e?.appName),e.token);return this.createSignInResult(t,null)}async signInWithEmailAndPassword(e){let t=await Gi(await this.getAuthInstance(e?.appName),e.email,e.password);return this.createSignInResult(t,null)}async signInWithEmailLink(e){let t=await Ji(await this.getAuthInstance(e?.appName),e.email,e.emailLink);return this.createSignInResult(t,null)}async signInWithFacebook(e){let t=new ps;this.applySignInOptions(e||{},t);let n=await this.signInWithPopupOrRedirect(t,e?.mode),r=ps.credentialFromResult(n);return this.createSignInResult(n,r)}async signInWithGithub(e){let t=new ms;this.applySignInOptions(e||{},t);let n=await this.signInWithPopupOrRedirect(t,e?.mode),r=ms.credentialFromResult(n);return this.createSignInResult(n,r)}async signInWithGoogle(e){let t=new B;this.applySignInOptions(e||{},t);let n=await this.signInWithPopupOrRedirect(t,e?.mode),r=B.credentialFromResult(n);return this.createSignInResult(n,r)}async signInWithMicrosoft(e){let t=new z(Un.MICROSOFT);this.applySignInOptions(e||{},t);let n=await this.signInWithPopupOrRedirect(t,e?.mode),r=z.credentialFromResult(n);return this.createSignInResult(n,r)}async signInWithOpenIdConnect(e){let t=new z(e.providerId);this.applySignInOptions(e,t);let n=await this.signInWithPopupOrRedirect(t,e.mode),r=z.credentialFromResult(n);return this.createSignInResult(n,r)}async signInWithPhoneNumber(t){if(!t.phoneNumber)throw Error(e.ERROR_PHONE_NUMBER_MISSING);if(!t.recaptchaVerifier||!(t.recaptchaVerifier instanceof Zs))throw Error(e.ERROR_RECAPTCHA_VERIFIER_MISSING);let n=I();try{let r=await Ia(n,t.phoneNumber,t.recaptchaVerifier),{verificationId:i}=r;this.lastConfirmationResult.set(i,r);let a={verificationId:i};this.notifyListeners(e.PHONE_CODE_SENT_EVENT,a)}catch(t){let n={message:this.getErrorMessage(t),code:this.getErrorCode(t)};this.notifyListeners(e.PHONE_VERIFICATION_FAILED_EVENT,n)}}async signInWithPlayGames(){throw this.unimplemented(`Not implemented on web.`)}async signInWithGameCenter(){throw this.unimplemented(`Not implemented on web.`)}async signInWithTwitter(e){let t=new hs;this.applySignInOptions(e||{},t);let n=await this.signInWithPopupOrRedirect(t,e?.mode),r=hs.credentialFromResult(n);return this.createSignInResult(n,r)}async signInWithYahoo(e){let t=new z(Un.YAHOO);this.applySignInOptions(e||{},t);let n=await this.signInWithPopupOrRedirect(t,e?.mode),r=z.credentialFromResult(n);return this.createSignInResult(n,r)}async signOut(e){await(await this.getAuthInstance(e?.appName)).signOut()}async unlink(t){let n=await this.getAuthInstance(t?.appName);if(!n.currentUser)throw Error(e.ERROR_NO_USER_SIGNED_IN);let r=await Ai(n.currentUser,t.providerId);return{user:this.createUserResult(r)}}async updateEmail(t){let n=(await this.getAuthInstance(t?.appName)).currentUser;if(!n)throw Error(e.ERROR_NO_USER_SIGNED_IN);return ta(n,t.newEmail)}async updatePassword(t){let n=(await this.getAuthInstance(t?.appName)).currentUser;if(!n)throw Error(e.ERROR_NO_USER_SIGNED_IN);return na(n,t.newPassword)}async updateProfile(t){let n=(await this.getAuthInstance(t?.appName)).currentUser;if(!n)throw Error(e.ERROR_NO_USER_SIGNED_IN);return ea(n,{displayName:t.displayName,photoURL:t.photoUrl})}async useAppLanguage(e){(await this.getAuthInstance(e?.appName)).useDeviceLanguage()}async useEmulator(e){let t=I(_t(e?.appName)),n=e.port||9099,r=e.scheme||`http`,i=e.disableWarnings===void 0?void 0:{disableWarnings:e.disableWarnings};e.host.includes(`://`)?ti(t,`${e.host}:${n}`,i):ti(t,`${r}://${e.host}:${n}`,i)}async verifyBeforeUpdateEmail(t){let n=(await this.getAuthInstance(t?.appName)).currentUser;if(!n)throw Error(e.ERROR_NO_USER_SIGNED_IN);return Qi(n,t?.newEmail,t?.actionCodeSettings)}handleAuthStateChange(t){let n={user:this.createUserResult(t)};this.notifyListeners(e.AUTH_STATE_CHANGE_EVENT,n,!0)}async handleIdTokenChange(t){if(!t)return;let n={token:await t.getIdToken(!1)};this.notifyListeners(e.ID_TOKEN_CHANGE_EVENT,n,!0)}applySignInOptions(e,t){if(e.customParameters){let n={};e.customParameters.map(e=>{n[e.key]=e.value}),t.setCustomParameters(n)}if(e.scopes)for(let n of e.scopes)t.addScope(n)}signInWithPopupOrRedirect(e,t){let n=I();return t===`redirect`?Za(n,e):Wa(n,e)}linkCurrentUserWithPopupOrRedirect(t,n){let r=I();if(!r.currentUser)throw Error(e.ERROR_NO_USER_SIGNED_IN);return n===`redirect`?$a(r.currentUser,t):Ga(r.currentUser,t)}linkCurrentUserWithCredential(t,n){if(!t.currentUser)throw Error(e.ERROR_NO_USER_SIGNED_IN);return Ii(t.currentUser,n)}requestAppTrackingTransparencyPermission(){throw this.unimplemented(`Not implemented on web.`)}checkAppTrackingTransparencyPermission(){throw this.unimplemented(`Not implemented on web.`)}createSignInResult(e,t){return{user:this.createUserResult(e?.user||null),credential:this.createCredentialResult(t),additionalUserInfo:this.createAdditionalUserInfoResult(e)}}createCredentialResult(e){if(!e)return null;let t={providerId:e.providerId};return e instanceof L&&(t.accessToken=e.accessToken,t.idToken=e.idToken,t.secret=e.secret),t}createUserResult(e){return e?{displayName:e.displayName,email:e.email,emailVerified:e.emailVerified,isAnonymous:e.isAnonymous,metadata:this.createUserMetadataResult(e.metadata),phoneNumber:e.phoneNumber,photoUrl:e.photoURL,providerData:this.createUserProviderDataResult(e.providerData),providerId:e.providerId,tenantId:e.tenantId,uid:e.uid}:null}createUserMetadataResult(e){let t={};return e.creationTime&&(t.creationTime=Date.parse(e.creationTime)),e.lastSignInTime&&(t.lastSignInTime=Date.parse(e.lastSignInTime)),t}createUserProviderDataResult(e){return e.map(e=>({displayName:e.displayName,email:e.email,phoneNumber:e.phoneNumber,photoUrl:e.photoURL,providerId:e.providerId,uid:e.uid}))}createAdditionalUserInfoResult(e){if(!e)return null;let t=aa(e);if(!t)return null;let{isNewUser:n,profile:r,providerId:i,username:a}=t,o={isNewUser:n};return i!==null&&(o.providerId=i),r!==null&&(o.profile=r),a!=null&&(o.username=a),o}async getAuthInstance(e){let t=I(_t(e));return e&&await t.authStateReady(),t}getErrorCode(e){if(e instanceof Object&&`code`in e&&typeof e.code==`string`)return e.code}getErrorMessage(e){return e instanceof Object&&`message`in e&&typeof e.message==`string`?e.message:JSON.stringify(e)}},V.AUTH_STATE_CHANGE_EVENT=`authStateChange`,V.ID_TOKEN_CHANGE_EVENT=`idTokenChange`,V.PHONE_CODE_SENT_EVENT=`phoneCodeSent`,V.PHONE_VERIFICATION_FAILED_EVENT=`phoneVerificationFailed`,V.ERROR_NO_USER_SIGNED_IN=`No user is signed in.`,V.ERROR_PHONE_NUMBER_MISSING=`phoneNumber must be provided.`,V.ERROR_RECAPTCHA_VERIFIER_MISSING=`recaptchaVerifier must be provided and must be an instance of RecaptchaVerifier.`,V.ERROR_VERIFICATION_CODE_MISSING=`verificationCode must be provided.`,V.ERROR_VERIFICATION_ID_MISSING=`verificationId must be provided.`}));Vn(),Wn();let qc=On(`FirebaseAuthentication`,{web:()=>Promise.resolve().then(()=>(Kc(),Gc)).then(e=>new e.FirebaseAuthenticationWeb)});function Jc(e,t){let n=`https://firestore.googleapis.com/v1/projects/`+t+`/databases/(default)/documents`,r=(e,n)=>`projects/`+t+`/databases/(default)/documents/`+e+`/`+n,i=(e,t)=>({c:e,id:t}),a=e=>e===null?{nullValue:null}:typeof e==`string`?{stringValue:e}:typeof e==`boolean`?{booleanValue:e}:typeof e==`number`?{integerValue:String(e)}:Array.isArray(e)?{arrayValue:{values:e.map(a)}}:{mapValue:{fields:o(e)}},o=e=>Object.fromEntries(Object.entries(e).filter(([,e])=>e!==void 0).map(([e,t])=>[e,a(t)])),s=e=>e==null?null:`stringValue`in e?e.stringValue:`integerValue`in e?Number(e.integerValue):`doubleValue`in e?e.doubleValue:`booleanValue`in e?e.booleanValue:`arrayValue`in e?(e.arrayValue.values||[]).map(s):`mapValue`in e?c(e.mapValue.fields||{}):null,c=e=>Object.fromEntries(Object.entries(e||{}).map(([e,t])=>[e,s(t)]));async function l(t,n=`GET`,r){let i=await e.currentUser?.getIdToken();if(!i)throw Error(`سجّل الدخول أولًا`);let a=new AbortController,o=setTimeout(()=>a.abort(),2e4);try{let o=e=>fetch(t,{method:n,headers:{Authorization:`Bearer `+e,"Content-Type":`application/json`},body:r===void 0?void 0:JSON.stringify(r),signal:a.signal}),s=await o(i);s.status===401&&e.currentUser&&(s=await o(await e.currentUser.getIdToken(!0)));let c=await s.json().catch(()=>null);if(!s.ok){let e=Error(c?.error?.message||`تعذّر الاتصال بالمجتمع`);if(e.code=c?.error?.status||`network`,e.status=s.status,s.status===404)return null;throw e}return c}finally{clearTimeout(o)}}let u=(e,t)=>({id:e.id,exists:()=>!!t,data:()=>t?c(t.fields):void 0});async function d(e){return u(e,await l(n+`/`+e.c+`/`+e.id))}let f=(e,t,n)=>({type:`where`,f:e,op:t,v:n}),p=(e,t=`asc`)=>({type:`order`,f:e,d:t}),ee=e=>({type:`limit`,n:e}),te=e=>({type:`cursor`,s:e}),m=(e,...t)=>({c:typeof e==`string`?e:e.c,constraints:t});async function ne(e){let t={from:[{collectionId:e.c}]},r=[],i=[];for(let n of e.constraints)n.type===`where`&&r.push({fieldFilter:{field:{fieldPath:n.f},op:{"==":`EQUAL`,">":`GREATER_THAN`,">=":`GREATER_THAN_OR_EQUAL`,"<=":`LESS_THAN_OR_EQUAL`}[n.op]||`EQUAL`,value:a(n.v)}}),n.type===`order`&&i.push({field:{fieldPath:n.f},direction:n.d===`desc`?`DESCENDING`:`ASCENDING`}),n.type===`limit`&&(t.limit=n.n),n.type===`cursor`&&(t.startAt={values:i.map(e=>a(n.s.data()[e.field.fieldPath])),before:!1});return r.length&&(t.where=r.length===1?r[0]:{compositeFilter:{op:`AND`,filters:r}}),i.length&&(t.orderBy=i),{docs:(await l(n+`:runQuery`,`POST`,{structuredQuery:t})||[]).filter(e=>e.document).map(e=>u({id:e.document.name.split(`/`).pop()},e.document))}}let h=(e,t,n=!1)=>({update:{name:r(e.c,e.id),fields:o(t)},...n?{updateMask:{fieldPaths:Object.keys(t)}}:{}}),g=e=>({delete:r(e.c,e.id)}),_=e=>l(n+`:commit`,`POST`,{writes:e}),re=(e,t)=>_([h(e,t)]),ie=(e,t)=>_([h(e,t,!0)]),ae=e=>_([g(e)]),v=e=>({__increment:e});function oe(){let e=[];return{set:(t,n)=>e.push(h(t,n)),delete:t=>e.push(g(t)),update:(t,n)=>{let i=Object.entries(n).filter(([,e])=>e&&typeof e==`object`&&`__increment`in e);i.length?e.push({transform:{document:r(t.c,t.id),fieldTransforms:i.map(([e,t])=>({fieldPath:e,increment:a(t.__increment)}))}}):e.push(h(t,n,!0))},commit:()=>_(e)}}async function se(e,t){let n=[],r=await t({get:d,set:(e,t)=>n.push(h(e,t)),delete:e=>n.push(g(e))});return await _(n),r}async function ce(e){let t={from:[{collectionId:e.c}]},r=e.constraints.filter(e=>e.type===`where`).map(e=>({fieldFilter:{field:{fieldPath:e.f},op:`EQUAL`,value:a(e.v)}}));r.length&&(t.where=r.length===1?r[0]:{compositeFilter:{op:`AND`,filters:r}});let i=await l(n+`:runAggregationQuery`,`POST`,{structuredAggregationQuery:{structuredQuery:t,aggregations:[{alias:`count`,count:{}}]}});return{data:()=>({count:Number(i?.[0]?.result?.aggregateFields?.count?.integerValue||0)})}}return{db:{},doc:(e,t,n)=>typeof t==`string`?i(t,n):i(e.c,crypto.randomUUID().replace(/-/g,``)),collection:(e,t)=>({c:typeof e==`string`?e:t}),getDoc:d,getDocs:ne,setDoc:re,updateDoc:ie,deleteDoc:ae,query:m,where:f,orderBy:p,limit:ee,startAfter:te,runTransaction:se,writeBatch:oe,increment:v,getCountFromServer:ce,initializeFirestore:()=>({}),memoryLocalCache:()=>({}),getFirestore:()=>({})}}async function Yc(e,t){let n=[...new Set(e.map(e=>e.uid).filter(Boolean))],r=new Map;for(let e=0;e<n.length;e+=12){let i=n.slice(e,e+12),a=await Promise.all(i.map(e=>t(e).catch(()=>null)));i.forEach((e,t)=>r.set(e,a[t]))}return e.map(e=>{let t=r.get(e.uid);return{...e,avatar:t?t.avatar||``:e.avatar||``}})}async function Xc(e,t,n=3){let r=new Map,i=e=>(r.has(e)||r.set(e,Promise.resolve().then(()=>t(e)).catch(()=>null)),r.get(e));async function a(e,t,r){let o=e.sharedPost?.id;if(!o)return e;if(t>=n||r.has(o)||!/^[A-Za-z0-9_-]{1,128}$/.test(o))return{id:o,unavailable:!0};let s=await i(o);return!s||typeof s.content!=`string`?{id:o,unavailable:!0}:a(s,t+1,new Set([...r,o]))}return Promise.all(e.map(async e=>e.sharedPost?.id?{...e,sharedPost:await a(e,0,new Set([e.id]))}:e))}xn(),Vn(),Wc();let Zc=[`quran`,`hadith`,`azkar`,`thought`,`story`,`benefit`,`qa`,`advice`],H=$r(gt(window.FIREBASE_KHATMA_CONFIG,`ashraf-community`),{persistence:ks,popupRedirectResolver:kc}),Qc=`almus-hraf:communityAuth`,U=null,$c=null;try{U=JSON.parse(localStorage.getItem(Qc)||`null`)}catch{}function el(e){try{let t=e.split(`.`)[1].replace(/-/g,`+`).replace(/_/g,`/`);return JSON.parse(decodeURIComponent(Array.from(atob(t),e=>`%`+e.charCodeAt(0).toString(16).padStart(2,`0`)).join(``)))}catch{return{}}}function tl(){U=null;try{localStorage.removeItem(Qc)}catch{}}async function nl(e=!1){if(!U?.refresh)throw Error(`سجّل الدخول أولًا`);return(e||!U.token||Number(U.expires)<Date.now()+6e4)&&($c||=(async()=>{let e=await fetch(`https://securetoken.googleapis.com/v1/token?key=`+encodeURIComponent(window.FIREBASE_KHATMA_CONFIG.apiKey),{method:`POST`,headers:{"Content-Type":`application/x-www-form-urlencoded`},body:new URLSearchParams({grant_type:`refresh_token`,refresh_token:U.refresh}),signal:AbortSignal.timeout(2e4)}),t=await e.json();if(!e.ok){let e=Error(`انتهت جلسة الدخول. سجّل الدخول مجددًا.`);throw e.code=`auth/session-expired`,e}U={token:t.id_token,refresh:t.refresh_token,expires:Date.now()+Number(t.expires_in)*1e3};try{localStorage.setItem(Qc,JSON.stringify(U))}catch{}})().finally(()=>{$c=null}),await $c),U.token}let rl={get uid(){let e=el(U?.token||``);return e.user_id||e.sub},getIdToken:nl,async getIdTokenResult(){return{claims:el(await nl())}}},il={get currentUser(){return H.currentUser||(U?.refresh?rl:null)}},{db:al,doc:ol,collection:sl,getDoc:cl,getDocs:ll,setDoc:W,updateDoc:ul,deleteDoc:dl,query:fl,where:G,orderBy:K,limit:q,startAfter:pl,runTransaction:ml,writeBatch:hl,increment:gl,getCountFromServer:_l}=Jc(il,window.FIREBASE_KHATMA_CONFIG.projectId),J=(e,t)=>ol(al,`community`+e,t),vl=e=>sl(al,`community`+e),Y=async(e,t)=>{let n=await cl(J(e,t));return n.exists()?{id:n.id,...n.data()}:null},X=async(e,...t)=>(await ll(fl(vl(e),...t))).docs.map(e=>({id:e.id,...e.data()})),Z=()=>{if(!il.currentUser)throw Error(`سجّل الدخول أولًا`);return il.currentUser.uid};async function yl(e,t={}){let n=il.currentUser;if(!n)throw Error(`سجّل الدخول أولًا`);let r=await n.getIdToken(),i=`https://us-central1-${window.FIREBASE_KHATMA_CONFIG.projectId}.cloudfunctions.net/communityApi`,a=await fetch(i,{method:`POST`,headers:{Authorization:`Bearer ${r}`,"Content-Type":`application/json`},body:JSON.stringify({action:e,...t}),signal:AbortSignal.timeout(2e4)}),o;try{o=await a.json()}catch{o={}}if(!a.ok)throw Error(o.error||`تعذّر تفعيل إشعارات المجتمع`);return o.result}let Q=(e,t)=>e+`_`+t,bl=()=>ol(vl(`Posts`)).id,$=()=>Date.now(),xl=async(e,t,n)=>(await _l(fl(vl(e),G(t,`==`,n)))).data().count,Sl=async e=>{let t=await Y(`Profiles`,e);if(!t)return null;let[n,r]=await Promise.all([xl(`Posts`,`uid`,e),e===Z()?Promise.resolve(null):Y(`Follows`,Q(Z(),e))]),i,a;return e===Z()&&([i,a]=await Promise.all([xl(`Follows`,`target`,e),xl(`Follows`,`uid`,e)])),{...t,uid:e,posts:n,followers:i,following:a,isFollowing:!!r}},Cl=async(e,t,n=``,r=``)=>{e!==Z()&&await W(J(`Notifications`,bl()),{uid:e,actor:Z(),type:t,postId:n,commentId:r,createdAt:$(),read:!1})},wl=async(e,t=``,n=``)=>{let r=[...new Set([...String(e||``).matchAll(/@([a-z0-9_]{3,24})/gi)].map(e=>e[1].toLowerCase()))].slice(0,10);for(let e of r){let r=await Y(`Names`,e).catch(()=>null);r?.uid&&r.uid!==Z()&&await Cl(r.uid,`mention`,t,n).catch(()=>{})}},Tl=async(e,t=``)=>{if(typeof e!=`string`||!e)return!1;let n=await Y(`Posts`,e),r=new Set;for(;n?.sharedPost?.id&&r.size<12&&!r.has(n.id);){r.add(n.id);let e=await Y(`Posts`,n.sharedPost.id);if(!e)break;n=e}if(!n||n.uid===Z())return!1;try{await W(J(`ShareEvents`,Q(Z(),e)),{uid:Z(),postId:e,sharePostId:t,createdAt:$()})}catch{return!1}return await Cl(n.uid,`share`,e,t).catch(()=>{}),!0};async function El(e){let[t,n,r,i]=await Promise.allSettled([Y(`Likes`,Q(Z(),e.id)),Y(`Bookmarks`,Q(Z(),e.id)),xl(`Comments`,`postId`,e.id),e.uid===Z()?Promise.resolve(null):Y(`Follows`,Q(Z(),e.uid))]);return{...e,comments:r.status===`fulfilled`?r.value:0,liked:t.status===`fulfilled`&&!!t.value,saved:n.status===`fulfilled`&&!!n.value,isFollowing:i.status===`fulfilled`&&!!i.value}}async function Dl(e){let t=await Xc(e,e=>Y(`Posts`,e)),n=[];function r(e){n.push(e),e.sharedPost?.content!==void 0&&r(e.sharedPost)}t.forEach(r);let i=await Yc(n,e=>Y(`Profiles`,e)),a=0;function o(e){let t=i[a++];return e.sharedPost?.content!==void 0&&(t.sharedPost=o(e.sharedPost)),t}return Promise.all(t.map(o).map(El))}async function Ol(e,t={}){let n=Z();if(e===`profileSave`){let e=String(t.username||``).trim().toLowerCase(),r=String(t.name||``).trim();if(!/^[a-z0-9_]{3,24}$/.test(e)||!r||r.length>60)throw Error(`تحقق من الاسم واسم المستخدم`);return await ml(al,async i=>{let[a,o]=await Promise.all([i.get(J(`Profiles`,n)),i.get(J(`Names`,e))]);if(o.exists()&&o.data().uid!==n)throw Error(`اسم المستخدم مستخدم`);a.exists()&&a.data().username!==e&&i.delete(J(`Names`,a.data().username)),i.set(J(`Names`,e),{uid:n}),i.set(J(`Profiles`,n),{...a.data()||{},uid:n,name:r,username:e,bio:String(t.bio||``).slice(0,200),avatar:a.data()?.avatar||``,createdAt:a.data()?.createdAt||$()})}),{...await Y(`Profiles`,n),uid:n}}if(e===`me`){let e=await Y(`Profiles`,n);if(!e)throw Error(`أنشئ ملف المجتمع أولًا`);let t=!1;try{t=!!(await il.currentUser.getIdTokenResult()).claims.admin}catch{}return{profile:{...e,uid:n},admin:t}}let r=await Y(`Profiles`,n);if(!r)throw Error(`أنشئ ملف المجتمع أولًا`);if(e===`searchUsers`){let e=String(t.term||``).trim().replace(/^@/,``).toLowerCase();return/^[a-z0-9_]{1,24}$/.test(e)?X(`Profiles`,G(`username`,`>=`,e),G(`username`,`<=`,e+``),K(`username`),q(20)):[]}if(e===`linkKhatma`){let e=new Uint8Array(32);crypto.getRandomValues(e);let r=Array.from(e,e=>e.toString(16).padStart(2,`0`)).join(``);await W(J(`KhatmaPairs`,n),{khatmaUid:t.khatmaUid,proof:r});try{await window.AppBridge.kgLinkCommunity(n,r)}catch(e){throw await dl(J(`KhatmaPairs`,n)).catch(()=>{}),e}return!0}if(e===`khatmaLink`)return Y(`KhatmaPairs`,n);if(e===`pinnedKhatma`){let e=await Y(`PinnedKhatmas`,t.uid||n);if(!e)return null;let r=await Y(`Posts`,e.postId);return r?.uid===(t.uid||n)&&r.khatma?r:null}if(e===`pinKhatma`){if(!t.postId)return await dl(J(`PinnedKhatmas`,n)),!0;let e=await Y(`Posts`,t.postId);if(!e||e.uid!==n||!e.khatma)throw Error(`اختر منشور ختمة من حسابك`);return await W(J(`PinnedKhatmas`,n),{postId:t.postId}),!0}if(e===`region`)return Y(`Regions`,n);if(e===`setRegion`){if(!t.enabled)return await dl(J(`Regions`,n)),!0;if(!Number.isFinite(t.lat)||!Number.isFinite(t.lng)||Math.abs(t.lat)>90||Math.abs(t.lng)>180)throw Error(`الموقع غير متاح`);return await W(J(`Regions`,n),{lat:Math.round(t.lat),lng:Math.round(t.lng)}),!0}if(e===`profile`)return Sl(t.uid);if(e===`upload`){if(typeof t.image!=`string`||!/^data:image\/(jpeg|webp);base64,/.test(t.image)||t.image.length>18e4)throw Error(`الصورة كبيرة`);return t.avatar&&await ul(J(`Profiles`,n),{avatar:t.image}),{path:t.image,url:t.image}}if(e===`postCreate`||e===`postEdit`){let i=String(t.content||``).trim();if(i.length>5e3)throw Error(`نص المنشور طويل جدًا`);let a=null,o=null;if(e===`postCreate`&&t.sharedPostId){if(o=await Y(`Posts`,t.sharedPostId),!o)throw Error(`المنشور الأصلي غير متاح`);let e=new Set([o.id]);for(let t=0;o.sharedPost?.id&&t<12;t++){let t=o.sharedPost.id;if(e.has(t))throw Error(`تعذّر تحديد المنشور الأصلي للمشاركة`);let n=await Y(`Posts`,t);if(!n)throw Error(`المنشور الأصلي غير متاح`);o=n,e.add(t)}a={id:o.id,name:o.name}}if(!i&&!a&&e!==`postEdit`||!i&&e===`postEdit`&&!(await Y(`Posts`,t.id))?.sharedPost?.id)throw Error(`اكتب نص المنشور`);let s=[`تدبر`,`حديث`,`سؤال`,`ختمة`,`ذكر`,`فائدة`,`تذكير`],c=Array.isArray(t.tags)?[...new Set(t.tags.filter(e=>s.includes(e)))].slice(0,5):[],l={content:i,category:Zc.includes(t.category)?t.category:`advice`,reference:String(t.reference||``).slice(0,300),tags:c,image:``,imagePath:``,updatedAt:$()};if(e===`postEdit`)return await ul(J(`Posts`,t.id),l),await wl(i,t.id),{id:t.id};let u=bl();return await W(J(`Posts`,u),{...l,audience:`public`,uid:n,name:r.name,username:r.username,avatar:r.avatar||``,createdAt:$(),likes:0,comments:0,sharedPost:a,...t.khatma?{khatma:{id:t.khatma.id,title:String(t.khatma.title).slice(0,79),code:String(t.khatma.inviteCode).slice(0,32)}}:{}}),await wl(i,u),o&&await Tl(o.id,u),{id:u}}if(e===`postDelete`)return await dl(J(`Posts`,t.id)),!0;if(e===`postGet`){let e=await Y(`Posts`,t.id);if(!e)throw Error(`المنشور غير موجود`);return(await Dl([e]))[0]}if(e===`feed`){if(t.mode===`recommended`){let[e,r,i,a]=await Promise.all([X(`Follows`,G(`uid`,`==`,n)),X(`Blocks`,G(`uid`,`==`,n)).catch(()=>null),Y(`Regions`,n).catch(()=>null),X(`Posts`,K(`createdAt`,`desc`),q(80))]),o=new Set(e.map(e=>e.target)),s=r?new Set(r.map(e=>e.target)):new Set;if(!r){let e=[...new Set(a.map(e=>e.uid).filter(e=>e!==n))];for(let t=0;t<e.length;t+=12){let r=e.slice(t,t+12),i=await Promise.all(r.map(e=>Y(`Blocks`,Q(n,e))));r.forEach((e,t)=>{i[t]&&s.add(e)})}}let c=i?[...new Set(a.map(e=>e.uid))]:[],l=new Map;for(let e=0;e<c.length;e+=12){let t=c.slice(e,e+12),n=await Promise.all(t.map(e=>Y(`Regions`,e).catch(()=>null)));t.forEach((e,t)=>l.set(e,n[t]))}let u=(e,t)=>{if(!e||!t)return 1/0;let n=e=>e*Math.PI/180,r=Math.sin(n(t.lat-e.lat)/2)**2+Math.cos(n(e.lat))*Math.cos(n(t.lat))*Math.sin(n(t.lng-e.lng)/2)**2;return Math.asin(Math.sqrt(Math.min(1,r)))},d=new Set(Array.isArray(t.hiddenCategories)?t.hiddenCategories:[]),f=a.filter(e=>!s.has(e.uid)&&(!t.category||e.category===t.category)&&(t.category||!d.has(e.category))).sort((e,n)=>t.sortPreference===`popular`?Number(n.likes||0)-Number(e.likes||0)||n.createdAt-e.createdAt:t.sortPreference===`latest`?n.createdAt-e.createdAt:Number(o.has(n.uid))-Number(o.has(e.uid))||u(i,l.get(e.uid))-u(i,l.get(n.uid))||n.createdAt-e.createdAt),p=Number(t.cursor)||0;return{posts:await Dl(f.slice(p,p+12)),cursor:p+12<f.length?String(p+12):null}}let e,r;if(t.mode===`saved`){e=await X(`Bookmarks`,G(`uid`,`==`,n),K(`createdAt`,`desc`));let r=(await Promise.all(e.map(e=>Y(`Posts`,e.target)))).filter(e=>e&&(!t.category||e.category===t.category)),i=Number(t.cursor)||0;return{posts:await Dl(r.slice(i,i+12)),cursor:i+12<r.length?String(i+12):null}}t.mode===`following`&&(e=await X(`Follows`,G(`uid`,`==`,n)),r=new Set(e.map(e=>e.target)));let i;try{i=new Set((await X(`Blocks`,G(`uid`,`==`,n))).map(e=>e.target))}catch{i=null}let a=[];if(t.mode===`profile`&&a.push(G(`uid`,`==`,t.uid||n)),t.category&&a.push(G(`category`,`==`,t.category)),t.mode===`popular`&&a.push(K(`likes`,`desc`)),a.push(K(`createdAt`,`desc`)),t.cursor){let e=await cl(J(`Posts`,t.cursor));e.exists()&&a.push(pl(e))}a.push(q(40));let o=await X(`Posts`,...a);if(!i){let e=[...new Set(o.map(e=>e.uid).filter(e=>e!==n))],t=await Promise.all(e.map(e=>Y(`Blocks`,Q(n,e))));i=new Set(e.filter((e,n)=>!!t[n]))}let s=new Set(Array.isArray(t.hiddenCategories)?t.hiddenCategories:[]),c=o.filter(e=>!i.has(e.uid)&&(!r||r.has(e.uid))&&(t.category||!s.has(e.category))),l=c.slice(0,12),u=l.length===12?l[11]:o[o.length-1];return{posts:await Dl(l),cursor:u&&(o.length===40||c.length>12)?u.id:null}}if(e===`newPosts`){let e=new Set(Array.isArray(t.knownIds)?t.knownIds:[]),r=Number(t.since)||0,i=await X(`Posts`,G(`createdAt`,`>=`,r),K(`createdAt`,`desc`),q(30));if(i=i.filter(n=>!e.has(n.id)&&(!t.category||n.category===t.category)),t.mode===`following`){let e=new Set((await X(`Follows`,G(`uid`,`==`,n))).map(e=>e.target));i=i.filter(t=>e.has(t.uid))}if(!t.category){let e=new Set(Array.isArray(t.hiddenCategories)?t.hiddenCategories:[]);i=i.filter(t=>!e.has(t.category))}let a;try{a=new Set((await X(`Blocks`,G(`uid`,`==`,n))).map(e=>e.target))}catch{a=null}if(!a){let e=[...new Set(i.map(e=>e.uid).filter(e=>e!==n))],t=await Promise.all(e.map(e=>Y(`Blocks`,Q(n,e))));a=new Set(e.filter((e,n)=>!!t[n]))}return Dl(i.filter(e=>!a.has(e.uid)))}if(e===`recordShare`)return Tl(t.postId);if([`like`,`bookmark`,`follow`,`block`].includes(e)){let r={like:`Likes`,bookmark:`Bookmarks`,follow:`Follows`,block:`Blocks`}[e],i=t.id,a=J(r,Q(n,i)),o=await Y(e===`like`||e===`bookmark`?`Posts`:`Profiles`,i);if(!o)throw Error(`المحتوى غير موجود`);let s=hl(al),c=t.enabled===!0;return(await cl(a)).exists()===c||(c?s.set(a,{uid:n,target:i,createdAt:$()}):s.delete(a),e===`like`&&s.update(J(`Posts`,i),{likes:gl(c?1:-1)}),await s.commit(),c&&e===`like`&&await Cl(o.uid,`like`,i).catch(()=>{}),c&&e===`follow`&&await Cl(i,`follow`).catch(()=>{}),!0)}if(e===`comments`){let e=await Yc(await X(`Comments`,G(`postId`,`==`,t.id),K(`createdAt`,`asc`),q(100)),e=>Y(`Profiles`,e));return Promise.all(e.map(async e=>({...e,likes:Number(e.likes)||0,liked:!!await Y(`CommentLikes`,Q(n,e.id)).catch(()=>null)})))}if(e===`commentLike`){let e=t.id,r=await Y(`Comments`,e);if(!r)throw Error(`التعليق غير موجود`);let i=J(`CommentLikes`,Q(n,e)),a=await cl(i),o=t.enabled===!0;if(a.exists()===o)return{liked:o,likes:Number(r.likes)||0};let s=hl(al);o?s.set(i,{uid:n,target:e,postId:r.postId,createdAt:$()}):s.delete(i),s.update(J(`Comments`,e),{likes:gl(o?1:-1)}),await s.commit();let c=Math.max(0,(Number(r.likes)||0)+(o?1:-1));return o&&await Cl(r.uid,`commentLike`,r.postId,e).catch(()=>{}),{liked:o,likes:c}}if(e===`commentSave`){let e=String(t.content||``).trim();if(!e||e.length>1500)throw Error(`تعليق غير صالح`);let i=t.id||bl();if(t.id)return await ul(J(`Comments`,i),{content:e,updatedAt:$()}),{id:i};let a=await Y(`Posts`,t.postId);if(!a)throw Error(`المنشور غير موجود`);if(await W(J(`Comments`,i),{uid:n,name:r.name,postId:t.postId,parentId:t.parentId||``,content:e,likes:0,createdAt:$()}),await Cl(a.uid,`comment`,t.postId,i).catch(()=>{}),await wl(e,t.postId,i),t.parentId){let e=await Y(`Comments`,t.parentId);e&&e.uid!==a.uid&&await Cl(e.uid,`reply`,t.postId,i).catch(()=>{})}return{id:i}}if(e===`commentDelete`)return await dl(J(`Comments`,t.id)),!0;if(e===`notifications`||e===`unreadNotifications`){if(e===`unreadNotifications`)return(await X(`Notifications`,G(`uid`,`==`,n),G(`read`,`==`,!1),q(1))).length>0;let t=await X(`Notifications`,G(`uid`,`==`,n),K(`createdAt`,`desc`),q(50));await Promise.all(t.filter(e=>!e.read).map(e=>ul(J(`Notifications`,e.id),{read:!0}).catch(()=>{}))),t=t.map(e=>({...e,read:!0}));let r=[...new Set(t.map(e=>e.actor).filter(Boolean))],i=new Map,a=new Map;for(let e=0;e<r.length;e+=12){let t=r.slice(e,e+12),n=await Promise.all(t.map(e=>Y(`Profiles`,e).catch(()=>null)));t.forEach((e,t)=>{i.set(e,n[t]?.name||`عضو المجتمع`),a.set(e,n[t]?.avatar||``)})}return t.map(e=>({...e,actorName:i.get(e.actor)||`عضو المجتمع`,actorAvatar:a.get(e.actor)||``}))}if(e===`notificationGet`){let e=await Y(`Notifications`,t.id);if(!e||e.uid!==n)throw Error(`الإشعار غير متاح`);e.read||await ul(J(`Notifications`,t.id),{read:!0}).catch(()=>{});let r=e.actor?await Y(`Profiles`,e.actor).catch(()=>null):null;return{...e,read:!0,actorName:r?.name||`عضو المجتمع`,actorAvatar:r?.avatar||``}}if(e===`connections`){if(t.uid!==n)throw Error(`يمكنك عرض متابعيك ومتابَعيك فقط`);let[e,r]=await Promise.all([X(`Follows`,G(`target`,`==`,n),q(100)),X(`Follows`,G(`uid`,`==`,n),q(100))]);return{followers:(await Promise.all(e.map(e=>Y(`Profiles`,e.uid)))).filter(Boolean),following:(await Promise.all(r.map(e=>Y(`Profiles`,e.target)))).filter(Boolean)}}if(e===`readNotification`)return await ul(J(`Notifications`,t.id),{read:!0}),!0;if(e===`blocked`){let e=await X(`Blocks`,G(`uid`,`==`,n),q(100));return(await Promise.all(e.map(e=>Sl(e.target)))).filter(Boolean)}if(e===`report`)return await W(J(`Reports`,n+`_`+t.kind+`_`+t.id),{uid:n,kind:t.kind===`comment`?`comment`:`post`,target:t.id,reason:String(t.reason||``).slice(0,300),status:`pending`,createdAt:$()}),!0;if(e===`pushRemove`)return yl(`pushRemove`);if(e===`pushRegister`)return yl(`pushRegister`,{token:String(t.token||``)});if(e.startsWith(`admin`)){if(!(await il.currentUser.getIdTokenResult()).claims.admin)throw Error(`للمشرفين فقط`);if(e===`adminDashboard`){let[e,t,n,r,i]=await Promise.all([_l(vl(`Profiles`)),_l(vl(`Posts`)),_l(vl(`Comments`)),_l(vl(`Reports`)),X(`Reports`,G(`status`,`==`,`pending`),q(50))]);return{users:e.data().count,posts:t.data().count,comments:n.data().count,reports:r.data().count,pending:i.length,reportedPosts:i.filter(e=>e.kind===`post`).length,reportedComments:i.filter(e=>e.kind===`comment`).length,items:i}}if(e===`adminUser`){let e=await Sl(t.uid);return e?{...e,banned:!!(await Y(`Bans`,t.uid))?.active}:null}if(e===`adminInspect`)return Y(t.kind===`comment`?`Comments`:`Posts`,t.id);if(e===`adminBan`)return await W(J(`Bans`,t.uid),{active:t.enabled===!0}),!0;if(e===`adminResolve`){let e=await Y(`Reports`,t.id);if(!e)throw Error(`البلاغ غير موجود`);return t.remove&&await dl(J(e.kind===`comment`?`Comments`:`Posts`,e.target)),await ul(J(`Reports`,t.id),{status:`reviewed`}),!0}}throw Error(`العملية غير متاحة`)}window.CommunityFirebase={ready:()=>H.authStateReady(),signedIn:()=>!!il.currentUser,currentUid:()=>H.currentUser?.uid||``,authenticate:async(e,t,n)=>{let r=await(n?Wi(H,e,t):Gi(H,e,t)),i=null;if(n){H.languageCode=`ar`;try{await Zi(r.user),i=!0}catch{i=!1}}return tl(),{...r,verificationSent:i}},currentEmail:()=>H.currentUser?.email||``,googleLinked:()=>!!H.currentUser?.providerData?.some(e=>e.providerId===`google.com`),isEmailVerified:()=>!H.currentUser||H.currentUser.emailVerified,reloadUser:async()=>{let e=H.currentUser;return!e||(await Sr(e),await e.getIdToken(!0),e.emailVerified)},resendVerification:async()=>{if(!H.currentUser)throw Error(`سجّل الدخول أولًا`);H.languageCode=`ar`,await Zi(H.currentUser)},signInGoogle:async()=>{let e=new B,t;if(Dn.getPlatform()===`android`){let e=await qc.signInWithGoogle({useCredentialManager:!0}),n=e.credential?.idToken,r=e.credential?.accessToken;if(!n&&!r)throw Error(`لم يرجع Google بيانات الدخول. تحقق من إعداد Google Sign-In لهذا التطبيق.`);let i=B.credential(n||null,r||null),a=H.currentUser;t=a?a.providerData.some(e=>e.providerId===`google.com`)?{user:a}:await Ii(a,i):await Fi(H,i)}else{let n=H.currentUser;t=n?n.providerData.some(e=>e.providerId===`google.com`)?{user:n}:await Ga(n,e):await Wa(H,e)}return await Sr(t.user),tl(),t},signOut:async()=>{await la(H),tl()},api:Ol}})();