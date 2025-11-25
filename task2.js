document.getElementById("eform").addEventListener("submit", function(e){
    e.preventDefault();

    let fmarks = Number(document.getElementById("fsubject").value);
    let smarks = Number(document.getElementById("ssubject").value);
    let tmarks = Number(document.getElementById("tsubject").value);
    var a=0;

    if(fmarks>80){a=a+1;}
    console.log(a);
    if(smarks>80){a=a+1;}
      console.log(a);
    if(tmarks>80){a=a+1;}
  console.log(a);
    if(a==1){document.getElementById("output").innerHTML="You have got 80+ in 1 subject"}
    else if(a===2){document.getElementById("output").innerHTML="You have got 80+ in 2 subjects"}
    else if(a===3){document.getElementById("output").innerHTML="You have got 80+ in 3 subjects"}


}


)