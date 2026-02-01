package com.arogya.gpt.dto;

public class ChatResponse {
    
    private boolean success;
    private String message;
    private String response;
    private String severityLevel;
    
    // Constructors
    public ChatResponse() {}
    
    public ChatResponse(boolean success, String message, String response, String severityLevel) {
        this.success = success;
        this.message = message;
        this.response = response;
        this.severityLevel = severityLevel;
    }
    
    // Getters and Setters
    public boolean isSuccess() {
        return success;
    }
    
    public void setSuccess(boolean success) {
        this.success = success;
    }
    
    public String getMessage() {
        return message;
    }
    
    public void setMessage(String message) {
        this.message = message;
    }
    
    public String getResponse() {
        return response;
    }
    
    public void setResponse(String response) {
        this.response = response;
    }
    
    public String getSeverityLevel() {
        return severityLevel;
    }
    
    public void setSeverityLevel(String severityLevel) {
        this.severityLevel = severityLevel;
    }
}