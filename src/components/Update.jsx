import React, { useState } from 'react'

const Update = () => {
  const [Uname, setname] = useState("")
  const [Uemail, setemail] = useState("")
  return (
      <div className='d-flex w-100 vh-100 justify-content-center align-items-center'>
      <div className='w-100 border bg-secondary p-5'>
        <h3>modifier un utilisateur</h3>
        <form>
          <div>
            <label htmlFor='name'>Nom</label>
            <input 
            type='text' 
            name='name'
            value={Uname}
            placeholder='Entrer le nom' 
            className='form-control' required
            onChange={(e)=>setname(e.target.value)}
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
            onChange={(e)=>setemail(e.target.value)}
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
