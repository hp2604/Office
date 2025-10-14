// shallow copy . a and b point kre rhe same reference ko.
const a=[1,2,3];
const b=a;
b.push(4);
console.log(b);
console.log(a);

// deep  copy 
const c=[1,2,3];
const d=[...c];
d.push(4);
console.log(d);
console.log(c);