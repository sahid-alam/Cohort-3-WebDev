interface User {
    id: number;
    name: string;
    age: number;
    email: string;
    password: string;

};
// function sumOfages(user1: User, user2: User): Number {
//     return user1.age + user2.age;
// }
// console.log(sumOfages({ name: "John", age: 25}, {name: "Jane", age: 30}));


// Pick : here using pick to pick only the properties we need
// can pick from interface or type
type UpdateProps = Pick<User, "name" | "age" | "email">;


// Partial : makes all properties optional
type UpdatePropsOptional = Partial<UpdateProps>
// Now, it will be like this
// type UpdatePropsOptional = {
//     name?: string;
//     age?: number;
//     email?: string;
// }
// now we don't need to pass all the properties to the function

function updateUser(updateProps: UpdatePropsOptional) {
    // hit the database to update the user
}


// Readonly : makes all properties readonly

interface Config {
  endpoint: string;
  apiKey: string;
}

const config: Readonly<Config> = {    // here using Readonly to make all properties readonly
  endpoint: 'https://api.example.com',
  apiKey: 'abcdef123456',
};

// config.apiKey = 'newkey'; // Error: Cannot assign to 'apiKey' because it is a read-only property.

// or 

interface Config2 {
  readonly endpoint: string; // here using readonly to make all properties readonly
  readonly apiKey: string;
}
const config2: Config2 = {
  endpoint: 'https://api.example.com',
  apiKey: 'abcdef123456',
};
// config2.apiKey = 'newkey'; // Error: Cannot assign to 'apiKey' because it is a read-only property.


// Record : creates an object type with specific keys and values

/// you can type an objects like follow
interface UseR{
  id: string;
  name: string;
}
type UseRs = { [key: string]: UseR };  // key is string and value is UseR
const useRs: UseRs = {
  'abc123': { id: 'abc123', name: 'John Doe' },
  'xyz789': { id: 'xyz789', name: 'Jane Doe' },
}; 
// it isn't clean and readable
// so we can use Record to make it more readable

interface Userr {
  id: string;
  name: string;
}

type Userrs = Record<string, Userr>;

const userrs: Userrs = {
  'abc123': { id: 'abc123', name: 'John Doe' },
  'xyz789': { id: 'xyz789', name: 'Jane Doe' },
};

console.log(userrs['abc123']); // Output: { id: 'abc123', name: 'John Doe' }



// maps - gives you an even fancier way to deal with objects. Very similar to Maps in C++
// it is a javascript concept

const UserRs = new Map<string, Userr>();

UserRs.set('abc123', { id: 'abc123', name: 'John Doe' });
UserRs.set('xyz789', { id: 'xyz789', name: 'Jane Doe' });

// accessing the values
const usssser = UserRs.get('abc123')
console.log(usssser); // Output: { id: 'abc123', name: 'John Doe' }
console.log(UserRs)


// Exclude : Exclude properties from a type

type EventType = 'click' | 'scroll' | 'mousemove';
type ExcludeEvent = Exclude<EventType, 'scroll'>; // included'click' | 'mousemove' and excluded 'scroll

const handleEvent = (event: ExcludeEvent) => {
  console.log(`Handling event: ${event}`);
};

handleEvent('click'); // OK
// handleEvent('scroll'); // cannot be used

// exclude and pick may be seems similar but they are not,
// xpick is used to pick properties from an object and exclude is used to exclude properties from a union type or literal type
