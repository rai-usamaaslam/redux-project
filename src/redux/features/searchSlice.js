import {createSlice} from '@reduxjs/toolkit'
const SearchSlice=createSlice({
  name:'search',
  intialState:{
    query:'',
    activeTab:'photos',
    results:[],
    loading:false,
    error:null
  },
  reducers:{
    setQuery:(state,action)=>{
      state.query=action.payload
    },
    setActiveTab:(state,action)=>{
      state.activeTab=action.payload
    },
    setResults:(state,action)=>{
      state.results=action.payload
    },
    setLoading:(state,action)=>{
      state.loading=action.payload
    },
    setError:(state,action)=>{
      state.error=action.payload
    },
  }
});

export const {setQuery,setActiveTab,setResults,setLoading,setError}=SearchSlice.actions;
export default SearchSlice.reducer;