// let head=document.createElement("h1");
// head.innerText="Hello";
// let div=document.querySelector('.div2');
// div.appendChild(head);
 let speechr=window.SpeechRecognition || window.webkitSpeechRecognition;
    let speechobj=new speechr();
    speechobj.lang="en-us";
    speechobj.continuous=false;
    let newarray=[];
    let div=document.querySelector('.div2');
let inputfield=document.querySelector('.speechrecog');
let lists=document.querySelector('.listitem');
let markcontainer=document.querySelector('.main2');
console.log(newarray);
inputfield.addEventListener('click',()=>{
    speechobj.start();
    div.innerText="Listening..."
    speechobj.onresult=(event)=>{
        let resultspeech=event.results[0][0].transcript;
        let result=event.results[0][0].transcript;
        let arrayofspeech=result.split(" ");
        let trim=arrayofspeech.slice(2);
        let checkinarray=arrayofspeech.join(" ");
        console.log("This is checkin array",checkinarray.startsWith('add task'));
         div.innerText=resultspeech;
        if(checkinarray.startsWith('add task'))
        {
            let stringofspeech=trim.join(" ").toUpperCase();
            newarray.push(stringofspeech);
                let newitem=document.createElement('li');
                newitem.innerText=newarray[newarray.length-1];
                newitem.style.marginBottom="20px";
                newitem.setAttribute("className","items");
                lists.appendChild(newitem);
                console.log(newarray);
                //creating div tick
                 let newdiv=document.createElement('div');
                 newdiv.innerText="✔";
                 newdiv.setAttribute("className","tick");
                 newdiv.style.height="28px";
                 newdiv.style.width="28px";
                 newdiv.style.color="green";
                 newdiv.style.border="1px solid grey";
                 newdiv.style.color="green";
                 newdiv.style.fontSize="25px";
                 newdiv.style.display="flex";
                 newdiv.style.alignItems="center";
                 newdiv.style.justifyContent="cetner";
                 newdiv.style.marginTop="8px";
                 newdiv.style.visibility="hidden";
                 markcontainer.appendChild(newdiv);
            }
            //let newitem=document.createElement('li');
            // newitem.innerText=stringofspeech;
            // newitem.style.marginBottom="20px";
            // newitem.setAttribute("className","items");
            // console.log(lists);
            // lists.appendChild(newitem);
            // console.log("THis is new array",newarray);
            //console.log(stringofspeech);
            if(checkinarray.startsWith('delete task'))
            { 
             //let allchild=document.querySelectorAll('.main2');
             let deleteone=trim.join(" ");
             newarray.splice((deleteone-1),1);
             console.log(newarray);
             lists.innerHTML=" ";
             for(let appenditem of newarray){
                  let newitem=document.createElement('li');
                 newitem.innerText=appenditem;
                 newitem.style.marginBottom="20px";
                 newitem.setAttribute("className","items");
                 lists.appendChild(newitem);
             }
             markcontainer.removeChild(markcontainer.children[deleteone-1]);
            //console.log(lists[deleteone]);
            //parent.removeChild(parent[deleteone]);
            }
            if(checkinarray.startsWith('mark task')){
                let markitem=trim.join(" ");
                markcontainer.children[markitem-1].style.visibility="Visible";
                 console.log(markcontainer.children);
            }

        }
      
    }
)