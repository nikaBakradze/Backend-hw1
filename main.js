// 1.
const tweet = "დღეს პირველად დავწერე JavaScript კოდი!";
const maxLength = 280;

console.log(tweet.length)
console.log(maxLength - tweet.length)



// 2.
const firstName = 'ნიკა'
const lastName = 'ბაქრაძე'
let city = 'რუსთავ'
let age = '19'

const info = "მე ვარ " + firstName + " " + lastName + "." + " ვცხოვრობ " + city + "ში" + " და ვარ " + age + " წლის."
console.log(info)
console.log(info.length)


// 3.
console.log("".length); //დაბეჭდავს 0-ს
console.log(" ".length); //დაბეჭდავს 1-ს
console.log("hello".length); //დაბეჭდავს 5-ს
console.log("😀".length); //დაბეჭდავს 2-ს
console.log(typeof "5"); //დაბეჭდავს სტრინგს
console.log(typeof 5); //დაბეჭდავს ნამბერს
console.log("5" + 5); //დაბეჭდავს 55-ს




// 4.
const name = "Nino";
name = "Giorgi";
// TypeError: Assignment to constant variable.
//ერორი იმიტო ამოაგდო რო const ით შექმნილ ცვლადს ახალ მნიშვნელობას ვერ მივანიჭებთ.
// LHS არის name


let score = 10;
let total = score + bonus;
// ReferenceError: bonus is not defined
// bonus ცვლადი არ არსებობს და ამიტომ ამოაგდო ეს ერორი
// score- RHS ძებნა , bonus- RHS ძებნა


console.log(greeting);
// ReferenceError: greeting is not defined
// greeting ცვლადიც არ არსებობს
// greeting არის RHS ძებნა



// 5
let a = "hello";
let b = a;
b = "bye";
console.log(a);
// დაბეჭდავს hello-ს. რადგან String პრიმიტიული და უცვლელია. 
// b იღებს a-ს მიმდინარე მნიშვნელობას
// b = "bye" ცვლის მხოლოდ b-სთვის მინიჭებულ მნიშვნელობას და არა თავდაპირველ String-ს

let obj1 = { text: "hello" };
let obj2 = obj1;
obj2.text = "bye";
console.log(obj1.text);
// დაბეჭდავს bye-ს. რადგან Object არაპრიმიტიული და ცვალებადია.
// let obj2 = obj1 კოპირდება ობიექტზე მითითება და არა თვითონ ობიექტი
// obj2.text = "bye" არ ცვლის obj2 ცვლადისთვის მინიჭებულ მითითებას. ის შეცვლის საერთო ობიექტის თვისებას