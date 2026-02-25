const who = {
  am : {
    i : 'Angga Vb'
  }
}
console.log(who.am.i)

const hello = {
  world : "Hello World"
}
console.log(hello.world)

const obj = {
  str: [
    null,
    [ // 1
      null,
      null,
      [ // 2
        null,
        null,
        null,
        { // 3
          koda: [
            {
              tech: {
                "academy": "Koda Tech Academy"
              }
            }
          ]
        }
      ]
    ]
  ]
}
console.log(obj.str[1][2][3].koda[0].tech["academy"])

const my = [
  {
    very: {
      "best": [
        null,
        {
          sport: {
            is: "Football"
          }
        }
      ]
    }
  }
]
console.log(my[0].very["best"][1].sport.is)