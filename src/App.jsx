import React from 'react'
import Dice from './Dice.jsx'
import Confett from './Confetti.jsx'
import { nanoid } from 'nanoid'

function newDice(){
  const Dice =[]
  for(let i=0;i<10;i++){
    const num = Math.ceil(Math.random() * 6)
    Dice.push({value : num, isHeld : false, id : nanoid()})
  }
  return Dice
}

function App() {
  const [dice, setDice] = React.useState(() => newDice())
  const [won, setWon] = React.useState(false)

  React.useEffect(() => {
    if(dice.every(die => die.isHeld) && 
    dice.every(die => die.value === dice[0].value)
  ){
    console.log("you won :)")
    setWon(true)
    }
  },[dice])
    

  function rollDice(){
    setDice(oldDice => oldDice.map(dieItem => {
      return dieItem.isHeld === false ? {
          ...dieItem,
          value : Math.ceil(Math.random() * 6)
      } : dieItem 
    }))
  }

  //hold the dice
  function holdDice(id){
    setDice(prevDice => prevDice.map(dieItem => {
      return dieItem.id === id ? {...dieItem, isHeld: !dieItem.isHeld} : dieItem
    }))
  }
  const dieElements = dice.map((num)=>{
    return(
      <Dice key={num.id} value={num.value} isHeld={num.isHeld} holdDice={() =>holdDice(num.id)}/>
    )})
  function newGame(){
    setDice(newDice());
    setWon(false)
  }

  return (
  <main className='main'>
    {won && <Confett />}
    <h1 className='title'>Tenzies</h1>
    <p className='instructions'>Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
    <div className='dice-container'>
    {dieElements}
    </div>
    <button className='re-roll' onClick={!won ? rollDice : newGame}>
      {won ? "Next Game" : "Roll"}
      </button>
  </main>
  )
}

export default App
