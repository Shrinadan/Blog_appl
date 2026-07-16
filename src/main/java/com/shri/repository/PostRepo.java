package com.shri.repository;

import java.util.List;
import java.util.Locale.Category;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.shri.entity.Post;
import com.shri.entity.User;

public interface PostRepo extends JpaRepository<Post, Integer> {
	

	List<Post> findByUser(User user);
	List<Post> findByCategory(com.shri.entity.Category cat);
	 
	@Query("select p from Post p where p.title like :key")
	List<Post> searchByTitle(@Param("key") String title);
	

}
