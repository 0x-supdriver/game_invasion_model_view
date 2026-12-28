import {test} from 'node:test';import assert from 'node:assert/strict';import {validateBB,safePath,keyValue,textureName} from './model.mjs';
test('cube only and malformed',()=>{assert.equal(validateBB({elements:[{from:[0,0,0],to:[1,1,1]},{type:'mesh'}]}).length,1);assert.throws(()=>validateBB({}));});
test('safe paths',()=>{assert.equal(safePath('models/a b.bbmodel'),'models/a%20b.bbmodel');assert.throws(()=>safePath('../a'));assert.throws(()=>safePath('a\\b'));});
test('key interpolation',()=>{const k=(time,x)=>({time,data_points:[{x,y:0,z:0}]});assert.deepEqual(keyValue([k(0,0),k(2,10)],1,[0,0,0]),[5,0,0]);});
test('texture basename',()=>assert.equal(textureName({path:'C:\\a\\skin.png'}),'skin.png'));
