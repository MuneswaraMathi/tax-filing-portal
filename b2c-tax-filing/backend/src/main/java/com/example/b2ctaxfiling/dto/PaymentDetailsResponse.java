package com.example.b2ctaxfiling.dto;

public class PaymentDetailsResponse {

    private Long id;
    private String fullName;
    private String mobileNumber;
    private String email;
    private String paymentDate;
    private String receiptFileName;
    private String receiptContentType;

    public PaymentDetailsResponse(Long id, String fullName, String mobileNumber, String email,
                                  String paymentDate, String receiptFileName, String receiptContentType) {
        this.id = id;
        this.fullName = fullName;
        this.mobileNumber = mobileNumber;
        this.email = email;
        this.paymentDate = paymentDate;
        this.receiptFileName = receiptFileName;
        this.receiptContentType = receiptContentType;
    }

    public Long getId() { return id; }
    public String getFullName() { return fullName; }
    public String getMobileNumber() { return mobileNumber; }
    public String getEmail() { return email; }
    public String getPaymentDate() { return paymentDate; }
    public String getReceiptFileName() { return receiptFileName; }
    public String getReceiptContentType() { return receiptContentType; }
}
