#!/usr/bin/env python3
"""Gera assets/print.png e assets/demo.gif do ARA 777 (vitrine de loja)."""
import os
from PIL import Image, ImageDraw, ImageFont

RAIZ = os.path.join(os.path.dirname(__file__), "..")
ASSETS = os.path.join(RAIZ, "assets")


def fonte(tamanho, bold=False):
    nome = "DejaVuSerif-Bold.ttf" if bold else "DejaVuSerif.ttf"
    for base in ("/usr/share/fonts/truetype/dejavu/", ""):
        try:
            return ImageFont.truetype(base + nome, tamanho)
        except OSError:
            continue
    return ImageFont.load_default()


def manequim(d, cx, base, cor, etiqueta, aceso=True):
    if not aceso:
        cor = (134, 142, 150)
    d.ellipse([cx - 22, base - 250, cx + 22, base - 206], fill=(255, 232, 204),
              outline=(138, 109, 79), width=4)
    d.line([cx, base - 206, cx, base - 110], fill=cor, width=16)
    d.line([cx - 46, base - 168, cx + 46, base - 168], fill=cor, width=12)
    d.line([cx, base - 110, cx - 34, base - 18], fill=cor, width=13)
    d.line([cx, base - 110, cx + 34, base - 18], fill=cor, width=13)
    d.rectangle([cx - 62, base - 14, cx + 62, base + 6], fill=(138, 109, 79))
    d.rounded_rectangle([cx + 18, base - 150, cx + 118, base - 112], 6,
                        fill=(255, 255, 255), outline=(201, 42, 42), width=3)
    d.text((cx + 28, base - 142), etiqueta, font=fonte(21, True), fill=(122, 31, 31))


def cena(fase=0):
    img = Image.new("RGB", (1200, 750), (243, 233, 215))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([36, 26, 1164, 700], 16, fill=(255, 247, 237), outline=(122, 31, 31), width=7)
    for i in range(22):
        cor = (201, 42, 42) if i % 2 == 0 else (255, 247, 237)
        d.rectangle([36 + i * 52, 26, 36 + (i + 1) * 52, 104], fill=cor)
    d.rectangle([36, 104, 1164, 112], fill=(122, 31, 31))
    d.text((330, 132), "ARA 777 · Preview Environments", font=fonte(40, True), fill=(122, 31, 31))
    d.text((380, 186), "cada PR ganha sua vitrine", font=fonte(25), fill=(92, 74, 58))
    # vidro
    d.rounded_rectangle([76, 240, 1124, 640], 12, fill=(253, 243, 224), outline=(138, 109, 79), width=6)
    d.polygon([(200, 640), (520, 240), (640, 240), (320, 640)], fill=(247, 227, 195))
    # selo de prontidão pulsante
    raio = 58 + (fase % 2) * 5
    d.ellipse([1020 - raio, 300 - raio, 1020 + raio, 300 + raio], fill=(122, 31, 31))
    d.text((990, 272), "53", font=fonte(40, True), fill=(255, 247, 237))
    d.text((972, 318), "prontidão", font=fonte(17), fill=(255, 247, 237))
    manequim(d, 210, 600, (47, 158, 68), "PR #412")
    manequim(d, 420, 600, (25, 113, 194), "PR #415")
    manequim(d, 630, 600, (240, 140, 0), "PR #408")
    manequim(d, 840, 600, (201, 42, 42), "PR #399", aceso=fase % 2 == 0)
    d.text((76, 662), "8 prévias · 1 build falhou · 22 comentários abertos",
           font=fonte(24, True), fill=(122, 31, 31))
    return img


def main():
    os.makedirs(ASSETS, exist_ok=True)
    cena(0).save(os.path.join(ASSETS, "print.png"))
    frames = [cena(i).resize((800, 500)) for i in range(10)]
    frames[0].save(os.path.join(ASSETS, "demo.gif"), save_all=True,
                   append_images=frames[1:], duration=220, loop=0)
    print("print.png e demo.gif gerados em assets/")


if __name__ == "__main__":
    main()
