package com.arogya.gpt.service;

import com.arogya.gpt.model.Comment;
import com.arogya.gpt.model.RemedyPost;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface CommunityService {
    List<RemedyPost> getAllPosts(Long currentUserId);

    RemedyPost createPost(Long userId, String caption, String category, MultipartFile image);

    RemedyPost likePost(Long postId, Long userId);

    Comment addComment(Long postId, Long userId, String content);

    List<Comment> getComments(Long postId);

    RemedyPost getPost(Long postId);

    byte[] getImage(String filename);
}
