import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './compoment/Counter'
import EffectEveryRender from './compoment/DemoEffect1'
import EffectOnce from './compoment/DemoEffect2'
import EffectWithDep from './compoment/DemoEffect3'
import CounterReducer from './compoment/useReducer'
import InputFocus from './compoment/useRef'
import SumExample from './compoment/useMemo'
import DemoCallback from './compoment/useCallBack'
import FetchGet from './compoment/FetchGet'
import FetchPost from './compoment/FetchPost'
import AxiosDelete from './compoment/FetchDelete'
import AxiosUpdate from './compoment/AxiosUpdate'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        backgroundColor: "#f5f5f5",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 420,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: 20,
          backgroundColor: "#fff",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        }}
      >
        <div style={{ marginTop: 24 }}>
          <Counter/>
        </div>
        <div style={{ marginTop: 24 }}>
          <EffectEveryRender/>
        </div>
        <div style={{ marginTop: 24 }}>
          <EffectOnce/>
        </div>
        <div style={{ marginTop: 24 }}>
          <EffectWithDep/>
        </div>
        <div style={{ marginTop: 24 }}>
          <CounterReducer/>
        </div>
        <div style={{ marginTop: 24 }}>
          <InputFocus/>
        </div>
        <div style={{ marginTop: 24 }}>
          <SumExample/>
        </div>
        <div style={{ marginTop: 24 }}>
          <DemoCallback/>
        </div>
        <div style={{ marginTop: 24 }}>
          <FetchGet/>
        </div>
        <div style={{ marginTop: 24 }}>
          <FetchPost/>
        </div>
        <div style={{ marginTop: 24 }}>
          <AxiosDelete/>
        </div>
        <div style={{ marginTop: 24 }}>
          <AxiosUpdate/>
        </div>
      </div>
    </div>
  )
}

export default App
