import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { deleteUser, fetchUsers } from '../redux/UserSlice'

const Home = () => {
  //my-3 margin verticale de 3
      const {list : users, status, error} = useSelector((state) => state.users)
      const dispatch = useDispatch() //pour envoyer une action vers le store
      useEffect(() => {
       if(status ==="idle")
       dispatch(fetchUsers())//defuser l'action fetchUsers pour recuperer les utilisateurs de l'api 
      }, [status])
  return (
    <div className='container'>
      <h2>crud upp avec redux toolkit</h2>
      <Link to='/add' className='btn btn-success my-3'>Ajouter </Link>
      <h3>Liste des utilisateurs</h3>
      <table className='table'>
        <thead>
          <tr>
            <th>id</th>
            <th>nom</th>
            <th>email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
            <td>{user.id}</td>
            <td>{user.name}</td>
            <td>{user.email}</td>
           
            <td>
              <Link to={`/edit/${user.id}`} className='btn btn-primary btn-sm'>modifer</Link>
              <button className='btn btn-danger btn-sm' onClick= {() => dispatch(deleteUser(user.id))}>supprimer</button>
            </td>

          </tr>
        
        ))}
      
        </tbody>
      </table>
    </div>
  )
}

export default Home

