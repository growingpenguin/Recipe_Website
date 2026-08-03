import { Link } from 'react-router-dom';
import { SmartImage } from '../components/SmartImage';
import { NewsletterSection } from '../components/NewsletterSection';
import { Rule } from '../components/primitives';
import { ArrowIcon } from '../components/icons';
import { usePageTitle } from '../hooks/usePageTitle';

const principles = [
  {
    title: 'Buy less, buy better',
    body: 'A single properly reared chicken will feed you three times and make a stock besides. We would rather cook one excellent ingredient simply than four indifferent ones elaborately.',
  },
  {
    title: 'Seasoning is a skill, not a step',
    body: 'Salt goes in at every stage, tasted each time. Acid at the end. Most home cooking that tastes flat is not missing an ingredient — it is missing attention at the right moment.',
  },
  {
    title: 'Technique travels, recipes do not',
    body: 'Learn to build a pan sauce and you have a hundred dinners. Learn one recipe for a pan sauce and you have one. We write the technique first wherever we can.',
  },
  {
    title: 'Approachable is not the same as easy',
    body: 'Some things worth cooking take ninety minutes and cannot be hurried. We will always tell you which those are, and why the time is doing something useful.',
  },
];

export function About() {
  usePageTitle('About');

  return (
    <>
      <header className="mx-auto max-w-7xl px-5 pt-14 pb-12 sm:px-8 sm:pt-20 lg:px-12">
        <p className="eyebrow mb-4">Our story</p>
        <h1 className="max-w-4xl text-5xl leading-[1.08] sm:text-6xl lg:text-7xl">
          A cooking journal that assumes you are capable
        </h1>
      </header>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SmartImage
                src="https://images.unsplash.com/photo-1583394293214-28a5b42f7f1e?auto=format&fit=crop&w=1000&q=75"
                alt="Portrait of the founding cook in a kitchen"
                fallbackLabel="Portrait — Elena Marchetti"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="aspect-4/5 w-full rounded-sm"
              />
              <div className="mt-6">
                <p className="font-display text-2xl">Elena Marchetti</p>
                <p className="mt-1 text-sm text-stone">Founder, cook, and writer</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[1.0625rem] leading-[1.8] text-charcoal-soft first-letter:float-left first-letter:mt-1 first-letter:mr-2 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.85] first-letter:text-brass">
              Gather &amp; Graze began in a rented flat with a temperamental oven and a stack of
              notebooks. I had spent four years cooking professionally — two of them on a pasta
              section in a kitchen that never once let me plate anything without checking it — and
              I had come home to find that almost nothing written for home cooks explained why
              anything worked.
            </p>
            <p className="mt-6 text-[1.0625rem] leading-[1.8] text-charcoal-soft">
              The recipes I found either assumed I knew everything or assumed I knew nothing. What
              was missing was the middle: the reasoning a good chef gives you when they lean over
              your shoulder and say, wait, take it off the heat first, the butter will split.
            </p>
            <p className="mt-6 text-[1.0625rem] leading-[1.8] text-charcoal-soft">
              So that is what this is. Every recipe on this site has been cooked at least four
              times in a domestic kitchen, on a domestic hob, with ingredients from an ordinary
              supermarket. Where a technique matters more than a recipe, I have written the
              technique instead and told you which dishes it unlocks.
            </p>

            <Rule className="my-12" />

            <h2 className="mb-4 text-3xl">The mission</h2>
            <p className="text-[1.0625rem] leading-[1.8] text-charcoal-soft">
              To make good cooking legible. Not simplified, not dumbed down, and never padded out
              with a life story before the ingredient list — just explained clearly enough that
              you could cook it again next week without opening the page.
            </p>

            <Rule className="my-12" />

            <h2 className="mb-8 text-3xl">What we believe about ingredients</h2>
            <ul className="space-y-8">
              {principles.map((principle) => (
                <li key={principle.title}>
                  <h3 className="mb-2 font-display text-xl">{principle.title}</h3>
                  <p className="text-[0.9375rem] leading-relaxed text-charcoal-soft">
                    {principle.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-beige-deep bg-ivory py-20">
        <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
          <p className="eyebrow mb-6">In short</p>
          <p className="font-display text-2xl leading-[1.5] sm:text-3xl">
            Good ingredients, treated with a little knowledge, need very little help. Most of
            cooking is learning what to leave alone.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link
              to="/recipes"
              className="group inline-flex items-center gap-2 rounded-full bg-charcoal px-7 py-3.5 text-sm font-medium text-cream transition-all duration-300 hover:bg-brass-deep"
            >
              Start with a recipe
              <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center rounded-full border border-beige-deep bg-cream px-7 py-3.5 text-sm font-medium text-charcoal transition-all duration-300 hover:border-brass hover:text-brass-deep"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
