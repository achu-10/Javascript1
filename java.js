let limit=50;
let a=0;
let b=1;
    document.writeln("Fibanocci:");

while(a<limit){
    
    document.writeln(a );
    console.log(a);
    let temp=a+b;
    a=b;
    b=temp;
}
