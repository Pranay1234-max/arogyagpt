package com.arogya.gpt.controller;

import com.arogya.gpt.dto.ChatRequest;
import com.arogya.gpt.dto.ChatResponse;
import com.arogya.gpt.dto.ChatHistoryResponse;
import com.arogya.gpt.service.ChatService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/chat")
public class ChatController {

    @Autowired
    private ChatService chatService;

    @PostMapping("/send")
    public ResponseEntity<ChatResponse> sendMessage(
            @RequestBody ChatRequest request,
            Authentication authentication) {
        try {
            Long userId = Long.parseLong(authentication.getName());
            ChatResponse response = chatService.sendMessage(request, userId);

            if (response.isSuccess()) {
                return ResponseEntity.ok(response);
            } else {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ChatResponse(false, "Error: " + e.getMessage(), null, null));
        }
    }

    @PostMapping("/guest")
    public ResponseEntity<ChatResponse> sendMessageGuest(
            @RequestBody ChatRequest request) {
        try {
            ChatResponse response = chatService.sendMessageGuest(request);

            if (response.isSuccess()) {
                return ResponseEntity.ok(response);
            } else {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ChatResponse(false, "Error: " + e.getMessage(), null, null));
        }
    }

    @GetMapping("/history")
    public ResponseEntity<List<ChatHistoryResponse>> getChatHistory(Authentication authentication) {
        try {
            Long userId = Long.parseLong(authentication.getName());
            List<ChatHistoryResponse> history = chatService.getChatHistory(userId);
            return ResponseEntity.ok(history);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }

    @GetMapping("/history/session/{sessionId}")
    public ResponseEntity<List<ChatHistoryResponse>> getChatHistoryBySession(
            @PathVariable String sessionId,
            Authentication authentication) {
        try {
            Long userId = Long.parseLong(authentication.getName());
            List<ChatHistoryResponse> history = chatService.getChatHistoryBySession(userId, sessionId);
            return ResponseEntity.ok(history);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }

    @DeleteMapping("/history/{id}")
    public ResponseEntity<String> deleteChat(@PathVariable Long id, Authentication authentication) {
        try {
            Long userId = Long.parseLong(authentication.getName());
            chatService.deleteChat(id, userId);
            return ResponseEntity.ok("Chat deleted successfully");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error deleting chat: " + e.getMessage());
        }
    }
}