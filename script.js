var like=document.getElementsByClassName("like");
var plus=document.getElementsByClassName("plus-btn");
var minus=document.getElementsByClassName("minus-btn");
var q1=document.getElementById("q1");
var q2=document.getElementById("q2");
var q3=document.getElementById("q3");
var p1=document.getElementById("p1");
var p2=document.getElementById("p2");
var p3=document.getElementById("p3");
var total=document.getElementById("finalPrice");
var remove=document.getElementsByClassName("delete");

// like button
for(let i=0;i<like.length;i++){
    like[i].addEventListener("click",function(){
        if(like[i].style.color=="black"){
            like[i].style.color="red";
        }else{
            like[i].style.color="black";
        }
    });
}
// plus button
for( let i=0;i<plus.length;i++){
    plus[i].addEventListener("click",function(){
        if(i==0){
            q1.value++;
            p1.innerText=1379.00*q1.value; 
            total.value = parseInt(total.value) + parseInt(p1.innerText) - 1379.00;
        }
        if(i==1){
            q2.value++;
            p2.innerText=176.00*q2.value; 
            total.value = parseInt(total.value) + parseInt(p2.innerText) - 176.00;
        }
        if(i==2){
            q3.value++;
            p3.innerText=249.00*q3.value; 
            total.value = parseInt(total.value) + parseInt(p3.innerText) - 249.00;
        }

    });
}

// minus button
for( let i=0;i<minus.length;i++){
    minus[i].addEventListener("click",function(){
        if(i==0){
            q1.value--;
            p1.innerText=1379.00*q1.value; 
            total.value = parseInt(total.value) - parseInt(p1.innerText) ;
        }
        if(i==1){
            q2.value--;
            p2.innerText=176.00*q2.value; 
            total.value = parseInt(total.value) - parseInt(p2.innerText) ;
        }
        if(i==2){
            q3.value--;
            p3.innerText=249.00*q3.value; 
            total.value = parseInt(total.value) - parseInt(p3.innerText) ;
        }

    });
}

// delete button
for(let i=0;i<remove.length;i++){
    remove[i].addEventListener("click",function(){
        const item = this.closest('.Item');
        item.remove();
});
}