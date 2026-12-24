import express from 'express'

const app = express()
const PORT = 3000

//app.get('/', (req, res) => {
//  res.send('旅行計畫 API 啟動了 u u u u u u u u ')
//})

//app.get('/hello', (req, res) => {
//  res.send('您好，我是111，很高興認識你 ! ')
//})

app.use(express.static('public'))
app.get('/api/health', (req, res) => {
  res.json({ ok: true, time: new Date().toISOString() })
})

app.get('/api/about', (req, res) => {
  res.send('您好，我是111，住在台中')
})

app.use(express.json())

const places = [
  { id: '1', name: '七星潭', city: '花蓮' },
  { id: '2', name: '草悟道', city: '台中' }
]

app.get('/api/places', (req, res) => {
  const { city } = req.query
  const result = city ? places.filter((p) => p.city === city) : places
  res.json(result)
})

app.get('/api/places/count', (req, res) => {
  res.json({ count: places.length })
})


app.get('/api/places/:id', (req, res) => {
  const place = places.find((p) => p.id === req.params.id)
  if (!place) {
    return res.status(404).json({ error: '找不到這個景點' })
  }
  res.json(place)
})

//app.post('/api/places', (req, res) => {
//  const { city } = req.query
//  const result = city ? places.filter((p) => p.city === city) : places
//  res.json(result)
//})

app.post('/api/places', (req, res) => {
  const { name, city } = req.body ?? {}
  if (!name || !city) {
    return res.status(400).json({ error: '名稱與城市都要填' })
  }
  const place = { id: crypto.randomUUID(), name, city }
  places.push(place)
  res.status(201).json(place)
})

app.listen(PORT, (err) => {
  if (err) throw err
  console.log(`http://localhost:${PORT}`)
})
