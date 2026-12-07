#!/usr/bin/env bash
# Regenerate src/app/fonts/archivo-var.woff2 from upstream Archivo.
#
# The shipped file is subset to Basic Latin plus the punctuation this site
# uses, which takes it from 90 KB to 50 KB. Both variable axes (wght 100–900,
# wdth 62–125) are preserved — the condensed headline and label settings
# depend on wdth, so never drop it.
#
# A character outside the subset falls back to the system font silently. If
# you add copy with accents beyond é, or any non-Latin text, extend KEEP and
# run this again.
#
# Needs: python3 with fonttools and brotli.
#   python3 -m venv .venv && .venv/bin/pip install fonttools brotli
#
# Usage: scripts/subset-font.sh path/to/Archivo-upstream.woff2
set -euo pipefail

SRC="${1:?usage: subset-font.sh <upstream Archivo variable woff2>}"
OUT="src/app/fonts/archivo-var.woff2"
KEEP=$(printf '%s' \
  "$(python3 -c 'print("".join(chr(c) for c in range(0x20,0x7f)))')" \
  '·–—…‘’“”é→↗©•±×÷°§¶†‡')

TMP=$(mktemp)
printf '%s' "$KEEP" > "$TMP"

pyftsubset "$SRC" \
  --text-file="$TMP" \
  --output-file="$OUT" \
  --flavor=woff2 \
  --layout-features='kern,liga,calt,tnum' \
  --no-hinting \
  --desubroutinize

rm -f "$TMP"
ls -l "$OUT"
