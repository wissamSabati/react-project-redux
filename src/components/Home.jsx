import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  //my-3 margin verticale de 3
      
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
          <tr>
            <td>1</td>
            <td>John</td>
            <td>john@example.com</td>
           
            <td>
              <Link to='/edit/1' className='btn btn-primary btn-sm'>modifer</Link>
              <button className='btn btn-danger btn-sm' onClick=''>supprimer</button>
            </td>

          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default Home

