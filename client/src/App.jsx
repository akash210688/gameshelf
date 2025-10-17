import React, {useEffect, useRef, useState} from 'react'
import { listGames, createGame, updateGame, deleteGame } from './api'
import AddGameDrawer from './components/AddGameDrawer.jsx'
function Star({filled,onClick}){return <span className={filled?'star active':'star'} onClick={onClick}>★</span>}
function StatusBadge({value,onChange}){
  const options=['Backlog','Playing','Paused','Completed']
  const next=()=>{const i=options.indexOf(value);onChange(options[(i+1)%options.length])}
  return <span className="badge" onClick={next}>{value}</span>
}
export default function App(){
  const [games,setGames]=useState([])
  const [open,setOpen]=useState(false)
  const [confirm,setConfirm]=useState(null)
  const trackRef=useRef(null)
  const load=()=>listGames().then(setGames)
  useEffect(()=>{load()},[])
  const onAdd=async g=>{await createGame(g);setOpen(false);load()}
  const setRating=async(id,val)=>{const updated=await updateGame(id,{rating:val});setGames(prev=>prev.map(x=>x._id===id?updated:x))}
  const setStatus=async(id,val)=>{const updated=await updateGame(id,{status:val});setGames(prev=>prev.map(x=>x._id===id?updated:x))}
  const onDelete=async()=>{if(confirm){await deleteGame(confirm);setConfirm(null);load()}}
  const onLongPress=(id)=>{setConfirm(id)}
  const pressTimers=useRef({})
  const startPress=(id)=>{pressTimers.current[id]=setTimeout(()=>onLongPress(id),650)}
  const endPress=(id)=>{clearTimeout(pressTimers.current[id])}
  const left=()=>{trackRef.current.scrollBy({left:-400,behavior:'smooth'})}
  const right=()=>{trackRef.current.scrollBy({left:400,behavior:'smooth'})}
  return (
    <div className="container">
      <div className="toolbar">
        <h1>GameShelf</h1>
        <div style={{display:'flex',gap:8}}>
          <button className="button" onClick={()=>setOpen(true)}>Add Game</button>
          <button className="button" onClick={load}>Refresh</button>
        </div>
      </div>
      <div className="card">
        <div className="carousel">
          <button className="button" onClick={left}>◀</button>
          <div className="track" ref={trackRef}>
            {games.map(g=>(
              <div className="item" key={g._id} onMouseDown={()=>startPress(g._id)} onTouchStart={()=>startPress(g._id)} onMouseUp={()=>endPress(g._id)} onMouseLeave={()=>endPress(g._id)} onTouchEnd={()=>endPress(g._id)}>
                <img className="cover" src={g.coverUrl} alt={g.title}/>
                <div className="row">
                  <div className="title" title={g.title}>{g.title}</div>
                  <StatusBadge value={g.status} onChange={v=>setStatus(g._id,v)}/>
                </div>
                <div className="stars">
                  {[1,2,3,4,5].map(i=>(<Star key={i} filled={i<=g.rating} onClick={()=>setRating(g._id,i)}/>))}
                </div>
                <div className="small">Long-press to delete</div>
              </div>
            ))}
          </div>
          <button className="button" onClick={right}>▶</button>
        </div>
      </div>
      <AddGameDrawer open={open} onClose={()=>setOpen(false)} onSubmit={onAdd}/>
      {confirm&&(<div className="confirm">
        <div className="modal">
          <div style={{marginBottom:12}}>Remove this game?</div>
          <div style={{display:'flex',gap:8,justifyContent:'flex-end'}}>
            <button className="button" onClick={()=>setConfirm(null)}>Cancel</button>
            <button className="button" onClick={onDelete}>Remove</button>
          </div>
        </div>
      </div>)}
    </div>
  )
}
