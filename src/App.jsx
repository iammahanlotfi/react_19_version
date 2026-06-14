import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import TransitionComponent from './constants/components/TransitionComponent'
import ActionStateForm from './constants/components/ActionStateForm'
import OptimisticForm from './constants/components/OptimisticForm'
import SuspenseWrapper from './constants/components/use/SuspenseWrapper'
import DataProvider from './context/DataProvider'

function App() {
  
  return (
    <DataProvider>
      <title>BotoStart | Milad Azami</title>
      <h1>BotoStart</h1>
      {/* <TransitionComponent/> */}
      {/* <ActionStateForm/> */}
      {/* <OptimisticForm/> */}
      <SuspenseWrapper/>
    </DataProvider>
  )
}

export default App
