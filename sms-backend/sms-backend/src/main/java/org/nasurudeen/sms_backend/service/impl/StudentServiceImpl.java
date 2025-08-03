package org.nasurudeen.sms_backend.service.impl;
import lombok.AllArgsConstructor;

import java.util.Optional;

import org.nasurudeen.sms_backend.dto.StudentDto;
import org.nasurudeen.sms_backend.entity.Student;
import org.nasurudeen.sms_backend.mapper.StudentMapper;
import org.nasurudeen.sms_backend.repository.StudentRepository;
import org.nasurudeen.sms_backend.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.nasurudeen.sms_backend.exception.ResourceNotFoundException;
import org.nasurudeen.sms_backend.exception.InvalidCredentialException;

@Service
@AllArgsConstructor
public class StudentServiceImpl implements StudentService {
    @Autowired
    private StudentRepository studentRepository;
    @Override
    public StudentDto createStudent(StudentDto studentDto){
        Student student= StudentMapper.mapToStudent(studentDto);
        Student savedStudent=studentRepository.save(student);
        return StudentMapper.mapToStudentDto(savedStudent);
    }
    public StudentDto loginStudent(String emailId,String password){
        Student student=studentRepository.findByEmailId(emailId).orElseThrow(()->new ResourceNotFoundException("Student is not found for the given email id : "+emailId));
        if(!student.getPassword().equals(password)){
            throw new InvalidCredentialException("Invalid password");
        }
        return StudentMapper.mapToStudentDto(student);
    }

    public StudentDto updateStudent(String emailId,StudentDto studentDto){
        Student student= studentRepository.findByEmailId(emailId).orElseThrow(()-> new ResourceNotFoundException("Student is not found for the given email id : "+emailId));
        student.setPhoneNo(studentDto.getPhoneNo());
        student.setEmailId(studentDto.getEmailId());
        student.setAddress(studentDto.getAddress());
        return StudentMapper.mapToStudentDto(studentRepository.save(student));

    }

    public StudentDto updateFullProfile(String emailId,StudentDto studentDto){
        Student student= studentRepository.findByEmailId(emailId).orElseThrow(()-> new ResourceNotFoundException("Student is not found for the given email id : "+emailId));
        student.setUserName(studentDto.getUserName());
        student.setRegNo(studentDto.getRegNo());
        student.setDob(studentDto.getDob());
        student.setDept(studentDto.getDept());
        student.setYearOfStudy(studentDto.getYearOfStudy());
        student.setPhoneNo(studentDto.getPhoneNo());
        student.setAdhaarNo(studentDto.getAdhaarNo());
        student.setAddress(studentDto.getAddress());
        return StudentMapper.mapToStudentDto(studentRepository.save(student));

    }
    public Optional<StudentDto> getStudentByEmail(String emailId){
        return studentRepository.findByEmailId(emailId).map(StudentMapper::mapToStudentDto);
    }
}
