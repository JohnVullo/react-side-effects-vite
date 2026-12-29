//Component that takes fetchJoke function as prop

const FetchButton = ({ fetchJoke }) => {
  return (
    //When button is clicked, call fetchJoke function from App.jsx
    <button className="fetch-button" onClick={fetchJoke}>Get a New Joke</button>
  )
}

export default FetchButton
