let first_name : string = "vidyadhar";
let last_name:string = "reddy";
console.log(`introducing mr ${first_name} ${last_name}`);
let doyouhavevisa :boolean = true;
console.log(`does ${first_name} ${last_name} have a visa? ${doyouhavevisa}`);
interface personalinfo {
    name : string;
    age : number;
    city : string;
martial_status : string;
    employee_id : string;
}
console.log(`personal info of ${first_name} ${last_name} is as follows:`);
let personal_info : personalinfo = {
    name : `${first_name} ${last_name}`,
    age : 25,
    city : "hyderabad",
    martial_status : "single",
    employee_id : "12345"

}
console.log(personal_info);
if (personal_info.martial_status > "single") {
    console.log(`${first_name} ${last_name} is married`);
} else {
    console.log('${first_name}${last_name} is not married');
}
//arrays
let names : string[] = ["vidya","mana","reddy"];
console.log(names[0]);
let details : (string|number|boolean)[]=[123345,"vidyadhar array",false];
console.log(details[2]);
function loginpage (browser : string,url : string):void{
    console.log(`launch the ${browser}`);
    console.log(`navigate to the ${url}`);

}
loginpage("chrome","www.google.com");
let currentdate : Date = new Date();
console.log(currentdate);
