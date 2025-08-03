package org.nasurudeen.sms_backend.service;

import java.util.Optional;

import org.nasurudeen.sms_backend.dto.StudentDto;

public interface StudentService  {
    StudentDto createStudent(StudentDto studentDto);
    StudentDto loginStudent(String emailId,String password);
    StudentDto updateStudent(String emailId,StudentDto studentDto);
    StudentDto updateFullProfile(String emailId,StudentDto studentDto);
    Optional<StudentDto> getStudentByEmail(String emailId);
}
