// Take an array and remove every second element from the array. Always keep the first element
// and start removing with the next element.
//
//     Example:
// ["Keep", "Remove", "Keep", "Remove", "Keep", ...] --> ["Keep", "Keep", "Keep", ...]
//
// None of the arrays will be empty, so you don't have to worry about that!


// Возьмите массив и удалите из него каждый второй элемент. Первый элемент всегда оставляйте,
// а удаление начинайте со следующего за ним элемента.
//
//     Пример:
// ["Keep", "Remove", "Keep", "Remove", "Keep", ...] --> ["Keep", "Keep", "Keep", ...]
//
// Массивы не будут пустыми, так что об этом можно не беспокоиться!


function removeEveryOther(arr){
    //your code here
    return arr.filter((_, i) => i % 2 === 0 )
}

console.log(removeEveryOther(['Hello', 'Goodbye', 'Hello Again']))
console.log(removeEveryOther([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]))
console.log(removeEveryOther([1, 2]))
console.log(removeEveryOther(['Goodbye']))