import {Routes,Route,BrowserRouter} from 'react-router-dom'
import UserRef from './Pages/UseRef'

import Memo from './Pages/Memo'
import UseCallBack from './Pages/UseCallBack'
import UseMemo from './Pages/UseMemo'

function App() {
 
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/memo' element={<Memo/>} />
      <Route path='/usememo' element={<UseMemo/>} />
      <Route path='/usecallback' element={<UseCallBack/>} />
      <Route path='/useref' element={<UserRef/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
