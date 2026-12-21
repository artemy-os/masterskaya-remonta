const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function JournalTitle({ english = false, level = "h1" }: { english?: boolean; level?: "h1" | "h2" }) {
  const Heading = level;
  const mascot = <img className="journal-mascot" src={basePath + "/images/worker-clean.webp"} alt="" width={210} height={360} />;
  return (
    <Heading className="journal-title">
      {!english && <>Новости Мастерской{" "}</>}
      <span className="journal-title-tail"><span>{english ? "News" : "ремонта"}</span>{mascot}</span>
    </Heading>
  );
}
