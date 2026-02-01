package com.arogya.gpt.dao;

import com.arogya.gpt.model.ChatHistory;
import java.util.List;

public interface ChatDao {

    ChatHistory save(ChatHistory chatHistory);

    List<ChatHistory> findByUserId(Long userId);

    List<ChatHistory> findByUserIdAndSessionId(Long userId, String sessionId);

    List<ChatHistory> findRecentChatsByUserId(Long userId, int limit);

    void deleteById(Long id);
}