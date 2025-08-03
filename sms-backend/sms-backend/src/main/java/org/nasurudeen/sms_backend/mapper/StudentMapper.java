package org.nasurudeen.sms_backend.mapper;

import org.nasurudeen.sms_backend.dto.StudentDto;
import org.nasurudeen.sms_backend.entity.Student;

public class StudentMapper {
    public static StudentDto mapToStudentDto(Student student){
        return new StudentDto(
                student.getId(),
                student.getUserName(),
                student.getEmailId(),
                student.getPassword(),
                student.getRegNo(),
                student.getDob(),
                student.getDept(),
                student.getYearOfStudy(),
                student.getPhoneNo(),
                student.getAdhaarNo(),
                student.getAddress()
                );
    }
    public static Student mapToStudent(StudentDto studentDto){
        return new Student(
                studentDto.getId(),
                studentDto.getUserName(),
                studentDto.getEmailId(),
                studentDto.getPassword(),
                studentDto.getRegNo(),
                studentDto.getDob(),
                studentDto.getDept(),
                studentDto.getYearOfStudy(),
                studentDto.getPhoneNo(),
                studentDto.getAdhaarNo(),
                studentDto.getAddress()
        );
    }
}
