#!/usr/bin/env python3
"""Convert the advocate's .docx privacy policy into the app's two copies.

    python3 scripts/import-advocate-policy.py <path-to.docx>

Writes:
    docs/legal/privacy-policy-final.md   source of truth, and what the
                                         website embed is generated from
    src/data/privacy.ts                  the copy that ships in the binary

Why a converter rather than hand-transcription: the policy has to say the
same thing in three places — the document, the website and the app. Retyping
38,000 characters into a TypeScript literal is how they drift. Parsing the
document means the app's copy is the document, by construction.

The .docx is the authority. Edits belong in it, then re-run this.

Structure it expects, which is how Word exports this document:
    \t1.\tHEADING          a clause
    \t1.1\tbody            a numbered sub-clause
    \t   continuation      a wrapped line, appended to the previous one
    cell \x01 cell \x02    table cells and row ends
"""

from __future__ import annotations

import html
import json
import pathlib
import re
import sys
import zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
MD = ROOT / "docs/legal/privacy-policy-final.md"
TS = ROOT / "src/data/privacy.ts"

SMALL = {"and", "or", "of", "to", "the", "a", "for", "in", "this", "outside", "on"}
PROPER = {"india": "India", "dpdp": "DPDP"}


def heading(raw: str) -> str:
    """ALL CAPS heading -> sentence case, keeping proper nouns."""
    words = raw.strip().lower().split()
    out = []
    for i, w in enumerate(words):
        core = w.strip(",.")
        tail = w[len(core):]
        if core in PROPER:
            out.append(PROPER[core] + tail)
        elif i > 0 and core in SMALL:
            out.append(core + tail)
        else:
            out.append(core.capitalize() + tail)
    return " ".join(out)


CLAUSE = re.compile(r"^\t(\d+)\.\t(.+)$")
SUB = re.compile(r"^\t(\d+(?:\.\d+)+)\t(.+)$")


def extract(docx: pathlib.Path) -> str:
    xml = zipfile.ZipFile(docx).read("word/document.xml").decode("utf-8")
    xml = re.sub(r"</w:tc>", "\x01", xml)
    xml = re.sub(r"</w:tr>", "\x02", xml)
    xml = re.sub(r"</w:p>", "\n", xml)
    xml = re.sub(r"<w:tab[^>]*/>", "\t", xml)
    text = html.unescape(re.sub(r"<[^>]+>", "", xml))
    # A cell's text ends with a paragraph break before its \x01 marker, so the
    # first cell of a table sat on a line with no marker at all and was read
    # as prose. That dropped "Category" from the header, which left a
    # two-column table and silently discarded the Basis column — the policy
    # then labelled every purpose as its legal basis. Pull each cell onto
    # its marker so a whole table is one line.
    return text.replace("\n\x01", "\x01").replace("\n\x02", "\x02")


def rows(blob: str) -> list[list[str]]:
    """Split a run of table cells into rows."""
    out = []
    for row in blob.split("\x02"):
        cells = [c.replace("\n", " ").strip() for c in row.split("\x01") if c.strip()]
        if cells:
            out.append(cells)
    return out


def parse(text: str):
    """-> (preamble paragraphs, [(number, title, [block, ...]), ...])"""
    preamble: list[str] = []
    clauses: list[tuple[int, str, list]] = []
    pending_table: list[str] = []

    def flush_table(target: list):
        if not pending_table:
            return
        table = rows("".join(pending_table))
        pending_table.clear()
        if len(table) >= 2:
            # Every row should have as many cells as the header. A short row
            # means a cell was parsed as prose, which is how the Basis column
            # went missing once without anything failing.
            width = len(table[0])
            ragged = [i for i, r in enumerate(table) if len(r) != width]
            if ragged:
                raise SystemExit(
                    f"ERROR: table has {width} columns but rows {ragged} differ — "
                    "a cell was probably read as prose"
                )
            target.append({"kind": "table", "rows": table})

    for raw in text.split("\n"):
        line = raw.replace("\r", "")
        if not line.strip():
            continue

        if "\x01" in line or "\x02" in line:
            pending_table.append(line)
            continue

        target = clauses[-1][2] if clauses else preamble
        flush_table(target)

        m = CLAUSE.match(line)
        if m:
            clauses.append((int(m.group(1)), heading(m.group(2)), []))
            continue

        m = SUB.match(line)
        if m:
            clauses[-1][2].append({"kind": "p", "text": f"{m.group(1)} {m.group(2).strip()}"})
            continue

        body = line.strip()
        if clauses:
            blocks = clauses[-1][2]
            # A wrapped continuation of the previous paragraph.
            if blocks and blocks[-1]["kind"] == "p" and not re.match(r"^\d", body):
                blocks[-1]["text"] += " " + body
            else:
                blocks.append({"kind": "p", "text": body})
        else:
            preamble.append(body)

    flush_table(clauses[-1][2] if clauses else preamble)
    return preamble, clauses


def parts(preamble):
    """Pick the paragraphs out by what they say, not by position."""
    dates = next(p for p in preamble if p.startswith("Effective date"))
    applies = next(p for p in preamble if p.startswith("Applies to"))
    summary = next(p for p in preamble if p.startswith("In short"))
    return dates, applies, summary


def to_markdown(preamble, clauses) -> str:
    dates, applies, summary = parts(preamble)
    out = [preamble[0], "", dates, "", applies, "", "**" + summary + "**", "", "---", ""]
    for n, title, blocks in clauses:
        out.append(f"## {n}. {title}")
        out.append("")
        for b in blocks:
            if b["kind"] == "p":
                out.append(b["text"])
            else:
                head, *body = b["rows"]
                out.append("| " + " | ".join(head) + " |")
                out.append("|" + "---|" * len(head))
                for r in body:
                    r = r + [""] * (len(head) - len(r))
                    out.append("| " + " | ".join(r[: len(head)]) + " |")
            out.append("")
    return "\n".join(out).rstrip() + "\n"


def privacy_contact(clauses) -> str:
    """The address Clause 16 gives for privacy enquiries."""
    for n, _title, blocks in clauses:
        if n != 16:
            continue
        for b in blocks:
            if b["kind"] != "p":
                continue
            m = re.search(r"enquiries and requests:\s*([\w.+-]+@[\w.-]+?)\.?(?:\s|$)", b["text"])
            if m:
                return m.group(1)
    raise SystemExit("ERROR: no privacy contact found in Clause 16")


def to_ts(preamble, clauses, effective, updated) -> str:
    def blocks_src(blocks) -> str:
        parts = []
        for b in blocks:
            if b["kind"] == "p":
                parts.append("      { kind: \"p\", text: %s }," % json.dumps(b["text"]))
            else:
                head, *body = b["rows"]
                items = []
                for r in body:
                    term = r[0]
                    rest = " · ".join(
                        f"{head[i]}: {r[i]}" for i in range(1, min(len(r), len(head)))
                    )
                    items.append(
                        "          { term: %s, body: %s },"
                        % (json.dumps(term), json.dumps(rest))
                    )
                parts.append(
                    "      {\n        kind: \"defs\",\n        items: [\n%s\n        ],\n      },"
                    % "\n".join(items)
                )
        return "\n".join(parts)

    contact = privacy_contact(clauses)

    body = []
    for n, title, blocks in clauses:
        body.append(
            "  {\n    n: %d,\n    title: %s,\n    blocks: [\n%s\n    ],\n  },"
            % (n, json.dumps(title), blocks_src(blocks))
        )

    return f'''/**
 * The privacy policy, as data.
 *
 * GENERATED — do not edit by hand.
 *
 *   python3 scripts/import-advocate-policy.py <path-to.docx>
 *
 * The advocate's Word document is the authority. This file and
 * `docs/legal/privacy-policy-final.md` are both generated from it, and the
 * website embed is generated from the markdown, so the document, the site
 * and the binary cannot drift apart. Edit the .docx, then re-run.
 *
 * It ships inside the app rather than being fetched, because a policy you
 * can only read online is unreadable offline and breaks when the site moves
 * — and App Review Guideline 5.1.1(i) wants it reachable inside the app.
 */

/** A paragraph may carry **bold** runs; nothing else is marked up. */
export type Block =
  | {{ kind: "p"; text: string }}
  | {{ kind: "list"; items: string[] }}
  /** Term-and-body pairs. Replaces the document's tables, which a phone
   *  cannot render without horizontal scrolling. */
  | {{ kind: "defs"; items: {{ term: string; body: string }}[] }};

export type Clause = {{ n: number; title: string; blocks: Block[] }};

export const EFFECTIVE_DATE = {json.dumps(effective)};
export const LAST_UPDATED = {json.dumps(updated)};

export const POLICY_URL = "https://easewellness.org/privacy-policy";

/**
 * The version of the notice a person agreed to.
 *
 * DPDP section 6 requires consent to be specific and informed, which means a
 * record of *what* was agreed, not merely that something was. Tied to the
 * policy date so the two cannot drift: change the document's "last updated"
 * for a substantive edit and stored consent no longer matches, which is the
 * signal that fresh consent is needed.
 */
export const CONSENT_VERSION = LAST_UPDATED;

/**
 * The privacy contact, read from Clause 16 of the document rather than
 * typed here. It was hardcoded once and drifted: the onboarding notice
 * showed an address the policy did not mention anywhere, which is how a
 * grievance goes to a mailbox nobody reads.
 */
export const CONTACT_EMAIL = {json.dumps(contact)};

export const SUMMARY = {json.dumps(parts(preamble)[2].replace("In short. ", ""))};

export const PRIVACY_POLICY: Clause[] = [
{chr(10).join(body)}
];
'''


def main() -> int:
    if len(sys.argv) < 2:
        print(__doc__)
        return 2
    docx = pathlib.Path(sys.argv[1])
    preamble, clauses = parse(extract(docx))

    # "Effective date: 13 April 2026 · Last updated: 2 December 2026", with or
    # without the draft's square brackets. Failing loudly beats emitting "?",
    # which is what the bracket-only version did once the brackets came out.
    header = parts(preamble)[0]
    m = re.search(r"Effective date:\s*\[?([^·\[\]]+?)\]?\s*·\s*Last updated:\s*\[?([^\[\]]+?)\]?\s*$", header)
    if not m:
        print(f"  ERROR: cannot read dates from header: {header!r}")
        return 1
    effective, updated = m.group(1).strip(), m.group(2).strip()

    MD.write_text(to_markdown(preamble, clauses))
    TS.write_text(to_ts(preamble, clauses, effective, updated))

    print(f"clauses parsed : {len(clauses)}")
    print(f"effective      : {effective}")
    print(f"last updated   : {updated}")
    print(f"written        : {MD.relative_to(ROOT)}, {TS.relative_to(ROOT)}")
    missing = [n for n, _, b in clauses if not b]
    if missing:
        print(f"  WARNING: clauses with no body: {missing}")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
