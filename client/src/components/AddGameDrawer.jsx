import React, {useState} from 'react'
export default function AddGameDrawer({open,onClose,onSubmit}){
  const [title,setTitle]=useState('')
  const [coverUrl,setCoverUrl]=useState('')
  const [status,setStatus]=useState('Backlog')
  const [rating,setRating]=useState(0)
  const canSave=title.trim()&&coverUrl.trim()
  const submit=()=>{if(!canSave)return;onSubmit({title,coverUrl,status,rating});setTitle('');setCoverUrl('');setStatus('Backlog');setRating(0)}
  return (
    <div className={open?'drawer open':'drawer'}>
      <div className="grid">
        <input className="input" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)}/>
        <input className="input" placeholder="Cover URL" value={coverUrl} onChange={e=>setCoverUrl(e.target.value)}/>
      </div>
      <div className="grid" style={{marginTop:12}}>
        <div className="status">
          {['Backlog','Playing','Paused','Completed'].map(s=>(
            <button key={s} onClick={()=>setStatus(s)} style={{outline: status===s?'2px solid var(--accent)':'none'}}>{s}</button>
          ))}
        </div>
        <div style={{display:'flex',alignItems:'center',gap:8}}>
          <span>Rating</span>
          <div className="stars">
            {[1,2,3,4,5].map(i=>(<span key={i} className={i<=rating?'star active':'star'} onClick={()=>setRating(i)}>★</span>))}
          </div>
        </div>
      </div>
      <div style={{display:'flex',gap:8,justifyContent:'flex-end',marginTop:12}}>
        <button className="button" onClick={onClose}>Close</button>
        <button className="button" disabled={!canSave} onClick={submit}>Save</button>
      </div>
    </div>
  )
}
