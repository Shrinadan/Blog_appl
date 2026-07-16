package com.shri.controllers;


import java.io.IOException;
import java.io.InputStream;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.util.StreamUtils;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.shri.config.AppConstants;
import com.shri.payload.ApiResponse;
import com.shri.payload.PostDto;
import com.shri.payload.PostResponse;
import com.shri.service.FileService;
import com.shri.service.PostService;

import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping("/api")
public class PostController {
	@Autowired
 private         	PostService postService;
	
	@Autowired
	private FileService fileService;
	
	@Value("${project.image}")
	private String path;
	
	// post for post
	@PostMapping("/user/{userId}/category/{categoryId}/posts")
	public ResponseEntity<PostDto> createPost(@RequestBody PostDto postDto, @PathVariable Integer userId,
			@PathVariable Integer categoryId) {
		PostDto createPost = this.postService.createPost(postDto, userId, categoryId);
		return new ResponseEntity<PostDto>(createPost, HttpStatus.CREATED);
	}
	
	// // get by user throw post

	@GetMapping("/user/{userId}/posts")
	public ResponseEntity<List<PostDto>>FindByAlLpostUSer( @PathVariable Integer userId)
	{
		List<PostDto> postDtos=this.postService.getPostsByUser(userId);
		return new ResponseEntity<List<PostDto>>(postDtos,HttpStatus.OK);
	}

	@GetMapping("/category/{categoryId}/posts")
	public ResponseEntity<List<PostDto>> getbypostthrowCate(  @PathVariable    Integer categoryId)
	{
		List<PostDto> postDtos=this.postService.getPostsByCategory(categoryId);
		return new ResponseEntity<List<PostDto>>(postDtos,HttpStatus.OK);
	}
	// get post details by id

		@GetMapping("/posts/{postId}")
		public ResponseEntity<PostDto> getPostById(@PathVariable Integer postId) {

			PostDto postDto = this.postService.getPostById(postId);
			return new ResponseEntity<PostDto>(postDto, HttpStatus.OK);

		}
		@PutMapping("/posts/{postId}")
		public ResponseEntity<PostDto> updatePost(@RequestBody PostDto postDto, @PathVariable Integer postId) {

			PostDto updatePost = this.postService.updatePost(postDto, postId);
			return new ResponseEntity<PostDto>(updatePost, HttpStatus.OK);

		}

		// delete post
		@DeleteMapping("/posts/{postId}")
		public ApiResponse deletePost(@PathVariable Integer postId) {
			this.postService.deletePost(postId);
			return new ApiResponse("Post is successfully deleted !!", true);
		}
		// get All posts
		@GetMapping("/posts")
		public ResponseEntity<PostResponse> getAllPost(
				@RequestParam(value = "pageNumber", defaultValue = AppConstants.PAGE_NUMBER, required = false) Integer pageNumber,
				@RequestParam(value = "pageSize", defaultValue = AppConstants.PAGE_SIZE, required = false) Integer pageSize,
				@RequestParam(value = "sortBy", defaultValue = AppConstants.SORT_BY, required = false) String sortBy,
				@RequestParam(value = "sortDir", defaultValue = AppConstants.SORT_DIR, required = false) String sortDir) {

			PostResponse postResponse = this.postService.getAllPost(pageNumber, pageSize, sortBy, sortDir);
			return new ResponseEntity<PostResponse>(postResponse, HttpStatus.OK);
		}
//searching
		@GetMapping("/posts/search/{keywords}")
		public ResponseEntity<List<PostDto>> searchPostByTitle(
				@PathVariable("keywords") String keywords)
		{
		List<PostDto> postDtos=	this.postService.searchPosts(keywords);
		return new ResponseEntity<List<PostDto>>(postDtos,HttpStatus.OK);
		}
		@PostMapping("/post/image/upload/{postId}")
		public ResponseEntity<PostDto> uploadPostImage(
		        @RequestParam("image") MultipartFile image,
		        @PathVariable Integer postId) {

		    try {

		        // check empty file
		        if (image.isEmpty()) {
		            throw new RuntimeException("File is empty");
		        }

		        PostDto postDto = this.postService.getPostById(postId);

		        String fileName = this.fileService.uploadImage(path, image);

		        // set image name
		        postDto.setImageName(fileName);

		        // update DB
		        PostDto updatedPost = this.postService.updatePost(postDto, postId);

		        return ResponseEntity.ok(updatedPost);

		    } catch (Exception e) {
		        e.printStackTrace();   // 🔥 MUST for debugging
		        throw new RuntimeException("Image upload failed");
		    }
		}
		 //method to serve files
		@GetMapping("/post/image/{imageName}")
		public void downloadImage(
		        @PathVariable String imageName,
		        HttpServletResponse response) throws IOException {

		    InputStream resource = this.fileService.getResource(path, imageName);

		    // dynamic content type
		    response.setContentType(MediaType.IMAGE_JPEG_VALUE); // simple for now

		    StreamUtils.copy(resource, response.getOutputStream());
		}

}
