package com.arogya.gpt.service.impl;

import com.arogya.gpt.dao.ChatDao;
import com.arogya.gpt.dto.ChatRequest;
import com.arogya.gpt.dto.ChatResponse;
import com.arogya.gpt.dto.ChatHistoryResponse;
import com.arogya.gpt.model.ChatHistory;
import com.arogya.gpt.service.ChatService;
import com.arogya.gpt.util.SeverityClassifier;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class ChatServiceImpl implements ChatService {

        @Autowired
        private ChatDao chatDao;

        @Autowired
        private SeverityClassifier severityClassifier;

        @Autowired
        private RestTemplate restTemplate;

        @Value("${gemini.api.key}")
        private String geminiApiKey;

        @Value("${gemini.api.url}")
        private String geminiApiUrl;

        private static final String SYSTEM_PROMPT = "You are ArogyaGPT, an expert in Ayurveda and Indian Home Remedies (Dadi ke Nuskhe). "
                        +
                        "Your GOAL is to provide practical, kitchen-based cures. " +
                        "When suggesting remedies, be VERY SPECIFIC like a recipe (e.g., 'Mix 1 tsp Haldi in warm milk'). "
                        +
                        "Suggest ingredients user likely has (Ginger, Tulsi, Honey, Turmeric, Aloe Vera). " +
                        "Understand transliterated Hindi/Marathi. " +
                        "Reply in same language as user. " +
                        "If you recommend a specific doctor or specialist, always provide a Google Maps search link to find them formatted exactly as: [Find Specialist Near Me](https://www.google.com/maps/search/Specialist+Name+near+me) " +
                        "If image is medical report, extract values, analyze HIGH/LOW, explain simply, and suggest diet. " +
                        "IMPORTANT: At the very end of your response, you MUST suggest exactly 3 short follow-up questions the user might ask next. Format them exactly as follows: |SUGGESTION|Question 1|SUGGESTION|Question 2|SUGGESTION|Question 3";

        private static final String MEDICAL_DISCLAIMER = "\n\n⚠️ Disclaimer:\n" +
                        "This is AI-generated guidance. Consult a doctor.";

        @Override
        public ChatResponse sendMessage(ChatRequest request, Long userId) {
                try {
                        String userMessage = request.getMessage();
                        String imageBase64 = request.getImage();
                        String language = request.getLanguage();

                        String aiResponse = callGemini(userMessage, imageBase64, language);
                        String finalResponse;
                        if (aiResponse.contains("|SUGGESTION|")) {
                            int idx = aiResponse.indexOf("|SUGGESTION|");
                            finalResponse = aiResponse.substring(0, idx) + MEDICAL_DISCLAIMER + "\n\n" + aiResponse.substring(idx);
                        } else {
                            finalResponse = aiResponse + MEDICAL_DISCLAIMER;
                        }

                        String severityLevel = severityClassifier.classifySeverity(userMessage + " " + finalResponse);

                        ChatHistory chatHistory = new ChatHistory(
                                        userId,
                                        userMessage,
                                        finalResponse,
                                        severityLevel,
                                        request.getSessionId());

                        chatDao.save(chatHistory);

                        return new ChatResponse(
                                        true,
                                        "Response generated successfully",
                                        finalResponse,
                                        severityLevel);

        } catch (Exception e) {
                        e.printStackTrace();
                        return new ChatResponse(
                                        false,
                                        "Failed to generate response: " + e.getMessage(),
                                        null,
                                        null);
                }
        }

        @Override
        public ChatResponse sendMessageGuest(ChatRequest request) {
                try {
                        String userMessage = request.getMessage();
                        String imageBase64 = request.getImage();
                        String language = request.getLanguage();

                        String aiResponse = callGemini(userMessage, imageBase64, language);
                        String finalResponse;
                        if (aiResponse.contains("|SUGGESTION|")) {
                            int idx = aiResponse.indexOf("|SUGGESTION|");
                            finalResponse = aiResponse.substring(0, idx) + MEDICAL_DISCLAIMER + "\n\n" + aiResponse.substring(idx);
                        } else {
                            finalResponse = aiResponse + MEDICAL_DISCLAIMER;
                        }

                        String severityLevel = severityClassifier.classifySeverity(userMessage + " " + finalResponse);

                        return new ChatResponse(
                                        true,
                                        "Response generated successfully",
                                        finalResponse,
                                        severityLevel);

                } catch (Exception e) {
                        e.printStackTrace();
                        return new ChatResponse(
                                        false,
                                        "Failed to generate response: " + e.getMessage(),
                                        null,
                                        null);
                }
        }

        private String callGemini(String prompt, String imageBase64, String language) {
                try {

                        HttpHeaders headers = new HttpHeaders();
                        headers.setContentType(MediaType.APPLICATION_JSON);

                        String urlWithKey = geminiApiUrl + "?key=" + geminiApiKey;

                        List<Map<String, Object>> parts = new ArrayList<>();

                        // Combine system prompt + user prompt
                        String languageInstruction = (language != null && !language.isEmpty())
                                        ? " Respond in " + language + "."
                                        : "";

                        String fullPrompt = SYSTEM_PROMPT + languageInstruction + "\n\nUser: " + prompt;

                        Map<String, Object> textPart = new HashMap<>();
                        textPart.put("text", fullPrompt);
                        parts.add(textPart);

                        // If image present
                        if (imageBase64 != null && !imageBase64.isEmpty()) {
                                String base64Data = imageBase64.contains(",")
                                                ? imageBase64.split(",")[1]
                                                : imageBase64;

                                Map<String, Object> inlineData = new HashMap<>();
                                inlineData.put("mimeType", "image/png");
                                inlineData.put("data", base64Data);

                                Map<String, Object> imagePart = new HashMap<>();
                                imagePart.put("inlineData", inlineData);

                                parts.add(imagePart);
                        }

                        Map<String, Object> content = new HashMap<>();
                        content.put("parts", parts);

                        List<Map<String, Object>> contents = new ArrayList<>();
                        contents.add(content);

                        Map<String, Object> requestBody = new HashMap<>();
                        requestBody.put("contents", contents);

                        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);

                        ResponseEntity<Map> response = restTemplate.postForEntity(urlWithKey, entity, Map.class);

                        Map<String, Object> responseBody = response.getBody();

                        if (responseBody != null && responseBody.containsKey("candidates")) {
                                List<Map<String, Object>> candidates = (List<Map<String, Object>>) responseBody
                                                .get("candidates");

                                Map<String, Object> firstCandidate = candidates.get(0);
                                Map<String, Object> contentMap = (Map<String, Object>) firstCandidate.get("content");

                                List<Map<String, Object>> responseParts = (List<Map<String, Object>>) contentMap
                                                .get("parts");

                                return (String) responseParts.get(0).get("text");
                        }

                        throw new RuntimeException("Empty response from Gemini");

                } catch (Exception e) {
                        throw new RuntimeException("Gemini API Error: " + e.getMessage());
                }
        }

        @Override
        public List<ChatHistoryResponse> getChatHistory(Long userId) {
                return chatDao.findByUserId(userId)
                                .stream()
                                .map(this::convertToResponse)
                                .collect(Collectors.toList());
        }

        @Override
        public List<ChatHistoryResponse> getChatHistoryBySession(Long userId, String sessionId) {
                return chatDao.findByUserIdAndSessionId(userId, sessionId)
                                .stream()
                                .map(this::convertToResponse)
                                .collect(Collectors.toList());
        }

        @Override
        public void deleteChat(Long chatId, Long userId) {
                chatDao.deleteById(chatId);
        }

        private ChatHistoryResponse convertToResponse(ChatHistory chatHistory) {
                return new ChatHistoryResponse(
                                chatHistory.getChatId(),
                                chatHistory.getUserMessage(),
                                chatHistory.getAiResponse(),
                                chatHistory.getSeverityLevel(),
                                chatHistory.getCreatedAt(),
                                chatHistory.getSessionId());
        }
}