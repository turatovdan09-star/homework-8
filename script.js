function poisk(massiv) {
    var m = massiv[0]
    
    for (var i = 0; i < massiv.length; i++) {
        if (massiv[i] > m) {
            m = massiv[i]; 
        }
    }

    return m; 
}

var r1 = poisk([1,10,3])
var r2 = poisk([20,40,33])
var r3 = poisk([-67,-88,-66])


console.log(r1);
console.log(r2);
console.log(r3);


