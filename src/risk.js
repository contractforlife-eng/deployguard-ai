export function assess(input) {
 if (!input || typeof input !== 'object' || Array.isArray(input)) throw new TypeError('Expected deployment context');
 if(input.criticalVulnerabilities!==undefined && (!Number.isSafeInteger(input.criticalVulnerabilities)||input.criticalVulnerabilities<0)) throw new TypeError('Invalid vulnerability count');
 const findings=[];
 const add=(id,weight,reason)=>findings.push({id,weight,reason});
 if(input.testsPassed!==true)add('tests',35,'Require passing tests');
 if(input.approved!==true)add('approval',25,'Require independent approval');
 if(input.rollbackReady!==true)add('rollback',20,'Document and verify rollback');
 if(input.production===true)add('production',10,'Production deployment');
 if(input.databaseMigration===true)add('migration',15,'Review migration and backup');
 if(input.criticalVulnerabilities!==0)add('security',50,'Resolve or verify critical vulnerability count');
 const score=Math.min(100,findings.reduce((s,f)=>s+f.weight,0));
 return {score,decision:score>=50?'BLOCK':score>=20?'REVIEW':'ALLOW',findings};
}
