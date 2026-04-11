import 'package:flutter/material.dart';
import 'package:flutter_markdown/flutter_markdown.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:provider/provider.dart';
import '../theme/app_theme.dart';
import '../providers/chat_provider.dart';
import '../models/chat_message.dart';
import 'severity_result_screen.dart';
import 'doctor_recommendation_screen.dart';

class ChatScreen extends StatefulWidget {
  const ChatScreen({super.key});

  @override
  State<ChatScreen> createState() => _ChatScreenState();
}

class _ChatScreenState extends State<ChatScreen> {
  final TextEditingController _messageController = TextEditingController();
  final ScrollController _scrollController = ScrollController();

  @override
  void initState() {
    super.initState();
  }

  Future<void> _sendMessage() async {
    final text = _messageController.text.trim();
    if (text.isEmpty) return;

    _messageController.clear();
    _scrollToBottom();

    final chatProvider = Provider.of<ChatProvider>(context, listen: false);
    
    await chatProvider.sendMessage(text);
    
    _scrollToBottom();

    // Check for severity in the last message
    final messages = chatProvider.messages;
    if (messages.isNotEmpty) {
      final lastMsg = messages.last;
      if (!lastMsg.isUser && lastMsg.severityLevel != null) {
        _showSeverityModal(lastMsg.severityLevel!);
      }
    }
  }

  void _showSeverityModal(String severityString) {
    SeverityLevel level;
    switch (severityString.toLowerCase()) {
      case 'mild':
        level = SeverityLevel.mild;
        break;
      case 'moderate':
        level = SeverityLevel.moderate;
        break;
      case 'high':
        level = SeverityLevel.high;
        break;
      default:
        return; // Unknown severity
    }

    showDialog(
      context: context,
      barrierColor: Colors.black.withOpacity(0.4),
      builder: (c) => SeverityResultOverlay(
        severity: level,
        onViewRemedies: () {
          Navigator.pop(c);
        },
        onFindDoctor: () {
          Navigator.pop(c);
          Navigator.push(
            context,
            MaterialPageRoute(builder: (_) => const DoctorRecommendationScreen()),
          );
        },
      ),
    );
  }

  void _scrollToBottom() {
    Future.delayed(const Duration(milliseconds: 100), () {
      if (_scrollController.hasClients) {
        _scrollController.animateTo(
          _scrollController.position.maxScrollExtent,
          duration: const Duration(milliseconds: 300),
          curve: Curves.easeOut,
        );
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF1F5F9), 
      body: SafeArea(
        top: false,
        child: Column(
          children: [
            // 1. Premium Gradient Header
            Container(
              padding: const EdgeInsets.fromLTRB(24, 60, 24, 24),
              decoration: const BoxDecoration(
                gradient: LinearGradient(
                  colors: [Color(0xFF0F766E), Color(0xFF14B8A6)], 
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                ),
                borderRadius: BorderRadius.vertical(
                  bottom: Radius.circular(30),
                ),
                boxShadow: [
                   BoxShadow(
                      color: Color(0x330F766E),
                      blurRadius: 16,
                      offset: Offset(0, 4),
                   )
                ]
              ),
              child: Row(
                children: [
                  // AI Avatar
                  Container(
                    padding: const EdgeInsets.all(2),
                    decoration: BoxDecoration(
                      color: Colors.white.withOpacity(0.2),
                      shape: BoxShape.circle,
                      border: Border.all(color: Colors.white.withOpacity(0.4), width: 1),
                      boxShadow: [
                        BoxShadow(
                          color: Colors.white.withOpacity(0.1),
                          blurRadius: 10,
                          spreadRadius: 2,
                        ),
                      ],
                    ),
                    child: CircleAvatar(
                      radius: 20,
                      backgroundColor: Colors.white.withOpacity(0.9),
                      child: const Icon(Icons.smart_toy_rounded, color: Color(0xFF0F766E), size: 22),
                    ),
                  ).animate(onPlay: (c) => c.repeat(reverse: true)).scale(
                    begin: const Offset(1, 1),
                    end: const Offset(1.05, 1.05),
                    duration: 2000.ms,
                  ),
                  
                  const SizedBox(width: 14),
                  
                  // Title & Status
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          "ArogyaGPT",
                          style: GoogleFonts.poppins(
                            fontSize: 18,
                            fontWeight: FontWeight.bold,
                            color: Colors.white,
                          ),
                        ),
                        Row(
                          children: [
                            Container(
                              width: 6,
                              height: 6,
                              decoration: const BoxDecoration(
                                color: Color(0xFF6EE7B7), 
                                shape: BoxShape.circle,
                              ),
                            ),
                            const SizedBox(width: 6),
                            Text(
                              "Online • AI Health Assistant",
                              style: GoogleFonts.inter(
                                fontSize: 13,
                                color: const Color(0xFFCCFBF1), 
                                fontWeight: FontWeight.w500,
                              ),
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),

                  // Sparkle Icon
                  Container(
                    padding: const EdgeInsets.all(8),
                    decoration: BoxDecoration(
                       color: Colors.white.withOpacity(0.15),
                       shape: BoxShape.circle,
                    ),
                    child: const Icon(Icons.auto_awesome, color: Colors.white, size: 20),
                  ).animate(onPlay: (c) => c.repeat(reverse: true)).slideY(
                    begin: 0,
                    end: -0.1,
                    duration: 1500.ms,
                    curve: Curves.easeInOut,
                  ),
                ],
              ),
            ),

            // 2. Chat Area
            Expanded(
              child: Consumer<ChatProvider>(
                builder: (context, chatProvider, child) {
                  return ListView.builder(
                    controller: _scrollController,
                    padding: const EdgeInsets.fromLTRB(20, 20, 20, 100),
                    physics: const BouncingScrollPhysics(),
                    itemCount: chatProvider.messages.length + (chatProvider.isLoading ? 1 : 0),
                    itemBuilder: (context, index) {
                      if (index == chatProvider.messages.length) {
                        return const TypingIndicator();
                      }
                      final message = chatProvider.messages[index];
                      return ChatBubble(message: message);
                    },
                  );
                },
              ),
            ),
          ],
        ),
      ),
      
      // 3. Floating Input Area
      bottomNavigationBar: Container(
        padding: EdgeInsets.fromLTRB(
          20, 
          16, 
          20, 
          MediaQuery.of(context).viewInsets.bottom > 0 
            ? MediaQuery.of(context).viewInsets.bottom + 20 
            : 120 
        ),
        decoration: const BoxDecoration(
          color: Colors.transparent, 
        ),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Container(
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(28),
                boxShadow: [
                  BoxShadow(
                    color: Colors.black.withOpacity(0.06),
                    blurRadius: 16,
                    offset: const Offset(0, 4),
                  ),
                ],
              ),
              child: Row(
                children: [
                  Expanded(
                    child: TextField(
                      controller: _messageController,
                      style: GoogleFonts.inter(color: const Color(0xFF1E293B)),
                      decoration: InputDecoration(
                        hintText: "Describe your symptoms...",
                        hintStyle: GoogleFonts.inter(color: Colors.grey.shade400),
                        border: InputBorder.none,
                        contentPadding: const EdgeInsets.symmetric(horizontal: 24, vertical: 16),
                        filled: false,
                      ),
                      onSubmitted: (_) => _sendMessage(),
                    ),
                  ),
                  Padding(
                    padding: const EdgeInsets.only(right: 6),
                    child: Material(
                      color: Colors.transparent,
                      child: Consumer<ChatProvider>(
                        builder: (context, chat, _) {
                           return InkWell(
                            onTap: chat.isLoading ? null : _sendMessage,
                            borderRadius: BorderRadius.circular(24),
                            child: Container(
                               width: 44,
                               height: 44,
                               decoration: BoxDecoration(
                                 gradient: LinearGradient(
                                   colors: chat.isLoading 
                                    ? [Colors.grey, Colors.grey]
                                    : [const Color(0xFF0F766E), const Color(0xFF14B8A6)],
                                   begin: Alignment.topLeft,
                                   end: Alignment.bottomRight,
                                 ),
                                 shape: BoxShape.circle,
                               ),
                               child: chat.isLoading 
                                ? const Padding(padding: EdgeInsets.all(12), child: CircularProgressIndicator(color: Colors.white, strokeWidth: 2))
                                : const Icon(Icons.send_rounded, color: Colors.white, size: 20),
                            ),
                          );
                        }
                      ),
                    ),
                  ).animate(target: _messageController.text.isNotEmpty ? 1 : 0).scale(begin: const Offset(1,1), end: const Offset(1.05,1.05), duration: 100.ms),
                ],
              ),
            ),
            const SizedBox(height: 12),
            Text(
              "AI-powered guidance • Not a substitute for professional medical advice",
              style: GoogleFonts.inter(
                fontSize: 10,
                color: Colors.grey.shade400,
                fontWeight: FontWeight.w500,
              ),
              textAlign: TextAlign.center,
            ),
          ],
        ),
      ),
    );
  }
}

class ChatBubble extends StatelessWidget {
  final ChatMessage message;

  const ChatBubble({super.key, required this.message});

  @override
  Widget build(BuildContext context) {
    final isUser = message.isUser;
    final timeStr = "${message.timestamp.hour}:${message.timestamp.minute.toString().padLeft(2, '0')} ${message.timestamp.hour >= 12 ? 'PM' : 'AM'}";

    return Align(
      alignment: isUser ? Alignment.centerRight : Alignment.centerLeft,
      child: Column(
        crossAxisAlignment: isUser ? CrossAxisAlignment.end : CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: isUser ? MainAxisAlignment.end : MainAxisAlignment.start,
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [
              if (!isUser) ...[
                 Container(
                    margin: const EdgeInsets.only(right: 8, bottom: 4),
                    padding: const EdgeInsets.all(6),
                    decoration: const BoxDecoration(
                      color: Color(0xFF0F766E),
                      shape: BoxShape.circle,
                    ),
                    child: const Icon(Icons.smart_toy_rounded, color: Colors.white, size: 12),
                 ),
              ],
              Flexible(
                child: Container(
                  padding: const EdgeInsets.all(16),
                  decoration: BoxDecoration(
                    color: isUser ? const Color(0xFF0F766E) : Colors.white,
                    borderRadius: BorderRadius.only(
                      topLeft: const Radius.circular(20),
                      topRight: const Radius.circular(20),
                      bottomLeft: isUser ? const Radius.circular(20) : const Radius.circular(4),
                      bottomRight: isUser ? const Radius.circular(4) : const Radius.circular(20),
                    ),
                    boxShadow: [
                      BoxShadow(
                        color: Colors.black.withOpacity(isUser ? 0.1 : 0.05),
                        blurRadius: 8,
                        offset: const Offset(0, 2),
                      ),
                    ],
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      MarkdownBody(
                        data: message.text,
                        styleSheet: MarkdownStyleSheet(
                          p: GoogleFonts.inter(
                            color: isUser ? Colors.white : const Color(0xFF1E293B),
                            fontSize: 15,
                            height: 1.5,
                          ),
                          strong: GoogleFonts.inter(
                            color: isUser ? Colors.white : const Color(0xFF1E293B),
                            fontSize: 15,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                      ),
                      if (message.severityLevel != null && !isUser)
                        Padding(
                          padding: const EdgeInsets.only(top: 8),
                          child: Container(
                            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                            decoration: BoxDecoration(
                              color: _getSeverityColor(message.severityLevel!).withOpacity(0.1),
                              borderRadius: BorderRadius.circular(8),
                              border: Border.all(color: _getSeverityColor(message.severityLevel!).withOpacity(0.5)),
                            ),
                            child: Text(
                              "Detected Severity: ${message.severityLevel}",
                              style: GoogleFonts.inter(
                                fontSize: 10,
                                fontWeight: FontWeight.bold,
                                color: _getSeverityColor(message.severityLevel!),
                              ),
                            ),
                          ),
                        ),
                    ],
                  ),
                ),
              ),
            ],
          ),
          Padding(
            padding: EdgeInsets.only(top: 6, left: isUser ? 0 : 40, right: isUser ? 4 : 0),
            child: Text(
              timeStr,
              style: GoogleFonts.inter(
                fontSize: 11,
                color: Colors.grey.shade400,
              ),
            ),
          ),
          const SizedBox(height: 16),
        ],
      ),
    ).animate().fadeIn(duration: 400.ms).slideY(begin: 0.1, end: 0, curve: Curves.easeOut);
  }

  Color _getSeverityColor(String severity) {
     switch (severity.toLowerCase()) {
       case 'mild': return Colors.green;
       case 'moderate': return Colors.orange;
       case 'high': return Colors.red;
       default: return Colors.grey;
     }
  }
}

class TypingIndicator extends StatelessWidget {
  const TypingIndicator({super.key});

  @override
  Widget build(BuildContext context) {
    return Align(
      alignment: Alignment.centerLeft,
      child: Container(
        margin: const EdgeInsets.only(left: 36, bottom: 20),
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: const BorderRadius.only(
            topLeft: Radius.circular(20),
            topRight: Radius.circular(20),
            bottomRight: Radius.circular(20),
            bottomLeft: Radius.circular(4),
          ),
          boxShadow: [
            BoxShadow(
              color: Colors.black.withOpacity(0.05),
              blurRadius: 8,
              offset: const Offset(0, 2),
            ),
          ],
        ),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            _buildDot(0),
            const SizedBox(width: 4),
            _buildDot(200),
            const SizedBox(width: 4),
            _buildDot(400),
          ],
        ),
      ),
    ).animate().fadeIn(duration: 300.ms);
  }

  Widget _buildDot(int delay) {
    return Container(
      width: 6,
      height: 6,
      decoration: const BoxDecoration(
        color: Color(0xFF0F766E),
        shape: BoxShape.circle,
      ),
    )
        .animate(onPlay: (c) => c.repeat(reverse: true))
        .scale(delay: delay.ms, duration: 600.ms, begin: const Offset(0.5, 0.5), end: const Offset(1, 1))
        .fade(begin: 0.5, end: 1);
  }
}
