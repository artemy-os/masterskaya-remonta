import type { Metadata } from "next";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const projects = [
  {slug:"bessovestno-talantlivy", completedAt:"2019 г.", title:"Университет «Бессовестно Талантливый» — БЦ Арма", status:"Завершён", kind:"Образовательное пространство", description:"«Университет Бессовестно Талантливый» — это флагманский образовательный проект и площадка для повышения квалификации мастеров бьюти-индустрии.", details:"Проект в БЦ Арма. Завершён в 2019 году.", images:["/images/university/logo.jpg"]},
  {slug:"goga-nikabadze", completedAt:"09.2025", title:"Goga Nikabadze — Бутик, Винзавод", status:"Завершён", kind:"Коммерческое помещение · Бутик", description:"Косметический ремонт бутика Goga Nikabadze на Винзаводе.", details:"Косметический ремонт бутика Goga Nikabadze на Винзаводе.", images:["/images/goga-nikabadze/boutique-showroom.webp", "/images/goga-nikabadze/boutique-display.webp", "/images/goga-nikabadze/boutique-seating.webp", "/images/goga-nikabadze/boutique-window.webp"]},
  {slug:"istra", completedAt:"11.2026", title:"г. Истра — Загородный дом", status:"Завершён", kind:"Загородный дом", description:"Косметический ремонт загородного дома. Завершение текущих ремонтных работ, комплектация и финальная отделка интерьеров.", details:"Работы по завершению ремонта и комплектации загородного дома. В интерьере сочетаются натуральные фактуры, выразительные напольные покрытия, деревянная мебель и декоративное освещение.", images:["/images/istra/living-room.jpeg", "/images/istra/dining-room.jpeg", "/images/istra/bathroom.jpeg", "/images/istra/entrance.jpeg", "/images/istra/floor-socket.jpeg"]},
  {slug:"novoe-letovo", title:"ЖК Новое Летово", status:"Завершён", kind:"Квартира · 46 м²", description:"Капитальный ремонт квартиры площадью 46 м².", details:"На фото — кухня, отделка санузла и прихожей, освещение и детали монтажа. Краска на стенах — Little Greene, оттенок № 231.", images:["/images/novoe-letovo/7488.webp", "/images/novoe-letovo/7487.webp", "/images/novoe-letovo/7489.webp", "/images/novoe-letovo/7492.webp", "/images/novoe-letovo/7494.webp", "/images/novoe-letovo/7490.webp", "/images/novoe-letovo/7493.webp", "/images/novoe-letovo/7491.webp", "/images/novoe-letovo/7496.webp", "/images/novoe-letovo/7495.webp", "/images/novoe-letovo/7524.webp", "/images/novoe-letovo/7525.webp", "/images/novoe-letovo/7526.webp", "/images/novoe-letovo/7527.webp", "/images/novoe-letovo/7528.webp", "/images/novoe-letovo/7529.webp", "/images/novoe-letovo/7541.webp", "/images/novoe-letovo/7542.webp", "/images/novoe-letovo/7544.webp"]},
  {slug:"luna", title:"БЦ АРМА — бьюти-бутик «ЛУНА»", status:"Завершён", kind:"Коммерческое помещение", description:"Косметический ремонт коммерческого помещения рядом с метро «Курская».", details:"Косметический ремонт бьюти-бутика «ЛУНА» в БЦ АРМА. Интерьер оформлен в серых и жёлтых тонах.", images:["/images/luna/interior.jpg"]},
];

export function generateStaticParams() { return projects.map(({slug}) => ({slug})); }

export async function generateMetadata({params}:{params:Promise<{slug:string}>}): Promise<Metadata> {
  const {slug} = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) return {};
  const ru = "/projects/" + slug + "/", en = "/en" + ru;
  return {title: project.title + " — Мастерская ремонта", description: project.description, alternates: {canonical: ru, languages: {ru, en}}};
}

export default async function ProjectPage({params}:{params:Promise<{slug:string}>}) {
  const {slug} = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return <main className="project-detail"><a href={basePath + "/#projects"}>← К проектам</a><h1>Проект не найден</h1></main>;
  return <main className="project-detail">
    <header className="project-detail-header">
      <a href={basePath + "/"} aria-label="На главную"><img src={basePath + "/images/logo-approved-horizontal.png"} alt="Мастерская ремонта" /></a>
      <a href={basePath + "/#projects"}>← Все проекты</a>
    </header>
    <div className="project-detail-body">
      <p className="project-detail-eyebrow">ПРОЕКТ / {project.status.toUpperCase()}</p>
      <h1>{project.title}</h1>
      <div className="project-detail-meta"><span>{project.kind}</span><span>{project.status}</span>{project.completedAt && <span>Завершение: {project.completedAt}</span>}</div>
      <p className="project-detail-lead">{project.description}</p>
      <h2>О проекте</h2>
      <p>{project.details}</p>
      <h2>Фотографии</h2>
      {project.images.length ? <div className="project-detail-gallery-grid">{project.images.map((src,i) => <a href={basePath + src} target="_blank" rel="noopener noreferrer" key={src}><img src={basePath + src} alt={project.title + " — фото " + (i + 1)} loading="lazy" /></a>)}</div> : <p className="project-detail-empty">Фотогалерея готовится к публикации.</p>}
      <a className="project-detail-back" href={basePath + "/#projects"}>← Вернуться ко всем проектам</a>
    </div>
  </main>;
}
