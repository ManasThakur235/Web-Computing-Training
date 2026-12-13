let f_name = "Manas"

f_name.length

f_name

f_name.at(3)

f_name.toUpperCase()
f_name.toLowerCase()

let city = "  Mumbai  "
city.trim()

city.slice(3, 6)
city.slice(-6)
f_name.endsWith("s")

f_name.endsWith("S")

 f_name.startsWith("M")
true
> f_name.startsWith("m")
false
> f_name.startsWith("a")
false

let subject = "java"
subject.replace("java","Type")


 let ciities = ["Mumbai","Pune","Nashik","Nagpur",10]
undefined
> console.log(ciities)
[ 'Mumbai', 'Pune', 'Nashik', 'Nagpur', 10 ]
undefined
> console.log(ciities[1])
Pune
undefined
> console.log(ciities[3])
Nagpur
undefined
> ciities.length
5
> ciities[ciities.length-1]
10

ciities[2] = "NaviMumbai"
'NaviMumbai'
> ciities
[ 'Mumbai', 'Pune', 'NaviMumbai', 'Nagpur', 10 ]

 ciities.push("Pen")
6
> ciities
[ 'Mumbai', 'Pune', 'NaviMumbai', 'Nagpur', 10, 'Pen' ]
> ciities.pop()
'Pen'
> ciities
[ 'Mumbai', 'Pune', 'NaviMumbai', 'Nagpur', 10 ]

ciities.indexOf("NaviMumbai")
2

let fruits = ["Apple","Mango","Graphes"]
undefined
> fruits
[ 'Apple', 'Mango', 'Graphes' ]
> ciities.concat(fruits)
[
  'Mumbai',     'Pune',
  'NaviMumbai', 'Nagpur',
  10,           'Apple',
  'Mango',      'Graphes'
]

 let name="Mans"
undefined
> function greet(){
   console.log("Hello" +name)}
undefined
> greet()
HelloMans
undefined
> function greet(){
   console.log("Hello " +name)}
undefined
> greet()
Hello Mans

