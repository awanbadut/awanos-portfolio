#!/usr/bin/env python3
"""
Fix: hapus duplikat const ICO di app/page.js
Jalankan dari root project: python3 fix_ico_duplicate.py
"""
import re, os, sys

FILE = "app/page.js"
if not os.path.exists(FILE):
    print(f"Error: {FILE} tidak ditemukan.")
    sys.exit(1)

with open(FILE, "r") as f:
    code = f.read()

positions = [m.start() for m in re.finditer(r'const ICO = \{', code)]
print(f"Ditemukan {len(positions)} definisi ICO")

if len(positions) <= 1:
    print("Tidak ada duplikat. File sudah benar.")
    sys.exit(0)

# Pattern: dari komentar LUCIDE ICONS sampai closing } + \n\n (sebelum function)
pattern = r'/\* ─── LUCIDE SVG ICONS ─+\*/\nconst ICO = \{[\s\S]*?\}\n\n'
all_blocks = list(re.finditer(pattern, code))
print(f"Blok ICO lengkap: {len(all_blocks)}")

# Kalau pattern tidak match, fallback: hapus const ICO kedua sampai }\n\n
if len(all_blocks) <= 1:
    # Cari dan hapus definisi ICO ke-2 dst
    for pos in reversed(positions[1:]):
        # Cari akhir blok: "}\n\n" atau "}\n\nfunction"
        end = code.find('\n}\n\n', pos)
        if end == -1:
            end = code.find('\n}\n', pos)
        if end != -1:
            # Cari start komentar sebelum const ICO
            start = code.rfind('\n/*', 0, pos)
            if start == -1:
                start = pos
            code = code[:start] + code[end+4:]
            print(f"Hapus blok ICO di posisi {start}–{end}")
else:
    for block in reversed(all_blocks[1:]):
        code = code[:block.start()] + code[block.end():]
        print(f"Hapus duplikat blok di posisi {block.start()}")

with open(FILE, "w") as f:
    f.write(code)

remaining = len(list(re.finditer(r'const ICO = \{', code)))
print(f"Selesai! Sisa definisi ICO: {remaining} — {'OK' if remaining == 1 else 'MASIH ADA DUPLIKAT!'}")
