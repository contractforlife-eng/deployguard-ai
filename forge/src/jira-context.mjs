// Read-only extraction of the standard Jira "blocks / is blocked by" issue links.
// Custom link names are not inferred. Missing linked status is treated as unknown.
export function summarizeIssue(issue) {
  if (!issue || typeof issue.key !== 'string' || !issue.fields ||
      typeof issue.fields.status?.name !== 'string' ||
      !Array.isArray(issue.fields.issuelinks)) {
    throw new Error('Jira issue context is incomplete');
  }
  const fields = issue.fields;
  const blockers = new Map();
  for (const link of fields.issuelinks) {
    for (const direction of ['inward','outward']) {
      const linked = link?.[direction + 'Issue'];
      const label = link?.type?.[direction];
      if (typeof label !== 'string' || label.trim().toLowerCase() !== 'is blocked by') continue;
      const key = linked?.key || linked?.id || link?.id || 'unknown-' + blockers.size;
      const category = linked?.fields?.status?.statusCategory?.key;
      const available = typeof category === 'string';
      blockers.set(String(key), {key:String(key), state: !available ? 'unknown' : category === 'done' ? 'resolved' : 'open'});
    }
  }
  const dependencies = [...blockers.values()];
  return {
    key:issue.key,
    summary:typeof fields.summary==='string'?fields.summary:'',
    status:fields.status.name,
    priority:fields.priority?.name || 'Not specified',
    dependencies,
    open:dependencies.filter(x=>x.state==='open').length,
    unknown:dependencies.filter(x=>x.state==='unknown').length
  };
}
