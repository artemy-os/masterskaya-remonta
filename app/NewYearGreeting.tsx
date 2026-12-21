const greetings = {
  ru: {
    title: "С наступающим 2027 годом!",
    wishes: "Спасибо, что доверяете нам свои дома. Желаем вам и вашим близким здоровья, радости и уюта в новом году!",
    breakNotice: "Наш коллектив уходит на новогодние каникулы и возобновит работу в 2027 году после праздников.",
  },
  en: {
    title: "Happy New Year 2027!",
    wishes: "Thank you for trusting us with your homes. Wishing you and your loved ones good health, joy and a cosy home in the year ahead!",
    breakNotice: "Our team is taking a New Year break and will resume work in 2027 after the holidays.",
  },
};

export default function NewYearGreeting({ language }: { language: keyof typeof greetings }) {
  const { title, wishes, breakNotice } = greetings[language];

  return (
    <section className="new-year-greeting" aria-labelledby="new-year-title">
      <h2 id="new-year-title">{title}</h2>
      <p>{wishes}</p>
      <p className="new-year-break">{breakNotice}</p>
    </section>
  );
}
