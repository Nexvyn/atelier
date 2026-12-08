export const THEME_STORAGE_KEY = 'theme'

// Inline pre-paint script: applies the saved (or system) theme before first paint.
export const THEME_SCRIPT = `(function(){try{var s=localStorage.getItem('${THEME_STORAGE_KEY}');var m=matchMedia('(prefers-color-scheme: dark)');var d=s?s==='dark':m.matches;document.documentElement.classList.toggle('dark',d);document.documentElement.style.colorScheme=d?'dark':'light';if(!s)m.addEventListener('change',function(e){if(!localStorage.getItem('${THEME_STORAGE_KEY}')){document.documentElement.classList.toggle('dark',e.matches);document.documentElement.style.colorScheme=e.matches?'dark':'light';}})}catch(e){}})()`
