function add(a,b,...rest){
    // display rest parameter
    console.log(rest);

    // check rest para form array or not
    console.log(typeof(rest));

    // size of Array Formed by ...rest Operator
    console.log(rest.length);

    //sum of parameters
    let result=a+b;
    for(let i=0;i<rest.length;i++){
     console.log('rest elments',rest[i]);
     result=result+rest[i];
    }

    //return result 
    return result;
}

const sum=add(1,2,4,5,6,8);
console.log(sum);

// Not passing ...rest
console.log(add(1,2));

