import { media } from '../data/media'
import { Title } from '../components/Scene'
import { useState } from 'react'
import { ArrowUpRight, Award, ChartNoAxesCombined, GraduationCap, MapPin, UsersRound } from 'lucide-react'
import Modal from '../components/Modal'
import { profile } from '../data/profile'

export default function About() {
  const [preview, setPreview] = useState(false)
  return (
    <section className="block" aria-labelledby="about-title">
      <div className="shell row-wrap">
        <div className="row align-items-center gy-4">
          <div className="col-lg-5">
            <div className="about-copy">
              <Title id="about">About me</Title>
              <p>I’ve worked on more than {profile.websiteCount} websites, both directly with business owners and as part of agency teams.</p>
              <p>I adapt to how each team works, from the tools they use to the way they share feedback. When priorities change, I adjust my approach.</p>
              <div className="facts">
                <span><MapPin size={18} /> Egypt</span>
                <span><GraduationCap size={20} /> Computer Science, 2022</span>
              </div>
            </div>
          </div>
          <div className="col-lg-7">
            <div className="bento">
              <article className="panel">
                <UsersRound />
                <h3>Team leadership</h3>
                <p>At Insight, I led designers and developers, reviewed designs and code, and helped the team resolve technical issues.</p>
              </article>
              <article className="panel">
                <ChartNoAxesCombined />
                <h3>Shopping experience</h3>
                <p>I organize categories and product details so shoppers can find an item, compare options and decide what to buy.</p>
              </article>
              <button type="button" className="panel certificate" onClick={() => setPreview(true)} aria-haspopup="dialog">
                <span className="certificate-copy">
                  <span className="credential"><Award size={19} /> ACPC / ICPC · 2020</span>
                  <strong>Problem solving</strong>
                  <span>12th place · MET Academy Collegiate Programming Contest</span>
                  <span className="link">View certificate <ArrowUpRight size={17} /></span>
                </span>
                <img loading="lazy" decoding="async" width="1600" height="1132" src={media('/images/acpc.webp')} alt="" />
              </button>
            </div>
          </div>
        </div>
      </div>
      {preview && (
        <Modal title="Certificate of Achievement" onDismiss={() => setPreview(false)}>
          <img className="certificate-full" src={media('/images/acpc.webp')} width="1600" height="1132"
            alt="ACPC / ICPC certificate awarded to Menna Elsobky, contestant from Misr Higher Institute for Commerce and Computers, for twelfth place." />
          <p className="modal-copy">12th place at the 2020 MET Academy Collegiate Programming Contest, held at AAST on November 17, 2020.</p>
          <a href={profile.certificate} className="link" target="_blank" rel="noreferrer">
            Open original PDF <ArrowUpRight size={17} />
          </a>
        </Modal>
      )}
    </section>
  )
}
