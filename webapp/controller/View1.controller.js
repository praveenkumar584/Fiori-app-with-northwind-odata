sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/m/MessageToast"
], (Controller,Filter, FilterOperator, MessageToast) => {
    "use strict";

    return Controller.extend("ztasktablenwodata.controller.View1", {
        onInit() {
            const oModel = new sap.ui.model.odata.v2.ODataModel("/V2/Northwind/Northwind.svc/");
            this.getView().setModel(oModel);
        },
       onSearch: function (oEvent)
       {
            var sQuery = oEvent.getSource().getValue();
            var oTable = this.byId("_IDGenTable");
            var oBinding = oTable.getBinding("items");
            if (!sQuery)
            {
                oBinding.filter([]);
                return;
            }
            var aFilters = [
                new sap.ui.model.Filter("FirstName", sap.ui.model.FilterOperator.Contains, sQuery),
                new sap.ui.model.Filter("LastName", sap.ui.model.FilterOperator.Contains, sQuery),
                new sap.ui.model.Filter("Title", sap.ui.model.FilterOperator.Contains, sQuery)
            ];
            var oFinalFilter = new sap.ui.model.Filter({
                filters: aFilters,
                and: false
            });
            oBinding.filter(oFinalFilter, "Application");
        },
        onRefresh: function ()
        {
            const oModel = this.getView().getModel();
            oModel.refresh(true);
            MessageToast.show("Data refreshed!");
        },
    });
});