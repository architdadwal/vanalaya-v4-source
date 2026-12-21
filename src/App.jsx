import {useEffect,useState,useRef} from 'react'
const files = import.meta.glob('./img/*',{eager:true,import:'default'})
const img = n => files[`./img/${n}.${n==='logo'?'png':'jpg'}`]

// Add the booking number with country code, digits only, e.g. 919812345678
const WHATSAPP = ''
const MSG = encodeURIComponent('Hello Vanalaya Retreat, I would like to book a stay.\nDates:\nGuests:')
const WA = `https://wa.me/${WHATSAPP}?text=${MSG}`

const Book = ({children='Book on WhatsApp',cls=''}) => (
  <a className={`btn ${cls}`} href={WA} target="_blank" rel="noreferrer">
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 21l1.6-4.700A9 9 0 1 1 8 19.600Z"/><path d="M9 8c0 4 3 7 7 7l1-2-3-1-1 1c-1.5-.5-2.500-1.500-3-3l1-1-1-3Z"/></svg>{children}</a>)

const Words = ({text}) => text.split(' ').map((w,i)=><span className="w" key={i}><span style={{'--i':i}}>{w}&nbsp;</span></span>)

const ROOMS = [
  ['suite','The balcony room','Pine from floor to ceiling, a sitting corner for two and a door that opens to the valley. Keep the curtains back and let the evening come in.'],
  ['balcony','The hillside room','A wide window on one side, a balcony on the other. Wake to the slope outside and ridge after ridge of forest.'],
  ['stone','The stone room','Old-style stone and mud walls, timber beams and soft lamps. Snug, hushed and made for long nights.'],
]
const GALLERY = {
  Rooms:['suite','balcony','stone','bedroom','sitting','window'],
  Inside:['atrium','dining1','dining','meal'],
  Outside:['peaks','house','exterior','dusk','snow'],
}
const ALT = {suite:'Room with balcony door',balcony:'Bed facing the hills',stone:'Stone-walled bedroom',bedroom:'Wooden bedroom',sitting:'Sitting corner',window:'Window to the forest',atrium:'Timber atrium with skylight',dining1:'Dining hall at sunset',dining:'Dining hall with woven lamps',meal:'Meal by the window',peaks:'Snow peaks beyond forested ridges',house:'The cottage in evening sun',exterior:'Stone and timber front',dusk:'Gable window at dusk',snow:'Snow on the forest ridge'}

const SLIDES = [
  ['peaks','Snow-covered Himalayan peaks above forested ridges','50% 60%'],
  ['hero-house','The cottage on the hillside in evening sun','60% 55%'],
  ['hero-front','Stone and timber front of the cottage','50% 45%'],
  ['hero-snow','Snow-covered forest ridge in mist','50% 65%'],
]

function Carousel(){
  const [n,setN]=useState(0)
  useEffect(()=>{
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t=setTimeout(()=>setN((n+1)%SLIDES.length),3500)
    return ()=>clearTimeout(t)
  },[n])
  return <>
    <div className="slides">{SLIDES.map(([s,alt,pos],i)=><img key={s} className={i===n?'on':''} src={img(s)} alt={alt} aria-hidden={i!==n} style={{objectPosition:pos}}/>)}</div>
    <div className="dots">{SLIDES.map(([s],i)=><button key={s} aria-label={`Show photo ${i+1}`} aria-current={i===n} onClick={()=>setN(i)}/>)}</div>
  </>
}

export default function App(){
  const [menu,setMenu]=useState(false), [tab,setTab]=useState('All'), [at,setAt]=useState(null), touch=useRef(0)
  const shots = tab==='All' ? Object.values(GALLERY).flat() : GALLERY[tab]
  const step = d => setAt(i=>(i+d+shots.length)%shots.length)
  useEffect(()=>{
    const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&(e.target.classList.add('in'),io.unobserve(e.target))),{threshold:.12})
    document.querySelectorAll('.rv:not(.in)').forEach(el=>io.observe(el))
    return ()=>io.disconnect()
  },[tab])
  useEffect(()=>{
    const scroll=()=>document.documentElement.style.setProperty('--y',Math.min(scrollY,900))
    const key=e=>{if(at===null)return; if(e.key==='Escape')setAt(null); if(e.key==='ArrowRight')step(1); if(e.key==='ArrowLeft')step(-1)}
    addEventListener('scroll',scroll,{passive:true}); addEventListener('keydown',key)
    return ()=>{removeEventListener('scroll',scroll); removeEventListener('keydown',key)}
  })
  return <>
    <header>
      <a href="#top" className="brand"><i><img src={img('logo')} alt=""/></i>Vanalaya</a>
      <button className="burger" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?'Close':'Menu'}</button>
      <nav className={menu?'open':''} onClick={()=>setMenu(false)}>
        <a href="#story">Our story</a><a href="#rooms">Rooms</a><a href="#gallery">Gallery</a><a href="#reach">Getting here</a><Book>Book</Book>
      </nav>
    </header>

    <section className="hero" id="top">
      <Carousel/>
      <div className="copy">
        <h1><Words text="Where the mountains slow you down"/></h1>
        <p>A stone, wood and mud cottage at 9,000 ft in offbeat Deorighat, near Kharapathar.</p>
        <Book/>
      </div>
    </section>

    <div className="ticker" aria-hidden="true"><div>{[0,1].map(i=><span key={i}>Mountain views from your room. Golden sunsets. Deodar air. Winter snow. Quiet mornings. </span>)}</div></div>

    <section id="story" className="wrap split">
      <div className="rv"><h2>The quieter side of Himachal</h2>
        <p className="lead">Vanalaya Retreat is a rustic stone, wood and mud cottage in the offbeat Deorighat near Kharapathar. Set at 9,000 ft, it offers mountain views and beautiful sunsets from your room.</p>
        <p>A place to slow down. Read by the window, watch the light move across the ridges, and let the day end without a plan.</p></div>
      <img className="rv arch" src={img('atrium')} alt={ALT.atrium}/>
    </section>

    <section id="rooms" className="dark"><div className="wrap">
      <h2 className="rv">Rooms that hold the warmth</h2>
      {ROOMS.map(([n,t,d])=><article className="room" key={n}>
        <div className="frame rv"><img src={img(n)} alt={ALT[n]} loading="lazy"/></div>
        <div className="rv"><h3>{t}</h3><p>{d}</p><Book cls="ghost">Ask about this room</Book></div>
      </article>)}
    </div></section>

    <section className="wrap split">
      <img className="rv" src={img('dining1')} alt={ALT.dining1} loading="lazy"/>
      <div className="rv"><h2>Tables that face the sunset</h2>
        <p>Woven lamps, timber counters and tall windows. Come for a warm plate, stay as the walls turn amber.</p></div>
    </section>

    <section className="peaks"><img src={img('house')} alt={ALT.house} loading="lazy"/>
      <div className="rv"><h2>Come for the view. Stay for the silence.</h2></div></section>

    <section id="gallery" className="wrap">
      <h2 className="rv">A look around</h2>
      <div className="tabs">{['All',...Object.keys(GALLERY)].map(t=><button key={t} aria-pressed={tab===t} onClick={()=>setTab(t)}>{t}</button>)}</div>
      <div className="masonry">{shots.map((n,i)=><button className="rv" key={tab+n} onClick={()=>setAt(i)}><img src={img(n)} alt={ALT[n]} loading="lazy"/></button>)}</div>
    </section>

    <section id="reach" className="dark"><div className="wrap">
      <h2 className="rv">Getting here</h2>
      <div className="facts">
        {[['From Shimla','About 75–80 km by road, usually 2 to 3 hours.'],['Nearby walk','Giri Ganga temple, in the forest about 7 km above Kharapathar.'],['In winter','Snow can slow or close hill roads. Message us before you set out.']].map(([t,d])=><div className="rv" key={t}><h3>{t}</h3><p>{d}</p></div>)}
      </div>
      <a className="btn ghost" href="https://www.google.com/maps/search/?api=1&query=Deorighat+Kharapathar+Himachal" target="_blank" rel="noreferrer">Open in Maps</a>
    </div></section>

    <section className="wrap cta rv"><h2>Your window on the hills is waiting</h2><p>Send us your dates and number of guests.</p><Book/></section>
    <footer><i><img src={img('logo')} alt=""/></i><p>Vanalaya Retreat, Deorighat near Kharapathar, Himachal Pradesh</p><a href="https://www.instagram.com/vanalayaretreat/" target="_blank" rel="noreferrer">Instagram</a></footer>
    <Book cls="float"><span>Book</span></Book>

    {at!==null && <div className="box" role="dialog" aria-modal="true"
      onTouchStart={e=>touch.current=e.touches[0].clientX}
      onTouchEnd={e=>{const d=e.changedTouches[0].clientX-touch.current; if(Math.abs(d)>50)step(d<0?1:-1)}}>
      <img key={shots[at]} src={img(shots[at])} alt={ALT[shots[at]]}/>
      <p>{ALT[shots[at]]}</p>
      <div><button onClick={()=>step(-1)}>Previous</button><button autoFocus onClick={()=>setAt(null)}>Close</button><button onClick={()=>step(1)}>Next</button></div>
    </div>}
  </>
}
