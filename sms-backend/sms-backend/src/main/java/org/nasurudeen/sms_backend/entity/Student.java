package org.nasurudeen.sms_backend.entity;
import java.time.LocalDate;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
 
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name="students")
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name="user_name")
    private String userName;
    @Column(name="email_id",nullable = false,unique = true)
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
