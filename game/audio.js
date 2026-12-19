// Optional WebAudio engine/warning tones; silent until first keypress, never required to play.
WB.beep=(freq=440,ms=120)=>{try{WB._ac=WB._ac||new (window.AudioContext||window.webkitAudioContext)();
  const o=WB._ac.createOscillator(),g=WB._ac.createGain();o.frequency.value=freq;g.gain.value=0.04;
  o.connect(g);g.connect(WB._ac.destination);o.start();o.stop(WB._ac.currentTime+ms/1000);}catch(e){}};
