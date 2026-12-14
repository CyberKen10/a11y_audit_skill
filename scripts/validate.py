#!/usr/bin/env python3
"""Offline structural checks only; never calls or writes to Jira/Sheets.
Usage: python scripts/validate.py review.json [--issue issue.json] [--ticket ticket.json]
Use same canonical JSON payload for recorded hash and later gate check.
"""
import argparse, hashlib, json, re, sys
from pathlib import Path
BASE = ('identity','scope','required_fields','technical','evidence','editorial','wiki','duplicates','grouping')
POST = ('reproduction','other_occurrences','jira_fields','jira_attachments','jira_rendering','jira_sync','jira_history')
def digest(value):
    return hashlib.sha256(json.dumps(value, sort_keys=True, ensure_ascii=False, separators=(',', ':')).encode()).hexdigest()
def validate(record, issue=None, ticket=None):
    errors=[]
    for k in ('issue_id','phase','result','reviewed_at','reviewer','content_hash','wiki_status','checks','findings','wiki_citations'):
        if k not in record: errors.append('missing '+k)
    if errors: return errors
    if record['phase'] not in ('PRE','POST'): errors.append('invalid phase')
    if record['result'] not in ('PASS','FAIL','PENDING'): errors.append('invalid result')
    if not re.fullmatch('[0-9a-f]{64}',str(record['content_hash'])): errors.append('invalid content_hash')
    if issue is not None and digest(issue)!=record['content_hash']: errors.append('stale issue snapshot')
    if ticket is not None and digest(ticket)!=record.get('ticket_hash'): errors.append('stale ticket snapshot')
    if record['result']=='PASS':
        if record['wiki_status'] not in ('LIVE','AUTHORIZED_SNAPSHOT'): errors.append('wiki not verified')
        if not record['wiki_citations']: errors.append('missing wiki trace (include NO_MATCH if applicable)')
        if record['findings']: errors.append('unresolved findings in PASS')
        keys=BASE+(POST if record['phase']=='POST' else ())
        for k in keys:
            c=record['checks'].get(k,{})
            if c.get('result') not in ('PASS','NA') or not c.get('reason'): errors.append('unverified '+k)
            if c.get('result')=='NA' and (k in ('identity','scope','required_fields','technical','evidence','wiki') or (k.startswith('jira_') and record.get('uses_jira') is True)): errors.append('invalid NA '+k)
        if record['phase']=='POST':
            if not isinstance(record.get('uses_jira'),bool): errors.append('missing uses_jira')
            if record.get('uses_jira') and (not record.get('jira_key') or not re.fullmatch('[0-9a-f]{64}',str(record.get('ticket_hash','')))): errors.append('missing ticket identity/hash')
    return errors
if __name__=='__main__':
    p=argparse.ArgumentParser(); p.add_argument('review'); p.add_argument('--issue'); p.add_argument('--ticket'); a=p.parse_args()
    load=lambda f:json.loads(Path(f).read_text(encoding='utf-8'))
    errors=validate(load(a.review),load(a.issue) if a.issue else None,load(a.ticket) if a.ticket else None)
    print('\n'.join(errors) if errors else 'Structural validation OK (not technical approval)'); sys.exit(bool(errors))
