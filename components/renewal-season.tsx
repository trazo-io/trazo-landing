import Link from "next/link"
import { CalendarClock } from "lucide-react"

/**
 * Renewal-season deadline block.
 *
 * The site previously carried no deadline of any kind, which left the whole pitch resting on
 * "your buyers can see your practices" — a hook 4-5 growers in discovery explicitly rejected
 * ("my certification already satisfies my buyers"). What those growers DO have is a certifier
 * with a date on it, so this section leads with dates rather than benefits.
 *
 * Every date below is published by the certifier or agency named. They vary by operation and
 * change year to year, so the closing line tells growers to confirm their own: a wrong date
 * presented confidently is worse than no date at all.
 *
 * 2026-09-25: "CCOF begins renewals November 3" was CCOF's 2025 date (its notice was published
 * 2025-10-29 for the 2026 cycle), so it now reads "early November" with the year stated. MOSA is
 * left out because it publishes two conflicting deadlines; add it back only once one is confirmed.
 *
 * 2026-12-23: the OCCSP row said December 31, 2026 for the 2025 and 2026 program years. A final
 * rule (91 FR 83966, December 21, 2026, effective that day) moved it to March 31, 2027 at FSA
 * county offices; a state agency may set an earlier date. The row now sits below the annual
 * updates so the list stays in date order, and it no longer mentions COG Pro.
 *
 * 2026-12-31: the row gave the new deadline without the funding limit. 7 CFR 1417.9(d) (final
 * rule, 91 FR 40859, 40864, July 6, 2026) says payments are first come, first served until all
 * available funds are expended, and that an application received after they are expended will
 * not be paid. Our reading: three more months to apply make that limit matter more, so the row
 * states it and tells the grower to apply early. "Can still be claimed at once" became "you can
 * still apply for both years": the December rule extends the time to apply, not payment.
 *
 * The Common OSP paragraph uses the only permitted claim shape: USDA posted an OPTIONAL standard,
 * adoption is each certifier's decision, so we say "if your certifier adopts it — ask them" and
 * never "your certifier is moving to it."
 */

const milestones = [
  {
    when: "Early November",
    what: "Renewal packets and annual-update forms go out",
    detail:
      "CCOF renewal packages arrive in early November (November 3 in 2025). Oregon Tilth posts renewal forms at the start of November, and for OTCO the renewal application is the OSP update.",
  },
  {
    when: "January – April",
    what: "Annual updates are due",
    detail:
      "CCOF January 1 · Oregon Tilth January 1 or April 1 (assigned by Tilth) · PCO January 15 · OEFFA February 15 · NOFA-NY February 28 · WSDA March 1.",
  },
  {
    when: "March 31, 2027",
    what: "OCCSP application deadline for 2025 and 2026",
    detail:
      "The USDA Organic Certification Cost Share Program reimburses up to 75% of your certification costs, capped at $750 per scope. For the 2025 and 2026 program years (fees paid October 1, 2024 through September 30, 2026) the deadline was December 31, 2026 until a rule published December 21, 2026 moved it to March 31, 2027 at FSA county offices, so you can still apply for both years. A state agency may close earlier: ask yours. Payments are first come, first served until the available funds are spent. An application received after the funds are spent is not paid, even if it arrives before the deadline, so apply early. From the 2027 program year on, the deadline is December 31 after the program year ends.",
  },
  {
    when: "April – November",
    what: "Inspection season",
    detail:
      "Inspections happen when your fields can be observed. Whatever you did not write down during the season is what you will be reconstructing from memory.",
  },
]

export function RenewalSeason() {
  return (
    <section className="border-y border-border bg-secondary/30 py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1">
            <CalendarClock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            <span className="text-xs font-medium text-primary">The organic paperwork year</span>
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Your certifier already has the dates. Here they are.
          </h2>
          <p className="mt-4 text-pretty leading-[1.8] text-muted-foreground">
            Organic recordkeeping is not a year-round chore with no end. It is a handful of
            deadlines you either walk into prepared or scramble to meet.
          </p>
        </div>

        <ol className="mt-12 space-y-4">
          {milestones.map((m) => (
            <li
              key={m.when}
              className="grid gap-2 rounded-xl border border-border bg-background p-6 sm:grid-cols-[9rem_1fr] sm:gap-6"
            >
              <div className="font-semibold text-primary">{m.when}</div>
              <div>
                <p className="font-medium text-foreground">{m.what}</p>
                <p className="mt-1 leading-[1.7] text-muted-foreground">{m.detail}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 rounded-xl border border-border bg-background p-6">
          <h3 className="font-semibold text-foreground">
            And there is a new form in the mix
          </h3>
          <p className="mt-2 leading-[1.8] text-muted-foreground">
            In 2026 the USDA posted a <strong className="text-foreground">Common Organic System
            Plan</strong>, a standard OSP template set that certifiers may adopt. It is optional,
            and whether your certifier uses it is their decision, so ask them. If they do, Trazo
            generates its § 11 records section and its four attachment forms as Excel
            workbooks, filled in from the events you logged. You review, correct and sign them:
            you are the author of your plan, not us.
          </p>
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Dates are as published by each certifier and can differ for your operation:{" "}
          <Link href="/contact" className="underline underline-offset-4">
            confirm yours with your certifier
          </Link>
          .
        </p>
      </div>
    </section>
  )
}
