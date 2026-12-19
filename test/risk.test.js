import {test} from 'node:test';
import assert from 'node:assert/strict';
import {assess} from '../src/risk.js';
const safe={testsPassed:true,approved:true,rollbackReady:true,criticalVulnerabilities:0};
test('safe',()=>assert.equal(assess(safe).decision,'ALLOW'));
test('missing context',()=>assert.equal(assess({}).decision,'BLOCK'));
test('critical vulnerabilities',()=>assert.equal(assess({...safe,criticalVulnerabilities:1}).decision,'BLOCK'));
test('production migration',()=>assert.equal(assess({...safe,production:true,databaseMigration:true}).decision,'REVIEW'));
test('invalid input',()=>assert.throws(()=>assess(null)));
