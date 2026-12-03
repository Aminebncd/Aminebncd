<h1 align="center">Mohamed Amine Bounachada</h1>

<p align="center">
  <strong>Backend-focused full-stack developer · Strasbourg</strong><br>
  PHP in production on a financial platform · Symfony on my own projects
</p>

<p align="center">
  <a href="https://aminebncd.netlify.app">Portfolio</a> ·
  <a href="https://bncd.dev">bncd.dev</a> ·
  <a href="https://www.linkedin.com/in/amine-bounachada">LinkedIn</a> ·
  <a href="mailto:amine@bncd.dev">Email</a>
</p>

---

My portfolio tells the stories. This page shows the code side: the patterns I keep reaching for, and how I work with AI agents without losing control of the codebase.

## Patterns I keep coming back to

Simplified versions, written for this page. The real ones live in private codebases.

### A webhook can arrive twice, or too late

```php
public function handle(WebhookEvent $event): Outcome
{
    return $this->connection->transactional(function () use ($event): Outcome {
        $case = $this->cases->lockById($event->caseId); // SELECT ... FOR UPDATE

        if ($case->hasProcessed($event->id) || $event->step <= $case->step()) {
            return Outcome::AlreadyProcessed; // replayed or late: acknowledge, write nothing
        }

        $case->apply($event);
        $this->cases->save($case);

        return Outcome::Applied; // side effects are dispatched after commit, not here
    });
}
```

Providers retry on their own schedule. Lock, re-read, compare, then apply once: the case never moves backwards.

### Two buyers, one remaining slot

```sql
-- Option 1: the check lives in the database
UPDATE tranche
SET committed = committed + :amount
WHERE id = :id
  AND committed + :amount <= capacity;
-- 0 rows affected = refused, no race possible

-- Option 2: the check needs application logic
BEGIN;
SELECT committed, capacity FROM tranche WHERE id = :id FOR UPDATE;
-- validate in code, then UPDATE
COMMIT;
```

I start with option 1 and only take the lock when the rule cannot be written as a `WHERE` clause.

### Offline, then online, without duplicates

```dart
// Offline: the operation is stored with its own id
await queue.insert(PendingOp(id: uuid.v4(), type: 'session.create', payload: session.toJson()));

// Back online: replaying the same id is safe
for (final op in await queue.pending()) {
  final response = await api.post('/sync', body: op.payload, headers: {'Idempotency-Key': op.id});
  if (response.statusCode == 200 || response.statusCode == 201) {
    await queue.remove(op.id);
  }
}
```

The server keeps the ids it has applied. A lost response means a retry, never a second workout.

---

## Working with AI agents

I build with Codex and Claude, inside rules I set before they write a line:

- **Audit before proposing.** The agent reads routes, tests and the actual state of the code before suggesting anything.
- **One ticket, one branch, one draft PR.** Nothing reaches `develop` without my review.
- **Say what is proven.** Every summary separates *implemented*, *validated*, *decided* and *assumed*.
- **Destructive operations are prepared, not run.** I execute them and send back the output.
- **No test slop.** A test exists because it protects a behaviour, not to raise a number.

---

## Currently

- Building **PassTheScent**, a peer-to-peer marketplace, solo, with a planning agent and a development agent
- Reading more about **payment systems and identity**

## Public repositories worth opening

- [GeminiAIBridgeForBlender](https://github.com/Aminebncd/GeminiAIBridgeForBlender): a Blender add-on that brings the Gemini API into the 3D workflow
- [muscleMind](https://github.com/Aminebncd/muscleMind): first version of my workout tracker, before the offline-first rewrite

<p align="center"><sub>Open to full-time roles in France, Luxembourg and remote.</sub></p>

---

![Cover](https://github.com/Aminebncd/Aminebncd/blob/main/img/yo.gif)
