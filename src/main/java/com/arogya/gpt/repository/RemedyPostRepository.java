package com.arogya.gpt.repository;

import com.arogya.gpt.model.RemedyPost;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RemedyPostRepository extends JpaRepository<RemedyPost, Long> {
    List<RemedyPost> findAllByOrderByCreatedAtDesc();

    List<RemedyPost> findByUser_UserIdOrderByCreatedAtDesc(Long userId);
}
