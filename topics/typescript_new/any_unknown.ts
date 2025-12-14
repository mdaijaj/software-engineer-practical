var value: any = "aijaj";
value = 299;
value = true;
value = ["pankaj"];
value = {};

var value2: unknown = "kishan";
value2 = 299;
value2 = true;
value2 = ["pankaj"];
value2 = {};

// console.log(value2.toUpperCase());
// getting error because type is not define so use unkonw then we have to check before contion

if (typeof value2 == "string") {
  console.log(value2.toUpperCase()); //here is working
}
