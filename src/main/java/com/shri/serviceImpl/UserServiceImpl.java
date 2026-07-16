package com.shri.serviceImpl;

import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.shri.config.AppConstants;
import com.shri.entity.Role;
import com.shri.entity.User;
import com.shri.exceptions.ResourceNotFoundException;
import com.shri.payload.UserDto;
import com.shri.repository.RoleRepo;
import com.shri.repository.UserRepo;
import com.shri.service.UserService;

@Service
public class UserServiceImpl implements UserService {
@Autowired
	private ModelMapper modelMapper;
    @Autowired
    private UserRepo userRepo;
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Autowired
    private RoleRepo roleRepo;

    @Override
    public UserDto createUser(UserDto userDto) {
        User user = this.dtoToUser(userDto);
        User savedUser = this.userRepo.save(user);
        return this.userToDto(savedUser);
    }

    @Override
    public UserDto updateUser(UserDto userDto, Integer id) {
        User user = this.userRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", "Id", id));

        user.setName(userDto.getName());
        user.setEmail(userDto.getEmail());
        user.setPassword(userDto.getPassword());
        user.setAbout(userDto.getAbout());

        User updatedUser = this.userRepo.save(user);
        return this.userToDto(updatedUser);
    }

    @Override
    public void delete() {
        // optional (not needed normally)
    }

    @Override
    public void deleteById(Integer id) {
        User user = this.userRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", "Id", id));

        this.userRepo.delete(user);
    }

    @Override
    public UserDto getById(Integer id) {
        User user = this.userRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", "Id", id));

        return this.userToDto(user);
    }

    @Override
    public List<UserDto> getAll() {
        List<User> users = this.userRepo.findAll();

        // Entity → DTO conversion list me
        List<UserDto> userDtos = users.stream()
                .map(user -> this.userToDto(user))
                .toList();

        return userDtos;
    }

    // DTO → Entity
    public User dtoToUser(UserDto userDto) {
    	User user = this.modelMapper.map(userDto, User.class);

//        user.setId(userDto.getId());
//        user.setName(userDto.getName());
//        user.setEmail(userDto.getEmail());
//        user.setPassword(userDto.getPassword());
//        user.setAbout(userDto.getAbout());
        return user;
    }

    // Entity → DTO
    public UserDto userToDto(User user) {
        UserDto userDto = this.modelMapper.map(user,UserDto.class);
//        userDto.setId(user.getId());
//        userDto.setName(user.getName());
//        userDto.setEmail(user.getEmail());
//        userDto.setPassword(user.getPassword());
//        userDto.setAbout(user.getAbout());
        return userDto;
    }

    @Override
    public UserDto registerNewUser(UserDto userDto) {

        // 1️⃣ Convert DTO → Entity
        User user = this.modelMapper.map(userDto, User.class);

        // 2️⃣ Encode password
        user.setPassword(this.passwordEncoder.encode(user.getPassword()));

        // 3️⃣ Get role from DB
        Role role = this.roleRepo.findById(AppConstants.NORMAL_USER)
                .orElseThrow(() -> new RuntimeException("Role not found"));

        // 4️⃣ Assign role
        user.getRoles().add(role);

        // 5️⃣ Save user
        User newUser = this.userRepo.save(user);

        // 6️⃣ Return DTO
        return this.modelMapper.map(newUser, UserDto.class);
    }
}