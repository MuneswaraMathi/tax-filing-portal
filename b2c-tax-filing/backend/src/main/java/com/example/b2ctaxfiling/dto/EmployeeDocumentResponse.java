package com.example.b2ctaxfiling.dto;

public class EmployeeDocumentResponse {

    private Long id;
    private String fileName;
    private String contentType;

    public EmployeeDocumentResponse(Long id, String fileName, String contentType) {
        this.id = id;
        this.fileName = fileName;
        this.contentType = contentType;
    }

    public Long getId() { return id; }
    public String getFileName() { return fileName; }
    public String getContentType() { return contentType; }
}
