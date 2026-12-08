# Asset generators

These Python scripts build the site's images and clips. They used to live next to their output folders. They now sit here, mirroring the old paths, so that nothing but served media is in `public/`.

## Running them

Most scripts read and write paths relative to the current directory (for example `products/denim/model.webp` or `images/swatches/...`), so run them from `public/`:

```bash
cd public
python ../scripts/assets/images/swatches/make_swatches.py
python ../scripts/assets/products/woven/compose_woven.py
python ../scripts/assets/outfits/compose_outfits.py
```

## Scripts that need a path update before their next run

These two locate files relative to their own file location, which changed when they moved:

- `media/clips/make_clips.py`: `ROOT` (`parents[2]`) should point to `public/`, and `OUT` to `public/media/clips/`.
- `products/denim/make_video.py`: `HERE` should point to `public/products/denim/`.

The full list of every script and its old location is in this folder's tree. A script at `scripts/assets/<path>` used to be at `<path>` in the repo root.
