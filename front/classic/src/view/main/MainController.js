Ext.define('CalculadoraApp.view.main.MainController', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.main',

    init: function () {
        const vm = this.getViewModel();
        vm.set('currentExpression', []);
        vm.set('displayValue', '0');
    },

    resolvePendingCalculation: function (expression) {
        if (expression.length < 3) {
            return 'Expresión incompleta.';
        }

        const expressionString = expression
            .map(item => typeof item === 'string' ? item : String(item))
            .join(' ')
            .replace(/x/g, '*')
            .replace(/\//g, '/');

        try {
            /* jshint -W061 */
            let result = eval(expressionString);

            if (!isFinite(result)) {
                return 'Error: División por cero.';
            }

            result = Math.round(result * 100000000000) / 100000000000;
            return result;

        } catch (e) {
            return 'Expresión matemática inválida.';
        }
    },

    onButtonClick: function (btn) {
        const action = btn.action;
        const text = btn.text;

        switch (action) {
            case 'number':
                this.handleNumber(text);
                break;
            case 'decimal':
                this.handleDecimal();
                break;
            case 'operator':
                this.handleOperator(text);
                break;
            case 'calculate':
                this.handleCalculate();
                break;
            case 'clear':
                this.handleClear();
                break;
            case 'toggleSign':
                this.handleToggleSign();
                break;
            case 'percent':
                this.handlePercent();
                break;
        }
    },

    handleNumber: function (number) {
        const vm = this.getViewModel();
        let displayValue = vm.get('displayValue');
        let expression = vm.get('currentExpression');

        const isResultState = expression.length === 1 && typeof expression[0] === 'number';

        if (displayValue === '0' || displayValue.includes('Error') || displayValue.includes('inválida') || isResultState) {
            displayValue = number;
            if (isResultState) {
                vm.set('currentExpression', []);
            }
        } else if (expression.length === 2 && String(expression[0]) === displayValue) {
            displayValue = number;
        } else {
            displayValue += number;
        }

        vm.set('displayValue', displayValue);
    },

    handleDecimal: function () {
        const vm = this.getViewModel();
        let displayValue = vm.get('displayValue');

        if (!displayValue.includes('.')) {
            vm.set('displayValue', displayValue + '.');
        }
    },

    handleClear: function () {
        const vm = this.getViewModel();
        vm.set('displayValue', '0');
        vm.set('currentExpression', []);
    },

    handleOperator: function (operator) {
        const vm = this.getViewModel();
        const displayValue = vm.get('displayValue');
        let expression = vm.get('currentExpression');

        if (displayValue.includes('Error') || displayValue.includes('inválida')) {
            return;
        }

        // MODIFICACIÓN: Permite usar '-' como negación después de un operador.
        if (expression.length === 2 && operator === '-') {
            if (String(expression[0]) === displayValue) {
                vm.set('displayValue', '-');
                return;
            }
        }
        // FIN MODIFICACIÓN

        if (expression.length === 2 && String(expression[0]) !== displayValue) {

            const fullExpression = [expression[0], expression[1], parseFloat(displayValue)];
            const result = this.resolvePendingCalculation(fullExpression);

            if (typeof result === 'string') {
                vm.set('displayValue', result);
                vm.set('currentExpression', []);
                return;
            }

            expression = [result, operator];
            vm.set('displayValue', String(result));

        } else if (expression.length === 2) {
            expression[1] = operator;
        } else {
            if (expression.length === 0) {
                expression.push(parseFloat(displayValue));
            }

            expression.push(operator);
            vm.set('displayValue', String(expression[0]));
        }

        vm.set('currentExpression', expression);
    },

    handleCalculate: function () {
        const vm = this.getViewModel();
        const displayValue = vm.get('displayValue');
        let expression = vm.get('currentExpression');

        if (displayValue.includes('Error') || displayValue.includes('inválida')) {
            return;
        }

        if (expression.length === 2) {

            let secondOperand = parseFloat(displayValue);
            if (isNaN(secondOperand)) {
                secondOperand = expression[0];
            }

            const fullExpression = [expression[0], expression[1], secondOperand];

            const result = this.resolvePendingCalculation(fullExpression);

            if (typeof result === 'string') {
                vm.set('displayValue', result);
                vm.set('currentExpression', []);
                return;
            }

            try {
                const historyStore = (typeof vm.getStore === 'function') ? vm.getStore('Calculations') : null;
                if (historyStore && typeof historyStore.add === 'function') {
                    historyStore.add({
                        expression: fullExpression.map(item => String(item)).join(' '),
                        result: result,
                        date: new Date()
                    });
                }
            } catch (e) {
                console.error('Error al guardar historial:', e);
            }

            vm.set('currentExpression', [result]);
            vm.set('displayValue', String(result));
        }
    },

    onSendHistory: function () {
        const vm = this.getViewModel();
        const store = vm.getStore('Calculations');

        if (store.getModifiedRecords().length === 0) {
            Ext.Msg.alert('Info', 'No hay cálculos nuevos para enviar.');
            return;
        }

        Ext.Msg.confirm('Confirmación', '¿Desea enviar los cálculos al servidor?',
            function (choice) {
                if (choice === 'yes') {
                    store.sync({
                        success: function () {
                            Ext.Msg.alert('Éxito', 'Historial enviado y guardado correctamente.');
                        },
                        failure: function () {
                            Ext.Msg.alert('Error', 'Fallo al enviar el historial. Revise la configuración del servidor (Yii).');
                        }
                    });
                }
            }
        );
    },

    handleToggleSign: function () {
        const vm = this.getViewModel();
        const displayValue = vm.get('displayValue');

        if (!displayValue || displayValue.includes('Error') || displayValue.includes('inválida')) {
            return;
        }

        const value = parseFloat(displayValue);
        if (isNaN(value)) {
            return;
        }

        const newValue = -value;
        vm.set('displayValue', String(newValue));

        const expression = vm.get('currentExpression') || [];
        if (expression.length === 1 && typeof expression[0] === 'number') {
            vm.set('currentExpression', [newValue]);
        }
    },

    handlePercent: function () {
        const vm = this.getViewModel();
        const displayValue = vm.get('displayValue');

        if (!displayValue || displayValue.includes('Error') || displayValue.includes('inválida')) {
            return;
        }

        const current = parseFloat(displayValue);
        if (isNaN(current)) {
            return;
        }

        const expression = vm.get('currentExpression') || [];
        let percentValue;

        if (expression.length === 2) {
            const base = parseFloat(expression[0]);
            if (isNaN(base)) {
                percentValue = current / 100;
            } else {
                percentValue = (base * current) / 100;
            }
        } else {
            percentValue = current / 100;
        }

        const rounded = Math.round(percentValue * 100000000000) / 100000000000;
        vm.set('displayValue', String(rounded));

        if (expression.length === 1 && typeof expression[0] === 'number') {
            vm.set('currentExpression', [rounded]);
        }
    }
});