const EMAIL = "jesuseduardoperezvargas@gmail.com";

const EN = {
  n_mod: "Engagements", n_serv: "Services", n_term: "Terminals", n_exp: "Experience", n_tech: "Technologies", n_cont: "Contact",
  eyebrow: "Payments · Acquiring · Integration",
  h1a: "L3, EMV and ISO 8583 certifications", h1b: "without friction",
  lead: "I'm Jesús Pérez, a consultant and senior integration analyst with 5+ years in the financial sector. I help processors, acquirers and device makers certify POS terminals and get integrations approved by the card brands, in any country.",
  cta1: "Get in touch",
  s1: "years in payments", s2: "certified brands (Visa, Mastercard, Amex, Cabal)", s3: "certified POS models", s4: "card-present and e-commerce",
  mod_t: "Ways to work together", mod_sub: "Choose the format that fits your needs.",
  m1t: "Hourly consulting",
  m1: "Answers to specific questions, decline analysis, review of ISO 8583 and EMV specifications, and support for your technical team whenever you need it.",
  m2t: "Full POS certification projects",
  m2: "End-to-end management of a terminal certification for any country: brand requirements review, preparation, test execution, issue tracking and sign-off.",
  serv_t: "Services", serv_sub: "Technical support from analysis to go-live.",
  c1t: "L3 certification", c1: "Preparation, execution and follow-up of Level 3 POS terminal certification with Visa, Mastercard, American Express and Cabal.",
  c2t: "EMV", c2: "EMV flow analysis, TLV data validation, cryptograms and parameters to meet each brand's standards.",
  c3t: "ISO 8583 messaging", c3: "Specifications, field and bitmap analysis, decline diagnosis and switch integration support.",
  c4t: "API integration", c4: "REST integration for e-commerce and card-present, with Swagger/OpenAPI documentation and transaction flow validation.",
  c5t: "Testing and automation", c5: "Manual and automated testing with Postman, Newman, Selenium and JMeter, plus approvals and functional validation.",
  c6t: "Monitoring and analysis", c6: "Observability with Splunk and Grafana, and transaction data analysis with SQL, Python and Tableau.",
  term_t: "Certified terminals", term_sub: "POS models I have certified.",
  term_note: "Your terminal isn't listed? Reach out anyway: the certification process adapts to each device.",
  exp_t: "Experience",
  e1d: "2022 – Present", e1t: "Senior Integration Analyst · Payment processor",
  e1a: "Technical and functional analysis of internal and customer integrations, meeting quality and delivery targets.",
  e1b: "ISO 8583 messaging and API support for e-commerce and card-present transactions.",
  e1c: "Level 3 certification of POS terminals with Visa, Mastercard, American Express and Cabal.",
  e1d2: "Manual and automated testing, approvals and functional validation before go-live.",
  e2t: "Integration Analyst · Payments",
  e2a: "Functional analysis and technical support for integrations in production and pre-production environments.",
  e2b: "Test execution and follow-up, including incident resolution.",
  e2c: "Validation of minimum requirements and transaction flows.",
  e2d: "Participation in rollouts of new payment features and technologies.",
  tech_t: "Technologies",
  edu_t: "Education and certifications",
  ed1t: "University Technical Degree in Data Science", ed2t: "Computer Engineering", ed2p: "Universidad Simón Bolívar · 2013–2018 (incomplete)",
  langs: "Languages: native Spanish · English B2",
  ct_t: "Let's talk about your project", ct_sub: "Tell me what you need to certify or integrate and I'll reply shortly.",
  ct_mail: "Email me", f_name: "Name", f_email: "Email", f_msg: "Message", f_send: "Send by email"
};
const META = {
  es: ["JP Payments Consulting | Certificación L3, EMV e ISO 8583", "Consultoría en medios de pago y adquirencia: certificación L3 de terminales POS, EMV, ISO 8583 e integración de APIs."],
  en: ["JP Payments Consulting | L3, EMV and ISO 8583 Certification", "Payments and acquiring consulting: L3 POS terminal certification, EMV, ISO 8583 and API integration."]
};
const SUBJECT = { es: "Consulta desde la web - ", en: "Website inquiry - " };

const nodes = [...document.querySelectorAll("[data-i18n]")];
const ES = Object.fromEntries(nodes.map(n => [n.dataset.i18n, n.textContent]));
let lang = "es";

function setLang(l) {
  lang = l;
  const dict = l === "en" ? EN : ES;
  nodes.forEach(n => { n.textContent = dict[n.dataset.i18n] ?? ES[n.dataset.i18n]; });
  document.documentElement.lang = l;
  document.title = META[l][0];
  document.querySelector('meta[name="description"]').content = META[l][1];
  document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === l));
  try { localStorage.setItem("lang", l); } catch (e) {}
}

document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));

let saved = null;
try { saved = localStorage.getItem("lang"); } catch (e) {}
setLang(saved || ((navigator.language || "es").toLowerCase().startsWith("es") ? "es" : "en"));

document.getElementById("year").textContent = new Date().getFullYear();

const btn = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");
btn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  btn.setAttribute("aria-expanded", open);
});
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  menu.classList.remove("open");
  btn.setAttribute("aria-expanded", false);
}));

document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const subject = encodeURIComponent(SUBJECT[lang] + f.get("nombre"));
  const body = encodeURIComponent(f.get("mensaje") + "\n\n" + f.get("nombre") + " (" + f.get("email") + ")");
  window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
});
