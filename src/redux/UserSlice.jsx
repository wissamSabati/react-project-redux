import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
const basUrl = "http://localhost:3001/users"
export const fetchUsers = createAsyncThunk("users/fetchUsers",  async () => {
    const response = await fetch(basUrl);
    const data = await response.json();
    return data
} )
   //async thunk pour gerer les actions asynchrones (laison avec d'autre api) 


export const addUsers = createAsyncThunk("users/addUsers",  async (user) => {
    const response = await fetch(basUrl,{method: "POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(user)});
    const data = await response.json();
    return data
} )

const UserSlice = createSlice({
    name:"users",
    initialState :{
        //liste des utilisateurs , gestion des erreurs et state initail selon le besoin de l'application on peut les appler comme on veut
        list:[],
        status :"idle",//etat initail ; idle : pas de requete en cours , loading : requete en cours , succeeded : requete reussie , failed : requete echouée
        error : null
    }, 
    reducers : {},
     //gerer les actions synchrones : actions qui s'executent instantanement simple et aussi on est on locale
        extraReducers :
            //gerer les actions asynchrones(appel d'une api) : on utilise createAsyncThunk  , et on les gere dans extrareducers
            (builder) => {
                builder
                .addCase(fetchUsers.pending,(state,action) => {
                    state.status = "loading"}
                )
                 .addCase(fetchUsers.fulfilled,(state,action) => {
                    state.status = "succeded"
                    state.list = action.payload//ramner le data de l'api(les utilisateurs)
                })
                .addCase(fetchUsers.rejected,(state,action) => {
                    state.status = "failed"
                    state.error = action.error.message
                })
                .addCase(addUsers.fulfilled,(state,action) => {
                    state.list.push(action.payload)
                })
            },
            
        
    }
);
export default UserSlice.reducer