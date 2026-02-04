import { useState } from 'react'
import { InputBox } from './components'
import useCurrencyInfo from './hooks/useCurrencyInfo'
import './App.css'

function App() {
  const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState("usd")
  const [to, setTo] = useState("inr")
  const [convertedAmount, setConvertedAmount] = useState(0)

  const currencyInfo = useCurrencyInfo(from)
  const currencyOptions = Object.keys(currencyInfo)

  const swap = () => {
    setFrom(to)
    setTo(from)
    setConvertedAmount(amount)
    setAmount(convertedAmount)
  }

  const convert = () => {
    if (!currencyInfo[to]) return
    setConvertedAmount(amount * currencyInfo[to])
  }

  return (
    <div
      className="w-full min-h-screen flex justify-center items-center bg-cover px-4"
      style={{
        backgroundImage:
          "url('https://images.pexels.com/photos/11502885/pexels-photo-11502885.jpeg')",
      }}
    >
      <div
        className="
          w-full
          max-w-sm
          sm:max-w-md
          md:max-w-lg
          lg:max-w-xl
          xl:max-w-2xl
          border
          rounded-xl
          p-6
          backdrop-blur-sm
          bg-white/30
        "
      >
        <form
          onSubmit={(e) => {
            e.preventDefault()
            convert()
          }}
        >
          <InputBox
            label="From"
            amount={amount}
            currencyOptions={currencyOptions}
            onAmountChange={setAmount}
            onCurrencyChange={setFrom}
            selectCurrency={from}
          />

          <div className="relative w-full h-0.5 my-4">
            <button
              type="button"
              onClick={swap}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 
              border-2 border-white rounded-md text-white px-3 py-1"
              style={{ backgroundColor: '#2563eb' }}
            >
              swap
            </button>
          </div>

          <InputBox
            label="To"
            amount={convertedAmount}
            currencyOptions={currencyOptions}
            onCurrencyChange={setTo}
            selectCurrency={to}
            amountDisable
          />

          <button
            type="submit"
            className="w-full text-white px-4 py-3 rounded-lg mt-4
                       text-sm sm:text-base md:text-lg"
            style={{ backgroundColor: '#2563eb' }}
          >
            Convert {from.toUpperCase()} to {to.toUpperCase()}
          </button>
        </form>
      </div>
    </div>
  )
}

export default App