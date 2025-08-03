package org.nasurudeen.sms_backend.controller;

import lombok.AllArgsConstructor;

import org.nasurudeen.sms_backend.dto.StudentDto;
import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
// import org.springframework.web.bind.annotation.RequestBody;
// import org.springframework.web.bind.annotation.RequestMapping;
// import org.springframework.web.bind.annotation.RestController;
// import org.springframework.web.bind.annotation.CrossOrigin;
// import org.springframework.web.bind.annotation.PathVariable;
import org.nasurudeen.sms_backend.service.StudentService;

@CrossOrigin(origins="http://localhost:5173")
@AllArgsConstructor
@RestController
@RequestMapping("/api/students")
public class StudentController {
    @Autowired
    private StudentService studentService;

    //build add student REST api
    @PostMapping("/register")
    public ResponseEntity<StudentDto> createStudent(@RequestBody StudentDto studentDto){  //registerStudent
        StudentDto savedStudent= studentService.createStudent(studentDto);
        return ResponseEntity.ok(savedStudent);
    }

    @PostMapping("/login")
    public ResponseEntity<StudentDto> loginStudent(@RequestBody StudentDto studentDto){  
        return ResponseEntity.ok(studentService.loginStudent(studentDto.getEmailId(),studentDto.getPassword()));
    }

    @PutMapping("/{emailId}/update")
    public ResponseEntity<StudentDto> updateStudent(@PathVariable String emailId,@RequestBody StudentDto studentDto){  
        return ResponseEntity.ok(studentService.updateStudent(emailId,studentDto));
    }

    @PutMapping("/{emailId}/full-update")
    public ResponseEntity<StudentDto> updateFullStudent(@PathVariable String emailId,@RequestBody StudentDto studentDto){  
        return ResponseEntity.ok(studentService.updateFullProfile(emailId,studentDto));
    }

    @GetMapping("/{emailId}")
    public ResponseEntity<StudentDto> getStudent(@PathVariable String emailId){  
        return studentService.getStudentByEmail(emailId).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

}
