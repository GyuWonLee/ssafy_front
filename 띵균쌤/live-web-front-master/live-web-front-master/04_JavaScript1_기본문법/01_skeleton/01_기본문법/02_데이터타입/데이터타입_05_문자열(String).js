/* 문자열 (String) */
// “ ” 로 감싼다.
// ‘ ’ 로 감싼다.
// ` ` (backtick) 으로 감싼다. 
//    -> Template Literal (ES6)
//    -> 여러 줄 입력이 가능 
//      – 공백, 줄 넘김 유지 문자열 내 
//      - `${변수명}`을 이용하여 변수와 문자열을 결합
// UTF-16 형식


/* 코드를 작성해보세요. */
let name = "Yang"
let age = 45

let info = "나의 이름은" + name + "이고, 나이는" + age + "세 입니다."
let info2 = `나의 이름은 ${name}이고, 나이는 ${age}세 입니다.`
 
