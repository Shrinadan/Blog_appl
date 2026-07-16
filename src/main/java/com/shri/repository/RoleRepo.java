package com.shri.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.shri.entity.Role;

public interface RoleRepo extends JpaRepository<Role, Integer> {

}
