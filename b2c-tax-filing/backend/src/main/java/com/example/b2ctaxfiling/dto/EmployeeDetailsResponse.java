package com.example.b2ctaxfiling.dto;

import java.util.List;

public class EmployeeDetailsResponse {

    private Long id;
    private String companyName;
    private String taxFilingYear;
    private List<EmployeeDocumentResponse> documents;

    public EmployeeDetailsResponse(Long id, String companyName, String taxFilingYear,
                                   List<EmployeeDocumentResponse> documents) {
        this.id = id;
        this.companyName = companyName;
        this.taxFilingYear = taxFilingYear;
        this.documents = documents;
    }

    public Long getId() { return id; }
    public String getCompanyName() { return companyName; }
    public String getTaxFilingYear() { return taxFilingYear; }
    public List<EmployeeDocumentResponse> getDocuments() { return documents; }
}
