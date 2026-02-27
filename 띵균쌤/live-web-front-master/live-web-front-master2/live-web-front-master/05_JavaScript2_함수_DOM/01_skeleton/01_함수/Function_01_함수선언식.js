// function 함수명() { 함수 내용 }

// 함수의 이름과 함께 정의하는 방식
// 함수의 이름
// 매개 변수
// 내용
// 호이스팅 됨

/* 자유롭게 코드를 작성해보세요. */
function greeting(name){
    // 템플릿 리터럴방식
    return `Welcome, ${name}`
}
console.log(greeting('Yang'))

// 호이스팅 -> 위로 올라가는 것!
console.log(greeting2('kim'))
function greeting2(name) {
    // 템플릿 리터럴방식
    return `Welcome2, ${name}`
}
