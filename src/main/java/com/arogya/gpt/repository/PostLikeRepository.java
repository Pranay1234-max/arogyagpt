package com.arogya.gpt.repository;

import com.arogya.gpt.model.PostLike;
import com.arogya.gpt.model.RemedyPost;
import com.arogya.gpt.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface PostLikeRepository extends JpaRepository<PostLike, Long> {
    Optional<PostLike> findByUserAndPost(User user, RemedyPost post);

    Boolean existsByUserAndPost(User user, RemedyPost post);
}
