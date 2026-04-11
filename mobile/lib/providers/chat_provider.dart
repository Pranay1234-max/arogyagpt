import 'package:flutter/material.dart';
import 'package:uuid/uuid.dart';
import '../models/chat_message.dart';
import '../services/api_service.dart';

class ChatProvider with ChangeNotifier {
  final List<ChatMessage> _messages = [
    ChatMessage(
      text: "Hello! I'm ArogyaGPT, your AI health assistant. How are you feeling today?",
      isUser: false,
      timestamp: DateTime.now(),
    ),
  ];
  
  bool _isLoading = false;
  String _sessionId = const Uuid().v4(); // Generate a new session ID
  final ApiService _apiService = ApiService();

  List<ChatMessage> get messages => _messages;
  bool get isLoading => _isLoading;

  Future<void> sendMessage(String text) async {
    if (text.trim().isEmpty) return;

    // Add user message immediately
    _messages.add(ChatMessage(
      text: text,
      isUser: true,
      timestamp: DateTime.now(),
    ));
    notifyListeners();

    _isLoading = true;
    notifyListeners();

    try {
      final response = await _apiService.sendMessage(text, _sessionId);
      
      if (response['success'] == true) {
        final aiResponseText = response['response'] ?? "I couldn't understand that.";
        final severity = response['severityLevel']; // mild, moderate, high

        _messages.add(ChatMessage(
          text: aiResponseText,
          isUser: false,
          timestamp: DateTime.now(),
          severityLevel: severity,
        ));
      } else {
        _messages.add(ChatMessage(
          text: "Sorry, I encountered an error processing your request.",
          isUser: false,
          timestamp: DateTime.now(),
        ));
      }
    } catch (e) {
      _messages.add(ChatMessage(
        text: "Error: ${e.toString()}",
        isUser: false,
        timestamp: DateTime.now(),
      ));
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  void newSession() {
    _sessionId = const Uuid().v4();
    _messages.clear();
     _messages.add(ChatMessage(
      text: "Hello! I'm ArogyaGPT, your AI health assistant. How are you feeling today?",
      isUser: false,
      timestamp: DateTime.now(),
    ));
    notifyListeners();
  }
}
