//DARSDAGI MISOLLAR

//1-masala

// function findUniqueWords(text) {
//     let arr = text.split(" ")
//     let unique = []
//     for (let i = 0; i < arr.length; i++) {
//         let count = 0
//         for (let j = 0; j < arr.length; j++) {
//             if(arr[i] === arr[j]){
//                 count ++
//             }
//         }
//         if(count == 1){
//             unique.push(arr[i])
//         }
//     }
//     return unique.join(" ")
//     }

// console.log(findUniqueWords("apple banana apple orange banana orange grape cherry"));

//2-masala

// function findLongestWord(text) {
//     let arr = text.split(" ")
//     let result = arr.sort((a,b) => b.length - a.length)
//     return result[0]
// }
// console.log(findLongestWord("apple banana grapefruit kiwi"));

//3-masala

// function findCommonElements(arr1,arr2) {
//     let result = []
//     for (let i = 0; i < arr1.length; i++) {
//        if(arr2.includes(arr1[i])){
//         result.push(arr1[i])
//        }
//     }
//     return result
// }
// console.log(findCommonElements([1,2,3,4,5],[4,5,6,7,8]));

//4-masala

// function reverseNumbersInString(str) {
//   let digits = str.match(/\d/g);
//   if (!digits) return str;
//   digits.reverse();
//   let i = 0;
//   return str.replace(/\d/g, () => digits[i++]);
// }

// console.log(reverseNumbersInString("ab1cd2ef3gh"));

//5-masala

// function formatNumber(numbers) {
//     let bir = numbers.splice(0,3).join("")
//     let ikki = numbers.splice(0,3).join("")
//     let uch = numbers.splice(0).join("")
//     return ` (${bir}) - ${ikki} - ${uch}`
// }
// console.log(formatNumber([1,2,3,4,5,6,7,8,9,0]));
// console.log(formatNumber([5,1,9,5,5,5,4,4,6,8]));

//UYGA VAZIFALAR

//1-masala

// function elementSoni(array) {
//   let result = [];
//   for (let i = 0; i < array.length; i++) {
//     let count = 1;
//     for (let j = i + 1; j < array.length; j++) {
//       if (array[i] === array[j]) {
//         count++;
//         array[j] = null;
//       }
//     }
//     if (array[i] !== null) {
//       result.push({ element: array[i], count: count });
//     }
//   }
//   let max = result[0]
//   for (let k = 1; k < result.length; k++) {
//     if( max.count < result[k].count){
//       max = result[k]
//     }
//   }

//   return max;
// }
// console.log(elementSoni([3, 7, 3, 2, 3, 7, 7, 8, 7]));

//2-masala

// function countEvens(array) {
//     let result = []
//     for (const element of array) {
//         if(element % 2 !== 1){
//             result.push(element)
//         }
//     }
//     return result.length
// }
// console.log(countEvens([2,1,2,3,4]));

//3-masala

// function countOnlyOne(arr) {
//     let result = []
//     for (let i = 0; i < arr.length; i++) {
//        let count = 0
//        for (let j = 0; j < arr.length; j++) {
//         if(arr[i] === arr[j]){
//             count++
//         }
//     }
//     if(count === 1){
//      result.push(arr[i])
//     }
//     }
//     return result
// }
// console.log(countOnlyOne([1,2,2,3,4,4,5]));

//4-masala

// function revercee(text) {
//     let arr = text.split(" ").reverse().join(" ")
//     return arr
// }
// console.log(revercee("Men JavaScript o'rganmoqdaman"));

//5-masala

// function checkNumber(num) {
//    let arr = num.toLowerCase().split("")
//   let letters = "abcdefghijklmnopqrstuvwxyz"
// for (let i = 0; i < arr.length; i++) {
//     if(letters.includes(arr[i])){
//         return false
//     }
// }
// return true
// }
// console.log(checkNumber("123456"));
// console.log(checkNumber("123k4"));
// console.log(checkNumber("456987"));

//6-masala

// function checkE_letter(text) {
//   let result = [];
//   for (const element of text) {
//     let count = 0;
//     for (let i = 0; i < element.length; i++) {
//       if (element[i] === "e") {
//         count++;
//         if (count >= 2) {
//           result.push(...element.split(" "));
//         }
//       }
//     }
//   }
// let unique = []
// for (let j = 0; j < result.length; j++) {
//   if(!unique.includes(result[j])){
//     unique.push(result[j])
//   }
// }
//   return unique;
// }
// console.log(checkE_letter(["elephant", "apple", "tree", "cheese", "banana","acerneitro","samsung"]));

//7-masala

//   function alifboTartib(text) {
//     let result = []
// for (let i = 0; i < text.length; i++) {
//   if(text[i] === text[i].split("").sort().join("")){
//     result.push(text[i])
//   }
// }
//    return result
//   }
//   console.log(alifboTartib(["abs","dog", "xyz" , "apple"]));

//8-masala

// function check(data) {
//     if(typeof data === "number"){
//         return data.toString().split("")
//     }else if(typeof data === "object"){
//         return data.join("")
//     }
// }
// console.log(check(235));
// console.log(check([2,3,5]));
// console.log(check(0));

//9-masala

// function measureDepth(arr) {
//   if (!Array.isArray(arr)) return 0;
//   let max = 0;
//   for (let item of arr) {
//     max = Math.max(max, measureDepth(item));
//   }
//   return 1 + max;
// }

// console.log(measureDepth([]));
// console.log(measureDepth([[]]));
// console.log(measureDepth([[[]]]));
// console.log(measureDepth([[[[[[[[[[[[]]]]]]]]]]]]));

//10-masala

// function sum(number) {
//     let yigindi = 0
// let result = number.toString().split("")
// for (let i = 0; i < result.length; i++) {
//     yigindi += +result[i]
// }
// return yigindi
// }

// console.log(sum(4567));
// console.log(sum(123456));

//LEETCODE MASALALAR

//1-masala

// Write code that enhances all arrays such that you can call the array.last() method on any array and it will return the last element. If there are no elements in the array, it should return -1.

// function lastElement(array) {
//   if( array.length === 0){
//     return -1
//   }
//   return array[array.length-1]
// }
// console.log(lastElement([null,{},3]));

//2-masala

// Berilgan son x palindrom bo‘lsa (x ni o‘ngdan chapga o‘qiganda ham bir xil chiqsa), true qaytaring, aks holda false

// function palindromNumber(number) {
//   if(number.toString() === number.toString().split("").reverse().join("")){
//     return true
//   }
//   return false
// }
// console.log(palindromNumber(-121));
// console.log(palindromNumber(121));
// console.log(palindromNumber(10));

//3-masala

// Berilgan tartiblangan array ichidan takroriy elementlarni olib tashla, lekin faqat bitta nusxasini qoldir.
// Funksiya yangi uzunlikni qaytarsin va oldingisini _ bilan to'ldiring

// function unique(arrays) {
//   let result = []
//   for (let i = 0; i < arrays.length; i++) {
//     if(!result.includes(arrays[i])){
//       result.push(arrays[i])
//     }
//   }
//   for (let j = 0; j < arrays.length-result.length; j++) {
//    result.push("_")
//   }
//   return result.sort((a,b)=>a-b)
// }
// console.log(unique([1,1,2,8,6,9,9,8]));

//4-masala

// Berilgan arraydagi barcha 0 elementlarni oxiriga o‘tkazing,
// lekin nol bo‘lmagan elementlarning tartibini saqlang.

// function nolniOxirigaOtkazish(array) {
//   let nolBolmaganlar = array.filter( x => x != 0)
//   let qator = array.length - nolBolmaganlar.length
//   for (let i = 0; i < qator ; i++) {
//    nolBolmaganlar.push(0)
//   }
//   return nolBolmaganlar
// }
// console.log(nolniOxirigaOtkazish([0,1,0,3,12]));
// console.log(nolniOxirigaOtkazish([2,8,0,0,4,6,9,0,0,8,7]));

//5-masala

// Ikki satr berilgan: s va t.
// Agar t – sning anagrammasi bo‘lsa (harflar bir xil, tartibi farqli), true qaytaring

// function isAnangram(s,t) {
//   if(s.split("").sort().join("") === t.split("").sort().join("")){
//     return true
//   }else{
//     return false
//   }

// }
// console.log(isAnangram("anagram","nagaram"));
// console.log(isAnangram("apple","iphone"));
