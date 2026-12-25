# Monthly refresh: comparison and alternatives pages

The comparison pages promise readers that every rival fact comes from that rival's own page and that the list
is updated every month. On the first working day of each month:

1. Open each rival's pricing page linked in the guide's `sources` (Zapier, Make, n8n, Lindy, Gumloop,
   Relevance AI) and compare every figure in `src/lib/guides/*.json`, `src/lib/vs-lindy-copy.ts` and
   `src/lib/flat-price-copy.ts` with what the page says today.
2. Open each rival's security or trust page for the data claims on `/zapier-lindy-alternatives-client-data`
   (training on data, SOC 2, HIPAA, private cloud, data retention).
3. Change any figure that moved. If a rival dropped public prices, describe the pricing model without numbers.
   Update `RIVAL_FIGURES` in `test/guides.test.ts` to the new set, and remove figures no page uses.
4. If a change moves a rival up or down the ranking, move it and rewrite its "pick it if" line.
5. Set `meta.modified` on every guide you touched, run `npm test`, open a PR, merge and deploy per `DEPLOY.md`.
6. Prices on our side come only from `src/lib/price.ts`.
