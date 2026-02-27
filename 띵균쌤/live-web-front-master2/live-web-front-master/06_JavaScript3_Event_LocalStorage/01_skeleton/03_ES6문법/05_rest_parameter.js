// 세 번째 인자부터 끝까지 들어오는 값들을 배열로 모아 hobbies에 넣어줌.
function myInfo(name, age = 20, ...hobbies) {
  console.log(`이름: ${name}, 나이: ${age}\n취미:${hobbies}`);
}

myInfo();
myInfo("kim");
myInfo("kim", 35, "working", "running", "studying");
myInfo("kim", 35, "research", "working");
