// Theme switch (light, dark, or match the device) and the R/Y/B waveform on the home page.
(function(){
  var root=document.documentElement, meta=document.querySelector('meta[name="theme-color"]');
  var media=window.matchMedia('(prefers-color-scheme: dark)');
  var buttons=document.querySelectorAll('.theme button');
  function saved(){try{return localStorage.getItem('theme')||'system';}catch(e){return 'system';}}
  function paint(){
    var mode=saved(), dark=mode==='dark'||(mode==='system'&&media.matches);
    if(meta) meta.setAttribute('content',dark?'#131715':'#ECEEE9');
    buttons.forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.mode===mode));});
  }
  function set(mode){
    try{ if(mode==='system'){localStorage.removeItem('theme');} else {localStorage.setItem('theme',mode);} }catch(e){}
    if(mode==='system'){root.removeAttribute('data-theme');} else {root.setAttribute('data-theme',mode);}
    paint();
  }
  buttons.forEach(function(b){b.addEventListener('click',function(){set(b.dataset.mode);});});
  if(media.addEventListener){media.addEventListener('change',paint);}
  paint();

  // Three sine waves 120 degrees apart, like the R, Y and B phases.
  var svg=document.getElementById('wave');
  if(svg){
    var W=1000, mid=60, amp=48, cycles=2.5, steps=300, shifts=[0,-2*Math.PI/3,2*Math.PI/3];
    svg.querySelectorAll('path').forEach(function(p,i){
      var d='';
      for(var s=0;s<=steps;s++){
        var x=s/steps*W, y=mid-amp*Math.sin(x/W*cycles*2*Math.PI+shifts[i]);
        d+=(s?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);
      }
      p.setAttribute('d',d);
    });
  }

  // CV page: print / save as PDF
  var pr=document.getElementById('print');
  if(pr){pr.addEventListener('click',function(){window.print();});}
})();
