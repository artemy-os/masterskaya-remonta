const greetings = {
  ru: {
    title: "С наступающим новым 2027 годом!",
    thanks: "Спасибо за доверие!",
    wishes: "Желаем вам и вашим близким здоровья, счастья, тепла и уюта в новом 2027 году! Пусть в доме будет комфорт, гармония и только приятные перемены!",
    breakNotice: "Наш коллектив уходит на новогодние каникулы и возобновит работу в 2027 году после праздников.",
  },
  en: {
    title: "Happy New Year 2027!",
    thanks: "Thank you for your trust!",
    wishes: "Wishing you and your loved ones health, happiness, warmth and comfort in 2027! May your home be filled with harmony and wonderful changes!",
    breakNotice: "Our team is taking a New Year break and will resume work in 2027 after the holidays.",
  },
};

export function NewYearDecorations({ image }: { image: string }) {
  return (
    <div className="new-year-sparkles" aria-hidden="true">
      <img className="new-year-ornaments" src={image} alt="" width={1024} height={1536} />
      <span className="new-year-snowflake">❄</span>
      <span className="new-year-snowflake">❄</span>
      <span className="new-year-snowflake">❅</span>
      <span className="new-year-snowflake">❄</span>
      <span className="new-year-snowflake">❆</span>
      <span className="new-year-snowflake">❄</span>
    </div>
  );
}

export default function NewYearGreeting({ language }: { language: keyof typeof greetings }) {
  const { title, thanks, wishes, breakNotice } = greetings[language];

  return (
    <section className="new-year-greeting" aria-labelledby="new-year-title">
      <h2 id="new-year-title">{title}</h2>
      <p className="new-year-thanks">{thanks}</p>
      <p>{wishes}</p>
      <div className="new-year-separator" aria-hidden="true">❄</div>
      <p className="new-year-break">{breakNotice}</p>
    </section>
  );
}
