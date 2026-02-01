package com.arogya.gpt.dto;

import java.time.LocalDateTime;

public class ChatHistoryResponse {
    
    private Long chatId;
    private String userMessage;
    private String aiResponse;
    private String severityLevel;
    private LocalDateTime createdAt;
    private String sessionId;
    
    // Constructors
    public ChatHistoryResponse() {}
    
    public ChatHistoryResponse(Long chatId, String userMessage, String aiResponse, 
                               String severityLevel, LocalDateTime createdAt, String sessionId) {
        this.chatId = chatId;
        this.userMessage = userMessage;
        this.aiResponse = aiResponse;
        this.severityLevel = severityLevel;
        this.createdAt = createdAt;
        this.sessionId = sessionId;
    }
    
    // Getters and Setters
    public Long getChatId() {
        return chatId;
    }
    
    public void setChatId(Long chatId) {
        this.chatId = chatId;
    }
    
    public String getUserMessage() {
        return userMessage;
    }
    
    public void setUserMessage(String userMessage) {
        this.userMessage = userMessage;
    }
    
    public String getAiResponse() {
        return aiResponse;
    }
    
    public void setAiResponse(String aiResponse) {
        this.aiResponse = aiResponse;
    }
    
    public String getSeverityLevel() {
        return severityLevel;
    }
    
    public void setSeverityLevel(String severityLevel) {
        this.severityLevel = severityLevel;
    }
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
    
    public String getSessionId() {
        return sessionId;
    }
    
    public void setSessionId(String sessionId) {
        this.sessionId = sessionId;
    }
}