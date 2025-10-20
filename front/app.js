Ext.application({
    name: 'CalculadoraApp',
    
    extend: 'CalculadoraApp.Application', 
    
    requires: [
        'CalculadoraApp.view.main.Main'
    ],
    
    mainView: 'CalculadoraApp.view.main.Main'
});
