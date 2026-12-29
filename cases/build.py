"""Generate static, bilingual case pages with Python 3 and no dependencies."""
from html import escape
from pathlib import Path
from string import Template
from urllib.parse import urlsplit
import argparse
import json
import re

HERE = Path(__file__).resolve().parent
SITE = HERE.parent


def read(path):
    return path.read_text(encoding="utf-8")


def dimensions(name):
    """Read the three WebP header variants without an imaging dependency."""
    if not re.fullmatch(r"[a-zA-Z0-9_/-]+\.webp", name) or name.startswith("/"):
        raise ValueError(f"Expected a relative WebP filename under media/: {name}")
    with (SITE / "media" / name).open("rb") as file:
        data = file.read(30)
    if data[8:12] == b"WEBP":
        def number(start, size):
            return int.from_bytes(data[start:start+size], "little")
        if data[12:16] == b"VP8 ":
            return number(26, 2) & 16383, number(28, 2) & 16383
        if data[12:16] == b"VP8X":
            return number(24, 3) + 1, number(27, 3) + 1
        if data[12:16] == b"VP8L":
            return (number(21, 4) & 16383) + 1, ((number(21, 4) >> 14) & 16383) + 1
    raise ValueError(f"Invalid WebP file: {name}")


def copy_pair(item):
    if not all(item[lang].strip() for lang in ("ru", "en")):
        raise ValueError(f"Missing translation in {item}")
    return escape(item["ru"]), escape(item["en"])


def photo(item, first):
    w, h = dimensions(item["src"])
    ru, en = copy_pair(item)
    src = "media/" + item["src"]
    responsive = ""
    if item.get("small"):
        width, _ = dimensions(item["small"])
        responsive = (f' srcset="media/{item["small"]} {width}w, {src} {w}w"'
                      ' sizes="(max-width: 700px) 100vw, min(92vw, 1680px)"')
    loading = 'fetchpriority="high"' if first else 'loading="lazy" decoding="async"'
    return (f'        <a href="{src}" aria-haspopup="dialog">'
            f'<img src="{src}"{responsive} width="{w}" height="{h}" {loading}'
            f' alt="{en}" data-alt-ru="{ru}"></a>')


def gallery(rows):
    if len(rows) < 2 or len(rows[0]) != 1:
        raise ValueError("Provide one cover image, then the gallery rows")
    result = []
    for i, row in enumerate(rows):
        if not 1 <= len(row) <= 3:
            raise ValueError("Each row needs one, two or three images")
        result.append(f'      <div class="folio-row cols-{len(row)}">')
        result.extend(photo(item, i == 0) for item in row)
        result.append("      </div>")
    return "\n".join(result)


def filename(project):
    slug = project["slug"]
    if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", slug):
        raise ValueError(f"Invalid slug: {slug}")
    return f"case-{slug}.html"


def render(project, following, template, navigation, footer):
    title_ru, title_en = copy_pair(project["title"])
    intro_ru, intro_en = copy_pair(project["intro"])
    next_ru, next_en = copy_pair(following["title"])
    cover = following["images"][0][0]
    visit = ""
    if project.get("url"):
        url = urlsplit(project["url"])
        if url.scheme != "https" or not url.netloc:
            raise ValueError("Expected an https project URL")
        visit = (f'\n        <a class="folio-link" href="{escape(project["url"])}" '
                 'target="_blank" rel="noopener noreferrer" data-ru="Открыть сайт">Visit website</a>')
    current = f'href="{filename(project)}"'
    return template.substitute(
        navigation=navigation.replace(current, current + ' aria-current="page"'),
        title_ru=title_ru, title_en=title_en, intro_ru=intro_ru, intro_en=intro_en,
        visit=visit, gallery=gallery(project["images"]), next_url=filename(following),
        next_cover="media/" + cover.get("small", cover["src"]),
        next_ru=next_ru, next_en=next_en, footer=footer)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Check generated files without writing")
    args = parser.parse_args()
    projects = json.loads(read(HERE / "projects.json"))
    if len(projects) < 2 or len({filename(p) for p in projects}) != len(projects):
        raise ValueError("Provide at least two projects with unique slugs")
    template = Template(read(HERE / "page.html.in"))
    # Reuse the studio's real navigation and contacts, with root-relative folder depth.
    work = read(SITE / "work/index.html").replace('"../', '"')
    navigation = work[work.index('<a class="skip"'):work.index('</dialog>')+9]
    navigation = navigation.replace(' aria-current="page"', '')
    footer = work[work.index('<footer'):work.index('</footer>')+9]
    pages = {SITE / filename(p): render(p, projects[(i+1) % len(projects)], template,
                                      navigation, footer) for i, p in enumerate(projects)}
    for path, html in pages.items():
        if args.check:
            if not path.exists() or read(path) != html:
                raise SystemExit(f"Out of date: {path.name}")
        else:
            path.write_text(html, encoding="utf-8")
    print(f"{len(pages)} case pages {'checked' if args.check else 'generated'}")


if __name__ == "__main__":
    main()
