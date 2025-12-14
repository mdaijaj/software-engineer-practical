"use strict";
// class Student{
//     login(name: string, password: string){
//         if(name && password){
//             return "Student Login Successfully!"
//         }else{
//             return "Student not found"
//         }
//     }
//     result(marks: number){
//         if(marks>=40){
//             return "Pass"
//         }else{
//             return "Failed"
//         }
//     }
// }
Object.defineProperty(exports, "__esModule", { value: true });
// var s1=new Student();
// console.log("result", s1.result(24))
// class Teacher{
//     login(name: string, password: string){
//         if(name && password){
//             return "Teacher Login Successfully!"
//         }else{
//             return "Teacher not found"
//         }
//     }
//     subject(subject: string){
//         return `he teach ${subject}`
//     }
// }
// var t1=new Teacher();
// console.log("result", t1.subject("computer"))
// //here is teach and student are seprate login and other 
// common login functionality
class Auth {
    login(name, password) {
        if (name && password) {
            return "Teacher Login Successfully!";
        }
        else {
            return "Teacher not found";
        }
    }
}
class Student extends Auth {
    result(marks) {
        if (marks >=
            40) {
            return "Pass";
        }
        else {
            return "Failed";
        }
    }
}
var s1 = new Student();
console.log("result", s1.result(24));
class Teacher extends Auth {
    subject(subject) {
        return `he teach ${subject}`;
    }
}
var t1 = new Teacher();
console.log("result", t1.subject("english"));
//# sourceMappingURL=inheritance.js.map