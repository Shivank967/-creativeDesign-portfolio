const slides=[{src:"assets/hosa-03.png",alt:"Peptides overview: color-coded educational layout",label:"Overview"},{src:"assets/hosa-12.png",alt:"HOSA team project timeline with planning milestones",label:"Project planning"}];
const dialog=document.querySelector("#gallery"), image=document.querySelector("#slide-image"), count=document.querySelector("#slide-count"), prev=document.querySelector("#prev"), next=document.querySelector("#next"), opener=document.querySelector("#view-slides");
let index=0;
function render(){const slide=slides[index];image.src=slide.src;image.alt=slide.alt;count.textContent=(index+1)+" of "+slides.length+" · "+slide.label;prev.disabled=index===0;next.disabled=index===slides.length-1;}
opener.addEventListener("click",()=>{index=0;render();dialog.showModal();});
dialog.querySelector(".close").addEventListener("click",()=>dialog.close());
dialog.addEventListener("close",()=>opener.focus());
prev.addEventListener("click",()=>{if(index>0){index--;render();}});
next.addEventListener("click",()=>{if(index<slides.length-1){index++;render();}});
dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
dialog.addEventListener("keydown",e=>{if(e.key==="ArrowRight"&&index<slides.length-1){index++;render();}else if(e.key==="ArrowLeft"&&index>0){index--;render();}});
