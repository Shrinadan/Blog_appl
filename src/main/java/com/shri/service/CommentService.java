package com.shri.service;


import com.shri.payload.CommentDto;

public interface CommentService {
	CommentDto createComment(CommentDto commentDto,Integer postId);
	void deleteComment( Integer CommentId);

}
