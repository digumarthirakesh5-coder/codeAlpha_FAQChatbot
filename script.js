function getAnswer(){

let question=document.getElementById("question").value.toLowerCase();
let answer="Sorry! I don't know the answer.";

if(question.includes("college")){
answer="Our college name is Vignan's Institute of Information Technology.";
}
else if(question.includes("library")){
answer="The library is open from 9:00 AM to 5:00 PM.";
}
else if(question.includes("hostel")){
answer="Hostel facilities are available for both boys and girls.";
}
else if(question.includes("fees")){
answer="Please contact the accounts office for fee details.";
}
else if(question.includes("principal")){
answer="Please visit the administration office for principal details.";
}

document.getElementById("answer").innerHTML=answer;

}