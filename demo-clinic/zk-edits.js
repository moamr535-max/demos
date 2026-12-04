window.__ZK_EDITS=[{"p":"#home>div:nth-child(1)>div:nth-child(1)>h1:nth-child(2)","k":"text","t":0,"v":"ابتسامتك تستحق عناية استثنائية"}];
(function(){var E=window.__ZK_EDITS||[];
function tn(el){var o=[],c=el.childNodes;for(var i=0;i<c.length;i++){if(c[i].nodeType===3&&/\S/.test(c[i].nodeValue))o.push(c[i]);}return o;}
function apply(){E.forEach(function(e){var el;try{el=document.querySelector(e.p);}catch(x){return;}if(!el)return;
if(e.k==="text"){var n=tn(el)[e.t||0];if(n&&n.nodeValue!==e.v)n.nodeValue=e.v;}
else if(e.k==="img"){if(el.getAttribute("src")!==e.v){el.removeAttribute("srcset");el.setAttribute("src",e.v);}}
else if(e.k==="bg"){var u='url("'+e.v+'")';if(el.style.backgroundImage!==u)el.style.backgroundImage=u;}});}
if(!E.length)return;
apply();document.addEventListener("DOMContentLoaded",apply);window.addEventListener("load",apply);
[200,700,1500,3000].forEach(function(t){setTimeout(apply,t);});
try{var t0=Date.now(),to=null;new MutationObserver(function(){if(Date.now()-t0>8000)return;clearTimeout(to);to=setTimeout(apply,30);}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});}catch(x){}
})();

