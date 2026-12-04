"""Speaks each narration line with Kokoro-82M (Apache 2.0) into <out>/<i>.wav, 16-bit PCM at 24 kHz.

  uvx --from kokoro-onnx --with soundfile python scripts/tts-kokoro.py lines.json out/ [voice] [speed]

Needs KOKORO_MODEL (kokoro-v1.0.onnx) and KOKORO_VOICES (voices-v1.0.bin) from
https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
"""
import json, os, sys

import soundfile as sf
from kokoro_onnx import Kokoro

lines_path, out = sys.argv[1], sys.argv[2]
voice = sys.argv[3] if len(sys.argv) > 3 else "af_heart"
speed = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0
k = Kokoro(os.environ["KOKORO_MODEL"], os.environ["KOKORO_VOICES"])
for i, line in enumerate(json.load(open(lines_path))):
    audio, rate = k.create(line["text"], voice=voice, speed=speed, lang="en-us")
    sf.write(os.path.join(out, f"{i}.wav"), audio, rate, subtype="PCM_16")
