export function convertCurrency(convertRate, amount) {//$convertRate or amount error send msg NAN
  if (!amount || !convertRate) return null;
  const value = parseFloat(amount * convertRate).toFixed(2);
  const valueArr = value.split(".");
  if (valueArr[1] === "00") { 
    return valueArr[0];
  }else {
    return value;
  }
}