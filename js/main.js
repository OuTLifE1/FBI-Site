(function(){
var $=function(i){return document.getElementById(i)};
var T={about:["من نحن","About Us"],ranks:["سلم الرتب","Rank Ladder"],me:["تعريف عن نفسي","About Me"],equip:["المعدات المطلوبة","Required Equipment"],members:["أعضاء القطاع","Sector Members"],devices:["الأجهزة السرية","Covert Devices"]};
function lang(l){document.documentElement.lang=l;document.documentElement.dir=l==="ar"?"rtl":"ltr";$("lang").textContent=l==="ar"?"EN":"AR";title();}
function tg(){lang(document.documentElement.lang==="ar"?"en":"ar");}
var cur="about";
function title(){$("tt").textContent=T[cur][document.documentElement.lang==="ar"?0:1];$("ti").innerHTML=document.querySelector('.nb[data-p="'+cur+'"] svg').innerHTML;}
$("lang").onclick=tg;
var S=[$("s1"),$("s2"),$("s3")];
function show(s){S.forEach(function(x){x.classList.toggle("on",x===s)});}
var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
function scan(){
 show($("s2"));var D=reduce?1500:4200,t0=null,beam=$("beam"),bar=$("bar"),pct=$("pct");
 function tick(t){if(t0===null)t0=t;var p=Math.min((t-t0)/D,1),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
  bar.style.width=(e*100)+"%";pct.textContent=Math.round(e*100)+"%";
  beam.style.top=(50+42*Math.sin((t-t0)/380))+"%";
  if(p<1)requestAnimationFrame(tick);else{setTimeout(ok,350);}}
 requestAnimationFrame(tick);
}
function ok(){show($("s3"));setTimeout(function(){S.forEach(function(x){x.classList.remove("on")});$("site").classList.remove("hide");window.scrollTo(0,0);},reduce?900:2400);}
var AUTH=null; /* مثال لتقييد الدخول: AUTH={email:"name@fbi.gov",pass:"1234"} */
function resetLogin(){$("enter").disabled=false;$("enter").querySelector("b").textContent="AUTHENTICATE";$("pw").value="";$("pw").type="password";$("lerr").classList.add("hide");}
function login(){var em=$("em").value.trim(),pw=$("pw").value,er=$("lerr"),ok=/^\S+@\S+\.\S+$/.test(em)&&pw.length>0;
 if(ok&&AUTH)ok=em.toLowerCase()===AUTH.email.toLowerCase()&&pw===AUTH.pass;
 if(!ok){er.textContent=AUTH?"Invalid credentials. Access denied.":"Enter a valid email address and password.";er.classList.remove("hide");var c=$("lcard");c.classList.remove("shake");void c.offsetWidth;c.classList.add("shake");return;}
 er.classList.add("hide");$("enter").disabled=true;$("enter").querySelector("b").textContent="VERIFYING...";setTimeout(scan,450);}
$("enter").onclick=login;
["em","pw"].forEach(function(i){$(i).addEventListener("keydown",function(e){if(e.key==="Enter")login();});});
$("eye").onclick=function(){var f=$("pw");f.type=f.type==="password"?"text":"password";};
$("out").onclick=function(){$("site").classList.add("hide");$("pop").classList.add("hide");resetLogin();$("bar").style.width="0";$("pct").textContent="0%";$("s3").classList.remove("on");show($("s1"));};

$("adm").onclick=function(){$("pop").classList.toggle("hide");};
var tt;function toast(){var t=$("toast");t.textContent=document.documentElement.lang==="ar"?"تم النسخ ✓":"Copied ✓";t.classList.remove("hide");clearTimeout(tt);tt=setTimeout(function(){t.classList.add("hide")},1600);}
document.addEventListener("click",function(e){var b=e.target.closest(".cp");if(!b)return;var v=b.dataset.copy;
 function fb(){var a=document.createElement("textarea");a.value=v;a.style.position="fixed";a.style.opacity="0";document.body.appendChild(a);a.select();try{document.execCommand("copy")}catch(x){}document.body.removeChild(a);toast();}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(v).then(toast,fb);}else fb();});
$("tabs").onclick=function(e){var b=e.target.closest("button");if(!b)return;cur=b.dataset.p;
 document.querySelectorAll(".nb").forEach(function(x){x.classList.toggle("on",x===b)});
 document.querySelectorAll(".pg").forEach(function(p){p.classList.toggle("on",p.id===cur)});title();window.scrollTo(0,0);};
function clock(){var t=new Date().toLocaleTimeString("en-US");$("clk").textContent=t;}
clock();setInterval(clock,1000);title();
})();
