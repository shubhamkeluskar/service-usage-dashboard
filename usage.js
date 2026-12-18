function clean(rows) {
  const seen = new Set()
  const result = []
  for (const row of rows) {
    const service = row.service.trim().toLowerCase()
    const key = JSON.stringify({...row, service})
    if (seen.has(key)) continue
    seen.add(key)
    result.push({...row, service, cost_usd: row.cost_usd < 0 ? null : row.cost_usd})
  }
  return result
}

function summary(rows) {
  const sum = field => rows.reduce((total, row) => total + row[field], 0)
  const requests = sum('requests')
  const errors = sum('errors')
  const costs = rows.filter(row => row.cost_usd != null)
  const cents = costs.reduce((n, row) => n + Math.round(row.cost_usd * 100), 0)
  return {requests, errors, rate: requests ? 100 * errors / requests : null,
    cost: costs.length ? cents / 100 : null, missing: rows.length - costs.length}
}

if (typeof module !== 'undefined') module.exports = {clean, summary}
