sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast",
  "sap/m/MessageBox"
], function (Controller, MessageToast, MessageBox) {
  "use strict";

  return Controller.extend("logali.gestiondeempleados.controller.Revision", {

    onInit: function () {
      // Nada especial, la vista lee del modelo global employee
    },

    // Editar -> vuelves al Wizard (aún no saltamos a un step exacto)
    onEditarTipo: function () {
      this.getOwnerComponent().getRouter().navTo("RouteCrearEmpleado");
      // Extra (más pro): guardar "stepToGo" en modelo y en CrearEmpleado saltar al step 1
    },

    onEditarDatos: function () {
      this.getOwnerComponent().getRouter().navTo("RouteCrearEmpleado");
      // Extra pro: saltar al step 2
    },

    onEditarAdicional: function () {
      this.getOwnerComponent().getRouter().navTo("RouteCrearEmpleado");
      // Extra pro: saltar al step 3
    },

    // Guardar -> aquí luego llamas a CAP / destino SAP
    onGuardar: function () {
      const oEmployee = this.getOwnerComponent().getModel("employee").getData();

      // Por ahora: simulación
      MessageBox.success("Empleado guardado (simulado). Luego aquí llamaremos al servicio CAP/SAP.", {
        onClose: () => {
          // Ejemplo: volver al menú
          this.getOwnerComponent().getRouter().navTo("RouteView1", {}, true);
        }
      });

      // En tu PDF: aquí sería
      // 1) POST a SAP/CAP
      // 2) recibes ID nuevo
      // 3) reenvías adjuntos
    },

    onCancelar: function () {
      MessageBox.confirm("¿Cancelar revisión? Se perderán los datos.", {
        actions: [MessageBox.Action.YES, MessageBox.Action.NO],
        emphasizedAction: MessageBox.Action.NO,
        onClose: (sAction) => {
          if (sAction === MessageBox.Action.YES) {
            this.getOwnerComponent().getRouter().navTo("RouteView1", {}, true);
          }
        }
      });
    }

  });
});
