package com.shri.payload;

import java.util.HashSet;
import java.util.Set;

import com.shri.entity.Role;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class UserDto {
	private Integer id;
	private String name;
	private String email;
	private String password;
	private String about;

	private Set<RoleDto> roles=new HashSet<>();
}
