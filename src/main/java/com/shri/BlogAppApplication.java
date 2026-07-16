package com.shri;

import java.beans.BeanProperty;
import java.util.List;

import org.modelmapper.ModelMapper;
import org.modelmapper.internal.bytebuddy.asm.Advice.This;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.shri.config.AppConstants;
import com.shri.entity.Role;
import com.shri.repository.RoleRepo;

@SpringBootApplication
public class BlogAppApplication implements CommandLineRunner {

	@Autowired
	
	private PasswordEncoder passwordEncoder;
	@Autowired
	private RoleRepo roleRepo;
	
	
	public static void main(String[] args) {
		SpringApplication.run(BlogAppApplication.class, args);
	}
	@Bean
	public ModelMapper modelMapper()
	{
		return new ModelMapper();
	}
	@Override
	public void run(String... args) throws Exception {
		System.out.println(this.passwordEncoder.encode("shri@2005"));
		
		try {
			Role role=new Role();
			role.setId(AppConstants.ADMIN_USER);
			role.setName("ROLE_ADMIN");
			
			Role role1=new Role();
			role1.setId(AppConstants.NORMAL_USER);
			role1.setName("ROLE_NORMAL");
	List<Role> roles=List.of(role,role1);
	List<Role> result=this.roleRepo.saveAll(roles);
	result.forEach(r->{
		System.out.println(r.getName());
	});
		
	}
	
	
		catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
			     
		}
		}
	}


