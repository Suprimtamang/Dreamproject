# Seed to cup film

The compiled film is already in the project. Original Flow exports are only needed if you want to re-edit the footage.

## Edit decisions

The six early exports and the final joined take make eight chapters. The fourth shot ends before the extra seed appears. Short dissolves connect the cuts. The final take supplies both the pour and the slow reveal, with the filter left inside the glass. Avoid adding another kettle shot.

| Chapter | First frame at 24 fps | Source suffix |
| --- | ---: | --- |
| The seed | 0 | 3514bf70.mp4 |
| First leaves | 92 | e09f324e.mp4 |
| The cherry | 180 | 3791d365.mp4 |
| Inside the fruit | 268 | e43189fb.mp4 |
| The roast | 328 | 2e607366.mp4 |
| The grind | 416 | f2d60b89.mp4 |
| The pour | 505 | Untitled…33832.mp4 |
| Your cup | 703 | same final take |

Both silent H.264 files contain 808 frames. Desktop is 1280 × 720, mobile is 896 × 504. A keyframe every six frames and a leading MP4 index help seeking. The first poster and eight chapter stills cover loading, reduced motion and media failures.

## Rebuild from the original exports

Run from the project directory with Python 3, FFmpeg and ffprobe on PATH. The edit was made using FFmpeg 7.1 with libx264 and WebP support.

```sh
python3 tools/edit.py "/path/to/original-exports"
npm test
```

Keep originals outside the project. The script expects one matching file for each pattern and replaces both web encodes, the posters and the timing JSON. When changing source durations, update the trim lengths, last camera move, overlaps and poster positions in the script. Check all chapter boundaries in the browser after editing.
