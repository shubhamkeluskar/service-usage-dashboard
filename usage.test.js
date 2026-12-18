const test = require('node:test')
const assert = require('node:assert/strict')
const {clean, summary} = require('./usage')

test('normalize names and remove duplicates without dropping other dates', () => {
  const row = {service:'API',date:'2026-10-01',cost_usd:-5,p95_ms:null}
  const rows = clean([row,{...row,service:'api'},{...row,date:'2026-10-02'}])
  assert.equal(rows.length,2)
  assert.equal(rows[0].service,'api')
  assert.equal(rows[0].cost_usd,null)
  assert.equal(rows[0].p95_ms,null)
})

test('weight error rate by traffic and retain partial cost', () => {
  const result = summary([{requests:10,errors:1,cost_usd:null},{requests:90,errors:0,cost_usd:4}])
  assert.equal(result.rate,1)
  assert.equal(result.cost,4)
  assert.equal(result.missing,1)
  assert.equal(summary([]).rate,null)
})
