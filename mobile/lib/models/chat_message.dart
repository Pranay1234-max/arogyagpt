class ChatMessage {
  final String text;
  final bool isUser;
  final DateTime timestamp;
  final String? severityLevel; // mild, moderate, high
  
  ChatMessage({
    required this.text,
    required this.isUser,
    required this.timestamp,
    this.severityLevel,
  });
}
