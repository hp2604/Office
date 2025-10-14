
// create object
const user={
    firstName:'Harsh',
    lastName :'Prajapati',
    age: 23
};

// Print the type of user
console.log('Type of User is ', typeof(user));

// Access The property of Object by dot
console.log('Property Name : FirstName  Value', user.firstName)
console.log('Property Name : LastName  Value', user.lastName)
console.log('Property Name : Age  Value', user.age)

// Access The property of Object by []
console.log('Property Name : FirstName  Value', user['firstName'])
console.log('Property Name : LastName  Value', user['lastName'])
console.log('Property Name : Age  Value', user['age'])


// delete Property of Object. return dega true ya false
console.log('delete the property age ', delete(user.age));


// check the property
console.log('age' in user);

// seal method
Object.seal(user);

// allowed 
user.firstName='harsh';
console.log("After seal method",user);

// not allowed 
user.age=20;
console.log(user);


// freeze method
Object.freeze(user);

user.firstName='harsh';  // Output : not changed User
console.log("After freeze method",user);

// Object.key() : array of properties of Object User
const keys=Object.keys(user); 
console.log('Keys of User Object', keys)

//Object.values():- Array of Values of Object
const values =Object.values(user); 
console.log('values of Object User', values);

// Object.Entries() : Give array contain the key values in array
console.log(Object.entries(user));