#!/usr/bin/env python3

from __future__ import annotations

import argparse
import os
import tempfile
from concurrent.futures import ProcessPoolExecutor, as_completed
from pathlib import Path

from PIL import Image, ImageOps


JPEG_EXTENSIONS = {".jpg", ".jpeg"}


def optimize_single_image(task: tuple[str, int, int, int, bool]) -> tuple[str, int, int, str]:
    path_str, max_side, quality, min_bytes, dry_run = task
    path = Path(path_str)
    orig_size = path.stat().st_size

    try:
        with Image.open(path) as img:
            width, height = img.size
            needs_resize = max(width, height) > max_side
            needs_recompress = orig_size > min_bytes

            if not needs_resize and not needs_recompress:
                return (path_str, orig_size, orig_size, "skipped")

            if dry_run:
                return (path_str, orig_size, orig_size, "would_optimize")

            transposed = ImageOps.exif_transpose(img)
            if transposed.mode not in ("RGB", "L"):
                transposed = transposed.convert("RGB")
            elif transposed.mode == "L":
                transposed = transposed.convert("RGB")

            if max(transposed.size) > max_side:
                transposed.thumbnail((max_side, max_side), Image.Resampling.LANCZOS)

            fd, tmp_name = tempfile.mkstemp(dir=path.parent, prefix=".opt_", suffix=".jpg")
            os.close(fd)
            tmp_path = Path(tmp_name)
            try:
                transposed.save(
                    tmp_path,
                    format="JPEG",
                    quality=quality,
                    optimize=True,
                    progressive=True,
                )
                new_size = tmp_path.stat().st_size
                if new_size < orig_size:
                    os.replace(tmp_path, path)
                    return (path_str, orig_size, new_size, "optimized")
                else:
                    tmp_path.unlink(missing_ok=True)
                    return (path_str, orig_size, orig_size, "kept")
            except Exception:
                tmp_path.unlink(missing_ok=True)
                raise
    except Exception as exc:
        return (path_str, orig_size, orig_size, f"error: {exc}")


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description=(
            "Kompresuje i skaluje zdjecia JPEG w WebMedia/ i grafiki/ do wersji webowej "
            "(bez zmiany nazw plikow, z zachowaniem orientacji EXIF)."
        )
    )
    parser.add_argument(
        "--dirs",
        nargs="+",
        default=["WebMedia", "grafiki"],
        help="Foldery do przeskanowania (domyslnie: WebMedia grafiki).",
    )
    parser.add_argument(
        "--max-side",
        type=int,
        default=1920,
        help="Maksymalny dluzszy bok zdjecia w pikselach (domyslnie: 1920).",
    )
    parser.add_argument(
        "--quality",
        type=int,
        default=82,
        help="Jakosc JPEG 1-95 (domyslnie: 82).",
    )
    parser.add_argument(
        "--min-kb",
        type=int,
        default=350,
        help="Minimalny rozmiar pliku w KB kwalifikujacy do rekompresji (domyslnie: 350).",
    )
    parser.add_argument(
        "--workers",
        type=int,
        default=max(1, (os.cpu_count() or 4) - 1),
        help="Liczba rownoleglych procesow.",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Tylko sprawdz ile plikow wymaga optymalizacji, bez zapisywania zmian.",
    )
    return parser


def main() -> int:
    parser = build_parser()
    args = parser.parse_args()

    base_dir = Path(__file__).resolve().parent
    min_bytes = args.min_kb * 1024

    targets: list[Path] = []
    for rel_dir in args.dirs:
        folder = (base_dir / rel_dir).resolve()
        if not folder.is_dir():
            print(f"Pominieto brakujacy folder: {folder}")
            continue
        for item in folder.rglob("*"):
            if item.is_file() and not item.name.startswith(".") and item.suffix.lower() in JPEG_EXTENSIONS:
                targets.append(item)

    print(f"Znaleziono {len(targets)} plikow JPEG w {', '.join(args.dirs)} (max_side={args.max_side}px, quality={args.quality}, workers={args.workers})...")

    tasks = [(str(p), args.max_side, args.quality, min_bytes, args.dry_run) for p in targets]

    total_before = 0
    total_after = 0
    optimized_count = 0
    skipped_count = 0
    kept_count = 0
    errors: list[tuple[str, str]] = []

    with ProcessPoolExecutor(max_workers=args.workers) as executor:
        futures = [executor.submit(optimize_single_image, task) for task in tasks]
        for fut in as_completed(futures):
            path_str, before_sz, after_sz, status = fut.result()
            total_before += before_sz
            total_after += after_sz
            if status in ("optimized", "would_optimize"):
                optimized_count += 1
            elif status == "skipped":
                skipped_count += 1
            elif status == "kept":
                kept_count += 1
            else:
                errors.append((path_str, status))

    saved_mb = (total_before - total_after) / (1024 * 1024)
    before_mb = total_before / (1024 * 1024)
    after_mb = total_after / (1024 * 1024)
    pct = ((total_before - total_after) / total_before * 100) if total_before else 0.0

    if args.dry_run:
        print(f"[DRY RUN] Do optymalizacji: {optimized_count}, pominietych: {skipped_count}, bledow: {len(errors)}")
    else:
        print(
            f"Gotowe! Zoptymalizowano: {optimized_count}, pominieto: {skipped_count}, "
            f"bez zmian (juz mniejsze): {kept_count}, bledow: {len(errors)}"
        )
        print(f"Rozmiar przed: {before_mb:.1f} MB -> po: {after_mb:.1f} MB (zaoszczedzono {saved_mb:.1f} MB / {pct:.1f}%)")

    if errors:
        print("Bledy:")
        for err_path, msg in errors[:20]:
            print(f"  - {err_path}: {msg}")

    return 0 if not errors else 1


if __name__ == "__main__":
    raise SystemExit(main())
