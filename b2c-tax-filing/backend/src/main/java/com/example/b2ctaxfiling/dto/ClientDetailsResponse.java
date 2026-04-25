package com.example.b2ctaxfiling.dto;

import java.util.List;

public class ClientDetailsResponse {

    private PersonalDetailsResponse personalDetails;
    private EmployeeDetailsResponse employeeDetails;
    private PaymentDetailsResponse paymentDetails;
    private List<FilingStatusResponse> filingStatuses;

    public ClientDetailsResponse(PersonalDetailsResponse personalDetails,
                                  EmployeeDetailsResponse employeeDetails,
                                  PaymentDetailsResponse paymentDetails,
                                  List<FilingStatusResponse> filingStatuses) {
        this.personalDetails = personalDetails;
        this.employeeDetails = employeeDetails;
        this.paymentDetails = paymentDetails;
        this.filingStatuses = filingStatuses;
    }

    public PersonalDetailsResponse getPersonalDetails() { return personalDetails; }
    public EmployeeDetailsResponse getEmployeeDetails() { return employeeDetails; }
    public PaymentDetailsResponse getPaymentDetails() { return paymentDetails; }
    public List<FilingStatusResponse> getFilingStatuses() { return filingStatuses; }
}
