import { media } from '../data/media'
import { ArrowUpRight, BriefcaseBusiness, Download, Globe, UsersRound } from 'lucide-react'
import { profile } from '../data/profile'

const highlights = [
  [BriefcaseBusiness, '5 years', 'Experience'],
  [Globe, profile.websiteCount + '+', 'Websites'],
  [UsersRound, 'Team Lead', 'UI & Development'],
]

function PlatformStrip() {
  return (
    <div className="platform-strip">
      <ul className="shell platforms" aria-label="Core platforms and tools">
        <li className="salla"><img src={media('/images/brands/salla.svg')} alt="" />Salla</li>
        <li className="zid"><img src={media('/images/brands/zid.svg')} alt="" />Zid</li>
        <li className="wordpress"><img src={media('/images/brands/wordpress.svg')} alt="" />WordPress</li>
        <li className="woo"><img src={media('/images/brands/woocommerce.svg')} alt="WooCommerce" /></li>
        <li className="shopify"><img src={media('/images/brands/shopify.svg')} alt="" />shopify</li>
        <li className="figma"><img src={media('/images/brands/figma.svg')} alt="" />Figma</li>
      </ul>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-name">
      <div className="shell hero-inner">
        <div className="intro">
          <div className="availability enter"><span />Based in Egypt</div>
          <h1 className="enter" id="hero-name">{profile.name}<span>.</span></h1>
          <p className="role enter">WordPress &amp; E-commerce Developer</p>
          <p className="summary enter">I turn your Figma designs into responsive websites, from a single landing page to a full online store.</p>
          <div className="hero-actions enter">
            <a className="button primary" href="#projects">View projects <ArrowUpRight size={19} /></a>
            <a className="button secondary" href={profile.cv} download="Menna-El-Sobky-CV.pdf">Download CV <Download size={18} /></a>
          </div>
        </div>
        <div className="art" aria-hidden="true">
          <div className="haze" />
          <div className="star-field" />
          <img src={media('/images/code-orbit.webp')} fetchPriority="high" alt="" width="1254" height="1254" />
        </div>
        <ul className="highlights enter" aria-label="Career highlights">
          {highlights.map(([Icon, value, label]) => (
            <li key={label}>
              <Icon aria-hidden="true" />
              <div><strong>{value}</strong><span>{label}</span></div>
            </li>
          ))}
        </ul>
      </div>
      <PlatformStrip />
    </section>
  )
}
