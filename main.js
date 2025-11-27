const employee1 = {
    name : 'ahmed',
    age : 22 ,
    jopTitle : "pilot",
    isManager : true ,
    country : [ 'egypt' , 'alexandria'],
    skills : [ "farmer" , "programer" , "designer" , "pilot"],
    salary : [3000 , 6000 , 9000]

}
console.log(employee1);



const employee2 = {
    name : "zeyad",
    age : 25 ,
    jopTitle : "programer",
    isManager : true ,
    country : [ 'egypt' , 'cairo'],
    skills : [ "farmer" , "programer" , "designer" , "pilot"],
    salary : [4000 , 5000 , 3000]
    




}
console.log(employee2);


const employee3 = {
    name : 'ali',
    age : 30 ,
    jopTitle : "designer",
    isManager : false ,
    country : [ 'egypt' , 'alexandria'],
    skills : ['farmer' , 'programer' , 'designer' , 'pilot'],
    salary : [3000 , 1000 , 5000],
    

}
console.log(employee3);



const allEmployees = [employee1 , employee2 , employee3 ];
console.log(allEmployees);



var total1 =employee1.salary[0]+employee1.salary[1]+employee1.salary[2];
console.log(total1);

var avg = total1/employee1.salary.length;
console.log(avg);






var total2 =employee2.salary[0]+employee2.salary[1]+employee2.salary[2];
console.log(total2);

var avg = total2/employee2.salary.length;
console.log(avg);




var total3 =employee3.salary[0]+employee3.salary[1]+employee3.salary[2];
console.log(total3);

var avg = total3/employee3.salary.length;
console.log(avg);




console.log(employee1.jopTitle);
console.log(employee2.jopTitle);
console.log(employee3.jopTitle);




console.log(employee1.isManager);
console.log(employee2.isManager);
console.log(employee3.isManager);



console.log(employee1.skills.length);
console.log(employee2.skills.length);
console.log(employee3.skills.length);


console.log(total1*2);


console.log(total1+total2+total3);




console.log(typeof employee1.name);
console.log(typeof employee1.age);
console.log(typeof employee1.jopTitle);
console.log(typeof employee1.isManager);
console.log(typeof employee1.country);
console.log(typeof employee1.skills);
console.log(typeof employee1.salary);


console.log(typeof employee2.name);
console.log(typeof employee2.age);
console.log(typeof employee2.jopTitle);
console.log(typeof employee2.isManager);
console.log(typeof employee2.country);
console.log(typeof employee2.skills);
console.log(typeof employee2.salary);

console.log(typeof employee3.name);
console.log(typeof employee3.age);
console.log(typeof employee3.jopTitle);
console.log(typeof employee3.isManager);
console.log(typeof employee3.country);
console.log(typeof employee3.skills);
console.log(typeof employee3.salary);

































