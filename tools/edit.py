"""Recreate the scroll film from the seven original Google Flow exports."""
import json
import subprocess as sp
import sys
from pathlib import Path

root = Path(__file__).resolve().parent.parent
dest = root / 'public' / 'film'
dest.mkdir(exist_ok=True, parents=True)
folder = Path(sys.argv[1])
files = ['*3514bf70.mp4', '*e09f324e.mp4', '*3791d365.mp4', '*e43189fb.mp4',
         '*2e607366.mp4', '*f2d60b89.mp4', 'Untitled*33832.mp4']
fps = 24
lengths = [96,96,96,68,96,96,307]
fades = [8,8,7,9,7,8]
args = ['ffmpeg','-hide_banner','-loglevel','warning','-y','-filter_complex_threads','3']
for i, pattern in enumerate(files):
    source, = folder.glob(pattern)
    frames = int(sp.check_output(['ffprobe','-v','error','-select_streams','v:0',
               '-show_entries','stream=nb_frames','-of','csv=p=0',source]))
    assert frames >= lengths[i]
    args.extend(['-threads','2','-i',source])

# Feather out the vertical discontinuity at the edge of the first background.
graph = [
    '[0:v]split[clean][left]',
    '[left]crop=146:720:370:0,hflip,scale=516:720,gblur=sigma=8[strip]',
    "color=black:s=516x720:r=24:d=4,format=gray,geq=lum='255*clip((516-X)/146,0,1)'[mask]",
    '[strip][mask]alphamerge[feather]',
    '[clean][feather]overlay=0:0[repaired]'
]
for i, size in enumerate(lengths):
    src = f'{i}:v' if i else 'repaired'
    graph.append(f'[{src}]trim=end_frame={size},fps=24,setsar=1,format=yuv444p,settb=1/24,setpts=PTS-STARTPTS,fps=24[v{i}]')
total, starts, last = lengths[0], [0], 'v0'
for i, overlap in enumerate(fades, start=1):
    total -= overlap
    starts.append(total + overlap//2)
    graph.append(f'[{last}][v{i}]xfade=transition=fade:duration={overlap/fps:.6f}:offset={total/fps:.6f},fps=24[cut{i}]')
    last = f'cut{i}'
    total += lengths[i]
# Keep the entire last take. The camera reveals the package after the kettle leaves.
starts.append(total-lengths[-1]+202)
graph.extend([f'[{last}]fps=24,format=yuv420p,split[large][second]', '[second]scale=896:504:flags=lanczos[small]'])
args.extend(['-filter_complex',';'.join(graph)])
for target, quality in [('large',22),('small',24)]:
    args.extend(['-map',f'[{target}]','-an','-c:v','libx264','-threads','3','-preset','fast',
                 '-crf',str(quality),'-pix_fmt','yuv420p','-bf','0','-g','6','-keyint_min','6',
                 '-sc_threshold','0','-movflags','+faststart',dest/(target+'.mp4')])
sp.run(args,check=True)
actual = int(sp.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_entries',
                      'stream=nb_frames','-of','csv=p=0',dest/'large.mp4']))
assert abs(actual-total)<=2, (actual,total)
posters = [38,starts[1]+35,starts[2]+53,starts[3]+49,starts[4]+56,starts[5]+51,starts[6]+125,actual-5]
for i, frame in enumerate([0]+posters):
    sp.run(['ffmpeg','-loglevel','error','-y','-ss',str(frame/fps),'-i',dest/'large.mp4',
            '-frames:v','1','-vf','scale=960:540','-quality','83',dest/f'{i}.webp'],check=True)
timing = dict(fps=fps,starts=starts,frames=actual)
print(timing)
(root/'src'/'timing.json').write_text(json.dumps(timing,indent=2)+'\n')
