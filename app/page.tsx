import { experience, profile, projects, stack } from "./data";
import SplashScreen from "./SplashScreen";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-ink/15 py-10 sm:grid-cols-[10rem_1fr]">
      <h2 className="text-lg font-bold">{title}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

const link = "font-bold text-mark underline underline-offset-4";

export default function Home() {
  return (
    <>
      <SplashScreen />
      <main className="mx-auto max-w-3xl px-6 py-16">
      <header className="pb-14">
        <p className="text-soft">{profile.name}, {profile.role}</p>
        <h1 className="my-6 text-6xl font-bold leading-none tracking-tight sm:text-8xl">
          Question everything.
        </h1>
        <p className="max-w-xl text-xl text-soft">{profile.intro}</p>
        <nav className="mt-6 flex flex-wrap gap-6">
          <a className={link} href={`mailto:${profile.email}`}>Email me</a>
          <a className={link} href={profile.github}>GitHub</a>
          <a className={link} href={profile.linkedin}>LinkedIn</a>
        </nav>
      </header>

      <Section title="Projects">
        {projects.map((p) => (
          <article key={p.title}>
            <a className={link} href={p.link}>{p.title}</a>
            <p className="text-soft">{p.text}</p>
          </article>
        ))}
      </Section>

      <Section title="Stack">
        {Object.entries(stack).map(([group, items]) => (
          <p key={group}><strong>{group}:</strong> <span className="text-soft">{items}</span></p>
        ))}
      </Section>

      <Section title="Experience">
        {experience.map((e) => (
          <p key={e.title}>
            <strong>{e.title}</strong>, {e.place} <span className="block text-soft">{e.time}</span>
          </p>
        ))}
      </Section>

      <Section title="Education">
        <p>Sunderdeep Engineering College, Ghaziabad</p>
      </Section>
      </main>
    </>
  );
}
