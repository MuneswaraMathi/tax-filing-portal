package com.example.b2ctaxfiling.dto;

public class PersonalDetailsResponse {

    private Long id;
    private String fullName;
    private String address;
    private String companyName;
    private String mobileNumber;
    private String email;

    public PersonalDetailsResponse(Long id, String fullName, String address,
                                   String companyName, String mobileNumber, String email) {
        this.id = id;
        this.fullName = fullName;
        this.address = address;
        this.companyName = companyName;
        this.mobileNumber = mobileNumber;
        this.email = email;
    }

    public Long getId() { return id; }
    public String getFullName() { return fullName; }
    public String getAddress() { return address; }
    public String getCompanyName() { return companyName; }
    public String getMobileNumber() { return mobileNumber; }
    public String getEmail() { return email; }
}
