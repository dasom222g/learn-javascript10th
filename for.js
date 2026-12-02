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
const filteredMembers = resceneMembers.filter((member) => member.length >= 4)
console.log("🚀 ~ filteredMembers:", filteredMembers)

// find: 배열안의 요소들 중에서 특정 조건을 만족하는 첫번째 요소를 리턴 / 조건을 만족하는 요소가 없으면 undefined 리턴

const findMember = resceneMembers.find((member) => member.length >= 10)
console.log("🚀 ~ findMember:", findMember)

/**
 * some/every: 배열안의 요소들 중에서 특정 조건을 만족하는 요소가 있는지 여부 리턴
 * - some: 배열의 요소 중 하나라도 조건을 만족하면 true, 그렇지 않으면 false리턴
 * - every: 배열의 모든 요소가 조건을 만족해야만 true, 그렇지 않으면 false리턴
 */

const someMember = resceneMembers.some((member) => member.length >= 4)
console.log("🚀 ~ someMember:", someMember)  // 예상: true

const everyMember = resceneMembers.every((member) => member.length >= 4)
console.log("🚀 ~ everyMember:", everyMember)  // 예상: false

// spread syntax: 배열이나 객체를 개별 요소로 분해하거나 결합할때 사용

// 배열 복사, 배열 추가
const copyResceneMembers = ["후츠릿", ...resceneMembers]
console.log("🚀 ~ copyResceneMembers:", copyResceneMembers)

console.log("🚀 ~ 원본:", resceneMembers)

// 배열 결합
const allArr = [...animals, ...resceneMembers]
const bundleArr = [animals, resceneMembers]
console.log("🚀 ~ allArr:", allArr)
console.log("🚀 ~ bundleArr:", bundleArr)


const users = [
  {
    username: "wony1",
    userage: 20,
  },
  {
    username: "wony2",
    userage: 20,
  },
  {
    username: "wony3",
    userage: 20,
  },
  {
    username: "wony4",
    userage: 20,
  },
]

console.log(users.filter(user => user.username === "wony1"))
console.log(users.find(user => user.username === "wony1"))


