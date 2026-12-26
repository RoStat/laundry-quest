#!/usr/bin/env python3
"""Enregistre la voix de Gégé le Cafard (public/quiz/voice/*.mp3 + vox.js).

Prérequis : pip install piper-tts, ffmpeg, node, et la voix Piper fr_FR-tom-medium
(tom.onnx + tom.onnx.json, https://huggingface.co/rhasspy/piper-voices).
Usage : python3 scripts/quiz-voice.py /chemin/vers/tom.onnx
Seuls les textes nouveaux ou modifiés sont réenregistrés.
"""
import hashlib, json, os, subprocess, sys, tempfile, wave
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'quiz')
OUT = os.path.join(ROOT, 'voice')
# Prononciation : ce que le moteur vocal doit lire à la place du texte affiché.
ALIAS = {'Jteub': 'Jiteub'}

DUMP = r"""
global.window = {}; require(process.argv[1]);
var D = window.CAFARD, out = [];
function add(s){ if (out.indexOf(s) < 0) out.push(s); }
function expand(s){
  var n = s.indexOf('{n}') >= 0, m = s.indexOf('{m}') >= 0;
  if (!n && !m) return add(s);
  D.CHARS.forEach(function(a){ D.CHARS.forEach(function(b){
    if (n && m && a === b) return;
    add(s.replace(/\{n\}/g, a).replace(/\{m\}/g, n ? b : a));
  }); });
}
(function walk(x){ if (typeof x === 'string') expand(x); else for (var k in x) walk(x[k]); })(D.L);
D.CHAR_JOIN.forEach(add);
D.Q.forEach(function(q){ add(q[2]); });
D.TRI.forEach(function(t){ add(t[0]); });
D.EST.forEach(function(e){ add(e[0]); });
console.log(JSON.stringify(out));
"""

def main():
    model = sys.argv[1]
    texts = json.loads(subprocess.check_output(['node', '-e', DUMP, os.path.join(ROOT, 'data.js')]))
    os.makedirs(OUT, exist_ok=True)
    from piper import PiperVoice, SynthesisConfig
    voice = PiperVoice.load(model)
    rate = voice.config.sample_rate
    cfg = SynthesisConfig(length_scale=1.0)
    vox, jobs, secs = {}, [], 0.0
    tmp = tempfile.mkdtemp()
    for t in texts:
        spoken = t
        for a, b in ALIAS.items():
            spoken = spoken.replace(a, b)
        # L'identifiant dépend du texte prononcé : changer une prononciation change le nom du fichier (pas de vieux cache).
        vid = hashlib.sha1(spoken.encode('utf-8')).hexdigest()[:8]
        vox[t] = vid
        mp3 = os.path.join(OUT, vid + '.mp3')
        if os.path.exists(mp3):
            continue
        wav = os.path.join(tmp, vid + '.wav')
        with wave.open(wav, 'wb') as f:
            voice.synthesize_wav(spoken, f, syn_config=cfg)
        with wave.open(wav) as f:
            secs += f.getnframes() / f.getframerate()
        jobs.append((wav, mp3))
    # Voix de cafard : plus aiguë (x1,2) puis légèrement ralentie pour rester intelligible.
    flt = 'asetrate=%d*1.2,aresample=%d,atempo=0.95' % (rate, rate)
    def enc(j):
        subprocess.check_call(['ffmpeg', '-v', 'error', '-y', '-i', j[0], '-af', flt, '-ac', '1', '-ar', '22050', '-b:a', '32k', j[1]])
        os.remove(j[0])
    with ThreadPoolExecutor(4) as ex:
        list(ex.map(enc, jobs))
    keep = set(v + '.mp3' for v in vox.values())
    for f in os.listdir(OUT):
        if f not in keep:
            os.remove(os.path.join(OUT, f))
    with open(os.path.join(ROOT, 'vox.js'), 'w', encoding='utf-8') as f:
        f.write('/* Généré par scripts/quiz-voice.py : texte prononcé -> fichier voice/<id>.mp3 */\nwindow.CAFARD_VOX = ' + json.dumps(vox, ensure_ascii=False, separators=(',', ':')) + ';\n')
    size = sum(os.path.getsize(os.path.join(OUT, f)) for f in os.listdir(OUT))
    print('%d textes, %d enregistrés (%.0f s), dossier voice : %.1f Mo' % (len(texts), len(jobs), secs, size / 1e6))

main()
