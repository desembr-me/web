const nama ="mekar";
let usia=10;

let biodata= document.getElementById('biodata');
console.log(biodata);

function generateBiodata() {
    let generasi;
    if(usia > 45){
        generasi= "Generasi boomer";
    }
    else if(usia >19 && usia < 45){
         generasi= "Generasi milenial";
    }
    else if(usia > 13 && usia <20){
         generasi= "Generasi Z";
    }
    else{
         generasi= "Generasi Alpha";
    }
    return biodata.innerHTML = generasi;
}

console.log(nama);
console.log(usia);
generateBiodata();