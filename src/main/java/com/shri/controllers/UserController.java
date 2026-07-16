package com.shri.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import com.shri.payload.ApiResponse;
import com.shri.payload.UserDto;
import com.shri.service.UserService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserService userService;

    // ✅ CREATE USER
    @PostMapping("/")
    public ResponseEntity<UserDto> createUser( @Valid @RequestBody UserDto userDto) {
        UserDto createdUser = this.userService.createUser(userDto);
        return new ResponseEntity<>(createdUser, HttpStatus.CREATED);
    }

    // ✅ UPDATE USER
    @PutMapping("/{id}")
    public ResponseEntity<UserDto> updateUser(
    		@Valid
            @RequestBody UserDto userDto,
            @PathVariable Integer id) {

        UserDto updatedUser = this.userService.updateUser(userDto, id);
        return ResponseEntity.ok(updatedUser);
    }
    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse> deleteUser(@PathVariable Integer id) {

        this.userService.deleteById(id);

        return ResponseEntity.ok(new ApiResponse("Delete successfully", true));
    }

    // ✅ GET SINGLE USER
    @GetMapping("/{id}")
    public ResponseEntity<UserDto> getUser(@PathVariable Integer id) {
        UserDto userDto = this.userService.getById(id);
        return ResponseEntity.ok(userDto);
    }

    // ✅ GET ALL USERS
    @GetMapping("/")
    public ResponseEntity<List<UserDto>> getAllUsers() {
        List<UserDto> users = this.userService.getAll();
        return ResponseEntity.ok(users);
    }
}