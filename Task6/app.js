var n=prompt("Enter a number")
var factorial = function(n) {
    if (n < 0) {
        return "Factorial not defined for negative numbers";
    }
    var result = 1;
    for (var i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
};
document.write("Factorial of " + n + " is: " + factorial(n));