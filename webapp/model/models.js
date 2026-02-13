sap.ui.define([
    "sap/ui/model/json/JSONModel",
    "sap/ui/Device"
],
    function (JSONModel, Device) {
        "use strict";

        return {
            /**
             * Provides runtime information for the device the UI5 app is running on as a JSONModel.
             * @returns {sap.ui.model.json.JSONModel} The device model.
             */
            createDeviceModel: function () {
                var oModel = new JSONModel(Device);
                oModel.setDefaultBindingMode("OneWay");
                return oModel;
            },
            createEmployeeModel: function () {
                var oModel = new JSONModel({
                    Employee: {
                        EmployeeId: "",
                        SapId: "",
                        Type: "0",
                        FirstName: "",
                        LastName: "",
                        Dni: "",
                        CreationDate: null,   // o "" si tu backend lo exige como string
                        Comments: "",
                        UserToSalary: [{}]
                    },
                    ui: {
                        busy: false
                    }
                });

                oModel.setDefaultBindingMode("TwoWay")
                return oModel;

            }
        };

    });