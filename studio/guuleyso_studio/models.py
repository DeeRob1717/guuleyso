"""The free AI models, loaded only when needed (they run on the free GitHub computer).

FLUX.2 klein 4B (pictures) - Apache 2.0 · Florence-2-large (finding parts, reading text) - MIT
CLIP ViT-B-32 (matching pictures to descriptions) - MIT · Real-ESRGAN x2 (enlarging) - BSD-3
rembg ISNet (cut-outs) - MIT/Apache · Kokoro-82M (English voice) - Apache 2.0 · faster-whisper (timing) - MIT
"""
import gc, os, threading

_lock = threading.Lock()
_cache = {}
FLUX_REPO = os.environ.get("STUDIO_FLUX", "black-forest-labs/FLUX.2-klein-4B")


def torch_setup():
    import torch
    torch.set_num_threads(os.cpu_count() or 4)
    return torch


def free(name):
    if name in _cache:
        del _cache[name]
        gc.collect()


class Flux:
    """Loads the text half first, turns all descriptions into numbers, frees it, then loads the drawing half.
    This keeps memory under the free computer's 15 GB."""
    def __init__(self):
        self.pipe = None

    def encode(self, prompts):
        torch = torch_setup()
        from diffusers import Flux2KleinPipeline
        pipe = Flux2KleinPipeline.from_pretrained(FLUX_REPO, transformer=None, torch_dtype=torch.bfloat16)
        out = []
        with torch.no_grad():
            for p in prompts:
                emb, _ = pipe.encode_prompt(p, device="cpu")
                out.append(emb)
        del pipe
        gc.collect()
        return out

    def load(self):
        if self.pipe is None:
            torch = torch_setup()
            from diffusers import Flux2KleinPipeline, Flux2Transformer2DModel
            tr = Flux2Transformer2DModel.from_pretrained(FLUX_REPO, subfolder="transformer", torch_dtype=torch.bfloat16)
            self.pipe = Flux2KleinPipeline.from_pretrained(FLUX_REPO, transformer=tr, text_encoder=None, tokenizer=None, torch_dtype=torch.bfloat16)
        return self.pipe

    def draw(self, emb, w, h, seed, steps=4, image=None):
        torch = torch_setup()
        pipe = self.load()
        kw = dict(prompt_embeds=emb, height=h, width=w, num_inference_steps=steps, guidance_scale=1.0,
                  generator=torch.Generator().manual_seed(int(seed)))
        if image is not None:
            kw["image"] = image
        with torch.no_grad():
            return pipe(**kw).images[0]


def florence():
    """Florence-2-large (MIT). Uses the library's built-in version when available; otherwise Microsoft's original code with a small compatibility fix."""
    with _lock:
        if "florence" not in _cache:
            torch = torch_setup()
            import transformers
            from transformers import AutoProcessor
            m = p = None
            Native = getattr(transformers, "Florence2ForConditionalGeneration", None)
            if Native is not None:
                for mid in ("florence-community/Florence-2-large", "microsoft/Florence-2-large"):
                    try:
                        m = Native.from_pretrained(mid, torch_dtype=torch.float32).eval()
                        p = AutoProcessor.from_pretrained(mid)
                        break
                    except Exception as e:  # try the next source
                        print("Florence native load failed for", mid, str(e)[:200])
                        m = p = None
            if m is None:
                from transformers import AutoModelForCausalLM, PretrainedConfig
                for attr in ("forced_bos_token_id", "forced_eos_token_id"):
                    if not hasattr(PretrainedConfig, attr):
                        setattr(PretrainedConfig, attr, None)
                mid = "microsoft/Florence-2-large"
                m = AutoModelForCausalLM.from_pretrained(mid, trust_remote_code=True, torch_dtype=torch.float32, attn_implementation="eager").eval()
                p = AutoProcessor.from_pretrained(mid, trust_remote_code=True)
            _cache["florence"] = (m, p)
        return _cache["florence"]


def florence_run(img, task, text=""):
    m, p = florence()
    import torch
    inp = p(text=task + text, images=img.convert("RGB"), return_tensors="pt")
    with torch.no_grad():
        g = m.generate(input_ids=inp["input_ids"], pixel_values=inp["pixel_values"].to(m.dtype), max_new_tokens=256, num_beams=3)
    txt = p.batch_decode(g, skip_special_tokens=False)[0]
    return p.post_process_generation(txt, task=task, image_size=img.size)[task]


def clip():
    with _lock:
        if "clip" not in _cache:
            import open_clip
            model, _, pre = open_clip.create_model_and_transforms("ViT-B-32", pretrained="laion2b_s34b_b79k")
            tok = open_clip.get_tokenizer("ViT-B-32")
            _cache["clip"] = (model.eval(), pre, tok)
        return _cache["clip"]


def clip_score(img, text):
    import torch
    model, pre, tok = clip()
    with torch.no_grad():
        a = model.encode_image(pre(img.convert("RGB")).unsqueeze(0))
        b = model.encode_text(tok([text[:300]]))
        a = a / a.norm(dim=-1, keepdim=True); b = b / b.norm(dim=-1, keepdim=True)
        return float((a @ b.T)[0, 0])


def esrgan():
    with _lock:
        if "esrgan" not in _cache:
            import urllib.request
            from spandrel import ModelLoader
            path = os.path.join(os.path.expanduser("~"), ".cache", "RealESRGAN_x2plus.pth")
            if not os.path.exists(path):
                os.makedirs(os.path.dirname(path), exist_ok=True)
                urllib.request.urlretrieve("https://github.com/xinntao/Real-ESRGAN/releases/download/v0.2.1/RealESRGAN_x2plus.pth", path)
            _cache["esrgan"] = ModelLoader().load_from_file(path).eval()
        return _cache["esrgan"]


def rembg_session():
    with _lock:
        if "rembg" not in _cache:
            from rembg import new_session
            _cache["rembg"] = new_session("isnet-general-use")
        return _cache["rembg"]


def kokoro(lang="b"):
    key = "kokoro_" + lang
    with _lock:
        if key not in _cache:
            from kokoro import KPipeline
            _cache[key] = KPipeline(lang_code=lang)
        return _cache[key]


def whisper():
    with _lock:
        if "whisper" not in _cache:
            from faster_whisper import WhisperModel
            _cache["whisper"] = WhisperModel("small.en", device="cpu", compute_type="int8")
        return _cache["whisper"]


def mms_somali():
    with _lock:
        if "mms" not in _cache:
            from transformers import VitsModel, AutoTokenizer
            _cache["mms"] = (VitsModel.from_pretrained("facebook/mms-tts-som"), AutoTokenizer.from_pretrained("facebook/mms-tts-som"))
        return _cache["mms"]
