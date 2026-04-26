import React, { useEffect, useState } from 'react'

export default function App(){
  const [msg, setMsg] = useState('loading...')
  useEffect(()=>{
    fetch('/api/hello')
      .then(r=>r.json())
      .then(d=>setMsg(d.message))
      .catch(()=>setMsg('Could not reach API'))
  },[])
  return (
    <div style={{fontFamily:'system-ui,Arial',padding:24}}>
      <h1>FastAPI + React Skeleton</h1>
      <p>API says: {msg}</p>
    </div>
  )
}
