sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("logali.gestiondeempleados.controller.VerEmpleado", {
        onInit() {
              var oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("RouteVerEmpleado").attachMatched(function(oEvent) {
               // this._selectItemWithId(oEvent.getParameter("arguments").id);
            }, this);
        },
        onVerEmpleados(){
              var oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("RouteVerEmpleado").attachMatched(function(oEvent) {
               // this._selectItemWithId(oEvent.getParameter("arguments").id);
            }, this);
        }
    });
});