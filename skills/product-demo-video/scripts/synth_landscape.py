import numpy as np, wave, sys
SR=44100
def save(name,x):
    x=np.clip(x,-1,1); x=(x*32767).astype(np.int16)
    if x.ndim==1: x=np.stack([x,x],1)
    with wave.open(name,'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(x.tobytes())
rng=np.random.default_rng(7)
def env(n,a,d):
    t=np.arange(n)/SR; e=np.minimum(1,t/max(a,1e-4))*np.exp(-t/d); return e
def kick(n=int(0.35*SR)):
    t=np.arange(n)/SR; f=50+90*np.exp(-t*30); ph=2*np.pi*np.cumsum(f)/SR
    return np.sin(ph)*np.exp(-t*9)*1.0
def hat(n=int(0.06*SR)):
    x=rng.standard_normal(n); x=np.diff(np.concatenate([[0],x])); return x*env(n,0.001,0.015)*0.25
def clap(n=int(0.2*SR)):
    x=rng.standard_normal(n); return x*env(n,0.002,0.05)*0.35
def saw(f,n):
    t=np.arange(n)/SR; return 2*((t*f)%1)-1
def lp(x,a=0.15):
    y=np.zeros_like(x); s=0
    for i in range(len(x)): s+=a*(x[i]-s); y[i]=s
    return y
def lpv(x,a):  # fast one-pole via cumulative loop in chunks (vectorized approx with scipy-free)
    y=np.zeros_like(x); s=0.0
    A=np.broadcast_to(np.asarray(a,dtype=float),x.shape)
    xl=x.tolist(); al=A.tolist(); out=[0.0]*len(xl)
    for i in range(len(xl)):
        s+=al[i]*(xl[i]-s); out[i]=s
    return np.array(out)
def midi(m): return 440*2**((m-69)/12)
def music(seconds,out):
    bpm=118; beat=60/bpm; N=int(seconds*SR)
    mix=np.zeros(N)
    # chords: Am F C G (roots) -> i VI III VII
    prog=[(57,[57,60,64]),(53,[53,57,60]),(48,[52,55,60]),(55,[55,59,62])]
    bar=4*beat
    nbars=int(seconds/bar)+1
    pad=np.zeros(N); bass=np.zeros(N); arp=np.zeros(N)
    for b in range(nbars):
        root,ch=prog[b%4]; st=int(b*bar*SR); n=int(bar*SR)
        if st>=N: break
        n=min(n,N-st); t=np.arange(n)/SR
        p=sum(np.sin(2*np.pi*midi(m+12)*t)+0.5*np.sin(2*np.pi*midi(m+12)*2.003*t) for m in ch)/len(ch)
        pad[st:st+n]+=p*0.12*np.minimum(1,t/0.3)
        for k in range(8):  # 8th-note bass
            s2=st+int(k*beat/2*SR); m2=int(beat/2*SR*0.9)
            if s2+m2>N: break
            bass[s2:s2+m2]+=saw(midi(root-12),m2)*env(m2,0.005,0.12)*0.22
        for k in range(16):  # 16th arp
            s2=st+int(k*beat/4*SR); m2=int(beat/4*SR)
            if s2+m2>N: break
            note=ch[k%3]+24 if k%4!=3 else ch[0]+31
            tt=np.arange(m2)/SR
            arp[s2:s2+m2]+=np.sign(np.sin(2*np.pi*midi(note)*tt))*env(m2,0.002,0.05)*0.05
    bass=lpv(bass,0.08)
    drums=np.zeros(N)
    nb=int(seconds/beat)+1
    for i in range(nb):
        s=int(i*beat*SR)
        k=kick(); 
        if s+len(k)<N: drums[s:s+len(k)]+=k*0.55
        if i%2==1:
            c=clap()
            if s+len(c)<N: drums[s:s+len(c)]+=c
        for h in (0.5,):
            s2=s+int(h*beat*SR); hh=hat()
            if s2+len(hh)<N: drums[s2:s2+len(hh)]+=hh
    # intro: first 2 bars no drums -> build
    intro=int(2*bar*SR); drums[:intro]*=np.linspace(0,0.6,intro)
    mix=pad+bass+arp+drums
    # sidechain feel
    sc=np.ones(N)
    for i in range(nb):
        s=int(i*beat*SR); n=int(0.18*SR)
        if s+n<N: sc[s:s+n]=0.55+0.45*np.linspace(0,1,n)
    mix=(pad+arp)*sc+bass*sc+drums
    fade=int(2.5*SR); mix[-fade:]*=np.linspace(1,0,fade)
    mix[:int(0.05*SR)]*=np.linspace(0,1,int(0.05*SR))
    mix/=np.max(np.abs(mix))*1.15
    save(out,mix)
def sfx(d):
    n=int(0.5*SR); t=np.arange(n)/SR
    x=rng.standard_normal(n); e=np.sin(np.pi*np.clip(t/0.45,0,1))**2
    w=lpv(x,0.05)+lpv(x,0.2)*np.linspace(0,1,n); save(d+'/whoosh.wav',w*e*1.6)
    n=int(0.05*SR); t=np.arange(n)/SR; save(d+'/click.wav',(np.sin(2*np.pi*2400*t)*0.5+rng.standard_normal(n)*0.3)*np.exp(-t*120))
    n=int(0.9*SR); t=np.arange(n)/SR; save(d+'/ding.wav',(np.sin(2*np.pi*1318*t)+0.4*np.sin(2*np.pi*2637*t))*np.exp(-t*4)*0.5)
    n=int(0.15*SR); t=np.arange(n)/SR; f=300+900*t/0.15; save(d+'/pop.wav',np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*30)*0.7)
    n=int(1.5*SR); t=np.arange(n)/SR; x=rng.standard_normal(n); save(d+'/riser.wav',lpv(x,0.02+0.3*(t/1.5)**2)*(t/1.5)**2*1.5)
    n=int(1.2*SR); t=np.arange(n)/SR; f=60*np.exp(-t*2)+35; save(d+'/impact.wav',(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*3)+rng.standard_normal(n)*np.exp(-t*25)*0.3)*0.9)
d=sys.argv[1]
sfx(d); music(52,d+'/music_short.wav'); music(155,d+'/music_long.wav')
