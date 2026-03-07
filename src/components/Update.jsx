import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { editUser } from '../redux/UserSlice'

const Update = () => {
  const { id } = useParams()//recuperer l'id de l'utilisateur a modifier a partir de l'url
  const {list : users, status, error} = useSelector((state) => state.users)
  const existingUser = users.find((user) => user.id === id)//trouver l'utilisateur a modifier a partir de l'id recuperer de l'url  
  
  const [Uname, setUname] = useState("")
  const [Uemail, setUemail] = useState("")
  const dispatch = useDispatch()
  const navigate = useNavigate()
  useEffect(() => {
    if (existingUser) {
      setUname(existingUser.name)
      setUemail(existingUser.email)
    }
  }, [existingUser])
  const handleUpdate = (e) => {
    e.preventDefault()
    //dispatch l'action de modification de l'utilisateur vers le store
    dispatch(editUser({id, name:Uname,email:Uemail}))
   navigate("/")//rediriger vers la page d'accueil apres la modification de l'utilisateur
  }

  return (
      <div className='d-flex w-100 vh-100 justify-content-center align-items-center'>
      <div className='w-100 border bg-secondary p-5'>
        <h3>modifier un utilisateur</h3>
        <form onSubmit={handleUpdate}>
          <div>
            <label htmlFor='name'>Nom</label>
            <input 
            type='text' 
            name='name'
            value={Uname} 
            placeholder='Entrer le nom' 
            className='form-control' required
            onChange={(e)=>setUname(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor='email'>email</label>
            <input 
            type='text' 
            name='email'
            value={Uemail}
            placeholder='Entrer email' 
            className='form-control' required
            onChange={(e)=>setUemail(e.target.value)}
            />
          </div>
          <br/>
          <button className='btn btn-info'>modifer</button>
        </form>
    </div>
    
      
    </div>
    
  )
}

export default Update
