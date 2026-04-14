package com.example.backend.Security;

import com.example.backend.Entity.User;
import com.example.backend.Repository.UserRepository;
import org.springframework.context.annotation.*;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.crypto.bcrypt.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.*;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    private final JwtFilter jwtFilter;
    private final JwtUtil jwtUtil;
    private final UserRepository repo;

    public SecurityConfig(JwtFilter jwtFilter, JwtUtil jwtUtil, UserRepository repo) {
        this.jwtFilter = jwtFilter;
        this.jwtUtil = jwtUtil;
        this.repo = repo;
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {

        http
                .csrf(csrf -> csrf.disable())
                .cors(cors -> {
                })

                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/auth/**").permitAll()
                        .requestMatchers("/oauth2/authorization/google").permitAll()
                        .requestMatchers("/oauth2/authorization/**").denyAll()
                        .anyRequest().authenticated())
                // OAuth2
                .oauth2Login(oauth -> oauth
                        .successHandler((request, response, authentication) -> {

                            var oauthUser = (org.springframework.security.oauth2.core.user.OAuth2User) authentication
                                    .getPrincipal();

                            String email = oauthUser.getAttribute("email");
                            String name = oauthUser.getAttribute("name");

                            User user = repo.findByEmail(email);

                            if (user == null) {
                                user = new User();
                                user.setEmail(email);
                                user.setName(name);
                                user.setPassword("");
                                repo.save(user);
                            }

                            String token = jwtUtil.generateToken(email);
                            response.sendRedirect("http://localhost:5173/oauth-success?token=" + token);
                        }))

                .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration config = new CorsConfiguration();

        config.addAllowedOrigin("http://localhost:5173");
        config.addAllowedHeader("*");
        config.addAllowedMethod("*");

        config.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);

        return source;
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}