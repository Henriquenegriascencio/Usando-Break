const ferramentas =["Martelo","Fita isolante","Chave","Alicate","Trem","Chave de fenda"];
for (let i=0; i<ferramentas.length; i++){
console.log("Verificando: "+ferramentas[i]);
if(ferramentas[i]==="chave"){
    console.log("***Achei a Ferramenta! Parando a busca");
    break;
}
}