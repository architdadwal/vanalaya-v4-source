import {useEffect,useState,useRef} from 'react'

const files = import.meta.glob('./img/*',{eager:true,import:'default'})
const img = n => files[`./img/${n}.${n==='logo'?'png':'jpg'}`]

// Add the booking number with country code, digits only, e.g. 919812345678
const WHATSAPP = ''
const MSG = encodeURIComponent('Hello Vanalaya Retreat, I would like to book a stay.\nDates:\nGuests:')
const WA = `https://wa.me/${WHATSAPP}?text=${MSG}`

const Arrow = () => <span className="arrow" aria-hidden="true">↗</span>
const Book = ({children='Enquire about a stay',cls=''}) => (
  <a className={`btn ${cls}`} href={WA} target="_blank" rel="noreferrer">{children}<Arrow/></a>
)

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
  ['balcony','A quiet room looking out to the mountain forest','55% 50%'],
  ['stone','A warm stone-and-timber room at Vanalaya','50% 50%'],
  ['suite','A sunlit room opening to the valley','55% 50%'],
]

function Carousel(){
  const [n,setN]=useState(0)
  useEffect(()=>{
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t=setTimeout(()=>setN((n+1)%SLIDES.length),5000)
    return ()=>clearTimeout(t)
  },[n])
  return <>
    <div className="slides">{SLIDES.map(([s,alt,pos],i)=><img key={s} className={i===n?'on':''} src={img(s)} alt={alt} aria-hidden={i!==n} style={{objectPosition:pos}}/>)}</div>
    <div className="hero-shade"/>
    <div className="slide-controls" role="group" aria-label="Hero image controls">
      {SLIDES.map(([s],i)=><button key={s} aria-label={`Show image ${i+1}`} aria-current={i===n} onClick={()=>setN(i)}/>)}
    </div>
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
    const key=e=>{if(at===null)return; if(e.key==='Escape')setAt(null); if(e.key==='ArrowRight')step(1); if(e.key==='ArrowLeft')step(-1)}
    addEventListener('keydown',key)
    return ()=>removeEventListener('keydown',key)
  })
  return <>
    <div className="topline"><span>DEORIGHAT · HIMACHAL PRADESH</span><a href="#reach">Plan your mountain escape <Arrow/></a></div>
    <header>
      <a href="#top" className="brand"><i><img src={img('logo')} alt=""/></i><span>Vanalaya<small>MOUNTAIN RETREAT</small></span></a>
      <button className="burger" aria-expanded={menu} aria-label="Toggle menu" onClick={()=>setMenu(!menu)}>{menu?'Close':'Menu'}</button>
      <nav className={menu?'open':''} onClick={()=>setMenu(false)}>
        <a href="#story">Our story</a><a href="#rooms">The rooms</a><a href="#experiences">Experiences</a><a href="#gallery">Gallery</a><a href="#reach">Find us</a><Book cls="nav-book">Enquire</Book>
      </nav>
    </header>

    <main>
      <section className="hero" id="top" aria-label="Vanalaya mountain retreat">
        <Carousel/>
        <div className="hero-copy">
          <div className="eyebrow light"><span/> A SLOWER KIND OF GETAWAY <span/></div>
          <h1>Find your quiet<br/>in the <em>mountains.</em></h1>
          <p>A stone, wood and mud cottage at 9,000 ft, tucked away in Deorighat near Kharapathar.</p>
          <div className="hero-actions"><a className="btn" href="#rooms">Explore the rooms <Arrow/></a><a className="text-link" href="#story">Discover Vanalaya <Arrow/></a></div>
        </div>
        <div className="hero-place"><span>9,000 FT</span><span>DEORIGHAT · HIMACHAL</span></div>
        <div className="hero-note"><span className="note-mark">✳</span><span>ROOM TO<br/>BREATHE</span></div>
        <div className="scroll-cue">SCROLL TO SLOW DOWN <span>↓</span></div>
      </section>

      <section id="story" className="intro-section wrap">
        <div className="intro-heading rv">
          <div className="eyebrow"><span/> THE VANALAYA WAY</div>
          <h2>Trade the rush<br/>for a little <em>stillness.</em></h2>
        </div>
        <div className="intro-copy rv">
          <p className="lead">Somewhere above the clouds, the days find their own gentle rhythm.</p>
          <p>Vanalaya is a rustic stone, wood and mud cottage in offbeat Deorighat near Kharapathar. Set at 9,000 ft, it offers mountain views and beautiful sunsets from your room.</p>
          <a className="under-link" href="#experiences">A little more about the place <Arrow/></a>
        </div>
        <div className="intro-image rv"><img src={img('atrium')} alt={ALT.atrium}/><span>MADE FOR SLOW MORNINGS</span></div>
        <div className="intro-stats rv"><div><strong>9,000</strong><span>FEET ABOVE THE EVERYDAY</span></div><div><strong>01</strong><span>QUIET CORNER OF HIMACHAL</span></div><div><strong>∞</strong><span>WAYS TO SLOW DOWN</span></div></div>
      </section>

      <section id="rooms" className="rooms-section">
        <div className="wrap">
          <div className="section-heading rv"><div><div className="eyebrow light"><span/> SLEEP BY THE HILLS</div><h2>Make yourself<br/><em>at home here.</em></h2></div><p>Three cosy rooms, each with its own view and an invitation to stay a little longer.</p></div>
          {ROOMS.map(([n,t,d],i)=><article className={`room-card rv ${i%2?'reverse':''}`} key={n}>
            <div className="room-image"><img src={img(n)} alt={ALT[n]} loading="lazy"/><span>0{i+1} / 03</span></div>
            <div className="room-copy"><div className="eyebrow light">A PLACE TO UNWIND</div><h3>{t}</h3><p>{d}</p><div className="room-tags"><span>Mountain views</span><span>Slow mornings</span><span>Made with care</span></div><Book cls="outline-btn">Ask about this room</Book></div>
          </article>)}
          <div className="room-foot"><span>THREE UNIQUE ROOMS</span><span>MADE FOR TWO, WITH ROOM TO BREATHE</span><span>9,000 FT · KHARAPATHAR</span></div>
        </div>
      </section>

      <section id="experiences" className="experience-section wrap">
        <div className="experience-image rv"><img src={img('dining1')} alt={ALT.dining1} loading="lazy"/><div className="image-caption">A TABLE WITH A VIEW <span>✳</span></div></div>
        <div className="experience-copy rv">
          <div className="eyebrow"><span/> GOOD FOOD, GOOD COMPANY</div>
          <h2>Gather around<br/>the <em>table.</em></h2>
          <p>Woven lamps, timber counters and tall windows. Come for a warm plate, stay as the walls turn amber and the mountain air settles in.</p>
          <div className="experience-points"><div><span>01</span><p><strong>Freshly made</strong><small>Comforting meals, served with care</small></p></div><div><span>02</span><p><strong>Golden hour views</strong><small>Watch the last light cross the ridges</small></p></div><div><span>03</span><p><strong>Unhurried moments</strong><small>Take your time. There is no rush.</small></p></div></div>
          <Book cls="text-button">Ask us about dining</Book>
        </div>
      </section>

      <section className="landscape-callout">
        <img src={img('peaks')} alt={ALT.peaks} loading="lazy"/>
        <div className="landscape-overlay"/>
        <div className="landscape-copy rv"><div className="eyebrow light"><span/> OUT HERE, TIME OPENS UP</div><h2>Come for the view.<br/>Stay for the <em>silence.</em></h2><a className="btn" href="#reach">Find your way here <Arrow/></a></div>
        <div className="landscape-label">THE HIMALAYAS, JUST OUTSIDE YOUR WINDOW</div>
      </section>

      <section id="gallery" className="gallery-section wrap">
        <div className="section-heading rv"><div><div className="eyebrow"><span/> POSTCARDS FROM VANALAYA</div><h2>A few frames<br/><em>from our world.</em></h2></div><p>Little glimpses of mountain mornings, warm rooms and the quiet moments in between.</p></div>
        <div className="tabs">{['All',...Object.keys(GALLERY)].map(t=><button key={t} aria-pressed={tab===t} onClick={()=>setTab(t)}>{t}</button>)}</div>
        <div className="masonry">{shots.map((n,i)=><button className="rv" key={tab+n} onClick={()=>setAt(i)} aria-label={`View ${ALT[n]}`}><img src={img(n)} alt={ALT[n]} loading="lazy"/><span>{ALT[n]} <Arrow/></span></button>)}</div>
      </section>

      <section id="reach" className="contact-section">
        <div className="wrap contact-grid">
          <div className="contact-copy rv"><div className="eyebrow light"><span/> YOUR MOUNTAIN BREAK STARTS HERE</div><h2>Come as you are.<br/><em>Leave a little lighter.</em></h2><p>Tell us about your trip. We’ll help you plan a stay in the hills, one slow day at a time.</p><div className="contact-details"><span><i>⌖</i> Deorighat near Kharapathar, Himachal Pradesh</span><span><i>↗</i> Around 75–80 km from Shimla</span><span><i>✳</i> Message us before your winter drive</span></div></div>
          <div className="contact-card rv"><span className="eyebrow">LET’S PLAN YOUR STAY</span><h3>A little time away sounds good.</h3><p>Send us your dates and number of guests, and we’ll get back to you.</p><Book>Enquire on WhatsApp</Book><small>No payment to enquire. Availability is confirmed by our team.</small></div>
        </div>
      </section>

      <section className="getting-there wrap">
        <div><div className="eyebrow"><span/> FIND YOUR WAY TO VANALAYA</div><h2>See you where the<br/><em>mountains begin.</em></h2><p>Vanalaya Retreat · Deorighat near Kharapathar, Himachal Pradesh</p></div>
        <a className="under-link" href="https://www.google.com/maps/search/?api=1&query=Deorighat+Kharapathar+Himachal" target="_blank" rel="noreferrer">Open directions in Maps <Arrow/></a>
      </section>
    </main>

    <footer><a href="#top" className="brand"><i><img src={img('logo')} alt=""/></i><span>Vanalaya<small>MOUNTAIN RETREAT</small></span></a><p>A little closer to nature. A little further from everything else.</p><a className="instagram" href="https://www.instagram.com/vanalayaretreat/" target="_blank" rel="noreferrer">FOLLOW ALONG ON INSTAGRAM <Arrow/></a><div className="footer-bottom"><span>© VANALAYA RETREAT · DEORIGHAT, HIMACHAL</span><a href="#top">BACK TO TOP ↑</a></div></footer>
    <Book cls="float"><span>Enquire</span></Book>

    {at!==null && <div className="box" role="dialog" aria-modal="true" aria-label={ALT[shots[at]]}
      onTouchStart={e=>touch.current=e.touches[0].clientX}
      onTouchEnd={e=>{const d=e.changedTouches[0].clientX-touch.current; if(Math.abs(d)>50)step(d<0?1:-1)}}>
      <img key={shots[at]} src={img(shots[at])} alt={ALT[shots[at]]}/>
      <p>{ALT[shots[at]]}</p>
      <div><button onClick={()=>step(-1)}>Previous</button><button autoFocus onClick={()=>setAt(null)}>Close</button><button onClick={()=>step(1)}>Next</button></div>
    </div>}
  </>
}
