const { onDocumentUpdated } = require("firebase-functions/v2/firestore");
const admin = require("firebase-admin");
const axios = require("axios");

admin.initializeApp();

exports.generateGSTInvoice = onDocumentUpdated("bookings/{bookingId}", async (event) => {

    const beforeData = event.data.before.data();
    const afterData = event.data.after.data();

    if (beforeData.status !== "finished" && afterData.status === "finished") {

        const name = afterData.name;
        const bookingAmount = afterData.bookingAmount;
        const customerState = afterData.customerState;
        const salonState = afterData.salonState;

        const GST_RATE = 18;
        const gstAmount = (bookingAmount * GST_RATE) / 100;

        let CGST = 0;
        let SGST = 0;
        let IGST = 0;

        if (customerState === salonState) {
            CGST = gstAmount / 2;
            SGST = gstAmount / 2;
        } else {
            IGST = gstAmount;
        }

        const invoice = {
            customerName: name,
            bookingAmount: bookingAmount,
            gstAmount: gstAmount,
            CGST: CGST,
            SGST: SGST,
            IGST: IGST,
            createdAt: new Date()
        };

        await admin.firestore().collection("invoices").add(invoice);

        console.log("Invoice generated:", invoice);

        try {
            const response = await axios.post(
                "https://jsonplaceholder.typicode.com/posts",
                invoice
            );

            console.log("GST API response:", response.data);
        } catch (error) {
            console.error("GST API error:", error);
        }
    }

});