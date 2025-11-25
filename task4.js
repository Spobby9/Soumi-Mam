document.getElementById("eform").addEventListener("submit" , function(e){
    e.preventDefault();

    let sal =Number(document.getElementById("sal").value);

    let sal1=sal*200/100;
    let sal2=sal*215/100;
    let sal3=sal*225/100;

    if(sal<=10000){document.getElementById("output").innerHTML="your gross salary is "+sal1;}
    else if (sal>10000 && sal<20000){document.getElementById("output").innerHTML="your gross salary is "+sal2;}
    else if (sal>=20000){document.getElementById("output").innerHTML="your gross salary is "+sal3;}
})