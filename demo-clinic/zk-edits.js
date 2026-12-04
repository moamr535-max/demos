window.__ZK_EDITS=[{"p":"body>div:nth-child(1)>header:nth-child(1)>nav:nth-child(1)>div:nth-child(2)>a:nth-child(1)","k":"dup","t":0,"v":"1"},{"p":"#home>div:nth-child(1)>div:nth-child(1)>h1:nth-child(2)","k":"text","t":0,"v":"ابتسامتك تستحق عناية مختلفة"},{"p":"body>div:nth-child(1)>header:nth-child(1)>nav:nth-child(1)>a:nth-child(1)>span:nth-child(2)","k":"text","t":0,"v":"TEST V2"},{"p":"body>div:nth-child(1)>header:nth-child(1)>nav:nth-child(1)>a:nth-child(1)>span:nth-child(2)","k":"css","t":0,"a":"fontSize","v":"18px"},{"p":"body>div:nth-child(1)>header:nth-child(1)>nav:nth-child(1)>a:nth-child(1)","k":"attr","t":0,"a":"href","v":"https://example.com/x"},{"p":"","k":"font","t":0,"v":"Tajawal"}];
(function(){var E=window.__ZK_EDITS||[];if(!E.length)return;
var FONTS={"Cairo":1,"Tajawal":1,"Almarai":1,"IBM Plex Sans Arabic":1,"Noto Kufi Arabic":1};
function q(p){try{return document.querySelector(p);}catch(x){return null;}}
function tn(el){var o=[],c=el.childNodes;for(var i=0;i<c.length;i++){if(c[i].nodeType===3&&/\S/.test(c[i].nodeValue))o.push(c[i]);}return o;}
var A_done=false;
function A(){if(A_done)return;A_done=true;E.forEach(function(e){if(e.k!=="dup")return;var el=q(e.p);if(!el||!el.parentNode||el.parentNode===document.body)return;
var c=el.cloneNode(true);c.removeAttribute("id");[].forEach.call(c.querySelectorAll("[id]"),function(n){n.removeAttribute("id");});[].forEach.call(c.querySelectorAll("script"),function(n){n.remove();});
c.setAttribute("data-zk-clone","1");el.parentNode.appendChild(c);});}
function B(){E.forEach(function(e){if(e.k==="dup")return;
if(e.k==="font"){if(!FONTS[e.v])return;var st=document.getElementById("zk-font");if(!st){st=document.createElement("style");st.id="zk-font";document.head.appendChild(st);var l=document.createElement("link");l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family="+e.v.replace(/ /g,"+")+":wght@400;500;700&display=swap";document.head.appendChild(l);}
var css='body,body :where(p,h1,h2,h3,h4,h5,h6,a,li,button,input,textarea,select,label,div,span):not([class*="fa"]):not([class*="icon"]):not([class*="lucide"]){font-family:"'+e.v+'",system-ui,sans-serif!important}';if(st.textContent!==css)st.textContent=css;return;}
var el=q(e.p);if(!el)return;
if(e.k==="text"){var n=tn(el)[e.t||0];if(n&&n.nodeValue!==e.v)n.nodeValue=e.v;}
else if(e.k==="img"){if(el.getAttribute("src")!==e.v){el.removeAttribute("srcset");el.setAttribute("src",e.v);}}
else if(e.k==="bg"){var u='url("'+e.v+'")';if(el.style.backgroundImage!==u)el.style.backgroundImage=u;}
else if(e.k==="attr"){if(el.getAttribute(e.a)!==e.v)el.setAttribute(e.a,e.v);}
else if(e.k==="css"){if(el.style[e.a]!==e.v)el.style[e.a]=e.v;}
else if(e.k==="del"){if(e.v==="1"){el.style.setProperty("display","none","important");el.setAttribute("data-zk-hid","1");}else if(el.getAttribute("data-zk-hid")){el.style.removeProperty("display");el.removeAttribute("data-zk-hid");}}
});}
function run(){A();B();}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
window.addEventListener("load",B);
[200,700,1500,3000].forEach(function(t){setTimeout(B,t);});
try{var t0=Date.now(),to=null;new MutationObserver(function(){if(Date.now()-t0>8000||!A_done)return;clearTimeout(to);to=setTimeout(B,30);}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});}catch(x){}
})();

