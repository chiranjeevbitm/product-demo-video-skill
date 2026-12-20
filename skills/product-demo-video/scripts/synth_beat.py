# 120 BPM beat track for the vertical cut. 1 beat = 0.5 s = 15 frames at 30 fps, 1 bar = 60 frames.
import numpy as np, wave, sys
SR=44100; BPM=120; BEAT=60/BPM; BAR=4*BEAT
rng=np.random.default_rng(11)
def save(name,x):
    x=np.clip(x,-1,1); x=(x*32767).astype(np.int16)
    if x.ndim==1: x=np.stack([x,x],1)
    with wave.open(name,'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(x.tobytes())
def lpv(x,a):
    A=np.broadcast_to(np.asarray(a,dtype=float),x.shape).tolist(); xl=x.tolist(); out=[0.0]*len(xl); s=0.0
    for i in range(len(xl)):
        s+=A[i]*(xl[i]-s); out[i]=s
    return np.array(out)
def env(n,a,d):
    t=np.arange(n)/SR; return np.minimum(1,t/max(a,1e-4))*np.exp(-t/d)
def midi(m): return 440*2**((m-69)/12)
def kick():
    n=int(0.4*SR); t=np.arange(n)/SR; f=45+110*np.exp(-t*35)
    return np.tanh(2.2*np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*7))
def snare():
    n=int(0.25*SR); t=np.arange(n)/SR
    return (rng.standard_normal(n)*np.exp(-t*18)*0.7+np.sin(2*np.pi*190*t)*np.exp(-t*25)*0.6)
def hat(open_=False):
    n=int((0.18 if open_ else 0.05)*SR); x=rng.standard_normal(n); x=np.diff(np.concatenate([[0],x]))
    return x*env(n,0.001,0.06 if open_ else 0.012)
def crash():
    n=int(2.0*SR); t=np.arange(n)/SR; x=rng.standard_normal(n); x=np.diff(np.concatenate([[0],x]))
    return x*np.exp(-t*1.6)*0.5
def supersaw(f,n,det=0.012,voices=5):
    t=np.arange(n)/SR; out=np.zeros(n)
    for v in range(voices):
        ff=f*(1+det*(v-(voices-1)/2)); ph=rng.random()
        out+=2*((t*ff+ph)%1)-1
    return out/voices
DUR=92.0; N=int(DUR*SR)
def bars(b0,b1): return int(b0*BAR*SR), int(b1*BAR*SR)
# section map (bars): 0-3 intro hook, 3 drop, 25-27 breakdown, 27 drop, 37 crash, 45 end
def drums_on(b): return not (b<2 or 25<=b<27) and b<45
def full_on(b): return 3<=b<25 or 27<=b<45
prog=[(57,[57,60,64]),(53,[53,57,60]),(48,[48,52,55]),(55,[55,59,62])]
mix=np.zeros(N); drums=np.zeros(N); bass=np.zeros(N); pad=np.zeros(N); lead=np.zeros(N); fx=np.zeros(N)
def put(buf,s,x,g=1.0):
    if s>=N: return
    e=min(N,s+len(x)); buf[s:e]+=x[:e-s]*g
nb=int(DUR/BAR)+1
lead_pat=[0,None,2,0, 4,None,2,None, 0,None,2,4, 5,4,2,None]  # indices into pentatonic
penta=[69,72,74,76,79,81]
for b in range(nb):
    s0=int(b*BAR*SR)
    root,ch=prog[b%4]
    n=int(BAR*SR); t=np.arange(n)/SR
    # pad (always, filtered in intro)
    p=sum(supersaw(midi(m+12),n,0.008,3) for m in ch)/3
    pad_g=0.16 if b>=3 else 0.2
    put(pad,s0,p*pad_g*np.minimum(1,t/0.05))
    for k in range(16):
        st=s0+int(k*BEAT/4*SR)
        bt=k/4
        if drums_on(b):
            if k%4==0: put(drums,st,kick(),0.5)
            if k%8==4: put(drums,st,snare(),0.4)
            if k%4==2: put(drums,st,hat(True),0.22)
            put(drums,st,hat(),0.12 if k%2 else 0.08)
            # fill on last beat of every 8th bar
            if b%8==7 and k>=12: put(drums,st,snare(),0.35+0.1*(k-12))
        elif b<2 and k%8==0:
            put(drums,st,kick(),0.5)
        # bass 8ths offbeat-pumping
        if full_on(b) and k%2==0:
            m=int(BEAT/2*SR*0.85)
            put(bass,st,supersaw(midi(root-24),m,0.004,2)*env(m,0.004,0.18),0.45)
        # lead pluck
        if full_on(b) and lead_pat[k] is not None and ((b%8)>=4 or b>=27):
            m=int(BEAT/4*SR*1.6)
            note=penta[lead_pat[k]]+(12 if b%16>=12 else 0)
            put(lead,st,supersaw(midi(note),m,0.006,3)*env(m,0.002,0.09),0.2)
    # crash on drops
    if b in (3,11,19,27,35,37,43): put(fx,s0,crash(),0.5)
# risers into drops
for b in (3,27):
    s,e=bars(b-2,b); n=e-s; t=np.linspace(0,1,n)
    x=rng.standard_normal(n); put(fx,s,lpv(x,0.01+0.35*t**2)*t**2*0.9)
    sw=np.sin(2*np.pi*np.cumsum(200+1800*t**2)/SR)*t**3*0.12; put(fx,s,sw)
# low-pass the intro pad
s,e=bars(0,3); pad[s:e]=lpv(pad[s:e],0.15)
s,e=bars(25,27); pad[s:e]=lpv(pad[s:e],0.12)*1.4
bass=lpv(bass,0.12)
# sidechain
sc=np.ones(N)
for i in range(int(DUR/BEAT)+1):
    st=int(i*BEAT*SR); m=int(0.22*SR)
    b=int(i//4)
    if drums_on(b) and st+m<N: sc[st:st+m]=0.4+0.6*np.linspace(0,1,m)**0.7
mix=(pad+bass+lead)*sc+drums+fx
# final hit at bar 45 then tail
s0=int(45*BAR*SR); put(mix,s0,kick(),1.0); put(mix,s0,crash(),0.6)
tail_start=int(45*BAR*SR)+int(0.2*SR)
mix[tail_start:]*=np.linspace(1,0,N-tail_start)**2
mix=np.tanh(mix*1.1)
mix/=np.max(np.abs(mix))*1.05
save(sys.argv[1],mix)
print('ok', DUR)
