"""Sound mix for one film. build.py runs this inside the film folder.
Edit the marked block only. Plants and EVENTS come from film.js, so sound stays on the picture's clock."""
import json, os, sys
sys.path.insert(0, os.environ["STICKMAN_SCRIPTS"])
from audio_kit import Mix

info = json.load(open("film.json"))
m = Mix(info["dur"], seed=9)

# ---- EDIT FROM HERE: set this from the sound brief ----
# Wealth Visualized Reel 01 v3: Muse narration (vo-v3.mp3, 26.75 s) + SFX Kit (CC0 WAVs).
from audio_kit import decode
SFX, MUSIC, VOICE = True, False, "vo-v3.mp3"
SFXKIT = "/home/hatch/workspace/motion-graphics/sfx/sfx-kit"

def kit(name, t, g=.5, pan=0., wet=.25):
    m.put(t, decode(os.path.join(SFXKIT, name)), g, pan, wet)

if SFX:
    m.room_bed([(0, .3), (info["dur"], .25)])
    for e in info["events"]:
        t, k = e["t"], e["k"]
        if k in ("pop1", "pop2"): kit("pops/pop-medium-in.wav", t, .55)
        elif k == "coin": kit("money/money-coin-drop.wav", t, .6)
        elif k == "whoosh": kit("whooshes/whoosh-medium-soft.wav", t, .5)
        elif k == "pour": kit("money/money-coins-pour.wav", t, .6)
        elif k == "popbig": kit("pops/pop-large-in.wav", t, .6)
        elif k == "swish": kit("swishes-and-zips/swish-medium.wav", t, .5)
        elif k == "riser": kit("risers-and-fallers/riser-2s-soft.wav", t, .45)
        elif k == "whoosh": kit("whooshes/whoosh-medium-soft.wav", t, .5)
if MUSIC:
    m.music(mood="warm")                  # or m.music_file("track.mp3") if the person supplied one
if VOICE:
    m.voice(VOICE, at=.5, gain_db=-3.5)
# ---- TO HERE ----
m.write("audio.wav")
