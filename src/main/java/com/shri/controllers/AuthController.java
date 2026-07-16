package com.shri.controllers;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.shri.Security.JwtTokenHelper;
import com.shri.entity.User;
import com.shri.exceptions.ApiException;
import com.shri.payload.JwtAuthRequest;
import com.shri.payload.JwtAuthResponse;
import com.shri.payload.UserDto;
import com.shri.service.UserService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {
	
	 
@Autowired
	private UserService userService;
	
    @Autowired
    private JwtTokenHelper jwtTokenHelper;

    @Autowired
    private UserDetailsService userDetailsService;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private ModelMapper mapper;

    // ✅ LOGIN API
    @PostMapping("/login")
    public ResponseEntity<JwtAuthResponse> createToken(@RequestBody JwtAuthRequest request) throws Exception {

    
        // 1️⃣ Authenticate
        this.authenticate(request.getEmail(), request.getPassword());

        // 2️⃣ Load user
        UserDetails userDetails = this.userDetailsService.loadUserByUsername(request.getEmail());

        // 3️⃣ Generate token
        String token = this.jwtTokenHelper.generateToken(userDetails);

        // 4️⃣ Prepare response
        JwtAuthResponse response = new JwtAuthResponse();
        response.setToken(token);
        response.setUser(this.mapper.map((User) userDetails, UserDto.class));

        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    // ✅ Authentication Method
    private void authenticate(String username, String password) throws Exception {

        UsernamePasswordAuthenticationToken authToken =
                new UsernamePasswordAuthenticationToken(username, password);

        try {
            this.authenticationManager.authenticate(authToken);
        } catch (BadCredentialsException e) {
            throw new ApiException("Invalid username or password !!");
        }
    }
    // for register
	@PostMapping("/register")
	public ResponseEntity<UserDto> registerUser(@Valid @RequestBody UserDto userDto) {
		UserDto registeredUser = this.userService.registerNewUser(userDto);
		return new ResponseEntity<UserDto>(registeredUser, HttpStatus.CREATED);
	}
}
