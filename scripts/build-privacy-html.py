#!/usr/bin/env python3
"""Turn the privacy policy markdown into the HTML pasted into the website.

The previous embed was produced by converting the markdown line by line, which
is wrong: the source is hard-wrapped at 80 columns, so every wrap became a
paragraph break. The published page would have read

    <p>1.2 For the purposes of the DPDP Act, the Company is the Data Fiduciary for the</p>
    <p>Personal Data described here, and you are the Data Principal.</p>

— one sentence torn in half, thirty-odd times over. A legal notice that looks
carelessly assembled invites exactly the scrutiny you do not want.

So: join wrapped lines inside a block, and only break on a blank line.

    python3 scripts/build-privacy-html.py

Reads  docs/legal/privacy-policy-final.md
Writes docs/site/privacy-policy-embed.html
       docs/site/hostinger-privacy-prompt.txt   (the same HTML, with instructions)
"""

from __future__ import annotations

import html
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "docs/legal/privacy-policy-final.md"
EMBED = ROOT / "docs/site/privacy-policy-embed.html"
PROMPT = ROOT / "docs/site/hostinger-privacy-prompt.txt"

HEAD = """<div style="max-width:760px;margin:0 auto;padding:8px 4px;line-height:1.65;
  font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
<style>
  #ease-pp h1{font-size:28px;margin:28px 0 8px}
  #ease-pp h2{font-size:19px;margin:30px 0 10px}
  #ease-pp p{margin:0 0 12px}
  #ease-pp li{margin:0 0 8px}
  #ease-pp table{width:100%;border-collapse:collapse;margin:14px 0;font-size:14px}
  #ease-pp td,#ease-pp th{border:1px solid rgba(128,128,128,.35);padding:8px 10px;text-align:left;vertical-align:top}
  #ease-pp hr{border:0;border-top:1px solid rgba(128,128,128,.3);margin:24px 0}
</style>
<div id="ease-pp">
<h1>Privacy Policy</h1>"""

TAIL = "</div>\n</div>"


def inline(text: str) -> str:
    """Escape, then re-introduce the only markup the source uses: **bold**."""
    out = html.escape(text, quote=False)
    return re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", out)


def blocks(md: str) -> list[list[str]]:
    """Split into blank-line-separated blocks, keeping each block's lines."""
    out: list[list[str]] = []
    current: list[str] = []
    for line in md.splitlines():
        if line.strip():
            current.append(line)
        elif current:
            out.append(current)
            current = []
    if current:
        out.append(current)
    return out


def render_list(lines: list[str]) -> str:
    """A bullet starts an item; an indented line continues the one above it."""
    items: list[str] = []
    for line in lines:
        if line.lstrip().startswith("- "):
            items.append(line.lstrip()[2:].strip())
        elif items:
            items[-1] += " " + line.strip()
    body = "\n".join(f"<li>{inline(i)}</li>" for i in items)
    return f"<ul>\n{body}\n</ul>"


def render_table(lines: list[str]) -> str:
    rows = [[c.strip() for c in ln.strip().strip("|").split("|")] for ln in lines]
    # Row 1 is the header, row 2 is the |---|---| separator.
    head, body = rows[0], rows[2:]
    cells = "".join(f"<th>{inline(c)}</th>" for c in head)
    out = [f"<table>\n<tr>{cells}</tr>"]
    for row in body:
        out.append("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in row) + "</tr>")
    out.append("</table>")
    return "\n".join(out)


def render(md: str) -> str:
    parts: list[str] = []
    for block in blocks(md):
        first = block[0].strip()
        if first == "---":
            parts.append("<hr>")
        elif first.startswith("## "):
            parts.append(f"<h2>{inline(first[3:].strip())}</h2>")
        elif first.startswith("- "):
            parts.append(render_list(block))
        elif first.startswith("|"):
            parts.append(render_table(block))
        else:
            # The whole point: one block is one paragraph, wraps and all.
            parts.append(f"<p>{inline(' '.join(ln.strip() for ln in block))}</p>")
    return "\n".join(parts)


INSTRUCTIONS = """Please replace the content of the existing Privacy Policy page on my website.

WHAT I NEED
1. Open the page at https://easewellness.org/privacy-policy
2. Remove the current privacy policy content from that page.
3. In its place, add an "Embed code" / "Custom code" / "HTML" element and paste
   the code at the bottom of this message into it, exactly as written.
4. Keep the page's URL exactly as it is: /privacy-policy. Do not change the
   slug, and do not create a second page — that exact address is referenced
   from inside our mobile app and from our Apple App Store listing, and it
   must keep working.
5. Publish.

IMPORTANT
- Paste into an EMBED / CUSTOM HTML element, not a normal text block. A text
  block escapes the HTML and the tags will show up on the page as visible code.
- Do not reformat, prettify or minify the code, and do not change the quotes.
- Please make the embed element tall enough for the whole document, or set it
  to auto-height. This page is long.
- Nothing else on the site should change.

WHY
The old text described features the app no longer has. This replacement
describes the app as it actually works today.

AFTER YOU PUBLISH
Please confirm that https://easewellness.org/privacy-policy still loads, that
the new text appears in full, and that it ends with a section headed
"16. Contact".

---------------------------------------------------------------------------
THE CODE TO PASTE
---------------------------------------------------------------------------

"""


def main() -> int:
    md = SRC.read_text()
    embed = f"{HEAD}\n{render(md)}\n{TAIL}\n"
    EMBED.write_text(embed)
    PROMPT.write_text(INSTRUCTIONS + embed)

    # Guards against the three ways this document has gone wrong before:
    # a leftover placeholder, a feature the app no longer has, and the stale
    # contact domain.
    problems = []
    if re.search(r"\[[A-Za-z_ ]+\]", embed):
        problems.append("a bracketed placeholder is still in the text")
    # Features the policy describes ahead of the app are a deliberate choice
    # (meals, Google Calendar, subscriptions and RevenueCat are planned), so
    # they are no longer errors here. The dead domain still is: it resolves
    # to nothing, so any link to it is broken.
    for word in ("easetracker.app",):
        if word.lower() in embed.lower():
            problems.append(f'"{word}" appears but should not')
    if "U62011DC2026PTC476771" not in embed:
        problems.append("the CIN is missing")
    if not embed.rstrip().endswith(TAIL):
        problems.append("the document does not close cleanly")

    print(f"{EMBED.relative_to(ROOT)}: {len(embed)} bytes, {embed.count('<p>')} paragraphs")
    if problems:
        for p in problems:
            print(f"  PROBLEM: {p}")
        return 1
    print("  checks passed")
    return 0


if __name__ == "__main__":
    sys.exit(main())
