var users: string[]=["Alice","Bob","Charlie"];
console.log("Users:",users);

var marks: number[]=[85,90,78];
console.log("Marks:",marks);

var students: Array<string>=["David","Eva","Frank"];
console.log("Students:",students);


var collageLocation:ReadonlyArray<string>=["delhi","mumbai","jaipur"];
// collageLocation.push("bangalore"); // Error: Property 'push' does not exist on type 'readonly string[]'.
console.log("Collage Locations:",collageLocation);
