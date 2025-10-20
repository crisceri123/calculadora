Ext.define('CalculadoraApp.view.main.MainModel', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.main',
    
    data: {
        displayValue: '0', 
        
        calculationSequence: [], 
        
        lastEventWasCalculation: false 
    }
});
