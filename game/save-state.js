// Best score persists locally; a run is resumable in spirit, never in a way that fakes a grade.
WB.saveBest=s=>{try{const b=Number(localStorage.getItem("waterline-best")||0);
  if(s.score>b)localStorage.setItem("waterline-best",String(Math.round(s.score)));return Math.max(b,s.score);}catch(e){return s.score;}};
