import type { Metadata } from "next";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const projects = [
  {slug:"bessovestno-talantlivy", completedAt:"2019", title:"Bessovestno Talantlivy University — ARMA Business Center", status:"Completed", kind:"Training space", description:"A flagship training center for beauty industry professionals.", details:"This project at ARMA Business Center was completed in 2019.", images:["/images/university/logo.jpg"]},
  {slug:"goga-nikabadze", completedAt:"09.2025", title:"Goga Nikabadze Boutique — Winzavod", status:"Completed", kind:"Commercial space · Boutique", description:"Refurbishment of the Goga Nikabadze boutique at Winzavod.", details:"Refurbishment of the Goga Nikabadze boutique at Winzavod.", images:["/images/goga-nikabadze/boutique-showroom.webp", "/images/goga-nikabadze/boutique-display.webp", "/images/goga-nikabadze/boutique-seating.webp", "/images/goga-nikabadze/boutique-window.webp"]},
  {slug:"istra", completedAt:"11.2026", title:"Country House — Istra", status:"Completed", kind:"Country house", description:"Country house refurbishment, including completion of ongoing works, furnishing and final interior finishes.", details:"We completed the renovation and fit-out of this country house. The interiors combine natural textures, distinctive flooring, wooden furniture and decorative lighting.", images:["/images/istra/living-room.jpeg", "/images/istra/dining-room.jpeg", "/images/istra/bathroom.jpeg", "/images/istra/entrance.jpeg", "/images/istra/floor-socket.jpeg"]},
  {slug:"novoe-letovo", title:"Novoye Letovo Apartments", status:"Completed", kind:"Apartment · 46 m²", description:"Full renovation of a 46 m² apartment.", details:"The gallery shows the kitchen, bathroom and hallway finishes, lighting and installation details. The wall paint is Little Greene, shade No. 231.", images:["/images/novoe-letovo/7488.webp", "/images/novoe-letovo/7487.webp", "/images/novoe-letovo/7489.webp", "/images/novoe-letovo/7492.webp", "/images/novoe-letovo/7494.webp", "/images/novoe-letovo/7490.webp", "/images/novoe-letovo/7493.webp", "/images/novoe-letovo/7491.webp", "/images/novoe-letovo/7496.webp", "/images/novoe-letovo/7495.webp", "/images/novoe-letovo/7524.webp", "/images/novoe-letovo/7525.webp", "/images/novoe-letovo/7526.webp", "/images/novoe-letovo/7527.webp", "/images/novoe-letovo/7528.webp", "/images/novoe-letovo/7529.webp", "/images/novoe-letovo/7541.webp", "/images/novoe-letovo/7542.webp", "/images/novoe-letovo/7544.webp"]},
  {slug:"luna", title:"LUNA Beauty Boutique — ARMA Business Center", status:"Completed", kind:"Commercial space", description:"Refurbishment of a commercial space near Kurskaya metro station.", details:"We refurbished LUNA Beauty Boutique at ARMA Business Center, with interiors finished in grey and yellow.", images:["/images/luna/interior.jpg"]},
];

export function generateStaticParams() { return projects.map(({slug}) => ({slug})); }

export async function generateMetadata({params}:{params:Promise<{slug:string}>}): Promise<Metadata> {
  const {slug} = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) return {};
  const ru = "/projects/" + slug + "/", en = "/en" + ru;
  return {title: project.title + " — Masterskaya Remonta", description: project.description, alternates: {canonical: en, languages: {ru, en}}};
}

export default async function ProjectPage({params}:{params:Promise<{slug:string}>}) {
  const {slug} = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return <main className="project-detail"><a href={basePath + "/en/#projects"}>← Back to projects</a><h1>Project not found</h1></main>;
  return <main className="project-detail">
    <header className="project-detail-header">
      <a href={basePath + "/en/"} aria-label="Home"><img src={basePath + "/images/logo-approved-horizontal.png"} alt="Masterskaya Remonta" /></a>
      <a href={basePath + "/en/#projects"}>← All projects</a>
    </header>
    <div className="project-detail-body">
      <p className="project-detail-eyebrow">PROJECT / {project.status.toUpperCase()}</p>
      <h1>{project.title}</h1>
      <div className="project-detail-meta"><span>{project.kind}</span><span>{project.status}</span>{project.completedAt && <span>Completed: {project.completedAt}</span>}</div>
      <p className="project-detail-lead">{project.description}</p>
      <h2>About the project</h2>
      <p>{project.details}</p>
      <h2>Photos</h2>
      {project.images.length ? <div className="project-detail-gallery-grid">{project.images.map((src,i) => <a href={basePath + src} target="_blank" rel="noopener noreferrer" key={src}><img src={basePath + src} alt={project.title + " — photo " + (i + 1)} loading="lazy" /></a>)}</div> : <p className="project-detail-empty">Photos will be published soon.</p>}
      <a className="project-detail-back" href={basePath + "/en/#projects"}>← Back to all projects</a>
    </div>
  </main>;
}
