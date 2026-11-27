import os, math, json, random
from PIL import Image, ImageDraw, ImageFilter
from generator_core import hex_to_rgb, create_base_canvas, apply_cinematic_vignette

CX, CY = 800, 1200

# Helper drawing primitives
def draw_glow_circle(draw, x, y, r, color, alpha=180):
    for i in range(r, 0, -max(1, r//8)):
        a = int(alpha * (1 - i/r))
        draw.ellipse([x - i, y - i, x + i, y + i], fill=(color[0], color[1], color[2], a))

def draw_stars(draw, num=25, x_range=(300, 1300), y_range=(800, 1600)):
    for _ in range(num):
        x = random.randint(x_range[0], x_range[1])
        y = random.randint(y_range[0], y_range[1])
        r = random.randint(1, 4)
        draw.ellipse([x-r, y-r, x+r, y+r], fill=(255, 255, 255, random.randint(120, 240)))

# --- Subject Specific Renderers ---

def render_fiber_cube(draw, accent): # 5: tu-it-and-applications
    # Isometric glass cube
    size = 280
    top = [(CX, CY - size), (CX + int(size*0.86), CY - size//2), (CX, CY), (CX - int(size*0.86), CY - size//2)]
    left = [(CX - int(size*0.86), CY - size//2), (CX, CY), (CX, CY + size), (CX - int(size*0.86), CY + size//2)]
    right = [(CX + int(size*0.86), CY - size//2), (CX, CY), (CX, CY + size), (CX + int(size*0.86), CY + size//2)]
    
    draw.polygon(top, fill=(15, 25, 45, 160), outline=(accent[0], accent[1], accent[2], 220), width=4)
    draw.polygon(left, fill=(10, 18, 35, 180), outline=(accent[0], accent[1], accent[2], 180), width=4)
    draw.polygon(right, fill=(8, 14, 28, 200), outline=(accent[0], accent[1], accent[2], 220), width=4)
    
    # Internal glowing fiber optic filaments
    for _ in range(18):
        x1 = CX + random.randint(-int(size*0.6), int(size*0.6))
        y1 = CY + random.randint(-int(size*0.6), int(size*0.6))
        x2 = CX + random.randint(-int(size*0.6), int(size*0.6))
        y2 = CY + random.randint(-int(size*0.6), int(size*0.6))
        draw.line([(x1, y1), (x2, y2)], fill=(0, 220, 255, 190), width=3)
        draw.ellipse([x2-5, y2-5, x2+5, y2+5], fill=(255, 255, 255, 240))

def render_vellum_books(draw, accent): # 6: tu-english-ii
    # Stack of classical leather/vellum volumes
    bx, by = CX, CY + 80
    for i in range(3):
        y_off = by - i * 65
        w, h = 420 - i*20, 55
        # Book body
        draw.rounded_rectangle([bx - w//2, y_off - h//2, bx + w//2, y_off + h//2], radius=10, fill=(35, 30, 45, 240), outline=(accent[0], accent[1], accent[2], 200), width=3)
        # Gilt page lines
        draw.line([(bx - w//2 + 30, y_off), (bx + w//2 - 15, y_off)], fill=(225, 195, 120, 220), width=2)
        draw.line([(bx - w//2 + 30, y_off - 12), (bx + w//2 - 15, y_off - 12)], fill=(225, 195, 120, 160), width=2)
    # Candle on top
    cy_c = by - 3 * 65 - 40
    draw.rectangle([CX - 12, cy_c - 60, CX + 12, cy_c], fill=(230, 225, 210, 255), outline=(100, 90, 80, 200), width=2)
    # Flame & glow
    draw_glow_circle(draw, CX, cy_c - 85, 90, (255, 180, 50), 100)
    draw.polygon([(CX, cy_c - 110), (CX + 14, cy_c - 75), (CX - 14, cy_c - 75)], fill=(255, 220, 120, 255))
    draw.polygon([(CX, cy_c - 100), (CX + 7, cy_c - 78), (CX - 7, cy_c - 78)], fill=(255, 255, 255, 255))

def render_executive_skyline(draw, accent): # 7: tu-financial-accounting
    # Profile / financial towers double exposure
    # Sky towers
    towers = [(-280, 240, 70), (-180, 360, 80), (-80, 420, 90), (30, 380, 85), (140, 320, 75), (230, 250, 70)]
    for ox, h, w in towers:
        draw.rectangle([CX + ox, CY + 220 - h, CX + ox + w, CY + 220], fill=(20, 25, 38, 230), outline=(accent[0], accent[1], accent[2], 160), width=2)
        # Windows
        for wy in range(CY + 220 - h + 20, CY + 200, 25):
            for wx in range(CX + ox + 15, CX + ox + w - 10, 20):
                if random.random() > 0.3:
                    draw.rectangle([wx, wy, wx + 6, wy + 10], fill=(240, 245, 255, 180))
    # Elegant circular frame
    draw.ellipse([CX - 320, CY - 320, CX + 320, CY + 320], outline=(accent[0], accent[1], accent[2], 230), width=4)

def render_aperture_iris(draw, accent): # 8: tu-macro-economics-for-business
    # 8-blade camera aperture iris
    r = 300
    draw.ellipse([CX - r - 20, CY - r - 20, CX + r + 20, CY + r + 20], outline=(accent[0], accent[1], accent[2], 240), width=5)
    draw.ellipse([CX - r, CY - r, CX + r, CY + r], fill=(15, 25, 28, 220), outline=(120, 160, 160, 180), width=2)
    # Blades
    num_blades = 8
    for i in range(num_blades):
        a1 = math.radians(i * (360 / num_blades))
        a2 = math.radians((i + 1) * (360 / num_blades))
        p1 = (CX + int(r * math.cos(a1)), CY + int(r * math.sin(a1)))
        p2 = (CX + int((r*0.4) * math.cos(a1 + 0.4)), CY + int((r*0.4) * math.sin(a1 + 0.4)))
        p3 = (CX + int(r * math.cos(a2)), CY + int(r * math.sin(a2)))
        draw.polygon([p1, p2, p3], fill=(25, 38, 42, 210), outline=(accent[0], accent[1], accent[2], 200), width=3)
    # Glowing center
    draw_glow_circle(draw, CX, CY, 90, accent, 180)

def render_compass_balance(draw, accent): # 9: tu-seminar-on-contemporary-issues-of-macro-economics
    # Central nautical compass & balance beam
    # Balance beam
    draw.line([(CX - 320, CY - 40), (CX + 320, CY - 40)], fill=(accent[0], accent[1], accent[2], 255), width=6)
    draw.polygon([(CX, CY - 40), (CX - 35, CY + 140), (CX + 35, CY + 140)], fill=(30, 45, 50, 240), outline=(220, 230, 240, 200), width=3)
    # Suspended pans
    for sign in [-1, 1]:
        px = CX + sign * 280
        draw.line([(px, CY - 40), (px - 50, CY + 60)], fill=(180, 190, 200, 180), width=2)
        draw.line([(px, CY - 40), (px + 50, CY + 60)], fill=(180, 190, 200, 180), width=2)
        draw.arc([px - 60, CY + 40, px + 60, CY + 90], start=0, end=180, fill=(accent[0], accent[1], accent[2], 240), width=4)
    # Compass dial on fulcrum
    draw.ellipse([CX - 75, CY - 160, CX + 75, CY - 10], outline=(accent[0], accent[1], accent[2], 240), width=3)
    draw.polygon([(CX, CY - 145), (CX - 14, CY - 85), (CX, CY - 70)], fill=(240, 80, 80, 240))
    draw.polygon([(CX, CY - 25), (CX + 14, CY - 85), (CX, CY - 70)], fill=(220, 230, 240, 240))

def render_hyperbolic_mesh(draw, accent): # 10: tu-business-mathematics-ii
    # Golden parabolas & hyperbolic mesh curves
    for step in range(-12, 13):
        pts1 = []
        pts2 = []
        for x in range(CX - 350, CX + 360, 25):
            t = (x - CX) / 350.0
            # Hyperbolic paraboloid projection
            y1 = CY + int(180 * (t**2 - (step/12.0)**2) + step * 18)
            y2 = CY + int(180 * ((step/12.0)**2 - t**2) + step * 18)
            pts1.append((x, y1))
            pts2.append((x, y2))
        draw.line(pts1, fill=(accent[0], accent[1], accent[2], 140), width=2)
        draw.line(pts2, fill=(230, 200, 120, 120), width=2)

def render_hex_lattice(draw, accent): # 11: tu-database-management-system
    # 3D isometric hexagonal honeycomb prisms
    hex_r = 75
    h_dist = hex_r * 1.5
    v_dist = hex_r * math.sqrt(3)
    for row in range(-2, 3):
        for col in range(-2, 3):
            hx = CX + int(col * h_dist)
            hy = CY + int(row * v_dist + (col % 2) * (v_dist / 2))
            # Draw hex top
            pts = []
            for a in range(6):
                ang = math.radians(a * 60)
                pts.append((hx + int(hex_r * 0.9 * math.cos(ang)), hy + int(hex_r * 0.9 * math.sin(ang))))
            draw.polygon(pts, fill=(15, 22, 40, 200), outline=(accent[0], accent[1], accent[2], 230), width=3)
            # Prism depth
            if row >= 0:
                draw.line([(pts[2][0], pts[2][1]), (pts[2][0], pts[2][1] + 50)], fill=(accent[0], accent[1], accent[2], 160), width=2)
                draw.line([(pts[3][0], pts[3][1]), (pts[3][0], pts[3][1] + 50)], fill=(accent[0], accent[1], accent[2], 200), width=3)
                draw.line([(pts[4][0], pts[4][1]), (pts[4][0], pts[4][1] + 50)], fill=(accent[0], accent[1], accent[2], 160), width=2)

def render_typewriter_keys(draw, accent): # 12: tu-business-communication
    # Circular vintage typewriter keycaps in staggered rows
    rows = [(-2, 5), (-1, 6), (0, 7), (1, 6), (2, 5)]
    kr = 45
    for r_idx, count in rows:
        y = CY + r_idx * 75
        for c in range(count):
            x = CX + int((c - (count - 1) / 2.0) * 105)
            # Chrome ring
            draw.ellipse([x - kr, y - kr, x + kr, y + kr], fill=(22, 24, 30, 240), outline=(220, 225, 235, 220), width=4)
            # Inner inset
            draw.ellipse([x - kr + 8, y - kr + 8, x + kr - 8, y + kr - 8], outline=(accent[0], accent[1], accent[2], 200), width=2)
            # Mechanical slug lever extending back
            draw.line([(x, y + kr), (x, y + kr + 35)], fill=(110, 115, 130, 180), width=4)

def render_prism_refraction(draw, accent): # 13: tu-business-statistics
    # Precision triangular crystal prism & spectral dispersion
    # Equilateral triangle prism
    pr = 240
    pts = [(CX, CY - pr + 30), (CX + int(pr * 0.86), CY + int(pr * 0.5) + 30), (CX - int(pr * 0.86), CY + int(pr * 0.5) + 30)]
    draw.polygon(pts, fill=(20, 30, 45, 170), outline=(220, 240, 255, 240), width=4)
    # Incident pure white beam
    draw.line([(CX - 480, CY - 40), (CX - 70, CY + 30)], fill=(255, 255, 255, 255), width=6)
    # Spectral dispersion fan out of right face
    colors = [(255, 60, 60), (255, 140, 40), (255, 220, 40), (50, 220, 100), (40, 180, 255), (120, 60, 255), (200, 40, 240)]
    for idx, col in enumerate(colors):
        y_end = CY - 80 + idx * 35
        draw.line([(CX + 50, CY + 45), (CX + 450, y_end)], fill=(col[0], col[1], col[2], 230), width=4)

def render_chess_knight(draw, accent): # 14: tu-leadership-and-organizational-behavior
    # Towering carved chess knight silhouette
    # Base
    draw.ellipse([CX - 180, CY + 240, CX + 180, CY + 300], fill=(25, 20, 18, 250), outline=(accent[0], accent[1], accent[2], 220), width=4)
    draw.rounded_rectangle([CX - 150, CY + 200, CX + 150, CY + 250], radius=15, fill=(30, 24, 20, 250), outline=(220, 200, 140, 200), width=3)
    # Knight mane and muzzle contour
    knight_poly = [
        (CX - 80, CY + 200), (CX - 120, CY + 100), (CX - 140, CY - 20), (CX - 100, CY - 140),
        (CX - 50, CY - 240), (CX - 20, CY - 210), (CX + 20, CY - 250), (CX + 50, CY - 190),
        (CX + 110, CY - 110), (CX + 140, CY - 40), (CX + 110, CY + 10), (CX + 50, CY - 10),
        (CX + 30, CY + 50), (CX + 90, CY + 140), (CX + 80, CY + 200)
    ]
    draw.polygon(knight_poly, fill=(28, 22, 18, 255), outline=(accent[0], accent[1], accent[2], 240), width=4)
    # Amber rim light along mane
    draw.line([(CX - 50, CY - 240), (CX - 20, CY - 210), (CX + 20, CY - 250), (CX + 50, CY - 190)], fill=(255, 215, 120, 255), width=5)

def render_gyro_rings(draw, accent): # 15: tu-seminar-in-leadership-and-organizational-behavior
    # Triple-nested 3D gimbal gyro rings
    for r, width, rot in [(320, 5, 0), (240, 4, 35), (160, 4, -40)]:
        rad = math.radians(rot)
        draw.ellipse([CX - r, CY - int(r*0.65), CX + r, CY + int(r*0.65)], outline=(accent[0], accent[1], accent[2], 220), width=width)
        draw.ellipse([CX - r - 2, CY - int(r*0.65) - 2, CX + r + 2, CY + int(r*0.65) + 2], outline=(240, 215, 140, 140), width=2)
    # Center core sphere
    draw_glow_circle(draw, CX, CY, 55, accent, 240)
    draw.ellipse([CX - 25, CY - 25, CX + 25, CY + 25], fill=(255, 240, 200, 255))

def render_hourglass(draw, accent): # 16: tu-fundamentals-of-finance
    # Antique brass hourglass
    hw, hh = 220, 280
    # Top and bottom brass plates
    draw.rounded_rectangle([CX - hw - 30, CY - hh - 25, CX + hw + 30, CY - hh + 15], radius=10, fill=(40, 35, 25, 255), outline=(225, 195, 100, 240), width=4)
    draw.rounded_rectangle([CX - hw - 30, CY + hh - 15, CX + hw + 30, CY + hh + 25], radius=10, fill=(40, 35, 25, 255), outline=(225, 195, 100, 240), width=4)
    # Brass side pillars
    draw.line([(CX - hw, CY - hh), (CX - hw, CY + hh)], fill=(225, 195, 100, 240), width=8)
    draw.line([(CX + hw, CY - hh), (CX + hw, CY + hh)], fill=(225, 195, 100, 240), width=8)
    # Glass bulbs
    pts_top = [(CX - hw + 20, CY - hh + 15), (CX - 25, CY), (CX + 25, CY), (CX + hw - 20, CY - hh + 15)]
    pts_bot = [(CX - 25, CY), (CX - hw + 20, CY + hh - 15), (CX + hw - 20, CY + hh - 15), (CX + 25, CY)]
    draw.polygon(pts_top, fill=(15, 30, 25, 140), outline=(accent[0], accent[1], accent[2], 200), width=3)
    draw.polygon(pts_bot, fill=(15, 30, 25, 140), outline=(accent[0], accent[1], accent[2], 200), width=3)
    # Glowing golden sand falling
    draw.polygon([(CX - 15, CY), (CX + 15, CY), (CX + 60, CY + hh - 25), (CX - 60, CY + hh - 25)], fill=(245, 210, 80, 240))
    draw.line([(CX, CY), (CX, CY + hh - 30)], fill=(255, 255, 200, 255), width=3)

def render_dividers(draw, accent): # 17: tu-cost-and-management-accounting
    # Heavy brass engineering drafting dividers over blueprint
    # Compass pivot head
    draw.ellipse([CX - 35, CY - 260, CX + 35, CY - 190], fill=(45, 50, 60, 255), outline=(230, 210, 130, 240), width=4)
    # Two legs extending down at an angle
    draw.polygon([(CX - 15, CY - 200), (CX - 220, CY + 240), (CX - 205, CY + 240), (CX - 5, CY - 200)], fill=(50, 55, 65, 255), outline=(225, 195, 100, 220), width=3)
    draw.polygon([(CX + 5, CY - 200), (CX + 205, CY + 240), (CX + 220, CY + 240), (CX + 15, CY - 200)], fill=(50, 55, 65, 255), outline=(225, 195, 100, 220), width=3)
    # Measuring arc
    draw.arc([CX - 140, CY - 40, CX + 140, CY + 180], start=210, end=330, fill=(accent[0], accent[1], accent[2], 240), width=4)

def render_justice_scales(draw, accent): # 18: tu-legal-environment-for-business-in-nepal
    # Scales of Justice held aloft with blue embers
    # Central beam
    draw.line([(CX - 280, CY - 100), (CX + 280, CY - 100)], fill=(accent[0], accent[1], accent[2], 255), width=6)
    draw.ellipse([CX - 25, CY - 125, CX + 25, CY - 75], fill=(30, 45, 55, 255), outline=(230, 240, 255, 240), width=4)
    # Suspension chains & pans
    for sign in [-1, 1]:
        px = CX + sign * 250
        draw.line([(px, CY - 100), (px - 60, CY + 80)], fill=(180, 210, 230, 190), width=2)
        draw.line([(px, CY - 100), (px + 60, CY + 80)], fill=(180, 210, 230, 190), width=2)
        draw.arc([px - 75, CY + 50, px + 75, CY + 120], start=0, end=180, fill=(accent[0], accent[1], accent[2], 240), width=5)
    # Upright sword behind fulcrum
    draw.line([(CX, CY - 240), (CX, CY + 200)], fill=(220, 230, 245, 220), width=5)

def render_neural_hand(draw, accent): # 19: tu-human-resource-management-and-technology
    # Faceless reaching hand silhouette with glowing digital nodes
    # Concentric pulse waves
    for r in [320, 240, 160]:
        draw.ellipse([CX - r, CY - r, CX + r, CY + r], outline=(accent[0], accent[1], accent[2], 120), width=2)
    # Node constellation
    nodes = [
        (CX, CY - 160), (CX - 120, CY - 100), (CX + 130, CY - 80),
        (CX - 80, CY + 20), (CX + 90, CY + 40), (CX - 160, CY + 120),
        (CX, CY + 140), (CX + 150, CY + 150)
    ]
    for i in range(len(nodes)):
        for j in range(i + 1, len(nodes)):
            if math.hypot(nodes[i][0]-nodes[j][0], nodes[i][1]-nodes[j][1]) < 220:
                draw.line([nodes[i], nodes[j]], fill=(accent[0], accent[1], accent[2], 160), width=2)
        draw_glow_circle(draw, nodes[i][0], nodes[i][1], 20, accent, 220)
        draw.ellipse([nodes[i][0]-6, nodes[i][1]-6, nodes[i][0]+6, nodes[i][1]+6], fill=(255, 255, 255, 255))

def render_loom_tapestry(draw, accent): # 20: tu-sociology-for-business-management
    # Woven silk threads crossing in geometric tapestry
    rw, rh = 300, 300
    draw.rectangle([CX - rw, CY - rh, CX + rw, CY + rh], outline=(accent[0], accent[1], accent[2], 220), width=6)
    # Warp & weft threads
    for o in range(-rw + 30, rw, 35):
        draw.line([(CX + o, CY - rh), (CX + o, CY + rh)], fill=(220, 160, 60, 150), width=2)
        draw.line([(CX - rw, CY + o), (CX + rw, CY + o)], fill=(accent[0], accent[1], accent[2], 150), width=2)
    # Diamond center pattern
    draw.polygon([(CX, CY - 180), (CX + 180, CY), (CX, CY + 180), (CX - 180, CY)], outline=(255, 240, 180, 220), width=4)

def render_lantern(draw, accent): # 21: tu-fundamentals-of-marketing
    # Ornate street lantern with glowing flame & cobblestone reflections
    lw, lh = 120, 220
    draw.polygon([(CX - lw, CY - lh), (CX + lw, CY - lh), (CX + int(lw*0.7), CY + lh), (CX - int(lw*0.7), CY + lh)], fill=(20, 15, 25, 200), outline=(accent[0], accent[1], accent[2], 240), width=4)
    # Lantern roof cap
    draw.polygon([(CX, CY - lh - 70), (CX + lw + 25, CY - lh), (CX - lw - 25, CY - lh)], fill=(35, 25, 40, 255), outline=(220, 180, 200, 220), width=3)
    # Glowing interior flame
    draw_glow_circle(draw, CX, CY, 110, accent, 240)
    draw.polygon([(CX, CY - 40), (CX + 15, CY + 15), (CX - 15, CY + 15)], fill=(255, 240, 220, 255))

def render_armillary_sphere(draw, accent): # 22: tu-financial-management
    # Armillary sphere with concentric brass rings
    r = 280
    draw.ellipse([CX - r, CY - r, CX + r, CY + r], outline=(accent[0], accent[1], accent[2], 240), width=5)
    # Tilted meridian rings
    draw.ellipse([CX - r, CY - int(r*0.45), CX + r, CY + int(r*0.45)], outline=(220, 200, 120, 200), width=4)
    draw.ellipse([CX - int(r*0.5), CY - r, CX + int(r*0.5), CY + r], outline=(220, 200, 120, 200), width=4)
    # Diagonal zodiac band
    draw.line([(CX - int(r*0.8), CY - int(r*0.6)), (CX + int(r*0.8), CY + int(r*0.6))], fill=(accent[0], accent[1], accent[2], 220), width=4)
    # Center sun orb
    draw_glow_circle(draw, CX, CY, 60, (255, 215, 80), 220)
    draw.ellipse([CX - 25, CY - 25, CX + 25, CY + 25], fill=(255, 240, 180, 255))

def render_cedar_ridge(draw, accent): # 23: tu-business-environment
    # Lone evergreen cedar tree on mountain ridge
    # Mountain ridge silhouette
    draw.polygon([(CX - 400, CY + 280), (CX - 120, CY + 140), (CX + 180, CY + 200), (CX + 400, CY + 280)], fill=(18, 15, 20, 255), outline=(accent[0], accent[1], accent[2], 200), width=3)
    # Trunk
    draw.polygon([(CX - 60, CY + 160), (CX - 20, CY - 100), (CX + 10, CY - 100), (CX + 20, CY + 180)], fill=(25, 20, 15, 255))
    # Foliage tiers
    for ty, tw in [(-120, 160), (-40, 220), (40, 270)]:
        draw.polygon([(CX - tw//2, CY + ty + 40), (CX, CY + ty - 60), (CX + tw//2, CY + ty + 40)], fill=(20, 30, 25, 240), outline=(accent[0], accent[1], accent[2], 180), width=3)

def render_wax_seal_key(draw, accent): # 24: tu-taxation-and-auditing
    # Deep red wax seal stamped with crest beside iron key
    sx, sy = CX - 90, CY
    # Wax medallion
    draw.ellipse([sx - 150, sy - 150, sx + 150, sy + 150], fill=(120, 20, 25, 250), outline=(180, 30, 40, 240), width=6)
    draw.ellipse([sx - 110, sy - 110, sx + 110, sy + 110], outline=(accent[0], accent[1], accent[2], 200), width=3)
    # Heraldic crest shield
    draw.polygon([(sx, sy - 60), (sx + 45, sy - 20), (sx + 35, sy + 40), (sx, sy + 70), (sx - 35, sy + 40), (sx - 45, sy - 20)], fill=(90, 15, 20, 255), outline=(220, 200, 140, 220), width=3)
    # Antique iron key
    kx, ky = CX + 120, CY
    draw.ellipse([kx - 50, ky - 180, kx + 50, ky - 80], outline=(200, 205, 215, 230), width=6)
    draw.line([(kx, ky - 80), (kx, ky + 160)], fill=(200, 205, 215, 230), width=8)
    draw.line([(kx, ky + 100), (kx + 40, ky + 100)], fill=(200, 205, 215, 230), width=6)
    draw.line([(kx, ky + 140), (kx + 50, ky + 140)], fill=(200, 205, 215, 230), width=6)

def render_watchmaker_gears(draw, accent): # 25: tu-operations-management
    # Precision interlocking watchmaker gears
    def draw_gear(gx, gy, gr, teeth, color):
        draw.ellipse([gx - gr, gy - gr, gx + gr, gy + gr], outline=color, width=4)
        for t in range(teeth):
            ang = math.radians(t * (360 / teeth))
            x1 = gx + int(gr * math.cos(ang))
            y1 = gy + int(gr * math.sin(ang))
            x2 = gx + int((gr + 16) * math.cos(ang))
            y2 = gy + int((gr + 16) * math.sin(ang))
            draw.line([(x1, y1), (x2, y2)], fill=color, width=5)
        # Spokes & hub
        draw.ellipse([gx - gr//3, gy - gr//3, gx + gr//3, gy + gr//3], fill=(15, 20, 30, 255), outline=color, width=3)
        for s in range(4):
            ang = math.radians(s * 90)
            draw.line([(gx, gy), (gx + int(gr * math.cos(ang)), gy + int(gr * math.sin(ang)))], fill=color, width=3)
    
    draw_gear(CX - 110, CY - 60, 180, 24, (accent[0], accent[1], accent[2], 240))
    draw_gear(CX + 130, CY + 80, 130, 18, (220, 200, 130, 220))

def render_server_corridors(draw, accent): # 26: tu-business-information-system
    # One-point perspective infinite server corridor
    for step in range(1, 9):
        factor = step / 8.0
        w = int(600 * factor)
        h = int(500 * factor)
        draw.rectangle([CX - w//2, CY - h//2, CX + w//2, CY + h//2], outline=(accent[0], accent[1], accent[2], int(220 * factor)), width=3)
        # Server LED lines
        for ly in range(CY - h//2 + 20, CY + h//2, max(15, int(40*factor))):
            draw.line([(CX - w//2 + 10, ly), (CX - w//2 + 30, ly)], fill=(0, 255, 200, 240), width=2)
            draw.line([(CX + w//2 - 30, ly), (CX + w//2 - 10, ly)], fill=(0, 200, 255, 240), width=2)
    # Vanishing point beam
    draw_glow_circle(draw, CX, CY, 60, accent, 220)

def render_mind_currents(draw, accent): # 27: tu-psychology
    # Glass profile with swirling bioluminescent currents
    draw.ellipse([CX - 220, CY - 240, CX + 220, CY + 200], fill=(18, 15, 30, 200), outline=(accent[0], accent[1], accent[2], 220), width=4)
    # Neural swirl lines
    for i in range(12):
        r_inner = 50 + i * 15
        draw.arc([CX - r_inner, CY - r_inner, CX + r_inner, CY + r_inner], start=i*30, end=i*30 + 180, fill=(accent[0], accent[1], accent[2], 200), width=3)
    draw_glow_circle(draw, CX, CY - 50, 90, (180, 120, 255), 180)

def render_topographic_loupe(draw, accent): # 28: tu-business-research-methods
    # Heavy brass magnifying glass revealing topographical contour lines
    lr = 220
    draw.ellipse([CX - lr, CY - lr, CX + lr, CY + lr], fill=(20, 18, 15, 230), outline=(230, 195, 110, 255), width=8)
    # Brass handle
    draw.polygon([(CX + int(lr*0.7), CY + int(lr*0.7)), (CX + int(lr*0.7) + 20, CY + int(lr*0.7) - 10), (CX + lr + 140, CY + lr + 120), (CX + lr + 120, CY + lr + 140)], fill=(180, 140, 70, 255), outline=(230, 195, 110, 255), width=3)
    # Topo contours inside lens
    for cr in [40, 80, 120, 160, 190]:
        draw.ellipse([CX - cr + 15, CY - cr - 10, CX + cr + 15, CY + cr - 10], outline=(accent[0], accent[1], accent[2], 200), width=2)

def render_bronze_bull(draw, accent): # 29: tu-financial-markets-and-services
    # Muscular charging bronze bull statue silhouette
    bull_poly = [
        (CX - 220, CY + 140), (CX - 260, CY + 80), (CX - 200, CY - 40), (CX - 120, CY - 120),
        (CX - 60, CY - 180), (CX, CY - 200), (CX + 80, CY - 150), (CX + 140, CY - 80),
        (CX + 240, CY - 60), (CX + 280, CY + 20), (CX + 220, CY + 120), (CX + 120, CY + 160),
        (CX, CY + 180), (CX - 120, CY + 180)
    ]
    draw.polygon(bull_poly, fill=(25, 30, 25, 255), outline=(accent[0], accent[1], accent[2], 240), width=5)
    # Horns
    draw.line([(CX + 180, CY - 110), (CX + 260, CY - 190)], fill=(230, 210, 140, 240), width=8)
    draw.line([(CX + 120, CY - 130), (CX + 180, CY - 220)], fill=(230, 210, 140, 240), width=8)

def render_pagoda_temple(draw, accent): # 30: tu-nepalese-history-and-politics
    # Carved Nepali pagoda temple finial (Gajur) and multi-tier eaves
    # Pinnacle (Gajur)
    draw.polygon([(CX, CY - 260), (CX - 25, CY - 160), (CX + 25, CY - 160)], fill=(235, 195, 70, 255), outline=(255, 230, 140, 255), width=3)
    draw.ellipse([CX - 35, CY - 160, CX + 35, CY - 110], fill=(215, 175, 50, 255))
    # Tier 1 Roof
    draw.polygon([(CX - 260, CY - 20), (CX - 140, CY - 100), (CX + 140, CY - 100), (CX + 260, CY - 20), (CX, CY - 45)], fill=(35, 20, 20, 255), outline=(accent[0], accent[1], accent[2], 240), width=4)
    # Tier 2 Roof (larger)
    draw.polygon([(CX - 340, CY + 140), (CX - 200, CY + 40), (CX + 200, CY + 40), (CX + 340, CY + 140), (CX, CY + 100)], fill=(30, 15, 15, 255), outline=(accent[0], accent[1], accent[2], 240), width=4)

def render_origami_boat(draw, accent): # 31: tu-entrepreneurship-and-business-resource-mapping
    # White geometric origami boat sailing on calm water
    # Water ripples
    for r in range(120, 360, 50):
        draw.ellipse([CX - r, CY + 100, CX + r, CY + 220], outline=(accent[0], accent[1], accent[2], 90), width=2)
    # Boat facets
    hull = [(CX - 260, CY + 80), (CX - 160, CY + 160), (CX + 160, CY + 160), (CX + 260, CY + 80), (CX, CY + 110)]
    draw.polygon(hull, fill=(240, 245, 250, 255), outline=(180, 190, 205, 220), width=3)
    # Main sail
    sail1 = [(CX, CY - 180), (CX, CY + 80), (CX - 160, CY + 80)]
    sail2 = [(CX, CY - 180), (CX, CY + 80), (CX + 140, CY + 80)]
    draw.polygon(sail1, fill=(225, 230, 240, 255), outline=(170, 180, 195, 220), width=3)
    draw.polygon(sail2, fill=(200, 210, 225, 255), outline=(160, 170, 185, 220), width=3)

def render_biometric_eye(draw, accent): # 32: tu-e-commerce
    # Biometric eye aperture with gold telemetry HUD rings
    # Outer telemetry rings
    for r in [280, 250, 210]:
        draw.ellipse([CX - r, CY - r, CX + r, CY + r], outline=(accent[0], accent[1], accent[2], 180), width=2)
    # Tick marks
    for deg in range(0, 360, 15):
        rad = math.radians(deg)
        draw.line([(CX + 260*math.cos(rad), CY + 260*math.sin(rad)), (CX + 280*math.cos(rad), CY + 280*math.sin(rad))], fill=(accent[0], accent[1], accent[2], 220), width=2)
    # Iris aperture
    draw.ellipse([CX - 130, CY - 130, CX + 130, CY + 130], fill=(20, 25, 35, 240), outline=(255, 240, 160, 240), width=4)
    draw_glow_circle(draw, CX, CY, 60, accent, 240)
    draw.ellipse([CX - 35, CY - 35, CX + 35, CY + 35], fill=(5, 8, 12, 255), outline=(255, 255, 255, 240), width=2)

def render_corinthian_columns(draw, accent): # 33: tu-business-ethics-and-corporate-governance
    # Classical Corinthian fluted columns in solemn symmetry
    for col_x in [CX - 160, CX + 160]:
        # Capital top
        draw.rounded_rectangle([col_x - 70, CY - 220, col_x + 70, CY - 170], radius=10, fill=(35, 40, 50, 255), outline=(accent[0], accent[1], accent[2], 220), width=3)
        # Column shaft flutes
        draw.rectangle([col_x - 50, CY - 170, col_x + 50, CY + 200], fill=(25, 30, 38, 255), outline=(accent[0], accent[1], accent[2], 200), width=3)
        for fx in range(col_x - 35, col_x + 40, 18):
            draw.line([(fx, CY - 165), (fx, CY + 195)], fill=(180, 190, 205, 120), width=2)
        # Base
        draw.rounded_rectangle([col_x - 65, CY + 200, col_x + 65, CY + 240], radius=8, fill=(35, 40, 50, 255), outline=(accent[0], accent[1], accent[2], 220), width=3)

def render_ripple_stone(draw, accent): # 34: tu-working-capital-management
    # Smooth river stone with concentric water ripples
    for r in range(80, 360, 45):
        draw.ellipse([CX - r, CY - int(r*0.6), CX + r, CY + int(r*0.6)], outline=(accent[0], accent[1], accent[2], int(200 * (1 - r/360))), width=3)
    # Smooth dark pebble
    draw.ellipse([CX - 65, CY - 40, CX + 65, CY + 40], fill=(20, 30, 35, 255), outline=(200, 230, 240, 220), width=3)
    draw_glow_circle(draw, CX, CY, 40, accent, 160)

def render_fibonacci_spiral(draw, accent): # 35: tu-investment-analysis
    # Golden Fibonacci logarithmic spiral curve on slate
    w_box = 480
    rects = [(0, 0, 300, 300), (300, 0, 180, 180), (360, 180, 120, 120), (300, 220, 60, 60)]
    bx0, by0 = CX - 240, CY - 150
    for rx, ry, rw, rh in rects:
        draw.rectangle([bx0 + rx, by0 + ry, bx0 + rx + rw, by0 + ry + rh], outline=(accent[0], accent[1], accent[2], 140), width=2)
    # Spiral curve
    pts = []
    for deg in range(0, 720, 10):
        rad = math.radians(deg)
        r = 10 * math.exp(0.0055 * deg)
        x = CX + int(r * math.cos(rad))
        y = CY + int(r * math.sin(rad))
        pts.append((x, y))
    draw.line(pts, fill=(245, 215, 90, 240), width=4)

def render_bank_vault(draw, accent): # 36: tu-commercial-banks-management
    # Heavy bank vault door with radial locking bolts
    vr = 260
    draw.ellipse([CX - vr, CY - vr, CX + vr, CY + vr], fill=(20, 28, 45, 240), outline=(accent[0], accent[1], accent[2], 255), width=6)
    # Radial bolts
    for b in range(8):
        ang = math.radians(b * 45)
        bx1 = CX + int((vr - 40) * math.cos(ang))
        by1 = CY + int((vr - 40) * math.sin(ang))
        bx2 = CX + int((vr + 25) * math.cos(ang))
        by2 = CY + int((vr + 25) * math.sin(ang))
        draw.line([(bx1, by1), (bx2, by2)], fill=(210, 220, 240, 255), width=14)
    # Central handwheel
    draw.ellipse([CX - 90, CY - 90, CX + 90, CY + 90], outline=(accent[0], accent[1], accent[2], 240), width=5)
    for s in range(3):
        ang = math.radians(s * 120)
        draw.line([(CX, CY), (CX + int(85 * math.cos(ang)), CY + int(85 * math.sin(ang)))], fill=(210, 220, 240, 240), width=6)

def render_stone_circles(draw, accent): # 37: tu-fundamentals-of-cooperative-management
    # Concentric stone circles laid in dark earth
    for cr, num_stones in [(120, 8), (200, 14), (280, 20)]:
        for s in range(num_stones):
            ang = math.radians(s * (360 / num_stones))
            sx = CX + int(cr * math.cos(ang))
            sy = CY + int(cr * 0.7 * math.sin(ang))
            draw.ellipse([sx - 18, sy - 14, sx + 18, sy + 14], fill=(30, 45, 38, 255), outline=(accent[0], accent[1], accent[2], 200), width=2)
    draw_glow_circle(draw, CX, CY, 50, accent, 200)

def render_turbine_blades(draw, accent): # 38: tu-productivity-management
    # Titanium turbine fan blades in rotational symmetry
    tr = 260
    draw.ellipse([CX - tr, CY - tr, CX + tr, CY + tr], outline=(accent[0], accent[1], accent[2], 180), width=3)
    num_blades = 16
    for b in range(num_blades):
        ang = math.radians(b * (360 / num_blades))
        p1 = (CX + int(50 * math.cos(ang)), CY + int(50 * math.sin(ang)))
        p2 = (CX + int(tr * math.cos(ang + 0.3)), CY + int(tr * math.sin(ang + 0.3)))
        p3 = (CX + int((tr - 20) * math.cos(ang + 0.4)), CY + int((tr - 20) * math.sin(ang + 0.4)))
        draw.polygon([p1, p2, p3], fill=(30, 38, 55, 230), outline=(accent[0], accent[1], accent[2], 220), width=2)
    draw.ellipse([CX - 45, CY - 45, CX + 45, CY + 45], fill=(220, 230, 250, 255), outline=(accent[0], accent[1], accent[2], 255), width=4)

def render_scaffolding(draw, accent): # 39: tu-project-management
    # Timber scaffolding / construction lattice framework
    sw, sh = 240, 240
    for x in range(CX - sw, CX + sw + 1, 80):
        draw.line([(x, CY - sh), (x, CY + sh)], fill=(accent[0], accent[1], accent[2], 220), width=3)
    for y in range(CY - sh, CY + sh + 1, 80):
        draw.line([(CX - sw, y), (CX + sw, y)], fill=(accent[0], accent[1], accent[2], 220), width=3)
    # Diagonal braces
    draw.line([(CX - sw, CY - sh), (CX + sw, CY + sh)], fill=(230, 200, 120, 180), width=3)
    draw.line([(CX - sw, CY + sh), (CX + sw, CY - sh)], fill=(230, 200, 120, 180), width=3)

def render_cargo_ship(draw, accent): # 40: tu-supply-chain-management
    # Cargo vessel cutting through fog with amber beacon
    # Sea fog horizon
    draw.line([(CX - 400, CY + 140), (CX + 400, CY + 140)], fill=(accent[0], accent[1], accent[2], 120), width=2)
    # Ship hull
    hull = [(CX - 280, CY + 120), (CX - 220, CY + 180), (CX + 240, CY + 180), (CX + 290, CY + 110)]
    draw.polygon(hull, fill=(20, 30, 42, 255), outline=(accent[0], accent[1], accent[2], 220), width=3)
    # Deck superstructure
    draw.rectangle([CX - 140, CY + 20, CX + 40, CY + 120], fill=(25, 35, 50, 255), outline=(180, 200, 220, 200), width=2)
    # Masthead beacon
    draw_glow_circle(draw, CX + 40, CY - 40, 60, (255, 190, 60), 220)
    draw.ellipse([CX + 35, CY - 45, CX + 45, CY - 35], fill=(255, 255, 220, 255))

def render_service_bell(draw, accent): # 41: tu-service-operations-and-management
    # Polished concierge counter bell on velvet
    # Velvet plinth
    draw.rounded_rectangle([CX - 180, CY + 120, CX + 180, CY + 180], radius=12, fill=(45, 20, 30, 255), outline=(accent[0], accent[1], accent[2], 200), width=3)
    # Bell dome
    draw.ellipse([CX - 150, CY - 60, CX + 150, CY + 120], fill=(50, 55, 65, 255), outline=(225, 230, 240, 255), width=4)
    # Plunger button
    draw.rectangle([CX - 10, CY - 110, CX + 10, CY - 60], fill=(210, 215, 225, 255))
    draw.ellipse([CX - 25, CY - 130, CX + 25, CY - 100], fill=(230, 235, 245, 255), outline=(accent[0], accent[1], accent[2], 240), width=2)

def render_clay_potter(draw, accent): # 42: tu-management-of-micro-enterprise
    # Terracotta clay amphora / pottery vessel on wheel
    # Pot profile
    pot_poly = [
        (CX - 40, CY - 180), (CX + 40, CY - 180), (CX + 60, CY - 140),
        (CX + 140, CY - 20), (CX + 120, CY + 100), (CX + 60, CY + 160),
        (CX - 60, CY + 160), (CX - 120, CY + 100), (CX - 140, CY - 20), (CX - 60, CY - 140)
    ]
    draw.polygon(pot_poly, fill=(65, 30, 20, 255), outline=(accent[0], accent[1], accent[2], 240), width=4)
    # Kick wheel base
    draw.ellipse([CX - 180, CY + 160, CX + 180, CY + 220], fill=(35, 22, 18, 255), outline=(220, 160, 100, 200), width=3)

def render_parchment_calipers(draw, accent): # 43: tu-business-plan-for-micro-enterprise
    # Unrolled architect linen parchment and brass calipers
    draw.rounded_rectangle([CX - 220, CY - 160, CX + 220, CY + 160], radius=15, fill=(40, 35, 28, 240), outline=(210, 185, 120, 220), width=4)
    # Drafting curves on scroll
    draw.arc([CX - 160, CY - 100, CX + 160, CY + 100], start=30, end=150, fill=(accent[0], accent[1], accent[2], 220), width=3)
    # Calipers resting on it
    draw.line([(CX - 80, CY - 120), (CX + 80, CY + 120)], fill=(230, 210, 130, 255), width=6)
    draw.line([(CX + 80, CY - 120), (CX - 80, CY + 120)], fill=(230, 210, 130, 255), width=6)

def render_diya_lamp(draw, accent): # 44: tu-micro-finance
    # Terracotta oil lamp (diya) with warm golden flame
    # Clay bowl
    draw.ellipse([CX - 140, CY + 20, CX + 140, CY + 120], fill=(60, 30, 18, 255), outline=(accent[0], accent[1], accent[2], 240), width=4)
    # Spout
    draw.polygon([(CX - 30, CY + 40), (CX, CY - 10), (CX + 30, CY + 40)], fill=(75, 38, 24, 255))
    # Golden flame
    draw_glow_circle(draw, CX, CY - 70, 110, (255, 190, 50), 220)
    draw.polygon([(CX, CY - 130), (CX + 25, CY - 40), (CX - 25, CY - 40)], fill=(255, 230, 120, 255))
    draw.polygon([(CX, CY - 110), (CX + 12, CY - 50), (CX - 12, CY - 50)], fill=(255, 255, 255, 255))

def render_wooden_shield(draw, accent): # 45: tu-micro-insurance
    # Hand-carved wooden shield with silver leaf inlay
    shield = [(CX, CY - 220), (CX + 160, CY - 160), (CX + 140, CY + 60), (CX, CY + 220), (CX - 140, CY + 60), (CX - 160, CY - 160)]
    draw.polygon(shield, fill=(35, 25, 20, 255), outline=(accent[0], accent[1], accent[2], 240), width=5)
    # Silver leaf filigree
    draw.line([(CX, CY - 180), (CX, CY + 170)], fill=(220, 230, 240, 220), width=4)
    for off in [-80, -20, 40, 100]:
        draw.line([(CX, CY + off), (CX - 60, CY + off - 40)], fill=(220, 230, 240, 200), width=3)
        draw.line([(CX, CY + off), (CX + 60, CY + off - 40)], fill=(220, 230, 240, 200), width=3)

def render_obsidian_mirror(draw, accent): # 46: tu-consumer-behavior
    # Polished obsidian mirror reflecting spectral light
    mr_w, mr_h = 160, 240
    draw.ellipse([CX - mr_w, CY - mr_h, CX + mr_w, CY + mr_h], fill=(12, 14, 18, 255), outline=(accent[0], accent[1], accent[2], 240), width=6)
    # Spectral reflection ray cutting across
    draw.line([(CX - mr_w + 30, CY + 100), (CX + mr_w - 30, CY - 100)], fill=(255, 230, 245, 240), width=5)
    draw_glow_circle(draw, CX, CY, 70, accent, 180)

def render_interlocking_keys(draw, accent): # 47: tu-fundamentals-of-selling
    # Two solid brass keys interlocking
    for sign, rot in [(-1, -35), (1, 35)]:
        rad = math.radians(rot)
        kx = CX + sign * 50
        ky = CY
        # Bow head
        draw.ellipse([kx - 45, ky - 160, kx + 45, ky - 70], outline=(235, 205, 110, 255), width=6)
        # Shaft
        draw.line([(kx, ky - 70), (kx, ky + 140)], fill=(235, 205, 110, 255), width=8)
        # Bit
        draw.line([(kx, ky + 90), (kx + sign * 40, ky + 90)], fill=(235, 205, 110, 255), width=6)
        draw.line([(kx, ky + 125), (kx + sign * 45, ky + 125)], fill=(235, 205, 110, 255), width=6)

def render_logistics_lanes(draw, accent): # 48: tu-distribution-management
    # Illuminated logistics shipping lanes on globe curve
    gr = 280
    draw.arc([CX - gr, CY - int(gr*0.8), CX + gr, CY + int(gr*0.8)], start=180, end=360, fill=(accent[0], accent[1], accent[2], 140), width=3)
    # Great circle arcs
    for offset in [-120, -40, 40, 120]:
        draw.arc([CX - 240 + offset, CY - 200, CX + 240 + offset, CY + 160], start=200, end=340, fill=(245, 215, 120, 220), width=3)
    # Glowing airport/hub nodes
    for nx, ny in [(CX - 140, CY - 40), (CX - 30, CY - 90), (CX + 110, CY - 60), (CX + 210, CY - 20)]:
        draw_glow_circle(draw, nx, ny, 20, accent, 240)
        draw.ellipse([nx - 5, ny - 5, nx + 5, ny + 5], fill=(255, 255, 255, 255))

def render_archery_target(draw, accent): # 49: tu-sales-management
    # Archery target with golden arrow in bullseye
    for r in [260, 210, 160, 110, 60]:
        col = (accent[0], accent[1], accent[2], 220) if r in [260, 160, 60] else (220, 225, 235, 200)
        draw.ellipse([CX - r, CY - r, CX + r, CY + r], outline=col, width=4)
    draw.ellipse([CX - 30, CY - 30, CX + 30, CY + 30], fill=(225, 30, 70, 255))
    # Golden arrow dead center
    draw.line([(CX + 160, CY - 160), (CX, CY)], fill=(245, 215, 90, 255), width=6)
    # Fletching
    draw.line([(CX + 160, CY - 160), (CX + 180, CY - 140)], fill=(245, 215, 90, 255), width=4)
    draw.line([(CX + 160, CY - 160), (CX + 140, CY - 180)], fill=(245, 215, 90, 255), width=4)

def render_film_projector(draw, accent): # 50: tu-fundamentals-of-advertising
    # Vintage film projector conical light beam cutting through theatrical haze
    draw_glow_circle(draw, CX - 220, CY - 50, 70, accent, 220)
    draw.rectangle([CX - 280, CY - 90, CX - 200, CY - 10], fill=(30, 32, 40, 255), outline=(accent[0], accent[1], accent[2], 240), width=3)
    # Conical volumetric beam
    beam = [(CX - 200, CY - 50), (CX + 320, CY - 220), (CX + 320, CY + 120)]
    draw.polygon(beam, fill=(accent[0], accent[1], accent[2], 70), outline=(255, 240, 245, 160), width=2)

def render_nepali_coin(draw, accent): # 51: tu-taxation-in-nepal
    # Nepali copper coin (Dam/Paisa) with mandala on Lokta paper
    cr = 220
    draw.ellipse([CX - cr, CY - cr, CX + cr, CY + cr], fill=(75, 35, 25, 255), outline=(accent[0], accent[1], accent[2], 255), width=6)
    # Central square hole
    draw.rectangle([CX - 45, CY - 45, CX + 45, CY + 45], fill=(8, 10, 15, 255), outline=(230, 170, 100, 240), width=3)
    # Traditional petal mandala
    for p in range(8):
        ang = math.radians(p * 45)
        px = CX + int(120 * math.cos(ang))
        py = CY + int(120 * math.sin(ang))
        draw.ellipse([px - 25, py - 25, px + 25, py + 25], outline=(225, 160, 80, 200), width=3)

def render_leather_ledger(draw, accent): # 52: tu-corporate-accounting
    # Bound leather ledger with gilt edges & bookmark ribbon
    lw, lh = 360, 240
    draw.rounded_rectangle([CX - lw//2, CY - lh//2, CX + lw//2, CY + lh//2], radius=16, fill=(35, 32, 40, 255), outline=(accent[0], accent[1], accent[2], 220), width=5)
    # Gilt edge line
    draw.line([(CX - lw//2 + 25, CY + lh//2 - 15), (CX + lw//2 - 25, CY + lh//2 - 15)], fill=(225, 195, 110, 240), width=4)
    # Red silk bookmark ribbon
    draw.line([(CX + 40, CY - lh//2), (CX + 40, CY + lh//2 + 60)], fill=(195, 35, 45, 240), width=8)

def render_balance_scale(draw, accent): # 53: tu-budgeting
    # Antique brass balance scale with calibrated metric weights
    draw.line([(CX - 280, CY - 60), (CX + 280, CY - 60)], fill=(225, 195, 110, 240), width=6)
    draw.line([(CX, CY - 180), (CX, CY + 140)], fill=(225, 195, 110, 240), width=8)
    for sign in [-1, 1]:
        px = CX + sign * 250
        draw.line([(px, CY - 60), (px - 50, CY + 60)], fill=(180, 170, 150, 180), width=2)
        draw.line([(px, CY - 60), (px + 50, CY + 60)], fill=(180, 170, 150, 180), width=2)
        draw.arc([px - 60, CY + 35, px + 60, CY + 90], start=0, end=180, fill=(accent[0], accent[1], accent[2], 220), width=4)
        # Weights
        draw.rectangle([px - 15, CY + 45, px + 15, CY + 65], fill=(235, 205, 120, 255))

def render_anchor_compass(draw, accent): # 54: tu-accounting-for-insurance
    # Heavy maritime anchor & nautical compass
    draw.ellipse([CX - 40, CY - 240, CX + 40, CY - 160], outline=(accent[0], accent[1], accent[2], 240), width=6)
    draw.line([(CX, CY - 160), (CX, CY + 160)], fill=(65, 75, 90, 255), width=10)
    draw.line([(CX - 120, CY - 100), (CX + 120, CY - 100)], fill=(65, 75, 90, 255), width=8)
    # Flukes
    draw.arc([CX - 180, CY + 40, CX + 180, CY + 200], start=0, end=180, fill=(accent[0], accent[1], accent[2], 240), width=8)

def render_chess_king(draw, accent): # 55: tu-strategic-management
    # Carved marble king piece with cross finial
    # Finial cross
    draw.line([(CX, CY - 250), (CX, CY - 190)], fill=(245, 215, 120, 255), width=6)
    draw.line([(CX - 25, CY - 225), (CX + 25, CY - 225)], fill=(245, 215, 120, 255), width=6)
    # Crown head
    draw.rounded_rectangle([CX - 75, CY - 190, CX + 75, CY - 130], radius=12, fill=(45, 40, 35, 255), outline=(accent[0], accent[1], accent[2], 240), width=4)
    # Shaft & Base
    draw.polygon([(CX - 60, CY - 130), (CX - 35, CY + 120), (CX + 35, CY + 120), (CX + 60, CY - 130)], fill=(40, 36, 30, 255), outline=(220, 200, 140, 200), width=3)
    draw.ellipse([CX - 150, CY + 120, CX + 150, CY + 200], fill=(45, 40, 35, 255), outline=(accent[0], accent[1], accent[2], 240), width=5)

def render_volatility_mesh(draw, accent): # 56: tu-financial-derivatives
    # 3D wireframe volatility surface model
    for i in range(-8, 9):
        pts = []
        for j in range(-12, 13):
            u = j / 12.0
            v = i / 8.0
            x = CX + int(u * 340 + v * 80)
            y = CY + int(v * 160 - 80 * math.sin(u * math.pi) * math.cos(v * math.pi))
            pts.append((x, y))
        draw.line(pts, fill=(accent[0], accent[1], accent[2], 180), width=2)
    # Longitudinal lines
    for j in range(-12, 13, 2):
        pts = []
        for i in range(-8, 9):
            u = j / 12.0
            v = i / 8.0
            x = CX + int(u * 340 + v * 80)
            y = CY + int(v * 160 - 80 * math.sin(u * math.pi) * math.cos(v * math.pi))
            pts.append((x, y))
        draw.line(pts, fill=(0, 240, 200, 160), width=2)

def render_bamboo_basket(draw, accent): # 57: tu-microfinance-management
    # Woven bamboo basket with golden grain seeds
    draw.ellipse([CX - 180, CY + 40, CX + 180, CY + 200], fill=(40, 32, 22, 255), outline=(accent[0], accent[1], accent[2], 220), width=4)
    # Woven cross-hatches
    for d in range(-140, 150, 30):
        draw.line([(CX + d, CY + 60), (CX + d + 40, CY + 180)], fill=(210, 175, 100, 160), width=2)
        draw.line([(CX + d + 40, CY + 60), (CX + d, CY + 180)], fill=(210, 175, 100, 160), width=2)
    # Wheat stalks
    for ang in [-35, -15, 15, 35]:
        rad = math.radians(ang)
        draw.line([(CX, CY + 60), (CX + int(180 * math.sin(rad)), CY - int(180 * math.cos(rad)))], fill=(245, 215, 110, 220), width=3)

def render_lighthouse(draw, accent): # 58: tu-insurance-and-risk-management
    # Lighthouse beacon sweeping over midnight ocean waves
    draw.polygon([(CX - 50, CY + 160), (CX - 30, CY - 140), (CX + 30, CY - 140), (CX + 50, CY + 160)], fill=(30, 35, 45, 255), outline=(accent[0], accent[1], accent[2], 220), width=3)
    # Lantern room & beam
    draw.rectangle([CX - 35, CY - 180, CX + 35, CY - 140], fill=(220, 240, 255, 255))
    beam = [(CX + 35, CY - 160), (CX + 380, CY - 260), (CX + 380, CY - 40)]
    draw.polygon(beam, fill=(accent[0], accent[1], accent[2], 75), outline=(255, 255, 220, 180), width=2)

def render_gold_ingot(draw, accent): # 59: tu-corporate-financing-decision
    # Stamped solid gold bullion bar
    top = [(CX - 220, CY - 40), (CX + 220, CY - 40), (CX + 160, CY + 40), (CX - 160, CY + 40)]
    draw.polygon(top, fill=(245, 215, 80, 255), outline=(255, 245, 160, 255), width=3)
    front = [(CX - 160, CY + 40), (CX + 160, CY + 40), (CX + 180, CY + 120), (CX - 180, CY + 120)]
    draw.polygon(front, fill=(210, 175, 40, 255), outline=(235, 195, 60, 255), width=3)
    draw_glow_circle(draw, CX, CY, 90, accent, 180)

def render_forge_links(draw, accent): # 60: tu-industrial-relations
    # Two heavy industrial iron links in molten weld
    for ox in [-70, 70]:
        draw.rounded_rectangle([CX + ox - 110, CY - 75, CX + ox + 110, CY + 75], radius=35, outline=(140, 145, 155, 255), width=16)
    # Molten weld glow
    draw_glow_circle(draw, CX, CY, 60, (255, 120, 30), 240)

def render_jeweler_loupe(draw, accent): # 61: tu-total-quality-management
    # Jeweler loupe inspecting flawless faceted crystal
    draw.ellipse([CX - 160, CY - 160, CX + 160, CY + 160], outline=(220, 230, 245, 255), width=8)
    # Faceted crystal inside
    cry = [(CX, CY - 80), (CX + 80, CY - 20), (CX + 60, CY + 70), (CX - 60, CY + 70), (CX - 80, CY - 20)]
    draw.polygon(cry, fill=(30, 45, 65, 220), outline=(accent[0], accent[1], accent[2], 255), width=3)
    # Facet lines
    draw.line([(CX, CY - 80), (CX, CY + 70)], fill=(255, 255, 255, 200), width=2)
    draw.line([(CX - 80, CY - 20), (CX + 80, CY - 20)], fill=(255, 255, 255, 200), width=2)

def render_filament_bulb(draw, accent): # 62: tu-creativity-and-innovation-management
    # Hand-blown Edison filament bulb with labyrinthine warm wire
    draw.ellipse([CX - 160, CY - 160, CX + 160, CY + 80], outline=(220, 225, 235, 160), width=3)
    draw.polygon([(CX - 70, CY + 60), (CX - 50, CY + 180), (CX + 50, CY + 180), (CX + 70, CY + 60)], fill=(35, 30, 25, 255), outline=(220, 190, 120, 220), width=3)
    # Luminous filament spiral
    draw_glow_circle(draw, CX, CY - 40, 90, accent, 220)
    for y in range(CY - 100, CY + 20, 20):
        draw.arc([CX - 35, y, CX + 35, y + 25], start=0, end=180, fill=(255, 240, 160, 255), width=3)

def render_cufflinks(draw, accent): # 63: tu-employability-skills-management
    # Pristine tie pin & gold cufflink set
    for ox in [-100, 100]:
        draw.rounded_rectangle([CX + ox - 50, CY - 40, CX + ox + 50, CY + 40], radius=8, fill=(35, 40, 50, 255), outline=(235, 205, 110, 255), width=4)
        draw.rectangle([CX + ox - 30, CY - 20, CX + ox + 30, CY + 20], fill=(230, 235, 245, 200))
    # Tie pin
    draw.line([(CX - 180, CY + 120), (CX + 180, CY + 120)], fill=(235, 205, 110, 255), width=6)

def render_wood_joinery(draw, accent): # 64: tu-cooperative-management
    # Japanese mortise-and-tenon wood joinery
    draw.rectangle([CX - 50, CY - 200, CX + 50, CY + 200], fill=(50, 38, 28, 255), outline=(accent[0], accent[1], accent[2], 220), width=3)
    draw.rectangle([CX - 200, CY - 50, CX + 200, CY + 50], fill=(65, 48, 35, 255), outline=(225, 195, 120, 240), width=3)

def render_granite_sprout(draw, accent): # 65: tu-social-entrepreneurship
    # Green plant shoot growing out of rock fissure
    # Granite rock split
    draw.polygon([(CX - 240, CY - 180), (CX - 15, CY), (CX - 40, CY + 240), (CX - 280, CY + 240)], fill=(28, 30, 35, 255), outline=(100, 105, 115, 200), width=2)
    draw.polygon([(CX + 15, CY - 180), (CX + 240, CY - 180), (CX + 280, CY + 240), (CX + 40, CY + 240)], fill=(28, 30, 35, 255), outline=(100, 105, 115, 200), width=2)
    # Green sprout
    draw.line([(CX, CY + 120), (CX, CY - 60)], fill=(120, 210, 80, 255), width=5)
    draw.ellipse([CX - 45, CY - 100, CX, CY - 60], fill=(130, 220, 90, 255))
    draw.ellipse([CX, CY - 100, CX + 45, CY - 60], fill=(130, 220, 90, 255))

def render_theodolite(draw, accent): # 66: tu-project-planning-and-entrepreneurial-marketing
    # Surveyor theodolite telescope on tripod
    draw.polygon([(CX - 180, CY + 220), (CX, CY), (CX + 180, CY + 220)], outline=(accent[0], accent[1], accent[2], 200), width=4)
    # Telescope tube
    draw.line([(CX - 160, CY - 120), (CX + 160, CY - 30)], fill=(225, 195, 110, 255), width=14)
    draw.ellipse([CX - 50, CY - 75, CX + 50, CY + 25], outline=(accent[0], accent[1], accent[2], 240), width=4)

def render_feather_pool(draw, accent): # 67: tu-services-marketing
    # White feather suspended above reflecting pool
    # Ripples
    for r in [120, 220, 320]:
        draw.ellipse([CX - r, CY + 80, CX + r, CY + 180], outline=(accent[0], accent[1], accent[2], 90), width=2)
    # Feather quill & vane
    draw.arc([CX - 140, CY - 100, CX + 140, CY + 40], start=160, end=350, fill=(245, 245, 255, 255), width=18)
    draw.line([(CX - 160, CY - 20), (CX + 160, CY - 50)], fill=(255, 255, 255, 255), width=3)

def render_studio_mic(draw, accent): # 68: tu-public-relations-and-media-management
    # Vintage 1950s chrome studio microphone
    draw.rounded_rectangle([CX - 70, CY - 180, CX + 70, CY + 80], radius=40, fill=(35, 40, 50, 255), outline=(220, 230, 245, 255), width=6)
    for y in range(CY - 140, CY + 50, 25):
        draw.line([(CX - 60, y), (CX + 60, y)], fill=(180, 190, 210, 200), width=3)
    # Red tally glow
    draw_glow_circle(draw, CX, CY - 195, 25, (255, 50, 50), 240)

def render_display_vitrine(draw, accent): # 69: tu-retail-marketing
    # Glass display vitrine on dark marble pedestal
    draw.rectangle([CX - 140, CY + 40, CX + 140, CY + 220], fill=(25, 28, 35, 255), outline=(accent[0], accent[1], accent[2], 200), width=4)
    # Glass case
    draw.rectangle([CX - 120, CY - 180, CX + 120, CY + 40], outline=(220, 235, 250, 200), width=3)
    draw_glow_circle(draw, CX, CY - 180, 60, accent, 180)

def render_sextant(draw, accent): # 70: tu-marketing-research
    # Brass arc sextant
    draw.arc([CX - 240, CY - 80, CX + 240, CY + 260], start=210, end=330, fill=(accent[0], accent[1], accent[2], 255), width=6)
    draw.line([(CX, CY - 140), (CX - 180, CY + 140)], fill=(230, 205, 120, 240), width=4)
    draw.line([(CX, CY - 140), (CX + 180, CY + 140)], fill=(230, 205, 120, 240), width=4)
    draw.line([(CX, CY - 140), (CX, CY + 175)], fill=(230, 205, 120, 255), width=5)

def render_constellation_network(draw, accent): # 71: tu-internet-marketing
    # Constellation network of glowing optic nodes
    draw_stars(draw, 40)
    nodes = []
    for deg in range(0, 360, 36):
        rad = math.radians(deg)
        r = 180 + (deg % 72) * 2
        nodes.append((CX + int(r * math.cos(rad)), CY + int(r * math.sin(rad))))
    for i in range(len(nodes)):
        draw.line([nodes[i], nodes[(i + 3) % len(nodes)]], fill=(accent[0], accent[1], accent[2], 140), width=2)
        draw_glow_circle(draw, nodes[i][0], nodes[i][1], 15, accent, 240)

def render_branding_iron(draw, accent): # 72: tu-branding
    # Cherry-red branding stamp iron over dark wood
    draw.line([(CX, CY - 240), (CX, CY + 100)], fill=(90, 85, 80, 255), width=12)
    # Stamp head glowing cherry-red
    draw.rounded_rectangle([CX - 90, CY + 100, CX + 90, CY + 180], radius=12, fill=(180, 40, 20, 255), outline=(255, 160, 40, 255), width=5)
    draw_glow_circle(draw, CX, CY + 140, 80, (255, 80, 20), 220)

def render_coin_counter(draw, accent): # 73: tu-accounting-for-banking
    # Columns of commemorative silver bullion rounds
    for col_x in [CX - 140, CX, CX + 140]:
        for y in range(CY + 140, CY - 100, -28):
            draw.ellipse([col_x - 55, y - 18, col_x + 55, y + 18], fill=(45, 52, 65, 255), outline=(accent[0], accent[1], accent[2], 220), width=2)

def render_loupe_vellum(draw, accent): # 74: tu-corporate-auditing
    # Jeweler loupe open over calligraphy on vellum
    draw.rounded_rectangle([CX - 220, CY - 140, CX + 220, CY + 180], radius=10, fill=(35, 32, 28, 220), outline=(215, 195, 130, 200), width=3)
    # Loupe lens
    draw.ellipse([CX - 120, CY - 80, CX + 120, CY + 120], outline=(225, 230, 240, 255), width=6)

def render_desk_seal(draw, accent): # 75: tu-accounting-for-business
    # Cast iron desk seal embosser with brass fittings
    draw.polygon([(CX - 140, CY + 180), (CX + 140, CY + 180), (CX + 90, CY + 80), (CX - 90, CY + 80)], fill=(30, 34, 40, 255), outline=(accent[0], accent[1], accent[2], 220), width=4)
    draw.line([(CX - 50, CY + 80), (CX + 140, CY - 140)], fill=(225, 195, 110, 255), width=10)

def render_crystal_sphere(draw, accent): # 76: tu-accounting-for-financial-analysis
    # Multifaceted refracting crystal sphere
    sr = 220
    draw.ellipse([CX - sr, CY - sr, CX + sr, CY + sr], outline=(225, 240, 250, 255), width=5)
    # Internal distorted refraction arcs
    for r in range(40, sr, 35):
        draw.ellipse([CX - r, CY - int(r*0.7), CX + r, CY + int(r*0.7)], outline=(accent[0], accent[1], accent[2], 180), width=2)
    draw_glow_circle(draw, CX, CY, 90, accent, 200)

RENDER_MAP = {
    5: render_fiber_cube,
    6: render_vellum_books,
    7: render_executive_skyline,
    8: render_aperture_iris,
    9: render_compass_balance,
    10: render_hyperbolic_mesh,
    11: render_hex_lattice,
    12: render_typewriter_keys,
    13: render_prism_refraction,
    14: render_chess_knight,
    15: render_gyro_rings,
    16: render_hourglass,
    17: render_dividers,
    18: render_justice_scales,
    19: render_neural_hand,
    20: render_loom_tapestry,
    21: render_lantern,
    22: render_armillary_sphere,
    23: render_cedar_ridge,
    24: render_wax_seal_key,
    25: render_watchmaker_gears,
    26: render_server_corridors,
    27: render_mind_currents,
    28: render_topographic_loupe,
    29: render_bronze_bull,
    30: render_pagoda_temple,
    31: render_origami_boat,
    32: render_biometric_eye,
    33: render_corinthian_columns,
    34: render_ripple_stone,
    35: render_fibonacci_spiral,
    36: render_bank_vault,
    37: render_stone_circles,
    38: render_turbine_blades,
    39: render_scaffolding,
    40: render_cargo_ship,
    41: render_service_bell,
    42: render_clay_potter,
    43: render_parchment_calipers,
    44: render_diya_lamp,
    45: render_wooden_shield,
    46: render_obsidian_mirror,
    47: render_interlocking_keys,
    48: render_logistics_lanes,
    49: render_archery_target,
    50: render_film_projector,
    51: render_nepali_coin,
    52: render_leather_ledger,
    53: render_balance_scale,
    54: render_anchor_compass,
    55: render_chess_king,
    56: render_volatility_mesh,
    57: render_bamboo_basket,
    58: render_lighthouse,
    59: render_gold_ingot,
    60: render_forge_links,
    61: render_jeweler_loupe,
    62: render_filament_bulb,
    63: render_cufflinks,
    64: render_wood_joinery,
    65: render_granite_sprout,
    66: render_theodolite,
    67: render_feather_pool,
    68: render_studio_mic,
    69: render_display_vitrine,
    70: render_sextant,
    71: render_constellation_network,
    72: render_branding_iron,
    73: render_coin_counter,
    74: render_loupe_vellum,
    75: render_desk_seal,
    76: render_crystal_sphere
}

def generate_cover(subject):
    sid = subject['id']
    slug = subject['slug'].replace('`', '')
    color_hex = subject['accentColor'].replace('`', '')
    accent_rgb = hex_to_rgb(color_hex)
    
    # Check if renderer exists
    if sid not in RENDER_MAP:
        print(f"Skipping {sid}: no renderer defined")
        return
        
    base = create_base_canvas(1600, 2400, accent_rgb=accent_rgb, seed=sid * 73)
    draw = ImageDraw.Draw(base)
    
    # Call subject-specific drawing routine
    renderer = RENDER_MAP[sid]
    renderer(draw, accent_rgb)
    
    # Apply cinematic vignette (darkens top 35% and bottom 35%)
    base = apply_cinematic_vignette(base, 1600, 2400)
    
    # Downsample to 800x1200 with Lanczos
    final = base.resize((800, 1200), Image.Resampling.LANCZOS)
    
    dest_path = os.path.join('frontend', 'public', 'covers', f"{slug}.webp")
    os.makedirs(os.path.dirname(dest_path), exist_ok=True)
    final.save(dest_path, 'WEBP', quality=88)
    size_kb = os.path.getsize(dest_path) / 1024.0
    print(f"[{sid}/76] Generated {slug}.webp ({size_kb:.1f} KB)")

if __name__ == "__main__":
    with open('content/books/cover-art-subjects.json', 'r', encoding='utf-8') as f:
        subjects = json.load(f)
        
    print(f"Starting generation for remaining subjects...")
    count = 0
    for s in subjects:
        sid = s['id']
        slug = s['slug'].replace('`', '')
        dest_path = os.path.join('frontend', 'public', 'covers', f"{slug}.webp")
        # If it already exists and is from the AI generator (subjects 1-3), keep it!
        if os.path.exists(dest_path) and sid in [1, 2, 3]:
            print(f"[{sid}/76] {slug}.webp already exists (AI generated), skipping.")
            continue
            
        generate_cover(s)
        count += 1
        
    print(f"Successfully generated {count} covers!")
