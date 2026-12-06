'use strict';
// Reuse one media element; Safari restricts automatic media playback.
const webVoice = new Audio();
webVoice.preload='auto';
webVoice.setAttribute('playsinline','');
stopVoice=function(){voiceToken++;webVoice.pause();webVoice.onended=null;speech=null};
speak=function(key,after){stopVoice();if(!prefs.voice||!speechPaths[key])return;const token=voiceToken;webVoice.src=speechPaths[key];speech=webVoice;webVoice.onended=()=>{if(token===voiceToken&&after)speak(after)};webVoice.play().catch(()=>{})};
if('serviceWorker' in navigator && location.protocol==='https:'){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(console.warn))}