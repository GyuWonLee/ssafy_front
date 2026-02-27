// 함수의 호출

/* 자유롭게 코드를 작성해보세요. */

//출력하는 함수를 하나 정의했다!
function  sysout(msg){
    console.log(msg)
}

// undefined를 반환
// 함수의 매개변수로 함수를 던질 수 있다.
function parameterFunction(f) {
    f('Hello')
}

parameterFunction(sysout)

