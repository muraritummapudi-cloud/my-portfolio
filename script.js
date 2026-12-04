(function(){
  var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var pool=[
    ["INFO","forwarder=uf-prod-14 status=connected throughput=2.4MB/s"],
    ["INFO","sourcetype=syslog host=fw-edge-02 events=1840 parsed=ok"],
    ["INFO","index=k8s cluster=prod-east pods=212 ingested=ok"],
    ["WARN","host=db-ora-07 queue=parsingQueue fill=82% (threshold 80%)"],
    ["INFO","snmp poll device=meraki-sw-11 oid=ifInOctets ok"],
    ["INFO","deploymentserver app=TA-linux pushed clients=38"],
    ["ERROR","input=scripted://db_health.sh exit=1 retrying in 60s"],
    ["INFO","itsi episode=EP-2041 grouped alerts=9 state=in_progress"],
    ["INFO","servicenow incident=INC0012873 state=resolved"],
    ["WARN","host=app-vm-03 cpu=91% detector=cpu_high firing"],
    ["INFO","otel collector exporter=splunk_hec sent=4210 spans"],
    ["INFO","index=aws source=cloudtrail latency=3.1s ok"]
  ];
  var box=document.getElementById("logs");
  function stamp(){return new Date().toTimeString().slice(0,8)}
  function add(i){
    var p=pool[i%pool.length],d=document.createElement("div");
    d.className="ln";
    d.innerHTML=stamp()+' <span class="'+p[0]+'">'+p[0]+'</span> '+p[1];
    box.appendChild(d);
    while(box.children.length>11)box.removeChild(box.firstChild);
  }
  var n=0;
  for(;n<10;n++)add(n);
  if(!reduce)setInterval(function(){add(n++)},1300);

  var view=document.getElementById("noise-view"),count=document.getElementById("noise-count"),btns=document.querySelectorAll(".noise-ctl button");
  var eps=[["Database queue pressure","Related alerts from db-ora hosts",11],["Network device flaps","Meraki and SNMP alerts grouped",10],["Kubernetes pod restarts","Pod and node alerts for one cluster",9]];
  function dots(k,warn){var s="";for(var i=0;i<k;i++)s+='<span class="a'+((i+warn)%4===0?" w":"")+'" style="animation-delay:'+(i*12)+'ms"></span>';return s}
  function render(mode){
    if(mode==="raw"){view.innerHTML=dots(30,0);count.textContent="30 alerts"}
    else{view.innerHTML=eps.map(function(e,j){return '<div class="ep"><h4>'+e[0]+'</h4><p>'+e[1]+'</p><div class="row">'+dots(e[2],j).replace(/ style="[^"]*"/g,"")+'</div></div>'}).join("");count.textContent="3 episodes"}
    btns.forEach(function(b){var on=b.dataset.mode===mode;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});
  }
  btns.forEach(function(b){b.addEventListener("click",function(){render(b.dataset.mode)})});
  render("raw");
})();
