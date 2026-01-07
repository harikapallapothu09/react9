import AddStudent from "./components/student management system/AddStudent";
import GetStudent from "./components/student management system/GetStudent";
import UpdateStudent from "./components/student management system/UpdateStudent";
import ReplaceStudent from "./components/student management system/ReplaceStudent";
import DeleteStudent from "./components/student management system/DeleteStudent";
import './components/student management system/style.css'


function App(){


  return (
    <>
    <div className="container">
      <h1 className="heading">Student Management Application</h1>
      <GetStudent />
      <AddStudent />
      <UpdateStudent />
      <ReplaceStudent />
      <DeleteStudent />
    </div>
    </>
  )
}

export default App;