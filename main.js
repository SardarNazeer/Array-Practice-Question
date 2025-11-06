// 40 Solved JavaScript Array Questions

// 1. Sum of all numbers
const arr1 = [1, 2, 3, 4];
console.log("1:", arr1.reduce((a, b) => a + b, 0));

// 2. Largest number
const arr2 = [2, 9, 4, 7];
console.log("2:", Math.max(...arr2));

// 3. Smallest number
const arr3 = [5, 1, 8, 3];
console.log("3:", Math.min(...arr3));

// 4. Reverse array
const arr4 = [1, 2, 3];
console.log("4:", arr4.reverse());

// 5. All even?
const arr5 = [2, 4, 6];
console.log("5:", arr5.every(num => num % 2 === 0));

// 6. Contains value
const arr6 = ['apple', 'banana', 'mango'];
console.log("6:", arr6.includes('banana'));

// 7. Count even numbers
const arr7 = [1, 2, 3, 4, 6];
console.log("7:", arr7.filter(n => n % 2 === 0).length);

// 8. Remove duplicates
const arr8 = [1, 2, 2, 3, 3, 4];
console.log("8:", [...new Set(arr8)]);

// 9. Merge arrays
const a9 = [1, 2], b9 = [3, 4];
console.log("9:", [...a9, ...b9]);

// 10. Array length
const arr10 = ['a', 'b', 'c'];
console.log("10:", arr10.length);

// 11. Sort ascending
const arr11 = [5, 2, 9, 1];
arr11.sort((a, b) => a - b);
console.log("11:", arr11);

// 12. Sort strings
const fruits12 = ['banana', 'apple', 'cherry'];
fruits12.sort();
console.log("12:", fruits12);

// 13. Index of element
const arr13 = ['a', 'b', 'c'];
console.log("13:", arr13.indexOf('b'));

// 14. Last element
const arr14 = [1, 2, 3];
console.log("14:", arr14[arr14.length - 1]);

// 15. Convert array to string
const arr15 = ['JS', 'is', 'fun'];
console.log("15:", arr15.join(' '));

// 16. Filter numbers > 5
const arr16 = [3, 7, 9, 2, 6];
console.log("16:", arr16.filter(n => n > 5));

// 17. Double each element
const arr17 = [1, 2, 3];
console.log("17:", arr17.map(n => n * 2));

// 18. Get odd numbers
const arr18 = [1, 2, 3, 4, 5];
console.log("18:", arr18.filter(n => n % 2 !== 0));

// 19. Remove falsy values
const arr19 = [0, false, '', 3, 'hello', null];
console.log("19:", arr19.filter(Boolean));

// 20. Flatten nested array (1 level)
const arr20 = [1, [2, 3], [4, 5]];
console.log("20:", arr20.flat());

// 21. Find average
const arr21 = [10, 20, 30];
console.log("21:", arr21.reduce((a, b) => a + b, 0) / arr21.length);

// 22. Second largest number
const arr22 = [1, 5, 7, 3, 9];
console.log("22:", arr22.sort((a,b)=>b-a)[1]);

// 23. Count occurrences
const arr23 = ['a','b','a','c','a'];
console.log("23:", arr23.filter(x => x === 'a').length);

// 24. Remove specific element
const arr24 = [1, 2, 3, 4];
console.log("24:", arr24.filter(n => n !== 3));

// 25. Check if array is empty
const arr25 = [];
console.log("25:", arr25.length === 0);

// 26. Rotate array by k
const rotate = (arr, k) => arr.slice(k).concat(arr.slice(0, k));
console.log("26:", rotate([1,2,3,4,5], 2));

// 27. Intersection of arrays
const a27 = [1,2,3], b27 = [2,3,4];
console.log("27:", a27.filter(x => b27.includes(x)));

// 28. Union of arrays
const a28 = [1,2,3], b28 = [3,4,5];
console.log("28:", [...new Set([...a28, ...b28])]);

// 29. Chunk array
const chunk = (arr, size) =>
  arr.reduce((acc, _, i) => (i % size ? acc : [...acc, arr.slice(i, i + size)]), []);
console.log("29:", chunk([1,2,3,4,5,6], 2));

// 30. Remove duplicates manually
const arr30 = [1,1,2,3,3];
console.log("30:", arr30.filter((v,i,a)=>a.indexOf(v)===i));

// 31. Missing number (1–n)
const arr31 = [1,2,4,5];
const n31 = 5;
console.log("31:", n31*(n31+1)/2 - arr31.reduce((a,b)=>a+b,0));

// 32. Check if arrays equal
const equal = (a,b)=>a.length===b.length && a.every((v,i)=>v===b[i]);
console.log("32:", equal([1,2,3],[1,2,3]));

// 33. Remove duplicate objects by key
const users33 = [{id:1},{id:2},{id:1}];
console.log("33:", [...new Map(users33.map(u=>[u.id,u])).values()]);

// 34. Shuffle array
const arr34 = [1,2,3,4,5];
arr34.sort(() => Math.random() - 0.5);
console.log("34:", arr34);

// 35. Common in multiple arrays
const a1=[1,2,3], a2=[2,3,4], a3=[3,4,5];
console.log("35:", a1.filter(x=>a2.includes(x)&&a3.includes(x)));

// 36. Unique value count
const arr36 = [1,1,2,3,2,4];
const count36 = {};
arr36.forEach(n => count36[n] = (count36[n]||0)+1);
console.log("36:", count36);

// 37. Pairs with sum = target
const arr37 = [2,7,11,15], target37=9;
for(let i=0;i<arr37.length;i++){
  for(let j=i+1;j<arr37.length;j++){
    if(arr37[i]+arr37[j]===target37) console.log("37:", [arr37[i],arr37[j]]);
  }
}

// 38. Remove null/undefined
const arr38 = [1, null, 2, undefined, 3];
console.log("38:", arr38.filter(v => v != null));

// 39. Flatten deeply nested
const arr39 = [1, [2, [3, [4]]]];
console.log("39:", arr39.flat(Infinity));

// 40. Convert object to array
const obj40 = {a:1, b:2, c:3};
console.log("40:", Object.values(obj40));
