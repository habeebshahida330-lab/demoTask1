
package com.example.demo.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.DAO.CourseDAO;
import com.example.demo.Model.Course;

@Service
public class CourseService {

    private final CourseDAO dao;

    public CourseService(CourseDAO dao) {
        this.dao = dao;
    }

    // Create Course
    public Course createCourse(Course course) {
        return dao.save(course);
    }

    // Get All Courses
    public List<Course> getAllCourses() {
        return dao.findAll();
    }

    // Get Course By ID
    public Course getCourseById(Long id) {
        return dao.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Course not found with ID: " + id));
    }

    // Update Course
    public Course updateCourse(Long id, Course course) {

        Course existingCourse = getCourseById(id);

        existingCourse.setCourseName(course.getCourseName());
        existingCourse.setCourseCode(course.getCourseCode());
        existingCourse.setDuration(course.getDuration());
        existingCourse.setFees(course.getFees());
        existingCourse.setInstructorName(course.getInstructorName());
        existingCourse.setDescription(course.getDescription());

        return dao.save(existingCourse);
    }

    // Delete Course
    public void deleteCourse(Long id) {
        getCourseById(id);
        dao.deleteById(id);
    }
}
