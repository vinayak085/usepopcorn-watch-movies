import { useEffect, useRef, useState } from "react";
import StarRating from './StarRating';
import { useMovies } from "./useMovies";
import { useLocalStorageState } from "./useLocalStorageState";
import { useKey } from "./useKey";

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//! We have to reuse 2 things in react UI and Logic 
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  const KEY ="6dbc891";
export default function App() {


  const [query, setQuery] = useState("");
  const [selectedId,setSelectedID] = useState(null);
  const {movies,isLoading,error}= useMovies(query);

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//* Created the custom Hooks
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  const [watched,setWatched] = useLocalStorageState([],"watched");
  
  // const [watched, setWatched] = useState([]);
  // const [watched,setWatched] = useState(function (){
  //   const storedvalue = localStorage.getItem('watched')
  //   return JSON.parse(storedvalue);
  // })

  function handleSelection(id){
    setSelectedID((selectedId) => id === selectedId ? null : id )
  }

  function handleCloseMovies(){
    setSelectedID(null);
  }

  function handleAddWatchedMovie(movie){ 
   setWatched((watched)=> [...watched,movie])

  //  localStorage.setItem("watched",JSON.stringify([...watched,movie ]))
  }

  function handledelete(id){
    setWatched((watched)=>watched.filter((movie)=> movie.imdbID !== id))
  }

   
  return (
    <>
      <NavBar>
      <Search query={query} setQuery={setQuery}/>
      <NumResult movies={movies}/>
      </NavBar>
      <Main movies={movies}>
        <Box>
        {/* {isLoading ? <Loader/> : <MoviesList movies={movies} />} */}
        {isLoading && <Loader/>}
        {!isLoading && !error && <MoviesList movies={movies} onSelectedId={handleSelection}/>}
        {error && <ErrorMessage message={error}/>}
        </Box>
        
        <Box>
           {
            selectedId ? 
            <MovieDetails 
            selectedId={selectedId} 
            onCloseMovies={handleCloseMovies}
            onAddwatchedMovie={handleAddWatchedMovie}
            watched={watched}/>:
            <>
            <WatchedSummary watched={watched}/>
            <WatchedMovieList watched={watched}
            onDeleteWatched={handledelete}/>
            </>
}
        </Box>
      </Main>   
    </>
  );
}



function ErrorMessage({message}){
  return <p className="error"><span>⛔</span>{message}</p>
}

function Loader(){
  return <p className="loader">Loading....</p>
}

const average = (arr) =>
  arr.reduce((acc, cur, i, arr) => acc + cur / arr.length, 0);

function NavBar({children}){
  
  return(
  <nav className="nav-bar">
      <Logo/>
      {children}
      </nav>
  )
}

function Logo(){
  return (
  <div className="logo">
          <span role="img">🍿</span>
          <h1>usePopcorn</h1>
        </div>
  )
}

function Search({query, setQuery}){

const inputEl = useRef (null);

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//* Using an custom hooks of useKey in which all the thing are mention
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

useKey("Enter",function (){
 if(document.activeElement === inputEl.current) return;
 inputEl.current.focus();
 setQuery('');
})

//  useEffect(function(){
//   function callback(e){

//    if(document.activeElement === inputEl.current) return;

//     if(e.code === 'Enter'){
//       inputEl.current.focus();
//       setQuery('');
//     }
//   }

//   document.addEventListener('keydown',callback);
//   return ()=> document.addEventListener('keydown',callback)

//  },[setQuery])

  return(
   <input
          className="search"
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          ref={inputEl}
        />
  )
}

function NumResult({movies}){

  return  <p className="num-results">
          Found <strong>{movies.length}</strong> results
        </p>
}


function Main({children}){


  return(
    <main className="main">
        {children}
      </main>
  )
}

function Box({children}){

 const [isOpen, setIsOpen] = useState(true);


  return (
     <div className="box">
          <button
            className="btn-toggle"
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? "–" : "+"}
          </button>
          {isOpen && (
            children
          )}
        </div>
  )
}

function MoviesList({movies,onSelectedId}){
  
   

  return (
    <ul className="list list-movies">
              {movies?.map((movie) => (
               <Movie movie={movie} onSelectedId={onSelectedId} key={movie.imdbID}/>
              ))}
            </ul>
  )
}

function Movie({movie,onSelectedId}){
  return(
     <li onClick={()=>onSelectedId(movie.imdbID)}>
      <img src={movie.Poster} alt={`${movie.Title} poster`} />
      <h3>{movie.Title}</h3>
      <div>
        <p>
          <span>🗓</span>
          <span>{movie.Year}</span>
        </p>
      </div>
    </li>
  )
}

// function WatchedBox(){

//   const [watched, setWatched] = useState(tempWatchedData);
//   const [isOpen2, setIsOpen2] = useState(true);

 

//   return (
//     <div className="box">
//           <button
//             className="btn-toggle"
//             onClick={() => setIsOpen2((open) => !open)}
//           >
//             {isOpen2 ? "–" : "+"}
//           </button>
//           {isOpen2 && (
//             <>
//               <WatchedSummary watched={watched}/>
//               <WatchedMovieList watched={watched}/>
              
//             </>
//           )}
//         </div>
//   )
// }

function MovieDetails({selectedId,onCloseMovies,onAddwatchedMovie, watched }){

  const [movie,setMovie] = useState({}) 
  const [isLoading,setIsLoading] = useState(false);
  const [userRating,setUserRating] = useState("")

  const countRef = useRef(0)

  useEffect(function(){
    if(userRating) countRef.current++;
  },[userRating])

 const isWatched = watched.map((movie)=> movie.imdbID).includes(selectedId) 
 const userWatchedRating = watched.find((movie)=> movie.imdbID === selectedId)?.userRating;

  const  {
    Title:title,
    Year:year,
    Poster:poster,
    Runtime:runtime,
    imdbRating,
    Plot:plot,
    Released:released,
    Actors:actors,
    Director:director,
    Genre:genre
  } = movie;

  // if(imdbRating > 8 ) [isTop,setIsTop] = useState(true);
  // if(imdbRating > 8)  return <p> it is showuing</p>

//   const [isTop,setIsTop] = useState (imdbRating > 8)
//   console.log(isTop);
 
// useEffect(
//   function () {
//    setIsTop(imdbRating > 8)
//   },[imdbRating]
// )

 

const isTop = imdbRating > 8;
console.log(isTop);
  
//  const [avgRating,setAvgRating] = useState (0);

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//*Reusing the movie const in this
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

   function handleAdd(){
    const newWatchedMovie= {
      imdbID:selectedId,
      title,
      year,
      poster,
      imdbRating:Number(imdbRating),
      runtime:Number(runtime.split(" ").at(0)),
      userRating,
      counterRatingdecision:countRef.current,
    };

    onAddwatchedMovie(newWatchedMovie)
    onCloseMovies();

    // setAvgRating(Number(imdbRating))
    // setAvgRating((avgRating) => (avgRating + userRating)/2);
    
  }
    
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  //*We have created the Escape button to go back on the same page 
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//* Creating an use key custom hooks 
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

useKey("Escape",onCloseMovies)


/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//*In this we are fetching the data by using api key and we are selecting the movie and their showing the selected Id
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  useEffect(function (){
    setIsLoading(true)
     async function getMoviedetails(){
       const res = await fetch (`http://www.omdbapi.com/?apikey=${KEY}&i=${selectedId}`);
       const data = await res.json()  
       setMovie(data);
       setIsLoading(false)
     }
     getMoviedetails();
  },[selectedId])

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//* In this we are showing movie "title" on the web title
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  useEffect(function (){
    if(!title) return ;
  document.title = `movie | ${title}`

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//*if nothing is selected then show usepopcorn
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  return function (){
    document.title = "usePopcorn"
    // console.log(`clean up effect for movie crack ${title}`)
  }

  },
  [title])

 

  return  (
 <div className="details">
  {isLoading ? <Loader />:
  <>
  <header>

  <button className="btn-back" onClick={onCloseMovies}>
    &larr;
    </button>
    <img src={poster} alt={`Poster of the ${movie} movie`}/>
   <div className="details-overview">
   <h2>{title}</h2>
   <p>{released}&bull;{runtime}</p>
      <p>{genre}</p>
      <p><span>⭐</span>{imdbRating} IMDB rating</p>
  
   </div>
  </header>
   {/* <p>{avgRating}</p> */}
  <section>
    <div className='rating'>
    {!isWatched ? 
    <>
    <StarRating maxRating={10} size={24} onSetRating={setUserRating}/>   
    {
     userRating > 0 &&
    <button className="btn-add" onClick={handleAdd}>+ Add to list</button>  
    }</> : 
  <p>you rated this movie {userWatchedRating}<span>⭐</span></p>
  }
    </div>
 <p>
  <em>
    {plot}
    </em>
  </p>
  <p>Starring {actors}</p>
  <p>Directed By {director}</p>
  </section>
  </>
  }
    </div>
    )
}

function WatchedSummary({watched}){
  
   const avgImdbRating = average(watched.map((movie) => movie.imdbRating));
  const avgUserRating = average(watched.map((movie) => movie.userRating));
  const avgRuntime = average(watched.map((movie) => movie.runtime));

  return (
    <div className="summary">
                <h2>Movies you watched</h2>
                <div>
                  <p>
                    <span>#️⃣</span>
                    <span>{watched.length} movies</span>
                  </p>
                  <p>
                    <span>⭐️</span>
                    <span>{avgImdbRating.toFixed(2)}</span>
                  </p>
                  <p>
                    <span>🌟</span>
                    <span>{avgUserRating.toFixed(2)}</span>
                  </p>
                  <p>
                    <span>⏳</span>
                    <span>{avgRuntime.toFixed(2)} min</span>
                  </p>
                </div>
          </div>

  )
}

function WatchedMovieList({watched,onDeleteWatched}){
  return (
    <ul className="list">
                {watched.map((movie) => (
                  <WatchedMovie movie={movie} key={movie.imdbID} onDeleteWatched={onDeleteWatched}/>
                ))}
              </ul>
  )
}

function WatchedMovie({movie,onDeleteWatched}){
  return (
    <li>
                    <img src={movie.poster} alt={`${movie.title} poster`} />
                    <h3>{movie.title}</h3>
                    <div>
                      <p>
                        <span>⭐️</span>
                        <span>{movie.imdbRating}</span>
                      </p>
                      <p>
                        <span>🌟</span>
                        <span>{movie.userRating}</span>
                      </p>
                      <p>
                        <span>⏳</span>
                        <span>{movie.runtime} min</span>
                      </p>

                     <button className='btn-delete' onClick={()=> onDeleteWatched(movie.imdbID)}>x</button>    

                    </div>
                  </li>
  )
}