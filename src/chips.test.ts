import { assert, test } from 'orca/testing'
import { chips, groupOf } from './chips'
import type { Session } from './protocol'

const base: Session = {
  id: 'w', name: 'acme', project: 'acme-shop', branch: 'main', current: false, hidden: false, verdict: 'safe', reasons: [],
  uncommitted: 0, staged: 0, untracked: 0, conflicts: 0, ahead: 0, behind: 0, upstream: 'origin/main', upstreamGone: false, submodules: false, stash: 0, stashTotal: 0,
  merged: null, pr: null, operation: null, mainWorktree: false, agent: null, files: [], moreFiles: 0, error: null, errorCode: null, lastCommitAt: null, lastActiveAt: null, unpushed: [], added: null, removed: null, dirtySince: null, sensitive: [], sensitiveCount: 0, sensitiveSecrets: 0, sensitiveTracked: 0, checkedAt: 1
}
const texts = (s: Partial<Session>) => chips({ ...base, ...s }).map((c) => `${c.tone}:${c.text}`)

test('a clean worktree gets one green chip', () => {
  assert.deepEqual(texts({}), ['success:clean'])
})

test('open work is calm (blue, amber), red is only for conflicts and a running merge or rebase', () => {
  assert.deepEqual(
    texts({ uncommitted: 3, conflicts: 1, ahead: 2, agent: 'working', operation: 'merge', untracked: 4, stash: 1 }),
    ['accent:3 changed', 'danger:1 conflict', 'warning:2 unpushed', 'accent:agent working', 'danger:merge', 'neutral:4 untracked', 'neutral:1 stash']
  )
  assert.deepEqual(texts({ agent: 'permission' }), ['warning:agent waits'])
})

test('commits that are already in the base branch say merged, not unpushed', () => {
  assert.deepEqual(texts({ ahead: 2, merged: true }), ['success:merged'])
  assert.deepEqual(texts({ upstream: null, merged: true }), ['success:merged'])
  // open work stays the headline
  assert.deepEqual(texts({ uncommitted: 1, ahead: 2, merged: true }), ['accent:1 changed'])
})

test('the pull request comes last and leaves a clean worktree its green chip', () => {
  assert.deepEqual(texts({ pr: { forge: 'github', number: 12, state: 'open' } }), ['success:clean', 'accent:PR #12 open'])
  assert.deepEqual(texts({ pr: { forge: 'github', number: 3, state: 'draft' } }), ['success:clean', 'neutral:PR #3 draft'])
  assert.deepEqual(texts({ upstream: null, upstreamGone: true, merged: false, pr: { forge: 'github', number: 7, state: 'merged' } }), ['warning:upstream gone', 'success:PR #7 merged'])
  assert.deepEqual(texts({ ahead: 1, pr: { forge: 'github', number: 8, state: 'closed' } }), ['warning:1 unpushed', 'neutral:PR #8 closed'])
  assert.equal(chips({ ...base, pr: { forge: 'github', number: 7, state: 'merged' } }, 'de').at(-1)?.text, 'PR #7 gemergt')
  // GitLab names them merge requests, numbered with "!"
  assert.deepEqual(texts({ pr: { forge: 'gitlab', number: 1121, state: 'merged' } }), ['success:clean', 'success:MR !1121 merged'])
})

test('no upstream and detached HEAD are yellow, unless merged', () => {
  assert.deepEqual(texts({ upstream: null }), ['neutral:no upstream'])
  assert.deepEqual(texts({ upstream: null, merged: true }), ['success:merged'])
  assert.deepEqual(texts({ branch: null, upstream: null }), ['neutral:detached'])
})

test('behind is neutral information', () => {
  assert.deepEqual(texts({ behind: 4 }), ['neutral:4 behind'])
})

test('an error is the only thing said about a worktree that was not checked', () => {
  assert.deepEqual(texts({ verdict: 'unknown', error: 'folder not found', upstream: null, branch: null }), ['neutral:folder not found'])
  assert.deepEqual(texts({ verdict: 'keep', agent: 'working', error: 'git timed out' }), ['accent:agent working', 'neutral:git timed out'])
})

test('groups: uncommitted files win over the verdict', () => {
  assert.equal(groupOf({ uncommitted: 2, verdict: 'keep', mainWorktree: false }), 'dirty')
  assert.equal(groupOf({ uncommitted: 0, verdict: 'keep', mainWorktree: false }), 'keep')
  assert.equal(groupOf({ uncommitted: 0, verdict: 'safe', mainWorktree: false }), 'safe')
  assert.equal(groupOf({ uncommitted: 0, verdict: 'unknown', mainWorktree: false }), 'unknown')
})

test('groups: a clean main worktree has its own, one with open work stays where it was', () => {
  assert.equal(groupOf({ uncommitted: 0, verdict: 'safe', mainWorktree: true }), 'main')
  assert.equal(groupOf({ uncommitted: 0, verdict: 'check', mainWorktree: true }), 'check')
  assert.equal(groupOf({ uncommitted: 0, verdict: 'keep', mainWorktree: true }), 'keep')
  assert.equal(groupOf({ uncommitted: 2, verdict: 'keep', mainWorktree: true }), 'dirty')
  assert.equal(groupOf({ uncommitted: 0, verdict: 'unknown', mainWorktree: true }), 'unknown')
})

test('state codes read as words', async () => {
  const { stateLabel } = await import('./chips')
  assert.equal(stateLabel('??'), 'new')
  assert.equal(stateLabel('.M'), 'edited')
  assert.equal(stateLabel('M.'), 'edited, staged')
  assert.equal(stateLabel('MM'), 'edited, staged + edited')
  assert.equal(stateLabel('.D'), 'deleted')
  assert.equal(stateLabel('A.'), 'added, staged')
  assert.equal(stateLabel('R.'), 'renamed, staged')
  assert.equal(stateLabel('UU'), 'conflict')
  assert.equal(stateLabel('xyz'), 'xyz')
})

test('a loose secret is a red chip, a tracked one is amber, junk is amber; the group follows the verdict', () => {
  const loose = { verdict: 'keep' as const, untracked: 1, sensitiveCount: 1, sensitiveSecrets: 1, sensitiveTracked: 0 }
  assert.deepEqual(texts(loose), ['danger:1 sensitive file', 'neutral:1 untracked'])
  assert.deepEqual(texts({ verdict: 'keep', sensitiveCount: 3, sensitiveSecrets: 3, sensitiveTracked: 0, untracked: 3 }).slice(0, 1), ['danger:3 sensitive files'])
  assert.deepEqual(texts({ verdict: 'keep', sensitiveCount: 1, sensitiveSecrets: 1, sensitiveTracked: 1 }), ['warning:1 secret in repo'])
  assert.deepEqual(texts({ verdict: 'keep', sensitiveCount: 4, sensitiveSecrets: 3, sensitiveTracked: 2, untracked: 2 }), ['danger:1 sensitive file', 'warning:2 secrets in repo', 'warning:junk files', 'neutral:2 untracked'])
  assert.deepEqual(texts({ verdict: 'check', sensitiveCount: 1, sensitiveSecrets: 0, untracked: 1 }), ['warning:junk files', 'neutral:1 untracked'])
  assert.deepEqual(chips({ ...base, verdict: 'keep', sensitiveCount: 2, sensitiveSecrets: 2, sensitiveTracked: 1 }, 'de').map((c) => c.text), ['1 sensible Datei', '1 Geheimnis im Repo'])
  assert.deepEqual(chips({ ...base, verdict: 'check', sensitiveCount: 1 }, 'es').map((c) => c.text), ['archivos basura'])
  // a secret without uncommitted files keeps the worktree open; with them it is with the uncommitted ones
  assert.equal(groupOf({ uncommitted: 0, verdict: 'keep', mainWorktree: false }), 'keep')
  assert.equal(groupOf({ uncommitted: 2, verdict: 'keep', mainWorktree: false }), 'dirty')
})
