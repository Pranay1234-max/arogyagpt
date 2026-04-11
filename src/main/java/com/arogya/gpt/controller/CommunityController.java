package com.arogya.gpt.controller;

import com.arogya.gpt.model.Comment;
import com.arogya.gpt.model.RemedyPost;
import com.arogya.gpt.service.CommunityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/community")
public class CommunityController {

    @Autowired
    private CommunityService communityService;

    @GetMapping("/posts")
    public ResponseEntity<List<RemedyPost>> getAllPosts(Authentication authentication) {
        Long userId = null;
        if (authentication != null) {
            try {
                userId = Long.parseLong(authentication.getName());
            } catch (NumberFormatException e) {
                // Ignore, keep userId as null
            }
        }
        return ResponseEntity.ok(communityService.getAllPosts(userId));
    }

    @PostMapping("/posts")
    public ResponseEntity<RemedyPost> createPost(
            @RequestParam("caption") String caption,
            @RequestParam(value = "category", defaultValue = "General") String category,
            @RequestParam(value = "image", required = false) MultipartFile image,
            Authentication authentication) {
        try {
            Long userId = Long.parseLong(authentication.getName());
            RemedyPost post = communityService.createPost(userId, caption, category, image);
            return ResponseEntity.status(HttpStatus.CREATED).body(post);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }

    @PostMapping("/posts/{postId}/like")
    public ResponseEntity<RemedyPost> likePost(@PathVariable Long postId, Authentication authentication) {
        try {
            Long userId = Long.parseLong(authentication.getName());
            RemedyPost post = communityService.likePost(postId, userId);
            return ResponseEntity.ok(post);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }

    @PostMapping("/posts/{postId}/comments")
    public ResponseEntity<Comment> addComment(
            @PathVariable Long postId,
            @RequestBody String content,
            Authentication authentication) {
        try {
            Long userId = Long.parseLong(authentication.getName());
            return ResponseEntity.status(HttpStatus.CREATED).body(communityService.addComment(postId, userId, content));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }

    @GetMapping("/images/{filename}")
    public ResponseEntity<byte[]> getImage(@PathVariable String filename) {
        try {
            byte[] image = communityService.getImage(filename);
            return ResponseEntity.ok().contentType(MediaType.IMAGE_JPEG).body(image);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
        }
    }

    @GetMapping("/posts/{postId}/comments")
    public ResponseEntity<List<Comment>> getComments(@PathVariable Long postId) {
        return ResponseEntity.ok(communityService.getComments(postId));
    }
}
