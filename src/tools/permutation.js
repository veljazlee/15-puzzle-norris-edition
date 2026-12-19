

function createPermutation() {
    const niz = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14];
    const temp = [];
    for(let i = 15; i > 0; i--) {
        temp.push(...niz.splice(Math.floor(Math.random()*i),1));
    }

    return temp;
}
function checkEven(perm) {
    let n = 0;
    for(let i = 0; i < 14; i++) {
        for(let j = i+1; j < 15; j++) {
            perm[i] > perm[j] && n++;
        }
    }
    return  n % 2 === 0;
}

function createEvenPermutation() {
    let niz = createPermutation();
    if(!checkEven(niz)) {
        let temp = niz[1];
        niz[1] = niz[0];
        niz[0] = temp;
    }
    return niz;
}

export { createEvenPermutation };