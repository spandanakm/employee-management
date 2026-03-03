import React,{useState, useEffect} from 'react';
import { supabase } from './createclient';
import './App.css'
import Login from "./Login";

const App = () => {

  const [users,setUsers]=useState([])

  const [user,setUser]=useState({
    name:'',age:''
  })

  const [user2,setUser2]=useState({
    id:'',name:'',age:''
  })

  const [session, setSession] = useState(null);



  console.log(user2)


  useEffect(() => {

  // Get current session
  supabase.auth.getSession().then(({ data: { session } }) => {
    setSession(session);
    if (session) {
      fetchUsers();
    }
  });

  // Listen for login/logout changes
  supabase.auth.onAuthStateChange((_event, session) => {
    setSession(session);
    if (session) {
      fetchUsers();
    }
  });

}, []);
  

  async function fetchUsers(){
  const {data, error} = await supabase
    .from('users')
    .select('*');

  if(error){
    console.log("Fetch error:", error);
  } else {
    setUsers(data);
  }
}

  function handleChange(event){
    
    setUser(prevFormData=>{
      return{
        ...prevFormData,
        [event.target.name]:event.target.value
      }
    })
  }

  function handleChange2(event){
    
    setUser2(prevFormData=>{
      return{
        ...prevFormData,
        [event.target.name]:event.target.value
      }
    })
  }

 async function createUser(event){
  event.preventDefault();

  console.log("Creating user:", user);

  if(!user.name || !user.age){
    alert("Enter name and age");
    return;
  }

  const { data, error } = await supabase
    .from('users')
    .insert([{ name: user.name, age: Number(user.age) }])
    .select();   // 👈 ADD THIS

  if(error){
    console.log("Insert failed:", error);
    alert(error.message);
  } else {
    console.log("Insert successful:", data);
    fetchUsers();
    setUser({ name:'', age:'' });
  }
}

  async function deleteUser(userId){

    const { data, error } = await supabase
      .from('users')
      .delete()
      .eq('id', userId)

    fetchUsers()
    
    
    if (error){
      console.log(error)
    }

    if (data){
      console.log(data)
    }




  }

   function displayUser(userId){

    users.map((user)=>{

        if(user.id==userId){
          setUser2({ id:user.id,name:user.name,age:user.age})
        }
      



    })

   }


   async function updateUser(userId){

  const { error } = await supabase
    .from('users')
    .update({ 
      name: user2.name, 
      age: Number(user2.age) 
    })
    .eq('id', userId)

  if(error){
    console.log(error)
    return
  }

  await fetchUsers()

  // ✅ CLEAR THE FORM
  setUser2({
    id: '',
    name: '',
    age: ''
  })
}
   if (!session) 
  {
    return <Login />;
  }

  return (
    <div className="container">
      <div className="top-bar">
  <button 
    className="logout-btn"
    onClick={() => supabase.auth.signOut()}
  >
    Logout
  </button>
</div>

      {/* FORM 1 */}
<form onSubmit={createUser}>
  <input 
    type="text"
    placeholder="Name"
    name="name"
    value={user.name}          
    onChange={handleChange}
  />
  <input 
    type="number"
    placeholder="Age"
    name="age"
    value={user.age}         
    onChange={handleChange}
  />
        <button type='submit' className="btn create-btn">
       Create
      </button>

      </form>




      {/* FORM 2 */}
      <form onSubmit={(e)=>{
        e.preventDefault()
        updateUser(user2.id)
      }}>
        <input 
  type="text"
  placeholder="Name"
  name="name"
  value={user2.name}
  onChange={handleChange2}
/>

<input 
  type="number"
  placeholder="Age"
  name="age"
  value={user2.age || ''}
  onChange={handleChange2}
/>
       <button type='submit' className="btn save-btn">
  Save Changes
</button>

      </form>



      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Age</th>
            <th>Actions</th>

          </tr>
        </thead>

        <tbody>
          {users.map((user)=>
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.age}</td>
              <td>
                <button className="btn delete-btn"
                   onClick={()=>{deleteUser(user.id)}}>Delete</button>
                <button className="btn edit-btn" 
                onClick={()=>{displayUser(user.id)}}>Edit</button>
              
              </td>

            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default App