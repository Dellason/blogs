(function(){
  var B=document.body.dataset.base||"",S=SITE,M=CATMETA,cur=document.body.dataset.slug||"";
  var P=POSTS.slice().sort(function(a,b){return b.date>a.date?1:-1}),$=function(i){return document.getElementById(i)};
  var col=function(c){return (M[c]||{c:"coral"}).c};
  var fmt=function(d){return new Date(d+"T12:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})};
  var cat=function(c){return B+"reflections.html?category="+encodeURIComponent(c)},link=function(p){return B+"posts/"+p.slug+".html"};
  var used=CATEGORIES.filter(function(c){return P.some(function(p){return p.category===c})});
  var art={coral:'<circle class="f-cream" cx="150" cy="60" r="46"/><path class="f-marigold" d="M0 120a60 60 0 0 1 120 0z"/><path class="s-plum" d="M20 30q15-20 30 0t30 0" fill="none" stroke-width="4" stroke-linecap="round"/>',
   cobalt:'<path class="f-cream" d="M200 0v120H80A120 120 0 0 1 200 0z" opacity=".9"/><circle class="f-coral" cx="50" cy="70" r="30"/><path class="s-marigold" d="M20 20l12 12M32 20L20 32" stroke-width="4" stroke-linecap="round"/>',
   marigold:'<rect class="f-coral" x="100" y="20" width="70" height="100" rx="35"/><circle class="f-cobalt" cx="45" cy="75" r="32"/><path class="s-plum" d="M10 20q15-20 30 0t30 0" fill="none" stroke-width="4" stroke-linecap="round"/>',
   teal:'<circle class="f-marigold" cx="140" cy="55" r="40"/><path class="f-lavender" d="M0 120a50 50 0 0 1 100 0z"/><circle class="f-cream" cx="40" cy="30" r="10"/>',
   lavender:'<path class="f-teal" d="M120 120a50 50 0 0 1 100 0z" transform="translate(-30 0)"/><circle class="f-coral" cx="55" cy="55" r="34"/><path class="s-plum" d="M110 25q15-20 30 0t30 0" fill="none" stroke-width="4" stroke-linecap="round"/>'};
  var cover=function(c,cls){return '<div class="cover c-'+col(c)+' '+(cls||"")+'"><svg viewBox="0 0 200 120" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">'+art[col(c)]+'</svg><span>'+c+'</span></div>'};
  var nav=[["Home","index.html"],["Reflections","reflections.html"],["About","about.html"],["Contact","contact.html"]],page=location.pathname.split("/").pop()||"index.html";
  var logo=function(){return '<a class="brand" href="'+B+'index.html"><span class="the">The</span> <span class="fa">Faith</span> <span class="jo">Journal</span><i aria-hidden="true"></i></a>'};
  document.body.insertAdjacentHTML("afterbegin",'<a class="skip" href="#main">Skip to content</a><header class="site-header"><div class="wrap bar">'+logo()+'<nav aria-label="Main">'+nav.map(function(n){return '<a href="'+B+n[1]+'"'+(page===n[1]&&!cur?' aria-current="page"':'')+'>'+n[0]+'</a>'}).join("")+'</nav></div></header>');
  document.body.insertAdjacentHTML("beforeend",'<footer class="site-footer"><div class="stripe" aria-hidden="true"><b></b><b></b><b></b><b></b><b></b></div><div class="wrap foot"><div>'+logo()+'<p>'+S.tagline+'</p><a class="btn sm" href="'+B+'contact.html">Say hello</a></div><nav aria-label="Footer">'+nav.map(function(n){return '<a href="'+B+n[1]+'">'+n[0]+'</a>'}).join("")+'</nav><p class="small">© '+new Date().getFullYear()+' '+S.name+'</p></div></footer>');
  var hdr=document.querySelector(".site-header"),lastY=scrollY,tick=false;
  addEventListener("scroll",function(){if(tick)return;tick=true;requestAnimationFrame(function(){var y=scrollY;hdr.classList.toggle("tuck",y>lastY&&y>160&&!hdr.contains(document.activeElement));lastY=y;tick=false})},{passive:true});
  var card=function(p){return '<article class="card">'+cover(p.category)+'<div class="cb"><p class="pill c-'+col(p.category)+'"><a href="'+cat(p.category)+'">'+p.category+'</a></p><h3><a href="'+link(p)+'">'+p.title+'</a></h3><p>'+p.excerpt+'</p><p class="meta">'+fmt(p.date)+' · '+p.minutes+' min read</p><a class="more" href="'+link(p)+'">Read article →</a></div></article>'};
  if($("featured")&&P[0]){var f=P[0];$("featured").className="c-cobalt";$("featured").innerHTML='<div class="ft"><p class="pill c-'+col(f.category)+'">Featured · '+f.category+'</p><h2><a href="'+link(f)+'">'+f.title+'</a></h2><p>'+f.excerpt+'</p><p class="meta">'+fmt(f.date)+' · '+f.minutes+' min read</p><a class="btn" href="'+link(f)+'">Read the article</a></div>'+cover(f.category,"big")}
  if($("latest"))$("latest").innerHTML=P.slice(1,7).map(card).join("");
  if($("cats"))$("cats").innerHTML=used.map(function(c){var n=P.filter(function(p){return p.category===c}).length;return '<li><a class="tile c-'+col(c)+'" href="'+cat(c)+'"><svg viewBox="0 0 200 120" aria-hidden="true">'+art[col(c)]+'</svg><strong>'+c+'</strong><span>'+((M[c]||{}).d||"")+'</span><em>'+n+(n>1?" articles":" article")+' →</em></a></li>'}).join("");
  if($("all")){var q=new URLSearchParams(location.search).get("category")||"";
    $("filters").innerHTML=["All"].concat(used).map(function(c){var on=(c==="All"&&!q)||c===q;return '<a href="'+(c==="All"?B+"reflections.html":cat(c))+'"'+(on?' aria-current="true"':'')+'>'+c+'</a>'}).join("");
    var l=P.filter(function(p){return !q||p.category===q});$("all").innerHTML=l.length?l.map(card).join(""):'<p>No articles in this category yet.</p>'}
  var hd=document.querySelector(".article-hero");
  if(hd){var me=P.filter(function(p){return p.slug===cur})[0];if(me){hd.classList.add("c-"+col(me.category));hd.insertAdjacentHTML("beforeend",'<svg class="deco" viewBox="0 0 200 120" aria-hidden="true">'+art[col(me.category)]+'</svg>')}}
  if(cur){var i=P.findIndex(function(p){return p.slug===cur}),n=$("pager"),rel=$("related");
    if(n)n.innerHTML=(P[i+1]?'<a href="'+link(P[i+1])+'"><small>← Previous</small><br>'+P[i+1].title+'</a>':'<span></span>')+(P[i-1]?'<a class="r" href="'+link(P[i-1])+'"><small>Next →</small><br>'+P[i-1].title+'</a>':'');
    var r=P.filter(function(p){return p.slug!==cur&&p.category===P[i].category}).slice(0,2);if(rel&&r.length)rel.innerHTML='<h2>Related reflections</h2><div class="grid">'+r.map(card).join("")+'</div>';
    var pr=document.createElement("div");pr.id="progress";document.body.appendChild(pr);addEventListener("scroll",function(){var h=document.documentElement;pr.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+"%"},{passive:true})}
  ["latest","cats","featured"].forEach(function(id){var e=$(id);if(e&&!e.innerHTML.trim()){(e.closest("section")||e).remove()}});
  if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;t.classList.add("in");io.unobserve(t);setTimeout(function(){t.classList.remove("reveal","in");t.style.transitionDelay=""},1000)}})},{rootMargin:"0px 0px -8% 0px"});
    document.querySelectorAll("#featured,.intro-s .two,section h2.t,.card,.cats li,.prose,.article>*,#pager a,.closing").forEach(function(el,i){if(el.getBoundingClientRect().top<innerHeight)return;el.classList.add("reveal");el.style.transitionDelay=(i%3)*70+"ms";io.observe(el)})}
  if(S.email)document.querySelectorAll("[data-mail]").forEach(function(a){a.href="mailto:"+S.email;a.textContent=S.email});
})();
