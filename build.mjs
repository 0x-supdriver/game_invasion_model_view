import {build} from 'esbuild';
import {mkdir,copyFile} from 'node:fs/promises';
await mkdir('dist',{recursive:true});
await build({entryPoints:['app.js'],bundle:true,minify:true,outfile:'dist/app.js',format:'esm',legalComments:'linked'});
for(const file of ['index.html','style.css']) await copyFile(file,'dist/'+file);
