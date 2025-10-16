let count = 60;
let c;
let num1; //מספר הראשון בתרגיל
let num2;//המספר השני בתרגיל
let search=0; //אם התכנית עוברת בפעם הראשונה-0 אחכ-1
let tav;//מייצג את התא במערך שהוגרל לתרגיל
let ans;//הפתרון שהקיש השחקן
let bigNum; //לתרגילי החיסור-בודק מי מ2 המספרים יותר גדול
let countAnswerTrue=0; //סופר כמה תשובות נכונות יש
let countAnswerFalse = 0; //סופר כמה תשובות שגויות יש
let targil;
let arr;
let stop=0; //תנאי עצירה ללולאה
let flag = true;
let func;
function init() {
    
    countAnswerTrue = localStorage.getItem("SavecountAnswerTrue");
    countAnswerFalse = localStorage.getItem("SavecountAnswerFalse");
    count = localStorage.getItem("Savecount");
    document.getElementById("add").innerText = countAnswerTrue;
}
function timer() {
    if (count > 0) {
        count--;
        document.getElementById("time").innerHTML = count;
        c = window.setTimeout(timer, 1000);
        document.getElementById("time").style.marginLeft = "70vw";
    }
    else {
        resaltPlay();
    }
}
function level1() {
    // localStorage.setItem("level",1)
    document.getElementById("aside").style.display="grid"; //חושף את החלונית בצד
    document.getElementById("aside").style.backgroundColor="pink"; //צבע לחלונית
    document.getElementById("div").style.display="grid"; //חושף את התרגיל והמקלדת
    document.getElementById("div").style.backgroundColor="wheat"; //צבע לדיב
    document.getElementById("levels").style.display="none"; //מסתיר את חלונית השלבים
    document.getElementById("img").style.display="none"; //מסתיר את איש השלג
    document.getElementById("body").style.backgroundImage="url('imag/backgroundLevel1.jpg')"; //רקע
    document.getElementById("body").style.backgroundRepeat="no-repeat"; //לא משוכפל
    document.getElementById("body").style.backgroundSize=" 100vw 100vh";   //גודל הרקע
    arr=['+'];
    game();
    timer();

    
}
function level2() {
    // localStorage.setItem("level",2)
    document.getElementById("aside").style.display="grid"; //חושף את החלונית בצד
    document.getElementById("aside").style.backgroundColor="lightpink"; //צבע לחלונית
    document.getElementById("div").style.display="grid"; //חושף את התרגיל והמקלדת
    document.getElementById("div").style.backgroundColor="beige"; //צבע לדיב
    document.getElementById("levels").style.display="none"; //מסתיר את חלונית השלבים
    document.getElementById("img").style.display="none"; //מסתיר את איש השלג
    document.getElementById("body").style.backgroundImage="url('imag/backgroundLevel2.jpg')"; //רקע
    document.getElementById("body").style.backgroundRepeat="no-repeat"; //לא משוכפל
    document.getElementById("body").style.backgroundSize=" 100vw 100vh";   //גודל הרקע
    arr=['+','-'];
    game();
    timer();


}
function level3() {
    // localStorage.setItem("level",1);
    document.getElementById("aside").style.display="grid"; //חושף את החלונית בצד
    document.getElementById("aside").style.backgroundColor="lightcyan"; //צבע לחלונית
    document.getElementById("div").style.display="grid"; //חושף את התרגיל והמקלדת
    document.getElementById("div").style.backgroundColor="hotpink"; //צבע לדיב
    document.getElementById("levels").style.display="none"; //מסתיר את חלונית השלבים
    document.getElementById("img").style.display="none"; //מסתיר את איש השלג
    document.getElementById("body").style.backgroundImage="url('imag/backgroundLevel4.jpg')"; //רקע
    document.getElementById("body").style.backgroundRepeat="no-repeat"; //לא משוכפל
    document.getElementById("body").style.backgroundSize=" 100vw 100vh";   //גודל הרקע
    arr=['+','-','*'];
    game();
    timer();


}
function level4() {
    document.getElementById("aside").style.display="grid"; //חושף את החלונית בצד
    document.getElementById("aside").style.backgroundColor="sienna"; //צבע לחלונית
    document.getElementById("div").style.display="grid"; //חושף את התרגיל והמקלדת
    document.getElementById("div").style.backgroundColor="blanchedalmond"; //צבע לדיב
    document.getElementById("levels").style.display="none"; //מסתיר את חלונית השלבים
    document.getElementById("img").style.display="none"; //מסתיר את איש השלג
    document.getElementById("body").style.backgroundImage="url('imag/homePage.jpg')"; //רקע
    document.getElementById("body").style.backgroundRepeat="no-repeat"; //לא משוכפל
    document.getElementById("body").style.backgroundSize=" 100vw 100vh";   //גודל הרקע
    arr=['+','-','*','/'];
    game();
    timer();



}

function game() {   
    if (search == 1) {
        if (document.getElementsByTagName("input")[0].value =="") {
            alert("full input");
            return;
        }
    }
    // תשובה לתרגיל
    if (search == 0) { //אם זו פעם ראשונה
        let answer = document.createElement("input");//יצירת אינפוט
        document.getElementsByTagName("h5")[0].appendChild(answer);  //h5הדפסת האינפוט היורש מ    
        answer.style.marginLeft="15vw";     //מיקום האינפוט
        answer.style.fontSize="6vh";
    }
    else {
        ans = document.getElementsByTagName("input")[0].value;//תשובה מהמשתמש
        if(tav==arr[0]){ //+ אם נבחר הסימן 
            if (ans == num1 + num2) { //תשובה נכונה
                countAnswerTrue++;
            }
            else{
                countAnswerFalse++;//תשובה שגויה
            }
        }
        else{
            if (tav == arr[2]) { //*בדיקה אם נבחר במערך הסימן 
                if (ans == num1 * num2) { //תשובה נכונה
                    countAnswerTrue++;
                    console.log();
                }
                else {       
                    countAnswerFalse++;//תשובה שגויה          
                }
            }
            else{
                if (bigNum == 1) { //num1 אם המספר הגדול הוא 
                    if(tav==arr[1]){ //- אם נבחר הסימן 
                        if (ans == num1 - num2) { //תשובה נכונה
                            countAnswerTrue++;                           
                        }
                        else {
                            countAnswerFalse++; //תשובה שגויה
                        }
                    }
                    else{ // /אם נבחר הסימן  
                        if (ans == num1 / num2) { //תשובה נכונה
                            countAnswerTrue++;                           
                        }
                        else {
                            countAnswerFalse++; //תשובה שגויה
                        }
                    }
                }
                else { //num2 אם המספר הגדול הוא 
                    if(tav==arr[1]){ //- אם נבחר הסימן 
                        if (ans == num2 - num1) { //תשובה נכונה
                            countAnswerTrue++;                           
                        }
                        else {
                            countAnswerFalse++; //תשובה שגויה
                        }
                    }
                    else{ // /אם נבחר הסימן  
                        if (ans == num2 / num1) { //תשובה נכונה
                            countAnswerTrue++;                           
                        }
                        else {
                            countAnswerFalse++; //תשובה שגויה
                        }
                    }
                }
            }
        }
        
        document.getElementsByTagName("input")[0].value = ""; //אתחול האינפוט לאחר בדיקת כל תרגיל
    }   
    num1 = (Math.round(Math.random() * 10) + 0);
    num2 = (Math.round(Math.random() * 10) + 0);
    if(arr.length==1){ //אם זהו שלב ראשון
        tav = arr[Math.round(Math.random() * 0)]; //מגריל תו 1 במערך
    }
    else{
        if(arr.length==2){ //אם זה שלב שני
            tav = arr[Math.round(Math.random() * 1) + 0];   //מגריל 2 תוים במערך
        }
        else{
            if(arr.length==3){ //אם זה שלב שלישי
                tav = arr[Math.round(Math.random() * 2) + 0]; //מגריל 3 תוים במערך
            }
            else{
                tav = arr[Math.round(Math.random() * 3) + 0]; //מגריל 4 תוים במערך
            }
        }
    }
    if (num1 > num2 && (tav == arr[1] || tav==arr[3])) {// וגם התו חילוק או מינוס,num1 אם המס הגדול הוא 
        targil = num1 + tav + num2 + "=";
        bigNum = 1; //num1 אם המספר הגדול הוא 
        if(tav==arr[3]){ //אם הסימן הוא חילוק
            while(stop==0){ 
                if(num1>num2 && (num1%num2 === 0)){ //הראשון גדול מהשני וגם מתחלקים ללא שארית
                    targil = num1 + tav + num2 + "=";
                    stop=1;
                }
                else{ //אם מתחלקים עם שארית
                    num1 = (Math.round(Math.random() * 10) + 0);
                    num2 = (Math.round(Math.random() * 10) + 0);
                }
            }
        }
        stop=0;
    }
    else { // אם הוא כל תו שהוא
        targil = num2 + tav + num1 + "=";
        bigNum = 2;
        if(tav==arr[3]){ //אם הסימן חילוק כנ"ל רק בהיפוך המספרים
            while(stop==0){
                if(num2>num1 && (num2%num1 === 0)){
                    targil = num2 + tav + num1 + "=";
                    stop=1;
                }
                else{
                    num1 = (Math.round(Math.random() * 10) + 0);
                    num2 = (Math.round(Math.random() * 10) + 0);
                }
            }
            
        }
        stop=0;
    }           
    document.getElementsByTagName("p")[0].innerText = targil; //הדפסת התרגיל
    document.getElementById("add").innerText=countAnswerTrue; //מונה התשובות הנכונות
    clickButton(); //כפתור אישור
}

// כפתור אישור
function clickButton() {
    if (search == 0) { //אם התוכנית פועלת פעם ראשונה 
        search = 1; // שינוי הסטטוס
    }
    else {
        if( document.getElementsByTagName("input")[0].value != ""){ //אם יש תשובה מהשחקן
            document.getElementsByTagName("input")[0].value=" ";//אתחול האינפוט ל0
            game();
        }
    }
}
function deleate(){ //כפתור מחיקה
    document.getElementsByTagName("input")[0].value = ""
}
 function sub() { //כפתורי מקלדת
     if(document.getElementsByTagName("input")[0].value<100)//הגבלה עד 3 ספרות
         document.getElementsByTagName("input")[0].value += event.target.innerText;  
 }
function stop1(){ //עצור משחק- לסדר את הטיימר
    if(flag){ //אם פועל
        document.getElementById("div").style.display="none"; //מסתיר את התרגיל
        flag = false;
        clearTimeout(c);

    }
    else{
        document.getElementById("div").style.display="grid"; //מסתיר את התרגיל
        flag = true;
        timer();
    }
}
function resaltPlay(){
    document.getElementById("div").style.display="none"; //מסתיר את התרגיל
    document.getElementById("aside").style.display="none"; //מסתיר את הסרגל
    document.getElementById("time").style.display="none"; //מסתיר את הטיימר
    document.getElementById("body").style.backgroundImage="none"; //מסתיר את הרקע
    document.getElementById("div1").style.display="grid"; //מציג את הדיב של התוצאות
    document.getElementById("1").innerHTML += "מספר הגלידות שצברת:"+countAnswerTrue;
    document.getElementById("2").innerHTML += "תשובות שגויות:"+countAnswerFalse;
    if(arr.length==1){  //מציג בכל שלב את הגלידה המתאימה בתוצאות
        document.getElementById("0").innerHTML = "<img src='imag/iceCream1.jpg'>";
        
    }
    else{
        if(arr.length==2){
            document.getElementById("0").innerHTML="<img src='imag/iceCream2.jpg'>";
        }
        else{
            if(arr.length==3){
                document.getElementById("0").innerHTML="<img src='imag/iceCream3.jpg'>";
            }
            else{
                document.getElementById("0").innerHTML="<img src='imag/iceCream4.jpg'>";
            }
        }
    }

}
function local() {
    window.localStorage.setItem("SavecountAnswerTrue", countAnswerTrue);
    window.localStorage.setItem("SavecountAnswerFalse", countAnswerFalse);
    window.localStorage.setItem("Savecount", count);


}