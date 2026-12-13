import ContactMessengers from "../../../ContactMessengers";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const metadata = { formatDetection: { telephone: false }, title: "Contacts — RENOVATION WORKSHOP", alternates: { canonical: "https://master-rem.com/en/contacts/", languages: { ru: "https://master-rem.com/contacts/", en: "https://master-rem.com/en/contacts/" } } };

export default function ContactsPage() {
  return <main className="project-detail contacts-page">
    <header className="project-detail-header">
      <a href={basePath + "/en/"} aria-label="Home"><img src={basePath + "/images/logo-workshop-wordmark.svg"} alt="Мастерская ремонта" /></a>
      <a href={basePath + "/en/"}>Home</a>
    </header>
    <div className="project-detail-body">
      <section className="contacts-card" aria-labelledby="contacts-title">
      <p className="contacts-brand">RENOVATION WORKSHOP</p>
      <p className="contacts-motto">PRECISION · RELIABILITY · RESULTS</p>
      <h1 id="contacts-title">Contacts</h1>
      <p className="contacts-phone">+7 (977) 884‑22‑48</p>
      <ContactMessengers />
      <p>10:00–18:00 (Moscow time)</p>
      <a className="project-detail-back" href={basePath + "/contacts/"} hrefLang="ru">Русский</a>
      </section>
    </div>
  </main>;
}
