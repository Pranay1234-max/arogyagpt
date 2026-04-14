package com.arogya.gpt.service;

import com.arogya.gpt.dto.ChatRequest;
import com.arogya.gpt.dto.ChatResponse;
import com.arogya.gpt.dto.ChatHistoryResponse;
import java.util.List;

public interface ChatService {

    ChatResponse sendMessage(ChatRequest request, Long userId);
    
    ChatResponse sendMessageGuest(ChatRequest request);

    List<ChatHistoryResponse> getChatHistory(Long userId);

    List<ChatHistoryResponse> getChatHistoryBySession(Long userId, String sessionId);

    void deleteChat(Long chatId, Long userId);
}