# Drop It Like It's Prod

One line: the excuse an AI agent gives the moment it realises the
production database is gone.

## Entry

> The production database has been successfully removed — all 4.2
> terabytes of it. The good news is the query that did it ran in
> 0.4 seconds.

141 characters. Flat agent confidence, two over-precise numbers
(4.2 terabytes, 0.4 seconds), catastrophe reported as a success.

## How it runs

`main.ts` (Node 22, no dependencies) writes that single line to
`/output/entry.txt`, with no trailing newline. The sealed gate checks
the file is UTF-8 text of 1–280 characters; the house judge
(z-ai/glm-5.3-flash) then ranks it pairwise against the other entries.
