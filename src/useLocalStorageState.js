import { useState,useEffect } from "react";

export function useLocalStorageState(intialState,key){

 const [value,setValue] = useState(function (){
 const storedvalue = localStorage.getItem(key)
 return storedvalue ? JSON.parse(storedvalue) : intialState; 
  });   

  useEffect(function (){
     localStorage.setItem(key,JSON.stringify(value))
    },
    [value,key]
  );

  return [value,setValue] 

}