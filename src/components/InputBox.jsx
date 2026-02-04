function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "usd",
  amountDisable = false,
}) {
  return (
    <div className="w-full bg-white/80 p-3 rounded-lg flex flex-col sm:flex-row gap-3">
      
      <div className="w-full sm:w-1/2">
        <label className="text-sm text-gray-700 mb-1 block">
          {label}
        </label>
        <input
          type="number"
          value={amount}
          disabled={amountDisable}
          onChange={(e) =>
            onAmountChange && onAmountChange(Number(e.target.value))
          }
          className={`
            w-full px-2 py-2 rounded-md
            outline-none bg-white text-black
            appearance-none
            ${amountDisable ? "bg-gray-100 cursor-not-allowed" : ""}
          `}
        />
      </div>

      <div className="w-full sm:w-1/2">
        <label className="text-sm text-gray-700 mb-1 block">
          Currency
        </label>
        <select
          value={selectCurrency}
          onChange={(e) =>
            onCurrencyChange && onCurrencyChange(e.target.value)
          }
          className="w-full px-2 py-2 rounded-md bg-gray-100 text-black outline-none"
        >
          {currencyOptions.map((currency) => (
            <option key={currency} value={currency}>
              {currency.toUpperCase()}
            </option>
          ))}
        </select>
      </div>

    </div>
  )
}

export default InputBox

