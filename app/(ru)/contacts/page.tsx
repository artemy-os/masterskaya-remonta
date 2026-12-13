import ContactMessengers from "../../ContactMessengers";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const metadata = { formatDetection: { telephone: false }, title: "Контакты — МАСТЕРСКАЯ РЕМОНТА", alternates: { canonical: "https://master-rem.com/contacts/", languages: { ru: "https://master-rem.com/contacts/", en: "https://master-rem.com/en/contacts/" } } };

export default function ContactsPage() {
  return <main className="project-detail contacts-page">
    <header className="project-detail-header">
      <a href={basePath + "/"} aria-label="На главную"><img src={basePath + "/images/logo-workshop-wordmark.svg"} alt="Мастерская ремонта" /></a>
      <a href={basePath + "/"}>На главную</a>
    </header>
    <div className="project-detail-body">
      <section className="contacts-card" aria-labelledby="contacts-title">
      <p className="contacts-brand">МАСТЕРСКАЯ РЕМОНТА</p>
      <p className="contacts-motto">ТОЧНОСТЬ · НАДЁЖНОСТЬ · РЕЗУЛЬТАТ</p>
      <h1 id="contacts-title">Контакты</h1>
      <p className="contacts-phone">+7 (977) 884‑22‑48</p>
      <ContactMessengers />
      <p>10:00–18:00 по Москве</p>
      <a className="project-detail-back" href={basePath + "/en/contacts/"} hrefLang="en">English</a>
      </section>
    </div>
  </main>;
}
