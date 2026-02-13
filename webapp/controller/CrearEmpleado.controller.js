sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast",
  "sap/m/MessageBox"
], function (Controller, MessageToast, MessageBox) {
  "use strict";
  var oComponet, oModelEmployee;

  return Controller.extend("logali.gestiondeempleados.controller.CrearEmpleado", {

    onInit: function () {
      this._employeeType = null;
      oComponet = this.getOwnerComponent()
      oModelEmployee = oComponet.getModel("employeeModel")
      const oRouter = this.getOwnerComponent().getRouter();
      oRouter.getRoute("RouteCrearEmpleado").attachMatched(this._onRouteMatched, this);

    },
  


    _onRouteMatched: function () {
      this._resetWizard(true);
    },

    // =========================
    //  STEP 1 - Tipo empleado
    // =========================
    onTipoChange: function (oEvent) {
     const oItem = oEvent.getSource();
      //if (!oItem) return;

      const sType = oItem.getKey(); // 0 | 1 | 2
      //this._employeeType = sType;
      oModelEmployee.setProperty("/Employee/Type", sType)
      //const sType = oModelEmployee.getProperty("/Employee/Type")
      // Mostrar Step 2
      const oStepDatos = this.byId("wizEmpleadoStep");
      oStepDatos.setVisible(true);

      // Validar Step 1 + avanzar
      const oWizard = this.byId("CreateEmployeeWizard");
      const oStepTipo = this.byId("EmployeeTypeStep");

      // Aplicar reglas visuales/valores según tipo
      this._applyTypeRules(sType);
      oWizard.validateStep(oStepTipo);
      oWizard.nextStep();



      // Revalidar step 2 (por si oculta campos)
      //this.additionalInfoValidation();

      MessageToast.show("Tipo seleccionado: " + oItem.getText());
    },

    _applyTypeRules: function (sType) {
      const oStepDatos = this.byId("wizEmpleadoStep");
      const oSlSalary = this.byId("slSalary");
      // Ajustar título
      switch (sType) {
        case "0":
          oStepDatos.setTitle("Datos del Empleado - Interno");
          // Salario anual: 12k–80k default 24k
          oSlSalary.setMin(12000);
          oSlSalary.setMax(80000);
          oSlSalary.setStep(1000);
          oSlSalary.setValue(24000);
          break;

        case "2":
          oStepDatos.setTitle("Datos del Empleado - Gerente");
          oSlSalary.setMin(50000);
          oSlSalary.setMax(200000);
          oSlSalary.setStep(10000);
          oSlSalary.setValue(70000);
          break;

        case "1":
          oStepDatos.setTitle("Datos del Empleado - Autónomo");
          // Precio diario: 100–2000 default 400
          oSlSalary.setMin(100);
          oSlSalary.setMax(2000);
          oSlSalary.setStep(100);
          oSlSalary.setValue(400);
          break;

        default:
          oStepDatos.setTitle("Datos del Empleado");
      }
    },

    // =========================
    // Validaciones Step 2
    // =========================
    additionalInfoValidation: function () {
      const oWizard = this.byId("CreateEmployeeWizard");
      const oStep2 = this.byId("wizEmpleadoStep");

      const oNombre = this.byId("inNombre");
      const oApellido = this.byId("inApellido");
      const oFecha = this.byId("dpIncorp");
      const oDni = this.byId("inDni");
      const oCif = this.byId("inCIF");

      // Nombre y apellido obligatorios siempre
      const bNombreOK = this._requiredText(oNombre, 2);
      const bApellidoOK = this._requiredText(oApellido, 2);

      // Fecha obligatoria
      const bFechaOK = this._requiredDate(oFecha);

      // DNI/CIF depende del tipo
      let bDocOK = true;
      if (this._employeeType === "INT" || this._employeeType === "GER") {
        bDocOK = this._validateDni(oDni);
      } else if (this._employeeType === "AUT") {
        bDocOK = this._validateCif(oCif);
      }

      const bAllOK = bNombreOK && bApellidoOK && bFechaOK && bDocOK;

      if (bAllOK) {
        oWizard.validateStep(oStep2);
      } else {
        oWizard.invalidateStep(oStep2);
      }
    },

    // DNI: solo 8 dígitos (puedes luego agregar la letra si tu PDF lo pide)
    onDniLiveChange: function (oEvent) {
      const oInput = oEvent.getSource();
      const v = (oInput.getValue() || "").replace(/\D/g, "").slice(0, 8);
      oInput.setValue(v);
      this.additionalInfoValidation();
    },

    // CIF: por ahora alfanumérico max 9 (ajustable)
    onCifLiveChange: function (oEvent) {
      const oInput = oEvent.getSource();
      let v = (oInput.getValue() || "").toUpperCase().replace(/[^0-9A-Z]/g, "").slice(0, 9);
      oInput.setValue(v);
      this.additionalInfoValidation();
    },

    // =========================
    // Step final del Wizard
    // =========================
    wizardCompletedHandler: function () {
      // 1) Guardar en el modelo global "employee"
     // const oEmployee = this.getOwnerComponent().getModel("employee");

     // const sType = this._employeeType || "";
     // oEmployee.setProperty("/type", sType);

      //oEmployee.setProperty("/nombre", this.byId("inNombre").getValue().trim());
     /// oEmployee.setProperty("/apellido", this.byId("inApellido").getValue().trim());
     // oEmployee.setProperty("/dni", (this.byId("inDni").getValue() || "").trim());
     // oEmployee.setProperty("/cif", (this.byId("inCIF").getValue() || "").trim());
      //oEmployee.setProperty("/fechaIncorp", this.byId("dpIncorp").getDateValue());

      // sliders (si los tienes con id)
    //  const oSal = this.byId("slSalary");
     // if (oSal) oEmployee.setProperty("/salarioAnual", oSal.getValue());

    //  const oDaily = this.byId("slDaily");
    //  if (oDaily) oEmployee.setProperty("/precioDiario", oDaily.getValue());

      // 2) Navegar a Revisión
      this.getOwnerComponent().getRouter().navTo("RouteRevision");
    },
    onReview: function () {
      // 1) Revalidar antes de ir
      this.additionalInfoValidation();

      const oWizard = this.byId("CreateProductWizard");
      const oStep2 = this.byId("wizEmpleadoStep");

      if (oWizard && oStep2 && !oWizard.isStepValidated(oStep2)) {
        sap.m.MessageToast.show("Completa los campos obligatorios antes de revisar.");
        return;
      }

      // 2) Guardar en modelo global employee
      const oEmployee = this.getOwnerComponent().getModel("employee");
      if (!oEmployee) {
        sap.m.MessageToast.show("Falta el modelo 'employee' en Component.js");
        return;
      }

      oEmployee.setProperty("/type", this._employeeType || "");
      oEmployee.setProperty("/nombre", (this.byId("inNombre").getValue() || "").trim());
      oEmployee.setProperty("/apellido", (this.byId("inApellido").getValue() || "").trim());

      oEmployee.setProperty("/dni", (this.byId("inDni").getValue() || "").trim());
      oEmployee.setProperty("/cif", (this.byId("inCIF").getValue() || "").trim());

      const oSal = this.byId("slSalary");
      if (oSal) oEmployee.setProperty("/salarioAnual", oSal.getValue());

      const oDaily = this.byId("slDaily");
      if (oDaily) oEmployee.setProperty("/precioDiario", oDaily.getValue());

      const dFecha = this.byId("dpIncorp").getDateValue();
      oEmployee.setProperty("/fechaIncorp", dFecha ? dFecha.toISOString().slice(0, 10) : "");

      oEmployee.setProperty("/comentario", (this.byId("taComment").getValue() || "").trim());

      // (Adjuntos luego lo conectamos bien, por ahora dejamos vacío)
      // oEmployee.setProperty("/adjuntos", []);

      // 3) Navegar a Revisión
      this.getOwnerComponent().getRouter().navTo("RouteRevision");
    },



    // =========================
    // Cancelar con confirmación
    // =========================
    onCancelar: function () {
      MessageBox.confirm("¿Deseas cancelar? Se perderán los datos ingresados.", {
        actions: [MessageBox.Action.YES, MessageBox.Action.NO],
        emphasizedAction: MessageBox.Action.NO,
        onClose: (sAction) => {
          if (sAction === MessageBox.Action.YES) {
            this._resetWizard(true);
            this.getOwnerComponent().getRouter().navTo("RouteView1", {}, true);
          }
        }
      });
    },

    // =========================
    // Helpers
    // =========================
    _resetWizard: function (bHard) {
      this._employeeType = null;

      const oWizard = this.byId("CreateEmployeeWizard");
      const oStep2 = this.byId("wizEmpleadoStep");

      if (oWizard) {
        oWizard.discardProgress(this.byId("EmployeeTypeStep"));
      }
      if (oStep2) {
        oStep2.setVisible(false);
      }

      if (bHard) {
        this._resetInputs();
      }
    },

    _resetInputs: function () {
      const aIds = ["inNombre", "inApellido", "inDni", "inCIF", "dpIncorp"];
      aIds.forEach((id) => {
        const o = this.byId(id);
        if (!o) return;
        if (o.setValue) o.setValue("");
        if (o.setDateValue) o.setDateValue(null);
        this._clearFieldState(o);
      });
    },

    _setVisible: function (oControl, bVisible) {
      if (oControl && oControl.setVisible) oControl.setVisible(bVisible);
    },

    _clearFieldState: function (oInput) {
      if (oInput && oInput.setValueState) {
        oInput.setValueState("None");
        oInput.setValueStateText("");
      }
    },

    _requiredText: function (oInput, minLen) {
      if (!oInput) return false;
      const v = (oInput.getValue() || "").trim();
      if (v.length < (minLen || 1)) {
        oInput.setValueState("Error");
        oInput.setValueStateText("Campo obligatorio");
        return false;
      }
      oInput.setValueState("None");
      return true;
    },

    _requiredDate: function (oDatePicker) {
      if (!oDatePicker) return false;
      const d = oDatePicker.getDateValue();
      if (!d) {
        oDatePicker.setValueState("Error");
        oDatePicker.setValueStateText("Selecciona una fecha");
        return false;
      }
      oDatePicker.setValueState("None");
      return true;
    },

    _validateDni: function (oInput) {
      if (!oInput) return false;
      const v = (oInput.getValue() || "").trim();
      if (!/^\d{8}$/.test(v)) {
        oInput.setValueState("Error");
        oInput.setValueStateText("DNI inválido (8 dígitos)");
        return false;
      }
      oInput.setValueState("None");
      return true;
    },

    _validateCif: function (oInput) {
      if (!oInput) return false;
      const v = (oInput.getValue() || "").trim();
      if (v.length < 8) {
        oInput.setValueState("Error");
        oInput.setValueStateText("CIF inválido");
        return false;
      }
      oInput.setValueState("None");
      return true;
    }

  });
});
