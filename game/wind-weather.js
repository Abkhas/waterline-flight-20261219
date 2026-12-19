// A valley wind that veers with altitude and a storm front that arrives whether you are ready or not.
WB.windAt=(s)=>{const base=WB.SORTIES[s.sortie%12].windKt;return Math.round(base+Math.sin(s.t/23)*5+s.alt/420);};
WB.stepWeather=s=>{s.windKt=WB.windAt(s);s.storm=Math.min(1,s.t/900);
  s.gust=Math.sin(s.t*1.7)*s.storm*38;return s.windKt;};
WB.weatherBrief=s=>"Wind "+s.windKt+" kt veering · storm front "+Math.round(s.storm*100)+"% across the valley";
