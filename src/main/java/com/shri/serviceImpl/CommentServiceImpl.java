package com.shri.serviceImpl;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.shri.controllers.PostController;
import com.shri.entity.Comment;
import com.shri.entity.Post;
import com.shri.exceptions.ResourceNotFoundException;
import com.shri.payload.CommentDto;
import com.shri.repository.CommentRepo;
import com.shri.repository.PostRepo;
import com.shri.service.CommentService;

@Service
public class CommentServiceImpl implements CommentService {

    private final PostController postController;
@Autowired
	private PostRepo postRepo;

@Autowired
private CommentRepo commentRepo;
@Autowired
private ModelMapper modelMapper;


    CommentServiceImpl(PostController postController) {
        this.postController = postController;
    }

	
	@Override
	public CommentDto createComment(CommentDto commentDto, Integer postId) {
		Post post=postRepo.findById(postId).orElseThrow(()-> new ResourceNotFoundException("Post", "post id" , postId));
	
		Comment comment=this.modelMapper.map(commentDto, Comment.class);
		
		comment.setPost(post);
Comment savedComment	=this.commentRepo.save(comment);
return this.modelMapper.map(savedComment, CommentDto.class);
		
	}

	@Override
	public void deleteComment(Integer CommentId) {
		Comment comment=this.commentRepo.findById(CommentId).orElseThrow(()-> new ResourceNotFoundException("Comment"," Comment id" , CommentId));
		commentRepo.delete(comment);
	}

}
