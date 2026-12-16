// It's bonus time in the big city! The fatcats are rubbing their paws in anticipation...
// but who is going to make the most money?
//
// Build a function that takes in two arguments (salary, bonus). Salary will be an integer, and bonus a boolean.
//
//     If bonus is true, the salary should be multiplied by 10. If bonus is false,
//     the fatcat did not make enough money and must receive only his stated salary.
//
//     Return the total figure the individual will receive as a string prefixed with
//     £ (= "\u00A3", JS, Go, Java, Scala, and Julia), $ (C, C++, C#, Dart, Ruby, Clojure,
//     Elixir, PHP, Python, Haskell, and Lua) or ¥ (Rust).
//
// --------------------------------------------------------------------------------------
//
// В большом городе наступила пора бонусов! Толстосумы потирают лапы в предвкушении...
// но кто же получит больше всех?
//
// Напишите функцию, которая принимает два аргумента: зарплату (salary — целое число) и бонус (bonus — логическое значение).
//
// Если бонус равен true, зарплату следует умножить на 10. Если же бонус равен false,
// значит, «толстосум» заработал недостаточно, и он получит только свою обычную зарплату.
//
// Верните итоговую сумму, которую получит человек, в виде строки с префиксом:
// £ (для JS, Go, Java, Scala и Julia), $ (для C, C++, C#, Dart, Ruby, Clojure,
// Elixir, PHP, Python, Haskell и Lua) или ¥ (для Rust).

function bonusTime(salary, bonus) {
    return `£${bonus ? salary * 10 : salary}`
}

console.log(bonusTime(10000, true))
console.log(bonusTime(25000, true))
console.log(bonusTime(10000, false))
console.log(bonusTime(60000, false))
console.log(bonusTime(2, true))
console.log(bonusTime(78, false))
console.log(bonusTime(67890, true))