
Ext.define('CalculadoraApp.Application', { 
    extend: 'Ext.app.Application',

   
    name: 'CalculadoraApp',

    quickTips: false,
    platformConfig: {
        desktop: {
            quickTips: true
        }
    },

    launch: function () {
        console.log('CalculadoraApp se ha iniciado correctamente.');
    },
    
    onAppUpdate: function () {
        Ext.Msg.confirm('Actualización de la Aplicación', 'Esta aplicación tiene una actualización, ¿quieres recargarla?',
            function (choice) {
                if (choice === 'yes') {
                    window.location.reload();
                }
            }
        );
    }
});
