package com.example.b2ctaxfiling.model;

import jakarta.persistence.*;
import java.io.Serializable;

@Entity
@Table(name = "employee_documents")
public class EmployeeDocument implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "employee_details_id", nullable = false)
    private EmployeeDetails employeeDetails;

    @Column(nullable = false)
    private String fileName;

    @Column(nullable = false)
    private String contentType;

    @Column(nullable = false, columnDefinition = "bytea")
    private byte[] data;

    public EmployeeDocument() {}

    public EmployeeDocument(EmployeeDetails employeeDetails, String fileName, String contentType, byte[] data) {
        this.employeeDetails = employeeDetails;
        this.fileName = fileName;
        this.contentType = contentType;
        this.data = data;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public EmployeeDetails getEmployeeDetails() { return employeeDetails; }
    public void setEmployeeDetails(EmployeeDetails employeeDetails) { this.employeeDetails = employeeDetails; }

    public String getFileName() { return fileName; }
    public void setFileName(String fileName) { this.fileName = fileName; }

    public String getContentType() { return contentType; }
    public void setContentType(String contentType) { this.contentType = contentType; }

    public byte[] getData() { return data; }
    public void setData(byte[] data) { this.data = data; }
}
