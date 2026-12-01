// 콘솔 탭에 출력
console.log("후츠릿 짱");

// 변수: 값을 저장하는 이름을 가진 공간
let username = "후츠릿";
console.log("username", username)

username = "후츠릿22"; // 재할당
console.log("🚀 ~ username:", username)

// const vs let
// 자바스크립에서는 camelCase

// 데이터타입

// 1. 숫자
const num = 10;

// 2. 문자열
const str = 'Hello world';

// 3. boolean (true, false)
const isDarkMode = true;
console.log("🚀 ~ isDarkMode:", isDarkMode)

const text = "true";
console.log("🚀 ~ text:", text)

/**
 * null vs undefined
 * - null: 개발자가 의도를 가지고 값을 비운 상태
 * - undefined: 의도하지 않았지만 값이 비워져있는 상태 (정의되지 않은 상태)
 */


const empty = null;
console.log("🚀 ~ empty:", empty)

let userage; // 변수 선언만
console.log("🚀 ~ userage:", userage)

// 데이터 타입 확인 방법
console.log("num type:", typeof num)

// 미션: str, isDarkMode, empty 변수의 타입을 콘솔에 출력하기

/**
 * 함수: 특정 기능을 수행하도록 만든 코드 조각
 */

// 함수 정의, 선언
// function greeting () {
//   // 실행할 로직
//   console.log("사용자님, 반갑습니다")
// }

// 화살표 함수 변환
// const greeting = () => {}
const greeting = () => {
  // 실행할 로직
  console.log("사용자님, 반갑습니다")
}

// 함수 실행, 호출
greeting()

// 미션: calulator 화살표 함수 만들기 (1201 + 1127 값이 콘솔에 출력된 함수)
// 예상 결과값: 2328

const calulator = () => {
  console.log(1201 + 1127)
}

calulator()
calulator()
calulator()
calulator()

// parameter (매개변수): 함수를 정의하는 부분에서 받는 변수
const userGreeting = (username, mbti) => {
  // console.log("username:", username)
  // 실행할 로직
  // username = "후츠릿"
  console.log(`${username}님, 반갑습니다`)
  console.log(`MBTI는 ${mbti}이시군요!`)
}

// argument (인자): 함수를 호출하는 부분에서 보내는 값
userGreeting("김상준", "ISTJ")

// 미션: 내 이름으로 userGreeting함수 호출해서 콘솔에 출력하기

console.log("username", username)

// 미션: add 함수에서 숫자 2개를 parmeter로 받아서 콘솔에 출력하게끔 하기

// const add = (num1, num2) => {
//   console.log("결과: ", num1 + num2)
// }

// add(22, 33)
// add(11, 22)

const add = (num1, num2) => {
  return num1 + num2
}

const double = (num) => {
  return num * 2
}

const result = add(22, 33)
console.log("🚀 ~ result:", result)

console.log("🚀 ~ double(result):", double(result))

// 미션: 더치페이 계산기 (총액과 인원수를 매개변수로 받아서 한명이 낼 금액을 return하는 함수(splitBill) 완성하기)

// const splitBill = (total, people) => {
//   return total/people
// }

const splitBill = (total, people) => total / people

console.log(splitBill(36000, 4)) // 9000
console.log(splitBill(52000, 5)) // 10400
console.log(splitBill(15000, 3)) // 5000

