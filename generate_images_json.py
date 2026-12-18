#!/usr/bin/env python3

from __future__ import annotations

import argparse
import html
import json
import os
import re
from pathlib import Path
from urllib.parse import quote
from xml.sax.saxutils import escape as xml_escape


SITE_BASE_URL = "https://tapesandcassettes.com"

DEFAULT_EXTENSIONS = {
    ".jpg",
    ".jpeg",
    ".png",
    ".gif",
    ".webp",
}

ROOT_CATEGORY_ALIASES = {
    "2discs": "discs",
    "3rdiscs": "rdiscs",
    "4tapescassettes": "tapescassettes",
    "5other": "other",
}

CATEGORY_TO_PAGE = {
    "2 inchMedia": "page1subpages/page1-1.html",
    "2.5 inchMedia": "page1subpages/page1-2.html",
    "2.6 inchMedia": "page1subpages/page1-3.html",
    "2.8 inchMedia": "page1subpages/page1-4.html",
    "3 inchMedia": "page1subpages/page1-5.html",
    "3.5 inchMedia": "page1subpages/page1-6.html",
    "3.94 inchMedia": "page1subpages/page1-7.html",
    "5.25 inchMedia": "page1subpages/page1-8.html",
    "8 inchMedia": "page1subpages/page1-9.html",
    "32sMedia": "page13subpages/page13-1.html",
    "35sMedia": "page13subpages/page13-2.html",
    "48sMedia": "page13subpages/page13-3.html",
    "72sMedia": "page13subpages/page13-4.html",
    "87sMedia": "page13subpages/page13-5.html",
    "otherMedia": "subpages/page5.html",
    "butterfliesMedia": "subpages/page6.html",
    "cpusMedia": "subpages/page7.html",
    "hddsMedia": "subpages/page8.html",
    "bulbsMedia": "subpages/page9.html",
    "lotsMedia": "subpages/page10.html",
    "mineralsMedia": "subpages/page11.html",
    "cardsMedia": "subpages/page12.html",
    "cupsMedia": "subpages/page14.html",
    "santanasMedia": "subpages/page15.html",
    "stampsMedia": "subpages/page16.html",
    "stickersMedia": "subpages/page17.html",
    "tdkMedia": "subpages/page18.html",
    "trainsMedia": "subpages/page19.html",
    "wantedMedia": "subpages/page20.html",
    "2 Discs-audio-magneticMedia": "page2-1subpages/page2-1-1.html",
    "2 Discs-audio-opticalMedia": "page2-1subpages/page2-1-2.html",
    "2 Discs-audio-otherMedia": "page2-1subpages/page2-1-3.html",
    "2 Discs-audio-vinylsMedia": "page2-1subpages/page2-1-4.html",
    "2 Discs-audio-opticalrecordableMedia": "page2-1subpages/page2-1-5.html",
    "2 Discs-data-opticalMedia": "page2-2subpages/page2-2-1.html",
    "2 Discs-data-vinylsMedia": "page2-2subpages/page2-2-2.html",
    "2 Discs-data-opticalrecordableMedia": "page2-2subpages/page2-2-3.html",
    "2 Discs-video-magneticMedia": "page2-3subpages/page2-3-1.html",
    "2 Discs-video-opticalMedia": "page2-3subpages/page2-3-2.html",
    "2 Discs-video-vinylsMedia": "page2-3subpages/page2-3-3.html",
    "2 Discs-photoMedia": "page2subpages/page2-4.html",
    "rdiscs-magneticMedia": "page3subpages/page3-1.html",
    "rdiscs-opticalMedia": "page3subpages/page3-2.html",
    "tapescassettes-compactMedia": "page4-1subpages/page4-1-1.html",
    "tapescassettes-smallMedia": "page4-1subpages/page4-1-2.html",
    "tapescassettes-otherMedia": "page4-1subpages/page4-1-3.html",
    "tapescassettes-dataMedia": "page4subpages/page4-2.html",
    "tapescassettes-videoMedia": "page4subpages/page4-3.html",
}

JSON_LD_BLOCK_RE = re.compile(
    r"\r?\n?[ \t]*<script type=\"application/ld\+json\" id=\"gallery-image-seo\">.*?</script>",
    re.DOTALL,
)

STATIC_GALLERY_BLOCK_RE = re.compile(
    r"\r?\n?[ \t]*<!-- GALLERY_START -->.*?<!-- GALLERY_END -->",
    re.DOTALL,
)

CONTAINER_OPEN_RE = re.compile(r'<div\s+class="[^"]*\bcontainer\b[^"]*"[^>]*>', re.IGNORECASE)

def list_image_files(folder: Path) -> list[str]:
    return [
        item.name
        for item in folder.iterdir()
        if item.is_file() and not item.name.startswith(".") and item.suffix.lower() in DEFAULT_EXTENSIONS
    ]


def category_key_from_relative_path(relative_path: Path) -> str:
    parts = relative_path.parts
    if not parts:
        raise ValueError("Nieprawidlowa sciezka kategorii: pusty relative path")

    if parts[0] in {"1diskettes", "planes"}:
        return f"{parts[-1]}Media"

    normalized_parts = list(parts)
    normalized_parts[0] = ROOT_CATEGORY_ALIASES.get(normalized_parts[0], normalized_parts[0])

    return f"{'-'.join(normalized_parts)}Media"


def collect_images(web_media_dir: Path) -> tuple[dict[str, list[str]], dict[str, Path]]:
    folders = sorted((path for path in web_media_dir.rglob("*") if path.is_dir()), key=lambda path: path.as_posix().casefold())

    result: dict[str, list[str]] = {}
    relative_paths: dict[str, Path] = {}

    for folder in folders:
        files = list_image_files(folder)
        if not files:
            continue

        files.sort(key=str.casefold)
        relative_path = folder.relative_to(web_media_dir)
        category_key = category_key_from_relative_path(relative_path)

        if category_key in result:
            raise ValueError(f"Wykryto duplikat klucza kategorii: {category_key}")

        result[category_key] = files
        relative_paths[category_key] = relative_path

    return result, relative_paths


def normalize_tags(raw_tags: object) -> list[str]:
    if isinstance(raw_tags, list):
        return [str(tag).strip() for tag in raw_tags if str(tag).strip()]
    if isinstance(raw_tags, str):
        return [tag.strip() for tag in raw_tags.split(",") if tag.strip()]
    return []


def load_image_tags(tags_path: Path) -> dict[str, dict[str, object]]:
    if not tags_path.exists():
        return {}

    try:
        raw_data = json.loads(tags_path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        raise ValueError(f"Blad skladni JSON w {tags_path.name} (linia {exc.lineno}, kolumna {exc.colno}): {exc.msg}") from exc

    if not isinstance(raw_data, dict):
        raise ValueError(f"Plik {tags_path.name} musi zawierac obiekt JSON (klucz -> {{alt, tags}}).")

    cleaned: dict[str, dict[str, object]] = {}
    for key, value in raw_data.items():
        if key.startswith("_"):
            continue
        if not isinstance(value, dict):
            raise ValueError(f"Wpis '{key}' w {tags_path.name} musi byc obiektem JSON (np. {{\"alt\": \"...\", \"tags\": [...]}}).")
        cleaned[key] = value
    return cleaned


def encode_url_parts(parts: tuple[str, ...]) -> str:
    return "/".join(quote(part, safe="") for part in parts)


def create_safe_class_name(filename: str) -> str:
    stem = Path(filename).stem
    slug = re.sub(r"\s+", "-", stem)
    slug = re.sub(r"[^a-zA-Z0-9-]", "", slug).lower()
    return f"photo-of-{slug}"


def build_image_alt(filename: str, tag_entry: dict[str, object] | None) -> str:
    fallback = Path(filename).stem
    if not tag_entry:
        return fallback

    custom_alt = str(tag_entry.get("alt", "")).strip()
    base_text = custom_alt or fallback
    tags = normalize_tags(tag_entry.get("tags"))
    if not tags:
        return base_text

    base_lower = base_text.lower()
    extra_tags = [tag for tag in tags if tag.lower() not in base_lower]
    if not extra_tags:
        return base_text

    return f"{base_text} — {', '.join(extra_tags)}"


def build_static_gallery_block(
    page_path: Path,
    web_media_dir: Path,
    category_key: str,
    files: list[str],
    rel_dir: Path,
    image_tags: dict[str, dict[str, object]],
    newline: str,
) -> str:
    web_media_prefix = os.path.relpath(web_media_dir, page_path.parent).replace("\\", "/")
    encoded_rel_dir = encode_url_parts(rel_dir.parts)

    lines = ["        <!-- GALLERY_START -->"]
    for filename in files:
        scoped_key = f"{category_key}/{filename}"
        tag_entry = image_tags.get(scoped_key) or image_tags.get(filename)
        alt_text = build_image_alt(filename, tag_entry)
        tags = normalize_tags(tag_entry.get("tags")) if tag_entry else []
        class_name = create_safe_class_name(filename)
        encoded_filename = quote(filename, safe="")
        img_url = f"{web_media_prefix}/{encoded_rel_dir}/{encoded_filename}"
        caption_text = Path(filename).stem

        href_attr = html.escape(img_url, quote=True)
        alt_attr = html.escape(alt_text, quote=True)
        caption_html = html.escape(caption_text, quote=False)
        tags_attr = f' data-tags="{html.escape(", ".join(tags), quote=True)}"' if tags else ""

        lines.append('        <div class="block-wrapper">')
        lines.append(f'            <a href="{href_attr}" class="blockZ {class_name}">')
        lines.append(
            f'                <img src="{href_attr}" alt="{alt_attr}" class="blockZ-image" loading="lazy" decoding="async"{tags_attr}>'
        )
        lines.append("            </a>")
        lines.append(f'            <span class="block-caption">{caption_html}</span>')
        lines.append("        </div>")

    lines.append("        <!-- GALLERY_END -->")
    return newline.join(lines)


def inject_static_gallery_into_container(html_text: str, gallery_block: str, newline: str) -> str:
    cleaned_html = STATIC_GALLERY_BLOCK_RE.sub("", html_text)
    container_match = CONTAINER_OPEN_RE.search(cleaned_html)
    if not container_match:
        return cleaned_html

    # Find the matching closing </div> for <div class="container">
    depth = 1
    pos = container_match.end()
    div_token_re = re.compile(r"<div\b[^>]*>|</div>", re.IGNORECASE)
    close_start = None
    for token in div_token_re.finditer(cleaned_html, pos):
        if token.group(0).lower().startswith("</div"):
            depth -= 1
            if depth == 0:
                close_start = token.start()
                break
        else:
            depth += 1

    if close_start is None:
        return cleaned_html

    before_close = cleaned_html[:close_start].rstrip(" \t\r\n")
    after_close = cleaned_html[close_start:]
    return f"{before_close}{newline}{gallery_block}{newline}    {after_close}"


def build_json_ld_block(page_url: str, image_objects: list[dict[str, object]], newline: str) -> str:
    payload = {
        "@context": "https://schema.org",
        "@type": "ImageGallery",
        "url": page_url,
        "hasPart": image_objects,
    }
    json_text = json.dumps(payload, indent=4, ensure_ascii=False).replace("</", "<\\/")
    indented_json = newline.join(f"    {line}" for line in json_text.splitlines())
    return (
        f"    <script type=\"application/ld+json\" id=\"gallery-image-seo\">{newline}"
        f"{indented_json}{newline}"
        f"    </script>"
    )


def sync_gallery_pages(
    base_dir: Path,
    web_media_dir: Path,
    images_by_category: dict[str, list[str]],
    relative_paths: dict[str, Path],
    image_tags: dict[str, dict[str, object]],
) -> tuple[int, int, int, list[str]]:
    matched_tag_keys: set[str] = set()
    tagged_images_count = 0
    static_images_count = 0
    updated_pages_count = 0

    for category_key, page_rel_path in CATEGORY_TO_PAGE.items():
        page_path = base_dir / page_rel_path
        if not page_path.exists():
            continue

        files = images_by_category.get(category_key, [])
        rel_dir = relative_paths.get(category_key)
        image_objects: list[dict[str, object]] = []

        if rel_dir is not None:
            for filename in files:
                scoped_key = f"{category_key}/{filename}"
                tag_key = None
                if scoped_key in image_tags:
                    tag_key = scoped_key
                elif filename in image_tags:
                    tag_key = filename

                if tag_key is None:
                    continue

                matched_tag_keys.add(tag_key)
                entry = image_tags[tag_key]
                alt_text = str(entry.get("alt", "")).strip()
                tags = normalize_tags(entry.get("tags"))
                name_without_ext = Path(filename).stem

                content_url = f"{SITE_BASE_URL}/WebMedia/{encode_url_parts((*rel_dir.parts, filename))}"
                image_obj: dict[str, object] = {
                    "@type": "ImageObject",
                    "name": name_without_ext,
                    "contentUrl": content_url,
                }
                if alt_text:
                    image_obj["description"] = alt_text
                if tags:
                    image_obj["keywords"] = ", ".join(tags)

                image_objects.append(image_obj)

        tagged_images_count += len(image_objects)

        original_html = page_path.read_text(encoding="utf-8")
        newline = "\r\n" if "\r\n" in original_html else "\n"
        updated_html = JSON_LD_BLOCK_RE.sub("", original_html)

        if image_objects:
            page_url = f"{SITE_BASE_URL}/{page_rel_path}"
            json_ld_block = build_json_ld_block(page_url, image_objects, newline)
            updated_html, _ = re.subn(
                r"</head>",
                lambda _: f"{json_ld_block}{newline}</head>",
                updated_html,
                count=1,
                flags=re.IGNORECASE,
            )

        if rel_dir is not None and files:
            gallery_block = build_static_gallery_block(
                page_path=page_path,
                web_media_dir=web_media_dir,
                category_key=category_key,
                files=files,
                rel_dir=rel_dir,
                image_tags=image_tags,
                newline=newline,
            )
            updated_html = inject_static_gallery_into_container(updated_html, gallery_block, newline)
            static_images_count += len(files)
        else:
            updated_html = STATIC_GALLERY_BLOCK_RE.sub("", updated_html)

        if updated_html != original_html:
            page_path.write_text(updated_html, encoding="utf-8", newline="")
            updated_pages_count += 1

    unmatched_keys = sorted(set(image_tags.keys()) - matched_tag_keys)
    return tagged_images_count, static_images_count, updated_pages_count, unmatched_keys


def write_image_sitemap(
    sitemap_path: Path,
    images_by_category: dict[str, list[str]],
    relative_paths: dict[str, Path],
) -> tuple[int, int]:
    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
        '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ]

    pages_count = 0
    images_count = 0

    for category_key, page_rel_path in CATEGORY_TO_PAGE.items():
        files = images_by_category.get(category_key, [])
        rel_dir = relative_paths.get(category_key)
        if not files or rel_dir is None:
            continue

        page_url = xml_escape(f"{SITE_BASE_URL}/{page_rel_path}")
        lines.append("    <url>")
        lines.append(f"        <loc>{page_url}</loc>")
        for filename in files[:1000]:
            img_url = xml_escape(
                f"{SITE_BASE_URL}/WebMedia/{encode_url_parts((*rel_dir.parts, filename))}"
            )
            lines.append("        <image:image>")
            lines.append(f"            <image:loc>{img_url}</image:loc>")
            lines.append("        </image:image>")
            images_count += 1
        lines.append("    </url>")
        pages_count += 1

    lines.append("</urlset>")
    sitemap_path.parent.mkdir(parents=True, exist_ok=True)
    sitemap_path.write_text("\n".join(lines) + "\n", encoding="utf-8")
    return pages_count, images_count


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description=(
            "Generuje plik JSON o strukturze: nazwa_podfolderu -> lista plikow obrazow. "
            "Skanuje drzewo WebMedia, mapuje je na klucze kompatybilne ze strona, aktualizuje "
            "dane SEO JSON-LD z pliku image_tags.json oraz generuje sitemap-images.xml."
        )
    )
    parser.add_argument(
        "-o",
        "--output",
        default="images.json",
        help="Sciezka pliku wyjsciowego JSON (domyslnie: images.json).",
    )
    parser.add_argument(
        "-t",
        "--tags",
        default="image_tags.json",
        help="Sciezka pliku z recznymi tagami SEO dla wybranych zdjec (domyslnie: image_tags.json).",
    )
    parser.add_argument(
        "-s",
        "--image-sitemap",
        default="sitemap-images.xml",
        help="Sciezka wyjsciowej mapy obrazow XML (domyslnie: sitemap-images.xml).",
    )
    return parser


def main() -> int:
    parser = build_parser()
    args = parser.parse_args()

    base_dir = Path(__file__).resolve().parent
    web_media_dir = base_dir / "WebMedia"
    if not web_media_dir.exists() or not web_media_dir.is_dir():
        parser.error(f"Brak folderu WebMedia: {web_media_dir}")

    output_path = Path(args.output).expanduser()
    if not output_path.is_absolute():
        output_path = base_dir / output_path
    output_path = output_path.resolve()

    tags_path = Path(args.tags).expanduser()
    if not tags_path.is_absolute():
        tags_path = base_dir / tags_path
    tags_path = tags_path.resolve()

    sitemap_path = Path(args.image_sitemap).expanduser()
    if not sitemap_path.is_absolute():
        sitemap_path = base_dir / sitemap_path
    sitemap_path = sitemap_path.resolve()

    try:
        data, relative_paths = collect_images(web_media_dir=web_media_dir)
        image_tags = load_image_tags(tags_path)
    except ValueError as exc:
        parser.error(str(exc))

    output_path.parent.mkdir(parents=True, exist_ok=True)
    with output_path.open("w", encoding="utf-8") as handle:
        json.dump(data, handle, indent=4, ensure_ascii=True)

    categories_count = len(data)
    images_count = sum(len(files) for files in data.values())
    print(f"Zapisano {categories_count} kategorii i {images_count} plikow do: {output_path}")

    tagged_count, static_count, updated_pages, unmatched_keys = sync_gallery_pages(
        base_dir=base_dir,
        web_media_dir=web_media_dir,
        images_by_category=data,
        relative_paths=relative_paths,
        image_tags=image_tags,
    )
    print(f"Statyczne galerie HTML: wygenerowano {static_count} zdjec, zaktualizowano {updated_pages} stron HTML.")
    if tags_path.exists():
        print(f"SEO JSON-LD: dopasowano {tagged_count} zdjec z {tags_path.name}.")
        if unmatched_keys:
            print("UWAGA: Ponizsze wpisy z image_tags.json nie pasuja do zadnego pliku w WebMedia:")
            for missing_key in unmatched_keys:
                print(f"  - {missing_key}")

    sitemap_pages, sitemap_images = write_image_sitemap(
        sitemap_path=sitemap_path,
        images_by_category=data,
        relative_paths=relative_paths,
    )
    print(f"Sitemap obrazow: zapisano {sitemap_pages} stron i {sitemap_images} zdjec do: {sitemap_path}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
