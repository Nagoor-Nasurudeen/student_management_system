package org.nasurudeen.sms_backend.repository;

import org.nasurudeen.sms_backend.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
public interface StudentRepository extends JpaRepository<Student,Long> {
    Optional<Student> findByEmailId(String emailId); //jpa automatically recognises and implements select * from students wherer email_id=?
}// as StudentRepo extends JPARepo it can perform CRUD on Student Entity
