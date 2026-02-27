// 예시 객체가 있다고 가정
// Object 선언
const myObject = {
  name: "kim",
  food: "pizza",
  age: 20,
};

// ✅ Object → JSON 문자열로 바꾸기: stringify()
// - 객체(Object)는 JS가 다루기 편한 "자료 구조" (키-값 묶음)
// - JSON은 "문자열 형태"로 데이터를 주고받기 위한 표준 포맷(텍스트)
// - 즉 stringify는 "객체를 글자(문자열)로 직렬화"하는 것
const objToJson = JSON.stringify(myObject);

console.log(objToJson); // {"name": "kim"...."food": "pizza"}
console.log(typeof objToJson); // string
console.log(objToJson.age); // undefined
console.log(objToJson[0]); // {

// JSON 문자열 → Object로 바꾸기: parse()
// JSON.parse(JSON)
// - 서버에서 받은 JSON 문자열을 다시 JS에서 쓰기 좋은 "객체"로 복구
// - parse는 "문자열(JSON)을 객체로 역직렬화" 하는 것
const jsonToObj = JSON.parse(objToJson);

console.log(jsonToObj); // {name: "kim", food: "pizza", age:20}
console.log(typeof jsonToObj); // object
console.log(typeof jsonToObj.age); // 20
console.log(jsonToObj["age"]); // 20
