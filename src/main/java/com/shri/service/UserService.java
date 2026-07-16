package com.shri.service;

import java.util.List;



import com.shri.payload.UserDto;


public interface UserService {
	
	UserDto registerNewUser(UserDto userDto);
	UserDto  createUser(UserDto userDto);
	UserDto updateUser(UserDto userDto,Integer id);
	void delete();
	 void deleteById(Integer id);
	UserDto getById(Integer id);
	List<UserDto> getAll();
	

}
