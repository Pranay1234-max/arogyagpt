package com.arogya.gpt.dao.impl;

import com.arogya.gpt.dao.ChatDao;
import com.arogya.gpt.model.ChatHistory;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.TypedQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Repository
@Transactional
public class ChatDaoImpl implements ChatDao {

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public ChatHistory save(ChatHistory chatHistory) {
        entityManager.persist(chatHistory);
        entityManager.flush();
        return chatHistory;
    }

    @Override
    public List<ChatHistory> findByUserId(Long userId) {
        TypedQuery<ChatHistory> query = entityManager.createQuery(
                "SELECT c FROM ChatHistory c WHERE c.userId = :userId ORDER BY c.createdAt DESC",
                ChatHistory.class);
        query.setParameter("userId", userId);
        return query.getResultList();
    }

    @Override
    public List<ChatHistory> findByUserIdAndSessionId(Long userId, String sessionId) {
        TypedQuery<ChatHistory> query = entityManager.createQuery(
                "SELECT c FROM ChatHistory c WHERE c.userId = :userId AND c.sessionId = :sessionId ORDER BY c.createdAt ASC",
                ChatHistory.class);
        query.setParameter("userId", userId);
        query.setParameter("sessionId", sessionId);
        return query.getResultList();
    }

    @Override
    public List<ChatHistory> findRecentChatsByUserId(Long userId, int limit) {
        TypedQuery<ChatHistory> query = entityManager.createQuery(
                "SELECT c FROM ChatHistory c WHERE c.userId = :userId ORDER BY c.createdAt DESC",
                ChatHistory.class);
        query.setParameter("userId", userId);
        query.setMaxResults(limit);
        return query.getResultList();
    }

    @Override
    public void deleteById(Long id) {
        ChatHistory chatHistory = entityManager.find(ChatHistory.class, id);
        if (chatHistory != null) {
            entityManager.remove(chatHistory);
        }
    }
}