import React, { useState,useEffect } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

function UpdateUser() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [age, setAge] = useState("")
  const navigate = useNavigate()
  const { id } = useParams()

  useEffect(() => {
    axios.get(
"http://localhost:3001/getUser/" + id
)
        .then(result => {
        setName(result.data.name)
        setEmail(result.data.email)
        setAge(result.data.age)
      })
      .catch(err => console.log(err))

 },[id])

  const Update = (e)=>{
    e.preventDefault()

    axios.put("http://localhost:3001/UpdateUser/"+id,
    {name,email,age})

    .then(result=>{
        console.log(result)
        navigate('/')
    })

    .catch(err=>{
        console.log(err)
    })
  }
  return (
    <div className='d-flex vh-100 bg-primary justify-content-center align-items-center'>
      <div className='w-50 bg-white rounded p-4'>
        <form onSubmit={Update}>
          <h2>UPDATE USER</h2>
          <div className='mb-2'>
            <label htmlFor=''>Name</label>
            <input type='text' placeholder='Enter your Name' className='form-control'
             value={name} onChange={(e)=>setName(e.target.value)}
             />
          </div>
          <div className='mb-2'>
            <label htmlFor=''>Email</label>
            <input type='email' placeholder='Enter your Email' className='form-control'
             value={email} onChange={(e)=>setEmail(e.target.value)}
              />
          </div>
          <div className='mb-2'>
            <label htmlFor=''>Age</label>
            <input type='text' placeholder='Enter your Age' className='form-control'
             value={age} onChange={(e)=>setAge(e.target.value)}
            />
          </div>
          <button className='btn btn-success mb-1'>Update</button>
        </form>
      </div>
    </div>
  )
}

export default UpdateUser
