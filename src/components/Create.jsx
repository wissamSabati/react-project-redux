import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addUsers } from '../redux/UserSlice'
import { useNavigate } from 'react-router-dom'

const Create = () => {
  const [Cname, setname] = useState("")
  const [Cemail, setemail] = useState("")
  const dispatch = useDispatch()//pour envoyer une action vers le store
  const navigate = useNavigate()//pour naviguer vers une autre page apres l'ajout de l'utilisateur  
  const handlesubmit = (e) => {
    e.preventDefault()//pour empecher le comportement par defaut du formulaire qui est de recharger la page
    //dispatch l'action d'ajout de l'utilisateur vers le store
    dispatch(addUsers({name:Cname,email:Cemail}))
    navigate("/")//rediriger vers la page d'accueil apres l'ajout de l'utilisateur
  }

  return (
    <div className='d-flex w-100 vh-100 justify-content-center align-items-center'>
      <div className='w-100 border bg-secondary p-5'>
        <h3>Ajouter un utilisateur</h3>
        <form onSubmit={handlesubmit}>
          <div>
            <label htmlFor='name'>Nom</label>
            <input 
            type='text' 
            name='name'
            value={Cname}
            placeholder='Entrer le nom' 
            className='form-control' required
            onChange={(e)=>setname(e.target.value)} //recuperer la valeur de l'input avec target et onchange pour dire y a un changement et on met la valeur de l'input dans le state Uname avec setname
            />
          </div>

          <div>
            <label htmlFor='email'>email</label>
            <input 
            type='text' 
            name='email'
            value={Cemail}
            placeholder='Entrer email' 
            className='form-control' required
            onChange={(e)=>setemail(e.target.value)}
            />
          </div>
          <br/>
          <button className='btn btn-info'>envoyer</button>
        </form>
    </div>
    
      
    </div>
  )
}

export default Create
//le react component create contient un formulaire d'ajout ,il permet de declencher une action 
// pour ajouter un utilisateur  (objet avec type d'action : add et playlod : information sup )  
//  elle sera envoyer vers le store avec dispatch et le reducer va recevoir l'action et va ajouter
//  l'utilisateur dans le state global  , ensuite envoi la maj à store qui va envoyer la maj à tous
//  les composants qui sont abonnés au store et qui vont se re-render pour afficher la maj (ex: home.jsx)
// on est entrain de gerer les utilisateur donc on va creer un slice des utilisateurs dans redux