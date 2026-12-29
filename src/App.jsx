//Imports useState and useEffect hooks
import { useState, useEffect } from 'react'

//Imports JokeDisplay component
import JokeDisplay from './components/JokeDisplay'

//Imports FetchButton component
import FetchButton from './components/FetchButton'

function App() {

  //Creates state variable joke set to empty
  const [joke, setJoke] = useState("")

  //Creates state variable loading set to false
  const [loading, setLoading] = useState(false)

  //Function that fetches joke from API when called
  function fetchJoke() {
    //Sets loading state to ttrue
    setLoading(true)

    //Fetches joke from API
    fetch("https://v2.jokeapi.dev/joke/Programming?type=single")
    .then(response => response.json())
    .then(data => {
      //Sets joke variable to data.joke
      setJoke(data.joke)

      //Sets loading variable to false
      setLoading(false)
    })
    .catch(error => { 
      //If there's an error, console log
      console.error("Error fetching joke.", error)
      
      //Sets loading variable to false
      setLoading(false)}
    )
  }

  //When mounted, calls fetchJoke function once
  useEffect(() => fetchJoke(), [])

  return (
    <div className="app">
      <h1>Programming Jokes</h1>
      
      {/* Sends joke and loading variables to JokeDisplay component */}
      <JokeDisplay joke={joke} loading={loading}/>

      {/* Sends fetchJoke function to FetchButton component */}
      <FetchButton fetchJoke={fetchJoke}/>
    </div>
  )
}

export default App
