/** @odoo-module */
import { PosStore } from "@point_of_sale/app/store/pos_store";
import { OrderReceipt } from "@point_of_sale/app/screens/receipt_screen/receipt/order_receipt";
import { Orderline } from "@point_of_sale/app/generic_components/orderline/orderline";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { patch } from "@web/core/utils/patch";

// Patch PosStore printReceipt to include UUID  
patch(PosStore.prototype, {
    orderExportForPrinting(order) {
        const result = super.orderExportForPrinting(order);
        // console.log(order)
        // Add UUID to the exported data
        result.orderUuid = order.uuid;
        // console.log('PosStore - orderExportForPrinting with UUID:', this.selectedOrderUuid);
        return result;
    }
});


patch(OrderReceipt.prototype, {
    setup() {
        console.log('Setting up: OrderReceipt v5')
        super.setup();
        this.pos = usePos();
        
        const orderUuid = this.props.data?.orderUuid;
        
        if (orderUuid) {
            // Get the full order from the store using UUID
            // window.posOdersModel = this.pos.models['pos.order'];
            this.props.fullOrder = this.pos.models['pos.order'].getBy("uuid",  orderUuid);
            this.props.receipt = this.props.fullOrder.export_for_printing()
            console.log('OrderReceipt - this.props.receipt:', this.props.receipt);
        }

        this.props.company_logo = `${window.location.origin}/web/image/res.company/${this.props.data.headerData.company.id}/logo`;


    }
});