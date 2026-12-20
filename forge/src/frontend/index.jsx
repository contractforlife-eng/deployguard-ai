import React, {useEffect, useState} from 'react';
import ForgeReconciler, {Heading, Text, Button, Checkbox, Stack, Inline, Textfield, Label, Lozenge, SectionMessage, useProductContext} from '@forge/react';
import {invoke, requestJira} from '@forge/bridge';
import {summarizeIssue} from '../jira-context.mjs';

const checks = [
  ['testsPassed', 'Required tests passed'],
  ['approved', 'Independent review approved'],
  ['rollbackReady', 'Rollback plan verified'],
  ['production', 'Targets production'],
  ['databaseMigration', 'Includes database migration'],
];
const appearance = {ALLOW:'success', REVIEW:'moved', BLOCK:'removed'};

function App() {
  const context = useProductContext();
  const issueKey = context?.extension?.issue?.key;
  const [data, setData] = useState({});
  const [count, setCount] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [issue, setIssue] = useState(null);
  const [loadError,setLoadError] = useState('');
  const [loading,setLoading] = useState(true);
  const [revision,setRevision] = useState(0);
  const [busy,setBusy] = useState(false);
  const [assessmentVersion,setAssessmentVersion] = useState(0);

  useEffect(()=>{
    let cancelled=false;
    setIssue(null); setResult(null); setLoadError(''); setLoading(true);
    if (!issueKey) {
      if (context) {setLoading(false);setLoadError('Open DeployGuard AI from a Jira issue to read its context.');}
      return ()=>{cancelled=true;};
    }
    async function loadIssue(){
      try {
        const response=await requestJira('/rest/api/3/issue/'+encodeURIComponent(issueKey)+'?fields=summary,status,priority,issuelinks');
        if(!response.ok)throw new Error('Jira returned HTTP '+response.status+'. Check issue access and app consent.');
        const snapshot=summarizeIssue(await response.json());
        if(!cancelled)setIssue(snapshot);
      } catch(e){if(!cancelled)setLoadError(e.message || 'Could not read Jira issue.');}
      finally {if(!cancelled)setLoading(false);}
    }
    loadIssue();
    return ()=>{cancelled=true;};
  },[issueKey,revision,Boolean(context)]);
  useEffect(()=>{setData({});setCount('');setError('');setResult(null);},[issueKey]);
  useEffect(()=>{let cancelled=false;if(!assessmentVersion)return;async function run(){
    setBusy(true);setError('');setResult(null);
    try{
      if(!/^\d+$/.test(count)||!Number.isSafeInteger(Number(count)))throw new Error('Enter a non-negative whole vulnerability count.');
      const response=await invoke('assess',{...data,criticalVulnerabilities:Number(count),jiraContextAvailable:!!issue,jiraBlockers:issue?.open||0,jiraUnknownBlockers:issue?.unknown||0});
      if(!cancelled)setResult(response);
    }catch(e){if(!cancelled)setError(e.message||'Assessment failed. Try again.');}
    finally{if(!cancelled)setBusy(false);}
  }run();return ()=>{cancelled=true;};},[assessmentVersion]);

  function editData(key,selected){setData(old=>({...old,[key]:selected}));setResult(null);setError('');}
  return <Stack space="space.300">
    <Heading size="large">DeployGuard AI</Heading>
    <Text>Release readiness • Explainable rules • Advisory only</Text>
    <Heading size="medium">Live Jira issue context</Heading>
    {loading?<Text>Reading the current Jira issue...</Text>:null}
    {issue?<Stack space="space.100">
      <Text>{issue.key} — {issue.summary}</Text>
      <Inline space="space.200"><Lozenge>{issue.status}</Lozenge><Text>Priority: {issue.priority}</Text></Inline>
      <Text>Open blocking dependencies: {issue.open} • Unknown status: {issue.unknown}</Text>
      {issue.dependencies.map(d=><Text key={d.key}>{d.key}: {d.state}</Text>)}
    </Stack>:null}
    {loadError?<SectionMessage appearance="warning" title="Jira context unavailable"><Text>{loadError}</Text></SectionMessage>:null}
    <Button isDisabled={loading||busy} onClick={()=>setRevision(v=>v+1)}>Refresh Jira evidence</Button>
    <Heading size="medium">Manual release evidence</Heading>
    <Text>Confirm these items against your CI, review and security records. Jira links are not proof that tests passed.</Text>
    {checks.map(([key,label])=><Checkbox key={key} label={label} isChecked={!!data[key]} isDisabled={busy} onChange={e=>editData(key,e.target.checked)}/>)}
    <Label labelFor="critical-count">Critical vulnerabilities (required)</Label>
    <Textfield id="critical-count" value={count} isDisabled={busy} onChange={e=>{setCount(e.target.value);setResult(null);setError('');}}/>
    <Button appearance="primary" isDisabled={loading||busy} onClick={()=>setAssessmentVersion(v=>v+1)}>{busy?'Assessing...':'Assess deployment'}</Button>
    {error?<SectionMessage appearance="error" title="Check input"><Text>{error}</Text></SectionMessage>:null}
    {result?<Stack space="space.150">
      <Heading size="medium">Release recommendation</Heading>
      <Inline space="space.200"><Lozenge appearance={appearance[result.decision]}>{result.decision}</Lozenge><Text>Risk score: {result.score}/100</Text></Inline>
      {result.findings.length?result.findings.map(f=><Text key={f.id}>+{f.weight} — {f.reason}</Text>):<Text>No risk flags found in the supplied evidence.</Text>}
      <Text>This recommendation does not approve, block or execute a deployment. Only standard Jira blocking links are evaluated. Validate all evidence independently.</Text>
    </Stack>:null}
  </Stack>;
}
ForgeReconciler.render(<App/>);
