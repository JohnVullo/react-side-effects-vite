//JokeDisplay component that takes joke and loading variables as props

const JokeDisplay = ({ joke, loading }) => {
  return (
    <div className="joke-container">
      {/* If loading is true, show loading text, else display joke */}
      {loading ? <p>Loading...</p> : <p>{joke}</p>}
    </div>
  )
}

export default JokeDisplay
