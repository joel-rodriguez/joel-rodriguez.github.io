import Image from "next/image";

export default function About() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-5 pb-20 pt-14 text-stone-300 md:px-8 md:pt-20">
      <header className="max-w-3xl border-b border-stone-700/60 pb-10">
        <p className="mb-4 text-sm text-orange-200">A little about me</p>
        <h1 className="font-serif text-4xl leading-tight tracking-tight text-stone-100 md:text-6xl">I’ve always liked figuring things out.</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-stone-400">The computer science part is my job. The curiosity came first.</p>
      </header>

      <article className="about-copy mt-10 max-w-none">
        <section className="max-w-3xl">
          <h2 className="mb-4 font-serif text-3xl text-stone-100">Work, and how I got here</h2>
          <p>I’m a University of Utah computer science graduate and a Software Engineer I at InComm Payments. I like work where I can follow a problem all the way through: learn the existing system, make a thoughtful change, and help get it safely into production.</p>
          <p>Recently that’s meant modernizing Spring applications, working through thousands of dependency and security findings, building microservices, and making tools that help developers deal with complicated work. One project I’m especially proud of is a GitHub Copilot plugin that reviews security findings, gives developers a concise summary, and prepares a deeper handoff for remediation. It can also be updated with the context that only a person close to the code can provide.</p>
          <p>College wasn’t a straight line from “I like computers” to “I know exactly what I want to build.” In my freshman and sophomore years, I tried a bunch of different things. I joined a research lab at the U and, for a while, felt pretty out of my depth. Research moved differently from class: the questions were less tidy, and sometimes you had to learn the background while you were already trying to make progress.</p>
        </section>

        <figure className="my-10 md:ml-8 md:w-[min(100%,48rem)]">
          <Image src="/images/about%20images/BeesGameResearch.jpeg" alt="University of Utah research lab group at a baseball game; Joel is wearing the black Angels cap." width={4032} height={3024} className="h-auto w-full rounded-sm border border-stone-700/60" sizes="(max-width: 768px) 100vw, 48rem" />
          <figcaption className="mt-2 text-sm text-stone-500">A lab outing at the ballpark. I’m in the black Angels cap.</figcaption>
        </figure>

        <section className="max-w-3xl">
          <p>I came away having learned a lot about academic research, robotics, and machine learning—and about being a beginner in a room full of things I didn’t know yet. I got better at asking questions, reading my way into a problem, and not panicking when the answer wasn’t obvious. I still use that feeling as a compass. If I’m a little out of my depth, there’s probably something good to learn.</p>
          <p>That’s the part of engineering I enjoy most: it gives me new things to understand, but also asks me to make those things useful and dependable for someone else.</p>
        </section>

        <section className="mt-16 border-t border-stone-700/60 pt-10">
          <p className="mb-3 text-sm text-orange-200">Away from the laptop</p>
          <h2 className="mb-6 font-serif text-3xl text-stone-100 md:text-4xl">A few important things</h2>
          <div className="grid items-start gap-8 md:grid-cols-[1fr_1.1fr]">
            <div>
              <p>I like hiking. Utah makes it easy to head out for a while, get some air, and come back with a clearer head. I also play Magic: The Gathering, where I enjoy the planning and the friendly rivalries as much as the cards themselves.</p>
              <p>Sports-wise, I contain multitudes: proud member of Bills Mafia (Go Bills!), huge Angels fan, and a major Utes fan. I’m not going to pretend to be impartial when any of those teams are playing.</p>
              <p>And at home there’s Kumo, my American Shorthair. I love that little guy very much. He’s excellent company and has no respect for my meeting schedule.</p>
            </div>
            <figure>
              <Image src="/images/about%20images/morePersonalPortrait.png" alt="Joel out hiking on a forest trail" width={1088} height={1360} className="h-auto max-h-[36rem] w-full rounded-sm object-cover" sizes="(max-width: 768px) 100vw, 42vw" />
              <figcaption className="mt-2 text-sm text-stone-500">One of my favorite ways to spend a free day.</figcaption>
            </figure>
          </div>
          <figure className="mt-8 max-w-xl">
            <Image src="/images/about%20images/Kumo.png" alt="Kumo, Joel's American Shorthair cat, riding in a cat backpack" width={767} height={575} className="h-auto w-full rounded-sm" sizes="(max-width: 768px) 100vw, 36rem" />
            <figcaption className="mt-2 text-sm text-stone-500">Kumo, ready for an adventure of his own.</figcaption>
          </figure>
          <p className="mt-8 flex items-center gap-3 text-base text-stone-400">Go Bills. <Image src="/images/about%20images/billslogo.png" alt="Buffalo Bills logo" width={1200} height={1200} className="h-9 w-9 object-contain" /></p>
        </section>
      </article>
    </main>
  );
}
