package com.shri.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.shri.entity.Category;

public interface CategoryRepo extends JpaRepository<Category, Integer>{

}
