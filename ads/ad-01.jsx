// Ad 01 — "החמצת הלקוח" / Missed Customer
// Duration: 18s. Dramatic countdown: review arrives, time passes, customer
// leaves... and then reviewPilot freezes the frame and saves the day.

const W = 1080;
const H = 1920;
const GREEN = 'oklch(0.62 0.15 155)';
const GREEN_DARK = 'oklch(0.45 0.12 155)';
const INK = 'oklch(0.18 0.012 250)';
const CREAM = 'oklch(0.985 0.004 90)';
const DANGER = 'oklch(0.62 0.21 25)';
const MUTED = 'oklch(0.5 0.01 250)';

// -------------- Scene 1 : 0 – 4.2s  review ping --------------
function SceneReview() {
  const { localTime, duration } = useSprite();
  const pingScale = interpolate([0, 0.35, 0.6], [0.6, 1.08, 1], [Easing.easeOutBack, Easing.easeOutQuad])(Math.min(localTime, 1));
  const pingOpacity = interpolate([0, 0.25, 0.8, 1], [0, 1, 1, 1])(Math.min(localTime / duration, 1));

  return (
    <div style={{ position:'absolute', inset:0, background: CREAM }}>
      <Grid />
      <div style={{
        position:'absolute', left:'50%', top:'50%', transform:'translate(-50%,-50%)',
        width: 860, opacity: pingOpacity,
      }}>
        <div style={{
          transform: `scale(${pingScale})`, transformOrigin:'center',
          background:'#fff', border:'1px solid rgba(0,0,0,0.06)',
          borderRadius: 36, padding: 44,
          boxShadow:'0 40px 80px -30px rgba(0,0,0,0.25), 0 10px 30px -12px rgba(0,0,0,0.1)',
          fontFamily:'Heebo, system-ui', direction:'rtl',
        }}>
          <div style={{display:'flex', alignItems:'center', gap:18, paddingBottom:22, borderBottom:'1px solid #eee9e0'}}>
            <div style={{
              width:54, height:54, borderRadius:14,
              background:'linear-gradient(135deg,#f09433 0%,#dc2743 50%,#bc1888 100%)',
              display:'grid', placeItems:'center', color:'#fff', fontWeight:800, fontSize:22, fontFamily:'Geist Mono'
            }}>IG</div>
            <div style={{flex:1}}>
              <div style={{fontSize:24, fontWeight:700, color:INK}}>ביקורת חדשה · Instagram</div>
              <div style={{fontSize:18, color:MUTED, fontFamily:'Geist Mono', marginTop:4}}>just now · 09:14</div>
            </div>
            <div style={{
              width:22, height:22, borderRadius:'50%', background: DANGER,
              boxShadow:`0 0 0 10px color-mix(in srgb, ${DANGER}, transparent 82%)`,
            }}/>
          </div>
          <div style={{display:'flex', gap:20, paddingTop:28}}>
            <div style={{
              width:70, height:70, borderRadius:'50%',
              background:'linear-gradient(135deg, oklch(0.78 0.08 25), oklch(0.6 0.14 50))',
              display:'grid', placeItems:'center', color:'#fff', fontSize:28, fontWeight:700
            }}>מ</div>
            <div style={{flex:1}}>
              <div style={{display:'flex', alignItems:'center', gap:12}}>
                <span style={{fontSize:26, fontWeight:700, color:INK}}>maya.cohen</span>
                <span style={{fontSize:22, color:'oklch(0.72 0.17 70)', letterSpacing:'2px'}}>★★★★★</span>
              </div>
              <div style={{fontSize:28, color:INK, lineHeight:1.5, marginTop:10, fontWeight:500}}>
                חוויה מהממת! מחכה שתענו לי לפני שאני מזמינה חברות 🤍
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// -------------- Scene 2 : 4.2 – 9s  clock ticking, no one replies --------------
function SceneTicking() {
  const { localTime, duration } = useSprite();
  const shake = Math.sin(localTime * 24) * Math.max(0, (localTime - 3.2) * 2);
  // counter from 00:01 → 14:23 over the scene
  const secsTotal = Math.floor(interpolate([0, duration], [1, 14*60 + 23], Easing.easeInQuad)(localTime));
  const mm = String(Math.floor(secsTotal/60)).padStart(2,'0');
  const ss = String(secsTotal%60).padStart(2,'0');

  const labelOp = interpolate([0, 0.4], [0, 1])(localTime);
  const dangerOp = interpolate([2.8, 3.4], [0, 1])(localTime);

  return (
    <div style={{position:'absolute', inset:0, background:'#111', color:CREAM, overflow:'hidden'}}>
      <Grid dark />
      <div style={{
        position:'absolute', inset:0,
        background:`radial-gradient(50% 35% at 50% 50%, color-mix(in srgb, ${DANGER}, transparent 80%), transparent 70%)`,
        opacity: dangerOp * 0.9,
      }}/>
      <div style={{
        position:'absolute', left:'50%', top:'50%',
        transform:`translate(-50%,-50%) translateX(${shake}px)`,
        textAlign:'center', width:'100%',
      }}>
        <div style={{
          fontFamily:'Geist Mono', fontSize:28,
          color: `color-mix(in srgb, ${CREAM}, transparent 40%)`,
          letterSpacing:'0.15em', textTransform:'uppercase',
          opacity: labelOp,
        }}>ללא תגובה</div>
        <div style={{
          fontFamily:'Geist Mono', fontWeight:700, fontSize: 340, lineHeight:1,
          letterSpacing:'-0.04em', marginTop:30,
          color: interpolate([0, 0.5, 1], ['#fff', '#fff', DANGER])(localTime/duration),
          textShadow:`0 0 80px color-mix(in srgb, ${DANGER}, transparent 50%)`,
          fontVariantNumeric:'tabular-nums',
        }}>
          {mm}:{ss}
        </div>
        <div style={{
          fontFamily:'Heebo', fontWeight:500, fontSize:34, direction:'rtl',
          marginTop: 36,
          color: `color-mix(in srgb, ${CREAM}, transparent 30%)`,
          opacity: interpolate([1.2, 1.8], [0, 1])(localTime),
        }}>
          וכל דקה שעוברת…
        </div>
      </div>

      {/* falling ghost notifications */}
      {[0, 1, 2, 3].map(i => {
        const start = 1.4 + i * 0.7;
        const t = Math.max(0, localTime - start);
        const y = t * 340;
        const opacity = t > 0 ? Math.max(0, 1 - t/3) * 0.55 : 0;
        const x = [80, H - 280, 160, H - 220][i % 4];
        return (
          <div key={i} style={{
            position:'absolute', left: (i%2===0 ? 40 : W-360), top: 180 + y,
            opacity,
            background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.12)',
            borderRadius:14, padding:'14px 18px', width:320,
            transform:`rotate(${i%2===0?-3:3}deg)`,
            fontFamily:'Heebo', color:CREAM, fontSize:18, direction:'rtl',
          }}>
            <div style={{fontWeight:700, fontSize:14, fontFamily:'Geist Mono', color:'rgba(255,255,255,0.55)'}}>
              ★★★★{i%2?'☆':'★'} · Google
            </div>
            <div style={{marginTop:6, color:'rgba(255,255,255,0.8)'}}>
              {['ממתין/ה לתגובה…','ביקורת לא נענתה','ענו לי בבקשה','איפה כולם?'][i]}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// -------------- Scene 3 : 9 – 11.4s  customer leaves --------------
function SceneLost() {
  const { localTime, duration } = useSprite();
  const slide = interpolate([0, 0.9], [100, 0], Easing.easeOutCubic)(localTime);
  const crossT = interpolate([0.8, 1.6], [0, 1], Easing.easeOutCubic)(localTime);

  return (
    <div style={{position:'absolute', inset:0, background:'#111', color:CREAM}}>
      <div style={{
        position:'absolute', inset:0,
        background:`radial-gradient(60% 40% at 50% 50%, color-mix(in srgb, ${DANGER}, transparent 72%), transparent 70%)`,
      }}/>
      <div style={{
        position:'absolute', left:'50%', top:'46%',
        transform:`translate(-50%,-50%) translateY(${slide}px)`,
        opacity: interpolate([0,0.4],[0,1])(localTime),
        textAlign:'center', width:'100%', padding:'0 60px', direction:'rtl', fontFamily:'Heebo',
      }}>
        <div style={{fontSize: 140, fontWeight:900, letterSpacing:'-0.03em', lineHeight:1.02}}>
          <span style={{position:'relative', display:'inline-block'}}>
            הלקוח
            <span style={{
              position:'absolute', left: `${(1-crossT)*100}%`, right:0, top:'50%',
              height: 10, background: DANGER, transform:'translateY(-50%)',
              transition:'none',
            }}/>
          </span>
          <br/>
          <span style={{color: DANGER}}>הלך לאחר.</span>
        </div>
        <div style={{
          marginTop: 50, fontSize:38, color:'rgba(255,255,255,0.7)', fontWeight:500,
          opacity: interpolate([1.2, 1.7],[0,1])(localTime),
        }}>
          כי אף אחד לא ענה.
        </div>
      </div>
    </div>
  );
}

// -------------- Scene 4 : 11.4 – 14.8s  reviewPilot saves it --------------
function SceneRescue() {
  const { localTime, duration } = useSprite();
  // flash the screen white at t=0, then cream
  const flashOp = interpolate([0, 0.08, 0.4], [1, 1, 0], Easing.easeOutCubic)(localTime);
  const logoY = interpolate([0, 0.9], [60, 0], Easing.easeOutBack)(localTime);
  const logoOp = interpolate([0.1, 0.7], [0, 1])(localTime);

  // auto-reply card enters
  const cardT = Math.max(0, localTime - 1.2);
  const cardY = interpolate([0, 0.7], [120, 0], Easing.easeOutBack)(cardT);
  const cardOp = interpolate([0, 0.3], [0, 1])(cardT);

  // typewriter reply
  const typeT = Math.max(0, localTime - 1.8);
  const typedText = 'תודה מיה 🤍 שמרנו לך שולחן לשבת — מחכים לכן!';
  const visibleChars = Math.min(typedText.length, Math.floor(typeT * 22));
  const reply = typedText.slice(0, visibleChars);

  return (
    <div style={{position:'absolute', inset:0, background: CREAM}}>
      <Grid />
      {/* white flash */}
      <div style={{position:'absolute', inset:0, background:'#fff', opacity: flashOp}}/>

      {/* reviewPilot logotype entering from top */}
      <div style={{
        position:'absolute', top: 180, left: 0, right: 0, textAlign:'center',
        opacity: logoOp, transform:`translateY(${logoY - 60}px)`,
        direction:'ltr',
      }}>
        <div style={{
          display:'inline-flex', alignItems:'center', gap:18,
          padding:'14px 22px', background: INK, color:'#fff',
          borderRadius: 60,
          fontFamily:'Heebo', fontWeight:600, fontSize:36, letterSpacing:'-0.015em',
        }}>
          <span style={{
            width: 44, height:44, borderRadius:12, background:'#fff', color: INK,
            display:'grid', placeItems:'center', fontFamily:'Geist Mono', fontWeight:700, fontSize:22,
            position:'relative',
          }}>
            r
            <span style={{
              position:'absolute', right:-5, bottom:-5, width:16, height:16, borderRadius:'50%',
              background: GREEN, boxShadow:'0 0 0 3px #141311',
            }}/>
          </span>
          <span>review<span style={{opacity:0.7, fontWeight:400}}>Pilot</span></span>
        </div>
        <div style={{
          fontFamily:'Heebo', fontSize:30, color: MUTED, marginTop:18, direction:'rtl', fontWeight:500,
        }}>
          ענה לפניך.
        </div>
      </div>

      {/* Reply card */}
      <div style={{
        position:'absolute', left:60, right:60, top: 620,
        background:'#fff', border:'1px solid #eee9e0',
        borderRadius:32, padding:40,
        opacity: cardOp, transform:`translateY(${cardY}px)`,
        boxShadow:'0 40px 80px -30px rgba(0,0,0,0.25)',
        fontFamily:'Heebo', direction:'rtl',
      }}>
        <div style={{display:'flex', alignItems:'center', gap:14, color:MUTED, fontFamily:'Geist Mono', fontSize:20, textTransform:'uppercase', letterSpacing:'0.06em', paddingBottom:20, borderBottom:'1px dashed #eee9e0'}}>
          <span style={{width:14, height:14, borderRadius:'50%', background:GREEN}}/>
          <span>תגובה אוטומטית · 28 שניות</span>
        </div>
        <div style={{display:'flex', gap:20, paddingTop:24}}>
          <div style={{
            width:70, height:70, borderRadius:'50%', background: INK, color:'#fff',
            display:'grid', placeItems:'center', fontFamily:'Geist Mono', fontWeight:700, fontSize:24,
          }}>rP</div>
          <div style={{flex:1}}>
            <div style={{fontSize:24, fontWeight:700, color:INK}}>בית קפה ארבל</div>
            <div style={{
              fontSize:32, color:INK, lineHeight:1.45, marginTop:12, fontWeight:500,
              minHeight: 180,
            }}>
              {reply}
              <span style={{
                display:'inline-block', width:4, height:36, background: GREEN,
                verticalAlign:'-4px', marginInlineStart:4,
                opacity: (Math.floor(localTime*2)%2) ? 1 : 0,
              }}/>
            </div>
          </div>
        </div>
      </div>

      {/* Badge */}
      <div style={{
        position:'absolute', top:540, left:'50%', transform:'translateX(-50%)',
        fontFamily:'Geist Mono', fontSize:22, color: GREEN_DARK, fontWeight:600, letterSpacing:'0.06em',
        opacity: interpolate([0.8, 1.3],[0,1])(localTime),
      }}>
        ✓ SENT · 09:14:28
      </div>
    </div>
  );
}

// -------------- Scene 5 : 14.8 – 18s  CTA end card --------------
function SceneCTA() {
  const { localTime, duration } = useSprite();
  const scale = interpolate([0, 0.6], [0.94, 1], Easing.easeOutBack)(localTime);
  const op = interpolate([0, 0.4], [0, 1])(localTime);
  const pulse = 1 + Math.sin(localTime*3) * 0.02;

  return (
    <div style={{
      position:'absolute', inset:0,
      background:`linear-gradient(180deg, ${INK} 0%, oklch(0.22 0.02 250) 100%)`,
      color: CREAM,
      display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center',
      padding:'0 80px', textAlign:'center', fontFamily:'Heebo', direction:'rtl',
      opacity: op, transform:`scale(${scale})`,
    }}>
      {/* soft accent wash */}
      <div style={{
        position:'absolute', inset:0,
        background:`radial-gradient(45% 30% at 50% 30%, color-mix(in srgb, ${GREEN}, transparent 75%), transparent 70%)`,
      }}/>

      <div style={{
        fontFamily:'Geist Mono', fontSize:28, color: `color-mix(in srgb, ${GREEN}, ${CREAM} 30%)`,
        letterSpacing:'0.14em', textTransform:'uppercase', marginBottom:32, position:'relative', zIndex:1,
      }}>reviewPilot</div>

      <div style={{
        fontSize: 120, fontWeight:900, letterSpacing:'-0.025em', lineHeight:1.02, position:'relative', zIndex:1,
      }}>
        תגובה לכל ביקורת.
      </div>
      <div style={{
        fontSize: 120, fontWeight:900, letterSpacing:'-0.025em', lineHeight:1.02,
        color: GREEN, marginTop:6, position:'relative', zIndex:1,
      }}>
        תוך 30 שניות.
      </div>

      <div style={{
        fontSize:36, color:'rgba(246,244,239,0.75)', marginTop:48, maxWidth:820, fontWeight:500,
        position:'relative', zIndex:1,
      }}>
        Instagram + Google. בעברית, בטון שלכם — 14 ימים חינם.
      </div>

      <div style={{
        marginTop: 72, padding:'30px 56px', background: GREEN, color:'#fff',
        borderRadius:80, fontSize:44, fontWeight:700, letterSpacing:'-0.01em',
        transform:`scale(${pulse})`,
        boxShadow:`0 30px 60px -20px color-mix(in srgb, ${GREEN}, transparent 40%)`,
        position:'relative', zIndex:1,
      }}>
        התחילו עכשיו ←
      </div>

      <div style={{
        position:'absolute', bottom:80, fontFamily:'Geist Mono', fontSize:20,
        color:'rgba(246,244,239,0.5)', letterSpacing:'0.08em',
      }}>
        REVIEWPILOT.IO
      </div>
    </div>
  );
}

// -------- helpers --------
function Grid({ dark }) {
  const stroke = dark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';
  return (
    <div style={{
      position:'absolute', inset:0,
      backgroundImage:`linear-gradient(${stroke} 1px, transparent 1px), linear-gradient(90deg, ${stroke} 1px, transparent 1px)`,
      backgroundSize:'80px 80px',
      maskImage:'radial-gradient(70% 65% at 50% 45%, black, transparent 90%)',
    }}/>
  );
}

// Progress bar across top — TikTok-style
function TopBar() {
  const t = useTime();
  const pct = Math.min(1, t / 18) * 100;
  return (
    <div style={{position:'absolute', left:20, right:20, top:20, height:4, background:'rgba(255,255,255,0.25)', borderRadius:2, zIndex:50}}>
      <div style={{height:'100%', width:`${pct}%`, background:'#fff', borderRadius:2}}/>
    </div>
  );
}

function Ad01() {
  return (
    <Stage width={W} height={H} duration={18} background="#0a0a0a" persistKey="rp-ad-01">
      <Sprite start={0}     end={4.2}>  <SceneReview /></Sprite>
      <Sprite start={4.2}   end={9}>    <SceneTicking /></Sprite>
      <Sprite start={9}     end={11.4}> <SceneLost /></Sprite>
      <Sprite start={11.4}  end={14.8}> <SceneRescue /></Sprite>
      <Sprite start={14.8}  end={18}>   <SceneCTA /></Sprite>
      <TopBar />
    </Stage>
  );
}

window.Ad01 = Ad01;
