package com.trufit.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

import com.trufit.services.ProductService;

@Controller
public class HomeController {
	
	@Autowired
	public ProductService pService;
	
	//Home routes
	@GetMapping("/")
	public String index(Model model) {
		model.addAttribute("pageCss", "home");
		return "frontend/home/index";
	}

}
