import express from 'express'
import cors from 'cors'
const app = express()
app.use(express.json())
app.use(cors({origin: ['http://localhost:5173']}))
let games = []
const makeId = () => Math.random().toString(36).slice(2) + Date.now().toString(36)
const normStatus = s => ['Backlog','Playing','Paused','Completed'].includes(s)?s:'Backlog'
app.get('/api/games', (req,res)=>{
  res.json(games.slice().reverse())
})
app.post('/api/games', (req,res)=>{
  const {title, coverUrl, rating, status} = req.body||{}
  const g = { _id: makeId(), title: String(title||''), coverUrl: String(coverUrl||''), rating: Number(rating||0), status: normStatus(status) }
  if(!g.title.trim() || !g.coverUrl.trim()){ return res.status(400).json({error:'title and coverUrl required'}) }
  games.push(g)
  res.status(201).json(g)
})
app.put('/api/games/:id', (req,res)=>{
  const {id} = req.params
  const i = games.findIndex(x=>x._id===id)
  if(i===-1){ return res.status(404).json({error:'not found'}) }
  const prev = games[i]
  const {title, coverUrl, rating, status} = req.body||{}
  const next = {
    ...prev,
    ...(title!==undefined?{title}:{}),
    ...(coverUrl!==undefined?{coverUrl}:{}),
    ...(rating!==undefined?{rating:Number(rating)}:{}),
    ...(status!==undefined?{status:normStatus(status)}:{})
  }
  games[i]=next
  res.json(next)
})
app.delete('/api/games/:id', (req,res)=>{
  const {id} = req.params
  const i = games.findIndex(x=>x._id===id)
  if(i===-1){ return res.status(404).json({error:'not found'}) }
  games.splice(i,1)
  res.status(204).end()
})
app.listen(4000, ()=>{})
