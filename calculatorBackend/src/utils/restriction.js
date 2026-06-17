/**
 * Module: src/utils/restriction.js
 * Description: Mapping of blocked operations based on user initial.
 * Features:
 *  - Here we state which operation should be restricted for which starting letter of the username.
 */
const blockedOperations ={
    a:'+',
    s:'-',
    m:'*',
    d:'/'
}

module.exports = blockedOperations