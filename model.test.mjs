import {test} from 'node:test';import assert from 'node:assert/strict';import {validateBB,safePath,keyValue,textureName,parsePBR,materialFile} from './model.mjs';
test('cube only and malformed',()=>{assert.equal(validateBB({elements:[{from:[0,0,0],to:[1,1,1]},{type:'mesh'}]}).length,1);assert.throws(()=>validateBB({}));});
test('safe paths',()=>{assert.equal(safePath('models/a b.bbmodel'),'models/a%20b.bbmodel');assert.throws(()=>safePath('../a'));assert.throws(()=>safePath('a\\b'));});
test('key interpolation',()=>{const k=(time,x)=>({time,data_points:[{x,y:0,z:0}]});assert.deepEqual(keyValue([k(0,0),k(2,10)],1,[0,0,0]),[5,0,0]);});
test('texture basename',()=>assert.equal(textureName({path:'C:\\a\\skin.png'}),'skin.png'));

test('PBR clamp and safe sibling paths',()=>{const p=parsePBR({version:1,textures:{'a.png':{metalness:2,roughness:-1,normalScale:9,ormMap:'a_orm.png',normalMap:'../outside.png'}}});assert.equal(p['a.png'].metalness,1);assert.equal(p['a.png'].roughness,0);assert.equal(p['a.png'].normalScale,2);assert.equal(p['a.png'].ormMap,'a_orm.png');assert.equal(p['a.png'].normalMap,null);assert.equal(materialFile('a.png','x/y.bbmodel'),'x/a.png');assert.equal(materialFile('https://test.com/a.png','x/y.bbmodel'),null);assert.throws(()=>parsePBR({}));});
