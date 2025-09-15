import { useState,useEffect } from "react";

export function useMovies(query){
    const [movies, setMovies] = useState([]);
    const [isLoading,setIsLoading] = useState(false);
    const [error,setError] = useState("");
  const KEY ="6dbc891";
    useEffect(function(){  
     
    // callback?.();
    const controller = new AbortController();
 
  async function fetchMovies() { 
   try {
    setIsLoading(true);
    setError('')
    const res = await fetch (`http://www.omdbapi.com/?apikey=${KEY}&s=${query}`,{signal:controller.signal});

   if(!res.ok) throw new Error("Somthing went wrong fetching error")

    const data = await res.json();
    if(data.Response === 'False') throw new Error("movies not Found")

    setMovies(data.Search);
    setError("");
    } 
    catch(err){
     console.error(err.message)

     if(err.name !== "AbortError"){
       setError(err.message)
     }

    } finally{
     setIsLoading(false);
    }

    if(query.length < 2)
      setMovies([]);
      setError('');

}

//  handleCloseMovies();
 fetchMovies(); 
  
 return function(){
  controller.abort();
 }
  
}, [query]);
return {movies,isLoading,error}
}  