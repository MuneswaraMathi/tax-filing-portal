package com.example.b2ctaxfiling.dto;

public class UserResponse {

    private Long id;
    private String fullName;
    private String login;
    private String mobileNumber;

    public UserResponse() {}

    public UserResponse(Long id, String fullName, String login, String mobileNumber) {
        this.id = id;
        this.fullName = fullName;
        this.login = login;
        this.mobileNumber = mobileNumber;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public String getLogin() { return login; }
    public void setLogin(String login) { this.login = login; }

    public String getMobileNumber() { return mobileNumber; }
    public void setMobileNumber(String mobileNumber) { this.mobileNumber = mobileNumber; }
}
