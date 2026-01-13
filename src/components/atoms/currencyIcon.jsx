import React, { useEffect, useState } from 'react'
import icons from 'currency-icons'

function CurrencyIcon({ currency }) {//$currency error send msg (?)

  const [symbol, setSymbol] = useState(icons[currency]?.symbol);
  
  useEffect(() => {
    let symbol = icons[currency]?.symbol;
    if (symbol) {
      setSymbol(symbol);
    } else {
      setSymbol(currency);
    }
  }, [currency]);

  return (
    <b>{ symbol }</b>
  )
}

export default CurrencyIcon