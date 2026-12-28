#!/usr/bin/env python3
"""
READ-ONLY Freshness, Visible Date & Sitemap Parity Audit Script (Part 1 Proposal)
- Never edits any HTML, XML, JSON, or Cloudflare file.
- Flags pages missing visible Published/Last Updated dates or stale years with [REVIEW].
Usage: python3 scripts/check-freshness-readonly.py
"""
import re
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SKIP_DIRS = {'.git', 'article-backups', 'audit-reports', 'keyword-plans', 'article-drafts', 'article-images', 'offpage-reports', 'docs', '.github', 'scripts'}

def main():
    print("=== READ-ONLY FRESHNESS & SITEMAP AUDIT ===")
    tree = ET.parse(ROOT / 'sitemap.xml')
    ns = {'sm': 'http://www.sitemaps.org/schemas/sitemap/0.9'}
    sm_entries = []
    for u in tree.findall('sm:url', ns):
        loc = u.find('sm:loc', ns).text.strip()
        lm = u.find('sm:lastmod', ns).text.strip() if u.find('sm:lastmod', ns) is not None else 'MISSING'
        sm_entries.append((loc, lm))
    print(f"Sitemap URLs: {len(sm_entries)}")

    missing_vis_date = []
    stale_year_flags = []
    canonical_mismatches = []

    for loc, lm in sm_entries:
        rel = loc.replace('https://dishapyq.online', '')
        fp = ROOT / ('index.html' if rel in ('', '/') else (rel.lstrip('/') + 'index.html' if rel.endswith('/') else rel.lstrip('/') + '.html'))
        if not fp.exists():
            print(f"[REVIEW] Missing on disk: {loc}")
            continue
        txt = fp.read_text(encoding='utf-8', errors='replace')
        mc = re.search(r'<link[^>]+rel=["\']canonical["\'][^>]+href=["\']([^"\']+)["\']', txt, re.I)
        if not mc or mc.group(1).strip() != loc:
            canonical_mismatches.append((loc, mc.group(1) if mc else 'MISSING'))

        if any(fp.as_posix().endswith(f'/{d}/' + fp.name) or f'/{d}/' in fp.as_posix() for d in ('exam', 'book', 'news', 'topics')):
            has_vis = bool(re.search(r'(अंतिम अपडेट|Last [Uu]pdated|Updated:|प्रकाशित|Published:?)[^<]{0,20}202\d', txt, re.I))
            if not has_vis and fp.name != 'index.html':
                missing_vis_date.append(fp.relative_to(ROOT).as_posix())
            if re.search(r'\b(2023|2024|2025)\b.*(exam date|admit card|notification|syllabus)', txt, re.I):
                stale_year_flags.append(fp.relative_to(ROOT).as_posix())

    print(f"\nCanonical mismatches: {len(canonical_mismatches)}")
    for item in canonical_mismatches:
        print(f"  [REVIEW] {item}")

    print(f"\nContent pages missing visible Updated/Published date: {len(missing_vis_date)}")
    for rel in missing_vis_date[:30]:
        print(f"  [REVIEW] {rel}")
    if len(missing_vis_date) > 30:
        print(f"  ... +{len(missing_vis_date) - 30} more")

    print(f"\nPages mentioning 2023–2025 near exam date/admit/notification/syllabus: {len(stale_year_flags)}")
    for rel in stale_year_flags[:20]:
        print(f"  [REVIEW] {rel}")

if __name__ == '__main__':
    main()
