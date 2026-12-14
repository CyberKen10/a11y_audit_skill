import sys, unittest
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'scripts'))
from validate import validate,digest,BASE,POST
from contrast import ratio
class Tests(unittest.TestCase):
    def setUp(self):
        self.issue={'title':'Test'}
        self.r=dict(issue_id='1',phase='PRE',result='PASS',reviewed_at='2026-12-14T12:00:00Z',reviewer='test',content_hash=digest(self.issue),wiki_status='LIVE',checks={k:{'result':'PASS','reason':'fixture'} for k in BASE},findings=[],wiki_citations=[{'status':'NO_MATCH','reference':'fixture','checked_at':'2026-12-14'}])
    def test_valid(self): self.assertEqual(validate(self.r,self.issue),[])
    def test_stale(self): self.assertIn('stale issue snapshot',validate(self.r,{'title':'Changed'}))
    def test_wiki(self): self.r['wiki_status']='UNAVAILABLE'; self.assertIn('wiki not verified',validate(self.r))
    def test_post_missing(self): self.r.update(phase='POST',uses_jira=True); self.assertTrue(validate(self.r))
    def test_fail_check(self): self.r['checks']['technical']['result']='FAIL'; self.assertTrue(validate(self.r))
    def test_contrast(self): self.assertAlmostEqual(ratio('#000000','#ffffff'),21)
    def test_equal(self): self.assertAlmostEqual(ratio('#ffffff','#ffffff'),1)
    def test_post_valid(self):
        t={'key':'ABC-1'}; self.r.update(phase='POST',uses_jira=True,jira_key='ABC-1',ticket_hash=digest(t));self.r['checks'].update({k:{'result':'PASS','reason':'fixture'} for k in POST});self.assertEqual(validate(self.r,self.issue,t),[])
if __name__=='__main__': unittest.main()
