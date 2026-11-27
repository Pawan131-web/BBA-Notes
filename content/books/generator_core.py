import os, math, json, random
from PIL import Image, ImageDraw, ImageFilter

def hex_to_rgb(hex_str):
    hex_str = hex_str.strip().lstrip('#').replace('`', '')
    if len(hex_str) == 3:
        hex_str = ''.join([c*2 for c in hex_str])
    return tuple(int(hex_str[i:i+2], 16) for i in (0, 2, 4))

def create_base_canvas(w=1600, h=2400, accent_rgb=(99, 102, 241), seed=42):
    random.seed(seed)
    base = Image.new("RGBA", (w, h), (7, 9, 14, 255))
    
    # 1. Central radial ambient glow
    glow = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    glow_draw = ImageDraw.Draw(glow)
    cx, cy = w // 2, h // 2
    max_r = int(w * 0.44)
    
    for r in range(max_r, 0, -20):
        alpha = int(40 * (1 - r / max_r) ** 1.8)
        color = (accent_rgb[0], accent_rgb[1], accent_rgb[2], alpha)
        glow_draw.ellipse([cx - r, cy - int(r*0.85), cx + r, cy + int(r*0.85)], fill=color)
        
    glow = glow.filter(ImageFilter.GaussianBlur(radius=35))
    base = Image.alpha_composite(base, glow)
    
    # 2. Atmospheric haze & smoke puffs
    mist = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    mist_draw = ImageDraw.Draw(mist)
    for _ in range(30):
        mx = cx + random.randint(-int(w*0.35), int(w*0.35))
        my = cy + random.randint(-int(h*0.18), int(h*0.18))
        mr = random.randint(90, 260)
        m_alpha = random.randint(4, 12)
        mist_draw.ellipse([mx - mr, my - mr, mx + mr, my + mr], fill=(accent_rgb[0], accent_rgb[1], accent_rgb[2], m_alpha))
    
    # Micro dust particles / embers
    for _ in range(70):
        sx = cx + random.randint(-int(w*0.38), int(w*0.38))
        sy = cy + random.randint(-int(h*0.25), int(h*0.25))
        sr = random.randint(2, 5)
        s_alpha = random.randint(25, 130)
        mist_draw.ellipse([sx - sr, sy - sr, sx + sr, sy + sr], fill=(240, 245, 255, s_alpha))
        
    mist = mist.filter(ImageFilter.GaussianBlur(radius=20))
    base = Image.alpha_composite(base, mist)
    return base

def apply_cinematic_vignette(img, w=1600, h=2400):
    vignette = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    v_draw = ImageDraw.Draw(vignette)
    
    top_limit = int(h * 0.35)
    bottom_start = int(h * 0.65)
    
    for y in range(top_limit):
        factor = (1.0 - (y / top_limit)) ** 1.5
        alpha = int(245 * factor)
        v_draw.line([(0, y), (w, y)], fill=(4, 5, 8, alpha))
        
    for y in range(bottom_start, h):
        factor = ((y - bottom_start) / (h - bottom_start)) ** 1.5
        alpha = int(245 * factor)
        v_draw.line([(0, y), (w, y)], fill=(4, 5, 8, alpha))
        
    # Side subtle vignette
    side_limit = int(w * 0.15)
    for x in range(side_limit):
        factor = (1.0 - (x / side_limit)) ** 1.5
        alpha = int(180 * factor)
        v_draw.line([(x, 0), (x, h)], fill=(4, 5, 8, alpha))
        v_draw.line([(w - 1 - x, 0), (w - 1 - x, h)], fill=(4, 5, 8, alpha))
        
    return Image.alpha_composite(img, vignette)
