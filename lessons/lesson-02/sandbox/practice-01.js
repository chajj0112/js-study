console.log("<간식 소분 및 비용 계산: 시작>");

// TODO: 1) 재고 변경과 값 복사
console.log();
console.log("1. 재고 변경과 값 복사");
var snackCount = 23;
var addedCount = 3;
var usedCount = 2;
var initialCount = snackCount; 

snackCount += addedCount;
console.log("add:", snackCount);

snackCount -= usedCount;
console.log("used:", snackCount);

console.log("initial:", initialCount);


// TODO: 2) 소분과 비용 계산
console.log();
console.log("2. 소분과 비용 계산");
var peopleCount = 4; 
var unitPrice = 900; 

var dividedCount = snackCount / peopleCount; 
console.log("divided:", dividedCount);

var remainingCount = snackCount % peopleCount;
console.log("remaining:", remainingCount);

var countPerPerson = (snackCount - remainingCount) / peopleCount; 
console.log("count per person:", countPerPerson);

var totalCost = (initialCount + addedCount) * unitPrice;
console.log("total cost:", totalCost);

var costPerPerson = totalCost / peopleCount;
console.log("cost per person:", costPerPerson);


// TODO: 3) 전위·후위 비교
// post: 후위 | pre: 전위 | Inc: 증가 | Dec: 감소
console.log();
console.log("3. 전위,후위 비교")
var postIncCount = 10;
var preIncCount = 10;
var postDecCount = 10;
var preDecCount = 10;

var postIncResult = postIncCount++;
console.log("post inc result:", postIncResult);
console.log("post inc count:", postIncCount);

var preIncResult = ++preIncCount;
console.log("pre inc result:", preIncResult);
console.log("pre inc count:", preIncCount);

var postDecResult = postDecCount--;
console.log("post dec result:", postDecResult);
console.log("post dec count:", postDecCount);

var preDecResult = --preDecCount;
console.log("pre dec result:", preDecResult);
console.log("pre dec count:", preDecCount);

// TODO: 선택 도전 — 비트연산과 특수한 값
console.log();
console.log("4. 비트연산과 특수한 값")
var orResult = 12 | 10;
console.log("or result:", orResult);

var andResult = 12 & 10;
console.log("andResult:", andResult);

var xorResult = 12 ^ 10;
console.log("xorResult:", xorResult);

var notResult = ~12;
console.log("notResult:", notResult);

var leftShiftResult = 5 << 1;
console.log("leftShiftResult:", leftShiftResult);

var rightShiftResult = 5 >> 1;
console.log("rightShiftResult:", rightShiftResult);

var negativeLeftShiftResult = -5 << 1;
console.log("negativeLeftShiftResult:", negativeLeftShiftResult);

var negativeRightShiftResult = -5 >> 1;
console.log("negativeRightShiftResult:", negativeRightShiftResult);

var zeroDivResult = 0 / 0;
console.log("zeroDivResult:", zeroDivResult);

var positiveDivResult = 1 / 0;
console.log("positiveDivResult:", positiveDivResult);

var negativeDivResult = -1 / 0; 
console.log("negativeDivResult:", negativeDivResult);