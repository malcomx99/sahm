import glob, sys, os
from PIL import Image

root = os.path.dirname(os.path.abspath(__file__))
home = os.path.join(root, "src", "pages", "home.html")
base = r"C:\Users\elwad\AppData\Roaming\Code\agentSessionData\*\attachments"
os.makedirs(os.path.join(root, "public", "service-photos"), exist_ok=True)

# (attachment guid, file slug, exact English title)
items = [
    ("a6ed4ced-e4b6-4832-a3f6-27ef5a951bb4", "laser-screed", "Laser Screed Concrete Flooring"),
    ("ec2f18b3-3210-4b3a-90be-0288f0095f28", "heavy-duty-toppings", "Heavy-Duty Floor Toppings"),
]

text = open(home, encoding="utf-8").read()
for guid, slug, title in items:
    src = glob.glob(base + "\\" + guid + "\\*")[0]
    Image.open(src).convert("RGB").save(os.path.join(root, "public", "service-photos", slug + ".jpg"), quality=92)
    old = '<li><div><h3><a href="#projects" data-en="' + title + '"'
    new = ('<li class="has-thumb"><img class="service-thumb" src="/service-photos/' + slug +
           '.jpg" alt="' + title + '" loading="lazy"><div><h3><a href="#projects" data-en="' + title + '"')
    print(title, old in text)
    text = text.replace(old, new)
open(home, "w", encoding="utf-8", newline="").write(text)
