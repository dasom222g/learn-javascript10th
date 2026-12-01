// 반복문
/**
 * for 문
 * - 세 가지 구성요소: 초기화, 반복 조건식, 증감식
 */

let i;
for (i = 0; i < 10; i++) {
  console.log(`${i}번째 실행 중`)
}

console.log("i값:", i)
// 예상한 마지막 i값: 10

const animals = ["dog", "cat", "rabbit"]

for (let i = 0; i < animals.length; i++) {
  console.log(`${i}번째 아이템: ${animals[i]}`)
}

// forEach: 배열함수로 배열을 순회하면 각 요소들을 조작할수 있는 함수
const hot = ["강타", "문희준", "이재원", "토니안", "장우혁"]
console.log("🚀 ~ hot:", hot)

// 메서드: 함수
hot.forEach((member, i) => {
  console.log(`${i}번째 멤버: ${member} ❤️`)
})

const resceneMembers = ["wony", "liv", "minami", "may", "zena"]

// 자주 사용되는 배열함수 (메서드)
// map: 기존 배열을 조작하여 새로운 배열을 리턴

const emojiMemers = resceneMembers.map((member) => `${member} ❤️`)
console.log("🚀 ~ emojiMemers:", emojiMemers)

console.log("🚀 ~ 원본 배열:", resceneMembers)

// filter: 배열안의 요소들 중에서 특정 조건을 만족하는 요소들을 묶어서 새로운 배열로 리턴

// 이름이 4글자 이상인 멤버만 필터링
const filteredMembers = resceneMembers.filter((member) => member.length >= 10)
console.log("🚀 ~ filteredMembers:", filteredMembers)



