document.writeln("CLASE 2: BUCLE")
for(let i=0;i<5; i++){
    document.writeln("Este es el paso"+i + "<br>")
}
document.writeln("<br>")
let numero = 5
document.writeln("Tabla de multiplicar del "+numero)
for (let i=1; i<=10;i++){
    let producto= i*numero
    document.writeln( numero+ "x"+i+"="+producto+"<br>")
}
document.writeln("<br>")
document.writeln("<br> NUMEROS DE DOS CIFRAS <br>")
for (let i=10;i<=99;i=i+1){
    document.writeln(i)
}
document.writeln("<br>")
document.writeln("<br> NUMEROS PARES MENORES A 100 <br>")
for (let i=0; i<=100;i=i+2){
    document.writeln(i)
}
document.writeln("<br>")
document.writeln("<br> NUMEROS IMPARES MENORES A 100 <br>")
for (let i=1; i<=100;i=i+2){
    document.writeln(i)
}
document.writeln("<br>")
document.writeln( " <br> NUMEROS PARES E IMPARES <br>")
for(let i=1;i<=50;i++){
    let residuo = i%2
    if( residuo == 0){
        document.writeln(i+"Par<br>")
    }else{
        document.writeln(i+" Impar <br>")
    }
    
}