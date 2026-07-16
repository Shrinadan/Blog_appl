package com.shri.repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.shri.entity.Comment;

public interface CommentRepo extends JpaRepository<Comment, Integer> {

}
