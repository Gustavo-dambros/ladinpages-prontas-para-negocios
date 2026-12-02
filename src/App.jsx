import { useState } from "react";
import Header from "./components/Header.jsx";
import ImageSlot from "./components/ImageSlot.jsx";
import Logo from "./components/Logo.jsx";
import { faqs, promo, reasons, services, site, steps, story, works } from "./content.js";

const waLink = (text = "") =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <h1>Unhas feitas para parecerem suas, só que mais bonitas.</h1>
        <p className="lead">
          Alongamento, esmaltação em gel e nail art com atendimento de hora marcada.
          Você conversa comigo antes de cada escolha.
        </p>
        <a className="btn" href={waLink("Oi! Quero agendar um horário.")}>
          Agendar pelo WhatsApp
        </a>
      </div>
      <div className="hero-band">
        <ImageSlot
          src="/hero.jpg"
          alt="Mão com unhas longas em gel, em tom rosa translúcido"
          label="Imagem de capa"
        />
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about" id="sobre">
      <div className="about-media">
        <ImageSlot
          src="/sobre.png"
          alt="Clara trabalhando na bancada do estúdio"
          label="Foto do estúdio"
        />
      </div>
      <div className="about-text">
        <h2>Uma sala pequena, com atenção de sobra.</h2>
        {story.map((p) => (
          <p key={p.slice(0, 20)}>{p}</p>
        ))}
      </div>
    </section>
  );
}

function Reasons() {
  return (
    <section className="section reasons">
      <div className="section-head">
        <h2>Quatro motivos, sem enrolação.</h2>
      </div>
      <ul className="reason-list">
        {reasons.map((r) => (
          <li key={r.title}>
            <h3>{r.title}</h3>
            <p>{r.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Promo() {
  return (
    <section className="promo" aria-labelledby="promo-title">
      <div className="promo-inner">
        <div>
          <h2 id="promo-title">{promo.title}</h2>
          <p className="promo-detail">{promo.detail}</p>
        </div>
        <a className="btn btn-light" href={waLink("Oi! Quero o especial de fim de ano.")}>
          {promo.cta}
        </a>
      </div>
    </section>
  );
}

function Works() {
  return (
    <section className="section works" id="trabalhos">
      <div className="section-head row">
        <h2>Algumas mãos que já passaram por aqui.</h2>
        <p className="muted">
          Alguns formatos e técnicas do dia a dia. Siga {site.instagram} para ver os próximos.
        </p>
      </div>
      <div className="gallery">
        {works.map((w) => (
          <figure key={w.image} className={`tile tile-${w.size}`}>
            <ImageSlot src={w.image} alt={w.title} label={w.title} />
            <figcaption>
              <strong>{w.title}</strong>
              <span>{w.meta}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section services" id="servicos">
      <div className="section-head">
        <h2>O que eu faço no estúdio.</h2>
      </div>
      <ul className="service-list">
        {services.map((s) => (
          <li key={s.title}>
            <div className="service-main">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
            <div className="service-side">
              <span className="service-time">{s.time}</span>
              <a className="link" href={waLink(`Oi! Quero agendar: ${s.title}.`)}>
                Agendar
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Process() {
  return (
    <section className="section process">
      <div className="section-head">
        <h2>Da conversa ao acabamento, em três etapas.</h2>
      </div>
      <ol className="steps">
        {steps.map((s) => (
          <li key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Faq() {
  return (
    <section className="section faq" id="faq">
      <div className="section-head">
        <h2>Perguntas que aparecem antes do primeiro horário.</h2>
      </div>
      <div className="faq-list">
        {faqs.map((f, i) => (
          <details key={f.q} open={i === 0}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", service: services[0].title, message: "" });

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const text = `Oi, ${site.name}! Meu nome é ${form.name || "[nome]"}.\nQuero: ${form.service}.\n${form.message}`.trim();
    window.open(waLink(text), "_blank", "noopener");
  };

  return (
    <section className="section contact" id="contato">
      <div className="contact-info">
        <h2>Me chama e a gente combina o horário.</h2>
        <ul className="info-list">
          <li>
            <span>WhatsApp</span>
            <a href={waLink()}>Abrir conversa</a>
          </li>
          <li>
            <span>Instagram</span>
            <a href={`https://instagram.com/${site.instagram.replace("@", "")}`} target="_blank" rel="noreferrer">
              {site.instagram}
            </a>
          </li>
          <li>
            <span>Endereço</span>
            <p>{site.address}</p>
          </li>
          <li>
            <span>Horário</span>
            <p>{site.hours}</p>
          </li>
        </ul>
      </div>

      <form className="contact-form" onSubmit={submit}>
        <label>
          Seu nome
          <input
            required
            value={form.name}
            onChange={update("name")}
            placeholder="Como posso te chamar?"
            autoComplete="name"
          />
        </label>
        <label>
          Serviço
          <select value={form.service} onChange={update("service")}>
            {services.map((s) => (
              <option key={s.title}>{s.title}</option>
            ))}
          </select>
        </label>
        <label>
          Mensagem
          <textarea
            rows={4}
            value={form.message}
            onChange={update("message")}
            placeholder="Dia de preferência, referência de foto, algo que eu precise saber."
          />
        </label>
        <button className="btn" type="submit">
          Enviar pelo WhatsApp
        </button>
        <p className="form-note">Ao enviar, abre o WhatsApp com a mensagem pronta.</p>
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="brand">
        <Logo size={20} />
        <span>{site.name}</span>
      </div>
      <p>
        © {new Date().getFullYear()} {site.name}. Nail designer em {site.city}.
      </p>
    </footer>
  );
}

function MobileCta() {
  return (
    <a className="mobile-cta" href={waLink("Oi! Quero agendar um horário.")}>
      Agendar pelo WhatsApp
    </a>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Reasons />
        <Promo />
        <Works />
        <Services />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileCta />
    </>
  );
}
