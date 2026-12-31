import { useCallback, useMemo, useRef, useState } from 'react'
import BodyMap from './components/BodyMap'
import BookingModal from './components/BookingModal'
import { CATEGORIES, REGIONS, conditionsFor } from './data/regions'
import { CLINIC } from './data/clinic'

// Until the WhatsApp number is set, WhatsApp links fall back to the contact section.
const whatsappLink = CLINIC.whatsapp
  ? `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(
      `Hello ${CLINIC.name}, I would like to know about a consultation.`,
    )}`
  : '#visit'

// Exact clinic pin, confirmed by Dr. Waseem Aathir.
const MAP_COORDS = '12.937099,78.717743'
const mapsLink = `https://www.google.com/maps/search/?api=1&query=${MAP_COORDS}`
const mapEmbed = `https://www.google.com/maps?q=${MAP_COORDS}&z=17&output=embed`

const FAQ = [
  {
    q: 'What is Unani medicine?',
    a: 'Unani is a traditional system of medicine that developed over centuries across the Greek, Arab and Indian medical traditions. At Nature Medi-Cure it is practised through clinical consultation, a history of your symptoms and a treatment plan made for you.',
  },
  {
    q: 'How do I book a consultation?',
    a: 'Tap the area of the body that bothers you, tick the concerns that match, and send the request. Your details reach the clinic on WhatsApp. You can also message or call the clinic directly.',
  },
  {
    q: 'Where is Nature Medi-Cure located?',
    a: `The clinic is at ${CLINIC.addressLine}. Clinic hours are 7 PM to 9 PM, every day.`,
  },
  {
    q: 'Which conditions are treated?',
    a: 'Common concerns include joint and back pain, digestive problems such as acidity and gastritis, respiratory and allergy complaints, kidney and urinary concerns, liver and metabolic health, skin conditions, varicose veins, headaches and nerve-related symptoms.',
  },
  {
    q: 'Does an online request mean a diagnosis?',
    a: 'No. A request is a way to book a consultation. Diagnosis and treatment happen only after the doctor has assessed you in person.',
  },
  {
    q: 'What should I do in an emergency?',
    a: 'Do not wait for a booking. For chest pain, breathlessness, heavy bleeding, sudden weakness or confusion, call 108 or 112 immediately.',
  },
]

export default function App() {
  const [selected, setSelected] = useState(null)
  const [checked, setChecked] = useState([])
  const [modalOpen, setModalOpen] = useState(false)
  const [hoverLabel, setHoverLabel] = useState(null)
  const panelRef = useRef(null)

  const region = REGIONS.find((r) => r.id === selected)
  const groups = useMemo(() => conditionsFor(selected), [selected])

  const pick = useCallback((id) => {
    setSelected((prev) => {
      if (prev !== id) setChecked([])
      return id
    })
    // The concerns panel sits below the 3D figure: bring it into view after a body tap (all screen sizes).
    setTimeout(() => panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150)
  }, [])

  const toggle = (item) =>
    setChecked((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]))

  const openBooking = () => setModalOpen(true)
  const closeBooking = useCallback(() => setModalOpen(false), [])

  return (
    <>
      <header className="site-header">
        <div className="wrap nav">
          <a className="brand" href="#top" aria-label="Nature Medi-Cure home">
            <img src="./logo.jpg" alt="Nature Medi-Cure logo" />
            <span>
              <strong>NATURE MEDI-CURE</strong>
              <small>{CLINIC.tagline}</small>
            </span>
          </a>
          <nav aria-label="Main">
            <a href="#body-map">Find your concern</a>
            <a href="#family">Family</a>
            <a href="#about">About</a>
            <a href="#conditions">Conditions</a>
            <a href="#faq">FAQ</a>
            <a href="#visit">Visit</a>
          </nav>
          <button className="btn gold small" onClick={openBooking}>Book consultation</button>
        </div>
      </header>

      <main id="top">
        <section className="hero" id="body-map">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <div className="eyebrow">Unani consultation · Pernambut, Tamil Nadu</div>
              <h1>Where does it hurt?<br /><span>Start with the body map.</span></h1>
              <p className="lead">
                Tap the area that bothers you, choose the concerns that match, and send a consultation request.
              </p>
              <div className="hero-actions">
                <button className="btn gold" onClick={openBooking}>Book a consultation</button>
                <a className="btn ghost dark" href={whatsappLink} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
              </div>
              <ol className="steps">
                <li><b>1</b> Tap the area</li>
                <li><b>2</b> Pick your concerns</li>
                <li><b>3</b> Send your request</li>
              </ol>
              <ul className="trust" aria-label="Clinic highlights">
                <li>B.U.M.S. qualified Unani physician</li>
                <li>Open every day, 7 PM to 9 PM</li>
                <li>Pernambut, Tamil Nadu</li>
              </ul>
            </div>

            <div className="hero-figure">
              <BodyMap selected={selected} onSelect={pick} onHoverChange={setHoverLabel} />
              <div className="panel" aria-live="polite" ref={panelRef}>
                {!region && (
                  <p className="muted">
                    {hoverLabel
                      ? `Click to see concerns for ${REGIONS.find((r) => r.id === hoverLabel)?.label}.`
                      : 'Select a body area on the figure, or choose one below, to see related concerns.'}
                  </p>
                )}
                {region && (
                  <>
                    <div className="panel-head">
                      <div>
                        <div className="eyebrow">Selected area</div>
                        <h3>{region.label}</h3>
                      </div>
                      <button className="link" onClick={() => { setSelected(null); setChecked([]) }}>Clear</button>
                    </div>
                    {groups.map((g) => (
                      <fieldset key={g.id}>
                        <legend>{g.title}</legend>
                        {g.items.map((item) => (
                          <label className="check" key={item}>
                            <input type="checkbox" checked={checked.includes(item)} onChange={() => toggle(item)} />
                            <span>{item}</span>
                          </label>
                        ))}
                      </fieldset>
                    ))}
                    <button className="btn gold full" disabled={checked.length === 0} onClick={openBooking}>
                      {checked.length ? `Continue with ${checked.length} concern${checked.length > 1 ? 's' : ''}` : 'Tick a concern to continue'}
                    </button>
                  </>
                )}
              </div>
              <div className="area-buttons" role="group" aria-label="Choose a body area">
                {REGIONS.map((r) => (
                  <button key={r.id} className={r.id === selected ? 'on' : ''} onClick={() => pick(r.id)}>{r.label}</button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="family" className="soft">
          <div className="wrap family-grid">
            <div>
              <div className="eyebrow">Our family legacy</div>
              <h2>Unani knowledge, carried forward by family.</h2>
              <p className="lead">
                Our family's Unani heritage is continued by <b>Dr. Hakeem Noorul Ameen</b>, whose knowledge and traditional formulations are the foundation of this practice.
              </p>
              <p>Every consultation follows the same principles: careful listening, clear explanation and a treatment plan made for each person.</p>
            </div>
            <div className="generations">
              <div className="tile"><span className="tag">Grandfather</span><h3>Hakeem Mubarak Ali (1952–2023)</h3><p>Practised Unani medicine in Pernambut and nearby villages from 1952 to 2023. Many families in the area respected him for his dedication and patient care. He prepared his medicines personally, with the aim of giving patients relief at a fair cost.</p><p>His knowledge continues through his son, Dr. Hakeem Noorul Ameen, and his grandson, Dr. Waseem Aathir, who carry forward the traditional formulations and the commitment to patient welfare.</p></div>
              <div className="tile"><span className="tag">Father</span><h3>Dr. Hakeem Noorul Ameen</h3><p>Preserved and carried forward the knowledge passed down in the family.</p></div>
            </div>
          </div>
        </section>

        <section id="about">
          <div className="wrap about-grid">
            <div>
              <div className="eyebrow">About the clinic</div>
              <h2>Traditional Unani care, explained clearly.</h2>
              <p className="lead">
                Nature Medi-Cure is a Unani clinic in Pernambut, Tamil Nadu. It is led by a Unani physician, who
                combines traditional Unani knowledge with careful consultation and follow-up.
              </p>
            </div>
            <div className="about-text">
              <p>
                Every visit starts with listening. We ask about your symptoms, how long they have lasted, and what you have
                tried so far. We explain what we think is happening and what the options are, then agree a plan that suits you.
              </p>
              <p>
                Unani treatment is not one-size-fits-all. Dosage and advice are personal, and we ask you to tell us about any
                other medicines you take, because some traditional medicines can interact with them.
              </p>
            </div>
          </div>
        </section>

        <section className="soft" id="approach">
          <div className="wrap">
            <div className="eyebrow">How a visit works</div>
            <h2>Listen. Explain. Treat with care. Follow up.</h2>
            <div className="pillars">
              <div className="tile"><span className="tag">01</span><h3>Listen</h3><p>Your history, symptoms and past treatment come first.</p></div>
              <div className="tile"><span className="tag">02</span><h3>Explain</h3><p>You hear what we think is going on and what the options are.</p></div>
              <div className="tile"><span className="tag">03</span><h3>Treat</h3><p>A plan made for you, with clear dosage and advice.</p></div>
              <div className="tile"><span className="tag">04</span><h3>Follow up</h3><p>Check-ins and lifestyle guidance, with tests when they are needed.</p></div>
            </div>
          </div>
        </section>

        <section id="conditions">
          <div className="wrap">
            <div className="eyebrow">Conditions we consult for</div>
            <h2>Find the area on the figure, or browse by concern.</h2>
            <div className="cond-grid">
              {CATEGORIES.map((c) => (
                <div className="tile cond" key={c.id}>
                  <h3>{c.title}</h3>
                  <ul>{c.items.map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how-to-book">
          <div className="wrap">
            <div className="eyebrow">New here?</div>
            <h2>How to book a consultation</h2>
            <ol className="howto-steps">
              <li><strong>Find your concern.</strong> Tap an area on the 3D body, or choose one from the list below it (eg. Nerves &amp; Sensation).</li>
              <li><strong>Pick what bothers you.</strong> Tick the concerns that match, then press Book consultation.</li>
              <li><strong>Choose a day and time.</strong> Clinic is open every day, 7 PM to 9 PM.</li>
              <li><strong>Send the request on WhatsApp.</strong> You get a token number. The clinic confirms your slot on WhatsApp.</li>
            </ol>
            <p className="howto-note">Prefer to talk first? WhatsApp us on {CLINIC.phoneDisplay}. For emergencies, call 108 or 112.</p>
          </div>
        </section>

        <section className="soft" id="faq">
          <div className="wrap faq-wrap">
            <div>
              <div className="eyebrow">Questions people ask</div>
              <h2>Frequently asked questions</h2>
            </div>
            <div className="faq">
              {FAQ.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="visit" className="visit">
          <div className="wrap visit-grid">
            <div>
              <div className="eyebrow">Visit & contact</div>
              <h2>Book a consultation.</h2>
              <p className="lead">Send your request in a few minutes, or message the clinic directly on WhatsApp.</p>
              <div className="hero-actions">
                <button className="btn gold" onClick={openBooking}>Book a consultation</button>
                <a className="btn ghost" href={whatsappLink} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
              </div>
            </div>
            <div className="contact-card">
              <h3>{CLINIC.name}</h3>
              <p className="muted">{CLINIC.doctorRole}</p>
              <dl>
                <dt>Address</dt>
                <dd>
                  {CLINIC.addressLine}
                  <br />
                  <a href={mapsLink} target="_blank" rel="noopener noreferrer">Get directions</a>
                </dd>
                <dt>Phone / WhatsApp</dt>
                <dd>{CLINIC.phoneDisplay ? <a href={`tel:+${CLINIC.whatsapp}`}>{CLINIC.phoneDisplay}</a> : 'To be added'}</dd>
                <dt>Email</dt>
                <dd>{CLINIC.email ? <a href={`mailto:${CLINIC.email}`}>{CLINIC.email}</a> : 'To be added'}</dd>
                <dt>Timings</dt><dd>{CLINIC.hours ?? 'Please call or WhatsApp to confirm timings.'}</dd>
              </dl>
            </div>
          </div>
          <div className="wrap map-wrap">
            <iframe
              title="Map to Nature Medi-Cure, 12/46 Dada Street, Pernambut"
              src={mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>

        <section className="disclaimer">
          <div className="wrap">
            <p>
              This website is for general information and to help you request a consultation. It does not replace an
              individual medical examination, diagnosis or emergency care. For chest pain, breathlessness, heavy bleeding,
              sudden weakness or confusion, call 108 or 112 immediately.
            </p>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap foot">
          <div className="brand">
            <img src="./logo.jpg" alt="" />
            <span><strong>NATURE MEDI-CURE</strong><small>{CLINIC.tagline}</small></span>
          </div>
          <p>Traditional Unani consultation in Pernambut, Tamil Nadu.</p>
          <address>{CLINIC.addressLine}</address>
          <div className="foot-links-title">Health concerns and guides</div>
          <nav className="foot-links" aria-label="Health concerns">
            <a href="/pernambut/">Unani clinic in Pernambut</a>
            <a href="/conditions/joint-pain/">Joint pain</a>
            <a href="/conditions/acidity-gastritis/">Acidity &amp; gastritis</a>
            <a href="/conditions/piles-fissure-fistula/">Piles &amp; fissure</a>
            <a href="/conditions/skin-conditions/">Skin problems</a>
            <a href="/conditions/nerve-pain-numbness/">Nerve pain &amp; numbness</a>
            <a href="/conditions/headache-migraine/">Headache &amp; migraine</a>
            <a href="/review/">Leave a Google review</a>
          </nav>
          <p className="reg">Registered clinic (TN Clinical Establishments Act): VELRAYU20250015019, valid till 18 March 2030</p>
        </div>
      </footer>

      <BookingModal
        open={modalOpen}
        onClose={closeBooking}
        concerns={checked}
        regionLabel={region?.label}
      />
    </>
  )
}

