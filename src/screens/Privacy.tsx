import { Fragment } from "react";
import { ArrowLeft, ExternalLink, ShieldCheck } from "lucide-react";
import { Eyebrow } from "@/components/ui";
import {
  EFFECTIVE_DATE,
  LAST_UPDATED,
  POLICY_URL,
  PRIVACY_POLICY,
  SUMMARY,
  type Block,
} from "@/data/privacy";

/**
 * The privacy policy, readable inside the app.
 *
 * Health apps get rejected under Guideline 5.1.1(i) when the policy is only a
 * URL in App Store Connect, and a link out to a website fails exactly when
 * someone most wants to check it — offline, or after the site moves. So the
 * text ships in the binary and the external link is offered as a courtesy
 * rather than relied on.
 *
 * The one piece of real engineering here is `Inline`: the content carries
 * **bold** runs and nothing else, which is small enough to split by hand and
 * saves pulling a markdown renderer (and its `dangerouslySetInnerHTML`) into
 * a screen that displays a legal document.
 */

/** Render the **bold** runs in a string. Odd segments are the emphasised ones. */
function Inline({ text }: { text: string }) {
  const parts = text.split("**");
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold text-pearl">
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        if (block.kind === "p") {
          return (
            <p key={i} className="mt-3 text-[13.5px] leading-[1.65] text-silk">
              <Inline text={block.text} />
            </p>
          );
        }
        if (block.kind === "list") {
          return (
            <ul key={i} className="mt-3 space-y-2">
              {block.items.map((item, j) => (
                <li key={j} className="flex gap-2.5 text-[13.5px] leading-[1.65] text-silk">
                  <span aria-hidden className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-gloss" />
                  <span>
                    <Inline text={item} />
                  </span>
                </li>
              ))}
            </ul>
          );
        }
        return (
          <dl key={i} className="mt-3 space-y-3">
            {block.items.map((item, j) => (
              <div key={j} className="rounded-2xl border border-veil bg-slate/60 p-3.5">
                <dt className="text-[12.5px] font-semibold text-pearl">{item.term}</dt>
                <dd className="mt-1 text-[13px] leading-[1.6] text-ash">
                  <Inline text={item.body} />
                </dd>
              </div>
            ))}
          </dl>
        );
      })}
    </>
  );
}

export default function Privacy({ onBack }: { onBack: () => void }) {
  return (
    <div className="mx-auto w-full max-w-md px-5 pb-[calc(var(--safe-bottom)+40px)] pt-5">
      <button
        onClick={onBack}
        className="flex min-h-[44px] items-center gap-2 text-[13px] font-semibold text-ash transition-colors hover:text-pearl"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <span className="mt-4 flex h-14 w-14 items-center justify-center rounded-full bg-gloss-veil text-gloss">
        <ShieldCheck className="h-6 w-6" />
      </span>

      <Eyebrow>Privacy policy</Eyebrow>
      <h1 className="display-xl lit mt-2 text-[38px] leading-[1.05]">What we do with your data.</h1>
      <p className="mt-3 text-[12px] text-dusk">
        Effective {EFFECTIVE_DATE} · Last updated {LAST_UPDATED}
      </p>

      <div className="mt-6 rounded-[22px] border border-veil-strong bg-gloss-veil/40 p-4">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-gloss">In short</p>
        <p className="mt-2 text-[13.5px] leading-[1.65] text-silk">{SUMMARY}</p>
      </div>

      {PRIVACY_POLICY.map((clause) => (
        <section key={clause.n} className="mt-8">
          <h2 className="display text-[19px] text-pearl">
            {clause.n}. {clause.title}
          </h2>
          <Blocks blocks={clause.blocks} />
        </section>
      ))}

      <a
        href={POLICY_URL}
        target="_blank"
        rel="noreferrer"
        className="mt-10 inline-flex min-h-[44px] items-center gap-1.5 text-[13px] font-semibold text-plasma-bright underline underline-offset-4"
      >
        Read this online
        <ExternalLink className="h-3.5 w-3.5" />
      </a>

      <p className="mt-6 text-[11.5px] leading-relaxed text-dusk">
        Ease is not a medical device and does not diagnose or treat any condition.
      </p>
    </div>
  );
}
