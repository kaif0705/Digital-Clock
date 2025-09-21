import { useEffect, useState } from 'react';
import './App.css'

function App() {

  const[time, setTime]= useState((new Date).toTimeString().substring(0, 8)); 

  useEffect(() => {
    const interval= setInterval(() => {
      setTime((new Date).toTimeString().substring(0, 8));
    }, 1000)

    return () => clearInterval(interval);
  }, []);

    return (
    <>
      <div className='container' >
        <h1 className='time'>{time}</h1>
      </div>
    </>
  )
}

export default App
