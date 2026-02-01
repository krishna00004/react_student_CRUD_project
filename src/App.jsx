  import { useState } from "react";
  import "remixicon/fonts/remixicon.css";
  import "./App.css";
  function App() {
    const[editStudents, setEditStudents] = useState(null)
    const [value, setValue] = useState(-450);
    const[students,setStudents] = useState([])
    const [form, setForm] = useState({
      fullName:'',
      email: '',
      dob: ''
    });
    
    const handleInput = (e) => {
      const input = e.target;
      const value = input.value;
      const key = input.name;
      setForm({
        ...form,
        [key]: value
      });
    };
    const resetFormAndClose = () => {
      setForm({ fullName: '', email: '', dob: '' });
      setEditStudents(null);
      setValue(-450);// setValue(-450) // drower ko automatically hide
    //  karna...
    };
    const submitData = (e)=>{
      e.preventDefault()
      setStudents([
        ...students,
           form
      ])
      resetFormAndClose();
  }
    const deleteStudent = (index)=>
    {
      const backup = [...students] // remember after deleting the array data should copy the array in a variable...
      backup.splice(index,1)
      setStudents(backup);
    }
    const editStudent = (index)=>{
      setValue(0)
      setForm(students[index])
      setEditStudents(index) 
    }
    const saveStudent = (e)=>{
      e.preventDefault()
      // same for delete...
      const backup = [...students]
      backup[editStudents] = form
      setStudents(
           backup
      )
      resetFormAndClose(); 
    }
    const closeDrower = ()=>{
      setValue(-450);
      resetFormAndClose();
    }
    return (
      <div
        style={{
          background: "gray",
          minHeight: "100vh",
        }}
      >
        <div
          style={{
            width: "70%",
            background: "white",
            margin: "32px auto",
            padding: 32,
          }}
        >
          <h1
            style={{
              margin: 0,
              padding: 0,
              textAlign: "center",
            }}
          >
            CRUD App
          </h1>
          <button
            onClick={() => setValue(0)}
            style={{
              background: "orange",
              fontSize: 16,
              border: "none",
              padding: "12px 15px",
              borderRadius: 5,
              marginBottom: 20,
            }}
          >
            <i className ="ri-user-add-line" style={{ marginRight: 5 }}></i>
            New Student
          </button>
          <table className="crud-css">
            <thead>
              <tr>
                <th>S.no.</th>
                <th>Student's Name</th>
                <th>Email</th>
                <th>DOB</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {
             students.map((items,index)=>(
              <tr key={index}>
                <td>{index+1}</td>
                <td>{items.fullName}</td>
                <td>{items.email}</td>
                <td>{items.dob}</td>
                <td>
                  <div>
                    <button                     //index
                      onClick={()=>editStudent(index)}
                    //onClick={()=>editStudent(index)}
                      // arrow func ka use tab kiya jata hai jo func me kuchh send karna ho jaise - items otherwise use only {editStudent}
                      style={{
                        border: "none",
                        width: 32,
                        height: 32,
                        background: "#07c65d",
                        color: "white",
                        fontSize: 18,
                        borderRadius: 5,
                        margin: 12,
                      }}
                    >
                      <i className="ri-file-edit-line"></i>
                    </button>
                    <button
                       onClick={()=>deleteStudent(index)}
                      style={{
                        border: "none",
                        width: 32,
                        height: 32,
                        background: "#eb1212ff",
                        color: "white",
                        fontSize: 18,
                        borderRadius: 5,
                      }}
                    >
                      <i className="ri-delete-bin-line"></i>
                    </button>
                  </div>
                </td>
              </tr>
             ))
            }
            </tbody>
          </table>
        </div>
        <aside
          style={{
            position: "fixed",
            top: 0,
            right: value,
            width: 400,
            background: "white",
            height: "100%",
            boxShadow: "0 0 10px rgba(0,0,0,0.2)",
            padding: 32,
            boxSizing: "border-box",
            transition: "0.6s",
          }}
        >
          <button
            // onClick={() => setValue(-450)}
            onClick={closeDrower}
            style={{
              background: "transparent",
              border: "none",
              fontSize: 25,
              color: "red",
              position: "absolute",
              top: 20,
              right: 20,
            }}
          >
            <i className="ri-close-circle-line"></i>
          </button>
          <h1>Edit Student Details</h1>
        {/* {form}-> object is not printed by jsx expression{} only print string */}
           {/* {JSON.stringify(form)} */}
          <form
          onSubmit={editStudents===null?submitData:saveStudent}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            <input
             value={form.fullName}
              onChange={handleInput}
              required
              name="fullName" // name attribute
              type="text"
              placeholder="Enter your name"
              style={{
                border: "1px solid #ccc",
                padding: 12,
                borderRadius: 5,
              }}
            />
            <input
              value={form.email}
              onChange={handleInput}
              required
              name="email"
              type="text"
              placeholder="Enter your email"
              style={{
                border: "1px solid #ccc",
                padding: 12,
                borderRadius: 5,
              }}
            />
            <input
              value={form.dob}
              onChange={handleInput}
              required
              name="dob"
              type="date"
              placeholder="Enter your dob"
              style={{
                border: "1px solid #ccc",
                padding: 12,
                borderRadius: 5,
              }}
            />
            {
            editStudents===null?
            <button
              style={{
                background: "#5c8fffff",
                color: "white",
                border: "1px solid",
                padding: 12,
                borderRadius: 5,
              }}
            >
              Submit
            </button>
            :
            <button
              style={{
                background: "#22b943ff",
                color: "white",
                border: "1px solid",
                padding: 12,
                borderRadius: 5,
              }}
            >
              Save
            </button>
          }  
          </form>
        </aside>
      </div>
    );
  }
  export default App;
