import { useState } from 'react'
const Button = ({ handleClick, text }) => {
  return <button onClick={handleClick}>{text}</button>
}
const Message = () => {
  return <h1>give feedback</h1>
}
const Statistique = ({ good, neutral, bad, all, average, positive }) => {
  return (
    <div>
      <p>good={good}</p>
      <p>neutral={neutral}</p>
      <p>bad={bad}</p>
      <p>all={all}</p>
      <p>average={average}</p>
      <p>positive={positive}</p>
    </div>
  )
}
const App = () => {
  // enregistrer les clics de chaque bouton dans un \'etat diff\'erent

  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setbad] = useState(0)
  const all = good + bad + neutral
  const average = (good - bad) / all
  const positive = good / bad
  return (
    <div>
      <Message />
      <Button handleClick={() => setGood(good + 1)} text='good' />
      <Button handleClick={() => setNeutral(good + 1)} text='neutral' />
      <Button handleClick={() => setbad(good + 1)} text='bad' />
      <p>good={good}</p>
      <p>neutral = {neutral}</p>
      <p>bad ={bad}</p>
      <h1>Statistique</h1>
      <Statistique
        good={good}
        neutral={neutral}
        bad={bad}
        all={all}
        average={average}
        positive={positive}
      />
    </div>
  )
}
export default App
