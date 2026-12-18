const http = require('node:http')
const fs = require('node:fs')
const {clean} = require('./usage')
const data = clean(require('./service-usage.json'))
const read = file => fs.readFileSync(__dirname + '/' + file)
const routes = new Map([
  ['/', ['text/html', read('index.html')]],
  ['/usage.js', ['text/javascript', read('usage.js')]],
  ['/api/usage', ['application/json', JSON.stringify(data)]]
])
const port = process.env.PORT || 3000
http.createServer((req, res) => {
  const route = routes.get(req.url.split('?')[0])
  if (!route) return res.writeHead(404).end('Not found')
  res.writeHead(200, {'Content-Type': route[0] + '; charset=utf-8'})
  res.end(route[1])
}).listen(port, () => console.log('Open http://localhost:' + port))
