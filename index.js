{
  let code1 = 7 + 3;

  let code2 = 250 / 5 - 10;

  let code3 = 79 % 40;

  let message = "The vault has been secured. The combination is:";

  let CodeA = code1 + "-" + code2 + "-" + code3;

  let CodeB = `${code1}-${code2}-${code3}`;

  console.log(message, CodeA, CodeB);
}
