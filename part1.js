export function round(num) {
    return Math.round((num + Number.EPSILON) * 100) / 100;
}

export function reverseWords(str) {
    return str.split(' ').reverse().join(' ');
}

export function onlyEven(arr) {
    return arr.filter(num => num % 2 === 0);
}

export function isPalindrome(num) {
    const s = num.toString();
    return s === s.split('').reverse().join('');
}

export function fizzBuzz(n) {
    const result = [];
    for(let i = 1; i <= n; i++) {
        if(i%3== 0 && i%5==0){
            result.push('FizzBuzz');
        }
        else if(i%3== 0 ) {
            result.push('Fizz');
        }
        else if(i%5==0) {
            result.push('Buzz');
        }
        else{
            result.push(i.toString());
        }
    }
    return result;
}
