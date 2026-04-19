// Ad 02 — "יום של בעלת עסק" / Day in the life
// Duration: 20s. Warmer, relatable POV: a salon owner is swamped; notifications
// pile up; reviewPilot quietly replies in the background; she ends the day with
// a higher rating and a new customer.

const W = 1080;
const H = 1920;
const GREEN = 'oklch(0.62 0.15 155)';
const GREEN_DARK = 'oklch(0.45 0.12 155)';
const INK = 'oklch(0.18 0.012 250)';
const CREAM = 'oklch(0.985 0.004 90)';
const PEACH = 'oklch(0.88 0.06 55)';
const MUTED = 'oklch(0.5 0.01 250)';
const LINE = 'oklch(0.92 0.006 250)';

// -------------- Scene 1 : 0 – 3.8s  the salon, a busy morning --------------
function SceneSalon() {
  const { localTime, duration } = useSprite();
  const op = interpolate([0, 0.35, 0.85, 1], [0, 1, 1, 1])(localTime/duration);
  const subOp = interpolate([0.4, 1.1], [0, 1])(localTime);

  // bouncing notification bubbles
  const notifs = [
    { at: 0.6, x: 140,  y: 360,  text: 'DM חדש', plat: 'IG' },
    { at: 1.2, x: 720,  y: 240,  text: '★★★★★', plat: 'GG' },
    { at: 1.8, x: 180,  y: 900,  text: 'ביקורת חדשה', plat: 'GG' },
    { at: 2.4, x: 700,  y: 820,  text: 'תגיות חדשות', plat: 'IG' },
  ];

  return (
    <div style={{position:'absolute', inset:0, background: PEACH, overflow:'hidden'}}>
      {/* Salon "placeholder" — tasteful striped panel with label */}
      <div style={{
        position:'absolute', inset: '8% 10%',
        background:`
          repeating-linear-gradient(135deg,
            oklch(0.82 0.05 55) 0 18px,
            oklch(0.78 0.06 50) 18px 36px)`,
        borderRadius: 40,
        border:'1px solid rgba(0,0,0,0.08)',
        boxShadow:'0 60px 120px -40px rgba(0,0,0,0.25)',
      }}>
        <div style={{
          position:'absolute', left:'50%', top:'50%', transform:'translate(-50%,-50%)',
          fontFamily:'Geist Mono', fontSize:28, color:'rgba(0,0,0,0.45)',
          letterSpacing:'0.14em', textTransform:'uppercase', textAlign:'center',
        }}>
          [ תמונה: מספרה שוקקת<br/>בעלת העסק בעבודה ]
        </div>
      </div>

      {/* POV caption bar */}
      <div style={{
        position:'absolute', top: 80, left: 60, right: 60,
        opacity: op, direction:'rtl', textAlign:'right',
      }}>
        <div style={{
          display:'inline-flex', alignItems:'center', gap:14,
          padding:'10px 18px', background:'rgba(0,0,0,0.78)', borderRadius: 60,
          fontFamily:'Geist Mono', fontSize:22, color:'#fff', letterSpacing:'0.12em', textTransform:'uppercase',
        }}>
          <span style={{width:14,height:14,borderRadius:'50%', background:'#ef4d4d'}}/>
          POV · יום שלישי, 14:20
        </div>
      </div>

      <div style={{
        position:'absolute', left:60, right:60, bottom:180,
        fontFamily:'Heebo', fontWeight:800, fontSize: 96, color: INK,
        letterSpacing:'-0.02em', lineHeight:1.05, direction:'rtl',
        opacity: op,
      }}>
        את מנהלת
        <br/>
        עסק לבד.
      </div>
      <div style={{
        position:'absolute', left:60, right:60, bottom:100,
        fontFamily:'Heebo', fontWeight:500, fontSize: 42, color: INK,
        direction:'rtl', opacity: subOp,
      }}>
        ואז זה מתחיל…
      </div>

      {/* Floating notif bubbles */}
      {notifs.map((n, i) => {
        const t = Math.max(0, localTime - n.at);
        const inScale = interpolate([0, 0.4], [0.4, 1], Easing.easeOutBack)(t);
        const bob = Math.sin((localTime + i) * 2) * 6;
        const opN = interpolate([0, 0.25], [0, 1])(t);
        return (
          <div key={i} style={{
            position:'absolute', left: n.x, top: n.y + bob,
            transform: `scale(${inScale}) rotate(${i%2?-3:3}deg)`,
            opacity: opN,
            background:'#fff', border:'1px solid rgba(0,0,0,0.05)',
            borderRadius: 22, padding:'14px 18px',
            boxShadow:'0 20px 40px -16px rgba(0,0,0,0.2)',
            display:'flex', alignItems:'center', gap:12,
            fontFamily:'Heebo', direction:'rtl',
          }}>
            <div style={{
              width:36, height:36, borderRadius:10,
              background: n.plat==='IG' ? 'linear-gradient(135deg,#f09433,#dc2743,#bc1888)' : '#fff',
              border: n.plat==='GG' ? `1px solid ${LINE}` : 'none',
              color: n.plat==='GG' ? '#4285F4' : '#fff',
              display:'grid', placeItems:'center', fontWeight:800, fontSize:16, fontFamily:'Geist Mono',
            }}>{n.plat==='GG'?'G':'IG'}</div>
            <span style={{fontSize:22, fontWeight:600, color:INK}}>{n.text}</span>
          </div>
        );
      })}
    </div>
  );
}

// -------------- Scene 2 : 3.8 – 8s  overwhelm montage --------------
function SceneOverwhelm() {
  const { localTime, duration } = useSprite();
  const pulse = 1 + Math.sin(localTime*6)*0.015;
  const countText = Math.min(47, Math.floor(localTime*13));

  return (
    <div style={{position:'absolute', inset:0, background: CREAM}}>
      <GridCream />
      {/* phone mockup */}
      <div style={{
        position:'absolute', left:'50%', top:'50%', transform:`translate(-50%,-50%) scale(${pulse})`,
        width: 720, height: 1460,
        background:'#fff', border:'1px solid #eee9e0',
        borderRadius: 72, padding: 32,
        boxShadow:'0 60px 120px -40px rgba(0,0,0,0.25), 0 0 0 10px rgba(0,0,0,0.9) inset, 0 0 0 8px #fff inset',
        overflow:'hidden',
      }}>
        {/* status */}
        <div style={{
          display:'flex', justifyContent:'space-between',
          fontFamily:'Geist Mono', fontSize:20, color: INK, fontWeight:600,
          padding:'6px 24px 18px',
        }}>
          <span>14:47</span>
          <span>●●●● 5G ▮</span>
        </div>

        {/* List of review rows */}
        <div style={{display:'grid', gap:16, padding:'0 10px'}}>
          {[
            { name:'maya.cohen', plat:'IG', rating:5, t:'1h', text:'החוויה הכי טובה, מחכה לתגובה שלך 🤍' },
            { name:'David Levi', plat:'GG', rating:4, t:'2h', text:'שירות מעולה, ממליץ.' },
            { name:'נעמה ר.', plat:'GG', rating:5, t:'3h', text:'הכי מקצועיות! ★★★★★' },
            { name:'shir_rf', plat:'IG', rating:4, t:'4h', text:'תודה על השירות המהיר' },
            { name:'Tal Ben-Ari', plat:'GG', rating:3, t:'5h', text:'ציפיתי ליותר…' },
            { name:'@yoel.k', plat:'IG', rating:5, t:'6h', text:'מחכה לשיחה' },
          ].map((r, i) => {
            const hi = interpolate([0, 0.6], [0, 1], Easing.easeOutCubic)(Math.max(0, localTime - 0.3 - i*0.15));
            return (
              <div key={i} style={{
                display:'flex', gap:16, alignItems:'flex-start',
                padding:'18px 18px', borderRadius:18,
                background: `color-mix(in srgb, ${CREAM}, transparent ${100 - hi*100}%)`,
                border:`1px solid color-mix(in srgb, ${LINE}, transparent ${100 - hi*100}%)`,
                opacity: hi,
                direction:'rtl',
              }}>
                <div style={{
                  width:52, height:52, borderRadius:14,
                  background: r.plat==='IG' ? 'linear-gradient(135deg,#f09433,#dc2743,#bc1888)' : '#fff',
                  border: r.plat==='GG' ? `1px solid ${LINE}` : 'none',
                  color: r.plat==='GG' ? '#4285F4' : '#fff',
                  display:'grid', placeItems:'center', fontWeight:800, fontSize:18, fontFamily:'Geist Mono',
                }}>{r.plat==='GG'?'G':'IG'}</div>
                <div style={{flex:1, fontFamily:'Heebo'}}>
                  <div style={{display:'flex', justifyContent:'space-between'}}>
                    <div style={{fontSize:24, fontWeight:700, color:INK}}>{r.name}</div>
                    <div style={{fontSize:18, color:MUTED, fontFamily:'Geist Mono'}}>{r.t}</div>
                  </div>
                  <div style={{fontSize:22, color:'oklch(0.72 0.17 70)', letterSpacing:'1.5px', marginTop:4}}>
                    {'★'.repeat(r.rating)}{'☆'.repeat(5-r.rating)}
                  </div>
                  <div style={{fontSize:22, color:INK, marginTop:8, fontWeight:500, opacity:0.88}}>{r.text}</div>
                </div>
                <div style={{
                  width:14, height:14, borderRadius:'50%', background:'oklch(0.62 0.21 25)',
                  marginTop:14, flexShrink:0,
                }}/>
              </div>
            );
          })}
        </div>
      </div>

      {/* Counter badge */}
      <div style={{
        position:'absolute', left:'50%', top: 180, transform:'translateX(-50%)',
        background: INK, color:'#fff', borderRadius: 60, padding:'18px 34px',
        display:'flex', alignItems:'center', gap:14,
        boxShadow:'0 20px 40px -16px rgba(0,0,0,0.35)',
      }}>
        <div style={{fontFamily:'Geist Mono', fontSize:54, fontWeight:700, fontVariantNumeric:'tabular-nums'}}>
          {countText}
        </div>
        <div style={{fontFamily:'Heebo', fontSize:22, color:'rgba(255,255,255,0.75)', direction:'rtl', fontWeight:500, lineHeight:1.2}}>
          ביקורות<br/>ממתינות
        </div>
      </div>
    </div>
  );
}

// -------------- Scene 3 : 8 – 10s  "ואז…" reveal --------------
function SceneReveal() {
  const { localTime, duration } = useSprite();
  const slide = interpolate([0, 0.8], [100, 0], Easing.easeOutBack)(localTime);
  const op = interpolate([0, 0.4],[0,1])(localTime);
  return (
    <div style={{
      position:'absolute', inset:0, background: INK, color: CREAM,
      display:'flex', justifyContent:'center', alignItems:'center',
      fontFamily:'Heebo', direction:'rtl', textAlign:'center',
    }}>
      <div style={{
        position:'absolute', inset:0,
        background:`radial-gradient(50% 40% at 50% 50%, color-mix(in srgb, ${GREEN}, transparent 72%), transparent 70%)`,
      }}/>
      <div style={{
        transform:`translateY(${slide}px)`, opacity: op, padding:'0 60px', position:'relative', zIndex:1,
      }}>
        <div style={{
          fontFamily:'Geist Mono', fontSize:28, letterSpacing:'0.15em',
          color:`color-mix(in srgb, ${GREEN}, ${CREAM} 30%)`, textTransform:'uppercase', marginBottom:28,
        }}>
          reviewPilot
        </div>
        <div style={{fontSize: 160, fontWeight:900, letterSpacing:'-0.03em', lineHeight:1}}>
          עונה<br/>בשבילך.
        </div>
      </div>
    </div>
  );
}

// -------------- Scene 4 : 10 – 15s  replies stream out --------------
function SceneAutoReply() {
  const { localTime, duration } = useSprite();
  const replies = [
    { name:'maya.cohen', text:'תודה מיה 🤍 שמרנו לך תור ליום חמישי 19:00', at: 0.3, plat:'IG' },
    { name:'David Levi', text:'תודה על המשוב דוד! נשמח לראות אותך שוב', at: 1.4, plat:'GG' },
    { name:'נעמה ר.',   text:'את גורמת לנו לחייך — נעים לארח אותך 🧡', at: 2.4, plat:'GG' },
    { name:'shir_rf',   text:'תודה שיר! מחכים לביקור הבא 💫', at: 3.4, plat:'IG' },
  ];
  return (
    <div style={{position:'absolute', inset:0, background: CREAM, overflow:'hidden'}}>
      <GridCream />
      {/* Stream container */}
      <div style={{
        position:'absolute', top: 160, left:60, right:60, display:'grid', gap:24,
      }}>
        {replies.map((r, i) => {
          const t = Math.max(0, localTime - r.at);
          const y = interpolate([0, 0.6], [80, 0], Easing.easeOutBack)(t);
          const op = interpolate([0, 0.3],[0,1])(t);
          // typewriter inside
          const chars = Math.floor(Math.max(0, t - 0.4) * 26);
          const visible = r.text.slice(0, Math.min(chars, r.text.length));
          return (
            <div key={i} style={{
              background:'#fff', border:'1px solid #eee9e0', borderRadius: 28,
              padding: 26,
              boxShadow:'0 20px 40px -20px rgba(0,0,0,0.18)',
              transform:`translateY(${y}px)`, opacity: op,
              fontFamily:'Heebo', direction:'rtl',
            }}>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:14, color:MUTED, fontFamily:'Geist Mono', fontSize:18}}>
                <span style={{display:'flex', alignItems:'center', gap:10}}>
                  <span style={{
                    width:32, height:32, borderRadius:8,
                    background: r.plat==='IG' ? 'linear-gradient(135deg,#f09433,#dc2743,#bc1888)' : '#fff',
                    border: r.plat==='GG' ? `1px solid ${LINE}` : 'none',
                    color: r.plat==='GG' ? '#4285F4' : '#fff',
                    display:'grid', placeItems:'center', fontWeight:800, fontSize:14, fontFamily:'Geist Mono',
                  }}>{r.plat==='GG'?'G':'IG'}</span>
                  <span>{r.name}</span>
                </span>
                <span style={{
                  display:'inline-flex', alignItems:'center', gap:8,
                  color: GREEN_DARK, background: `color-mix(in srgb, ${GREEN}, white 75%)`,
                  padding:'4px 12px', borderRadius:999, fontWeight:600, fontSize:16, letterSpacing:'0.06em',
                }}>
                  <span style={{width:8, height:8, borderRadius:'50%', background: GREEN}}/>
                  אוטומטי
                </span>
              </div>
              <div style={{fontSize:28, color:INK, lineHeight:1.4, fontWeight:500, minHeight:80}}>
                {visible}
                {chars < r.text.length && t > 0.4 && (
                  <span style={{
                    display:'inline-block', width:3, height:28, background: GREEN,
                    verticalAlign:'-3px', marginInlineStart:3,
                    opacity: (Math.floor(localTime*3)%2) ? 1 : 0,
                  }}/>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Top label */}
      <div style={{
        position:'absolute', top: 60, left: 60,
        display:'inline-flex', alignItems:'center', gap:12,
        padding:'10px 18px', background: INK, color:'#fff', borderRadius:60,
        fontFamily:'Geist Mono', fontSize:22, letterSpacing:'0.1em', textTransform:'uppercase',
      }}>
        <span style={{width:12, height:12, borderRadius:'50%', background: GREEN, boxShadow:`0 0 0 8px color-mix(in srgb, ${GREEN}, transparent 75%)`}}/>
        LIVE · reviewPilot
      </div>
    </div>
  );
}

// -------------- Scene 5 : 15 – 17.5s  results --------------
function SceneResults() {
  const { localTime, duration } = useSprite();
  const op = interpolate([0, 0.4],[0,1])(localTime);
  // counter 4.3 → 4.8
  const rating = interpolate([0, 1.2], [4.3, 4.8], Easing.easeOutCubic)(localTime).toFixed(1);
  // bookings 3 → 11
  const bookings = Math.floor(interpolate([0.3, 1.6], [3, 11], Easing.easeOutCubic)(localTime));

  return (
    <div style={{position:'absolute', inset:0, background: CREAM, fontFamily:'Heebo', direction:'rtl', overflow:'hidden'}}>
      <GridCream />
      <div style={{
        position:'absolute', top:140, left:60, right:60,
        opacity: op, textAlign:'right',
      }}>
        <div style={{
          fontFamily:'Geist Mono', fontSize:24, color: GREEN_DARK, textTransform:'uppercase', letterSpacing:'0.12em',
          display:'inline-flex', alignItems:'center', gap:10,
        }}>
          <span style={{width:24, height:1, background: GREEN}}/>
          אחרי שבוע
        </div>
        <div style={{fontSize:90, fontWeight:900, color:INK, letterSpacing:'-0.02em', lineHeight:1.05, marginTop:12}}>
          שקט בראש.<br/>
          <span style={{color: GREEN_DARK}}>יותר לקוחות.</span>
        </div>
      </div>

      <div style={{
        position:'absolute', left:60, right:60, top: 780,
        display:'grid', gridTemplateColumns:'1fr 1fr', gap:24,
        opacity: op,
      }}>
        <StatCard label="דירוג ממוצע" value={`★ ${rating}`} delta="+0.5" />
        <StatCard label="תורים חדשים" value={bookings} delta="+8" />
      </div>

      {/* Customer quote card */}
      <div style={{
        position:'absolute', left:60, right:60, bottom: 120,
        background: INK, color: CREAM, borderRadius:32, padding:36,
        fontFamily:'Heebo', direction:'rtl',
        opacity: interpolate([0.8, 1.4],[0,1])(localTime),
        boxShadow:'0 30px 60px -20px rgba(0,0,0,0.3)',
      }}>
        <div style={{fontFamily:'Geist Mono', fontSize:18, color:'rgba(255,255,255,0.5)', letterSpacing:'0.1em', textTransform:'uppercase'}}>
          לקוחה חדשה · לפני רגע
        </div>
        <div style={{fontSize:30, marginTop:14, fontWeight:500, lineHeight:1.4}}>
          "ראיתי שאתן עונות לכולם מהר — קבעתי אליכן תור 💅"
        </div>
      </div>
    </div>
  );
}
function StatCard({ label, value, delta }) {
  return (
    <div style={{
      background:'#fff', border:'1px solid #eee9e0', borderRadius:24, padding:28,
    }}>
      <div style={{fontFamily:'Geist Mono', fontSize:18, color: MUTED, textTransform:'uppercase', letterSpacing:'0.08em'}}>
        {label}
      </div>
      <div style={{fontSize:88, fontWeight:800, color: INK, letterSpacing:'-0.03em', lineHeight:1, marginTop:10, fontVariantNumeric:'tabular-nums'}}>
        {value}
      </div>
      <div style={{fontFamily:'Geist Mono', fontSize:22, color: GREEN_DARK, marginTop:8, fontWeight:600}}>
        {delta} השבוע
      </div>
    </div>
  );
}

// -------------- Scene 6 : 17.5 – 20s  CTA --------------
function SceneCTA() {
  const { localTime, duration } = useSprite();
  const op = interpolate([0, 0.4],[0,1])(localTime);
  const scale = interpolate([0, 0.6],[0.94, 1], Easing.easeOutBack)(localTime);
  const pulse = 1 + Math.sin(localTime*3)*0.02;

  return (
    <div style={{
      position:'absolute', inset:0,
      background:`linear-gradient(180deg, ${CREAM} 0%, oklch(0.95 0.02 90) 100%)`,
      fontFamily:'Heebo', direction:'rtl',
      display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center',
      padding:'0 80px', textAlign:'center',
      opacity: op, transform:`scale(${scale})`,
    }}>
      <div style={{
        position:'absolute', inset:0,
        background:`radial-gradient(50% 30% at 50% 40%, color-mix(in srgb, ${GREEN}, transparent 82%), transparent 70%)`,
      }}/>

      {/* Logotype */}
      <div style={{
        display:'inline-flex', alignItems:'center', gap:18,
        padding:'14px 22px', background: INK, color:'#fff',
        borderRadius: 60, fontWeight:600, fontSize:42, letterSpacing:'-0.015em',
        position:'relative', zIndex:1, marginBottom:48,
      }}>
        <span style={{
          width:48, height:48, borderRadius:14, background:'#fff', color: INK,
          display:'grid', placeItems:'center', fontFamily:'Geist Mono', fontWeight:700, fontSize:24,
          position:'relative',
        }}>
          r
          <span style={{
            position:'absolute', right:-5, bottom:-5, width:18, height:18, borderRadius:'50%',
            background: GREEN, boxShadow:'0 0 0 3px #141311',
          }}/>
        </span>
        <span>review<span style={{opacity:0.7, fontWeight:400}}>Pilot</span></span>
      </div>

      <div style={{
        fontSize: 108, fontWeight:900, letterSpacing:'-0.025em', color: INK, lineHeight:1.02,
        position:'relative', zIndex:1,
      }}>
        הלקוחות שלך
      </div>
      <div style={{
        fontSize: 108, fontWeight:900, letterSpacing:'-0.025em', color: GREEN_DARK, lineHeight:1.02,
        marginTop:6, position:'relative', zIndex:1,
      }}>
        לא יחכו שוב.
      </div>

      <div style={{
        fontSize:34, color: MUTED, marginTop:48, maxWidth:820, fontWeight:500,
        position:'relative', zIndex:1,
      }}>
        14 ימי ניסיון חינם · ללא כרטיס אשראי
      </div>

      <div style={{
        marginTop: 64, padding:'30px 56px', background: INK, color:'#fff',
        borderRadius:80, fontSize:46, fontWeight:700, letterSpacing:'-0.01em',
        transform:`scale(${pulse})`,
        boxShadow:'0 30px 60px -20px rgba(0,0,0,0.35)',
        position:'relative', zIndex:1,
      }}>
        התחילו עכשיו ←
      </div>

      <div style={{
        position:'absolute', bottom:80, fontFamily:'Geist Mono', fontSize:22,
        color: MUTED, letterSpacing:'0.08em',
      }}>
        REVIEWPILOT.IO
      </div>
    </div>
  );
}

function GridCream() {
  return (
    <div style={{
      position:'absolute', inset:0,
      backgroundImage:'linear-gradient(rgba(0,0,0,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.045) 1px, transparent 1px)',
      backgroundSize:'80px 80px',
      maskImage:'radial-gradient(70% 70% at 50% 50%, black, transparent 90%)',
    }}/>
  );
}

function TopBar() {
  const t = useTime();
  const pct = Math.min(1, t / 20) * 100;
  return (
    <div style={{position:'absolute', left:20, right:20, top:20, height:4, background:'rgba(0,0,0,0.15)', borderRadius:2, zIndex:50}}>
      <div style={{height:'100%', width:`${pct}%`, background: INK, borderRadius:2}}/>
    </div>
  );
}

function Ad02() {
  return (
    <Stage width={W} height={H} duration={20} background="#0a0a0a" persistKey="rp-ad-02">
      <Sprite start={0}    end={3.8}>  <SceneSalon /></Sprite>
      <Sprite start={3.8}  end={8}>    <SceneOverwhelm /></Sprite>
      <Sprite start={8}    end={10}>   <SceneReveal /></Sprite>
      <Sprite start={10}   end={15}>   <SceneAutoReply /></Sprite>
      <Sprite start={15}   end={17.5}> <SceneResults /></Sprite>
      <Sprite start={17.5} end={20}>   <SceneCTA /></Sprite>
      <TopBar />
    </Stage>
  );
}

window.Ad02 = Ad02;
