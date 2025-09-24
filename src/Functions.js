export function higherThan(num) {
    return function (element) {
        return element > num;
    };
}

export function hasSubstring(substr) {
    return function (element) {
        // Проверяем, что элемент - строка и содержит подстроку
        return typeof element === 'string' && element.includes(substr);
    };
}

export function multiply(num) {
    return function (b) {
        return num * b;
    };
}
