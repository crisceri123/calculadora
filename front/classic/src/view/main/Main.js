Ext.define('CalculadoraApp.view.main.Main', {
    extend: 'Ext.container.Container',
    xtype: 'app-main',

    requires: [
        'CalculadoraApp.view.main.MainController',
        'CalculadoraApp.view.main.MainModel'
    ],

    controller: 'main',
    viewModel: {
        type: 'main'
    },
    
    layout: 'center', 
    cls: 'app-main-bg', 
    
    items: [{
        xtype: 'container',
        cls: 'calculator-container', 
        style: { 
            'margin': '20px auto', 
            'max-width': '400px',   
            'background-color':'#08f3c0',
            'border-radius': '8px',
            'padding': '10px',
            'box-shadow': '0 4px 12px rgba(0,0,0,0.1)'
        },
        
        layout: {
            type: 'vbox',
            align: 'stretch'
        },
        items: [{
            xtype: 'textfield',
            itemId: 'display',
            name: 'display',
            readOnly: true,
            bind: '{displayValue}',
            margin: '0 0 10 0',
            cls: 'calculator-display',
            height: 60,
            fieldStyle: {
                'text-align': 'right',
                'font-size': '2em',
                'padding': '10px',
                'border-color': '#ccc'
            }
        }, {
            xtype: 'container',
            layout: {
                type: 'table',
                columns: 4 
            },
            defaults: {
                xtype: 'button',
                scale: 'large',
                height: 60,
                margin: '2 2 2 2',
                handler: 'onButtonClick'
            },
            items: [
                { text: 'AC', action: 'clear', cls: 'operator-function' },
                { text: '+/-', action: 'toggleSign', cls: 'operator-function' },
                { text: '%', action: 'percent', cls: 'operator-function' },
                { text: '/', action: 'operator', cls: 'operator-op' }, 
                
                { text: '7', action: 'number', cls: 'number-button' },
                { text: '8', action: 'number', cls: 'number-button' },
                { text: '9', action: 'number', cls: 'number-button' },
                { text: 'x', action: 'operator', cls: 'operator-op' }, 
                
                { text: '4', action: 'number', cls: 'number-button' },
                { text: '5', action: 'number', cls: 'number-button' },
                { text: '6', action: 'number', cls: 'number-button' },
                { text: '-', action: 'operator', cls: 'operator-op' }, 
                
                { text: '1', action: 'number', cls: 'number-button' },
                { text: '2', 'action': 'number', cls: 'number-button' },
                { text: '3', action: 'number', cls: 'number-button' },
                { text: '+', action: 'operator', cls: 'operator-op' }, 
                
                { text: '0', action: 'number', colspan: 2, cls: 'number-button' },
                { text: '.', action: 'decimal', cls: 'number-button' },
                { text: '=', action: 'calculate', cls: 'calculate-button' }
            ]
        }, {
            xtype: 'button',
            text: 'Enviar Historial al Proxy (Yii)',
            handler: 'onSendHistory', 
            margin: '15 2 5 2',
            height: 40,
            ui: 'action' 
        }]
    }]

});