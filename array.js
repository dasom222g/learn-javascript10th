// 배열: 순서를 가진 데이터들의 집합
const daysOfWeek = [ "월요일", "화요일", "수요일", "목요일", "금요일", "토요일", "일요일" ];
console.log("🚀 ~ daysOfWeek:", daysOfWeek)

const today = daysOfWeek[1]
console.log("🚀 ~ today:", today)

const agentList = ["claude", "chat gpt", "gemini", "canva ai", "antigravity", "openclaw", "pickle"]

// 미션: pickle요소 뽑아와서 콘솔에 찍기
// console.log(agentList[6])
console.log(agentList[agentList.length - 1])

// 객체: key-value로 이루어진 속성들의 묶음

const player = {
  name: "후츠릿",
  level: 3,
  tier: "챌린저"
}
console.log("🚀 ~ player:", player)

// 플레이어의 티어값 가져오기
// const playerTier = player["tier"]
const playerTier = player.tier // 권장⭐
console.log("🚀 ~ playerTier:", playerTier)
