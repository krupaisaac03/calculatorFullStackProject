/**
 * Module: src/utils/calculator.js
 * Description: Basic arithmetic operation helper used by the calculator controller.
 * 
 * Features:
 *  - performs certain operations when the calculator.controller calls the function
 *  - returns specified output
 * 
 * @param {number} num1
 * @param {number} num2
 * @param {string} operation
 * @returns {number|undefined}
 */
const calculateResult = (num1, num2, operation) => {
    switch (operation){
        case '+':
            return num1 + num2;
        case '-':
            return num1 - num2;
        case '*':
            return num1 * num2;
        case '/':
            if(num2 !==0){
               return num1/num2
            }
            else{
                return undefined
            }
    }
}

module.exports = calculateResult;