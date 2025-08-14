$(document).ready(function() {
    let firstNumber = '';
    let operator = '';
    let secondNumber = '';
    let isOperatorClicked = false;

    $(".number-btn").click(function() {
        const value = $(this).text();
        if (!isOperatorClicked) {
            firstNumber += value;
            $("#display").val(firstNumber);
        } else {
            secondNumber += value;
            $("#display").val(secondNumber);
        }
    });

    $(".operator-btn").not(".equal-btn").not(":contains('C')").click(function() {
        operator = $(this).text();
        isOperatorClicked = true;
        $("#display").val('');
    });

    $(".equal-btn").click(function() {
        let result = 0;
        const num1 = parseFloat(firstNumber);
        const num2 = parseFloat(secondNumber);
        switch (operator) {
            case '+': result = num1 + num2; break;
            case '-': result = num1 - num2; break;
            case '*': result = num1 * num2; break;
            case '/': result = num1 / num2; break;
        }
        $("#display").val(result);
        // Reset for next calculation
        firstNumber = result.toString();
        secondNumber = '';
        operator = '';
        isOperatorClicked = false;
    });

    $(".operator-btn:contains('C')").click(function() {
        firstNumber = '';
        secondNumber = '';
        operator = '';
        isOperatorClicked = false;
        $("#display").val('');
    });
});