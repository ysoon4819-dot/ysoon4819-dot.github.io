import json
from PIL import Image
SL=json.load(open('proto/g/covers.json'));C=6;TW,TH=640,360;R=-(-len(SL)//C)
A=Image.new('RGB',(C*TW,R*TH),'black')
for i,s in enumerate(SL): A.paste(Image.open(f'proto/r/{s}.jpg').convert('RGB').resize((TW,TH),Image.LANCZOS),((i%C)*TW,(i//C)*TH))
A.save('proto/g/covers.jpg',quality=84,progressive=True);print(A.size)
