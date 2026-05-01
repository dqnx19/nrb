import os
from PIL import Image, ImageDraw, ImageFont

TEXT = "SRB"
TEXT_COLOR = (226, 29, 54)  # #E21D36
PADDING_DEFAULT = 0.10
PADDING_MASKABLE = 0.20
BACKGROUND_TRANSPARENT = 'transparent'
BACKGROUND_WHITE = 'white'
FONT_PATH = 'files/lexend-bold.ttf'

def get_text_size(draw, text, font):
    bbox = draw.textbbox((0, 0), text, font=font)
    width = bbox[2] - bbox[0]
    height = bbox[3] - bbox[1]
    return width, height

def create_icon(size, filename, padding_ratio, background):
    if background == BACKGROUND_TRANSPARENT:
        image = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    else:
        image = Image.new('RGBA', (size, size), (255, 255, 255, 255))
    draw = ImageDraw.Draw(image)
    padding = int(size * padding_ratio)
    max_w = size - 2 * padding
    max_h = size - 2 * padding
    font_size = 10
    while True:
        font = ImageFont.truetype(FONT_PATH, font_size)
        w, h = get_text_size(draw, TEXT, font)
        if w > max_w or h > max_h:
            font_size -= 1
            break
        font_size += 1
    font = ImageFont.truetype(FONT_PATH, font_size)
    w, h = get_text_size(draw, TEXT, font)
    bbox = draw.textbbox((0, 0), TEXT, font=font)
    x = (size - w) / 2 - bbox[0]
    y = (size - h) / 2 - bbox[1]
    draw.text((x, y), TEXT, fill=TEXT_COLOR, font=font)
    image.save(filename, 'PNG')

def generate_favicons():
    os.makedirs('files/pythonimg', exist_ok=True)
    favicon_sizes = [16, 32, 48, 64, 96, 128, 192, 256, 512]
    any_sizes = [192, 512]
    maskable_sizes = [192, 512]
    for size in favicon_sizes:
        create_icon(size, f"files/pythonimg/favicon-{size}x{size}.png", PADDING_DEFAULT, BACKGROUND_TRANSPARENT)
    for size in any_sizes:
        create_icon(size, f"files/pythonimg/icon-any-{size}x{size}.png", PADDING_DEFAULT, BACKGROUND_WHITE)
    for size in maskable_sizes:
        create_icon(size, f"files/pythonimg/icon-maskable-{size}x{size}.png", PADDING_MASKABLE, BACKGROUND_WHITE)

if __name__ == "__main__":
    generate_favicons()
