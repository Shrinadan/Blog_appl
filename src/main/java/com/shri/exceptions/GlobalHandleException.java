package com.shri.exceptions;



import java.util.HashMap;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import com.shri.payload.ApiResponse;

@RestControllerAdvice
public class GlobalHandleException
{
	

@ExceptionHandler(ResourceNotFoundException.class)
public ResponseEntity<ApiResponse> resourceNotFoundExceptionHandler(ResourceNotFoundException ex) {
	String message = ex.getMessage();
	ApiResponse apiResponse = new ApiResponse(message, false);
	return new ResponseEntity<ApiResponse>(apiResponse, HttpStatus.NOT_FOUND);

}
@ExceptionHandler(MethodArgumentNotValidException.class)
public ResponseEntity<Map<String, String>> handleValidation(MethodArgumentNotValidException ex) {

    Map<String, String> errors = new HashMap<>();

    ex.getBindingResult().getFieldErrors().forEach(error -> {
        errors.put(error.getField(), error.getDefaultMessage());
    });

    return new ResponseEntity<>(errors, HttpStatus.BAD_REQUEST);
}
//@ExceptionHandler(jakarta.validation.ConstraintViolationException.class)
//public ResponseEntity<?> handleConstraintViolation(jakarta.validation.ConstraintViolationException ex) {
//    
//    Map<String, String> errors = new HashMap<>();
//
//    ex.getConstraintViolations().forEach(error -> {
//        String field = error.getPropertyPath().toString();
//        String message = error.getMessage();
//        errors.put(field, message);
//    });
//
//    return new ResponseEntity<>(errors, HttpStatus.BAD_REQUEST);
//}
//@ExceptionHandler(MethodArgumentNotValidException.class)
//public ResponseEntity<Map<String, String>> handleMethodArgsNotValidException(MethodArgumentNotValidException ex) {
//	Map<String, String> resp = new HashMap<>();
//	ex.getBindingResult().getAllErrors().forEach((error) -> {
//		String fieldName = ((FieldError) error).getField();
//		String message = error.getDefaultMessage();
//		resp.put(fieldName, message);
//	});
//
//	return new ResponseEntity<Map<String, String>>(resp, HttpStatus.BAD_REQUEST);
//}
@ExceptionHandler(ApiException.class)
public ResponseEntity<ApiResponse> handleApiException(ApiException ex) {
	String message = ex.getMessage();
	ApiResponse apiResponse = new ApiResponse(message, true);
	return new ResponseEntity<ApiResponse>(apiResponse, HttpStatus.BAD_REQUEST);
}

}