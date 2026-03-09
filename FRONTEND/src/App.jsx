import { Route, Routes } from "react-router-dom";
import HomePage from './PAGES/HomePage';
import CreatePage from './PAGES/CreatePage';
import NoteDetailPage from './PAGES/NoteDetailPage';
import  toast  from "react-hot-toast";

const App = () => {
  return (
    <div data-theme="forest">
      
      <Routes>
        <Route path = "/" element= {<HomePage/>}/>
        <Route path = "/create" element= {<CreatePage/>}/>
        <Route path = "/note/:id" element= {<NoteDetailPage/>}/>
      </Routes>

    </div>
  )
}

export default App