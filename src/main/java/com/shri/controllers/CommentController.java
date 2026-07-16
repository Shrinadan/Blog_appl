package com.shri.controllers;

import java.net.ResponseCache;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.shri.payload.ApiResponse;
import com.shri.payload.CommentDto;
import com.shri.service.CommentService;

@RestController
@RequestMapping("/comment")
public class CommentController {
	@Autowired
	 private CommentService commentService;
	@PostMapping("/post/{postId}/comments")
	public ResponseEntity<CommentDto> create(@RequestBody CommentDto commentDto,
			@PathVariable Integer postId)
	{
		CommentDto creCommentDto=this.commentService.createComment(commentDto, postId);
		return new ResponseEntity<CommentDto>(creCommentDto,HttpStatus.CREATED);
		
		
	}
	@DeleteMapping("/comments/{commentId}")
	public ResponseEntity<ApiResponse> create(
			@PathVariable Integer commentId)
	{
		this.commentService.deleteComment(commentId);
		return new ResponseEntity<ApiResponse>(new ApiResponse("comment delete",true),HttpStatus.OK);
		
		
	}
}
