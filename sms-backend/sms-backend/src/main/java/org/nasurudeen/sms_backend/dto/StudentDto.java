package org.nasurudeen.sms_backend.dto;

import java.time.LocalDate;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class StudentDto {    // database transfer objects
    private Long id;
    private String userName;
    private String emailId;
    private String password;
     private String regNo;
    private LocalDate dob;
    private String dept;
    private String yearOfStudy;
    private String phoneNo;
    private String adhaarNo;
    private String address;

}
