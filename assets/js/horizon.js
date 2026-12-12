function choose(group,panels){
  const options=$$(group),bodies=$$(panels);
  options.forEach((button,n)=>{
    button.onclick=()=>{
      options.forEach((option,j)=>{
        option.setAttribute('aria-pressed',String(j===n));bodies[j].hidden=j!==n;
      });
      reveal(bodies[n]);
    };
  });
}
choose('.choice button','.current-course');
choose('.step-list button','.step-copy p');
