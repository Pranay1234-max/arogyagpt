package com.arogya.gpt.repository;

import com.arogya.gpt.model.Comment;
import com.arogya.gpt.model.RemedyPost;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CommentRepository extends JpaRepository<Comment, Long> {
    List<Comment> findByPostOrderByCreatedAtDesc(RemedyPost post);
}
