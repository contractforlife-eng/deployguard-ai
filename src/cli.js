import {readFileSync} from 'node:fs';
import {assess} from './risk.js';
try {const result=assess(JSON.parse(readFileSync(process.argv[2]||0,'utf8')));console.log(JSON.stringify(result,null,2));process.exitCode=result.decision==='ALLOW'?0:result.decision==='REVIEW'?2:3;}catch(e){console.error(e.message);process.exitCode=1;}
