// Light/dark button. Remembers the choice and passes it to any embedded demo.
(function(){
var r=document.documentElement,b=document.getElementById("themeBtn");
function cur(){return r.getAttribute("data-theme")||(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");}
function frames(t){Array.prototype.forEach.call(document.querySelectorAll("iframe"),function(f){try{f.contentDocument.documentElement.setAttribute("data-theme",t);}catch(e){}});}
function paint(){var t=cur();b.textContent=t==="dark"?"☀":"☾";b.setAttribute("aria-label",t==="dark"?"Switch to light mode":"Switch to dark mode");b.title=t==="dark"?"Light mode":"Dark mode";}
b.addEventListener("click",function(){var t=cur()==="dark"?"light":"dark";r.setAttribute("data-theme",t);try{localStorage.setItem("theme",t);}catch(e){}paint();frames(t);});
Array.prototype.forEach.call(document.querySelectorAll("iframe"),function(f){f.addEventListener("load",function(){if(r.getAttribute("data-theme"))frames(cur());});});
if(r.getAttribute("data-theme"))frames(cur());
paint();})();
