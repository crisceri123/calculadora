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
    style: {
        'background-color': '#f0f0f0' 
    },

    items: [{
        xtype: 'container',
        cls: 'calculator-container', 
        style: {
            'margin': '20px auto', 
            'max-width': '400px',  
            'background-color': '#fff',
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
                // Fila 1: Funciones
                { text: 'AC', action: 'clear', cls: 'operator-function' },
                { text: '+/-', action: 'toggleSign', cls: 'operator-function' },
                { text: '%', action: 'percent', cls: 'operator-function' },
                { text: '/', action: 'operator', cls: 'operator-op' }, 
                
                // Fila 2: 7, 8, 9, x
                { text: '7', action: 'number', cls: 'number-button' },
                { text: '8', action: 'number', cls: 'number-button' },
                { text: '9', action: 'number', cls: 'number-button' },
                { text: 'x', action: 'operator', cls: 'operator-op' }, 
                
                // Fila 3: 4, 5, 6, -
                { text: '4', action: 'number', cls: 'number-button' },
                { text: '5', action: 'number', cls: 'number-button' },
                { text: '6', action: 'number', cls: 'number-button' },
                { text: '-', action: 'operator', cls: 'operator-op' }, 
                
                // Fila 4: 1, 2, 3, +
                { text: '1', action: 'number', cls: 'number-button' },
                { text: '2', action: 'number', cls: 'number-button' },
                { text: '3', action: 'number', cls: 'number-button' },
                { text: '+', action: 'operator', cls: 'operator-op' }, 
                
                // Fila 5: 0, ., =
                { text: '0', action: 'number', colspan: 2, cls: 'number-button' },
                { text: '.', action: 'decimal', cls: 'number-button' },
                { text: '=', action: 'calculate', cls: 'calculate-button' } // CALCULAR
            ]
        }, {
            xtype: 'button',
            text: 'Enviar Historial al Proxy (Yii)',
            handler: 'onSendHistory', 
            margin: '15 2 5 2',
            height: 40,
            ui: 'action' 
        }]
    }],
    
    html: [
        '<style>',
        '.operator-op { background-color: #3f51b5; border-color: #303f9f; font-weight: bold; }',
        '.operator-op:hover { background-color: #303f9f; }',
        
        '.operator-function { background-color: #bbdefb; border-color: #90caf9; }',
        '.operator-function:hover { background-color: #90caf9; }',

        '.number-button { background-color: #e3f2fd; font-weight: bold; border-color: #bbdefb; }',
        '.number-button:hover { background-color: #bbdefb; }',

        '.calculate-button { background-color: #03a9f4; border-color: #0288d1; }',
        '.calculate-button:hover { background-color: #0288d1; }',
        
        '.operator-op .x-btn-inner, .operator-function .x-btn-inner, .number-button .x-btn-inner, .calculate-button .x-btn-inner {',
        '    color: black !important;',
        '}',

        '.x-table-layout-cell .x-btn { width: 95%; }',
        '</style>'
    ].join('')
});
