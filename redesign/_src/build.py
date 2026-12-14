import json
import os
os.chdir('/private/tmp/claude-501/s/596811567285/scratchpad/proto')
s=open('index.v9.src.html').read()
s=s.replace('/*QUOTES*/[]',open('quotes.json').read()).replace('/*PRODUCTS*/[]',open('products.json').read())
s=s.replace('/*STAGE*/',open('../stage.js').read()).replace('/*COVERS*/[]',open('g/covers.json').read())
import os
s=s.replace('/*WALLN*/0',open('g/wall.n').read().strip() if os.path.exists('g/wall.n') else '0')
import glob
s=s.replace('/*THUMBS*/[]',json.dumps(sorted(os.path.basename(f)[:-4] for f in glob.glob('t/*.jpg'))))
s=s.replace('/*UP*/[]',open('up.json').read())
s=s.replace('/*WALLN2*/0',open('g/wall2.n').read().strip() if os.path.exists('g/wall2.n') else '0')
open('index.v9.html','w').write(s)
print('built',len(s))
