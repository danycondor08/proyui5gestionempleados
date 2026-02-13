sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("logali.gestiondeempleados.controller.View1", {
        onInit() {
        },
        onCreaEmpleados(){
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("RouteCrearEmpleado"); 

        },
        onVerEmpleados(){
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("RouteVerEmpleado"); 

        },
        onFirmarPedidos(){
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("RouteFirmaPedido"); 

        },
        onGoRevision: function () {
        this.getOwnerComponent().getRouter().navTo("RouteRevision");
        }

        });
});