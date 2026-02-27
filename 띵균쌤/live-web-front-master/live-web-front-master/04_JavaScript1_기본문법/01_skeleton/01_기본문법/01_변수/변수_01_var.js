// var
// 함수 스코프 //
// - 재 선언 가능, 재 할당 가능
// - 호이스팅(Hoisting) 특성이 있음

/* 코드를 작성해보세요. */
var name = "Kim";
console.log(name);

name = "Yang";
console.log(name);

var name = 10;
console.log(name);

// 호이스팅 특징
var name; // 위에 선언부가 있는거라고 생각..
var name = 10;
console.log(name);