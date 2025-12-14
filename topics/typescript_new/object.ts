var userdata: {
  name: string;
  age: number;
  company: string | undefined;
  city: string | undefined;
} = {
  name: "aijaj",
  age: 34,
  company: undefined,
  city: undefined,
};

userdata.name = "prince";
userdata.company = "hcl";
userdata.city = "noida"; // if more fields then how much we add defind

console.log(userdata);

// second case
var userinfo: {
  [key: string]: string | number | undefined;
} = {
  name: "aijaj khan",
  age: 30,
  company: undefined,
};

userinfo.company = "hcl";
userinfo.city = "noida";

console.log(userinfo);

//3 case
var userdata3: {
  name: string;
  age: number;
  company: string | undefined;
  address: {
    city: string;
    state: string;
    country: string;
    pincode: number;
  };
} = {
  name: "aijaj",
  age: 34,
  company: undefined,
  address: {
    city: "new mumbai",
    state: "mumbai",
    country: "india",
    pincode: 112345,
  },
};

console.log("userdata3", userdata3);
