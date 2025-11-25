document.getElementById("eform").addEventListener("submit", function(e){
    e.preventDefault();


    let min= Number(document.getElementById("mob").value)

    minMid=min-200;
    minMax=min-500;
    minMidBill=minMid*0.50;
    minMaxBill=(300*0.50)+minMax*1.20;
    console.log(minMaxBill);

    if(min<=200){document.getElementById("output").innerHTML="Total Bill 0";}
    else if(min>200 && min<=500){document.getElementById("output").innerHTML="Total Bill"+minMidBill;}
    else if (min>500){document.getElementById("output").innerHTML="Total Bill " , minMaxBill;}
})