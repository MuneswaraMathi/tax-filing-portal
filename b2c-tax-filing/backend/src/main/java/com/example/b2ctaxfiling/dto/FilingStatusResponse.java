package com.example.b2ctaxfiling.dto;

public class FilingStatusResponse {

    private Long id;
    private String email;
    private String mobileNumber;
    private String filingYear;
    private String status;
    private String description;
    private String filingDate;

    public FilingStatusResponse(Long id, String email, String mobileNumber,
                                String filingYear, String status, String description,
                                String filingDate) {
        this.id = id;
        this.email = email;
        this.mobileNumber = mobileNumber;
        this.filingYear = filingYear;
        this.status = status;
        this.description = description;
        this.filingDate = filingDate;
    }

    public Long getId() { return id; }
    public String getEmail() { return email; }
    public String getMobileNumber() { return mobileNumber; }
    public String getFilingYear() { return filingYear; }
    public String getStatus() { return status; }
    public String getDescription() { return description; }
    public String getFilingDate() { return filingDate; }
}
