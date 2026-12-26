let buttons=[];
let sessions=[];
let firstDate=0;
let lastDate=0;
const mnth= ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"]
let myResults=[["0","0","1","0"]];

let NoW=52;
firstDate= new Date("Jan 4, 2027");

let yyyy=firstDate.getFullYear();

lastDate= new Date("Dec 24, "+yyyy);

      const g = new Date(firstDate);  
        g.setDate(g.getDate()+357);

   if(g<=lastDate ){
      NoW=53;
      }
 for (let p=0;p<=NoW-1;p++){
  sessions[p]=[[0],[0]];
  myResults[p]=["0","0","1","0"];
 }
for (let zz=0; zz<=NoW-1; zz++){

     zzz=zz*7;
      const d = new Date(firstDate);  
        d.setDate(d.getDate()+zzz);
       let month = d.getMonth();
      for (let i=0; i<=11; i++){ 
      if(month==i){ 
      mmm=mnth[i];
      mm=i+1;
      }
      }
       let day = d.getDate();
       dd=day.toString();
       let year = d.getFullYear();
       year = year.toString();
       yy = year.slice(2,4);
    
      shortDate=dd.concat(" ",mmm).concat(" ",yy);
      fileRef="Ranks ".concat(mm," ").concat(dd," ").concat(yy,".htm");
    myResults[zz][0]=shortDate;
    myResults[zz][1]=fileRef;
     sessions[zz]=[shortDate,1];
    myResults[zz][3]=mm;
   
    }
let wpm=[];
for (let aa=0;aa<=11;aa++){
   wpm[aa]=0;
for (let bb=0;bb<=NoW-1;bb++){
  if (myResults[bb][3]==(aa+1)){
    wpm[aa]=wpm[aa]+1;
 

  }}}
let runtot=[];
    for (let xx=1;xx<=12;xx++){
      runtot[0]=1;
     runtot[xx]=runtot[xx-1]+wpm[xx-1];
        }

for (let yy=0;yy<=11;yy++){
  buttons[yy]=[mnth[yy],runtot[yy],runtot[yy+1]-1];
}



sessions[0][1]=1;/*Jan*/
sessions[1][1]=1;/*Jan*/
sessions[2][1]=1;/*Jan*/
sessions[3][1]=1;/*Jan*/
sessions[4][1]=1;/*Feb*/
sessions[5][1]=1;/*Feb*/
sessions[6][1]=1;/*Feb*/
sessions[7][1]=1;/*Feb*/
sessions[8][1]=1;/*Mar*/
sessions[9][1]=1;/*Mar*/
sessions[10][1]=1;/*Mar*/
sessions[11][1]=1;/*Mar*/
sessions[12][1]=1;/*Mar*/
sessions[13][1]=1;/*Apr*/
sessions[14][1]=1;/*Apr*/
sessions[15][1]=1;/*Apr*/
sessions[16][1]=1;/*Apr*/
sessions[17][1]=1;/*May*/
sessions[18][1]=1;/*May*/
sessions[19][1]=1;/*May*/
sessions[20][1]=1;/*May*/
sessions[21][1]=1;/*May*/
sessions[22][1]=1;/*Jun*/
sessions[23][1]=1;/*Jun*/
sessions[24][1]=1;/*Jun*/
sessions[25][1]=1;/*Jun*/
sessions[26][1]=1;/*Jul*/ 
sessions[27][1]=1;/*Jul*/
sessions[28][1]=1;/*Jul*/ 
sessions[29][1]=1;/*Jul*/
sessions[30][1]=1;/*Aug*/
sessions[31][1]=1;/*Aug*/
sessions[32][1]=1;/*Aug*/ 
sessions[33][1]=1;/*Aug*/
sessions[34][1]=1;/*Aug*/ 
sessions[35][1]=1;/*Sep*/
sessions[36][1]=1;/*Sep*/
sessions[37][1]=1;/*Sep*/
sessions[38][1]=1;/*Sep*/
sessions[39][1]=1;/*Oct*/
sessions[40][1]=1;/*Oct*/
sessions[41][1]=1;/*Oct*/
sessions[42][1]=1;/*Oct*/
sessions[43][1]=1;/*Nov*/
sessions[44][1]=1;/*Nov*/
sessions[45][1]=1;/*Nov*/
sessions[46][1]=1;/*Nov*/
sessions[47][1]=1;/*Nov*/
sessions[48][1]=1;/*Dec*/
sessions[49][1]=1;/*Dec*/
sessions[50][1]=1;/*Dec*/
sessions[51][1]=1;/*Dec*/


for (let i=0; i<=NoW-1;i++){
    if (i==52){
  sessions[i][1]=1;
}
  myResults[i][2]=sessions[i][1];

}