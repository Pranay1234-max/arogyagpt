import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:provider/provider.dart';
import '../providers/auth_provider.dart';
import '../theme/app_theme.dart';
import 'chat_screen.dart';
import 'profile_screen.dart';
import 'home_remedies_screen.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  int _currentIndex = 0;

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;

    // specific dashboard content
    Widget buildDashboard() {
      return SingleChildScrollView(
        child: Column(
          children: [
            // Header with Gradient
            Container(
              padding: const EdgeInsets.fromLTRB(24, 60, 24, 30),
              decoration: const BoxDecoration(
                gradient: LinearGradient(
                  colors: [Color(0xFF0F766E), Color(0xFF2563EB)], // Teal to Blue
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                ),
                borderRadius: BorderRadius.only(
                  bottomLeft: Radius.circular(32),
                  bottomRight: Radius.circular(32),
                ),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            "Welcome back,",
                            style: GoogleFonts.poppins(
                              fontSize: 14,
                              fontWeight: FontWeight.w600,
                              color: Colors.white.withOpacity(0.9),
                            ),
                          ).animate().fadeIn().slideX(),
                          Consumer<AuthProvider>(
                            builder: (context, auth, _) {
                              return Text(
                                auth.user?.fullName ?? "User",
                                style: GoogleFonts.poppins(
                                  fontSize: 28,
                                  fontWeight: FontWeight.bold,
                                  color: Colors.white,
                                ),
                              );
                            },
                          ).animate().fadeIn(delay: 100.ms).slideX(),
                        ],
                      ),
                      Container(
                        padding: const EdgeInsets.all(4),
                        decoration: BoxDecoration(
                          color: Colors.white.withOpacity(0.2),
                          shape: BoxShape.circle,
                        ),
                        child: const CircleAvatar(
                          radius: 24,
                          backgroundColor: Colors.white,
                          child: Icon(Icons.person, color: AppTheme.medicalTeal),
                        ),
                      ).animate().scale(delay: 200.ms),
                    ],
                  ),
                  const SizedBox(height: 16),
                  Text(
                    "How are you feeling today?",
                    style: GoogleFonts.inter(
                      fontSize: 16,
                      color: Colors.white.withOpacity(0.8),
                    ),
                  ).animate().fadeIn(delay: 300.ms),
                ],
              ),
            ),

            // Action Cards
            Padding(
              padding: const EdgeInsets.all(24),
              child: Column(
                children: [
                  _buildActionCard(
                    title: "Chat with AI",
                    subtitle: "Describe your symptoms",
                    icon: Icons.chat_bubble_outline_rounded,
                    iconGradient: [const Color(0xFF2563EB), const Color(0xFF60A5FA)],
                    onTap: () => setState(() => _currentIndex = 1), // Navigate to Chat
                    delay: 400,
                    isDark: isDark,
                  ),
                  const SizedBox(height: 16),
                  _buildActionCard(
                    title: "Home Remedies",
                    subtitle: "Natural healing tips",
                    icon: Icons.spa_outlined,
                    iconGradient: [const Color(0xFF10B981), const Color(0xFF34D399)],
                    onTap: () => setState(() => _currentIndex = 2), // Navigate to Home Remedies (History tab)
                    delay: 500,
                    isDark: isDark,
                  ),
                  const SizedBox(height: 16),
                  _buildActionCard(
                    title: "Find Doctors",
                    subtitle: "Book appointments",
                    icon: Icons.medical_services_outlined,
                    iconGradient: [const Color(0xFF0F766E), const Color(0xFF2DD4BF)],
                    onTap: () {},
                    delay: 600,
                    isDark: isDark,
                  ),
                ],
              ),
            ),

            // Daily Tip Card
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 24),
              child: Container(
                padding: const EdgeInsets.all(24),
                decoration: BoxDecoration(
                  gradient: const LinearGradient(
                    colors: [Color(0xFF9333EA), Color(0xFFEC4899)],
                    begin: Alignment.topLeft,
                    end: Alignment.bottomRight,
                  ),
                  borderRadius: BorderRadius.circular(28),
                  boxShadow: [
                    BoxShadow(
                      color: const Color(0xFF9333EA).withOpacity(0.4),
                      blurRadius: 20,
                      offset: const Offset(0, 10),
                    ),
                  ],
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text(
                          "Daily Health Tip",
                          style: GoogleFonts.poppins(
                            fontSize: 20,
                            fontWeight: FontWeight.bold,
                            color: Colors.white,
                          ),
                        ),
                         Container(
                          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                          decoration: BoxDecoration(
                            color: Colors.white.withOpacity(0.2),
                            borderRadius: BorderRadius.circular(12),
                          ),
                          child: Row(
                            children: [
                              const Icon(Icons.bolt, color: Colors.white, size: 14),
                              const SizedBox(width: 4),
                              Text(
                                "Updated daily",
                                style: GoogleFonts.inter(
                                  fontSize: 10,
                                  color: Colors.white,
                                  fontWeight: FontWeight.w600,
                                ),
                              ),
                            ],
                          ),
                        ).animate(onPlay: (c) => c.repeat(reverse: true)).fade(duration: 1.seconds),
                      ],
                    ),
                    const SizedBox(height: 12),
                    Text(
                      "Stay hydrated! Drink at least 8 glasses of water daily to maintain optimal health and energy levels.",
                      style: GoogleFonts.inter(
                        fontSize: 14,
                        color: Colors.white.withOpacity(0.9),
                        height: 1.5,
                      ),
                    ),
                  ],
                ),
              ).animate().fadeIn(delay: 700.ms).slideY(begin: 0.1, end: 0),
            ),
            
            const SizedBox(height: 100), // Space for bottom nav
          ],
        ),
      );
    }

    final screens = [
      buildDashboard(),
      const ChatScreen(),
      const HomeRemediesScreen(),
      const ProfileScreen(),
    ];

    return Scaffold(
      backgroundColor: isDark ? const Color(0xFF020617) : const Color(0xFFF8FAFC),
      body: Stack(
        children: [
          // Main Body
          screens[_currentIndex],

          // Docked Bottom Navigation
          if (MediaQuery.of(context).viewInsets.bottom == 0)
            Align(
              alignment: Alignment.bottomCenter,
              child: Container(
                padding: const EdgeInsets.only(top: 16, bottom: 20, left: 16, right: 16),
                decoration: BoxDecoration(
                  color: isDark ? const Color(0xFF1E293B) : Colors.white,
                  borderRadius: const BorderRadius.only(
                    topLeft: Radius.circular(30),
                    topRight: Radius.circular(30),
                  ),
                  boxShadow: [
                    BoxShadow(
                      color: Colors.black.withOpacity(0.05),
                      blurRadius: 20,
                      offset: const Offset(0, -5),
                    ),
                  ],
                ),
                child: SafeArea(
                  top: false,
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      _buildNavItem(0, Icons.home_rounded, "Home", isDark),
                      _buildNavItem(1, Icons.chat_bubble_outline_rounded, "Chat", isDark),
                      _buildNavItem(2, Icons.history_rounded, "History", isDark),
                      _buildNavItem(3, Icons.person_outline_rounded, "Profile", isDark),
                    ],
                  ),
                ),
              ),
            ).animate().slideY(begin: 1, end: 0, duration: 600.ms, curve: Curves.easeOutQuad),
        ],
      ),
    );
  }

  Widget _buildActionCard({
    required String title,
    required String subtitle,
    required IconData icon,
    required List<Color> iconGradient,
    required VoidCallback onTap,
    required int delay,
    required bool isDark,
  }) {
    return Container(
      decoration: BoxDecoration(
        color: isDark ? const Color(0xFF1E293B) : Colors.white,
        borderRadius: BorderRadius.circular(24),
        boxShadow: [
          BoxShadow(
            color: isDark ? Colors.black.withOpacity(0.2) : Colors.black.withOpacity(0.05),
            blurRadius: 20,
            offset: const Offset(0, 4),
          ),
        ],
      ),
      child: Material(
        color: Colors.transparent,
        child: InkWell(
          onTap: onTap,
          borderRadius: BorderRadius.circular(24),
          child: Padding(
            padding: const EdgeInsets.all(20),
            child: Row(
              children: [
                // Icon Container
                Container(
                  padding: const EdgeInsets.all(16),
                  decoration: BoxDecoration(
                    gradient: LinearGradient(
                      colors: iconGradient,
                      begin: Alignment.topLeft,
                      end: Alignment.bottomRight,
                    ),
                    borderRadius: BorderRadius.circular(20),
                    boxShadow: [
                      BoxShadow(
                        color: iconGradient.last.withOpacity(0.3),
                        blurRadius: 10,
                        offset: const Offset(0, 4),
                      ),
                    ],
                  ),
                  child: Icon(icon, color: Colors.white, size: 28),
                ),
                const SizedBox(width: 20),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        title,
                        style: GoogleFonts.poppins(
                          fontSize: 18,
                          fontWeight: FontWeight.bold,
                          color: isDark ? Colors.white : const Color(0xFF0F172A),
                        ),
                      ),
                      const SizedBox(height: 4),
                      Text(
                        subtitle,
                        style: GoogleFonts.inter(
                          fontSize: 14,
                          color: isDark ? Colors.grey.shade400 : Colors.grey.shade500,
                        ),
                      ),
                    ],
                  ),
                ),
                Icon(
                  Icons.arrow_forward_ios_rounded,
                  color: isDark ? Colors.grey.shade600 : Colors.grey.shade300,
                  size: 18,
                ),
              ],
            ),
          ),
        ),
      ),
    ).animate().fadeIn(delay: delay.ms).slideY(begin: 0.2, end: 0);
  }

  Widget _buildNavItem(int index, IconData icon, String label, bool isDark) {
    final isSelected = _currentIndex == index;
    return GestureDetector(
      onTap: () => setState(() => _currentIndex = index),
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 300),
        curve: Curves.easeOutBack,
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Container(
              padding: EdgeInsets.symmetric(horizontal: isSelected ? 20 : 12, vertical: 8),
              decoration: BoxDecoration(
                color: isSelected 
                    ? AppTheme.medicalTeal.withOpacity(0.1) 
                    : Colors.transparent,
                borderRadius: BorderRadius.circular(20),
              ),
              child: Row(
                children: [
                  Icon(
                    icon,
                    color: isSelected ? AppTheme.medicalTeal : Colors.grey.shade400,
                    size: 24,
                  ),
                  if (isSelected) ...[
                    const SizedBox(width: 8),
                    Text(
                      label,
                      style: GoogleFonts.poppins(
                        fontSize: 14,
                        fontWeight: FontWeight.w600,
                        color: AppTheme.medicalTeal,
                      ),
                    ),
                  ],
                ],
              ),
            ),
            if (!isSelected) // Show label below for inactive items to match reference style if needed, OR keep minimal.
              // Reference shows: Home (Pill) | Chat (Icon+Text) | History (Icon+Text)
              // But strictly looking at the crop, the inactive ones also have text.
              // Let's implement text for inactive ones too? 
              // The previous code had text only for selected.
              // The reference shows text for ALL items. 
              // I will add text for all items but change layou t based on selection?
              // Actually, the reference has a specific "Pill" for Home, and simple Column for others.
              Padding(
                padding: const EdgeInsets.only(top: 4),
                child: Text(
                  label,
                  style: GoogleFonts.inter(
                    fontSize: 12,
                    fontWeight: FontWeight.w500,
                    color: Colors.grey.shade400,
                  ),
                ),
              ) else const SizedBox(height: 4), // Spacer/Underline placeholder?
              
              // Add the little underline for active item if desired (reference had it)
              if (isSelected)
                Container(
                  margin: const EdgeInsets.only(top: 4),
                  width: 20,
                  height: 3,
                  decoration: BoxDecoration(
                     color: AppTheme.medicalTeal,
                     borderRadius: BorderRadius.circular(2),
                  ),
                ).animate().scaleX(duration: 200.ms),
          ],
        ),
      ),
    );
  }
}
