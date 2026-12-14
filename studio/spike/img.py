import time, torch, os, sys, traceback, gc
torch.set_num_threads(os.cpu_count())
from diffusers import Flux2KleinPipeline
P=[("microscope","Realistic educational illustration of a compound light microscope, three-quarter view, clean cream background, high detail, sharp focus, no text, no labels"),
   ("goat","Realistic educational illustration: a healthy Somali goat standing in a dry Somaliland landscape with acacia trees, soft daylight, high detail, no text"),
   ("cell","Realistic 3D educational illustration of an animal cell cut open showing nucleus, mitochondria, ribosomes, endoplasmic reticulum, Golgi body, cream background, no text, no labels")]
os.makedirs("out",exist_ok=True)
t=time.time()
repo=None
for r in ["black-forest-labs/FLUX.2-klein-4B","unsloth/FLUX.2-klein-4B"]:
    try:
        pipe=Flux2KleinPipeline.from_pretrained(r,torch_dtype=torch.bfloat16); repo=r; break
    except Exception as e: print("load fail",r,e)
print("loaded",repo,round(time.time()-t),"s",flush=True)
for name,pr in P:
    for (w,h,steps) in [(768,768,4)]:
        t=time.time()
        try:
            im=pipe(prompt=pr,height=h,width=w,num_inference_steps=steps,guidance_scale=1.0,generator=torch.Generator().manual_seed(1)).images[0]
            im.save(f"out/{name}_{w}x{h}_s{steps}.png")
            print("GEN",name,w,h,steps,round(time.time()-t,1),"s",flush=True)
        except Exception:
            traceback.print_exc(); sys.exit(1)
