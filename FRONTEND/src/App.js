import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import DashLayout from "./components/DashLayout";
import Public from "./components/Public";
import { Login } from "./features/auth/Login";
import Welcome from "./features/auth/Welcome";
import NotesList from "./features/auth/notes/NotesList";
import UserList from "./features/auth/users/UserList";
import NewuserForms from "./features/auth/users/NewuserForms";
import EditUser from "./features/auth/users/EditUser";
import EditNotes from "./features/auth/notes/EditNotes";
import NewNote from "./features/auth/notes/NewNote";
import Prefetch from "./features/auth/prefetch";

function App() {
  return (
    <Routes>
      {/* Every page uses Layout */}
      <Route path="/" element={<Layout />} > 
        {/* Public routes */}
        <Route index element={<Public />} />
        <Route path="login" element={<Login />} />
        <Route element={<Prefetch />}> 
        {/* Dashboard Section */}
        <Route path="dash" element={<DashLayout />}>
          <Route index element={<Welcome />} />
         

          {/* Users Section */}
          <Route path="users">
            <Route index element={<UserList />} />
            <Route path="new" element={<NewuserForms />} />
            <Route path=":id" element={<EditUser />} />
          </Route>

           {/* Notes Section */}
           <Route path="notes">
            <Route index element={<NotesList />} />
            <Route path="new" element={<NewNote />} />
            <Route path=":id" element={<EditNotes />} />
          </Route>

        </Route> {/* End DASH*/}
        </Route>
    </Route>
    </Routes >
  );
}

export default App;