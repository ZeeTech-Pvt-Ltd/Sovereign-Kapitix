'use client'

// Client component: it holds state and attaches DOM listeners. Its parent stays
// a server component and renders it as a client boundary.

import CtaBanner from './CtaBanner.jsx'
import RegistrationForm from './RegistrationForm.jsx'
import { Icon } from './icons.jsx'

// Layout follows the lyravestgrove contact reference; colors, fonts, and
// components are Sovereign Kapitix's own design system. Content is Sovereign Kapitix-branded.
const info = [
  { icon: 'mail', title: 'Email', value: 'support@sovereign-kapitix.net', hint: 'Replies within a few hours' },
  { icon: 'clock', title: 'Support Hours', value: '24/5, Monday to Friday', hint: 'Phone, email and live chat' },
  { icon: 'pin', title: 'Location', value: 'Melbourne, Victoria, Australia', hint: 'Serving traders across Australia' },
  { icon: 'zap', title: 'Response Time', value: 'Most questions answered within a few hours', hint: 'Fast, helpful support' },
]

export default function Contact() {
  return (
    <>
      {/* Hero */}
      <section className="ct-hero">
        <div className="container ct-hero-inner reveal">
          <span className="eyebrow">Contact Us</span>
          <h1 className="h1">
            We&rsquo;d Love To <mark>Hear From You</mark>
          </h1>
          <p className="lead">
            Have a question about Sovereign Kapitix, your account, or automated trading? Our team is available around the
            clock - reach out and we&rsquo;ll get back to you quickly.
          </p>
        </div>
      </section>

      {/* Get in touch */}
      <section className="section ct-main">
        <div className="container ct-grid">
          <div className="ct-info reveal">
            <span className="eyebrow">Get in touch</span>
            <h2 className="h2">How To Reach Us</h2>
            <p className="lead">
              Pick whichever channel works best for you - email, or the message form on this page.
            </p>

            <div className="ct-cards">
              {info.map((i) => (
                <div className="ct-card" key={i.title}>
                  <span className="ct-card-ico"><Icon name={i.icon} size={22} /></span>
                  <div>
                    <h3>{i.title}</h3>
                    <p>{i.value}</p>
                    <small>{i.hint}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="ct-form-card reveal">
            <h3>Register Your Interest</h3>
            <p className="ct-form-sub">Fill in your details and our team will be in touch to get you started.</p>

            <RegistrationForm />
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Explore trading opportunities"
        title="Register Now And Our Team Will Be In Touch"
        text="Open your Sovereign Kapitix account in minutes and put automated AI trading to work - with support available 24/5."
        cta="Register Now"
      />
    </>
  )
}
