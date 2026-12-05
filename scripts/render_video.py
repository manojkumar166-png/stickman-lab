import subprocess, json, math, shutil, tempfile, time
from pathlib import Path

def run(cmd, timeout=300):
    last_output = ""
    for attempt in range(1, 4):
        try:
            p = subprocess.run(
                cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, timeout=timeout
            )
            if p.returncode == 0:
                return
            last_output = p.stdout[-5000:]
        except (subprocess.TimeoutExpired, OSError) as exc:
            last_output = str(exc)
        if attempt < 3:
            delay = attempt * 5
            print(f"FFmpeg command attempt {attempt}/3 failed; retrying in {delay}s.", flush=True)
            time.sleep(delay)

    if "-c:v" in cmd and "libx264" in cmd:
        fallback = []
        skip_next = False
        for item in cmd:
            if skip_next:
                skip_next = False
                continue
            if item in ("-preset", "-crf"):
                skip_next = True
                continue
            if item == "libx264":
                fallback.extend(["mpeg4", "-q:v", "5"])
            else:
                fallback.append(item)
        print("FFmpeg H.264 encoding failed after 3 attempts; trying MPEG-4 fallback encoder.", flush=True)
        try:
            p = subprocess.run(
                fallback, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, timeout=timeout
            )
            if p.returncode == 0:
                return
            last_output = p.stdout[-5000:]
        except (subprocess.TimeoutExpired, OSError) as exc:
            last_output = str(exc)
    raise RuntimeError("Command failed after retries:\\n" + " ".join(map(str, cmd)) + "\\n" + last_output)

def render_video(scene_dir: Path, audio_path: Path | None, output_path: Path, story: dict, config: dict, sfx_dir: Path | None = None):
    if not shutil.which("ffmpeg") or not shutil.which("ffprobe"):
        raise RuntimeError("FFmpeg and ffprobe must be installed.")
    images=sorted(scene_dir.glob("scene-*.png"))
    if not images: raise RuntimeError("No scene images were generated.")
    
    width,height=int(config["width"]),int(config["height"])
    fps=int(config.get("fps",24))
    total_duration = float(config.get("video_duration_seconds", float(config.get("target_minutes", 1)) * 60))
    if total_duration <= 0: raise RuntimeError("Video duration must be positive.")
    per_scene=total_duration/len(images)
    
    with tempfile.TemporaryDirectory(prefix="stickman_clips_") as td:
        td=Path(td)
        clips=[]
        for i,img in enumerate(images):
            clip=td/f"clip-{i:03d}.mp4"
            frames=max(2,math.ceil(per_scene*fps))

            # Keep the image perfectly still (stable). Use veryfast here:
            # dozens of short still-image clips do not benefit much from medium
            # preset, but medium can add several minutes of silent CPU work.
            vf = f"scale={width}:{height},format=yuv420p"
            print(f"Rendering scene clip {i + 1}/{len(images)}...", flush=True)
            run(["ffmpeg","-y","-loglevel","error","-loop","1","-i",str(img),"-vf",vf,
                 "-frames:v",str(frames),"-an","-c:v","libx264","-preset","veryfast","-crf","19",str(clip)],
                timeout=300)
            clips.append(clip)
            print(f"Rendered scene clip {i + 1}/{len(images)}.", flush=True)
            
        concat=td/"concat.txt"
        concat.write_text("".join(f"file '{p.as_posix()}'\n" for p in clips),encoding="utf-8")
        silent=td/"silent.mp4"
        print("Joining scene clips...", flush=True)
        run(["ffmpeg","-y","-loglevel","error","-f","concat","-safe","0","-i",str(concat),
             "-c","copy","-an",str(silent)], timeout=300)
             
        # SFX only: spoken narration and background music are prohibited.
        manifest_path = (sfx_dir / "manifest.json") if sfx_dir else None
        effects = []
        if manifest_path and manifest_path.is_file():
            manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
            if manifest.get("music") or manifest.get("background_music") or manifest.get("narration"):
                raise RuntimeError("Only SFX are allowed; narration and music are forbidden.")
            for item in manifest.get("effects", []):
                if not isinstance(item, dict): raise RuntimeError("Invalid SFX manifest entry.")
                filename = str(item.get("file", "")).strip()
                if not filename or Path(filename).name != filename: raise RuntimeError("SFX filename must be local to the SFX folder.")
                source = sfx_dir / filename
                if not source.is_file(): raise RuntimeError("Missing SFX file: " + filename)
                if item.get("commercial_use") is not True or not item.get("license_url"): raise RuntimeError("SFX licence evidence missing: " + filename)
                if not all(p in item.get("platforms", []) for p in ("facebook", "instagram", "x")): raise RuntimeError("SFX licence must cover Facebook, Instagram and X: " + filename)
                start = max(0.0, float(item.get("start_seconds", 0)))
                volume = float(item.get("volume", 0.18))
                if not 0.0 <= volume <= 1.0: raise RuntimeError("SFX volume must be between 0 and 1.")
                effects.append((source, start, volume))
        if effects:
            cmd = ["ffmpeg", "-y", "-loglevel", "error", "-i", str(silent)]
            for source, _, _ in effects: cmd.extend(["-i", str(source)])
            filters, inputs = [], []
            for index, (_, start, volume) in enumerate(effects, start=1):
                delay = round(start * 1000)
                filters.append(f"[{index}:a]volume={volume},adelay={delay}|{delay}[sfx{index}]")
                inputs.append(f"[sfx{index}]")
            filters.append("".join(inputs) + f"amix=inputs={len(inputs)}:duration=longest,apad[aout]")
            cmd.extend(["-filter_complex", ";".join(filters), "-map", "0:v:0", "-map", "[aout]",
                        "-c:v", "libx264", "-preset", "veryfast", "-crf", "19", "-c:a", "aac",
                        "-b:a", "192k", "-t", str(total_duration), "-shortest", "-movflags", "+faststart", str(output_path)])
            print("Rendering with licensed SFX only; no voice or music.", flush=True)
            run(cmd, timeout=1800)
        else:
            print("No SFX supplied; exporting silent visual video (no narration or music).", flush=True)
            run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(silent), "-map", "0:v:0",
                 "-c:v", "copy", "-an", "-t", str(total_duration), "-movflags", "+faststart", str(output_path)], timeout=1800)
        if not output_path.is_file() or output_path.stat().st_size < 100000:
            raise RuntimeError("FFmpeg did not produce a valid final MP4.")