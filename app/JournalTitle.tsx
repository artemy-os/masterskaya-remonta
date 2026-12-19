const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function JournalTitle({ english = false, level = "h1" }: { english?: boolean; level?: "h1" | "h2" }) {
  const Heading = level;
  const mascot = <img className="journal-mascot" src={basePath + "/images/worker_small.webp"} alt="" width={105} height={179} />;
  return (
    <Heading className={english ? "journal-title" : "journal-title journal-title-ru"}>
      {english ? <span className="journal-title-word">News{mascot}</span> :
        <span className="journal-title-word journal-title-word-first">Новости Мастерской ремонта{mascot}</span>}
    </Heading>
  );
}
