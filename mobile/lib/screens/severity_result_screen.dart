import 'dart:ui';
import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:flutter_animate/flutter_animate.dart';
import '../theme/app_theme.dart';

enum SeverityLevel { mild, moderate, high }

class SeverityResultOverlay extends StatelessWidget {
  final SeverityLevel severity;
  final VoidCallback onViewRemedies;
  final VoidCallback onFindDoctor;

  const SeverityResultOverlay({
    super.key,
    required this.severity,
    required this.onViewRemedies,
    required this.onFindDoctor,
  });

  @override
  Widget build(BuildContext context) {
    return BackdropFilter(
      filter: ImageFilter.blur(sigmaX: 8, sigmaY: 8),
      child: Center(
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 24),
          child: Material(
            color: Colors.transparent,
            child: _buildSeverityCard(context),
          ),
        ),
      ),
    ).animate().fadeIn(duration: 300.ms);
  }

  Widget _buildSeverityCard(BuildContext context) {
    Color themeColor;
    Color gradientStart;
    Color gradientEnd;
    IconData icon;
    String title;
    String subtitle;
    Widget buttons;

    switch (severity) {
      case SeverityLevel.mild:
        themeColor = const Color(0xFF16A34A);
        gradientStart = const Color(0xFF16A34A);
        gradientEnd = const Color(0xFF22C55E);
        icon = Icons.check_circle_outline_rounded;
        title = "Mild Symptoms";
        subtitle = "Your symptoms appear manageable. Try home remedies and monitor your condition.";
        buttons = _buildPrimaryButton(
          "View Remedies", 
          gradientStart, 
          gradientEnd, 
          onViewRemedies
        );
        break;
      case SeverityLevel.moderate:
        themeColor = const Color(0xFFF97316);
        gradientStart = const Color(0xFFF97316);
        gradientEnd = const Color(0xFFFB923C);
        icon = Icons.warning_amber_rounded;
        title = "Moderate Concern";
        subtitle = "Monitor your symptoms closely. Consider consulting a doctor if they worsen.";
        buttons = _buildPrimaryButton(
          "View Remedies", 
          gradientStart, 
          gradientEnd, 
          onViewRemedies
        );
        break;
      case SeverityLevel.high:
        themeColor = const Color(0xFFDC2626);
        gradientStart = const Color(0xFFDC2626);
        gradientEnd = const Color(0xFFEF4444);
        icon = Icons.medical_services_outlined;
        title = "High Risk Symptoms";
        subtitle = "Your symptoms may require immediate medical attention.";
        buttons = Column(
          children: [
            _buildPrimaryButton(
              "Find a Doctor", 
              gradientStart, 
              gradientEnd, 
              onFindDoctor
            ),
            const SizedBox(height: 12),
            OutlinedButton(
              onPressed: onViewRemedies,
              style: OutlinedButton.styleFrom(
                foregroundColor: themeColor,
                side: BorderSide(color: themeColor),
                padding: const EdgeInsets.symmetric(vertical: 14),
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(30)),
                minimumSize: const Size(double.infinity, 50),
              ),
              child: Text(
                "View Remedies",
                style: GoogleFonts.poppins(fontWeight: FontWeight.w600),
              ),
            ),
          ],
        );
        break;
    }

    return Container(
      padding: const EdgeInsets.all(32),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(28),
        boxShadow: [
          BoxShadow(
            color: themeColor.withOpacity(0.2),
            blurRadius: 30,
            spreadRadius: 5,
            offset: const Offset(0, 10),
          ),
        ],
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          // Close button
          Align(
            alignment: Alignment.topRight,
            child: GestureDetector(
              onTap: () => Navigator.of(context).pop(),
              child: const Icon(Icons.close, color: Colors.grey),
            ),
          ),
          
          // Icon
          Container(
            padding: const EdgeInsets.all(20),
            decoration: BoxDecoration(
              color: themeColor.withOpacity(0.1),
              shape: BoxShape.circle,
              boxShadow: [
                BoxShadow(
                  color: themeColor.withOpacity(0.2),
                  blurRadius: 20,
                  spreadRadius: 2,
                )
              ]
            ),
            child: Icon(icon, color: themeColor, size: 48),
          ).animate(onPlay: (c) => c.repeat(reverse: true)).scale(
            begin: const Offset(1, 1),
            end: const Offset(1.1, 1.1),
            duration: severity == SeverityLevel.high ? 600.ms : (severity == SeverityLevel.moderate ? 1500.ms : 2000.ms),
          ),

          const SizedBox(height: 24),

          // Text
          Text(
            title,
            textAlign: TextAlign.center,
            style: GoogleFonts.poppins(
              fontSize: 22,
              fontWeight: FontWeight.bold,
              color: const Color(0xFF0F172A),
            ),
          ),
          const SizedBox(height: 8),
          Text(
            subtitle,
            textAlign: TextAlign.center,
            style: GoogleFonts.inter(
              fontSize: 15,
              color: const Color(0xFF64748B),
              height: 1.5,
            ),
          ),

          const SizedBox(height: 32),

          // Buttons
          buttons,

          const SizedBox(height: 20),

          // Disclaimer
          Text(
            "This is AI-generated guidance and not a professional medical diagnosis",
            textAlign: TextAlign.center,
            style: GoogleFonts.inter(
              fontSize: 10,
              color: Colors.grey.shade400,
            ),
          ),
        ],
      ),
    ).animate().scale(duration: 400.ms, curve: Curves.easeOutBack, begin: const Offset(0.9, 0.9), end: const Offset(1, 1));
  }

  Widget _buildPrimaryButton(String label, Color start, Color end, VoidCallback onTap) {
    return Container(
      decoration: BoxDecoration(
        gradient: LinearGradient(colors: [start, end]),
        borderRadius: BorderRadius.circular(30),
        boxShadow: [
          BoxShadow(
            color: start.withOpacity(0.3),
            blurRadius: 10,
            offset: const Offset(0, 4),
          ),
        ],
      ),
      child: Material(
        color: Colors.transparent,
        child: InkWell(
          onTap: onTap,
          borderRadius: BorderRadius.circular(30),
          child: Container(
            padding: const EdgeInsets.symmetric(vertical: 14),
            alignment: Alignment.center,
            child: Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Text(
                  label,
                  style: GoogleFonts.poppins(
                    fontSize: 16,
                    fontWeight: FontWeight.w600,
                    color: Colors.white,
                  ),
                ),
                const SizedBox(width: 8),
                const Icon(Icons.arrow_forward_rounded, color: Colors.white, size: 18),
              ],
            ),
          ),
        ),
      ),
    ).animate().slideY(begin: 0.2, end: 0, delay: 200.ms);
  }
}
