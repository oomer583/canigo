import numpy as np, wave
sr=44100; dur=160
t=np.arange(int(sr*dur))/sr
chords=[[220,261.63,329.63],[174.61,220,261.63],[261.63,329.63,392],[196,246.94,293.66]]
out=np.zeros_like(t)
step=8.0
for i in range(int(dur/step)+1):
    c=chords[i%4]; s=int(i*step*sr); e=min(len(t),int((i+1)*step*sr+sr*2))
    tt=t[s:e]-i*step
    env=np.minimum(1,tt/2.0)*np.exp(-np.maximum(0,tt-step)*1.2)
    for f in c:
        for d in(-0.3,0.3):
            out[s:e]+=0.12*np.sin(2*np.pi*(f+d)*tt)*env
    # soft pluck arpeggio
    for k in range(8):
        n=c[k%3]*2; ts=k*1.0; m=tt>=ts; x=tt-ts
        out[s:e]+=m*0.10*np.sin(2*np.pi*n*np.where(m,x,0))*np.exp(-np.where(m,x,0)*3)
out*=np.minimum(1,t/3)*np.minimum(1,(dur-t)/4)
out/=np.abs(out).max()*1.05
w=wave.open('music.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr)
w.writeframes((out*32767).astype(np.int16).tobytes());w.close()
