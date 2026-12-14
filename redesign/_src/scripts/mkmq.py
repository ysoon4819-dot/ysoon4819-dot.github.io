import os,random
from PIL import Image
K=['consult','itpub','mktfin','growth','policy','pfcar','chart','mktlaunch','mktbeauty','marketer','govmid','newyr','itpriv','diagram','allin','local','cleanbiz','pfdev','govfin','govplan','minimal']
def f(k,j):
    p=f'rd/s2full/{k}-{j}.webp'
    return p if os.path.exists(p) else f'proto/s2/{k}-{j}.webp'
random.seed(11);os.makedirs('proto/m',exist_ok=True)
pool=[(k,j) for j in (1,2,3,4,5,6,7,8) for k in K];random.shuffle(pool)
W,H,G=576,324,16
for r in range(3):
    row=pool[r*12:(r+1)*12]
    A=Image.new('RGB',(len(row)*(W+G),H),(0,0,0))
    for i,(k,j) in enumerate(row): A.paste(Image.open(f(k,j)).convert('RGB').resize((W,H),Image.LANCZOS),(i*(W+G),0))
    A.save(f'proto/m/row{r}.webp',quality=78);print(A.size,os.path.getsize(f'proto/m/row{r}.webp')//1024,'KB')
