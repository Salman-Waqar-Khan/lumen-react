import { useState } from 'react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'

const interests = [
  'Minimalist Lounge',
  'Monolith Tables',
  'Architectural Lighting',
  'Bespoke Textiles',
  'Full spatial programme',
]

const timelines = ['Flexible', 'Within 3 months', 'Within 6 months', 'This year']

function InquiryForm() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: send the form data to a backend or form service
    setSubmitted(true)
    e.currentTarget.reset()
  }

  return (
    <Reveal as="form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="field">
          <label htmlFor="name">Full name</label>
          <input type="text" id="name" name="name" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            required
          />
        </div>
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor="interest">Interest</label>
          <select id="interest" name="interest">
            {interests.map((interest) => (
              <option key={interest}>{interest}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="timeline">Timeline</label>
          <select id="timeline" name="timeline">
            {timelines.map((timeline) => (
              <option key={timeline}>{timeline}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="message">About the space</label>
        <textarea
          id="message"
          name="message"
          placeholder="Room dimensions, orientation, existing materials, and anything the piece must live alongside."
          required
        />
      </div>

      <button type="submit" className="btn btn-solid">
        Send inquiry
      </button>

      {submitted && (
        <p className="form-note" role="status">
          Thank you. Your inquiry has been received and the studio will reply
          within two working days.
        </p>
      )}
    </Reveal>
  )
}

function Inquire() {
  return (
    <>
      <PageHero eyebrow="Inquire" title="Begin a" accent="conversation">
        Tell us about the room, the light it receives, and how you live in it.
        We reply personally within two working days.
      </PageHero>

      <div className="container inquire-grid">
        <Reveal className="inquire-details">
          <h3>Showroom &amp; Workshop</h3>
          <p>
            Refshalevej 163A
            <br />
            1432 Copenhagen K, Denmark
            <br />
            By appointment, Tuesday to Saturday
          </p>
          <h3>Contact</h3>
          <p>
            studio@lumen80.example
            <br />
            +45 33 12 80 80
          </p>
          <h3>Commissions</h3>
          <p>
            Current lead time is 14 to 18 weeks. The annual commission list opens
            each January and typically closes by late spring.
          </p>
          <h3>Trade &amp; Architects</h3>
          <p>
            We collaborate with architects and interior studios on full spatial
            programmes. Request the trade dossier in your message.
          </p>
        </Reveal>

        <InquiryForm />
      </div>
    </>
  )
}

export default Inquire
