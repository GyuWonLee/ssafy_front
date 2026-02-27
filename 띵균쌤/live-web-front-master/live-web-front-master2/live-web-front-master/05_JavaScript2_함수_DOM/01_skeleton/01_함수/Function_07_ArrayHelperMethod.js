const nums = [1, 2, 3, 4, 5];

// 1. forEach - 각 요소를 하나씩 순회하면서 작업을 수행 (반환값 없음)
// 출력: 1, 2, 3, 4, 5

// 인덱스가 필요한 경우
// nums.forEach(function(number, index){
//     console.log(number)
// });
nums.forEach(function (number) {
  console.log(number);
});

nums.forEach((num, idx) => {
  console.log(num, idx);
});

// 2. map - 각 요소를 하나씩 순회하면서 작업을 수행하고 해당 결과를 모아서
// 새로운 배열로 반환
// 출력: [2, 4, 6, 8, 10]
const doubleNums = nums.map((x) => {
  return x * 2;
});

// 3. filter - 각 요소를 하나씩 순회하면서 특정한 조건을 만족하는 결과를 모아
// 새로운 배열로 만듬
// 출력: [4, 5]
// const filterNums = nums.filter((X)=>
//     return x > 3
// })

const filterNums = nums.filter((x) => x > 3);

// 4. find - 3보다 큰 첫 번째 값을 반환
// 출력: 4

// 5. findIndex - 3보다 큰 첫 번째 값의 인덱스를 반환
// 출력: 3 (nums[3] == 4)

// 6. some - 하나라도 4보다 큰 값이 있는지 여부 (true/false)
// 출력: true (5가 있음)

// 7. every - 모든 값이 0보다 큰지 여부 (true/false)
// 출력: true

// 8. reduce - 모든 값을 누적해서 합산
// 출력: 15 (1+2+3+4+5)

// 9. includes - 배열에 특정 값(3)이 포함되어 있는지 여부
// 출력: true

// 10. sort - 배열을 오름차순으로 정렬 (원본 배열 변경됨!)
// 출력: [1, 2, 3, 4, 5]

// 추가: 내림차순 정렬 예시
// 출력: [5, 4, 3, 2, 1]
