sap.ui.define([
    "sap/ui/core/UIComponent",
    "logali/gestiondeempleados/model/models",
    "sap/ui/model/json/JSONModel"
], (UIComponent, models, JSONModel) => {
    "use strict";

    return UIComponent.extend("logali.gestiondeempleados.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            // Base init
            UIComponent.prototype.init.apply(this, arguments);


            this.setModel(models.createDeviceModel(), "device");

            this.setModel(models.createEmployeeModel(), "employeeModel");

            // Router
            this.getRouter().initialize();
        }
    });
});
