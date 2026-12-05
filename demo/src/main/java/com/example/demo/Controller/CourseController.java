
package com.example.demo.Controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;

import com.example.demo.Model.Course;
import com.example.demo.Service.CourseService;

@RestController
@RequestMapping("/api/courses")

@CrossOrigin(origins = "*")

public class CourseController {

    private final CourseService service;

    public CourseController(CourseService service) {
        this.service = service;
    }

    // POST - Create Course
    @PostMapping
    public ResponseEntity<Course> createCourse(
            @RequestBody Course course) {

        Course savedCourse = service.createCourse(course);

        return new ResponseEntity<>(
                savedCourse, HttpStatus.CREATED);
    }

    // GET - Get All Courses
    @GetMapping
    public ResponseEntity<List<Course>> getAllCourses() {

        return ResponseEntity.ok(service.getAllCourses());
    }

    // GET - Get Course By ID
    @GetMapping("/{id}")
    public ResponseEntity<Course> getCourseById(
            @PathVariable Long id) {

        return ResponseEntity.ok(service.getCourseById(id));
    }

    // PUT - Update Course
    @PutMapping("/{id}")
    public ResponseEntity<Course> updateCourse(
            @PathVariable Long id,
            @RequestBody Course course) {

        return ResponseEntity.ok(
                service.updateCourse(id, course));
    }

    // DELETE - Delete Course
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteCourse(
            @PathVariable Long id) {

        service.deleteCourse(id);

        return ResponseEntity.ok("Course deleted successfully");
    }
}
