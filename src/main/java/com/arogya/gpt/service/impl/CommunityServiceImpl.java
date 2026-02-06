package com.arogya.gpt.service.impl;

import com.arogya.gpt.model.Comment;
import com.arogya.gpt.model.RemedyPost;
import com.arogya.gpt.model.User;
import com.arogya.gpt.model.PostLike;
import com.arogya.gpt.repository.CommentRepository;
import com.arogya.gpt.repository.PostLikeRepository;
import com.arogya.gpt.repository.RemedyPostRepository;
import com.arogya.gpt.repository.UserRepository;
import com.arogya.gpt.service.CommunityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class CommunityServiceImpl implements CommunityService {

    @Autowired
    private RemedyPostRepository remedyPostRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PostLikeRepository postLikeRepository;

    private final String UPLOAD_DIR = System.getProperty("user.dir") + "/uploads/community/";

    public CommunityServiceImpl() {
        // Create upload directory if not exists
        try {
            Files.createDirectories(Paths.get(UPLOAD_DIR));
        } catch (IOException e) {
            e.printStackTrace();
        }
    }

    @Override
    public List<RemedyPost> getAllPosts(Long currentUserId) {
        List<RemedyPost> posts = remedyPostRepository.findAllByOrderByCreatedAtDesc();
        if (currentUserId != null) {
            User currentUser = userRepository.findById(currentUserId).orElse(null);
            if (currentUser != null) {
                for (RemedyPost post : posts) {
                    post.setLiked(postLikeRepository.existsByUserAndPost(currentUser, post));
                }
            }
        }
        return posts;
    }

    @Override
    public RemedyPost createPost(Long userId, String caption, String category, MultipartFile image) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        String imageUrl = null;
        if (image != null && !image.isEmpty()) {
            try {
                String fileName = UUID.randomUUID().toString() + "_" + image.getOriginalFilename();
                Path filePath = Paths.get(UPLOAD_DIR + fileName);
                Files.write(filePath, image.getBytes());
                imageUrl = "/api/community/images/" + fileName;
            } catch (IOException e) {
                throw new RuntimeException("Failed to store file", e);
            }
        }

        RemedyPost post = new RemedyPost(user, imageUrl, caption, category);
        return remedyPostRepository.save(post);
    }

    @Override
    public RemedyPost likePost(Long postId, Long userId) {
        RemedyPost post = remedyPostRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found"));

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Optional<PostLike> existingLike = postLikeRepository.findByUserAndPost(user, post);

        if (existingLike.isPresent()) {
            // Unlike
            postLikeRepository.delete(existingLike.get());
            post.setLikesCount(Math.max(0, post.getLikesCount() - 1));
            post.setLiked(false);
        } else {
            // Like
            PostLike newLike = new PostLike(user, post);
            postLikeRepository.save(newLike);
            post.setLikesCount(post.getLikesCount() + 1);
            post.setLiked(true);
        }

        return remedyPostRepository.save(post);
    }

    @Autowired
    private CommentRepository commentRepository;

    @Override
    public Comment addComment(Long postId, Long userId, String content) {
        RemedyPost post = remedyPostRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found"));
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Comment comment = new Comment(post, user, content);
        return commentRepository.save(comment);
    }

    @Override
    public List<Comment> getComments(Long postId) {
        RemedyPost post = remedyPostRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found"));
        return commentRepository.findByPostOrderByCreatedAtDesc(post);
    }

    @Override
    public RemedyPost getPost(Long postId) {
        return remedyPostRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found"));
    }

    @Override
    public byte[] getImage(String filename) {
        try {
            Path path = Paths.get(UPLOAD_DIR + filename);
            return Files.readAllBytes(path);
        } catch (IOException e) {
            throw new RuntimeException("Failed to read file", e);
        }
    }
}
