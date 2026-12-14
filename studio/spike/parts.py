import time, os, sys, traceback, json, subprocess
os.makedirs("out2",exist_ok=True); R={}
def step(name):
    def deco(f):
        t=time.time()
        try: R[name]={"ok":True,"res":f(),"s":round(time.time()-t,1)}
        except Exception as e: R[name]={"ok":False,"err":traceback.format_exc()[-1500:],"s":round(time.time()-t,1)}
        print(name,json.dumps(R[name])[:1600],flush=True)
    return deco
from PIL import Image
src=Image.open("../../img/bio/b11/05.webp").convert("RGB")
@step("florence")
def _():
    import torch
    from transformers import AutoProcessor, AutoModelForCausalLM
    mid="microsoft/Florence-2-large"
    m=AutoModelForCausalLM.from_pretrained(mid,trust_remote_code=True,torch_dtype=torch.float32).eval()
    p=AutoProcessor.from_pretrained(mid,trust_remote_code=True)
    out={}
    for ph in ["red blood cells","test tube","plasma","white blood cell"]:
        t=time.time(); task="<CAPTION_TO_PHRASE_GROUNDING>"
        inp=p(text=task+ph,images=src,return_tensors="pt")
        g=m.generate(input_ids=inp["input_ids"],pixel_values=inp["pixel_values"],max_new_tokens=256,num_beams=3)
        txt=p.batch_decode(g,skip_special_tokens=False)[0]
        out[ph]=[p.post_process_generation(txt,task=task,image_size=src.size),round(time.time()-t,1)]
    return out
@step("kokoro")
def _():
    from kokoro import KPipeline
    import soundfile as sf, numpy as np
    kp=KPipeline(lang_code='b')
    text="Respiration is the release of energy from food in every living cell. In aerobic respiration, glucose reacts with oxygen to form carbon dioxide and water."
    aud=np.concatenate([a for _,_,a in kp(text,voice='bm_george',speed=0.95)])
    sf.write("out2/voice_george.wav",aud,24000)
    kp2=KPipeline(lang_code='a'); aud2=np.concatenate([a for _,_,a in kp2(text,voice='af_heart')]); sf.write("out2/voice_heart.wav",aud2,24000)
    return {"sec":len(aud)/24000}
@step("whisper")
def _():
    from faster_whisper import WhisperModel
    wm=WhisperModel("small.en",device="cpu",compute_type="int8")
    segs,_=wm.transcribe("out2/voice_george.wav",word_timestamps=True)
    return [(round(s.start,2),round(s.end,2),s.text) for s in segs]
@step("esrgan")
def _():
    import torch, numpy as np, urllib.request
    from spandrel import ModelLoader
    urllib.request.urlretrieve("https://github.com/xinntao/Real-ESRGAN/releases/download/v0.2.1/RealESRGAN_x2plus.pth","x2.pth")
    md=ModelLoader().load_from_file("x2.pth").eval()
    im=src.resize((768,768))
    x=torch.from_numpy(np.asarray(im)).permute(2,0,1).float().div(255).unsqueeze(0)
    with torch.no_grad(): y=md(x)
    Image.fromarray((y[0].permute(1,2,0).clamp(0,1).numpy()*255).astype("uint8")).save("out2/up.png")
    return list(y.shape)
@step("rembg")
def _():
    from rembg import remove, new_session
    s=new_session("isnet-general-use")
    o=remove(src.crop((1500,0,1920,560)),session=s); o.save("out2/cut.png"); return o.size
json.dump(R,open("out2/report.json","w"),indent=1)
