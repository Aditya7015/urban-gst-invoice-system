# Automated GST Invoicing System

This project implements an automated GST invoicing system using **Firebase Firestore** and **Firebase Cloud Functions**.

The system automatically generates GST invoices when the booking status changes to **finished**.

## Architecture

Customer Booking → Firestore → Cloud Function Trigger → GST Calculation → Invoice Generation → GST API Call

## Technologies Used

- Node.js
- Firebase Firestore
- Firebase Cloud Functions
- Axios (API integration)

## Firestore Structure

### bookings collection

Example document

{
name: "Aditya",
bookingAmount: 1000,
status: "finished",
customerState: "Delhi",
salonState: "Delhi"
}


### invoices collection

Generated automatically


{
customerName: "Aditya",
bookingAmount: 1000,
gstAmount: 180,
CGST: 90,
SGST: 90,
IGST: 0
}


## GST Calculation Logic

If seller state == buyer state


CGST = GST / 2
SGST = GST / 2


Else


IGST = GST


## Event Driven Flow

1. Booking document created in Firestore
2. Booking status updated to **finished**
3. Firebase Cloud Function triggered
4. GST calculated
5. Invoice generated
6. GST API request sent

## Testing

The system was tested using **Firebase Emulator Suite**.
