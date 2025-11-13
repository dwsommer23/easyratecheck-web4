import React,{useState} from 'react'
import { lenders } from './data/lenders'
import { LenderCard } from './components/LenderCard'

export default function App(){
 const [tab,setTab]=useState('All')
 const filtered = tab === 'All' ? lenders : lenders.filter(l => l.type === tab)

 return (
   <div>
     <h1>EasyRateCheck</h1>

     <button onClick={()=>setTab('All')}>All</button>
     <button onClick={()=>setTab('Mortgage')}>Mortgage</button>
     <button onClick={()=>setTab('Auto')}>Auto</button>

     <div>
       {filtered.map(l => <LenderCard key={l.id} lender={l} />)}
     </div>
   </div>
 )
}
