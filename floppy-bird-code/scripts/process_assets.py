import os
import numpy as np
from PIL import Image

BRAIN_DIR = r"C:\Users\dell\.gemini\antigravity-ide\brain\dde7e09f-116f-46d7-9f14-ea9b80575dba"
PUBLIC_ASSETS = r"d:\Apps\Music Fold APP\Floppy Bird Game\floppy-bird-code\public\assets"

os.makedirs(PUBLIC_ASSETS, exist_ok=True)

def remove_white_bg(img_path, out_path, threshold=242, feather=15):
    img = Image.open(img_path).convert("RGBA")
    arr = np.array(img, dtype=np.float32)
    
    # Calculate distance from white (255, 255, 255)
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
    # Is pixel near white?
    diff = 255.0 - np.minimum(np.minimum(r, g), b)
    # diff == 0 means pure white
    
    alpha = np.clip(diff / feather * 255.0, 0, 255)
    
    # Apply threshold
    is_pure_white = (r >= threshold) & (g >= threshold) & (b >= threshold)
    alpha[is_pure_white] = 0
    
    # Smooth edges
    arr[:, :, 3] = np.minimum(arr[:, :, 3], alpha)
    
    result = Image.fromarray(np.uint8(arr))
    # Crop bounding box of non-zero alpha
    bbox = result.getbbox()
    if bbox:
        result = result.crop(bbox)
    result.save(out_path, "PNG")
    print(f"Saved: {out_path} ({result.size})")

def process_game_over(img_path, out_path):
    img = Image.open(img_path).convert("RGBA")
    arr = np.array(img)
    # The checkerboard is made of greys where R approx G approx B and saturation is very low, and brightness is either ~160-200 or ~100-140.
    # The letters and border are orange/yellow (high R, high G, low B) and brown (R > G > B).
    r = arr[:, :, 0].astype(float)
    g = arr[:, :, 1].astype(float)
    b = arr[:, :, 2].astype(float)
    
    max_c = np.maximum(np.maximum(r, g), b)
    min_c = np.minimum(np.minimum(r, g), b)
    sat = np.where(max_c > 0, (max_c - min_c) / max_c, 0)
    
    # Any pixel with saturation > 0.15 is part of the colored text/border/stars
    # Also brown border has r > b + 15
    mask = (sat > 0.18) | ((r > b + 20) & (r > 40))
    
    # Also exclude the small "TRY AGAIN? INSERT COIN" at the bottom if desired, or keep it
    # Let's crop from top to just below GAME OVER
    h, w = arr.shape[:2]
    arr[~mask, 3] = 0
    
    # Clean up isolated noise
    result = Image.fromarray(arr)
    # Crop to top 80% to keep main GAME OVER logo
    cropped = result.crop((0, 0, w, int(h * 0.82)))
    bbox = cropped.getbbox()
    if bbox:
        cropped = cropped.crop(bbox)
    cropped.save(out_path, "PNG")
    print(f"Saved Game Over: {out_path} ({cropped.size})")

def process_bird(img_path, out_path):
    remove_white_bg(img_path, out_path, threshold=245, feather=18)

def process_get_ready(img_path, out_path):
    remove_white_bg(img_path, out_path, threshold=242, feather=16)

def process_ground(img_path, out_path):
    img = Image.open(img_path).convert("RGBA")
    w, h = img.size
    # Ground starts around y = 0.18 * h (the grass surface) down to the bottom
    ground = img.crop((0, int(h * 0.18), w, h))
    ground.save(out_path, "PNG")
    print(f"Saved Ground: {out_path} ({ground.size})")

def process_bg(img_path, out_path):
    img = Image.open(img_path).convert("RGB")
    # Resize to nice resolution
    img = img.resize((1080, 1920), Image.Resampling.LANCZOS)
    img.save(out_path, "JPEG", quality=92)
    print(f"Saved Background: {out_path} ({img.size})")

def process_pipes(img_path, out_dir):
    img = Image.open(img_path).convert("RGBA")
    arr = np.array(img, dtype=np.float32)
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
    is_white = (r > 240) & (g > 240) & (b > 240)
    arr[is_white, 3] = 0
    clean = Image.fromarray(np.uint8(arr))
    
    w, h = clean.size
    # In green_pipe_asset:
    # Top pipe cap (opening downwards): top row center (approx x: 0.38*w to 0.62*w, y: 0.03*h to 0.28*h)
    # Bottom pipe cap (opening upwards): row 2 center (approx x: 0.38*w to 0.62*w, y: 0.30*h to 0.56*h)
    # Let's crop clean bounding boxes
    
    # Upper pipe (facing downwards into gap)
    top_pipe = clean.crop((int(w * 0.38), int(h * 0.03), int(w * 0.62), int(h * 0.28)))
    bbox = top_pipe.getbbox()
    if bbox: top_pipe = top_pipe.crop(bbox)
    top_pipe.save(os.path.join(out_dir, "pipe-top.png"), "PNG")
    print(f"Saved pipe-top: {top_pipe.size}")
    
    # Lower pipe (facing upwards into gap)
    bottom_pipe = clean.crop((int(w * 0.38), int(h * 0.30), int(w * 0.62), int(h * 0.56)))
    bbox = bottom_pipe.getbbox()
    if bbox: bottom_pipe = bottom_pipe.crop(bbox)
    bottom_pipe.save(os.path.join(out_dir, "pipe-bottom.png"), "PNG")
    print(f"Saved pipe-bottom: {bottom_pipe.size}")

def process_medals(img_path, out_dir):
    img = Image.open(img_path).convert("RGBA")
    arr = np.array(img, dtype=np.float32)
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
    is_white = (r > 242) & (g > 242) & (b > 242)
    arr[is_white, 3] = 0
    clean = Image.fromarray(np.uint8(arr))
    
    w, h = clean.size
    # 4 medals arranged horizontally:
    # 1. Bronze (0 to 0.25)
    # 2. Silver (0.25 to 0.50)
    # 3. Gold (0.50 to 0.75)
    # 4. Platinum (0.75 to 1.0)
    medals = [
        ("medal-bronze.png", 0.0, 0.25),
        ("medal-silver.png", 0.25, 0.50),
        ("medal-gold.png", 0.50, 0.75),
        ("medal-platinum.png", 0.75, 1.0),
    ]
    for name, x0, x1 in medals:
        part = clean.crop((int(w * x0), int(h * 0.40), int(w * x1), h))
        bbox = part.getbbox()
        if bbox: part = part.crop(bbox)
        part.save(os.path.join(out_dir, name), "PNG")
        print(f"Saved {name}: {part.size}")

if __name__ == "__main__":
    process_game_over(os.path.join(BRAIN_DIR, "game_over_title_1792215841926.jpg"), os.path.join(PUBLIC_ASSETS, "game-over.png"))
    process_bird(os.path.join(BRAIN_DIR, "flappy_bird_sprite_1792215934244.jpg"), os.path.join(PUBLIC_ASSETS, "bird.png"))
    process_get_ready(os.path.join(BRAIN_DIR, "get_ready_graphic_1792216018337.jpg"), os.path.join(PUBLIC_ASSETS, "get-ready.png"))
    process_ground(os.path.join(BRAIN_DIR, "ground_tile_asset_1792215900553.jpg"), os.path.join(PUBLIC_ASSETS, "ground.png"))
    process_bg(os.path.join(BRAIN_DIR, "classic_bg_skyline_1792215961217.jpg"), os.path.join(PUBLIC_ASSETS, "bg-day.jpg"))
    process_pipes(os.path.join(BRAIN_DIR, "green_pipe_asset_1792215869279.jpg"), PUBLIC_ASSETS)
    process_medals(os.path.join(BRAIN_DIR, "game_medals_set_1792216045503.jpg"), PUBLIC_ASSETS)
    print("ALL ASSETS PROCESSED SUCCESSFULLY!")
