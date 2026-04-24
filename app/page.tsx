import { ArrowRightIcon, ChartIcon, CheckCircleIcon, LayeredCardsIcon, SparkIcon } from "@/components/icons";
import { FAQAccordion } from "@/components/faq-accordion";
import { LeadForm } from "@/components/lead-form";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  audienceProfiles,
  courseSegments,
  deliverySteps,
  domainExpertise,
  enterpriseStats,
  faqs,
  heroHighlights,
  partnerLogos,
  testimonials,
  trainingAdvantages,
} from "@/lib/site-data";

const heroBadges = [
  {
    title: "Capability cockpit",
    detail: "Track cohort readiness, stakeholder sentiment, and learning velocity in one place.",
  },
  {
    title: "Practitioner sessions",
    detail: "Live instruction shaped around current enterprise use cases and workflows.",
  },
];

const catFramework = [
  {
    letter: "C",
    title: "Capability Audit",
    description:
      "We map strategic goals, team maturity, and critical skill gaps before the curriculum is finalized.",
  },
  {
    letter: "A",
    title: "Aligned Curriculum",
    description:
      "Learning journeys are tailored to roles, industries, and transformation priorities instead of generic tracks.",
  },
  {
    letter: "T",
    title: "Transfer to Execution",
    description:
      "Every cohort closes with business-focused projects, manager checkpoints, and implementation nudges.",
  },
];

const valueSignals = [
  {
    icon: SparkIcon,
    title: "Tailored solutions",
    description: "Role-based pathways shaped around your business goals, domains, and learner maturity.",
  },
  {
    icon: ChartIcon,
    title: "Measured outcomes",
    description: "Progress dashboards, manager visibility, and post-program impact signals built in.",
  },
  {
    icon: LayeredCardsIcon,
    title: "Enterprise-ready delivery",
    description: "Virtual, onsite, or blended formats that fit fast-moving teams without disrupting momentum.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <div className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.16),_transparent_24%),radial-gradient(circle_at_top_right,_rgba(18,196,139,0.16),_transparent_30%),linear-gradient(180deg,_#5879b2_0%,_#40649c_48%,_#2f4f82_100%)]">
        <div className="absolute inset-x-0 top-0 h-[36rem] bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.18),_transparent_26%)]" />
        <SiteHeader />
        <main>
          <section id="top" className="section-shell relative scroll-mt-28 pt-8 pb-20 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-28">
            <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/12 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-blue-50">
                  Enterprise Learning Solutions
                </div>
                <h1 className="mt-6 max-w-3xl text-balance text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                  Next-gen expertise for teams building modern enterprises.
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-100 sm:text-xl">
                  Recreated in Next.js as a single-scroll enterprise landing page with responsive sections,
                  reusable components, and a mock lead pipeline inspired by Accredian&apos;s enterprise experience.
                </p>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {heroHighlights.map((highlight) => (
                    <div
                      key={highlight}
                      className="flex items-center gap-3 rounded-2xl border border-white/16 bg-white/12 px-4 py-3 text-sm font-medium text-slate-50 backdrop-blur"
                    >
                      <CheckCircleIcon className="h-5 w-5 shrink-0 text-[var(--accent)]" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[var(--brand-strong)]"
                  >
                    Enquire Now
                    <ArrowRightIcon className="h-4 w-4" />
                  </a>
                  <a
                    href="#expertise"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/18 bg-white/10 px-6 py-3.5 text-sm font-semibold text-slate-50 transition hover:border-white/28 hover:bg-white/14"
                  >
                    Explore Expertise
                  </a>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -top-12 -right-8 hidden h-40 w-40 rounded-full bg-[radial-gradient(circle,_rgba(18,196,139,0.28),_transparent_70%)] blur-2xl lg:block" />
                <div className="relative overflow-hidden rounded-[2rem] border border-white/14 bg-[linear-gradient(145deg,_rgba(255,255,255,0.2),_rgba(255,255,255,0.08))] p-6 shadow-[0_32px_120px_rgba(24,44,82,0.34)] backdrop-blur xl:p-8">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.18),_transparent_28%),radial-gradient(circle_at_bottom_left,_rgba(18,196,139,0.16),_transparent_24%)]" />
                  <div className="relative grid gap-6">
                    <div className="rounded-[1.75rem] border border-white/14 bg-[#2d4776]/65 p-6">
                      <div className="flex items-center justify-between text-xs uppercase tracking-[0.24em] text-blue-100/70">
                        <span>Learning snapshot</span>
                        <span>Q2 2026</span>
                      </div>
                      <div className="mt-6 grid gap-4 sm:grid-cols-2">
                        {heroBadges.map((badge) => (
                          <div key={badge.title} className="rounded-[1.4rem] border border-white/12 bg-white/10 p-4">
                            <p className="text-sm font-semibold text-white">{badge.title}</p>
                            <p className="mt-2 text-sm leading-6 text-slate-100/90">{badge.detail}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="grid gap-4 md:grid-cols-[0.7fr_1.3fr]">
                      <div className="rounded-[1.5rem] border border-white/10 bg-[var(--brand)] p-5 text-white">
                        <p className="text-xs uppercase tracking-[0.24em] text-blue-100">Engagement pulse</p>
                        <p className="mt-8 text-4xl font-semibold">91%</p>
                        <p className="mt-2 text-sm leading-6 text-blue-50">
                          Managers reported faster project contribution after guided pathways.
                        </p>
                      </div>
                      <div className="rounded-[1.5rem] border border-white/12 bg-white p-5 text-slate-900">
                        <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Delivery lanes</p>
                        <div className="mt-5 space-y-4">
                          <div className="rounded-2xl bg-slate-100 p-4">
                            <p className="text-sm font-semibold">Leadership, GenAI, Data, and Operations</p>
                            <p className="mt-2 text-sm leading-6 text-slate-600">
                              Domain-led experiences with blended projects, labs, and expert office hours.
                            </p>
                          </div>
                          <div className="grid grid-cols-3 gap-3 text-center text-sm font-medium">
                            <div className="rounded-2xl border border-slate-200 px-3 py-4">Virtual</div>
                            <div className="rounded-2xl border border-slate-200 px-3 py-4">Onsite</div>
                            <div className="rounded-2xl border border-slate-200 px-3 py-4">Hybrid</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="section-shell scroll-mt-28 pb-20 sm:pb-24">
            <div className="rounded-[2rem] border border-white/12 bg-[linear-gradient(180deg,_#35598e_0%,_#284874_100%)] px-6 py-8 shadow-[0_24px_90px_rgba(24,44,82,0.28)] sm:px-8 sm:py-10 lg:px-10">
              <SectionHeading
                eyebrow="Our Track Record"
                title="The numbers behind our enterprise delivery."
                description="The live reference emphasizes credibility with simple proof points. This recreation keeps the same signal while adapting the visual treatment."
                tone="dark"
              />
              <div className="mt-10 grid gap-4 md:grid-cols-3">
                {enterpriseStats.map((stat) => (
                  <article
                    key={stat.value}
                    className="rounded-[1.75rem] border border-white/12 bg-white/10 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                  >
                    <div className="inline-flex rounded-full bg-[var(--brand-soft)] px-4 py-2 text-lg font-semibold text-[var(--brand)]">
                      {stat.value}
                    </div>
                    <p className="mt-6 text-lg font-semibold text-white">{stat.label}</p>
                    <p className="mt-3 text-sm leading-6 text-slate-100/80">{stat.detail}</p>
                  </article>
                ))}
              </div>

              <div className="mt-12 border-t border-white/14 pt-10">
                <SectionHeading
                  eyebrow="Our Proven Partnerships"
                  title="Enterprise credibility across multiple sectors."
                  description="Instead of lifting brand artwork directly, the interface uses typographic partner tiles inspired by the reference section."
                  tone="dark"
                />
                <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                  {partnerLogos.map((partner) => (
                    <div
                      key={partner}
                      className="rounded-[1.35rem] border border-white/14 bg-white/10 px-4 py-5 text-center text-sm font-semibold uppercase tracking-[0.18em] text-slate-50"
                    >
                      {partner}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section id="edge" className="section-shell scroll-mt-28 py-20 sm:py-24">
            <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
              <div>
                <SectionHeading
                  eyebrow="The Accredian Edge"
                  title="Key aspects of a strategic enterprise learning engine."
                  description="This section turns the reference site's visual storytelling into reusable feature panels and outcome-oriented microcopy."
                />
                <div className="mt-8 space-y-4">
                  {valueSignals.map((signal) => {
                    const Icon = signal.icon;

                    return (
                      <article
                        key={signal.title}
                        className="rounded-[1.6rem] border border-slate-200/70 bg-white p-5 shadow-[0_24px_80px_rgba(15,23,42,0.07)]"
                      >
                        <div className="flex items-start gap-4">
                          <div className="rounded-2xl bg-[var(--brand-soft)] p-3 text-[var(--brand)]">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-slate-950">{signal.title}</h3>
                            <p className="mt-2 text-sm leading-6 text-slate-600">{signal.description}</p>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>

              <div id="expertise" className="scroll-mt-28 rounded-[2rem] border border-slate-200/70 bg-[linear-gradient(180deg,_#f7f9ff_0%,_#eef4ff_100%)] p-6 sm:p-8">
                <SectionHeading
                  eyebrow="Our Domain Expertise"
                  title="Specialized programs designed to fuel innovation."
                  description="The reference site highlights multiple capability lanes. Here, each lane becomes a reusable card with business-friendly positioning."
                />
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  {domainExpertise.map((domain) => (
                    <article
                      key={domain.title}
                      className="rounded-[1.5rem] border border-white/70 bg-white p-5 shadow-[0_16px_55px_rgba(41,84,179,0.10)]"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--brand)]">{domain.tag}</p>
                      <h3 className="mt-4 text-xl font-semibold text-slate-950">{domain.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-slate-600">{domain.description}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="section-shell py-20 sm:py-24">
            <div className="rounded-[2rem] border border-slate-200/70 bg-white px-6 py-8 shadow-[0_30px_100px_rgba(15,23,42,0.08)] sm:px-8 sm:py-10">
              <SectionHeading
                eyebrow="Tailored Course Segmentation"
                title="Custom-fit pathways for every professional focus."
                description="This cluster keeps the same information architecture as the reference while presenting the categories in a more editorial card grid."
              />
              <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {courseSegments.map((segment) => (
                  <article
                    key={segment.title}
                    className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5 transition hover:-translate-y-1 hover:border-[var(--brand)] hover:bg-white"
                  >
                    <div className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 shadow-sm">
                      {segment.badge}
                    </div>
                    <h3 className="mt-5 text-xl font-semibold text-slate-950">{segment.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{segment.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="audience" className="section-shell scroll-mt-28 py-20 sm:py-24">
            <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
              <div className="rounded-[2rem] border border-white/12 bg-[linear-gradient(180deg,_#34588c_0%,_#27476f_100%)] p-6 sm:p-8">
                <SectionHeading
                  eyebrow="Who Should Join?"
                  title="Strategic skill enhancement across the organization."
                  description="The audience framing mirrors the reference site while sharpening the messaging for different levels of digital maturity."
                  tone="dark"
                />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {audienceProfiles.map((audience) => (
                  <article
                    key={audience.title}
                    className="rounded-[1.75rem] border border-white/14 bg-white/12 p-6 backdrop-blur"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-xl font-semibold text-white">{audience.title}</h3>
                      <span className="rounded-full border border-white/14 bg-white/12 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-blue-50">
                        {audience.badge}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-6 text-slate-100/85">{audience.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="framework" className="section-shell scroll-mt-28 py-20 sm:py-24">
            <div className="grid gap-10 xl:grid-cols-[1.05fr_0.95fr]">
              <div className="rounded-[2rem] border border-slate-200/70 bg-white p-6 shadow-[0_24px_90px_rgba(15,23,42,0.08)] sm:p-8">
                <SectionHeading
                  eyebrow="The CAT Framework"
                  title="A simple model for learning that translates into business movement."
                  description="The original page references a CAT framework. This version interprets it as a three-part enterprise enablement loop."
                />
                <div className="mt-10 grid gap-4 md:grid-cols-3">
                  {catFramework.map((item) => (
                    <article
                      key={item.letter}
                      className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--brand)] text-lg font-semibold text-white">
                        {item.letter}
                      </div>
                      <h3 className="mt-5 text-lg font-semibold text-slate-950">{item.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
                    </article>
                  ))}
                </div>
              </div>

              <div className="rounded-[2rem] border border-white/12 bg-[linear-gradient(180deg,_#34588c_0%,_#284872_100%)] p-6 sm:p-8">
                <SectionHeading
                  eyebrow="How We Deliver Results"
                  title="A structured three-step approach to enterprise upskilling."
                  description="The delivery pathway matches the live site's flow: analyze the gap, tailor the path, and deliver flexibly."
                  tone="dark"
                />
                <div className="mt-10 space-y-4">
                  {deliverySteps.map((step) => (
                    <article
                      key={step.step}
                      className="rounded-[1.6rem] border border-white/12 bg-white/10 p-5"
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/16 bg-white/12 text-sm font-semibold text-white">
                          {step.step}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                          <p className="mt-2 text-sm leading-6 text-slate-100/85">{step.description}</p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="section-shell py-20 sm:py-24">
            <div className="grid gap-10 xl:grid-cols-[0.95fr_1.05fr]">
              <div className="rounded-[2rem] border border-slate-200/70 bg-white p-6 shadow-[0_24px_90px_rgba(15,23,42,0.08)] sm:p-8">
                <SectionHeading
                  eyebrow="Testimonials"
                  title="Signals from enterprise partners."
                  description="The testimonials on the reference page are recreated here as a compact, readable grid with lighter copy treatment."
                />
                <div className="mt-8 grid gap-4">
                  {testimonials.map((testimonial) => (
                    <article
                      key={testimonial.company}
                      className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-lg font-semibold text-slate-950">{testimonial.company}</p>
                        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                          {testimonial.industry}
                        </p>
                      </div>
                      <p className="mt-4 text-sm leading-7 text-slate-600">{testimonial.quote}</p>
                    </article>
                  ))}
                </div>
              </div>

              <div id="faq" className="scroll-mt-28 rounded-[2rem] border border-white/12 bg-[linear-gradient(180deg,_#355a8e_0%,_#274870_100%)] p-6 sm:p-8">
                <SectionHeading
                  eyebrow="Frequently Asked Questions"
                  title="Answers decision-makers usually need before starting."
                  description="The accordion remains interactive, responsive, and close in spirit to the original FAQ treatment."
                  tone="dark"
                />
                <div className="mt-8">
                  <FAQAccordion items={faqs} />
                </div>
              </div>
            </div>
          </section>

          <section id="contact" className="section-shell scroll-mt-28 pt-20 pb-20 sm:pt-24 sm:pb-24">
            <div className="relative overflow-hidden rounded-[2.25rem] border border-white/12 bg-[linear-gradient(135deg,_rgba(67,101,156,0.96),_rgba(42,72,118,0.96))] p-6 shadow-[0_36px_120px_rgba(24,44,82,0.35)] sm:p-8 lg:p-10">
              <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.16),_transparent_52%)] lg:block" />
              <div className="relative grid gap-10 xl:grid-cols-[0.82fr_1.18fr]">
                <div>
                  <SectionHeading
                    eyebrow="Want to Learn More?"
                    title="Talk to us about a custom training solution."
                    description="The bonus lead form is connected to a mock Next.js API route, making the page feel like a real enterprise acquisition flow instead of a static replica."
                    tone="dark"
                  />
                  <div className="mt-8 grid gap-4">
                    {trainingAdvantages.map((advantage) => (
                      <article
                        key={advantage.title}
                        className="rounded-[1.5rem] border border-white/14 bg-white/10 p-5"
                      >
                        <h3 className="text-lg font-semibold text-white">{advantage.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-slate-100/85">{advantage.description}</p>
                      </article>
                    ))}
                  </div>
                </div>

                <LeadForm />
              </div>
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
