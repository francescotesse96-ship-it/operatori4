
let numeroTotaleGatti =55;
let numeroGattiInFila=7;

let file =Math.round(numeroTotaleGatti / numeroGattiInFila );
console.log(file);
  
let gattiFuori= ( numeroTotaleGatti  % numeroGattiInFila); 
console.log(gattiFuori);


let gattiRimanenti= (numeroGattiInFila-gattiFuori);
console.log(gattiRimanenti);

console.log(`ci sono ${file} file di gatti e ne mancano ${gattiRimanenti} per una nuova fila, con un avanzo ${gattiFuori}`);
