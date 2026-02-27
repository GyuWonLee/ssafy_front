let student1 = {
    name: 'Yang',
    age: 45
}

// student1의 복사본을 만들기 위해서 shallow copy를 사용합니다.
let student2 = student1

student2.name = "Kim"
console.log(student1.name, student2["name"])