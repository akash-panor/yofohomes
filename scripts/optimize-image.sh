#!/usr/bin/env bash
# Resize a photo for a website card and save it as an optimized JPEG.
# Usage: scripts/optimize-image.sh <source-image> <output-name> [width]
# Example: scripts/optimize-image.sh ~/Downloads/living.jpg prestige-langleigh
#   -> public/media/properties/prestige-langleigh.jpg (1200px wide, q82, metadata stripped)
# Requires ImageMagick (`magick`).
set -euo pipefail

src="${1:?source image path required}"
name="${2:?output name required (no extension)}"
width="${3:-1200}"
out="$(cd "$(dirname "$0")/.." && pwd)/public/media/properties"

mkdir -p "$out"
magick "$src" -auto-orient -resize "${width}x" -strip -quality 82 "$out/$name.jpg"
echo "wrote $out/$name.jpg ($(du -h "$out/$name.jpg" | cut -f1))"
scripts/gen-image-sizes.sh >/dev/null
