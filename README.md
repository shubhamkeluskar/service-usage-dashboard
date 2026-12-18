# Morning Ops

With Node.js 20+ installed, run `node server.js` and open http://localhost:3000. No dependencies or API keys. Run tests with `node --test`.

Start with search. It accounts for 79,002 of 168,255 errors across October 1–30. Ranking by volume prioritizes the number of failed requests. The rate column also helps spot smaller services with poor reliability.

## How it works

server.js reads the [provided snapshot](https://hiring.id8devhub.com/datasets/service-usage.json) at startup and serves cleaned JSON at GET /api/usage. For this small dataset index.html filters in memory by service, inclusive dates and text. usage.js contains cleaning and aggregation.

- Trim and lowercase names so Payments-API joins payments-api. Remove identical normalized rows, including the repeated October 12 payment entry. 241 input rows become 240.
- Keep traffic when latency is missing. Peak daily p95 is the highest available daily reading. A dash means unavailable.
- Treat the negative search cost on October 9 as unconfirmed. Exclude it from known spend and mark incomplete totals with an asterisk or message. It could be a credit. Sum costs in cents.
- Divide total errors by total requests so busy days carry appropriate weight.

## Quick check

Select payments-api and set both dates to October 12, 2026. Expect 92,895 requests and 280 errors. Reset should restore eight services.

## Next improvement

Compare the last seven days with the previous seven to flag rising error rates even on low-volume services.
