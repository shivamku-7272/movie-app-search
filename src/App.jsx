import "./App.css"
import {useState} from "react"
function App(){
  const [search,setSearch]=useState("");
  const [result,setResult]=useState(null);
  const [error,setError]=useState("");
  const [loading,setLoading]=useState(false);
  async function searchMovie(e){
    e.preventDefault();
  let apikey="d22f2c15";
  let url=`https://www.omdbapi.com/?apikey=${apikey}&s=${encodeURIComponent(search)}`;
  try{
    setLoading(true);
    const res=await fetch(url);
    if(!res.ok) throw new Error("Movie Not Found")
      const data=await res.json();
    setResult(data);

  }catch(err){
    setError(err.message)

  }finally{
    setLoading(false);
  }
}
  return(
    <>
    <div className="container">
    <h1>Movie Search App</h1>
    <form onSubmit={searchMovie}>
    <input type="search" value={search} onChange={(e)=>setSearch(e.target.value)}/>
    <button>Search</button>
    </form>
    {error&&<span>{Error}</span>}
    {loading&&<span>Loading....</span>}
    <div className="movie-List">
      {result&&( result.Error ? <h1>{result.Error}</h1> :
        result.Search.map((val)=>(
          <div className="movie">
            <img src={val.Poster} alt="image" />
            <h2>{val.Title}</h2>
          </div>
        ))
      )}
    </div>
    
    </div>
    </>
  )
}
export default App

//git:version control system used to track changes in sourse code
//github: is a cloud based platform where we stire manage and share git repository

//GIT COMMAND

// git virsion
// git init : tack folder
// git status

// git config --global user.email ""
// git config --global user.name ""
// git add .
// git commit -m "first commit"
//
//
//
//
