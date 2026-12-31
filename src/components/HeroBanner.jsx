export function HeroBanner({ restaurant }) {
  return (
    <header>
      <div className="overflow-hidden bg-haldi">
        <div className="relative mx-auto max-w-7xl px-5 pt-10 pb-72 md:py-16 lg:px-8 lg:py-20">
          <div className="relative z-10 md:w-1/2">
            <h1 className="text-plum">
              <span lang="ur" dir="rtl" className="block w-fit font-urdu text-5xl leading-[2] whitespace-nowrap sm:text-6xl sm:leading-[2] lg:text-7xl lg:leading-[2] xl:text-8xl xl:leading-[2]">
                {restaurant.urduName}
              </span>
              <span className="mt-2 block text-4xl font-extrabold whitespace-nowrap sm:text-5xl xl:text-6xl">
                {restaurant.name}
              </span>
            </h1>
            <p className="mt-4 max-w-md text-2xl leading-snug text-ink">
              {restaurant.tagline}
            </p>
            <a
              href="#menu"
              className="mt-7 inline-block rounded-lg bg-plum px-6 py-3 text-lg font-bold text-white hover:bg-plum-dark"
            >
              See the menu
            </a>
            <p className="mt-6 text-lg font-medium text-ink">
              {restaurant.hours}, {restaurant.address}
            </p>
          </div>
          <img
            src="/dishes/hero.svg"
            alt="A bowl of nalli nihari with ginger, green chilli and lemon"
            className="absolute -bottom-52 left-1/2 w-[30rem] max-w-none -translate-x-1/2 md:top-1/2 md:bottom-auto md:left-[52%] md:w-[44rem] md:translate-x-0 md:-translate-y-1/2"
          />
        </div>
      </div>

      <div className="relative bg-plum-dark text-white">
        <ol className="mx-auto grid max-w-7xl gap-4 px-5 py-6 md:grid-cols-3 md:gap-8 lg:px-8">
          {restaurant.steps.map((step) => (
            <li key={step.time} className="flex items-baseline gap-3 text-lg">
              <span className="w-14 shrink-0 text-xl font-extrabold text-haldi">{step.time}</span>
              <span>{step.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </header>
  );
}
