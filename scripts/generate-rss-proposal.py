#!/usr/bin/env python3
"""
PROPOSAL ONLY — Optional RSS/XML Feed Generator for dishapyq.online
- Does NOT modify sitemap.xml or live routes automatically.
- Generates a preview feed to ./audit-reports/rss-preview.xml (or /rss.xml after user approval).
Usage: python3 scripts/generate-rss-proposal.py
"""
import re
import html
from pathlib import Path
from email.utils import format_datetime
from datetime import datetime, timezone

ROOT = Path(__file__).resolve().parent.parent
SITE = 'https://dishapyq.online'

def main():
    items = []
    for folder in ('news',):
        for p in sorted((ROOT / folder).glob('*.html')):
            if p.name == 'index.html':
                continue
            txt = p.read_text(encoding='utf-8', errors='replace')
            mt = re.search(r'<title>(.*?)</title>', txt, re.S | re.I)
            md = re.search(r'<meta\s+name="description"\s+content="([^"]*)"', txt, re.I)
            mc = re.search(r'<link\s+rel="canonical"\s+href="([^"]*)"', txt, re.I)
            mod = re.search(r'"dateModified"\s*:\s*"(\d{4}-\d{2}-\d{2})', txt)
            title = html.unescape(mt.group(1).strip()) if mt else p.stem
            desc = html.unescape(md.group(1).strip()) if md else ''
            link = mc.group(1).strip() if mc else f'{SITE}/{folder}/{p.stem}'
            dt = datetime.strptime(mod.group(1), '%Y-%m-%d').replace(tzinfo=timezone.utc) if mod else datetime.now(timezone.utc)
            items.append((dt, title, link, desc))

    items.sort(reverse=True)
    xml_items = '\n'.join(
        f"""    <item>
      <title>{html.escape(t)}</title>
      <link>{html.escape(l)}</link>
      <guid isPermaLink="true">{html.escape(l)}</guid>
      <description>{html.escape(d)}</description>
      <pubDate>{format_datetime(dt)}</pubDate>
    </item>"""
        for dt, t, l, d in items
    )

    rss = f"""<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>DISHA PYQ — Rajasthan Exam Guides</title>
    <link>{SITE}/</link>
    <description>Bilingual Rajasthan competitive-exam guides (RPSC, RSSB, RAS, CET, REET, Patwar, VDO).</description>
    <language>hi-IN</language>
    <atom:link href="{SITE}/rss.xml" rel="self" type="application/rss+xml" />
{xml_items}
  </channel>
</rss>
"""
    out = ROOT / 'audit-reports' / 'rss-preview.xml'
    out.write_text(rss, encoding='utf-8')
    print(f"Preview RSS written to {out} ({len(items)} items). Live /rss.xml NOT touched.")

if __name__ == '__main__':
    main()
