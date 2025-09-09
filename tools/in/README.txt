Put claims.jsonl (and optionally ladders.jsonl) here.
Each line = one JSON object.
Run: npm run jsonl:csv  -> generates tools/data/*.csv
Then: npm run import:csv -> writes client/src/data/seed.json
